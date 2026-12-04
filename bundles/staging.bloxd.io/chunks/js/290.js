export const id = 290;
export const ids = [290, 295];
export const modules = {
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
  40387: (ss, ds, xs) => {
    xs.d(ds, {
      Color3: () => fs.c,
      b: () => fs.d
    });
    var fs = xs(40390);
    (0, fs.g)()
  },
  40990: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs
    });
    var fs = xs(40997);
    class Bs {
      static GetPlanes(ss) {
        const ds = [];
        for (let xs = 0; xs < 6; xs++) ds.push(new fs.b(0, 0, 0, 0));
        return Bs.GetPlanesToRef(ss, ds), ds
      }
      static GetNearPlaneToRef(ss, ds) {
        const xs = ss.m;
        ds.normal.x = xs[3] + xs[2], ds.normal.y = xs[7] + xs[6], ds.normal.z = xs[11] + xs[10], ds.d = xs[15] + xs[14], ds.normalize()
      }
      static GetFarPlaneToRef(ss, ds) {
        const xs = ss.m;
        ds.normal.x = xs[3] - xs[2], ds.normal.y = xs[7] - xs[6], ds.normal.z = xs[11] - xs[10], ds.d = xs[15] - xs[14], ds.normalize()
      }
      static GetLeftPlaneToRef(ss, ds) {
        const xs = ss.m;
        ds.normal.x = xs[3] + xs[0], ds.normal.y = xs[7] + xs[4], ds.normal.z = xs[11] + xs[8], ds.d = xs[15] + xs[12], ds.normalize()
      }
      static GetRightPlaneToRef(ss, ds) {
        const xs = ss.m;
        ds.normal.x = xs[3] - xs[0], ds.normal.y = xs[7] - xs[4], ds.normal.z = xs[11] - xs[8], ds.d = xs[15] - xs[12], ds.normalize()
      }
      static GetTopPlaneToRef(ss, ds) {
        const xs = ss.m;
        ds.normal.x = xs[3] - xs[1], ds.normal.y = xs[7] - xs[5], ds.normal.z = xs[11] - xs[9], ds.d = xs[15] - xs[13], ds.normalize()
      }
      static GetBottomPlaneToRef(ss, ds) {
        const xs = ss.m;
        ds.normal.x = xs[3] + xs[1], ds.normal.y = xs[7] + xs[5], ds.normal.z = xs[11] + xs[9], ds.d = xs[15] + xs[13], ds.normalize()
      }
      static GetPlanesToRef(ss, ds) {
        Bs.GetNearPlaneToRef(ss, ds[0]), Bs.GetFarPlaneToRef(ss, ds[1]), Bs.GetLeftPlaneToRef(ss, ds[2]), Bs.GetRightPlaneToRef(ss, ds[3]), Bs.GetTopPlaneToRef(ss, ds[4]), Bs.GetBottomPlaneToRef(ss, ds[5])
      }
      static IsPointInFrustum(ss, ds) {
        for (let xs = 0; xs < 6; xs++)
          if (ds[xs].dotCoordinate(ss) < 0) return !1;
        return !0
      }
    }
  },
  40997: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs
    });
    var fs = xs(40273);
    class Bs {
      constructor(ss, ds, xs, Bs) {
        this.normal = new fs.o(ss, ds, xs), this.d = Bs
      }
      cGs() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new Bs(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let ss = this.normal.getHashCode();
        return ss = 397 * ss ^ this.d, ss
      }
      normalize() {
        const ss = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let ds = 0;
        return 0 !== ss && (ds = 1 / ss), this.normal.x *= ds, this.normal.y *= ds, this.normal.z *= ds, this.d *= ds, this
      }
      transform(ss) {
        const ds = Bs._TmpMatrix;
        ss.invertToRef(ds);
        const xs = ds.m,
          fs = this.normal.x,
          Gs = this.normal.y,
          Ys = this.normal.z,
          Xs = this.d,
          rs = fs * xs[0] + Gs * xs[1] + Ys * xs[2] + Xs * xs[3],
          Es = fs * xs[4] + Gs * xs[5] + Ys * xs[6] + Xs * xs[7],
          qs = fs * xs[8] + Gs * xs[9] + Ys * xs[10] + Xs * xs[11],
          Ns = fs * xs[12] + Gs * xs[13] + Ys * xs[14] + Xs * xs[15];
        return new Bs(rs, Es, qs, Ns)
      }
      dotCoordinate(ss) {
        return this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z + this.d
      }
      copyFromPoints(ss, ds, xs) {
        const fs = ds.x - ss.x,
          Bs = ds.y - ss.y,
          Gs = ds.z - ss.z,
          Ys = xs.x - ss.x,
          Xs = xs.y - ss.y,
          rs = xs.z - ss.z,
          Es = Bs * rs - Gs * Xs,
          qs = Gs * Ys - fs * rs,
          Ns = fs * Xs - Bs * Ys,
          Ks = Math.sqrt(Es * Es + qs * qs + Ns * Ns);
        let ws;
        return ws = 0 !== Ks ? 1 / Ks : 0, this.normal.x = Es * ws, this.normal.y = qs * ws, this.normal.z = Ns * ws, this.d = -(this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z), this
      }
      isFrontFacingTo(ss, ds) {
        return fs.o.Dot(this.normal, ss) <= ds
      }
      signedDistanceTo(ss) {
        return fs.o.Dot(ss, this.normal) + this.d
      }
      static FromArray(ss) {
        return new Bs(ss[0], ss[1], ss[2], ss[3])
      }
      static FromPoints(ss, ds, xs) {
        const fs = new Bs(0, 0, 0, 0);
        return fs.copyFromPoints(ss, ds, xs), fs
      }
      static FromPositionAndNormal(ss, ds) {
        const xs = new Bs(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(ss, ds, xs)
      }
      static FromPositionAndNormalToRef(ss, ds, xs) {
        return xs.normal.Xk(ds), xs.normal.normalize(), xs.d = -ss.dot(xs.normal), xs
      }
      static SignedDistanceToPlaneFromPositionAndNormal(ss, ds, xs) {
        const Bs = -(ds.x * ss.x + ds.y * ss.y + ds.z * ss.z);
        return fs.o.Dot(xs, ds) + Bs
      }
    }
    Bs._TmpMatrix = fs.d.Identity()
  },
  40271: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      Matrix: () => fs.d,
      Quaternion: () => fs.f,
      RegisterMathVector: () => fs.j,
      TmpVectors: () => fs.k,
      Vector2: () => fs.m,
      kK: () => fs.o,
      Vector4: () => fs.p
    });
    var fs = xs(40273);
    (0, fs.j)()
  },
  41336: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs
    });
    class fs {
      constructor(ss, ds, xs, fs) {
        this.x = ss, this.y = ds, this.width = xs, this.height = fs
      }
      toGlobal(ss, ds) {
        return new fs(this.x * ss, this.y * ds, this.width * ss, this.height * ds)
      }
      toGlobalToRef(ss, ds, xs) {
        return xs.x = this.x * ss, xs.y = this.y * ds, xs.width = this.width * ss, xs.height = this.height * ds, this
      }
      clone() {
        return new fs(this.x, this.y, this.width, this.height)
      }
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
  56547: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs.h,
      g: () => fs.n
    });
    var fs = xs(43763);
    (0, fs.s)()
  },
  41150: (ss, ds, xs) => {
    function fs() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
        const ds = 16 * Math.random() | 0;
        return ("x" === ss ? ds : 3 & ds | 8).toString(16)
      }))
    }
    xs.d(ds, {
      d: () => fs
    })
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
  },
  67169: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      AsyncLoop: () => fs.b,
      RegisterTools: () => fs.e,
      Tools: () => fs.f,
      className: () => fs.j
    });
    var fs = xs(43823);
    (0, fs.e)()
  },
  56744: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs
    });
    class fs {
      constructor(ss) {
        this._pendingActions = new Array, this._workerInfos = ss.map((ss => ({
          workerPromise: Promise.resolve(ss),
          idle: !0
        })))
      }
      dispose() {
        for (const ss of this._workerInfos) ss.workerPromise.then((ss => {
          ss.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(ss) {
        this._executeOnIdleWorker(ss) || this._pendingActions.push(ss)
      }
      _executeOnIdleWorker(ss) {
        for (const ds of this._workerInfos)
          if (ds.idle) return this._execute(ds, ss), !0;
        return !1
      }
      _execute(ss, ds) {
        ss.idle = !1, ss.workerPromise.then((xs => {
          ds(xs, (() => {
            const ds = this._pendingActions.shift();
            ds ? this._execute(ss, ds) : ss.idle = !0
          }))
        }))
      }
    }
    class Bs extends fs {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Bs.DefaultOptions;
        super([]), this._maxWorkers = ss, this._createWorkerAsync = ds, this._options = xs
      }
      push(ss) {
        if (!this._executeOnIdleWorker(ss))
          if (this._workerInfos.length < this._maxWorkers) {
            const ds = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(ds), this._execute(ds, ss)
          } else this._pendingActions.push(ss)
      }
      _execute(ss, ds) {
        ss.timeoutId && (clearTimeout(ss.timeoutId), delete ss.timeoutId), super._execute(ss, ((xs, fs) => {
          ds(xs, (() => {
            fs(), ss.idle && (ss.timeoutId = setTimeout((() => {
              ss.workerPromise.then((ss => {
                ss.terminate()
              }));
              const ds = this._workerInfos.indexOf(ss); - 1 !== ds && this._workerInfos.splice(ds, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    Bs.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  },
  67204: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      AbstractThreeMfSerializer: () => hG,
      BVHExporter: () => vB,
      ContentTypeFileName: () => iG,
      DefaultXmlSerializerFormatOptions: () => PB,
      DefaultXmlSerializerNumberOptions: () => kB,
      EXT_lights_area: () => pf,
      EXT_mesh_gpu_instancing: () => ox,
      EXT_texture_avif: () => rB,
      EXT_texture_webp: () => BB,
      GLTF2Export: () => zx,
      GLTFData: () => Es,
      GetXmlFieldMeta: () => lB,
      GetXmlName: () => oB,
      IsQualifiedName: () => UB,
      KHR_draco_mesh_compression: () => jf,
      KHR_interactivity: () => Nf,
      KHR_lights_punctual: () => Xf,
      KHR_materials_anisotropy: () => Rf,
      KHR_materials_clearcoat: () => vf,
      KHR_materials_coat: () => Af,
      KHR_materials_diffuse_roughness: () => oJ,
      KHR_materials_diffuse_transmission: () => If,
      KHR_materials_dispersion: () => nf,
      KHR_materials_emissive_strength: () => Df,
      KHR_materials_fuzz: () => LJ,
      KHR_materials_ior: () => xJ,
      KHR_materials_iridescence: () => GJ,
      KHR_materials_openpbr: () => kJ,
      KHR_materials_sheen: () => EJ,
      KHR_materials_specular: () => OJ,
      KHR_materials_transmission: () => eJ,
      KHR_materials_unlit: () => cJ,
      KHR_materials_volume: () => TJ,
      KHR_materials_volume_scatter: () => AJ,
      KHR_texture_basisu: () => dB,
      KHR_texture_transform: () => tJ,
      Known3mfRelationshipTypes: () => OG,
      KnownI3mfContentType: () => KG,
      Matrix3d: () => SG,
      MatrixFormatter: () => bG,
      ModelFileName: () => VG,
      NumberFormatter: () => tB,
      OBJExport: () => Ys,
      Object3dDirName: () => LG,
      OpenXmlContentTypesNamespace: () => qG,
      OpenXmlRelationshipsNamespace: () => NG,
      RegisterEXT_lights_area: () => gf,
      RegisterEXT_mesh_gpu_instancing: () => Ix,
      RegisterEXT_texture_avif: () => qB,
      RegisterEXT_texture_webp: () => YB,
      RegisterKHR_draco_mesh_compression: () => xf,
      RegisterKHR_interactivity: () => wf,
      RegisterKHR_lights_punctual: () => Ef,
      RegisterKHR_materials_anisotropy: () => bf,
      RegisterKHR_materials_clearcoat: () => Tf,
      RegisterKHR_materials_coat: () => af,
      RegisterKHR_materials_diffuse_roughness: () => IJ,
      RegisterKHR_materials_diffuse_transmission: () => kf,
      RegisterKHR_materials_dispersion: () => tf,
      RegisterKHR_materials_emissive_strength: () => jJ,
      RegisterKHR_materials_fuzz: () => FJ,
      RegisterKHR_materials_ior: () => JJ,
      RegisterKHR_materials_iridescence: () => XJ,
      RegisterKHR_materials_openpbr: () => nJ,
      RegisterKHR_materials_sheen: () => NJ,
      RegisterKHR_materials_specular: () => uJ,
      RegisterKHR_materials_transmission: () => SJ,
      RegisterKHR_materials_unlit: () => vJ,
      RegisterKHR_materials_volume: () => ZJ,
      RegisterKHR_materials_volume_scatter: () => aJ,
      RegisterKHR_texture_basisu: () => fB,
      RegisterKHR_texture_transform: () => DJ,
      RelationshipDirName: () => wG,
      RelationshipFileName: () => FG,
      ResolveFormatOptions: () => MB,
      ResolveNumberOptions: () => nB,
      STLExport: () => NB,
      ST_ObjectType: () => EG,
      ST_Unit: () => rG,
      StringXmlWriter: () => BG,
      ThreeDimModelNamespace: () => YG,
      ThreeMf: () => DG,
      ThreeMfBase: () => oG,
      ThreeMfBaseMaterials: () => lG,
      ThreeMfBuild: () => mG,
      ThreeMfComponent: () => aG,
      ThreeMfComponents: () => zG,
      ThreeMfComponentsBuilder: () => kG,
      ThreeMfContentType: () => uG,
      ThreeMfContentTypes: () => pG,
      ThreeMfDocument: () => RG,
      ThreeMfDocumentBuilder: () => tG,
      ThreeMfItem: () => IG,
      ThreeMfMaterialBuilder: () => nG,
      ThreeMfMesh: () => TG,
      ThreeMfMeshBuilder: () => PG,
      ThreeMfMeta: () => cG,
      ThreeMfMetadataGroup: () => HG,
      ThreeMfModel: () => WG,
      ThreeMfModelBuilder: () => MG,
      ThreeMfObject: () => UG,
      ThreeMfObjectBuilder: () => QG,
      ThreeMfRelationship: () => eG,
      ThreeMfRelationships: () => gG,
      ThreeMfResources: () => vG,
      ThreeMfSerializer: () => dY,
      ThreeMfSerializerGlobalConfiguration: () => sY,
      ThreeMfTriangle: () => AG,
      ThreeMfTriangles: () => CG,
      ThreeMfVertex: () => ZG,
      ThreeMfVertices: () => yG,
      ToQualifiedString: () => QB,
      TokenType: () => fG,
      TriangleSetsNamespace: () => XG,
      USDZExportAsync: () => cB,
      Utf8XmlWriterToBytes: () => GG,
      XmlAttr: () => zB,
      XmlBuilder: () => JG,
      XmlElem: () => aB,
      XmlIgnore: () => AB,
      XmlName: () => CB,
      XmlNameToParts: () => IB,
      XmlSerializer: () => dG,
      _ConvertToGLTFPBRMetallicRoughness: () => Wd,
      _SolveMetallic: () => bd,
      __IGLTFExporterExtension: () => Xs
    });
    var fs = xs(40271),
      Bs = xs(67169),
      Gs = xs(44014);
    class Ys {
      static OBJ(ss, ds, xs, Ys) {
        const Xs = [];
        let rs = 1,
          Es = 1;
        ds && (xs || (xs = "mat"), Xs.push("mtllib " + xs + ".mtl"));
        for (let qs = 0; qs < ss.length; qs++) {
          const xs = ss[qs],
            Ns = xs.name || `mesh${qs}}`;
          Xs.push(`o ${Ns}`);
          let Ks = null;
          if (Ys) {
            const ss = xs.computeWorldMatrix(!0);
            Ks = new fs.Matrix, ss.invertToRef(Ks), xs.bakeTransformIntoVertices(ss)
          }
          if (ds) {
            const ss = xs.material;
            ss && Xs.push("usemtl " + ss.id)
          }
          const ws = xs.geometry;
          if (!ws) {
            Bs.Tools.Warn("No geometry is present on the mesh");
            continue
          }
          const Ls = ws.getVerticesData("position"),
            Vs = ws.getVerticesData("normal"),
            Fs = ws.getVerticesData("uv"),
            is = ws.HGs();
          let Os = 0,
            ps = 0;
          if (!Ls || !is) {
            Bs.Tools.Warn("There are no position vertices or indices on the mesh!");
            continue
          }
          const us = ss[0].x_().useRightHandedSystem ? 1 : -1;
          for (let ss = 0; ss < Ls.length; ss += 3) Xs.push("v " + Ls[ss] * us + " " + Ls[ss + 1] + " " + Ls[ss + 2]), Os++;
          if (null != Vs)
            for (let ss = 0; ss < Vs.length; ss += 3) Xs.push("vn " + Vs[ss] * us + " " + Vs[ss + 1] + " " + Vs[ss + 2]);
          if (null != Fs)
            for (let ss = 0; ss < Fs.length; ss += 2) Xs.push("vt " + Fs[ss] + " " + Fs[ss + 1]), ps++;
          const gs = ["", "", ""],
            es = (xs.material || xs.x_().defaultMaterial)._getEffectiveOrientation(xs),
            [Rs, Ss] = es === Gs.d.ClockWiseSideOrientation ? [2, 1] : [1, 2];
          for (let ss = 0; ss < is.length; ss += 3) {
            const ds = [String(is[ss] + rs), String(is[ss + Rs] + rs), String(is[ss + Ss] + rs)],
              xs = [String(is[ss] + Es), String(is[ss + Rs] + Es), String(is[ss + Ss] + Es)],
              fs = ds,
              Bs = null != Fs ? xs : gs,
              Gs = null != Vs ? ds : gs;
            Xs.push("f " + fs[0] + "/" + Bs[0] + "/" + Gs[0] + " " + fs[1] + "/" + Bs[1] + "/" + Gs[1] + " " + fs[2] + "/" + Bs[2] + "/" + Gs[2])
          }
          Ys && Ks && xs.bakeTransformIntoVertices(Ks), rs += Os, Es += ps
        }
        return Xs.join("\n")
      }
      static MTL(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mat1";
        const xs = [],
          fs = ss.material;
        xs.push("newmtl " + ds), xs.push("  Ns " + fs.specularPower.toFixed(4)), xs.push("  Ni 1.5000"), xs.push("  d " + fs.alpha.toFixed(4)), xs.push("  Tr 0.0000"), xs.push("  Tf 1.0000 1.0000 1.0000"), xs.push("  illum 2"), xs.push("  Ka " + fs.ambientColor.r.toFixed(4) + " " + fs.ambientColor.g.toFixed(4) + " " + fs.ambientColor.b.toFixed(4)), xs.push("  Kd " + fs.diffuseColor.r.toFixed(4) + " " + fs.diffuseColor.g.toFixed(4) + " " + fs.diffuseColor.b.toFixed(4)), xs.push("  Ks " + fs.specularColor.r.toFixed(4) + " " + fs.specularColor.g.toFixed(4) + " " + fs.specularColor.b.toFixed(4)), xs.push("  Ke " + fs.emissiveColor.r.toFixed(4) + " " + fs.emissiveColor.g.toFixed(4) + " " + fs.emissiveColor.b.toFixed(4));
        fs.ambientTexture && xs.push("  map_Ka " + fs.ambientTexture.name), fs.diffuseTexture && xs.push("  map_Kd " + fs.diffuseTexture.name), fs.specularTexture && xs.push("  map_Ks " + fs.specularTexture.name), fs.bumpTexture && xs.push("  map_bump -imfchan z " + fs.bumpTexture.name), fs.opacityTexture && xs.push("  map_d " + fs.opacityTexture.name);
        return xs.join("\n")
      }
    }
    var Xs = 0,
      rs = xs(56547);
    class Es {
      constructor() {
        this.files = {}
      }
      get glTFFiles() {
        return this.files
      }
      downloadFiles() {
        for (const ss in this.files) {
          const ds = this.files[ss],
            xs = new Blob([ds], {
              type: (0, rs.e)(ss)
            });
          Bs.Tools.Download(xs, ss)
        }
      }
    }
    var qs = xs(44897),
      Ns = xs(44827),
      Ks = xs(56531),
      ws = xs(44842),
      Ls = xs(43550),
      Vs = xs(40293),
      Fs = xs(40387),
      is = xs(40301);
    const Os = is.HighestCommonFactor,
      ps = {
        ...is,
        TwoPi: 2 * Math.PI,
        Sign: Math.sign,
        Log2: Math.log2,
        HCF: Os
      };
    var us = xs(56712),
      gs = xs(44870),
      es = xs(56493),
      Rs = xs(56500),
      Ss = xs(56724);
    (0, Ss.RegisterDumpTools)();
    var bs = xs(43720),
      Ws = xs(43723),
      cs = xs(42004),
      Hs = xs(43834),
      vs = xs(44225),
      Us = xs(56710);
    let Ts = 0;
    const ys = (ss, ds, xs, fs) => {
        if (!ss[xs]) {
          const Bs = ss.useDelayedTextureLoading;
          ss.useDelayedTextureLoading = !1;
          const Gs = ss._blockEntityCollection;
          ss._blockEntityCollection = !1;
          const Ys = vs.i.CreateFromBase64String(ds, fs + Ts++, ss, !0, !1, vs.i.BILINEAR_SAMPLINGMODE);
          ss._blockEntityCollection = Gs;
          const Xs = ss.IK().getLoadedTexturesCache(),
            rs = Xs.indexOf(Ys.getInternalTexture()); - 1 !== rs && Xs.splice(rs, 1), Ys.isRGBD = !0, Ys.wrapU = vs.i.CLAMP_ADDRESSMODE, Ys.wrapV = vs.i.CLAMP_ADDRESSMODE, ss[xs] = Ys, ss.useDelayedTextureLoading = Bs, Us.c.ExpandRGBDTexture(Ys);
          const Es = ss.IK().mK.add((() => {
            Ys.isRGBD = !0;
            const ds = ss.onBeforeRenderObservable.add((() => {
              Ys.isReady() && (ss.onBeforeRenderObservable.remove(ds), Us.c.ExpandRGBDTexture(Ys))
            }))
          }));
          ss.f_.add((() => {
            ss.IK().mK.remove(Es)
          }))
        }
        return ss[xs]
      },
      Zs = ss => ys(ss, "data:image/png;base64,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", "environmentBRDFTexture", "EnvironmentBRDFTexture"),
      Cs = ss => ys(ss, "data:image/png;base64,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", "environmentFuzzBRDFTexture", "EnvironmentFuzzBRDFTexture"),
      As = ss => ys(ss, "data:image/png;base64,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", "openPBREnvironmentBRDFTexture", "OpenPBREnvironmentBRDFTexture");
    var zs = xs(43818),
      as = xs(40273),
      ls = xs(43867),
      os = xs(44005),
      ms = xs(44098);
    class Is extends os.e {
      constructor() {
        super(...arguments), this.BRDF_V_HEIGHT_CORRELATED = !1, this.MS_BRDF_ENERGY_CONSERVATION = !1, this.SPHERICAL_HARMONICS = !1, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !1, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 0, this.CONDUCTOR_SPECULAR_MODEL = 0
      }
    }
    let Qs = (() => {
      var ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es;
      let qs, Ns, Ks, ws, Ls, Vs, Fs, is, Os, ps = ms.b,
        us = [],
        gs = [],
        es = [],
        Rs = [],
        Ss = [],
        cs = [],
        Hs = [],
        vs = [],
        Us = [],
        Ts = [],
        ys = [],
        Zs = [],
        Cs = [],
        As = [],
        zs = [],
        as = [],
        ls = [],
        os = [];
      return ss = class extends ps {
        get useEnergyConservation() {
          return (0, bs.b)(this, ds, "f")
        }
        set useEnergyConservation(ss) {
          (0, bs.d)(this, ds, ss, "f")
        }
        get useSmithVisibilityHeightCorrelated() {
          return (0, bs.b)(this, xs, "f")
        }
        set useSmithVisibilityHeightCorrelated(ss) {
          (0, bs.d)(this, xs, ss, "f")
        }
        get useSphericalHarmonics() {
          return (0, bs.b)(this, fs, "f")
        }
        set useSphericalHarmonics(ss) {
          (0, bs.d)(this, fs, ss, "f")
        }
        get useSpecularGlossinessInputEnergyConservation() {
          return (0, bs.b)(this, Bs, "f")
        }
        set useSpecularGlossinessInputEnergyConservation(ss) {
          (0, bs.d)(this, Bs, ss, "f")
        }
        get mixIblRadianceWithIrradiance() {
          return (0, bs.b)(this, Gs, "f")
        }
        set mixIblRadianceWithIrradiance(ss) {
          (0, bs.d)(this, Gs, ss, "f")
        }
        get useLegacySpecularEnergyConservation() {
          return (0, bs.b)(this, Ys, "f")
        }
        set useLegacySpecularEnergyConservation(ss) {
          (0, bs.d)(this, Ys, ss, "f")
        }
        get baseDiffuseModel() {
          return (0, bs.b)(this, Xs, "f")
        }
        set baseDiffuseModel(ss) {
          (0, bs.d)(this, Xs, ss, "f")
        }
        get dielectricSpecularModel() {
          return (0, bs.b)(this, rs, "f")
        }
        set dielectricSpecularModel(ss) {
          (0, bs.d)(this, rs, ss, "f")
        }
        get conductorSpecularModel() {
          return (0, bs.b)(this, Es, "f")
        }
        set conductorSpecularModel(ss) {
          (0, bs.d)(this, Es, ss, "f")
        }
        _markAllSubMeshesAsMiscDirty() {
          this._internalMarkAllSubMeshesAsMiscDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(qs) {
          let Ns = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(qs, "PBRBRDF", 90, new Is, Ns), this._useEnergyConservation = ss.DEFAULT_USE_ENERGY_CONSERVATION, ds.set(this, (0, bs.l)(this, us, ss.DEFAULT_USE_ENERGY_CONSERVATION)), this._useSmithVisibilityHeightCorrelated = ((0, bs.l)(this, gs), ss.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED), xs.set(this, (0, bs.l)(this, es, ss.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED)), this._useSphericalHarmonics = ((0, bs.l)(this, Rs), ss.DEFAULT_USE_SPHERICAL_HARMONICS), fs.set(this, (0, bs.l)(this, Ss, ss.DEFAULT_USE_SPHERICAL_HARMONICS)), this._useSpecularGlossinessInputEnergyConservation = ((0, bs.l)(this, cs), ss.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION), Bs.set(this, (0, bs.l)(this, Hs, ss.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION)), this._mixIblRadianceWithIrradiance = ((0, bs.l)(this, vs), ss.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE), Gs.set(this, (0, bs.l)(this, Us, ss.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE)), this._useLegacySpecularEnergyConservation = ((0, bs.l)(this, Ts), ss.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION), Ys.set(this, (0, bs.l)(this, ys, ss.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION)), this._baseDiffuseModel = ((0, bs.l)(this, Zs), ss.DEFAULT_DIFFUSE_MODEL), Xs.set(this, (0, bs.l)(this, Cs, ss.DEFAULT_DIFFUSE_MODEL)), this._dielectricSpecularModel = ((0, bs.l)(this, As), ss.DEFAULT_DIELECTRIC_SPECULAR_MODEL), rs.set(this, (0, bs.l)(this, zs, ss.DEFAULT_DIELECTRIC_SPECULAR_MODEL)), this._conductorSpecularModel = ((0, bs.l)(this, as), ss.DEFAULT_CONDUCTOR_SPECULAR_MODEL), Es.set(this, (0, bs.l)(this, ls, ss.DEFAULT_CONDUCTOR_SPECULAR_MODEL)), this._internalMarkAllSubMeshesAsMiscDirty = (0, bs.l)(this, os), this._internalMarkAllSubMeshesAsMiscDirty = qs._dirtyCallbacks[16], this._enable(!0)
        }
        prepareDefines(ss) {
          ss.BRDF_V_HEIGHT_CORRELATED = this._useSmithVisibilityHeightCorrelated, ss.MS_BRDF_ENERGY_CONSERVATION = this._useEnergyConservation && this._useSmithVisibilityHeightCorrelated, ss.SPHERICAL_HARMONICS = this._useSphericalHarmonics, ss.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = this._useSpecularGlossinessInputEnergyConservation, ss.MIX_IBL_RADIANCE_WITH_IRRADIANCE = this._mixIblRadianceWithIrradiance && !this._material._disableLighting, ss.LEGACY_SPECULAR_ENERGY_CONSERVATION = this._useLegacySpecularEnergyConservation, ss.BASE_DIFFUSE_MODEL = this._baseDiffuseModel, ss.DIELECTRIC_SPECULAR_MODEL = this._dielectricSpecularModel, ss.CONDUCTOR_SPECULAR_MODEL = this._conductorSpecularModel
        }
        getClassName() {
          return "PBRBRDFConfiguration"
        }
      }, ds = new WeakMap, xs = new WeakMap, fs = new WeakMap, Bs = new WeakMap, Gs = new WeakMap, Ys = new WeakMap, Xs = new WeakMap, rs = new WeakMap, Es = new WeakMap, (() => {
        const ds = "function" === typeof Symbol && Symbol.metadata ? Object.create(ps[Symbol.metadata] ?? null) : void 0;
        qs = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsMiscDirty")], Ns = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsMiscDirty")], Ks = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsMiscDirty")], ws = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsMiscDirty")], Ls = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsMiscDirty")], Vs = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsMiscDirty")], Fs = [(0, Ws.I)("baseDiffuseModel"), (0, Ws.e)("_markAllSubMeshesAsMiscDirty")], is = [(0, Ws.I)("dielectricSpecularModel"), (0, Ws.e)("_markAllSubMeshesAsMiscDirty")], Os = [(0, Ws.I)("conductorSpecularModel"), (0, Ws.e)("_markAllSubMeshesAsMiscDirty")], (0, bs.h)(ss, null, qs, {
          kind: "accessor",
          name: "useEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: ss => "useEnergyConservation" in ss,
            get: ss => ss.useEnergyConservation,
            set: (ss, ds) => {
              ss.useEnergyConservation = ds
            }
          },
          metadata: ds
        }, us, gs), (0, bs.h)(ss, null, Ns, {
          kind: "accessor",
          name: "useSmithVisibilityHeightCorrelated",
          static: !1,
          private: !1,
          access: {
            has: ss => "useSmithVisibilityHeightCorrelated" in ss,
            get: ss => ss.useSmithVisibilityHeightCorrelated,
            set: (ss, ds) => {
              ss.useSmithVisibilityHeightCorrelated = ds
            }
          },
          metadata: ds
        }, es, Rs), (0, bs.h)(ss, null, Ks, {
          kind: "accessor",
          name: "useSphericalHarmonics",
          static: !1,
          private: !1,
          access: {
            has: ss => "useSphericalHarmonics" in ss,
            get: ss => ss.useSphericalHarmonics,
            set: (ss, ds) => {
              ss.useSphericalHarmonics = ds
            }
          },
          metadata: ds
        }, Ss, cs), (0, bs.h)(ss, null, ws, {
          kind: "accessor",
          name: "useSpecularGlossinessInputEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: ss => "useSpecularGlossinessInputEnergyConservation" in ss,
            get: ss => ss.useSpecularGlossinessInputEnergyConservation,
            set: (ss, ds) => {
              ss.useSpecularGlossinessInputEnergyConservation = ds
            }
          },
          metadata: ds
        }, Hs, vs), (0, bs.h)(ss, null, Ls, {
          kind: "accessor",
          name: "mixIblRadianceWithIrradiance",
          static: !1,
          private: !1,
          access: {
            has: ss => "mixIblRadianceWithIrradiance" in ss,
            get: ss => ss.mixIblRadianceWithIrradiance,
            set: (ss, ds) => {
              ss.mixIblRadianceWithIrradiance = ds
            }
          },
          metadata: ds
        }, Us, Ts), (0, bs.h)(ss, null, Vs, {
          kind: "accessor",
          name: "useLegacySpecularEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: ss => "useLegacySpecularEnergyConservation" in ss,
            get: ss => ss.useLegacySpecularEnergyConservation,
            set: (ss, ds) => {
              ss.useLegacySpecularEnergyConservation = ds
            }
          },
          metadata: ds
        }, ys, Zs), (0, bs.h)(ss, null, Fs, {
          kind: "accessor",
          name: "baseDiffuseModel",
          static: !1,
          private: !1,
          access: {
            has: ss => "baseDiffuseModel" in ss,
            get: ss => ss.baseDiffuseModel,
            set: (ss, ds) => {
              ss.baseDiffuseModel = ds
            }
          },
          metadata: ds
        }, Cs, As), (0, bs.h)(ss, null, is, {
          kind: "accessor",
          name: "dielectricSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: ss => "dielectricSpecularModel" in ss,
            get: ss => ss.dielectricSpecularModel,
            set: (ss, ds) => {
              ss.dielectricSpecularModel = ds
            }
          },
          metadata: ds
        }, zs, as), (0, bs.h)(ss, null, Os, {
          kind: "accessor",
          name: "conductorSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: ss => "conductorSpecularModel" in ss,
            get: ss => ss.conductorSpecularModel,
            set: (ss, ds) => {
              ss.conductorSpecularModel = ds
            }
          },
          metadata: ds
        }, ls, os), ds && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ds
        })
      })(), ss.DEFAULT_USE_ENERGY_CONSERVATION = !0, ss.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED = !0, ss.DEFAULT_USE_SPHERICAL_HARMONICS = !0, ss.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION = !0, ss.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, ss.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION = !0, ss.DEFAULT_DIFFUSE_MODEL = 0, ss.DEFAULT_DIELECTRIC_SPECULAR_MODEL = 0, ss.DEFAULT_CONDUCTOR_SPECULAR_MODEL = 0, ss
    })();
    var ks = xs(43992),
      Ps = xs(40390),
      ns = xs(43998),
      Ms = xs(43843),
      ts = xs(44082),
      hs = xs(44075),
      Ds = xs(44086),
      sj = xs(44060);
    class jj extends os.e {
      constructor() {
        super(...arguments), this.CLEARCOAT = !1, this.CLEARCOAT_DEFAULTIOR = !1, this.CLEARCOAT_TEXTURE = !1, this.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this.CLEARCOAT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, this.CLEARCOAT_BUMP = !1, this.CLEARCOAT_BUMPDIRECTUV = 0, this.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, this.CLEARCOAT_REMAP_F0 = !1, this.CLEARCOAT_TINT = !1, this.CLEARCOAT_TINT_TEXTURE = !1, this.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TINT_GAMMATEXTURE = !1
      }
    }
    let dj = (() => {
      var ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es;
      let qs, Ns, Ks, ws, Ls, Vs, Fs, is, Os, ps, us, gs, es, Rs, Ss = ms.b,
        cs = [],
        Hs = [],
        vs = [],
        Us = [],
        Ts = [],
        ys = [],
        Zs = [],
        Cs = [],
        As = [],
        zs = [],
        as = [],
        ls = [],
        os = [],
        Is = [],
        Qs = [],
        ks = [],
        ns = [],
        Ms = [],
        ts = [],
        Ds = [],
        dj = [],
        xj = [],
        fj = [],
        Jj = [],
        Bj = [],
        Gj = [],
        Yj = [],
        Xj = [];
      return ss = class extends Ss {
        get isEnabled() {
          return (0, bs.b)(this, ds, "f")
        }
        set isEnabled(ss) {
          (0, bs.d)(this, ds, ss, "f")
        }
        get indexOfRefraction() {
          return (0, bs.b)(this, xs, "f")
        }
        set indexOfRefraction(ss) {
          (0, bs.d)(this, xs, ss, "f")
        }
        get texture() {
          return (0, bs.b)(this, fs, "f")
        }
        set texture(ss) {
          (0, bs.d)(this, fs, ss, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, bs.b)(this, Bs, "f")
        }
        set useRoughnessFromMainTexture(ss) {
          (0, bs.d)(this, Bs, ss, "f")
        }
        get textureRoughness() {
          return (0, bs.b)(this, Gs, "f")
        }
        set textureRoughness(ss) {
          (0, bs.d)(this, Gs, ss, "f")
        }
        get remapF0OnInterfaceChange() {
          return (0, bs.b)(this, Ys, "f")
        }
        set remapF0OnInterfaceChange(ss) {
          (0, bs.d)(this, Ys, ss, "f")
        }
        get bumpTexture() {
          return (0, bs.b)(this, Xs, "f")
        }
        set bumpTexture(ss) {
          (0, bs.d)(this, Xs, ss, "f")
        }
        get isTintEnabled() {
          return (0, bs.b)(this, rs, "f")
        }
        set isTintEnabled(ss) {
          (0, bs.d)(this, rs, ss, "f")
        }
        get tintTexture() {
          return (0, bs.b)(this, Es, "f")
        }
        set tintTexture(ss) {
          (0, bs.d)(this, Es, ss, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(qs) {
          let Ns = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(qs, "PBRClearCoat", 100, new jj, Ns), this._isEnabled = !1, ds.set(this, (0, bs.l)(this, cs, !1)), this.intensity = ((0, bs.l)(this, Hs), (0, bs.l)(this, vs, 1)), this.roughness = ((0, bs.l)(this, Us), (0, bs.l)(this, Ts, 0)), this._indexOfRefraction = ((0, bs.l)(this, ys), ss._DefaultIndexOfRefraction), xs.set(this, (0, bs.l)(this, Zs, ss._DefaultIndexOfRefraction)), this._texture = ((0, bs.l)(this, Cs), null), fs.set(this, (0, bs.l)(this, As, null)), this._useRoughnessFromMainTexture = ((0, bs.l)(this, zs), !0), Bs.set(this, (0, bs.l)(this, as, !0)), this._textureRoughness = ((0, bs.l)(this, ls), null), Gs.set(this, (0, bs.l)(this, os, null)), this._remapF0OnInterfaceChange = ((0, bs.l)(this, Is), !0), Ys.set(this, (0, bs.l)(this, Qs, !0)), this._bumpTexture = ((0, bs.l)(this, ks), null), Xs.set(this, (0, bs.l)(this, ns, null)), this._isTintEnabled = ((0, bs.l)(this, Ms), !1), rs.set(this, (0, bs.l)(this, ts, !1)), this.tintColor = ((0, bs.l)(this, Ds), (0, bs.l)(this, dj, Ps.c.White())), this.tintColorAtDistance = ((0, bs.l)(this, xj), (0, bs.l)(this, fj, 1)), this.tintThickness = ((0, bs.l)(this, Jj), (0, bs.l)(this, Bj, 1)), this._tintTexture = ((0, bs.l)(this, Gj), null), Es.set(this, (0, bs.l)(this, Yj, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, bs.l)(this, Xj), this._internalMarkAllSubMeshesAsTexturesDirty = qs._dirtyCallbacks[1]
        }
        isReadyForSubMesh(ss, ds, xs) {
          if (!this._isEnabled) return !0;
          const fs = this._material._disableBumpMap;
          if (ss._areTexturesDirty && ds.texturesEnabled) {
            if (this._texture && hs.b.ClearCoatTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && hs.b.ClearCoatTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1;
            if (xs.getCaps().standardDerivatives && this._bumpTexture && hs.b.ClearCoatBumpTextureEnabled && !fs && !this._bumpTexture.isReady()) return !1;
            if (this._isTintEnabled && this._tintTexture && hs.b.ClearCoatTintTextureEnabled && !this._tintTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(ds, xs) {
          this._isEnabled ? (ds.CLEARCOAT = !0, ds.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, ds.CLEARCOAT_REMAP_F0 = this._remapF0OnInterfaceChange, ds._areTexturesDirty && xs.texturesEnabled && (this._texture && hs.b.ClearCoatTextureEnabled ? (0, sj.jb)(this._texture, ds, "CLEARCOAT_TEXTURE") : ds.CLEARCOAT_TEXTURE = !1, this._textureRoughness && hs.b.ClearCoatTextureEnabled ? (0, sj.jb)(this._textureRoughness, ds, "CLEARCOAT_TEXTURE_ROUGHNESS") : ds.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this._bumpTexture && hs.b.ClearCoatBumpTextureEnabled ? (0, sj.jb)(this._bumpTexture, ds, "CLEARCOAT_BUMP") : ds.CLEARCOAT_BUMP = !1, ds.CLEARCOAT_DEFAULTIOR = this._indexOfRefraction === ss._DefaultIndexOfRefraction, this._isTintEnabled ? (ds.CLEARCOAT_TINT = !0, this._tintTexture && hs.b.ClearCoatTintTextureEnabled ? ((0, sj.jb)(this._tintTexture, ds, "CLEARCOAT_TINT_TEXTURE"), ds.CLEARCOAT_TINT_GAMMATEXTURE = this._tintTexture.gammaSpace) : ds.CLEARCOAT_TINT_TEXTURE = !1) : (ds.CLEARCOAT_TINT = !1, ds.CLEARCOAT_TINT_TEXTURE = !1))) : (ds.CLEARCOAT = !1, ds.CLEARCOAT_TEXTURE = !1, ds.CLEARCOAT_TEXTURE_ROUGHNESS = !1, ds.CLEARCOAT_BUMP = !1, ds.CLEARCOAT_TINT = !1, ds.CLEARCOAT_TINT_TEXTURE = !1, ds.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, ds.CLEARCOAT_DEFAULTIOR = !1, ds.CLEARCOAT_TEXTUREDIRECTUV = 0, ds.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, ds.CLEARCOAT_BUMPDIRECTUV = 0, ds.CLEARCOAT_REMAP_F0 = !1, ds.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, ds.CLEARCOAT_TINT_GAMMATEXTURE = !1)
        }
        bindForSubMesh(ss, ds, xs, fs) {
          if (!this._isEnabled) return;
          const Bs = fs.materialDefines,
            Gs = this._material.isFrozen,
            Ys = this._material._disableBumpMap,
            Xs = this._material._invertNormalMapX,
            rs = this._material._invertNormalMapY;
          if (!ss.useUbo || !Gs || !ss.isSync) {
            (this._texture || this._textureRoughness) && hs.b.ClearCoatTextureEnabled && (ss.updateFloat4("vClearCoatInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, sj.H)(this._texture, ss, "clearCoat"), this._textureRoughness && !Bs.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, sj.H)(this._textureRoughness, ss, "clearCoatRoughness")), this._bumpTexture && xs.getCaps().standardDerivatives && hs.b.ClearCoatTextureEnabled && !Ys && (ss.updateFloat2("vClearCoatBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level), (0, sj.H)(this._bumpTexture, ss, "clearCoatBump"), ds._mirroredCameraPosition ? ss.updateFloat2("vClearCoatTangentSpaceParams", Xs ? 1 : -1, rs ? 1 : -1) : ss.updateFloat2("vClearCoatTangentSpaceParams", Xs ? -1 : 1, rs ? -1 : 1)), this._tintTexture && hs.b.ClearCoatTintTextureEnabled && (ss.updateFloat2("vClearCoatTintInfos", this._tintTexture.coordinatesIndex, this._tintTexture.level), (0, sj.H)(this._tintTexture, ss, "clearCoatTint")), ss.updateFloat2("vClearCoatParams", this.intensity, this.roughness);
            const fs = 1 - this._indexOfRefraction,
              Gs = 1 + this._indexOfRefraction,
              Es = Math.pow(-fs / Gs, 2),
              qs = 1 / this._indexOfRefraction;
            ss.updateFloat4("vClearCoatRefractionParams", Es, qs, fs, Gs), this._isTintEnabled && (ss.updateFloat4("vClearCoatTintParams", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintThickness)), ss.updateFloat("clearCoatColorAtDistance", Math.max(1e-5, this.tintColorAtDistance)))
          }
          ds.texturesEnabled && (this._texture && hs.b.ClearCoatTextureEnabled && ss.setTexture("clearCoatSampler", this._texture), this._textureRoughness && !Bs.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && hs.b.ClearCoatTextureEnabled && ss.setTexture("clearCoatRoughnessSampler", this._textureRoughness), this._bumpTexture && xs.getCaps().standardDerivatives && hs.b.ClearCoatBumpTextureEnabled && !Ys && ss.setTexture("clearCoatBumpSampler", this._bumpTexture), this._isTintEnabled && this._tintTexture && hs.b.ClearCoatTintTextureEnabled && ss.setTexture("clearCoatTintSampler", this._tintTexture))
        }
        hasTexture(ss) {
          return this._texture === ss || (this._textureRoughness === ss || (this._bumpTexture === ss || this._tintTexture === ss))
        }
        getActiveTextures(ss) {
          this._texture && ss.push(this._texture), this._textureRoughness && ss.push(this._textureRoughness), this._bumpTexture && ss.push(this._bumpTexture), this._tintTexture && ss.push(this._tintTexture)
        }
        getAnimatables(ss) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && ss.push(this._texture), this._textureRoughness && this._textureRoughness.animations && this._textureRoughness.animations.length > 0 && ss.push(this._textureRoughness), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && ss.push(this._bumpTexture), this._tintTexture && this._tintTexture.animations && this._tintTexture.animations.length > 0 && ss.push(this._tintTexture)
        }
        dispose(ss) {
          ss && (this._texture?.dispose(), this._textureRoughness?.dispose(), this._bumpTexture?.dispose(), this._tintTexture?.dispose())
        }
        getClassName() {
          return "PBRClearCoatConfiguration"
        }
        addFallbacks(ss, ds, xs) {
          return ss.CLEARCOAT_BUMP && ds.addFallback(xs++, "CLEARCOAT_BUMP"), ss.CLEARCOAT_TINT && ds.addFallback(xs++, "CLEARCOAT_TINT"), ss.CLEARCOAT && ds.addFallback(xs++, "CLEARCOAT"), xs
        }
        getSamplers(ss) {
          ss.push("clearCoatSampler", "clearCoatRoughnessSampler", "clearCoatBumpSampler", "clearCoatTintSampler")
        }
        getUniforms() {
          return {
            ubo: [{
              name: "vClearCoatParams",
              size: 2,
              type: "vec2"
            }, {
              name: "vClearCoatRefractionParams",
              size: 4,
              type: "vec4"
            }, {
              name: "vClearCoatInfos",
              size: 4,
              type: "vec4"
            }, {
              name: "clearCoatMatrix",
              size: 16,
              type: "mat4"
            }, {
              name: "clearCoatRoughnessMatrix",
              size: 16,
              type: "mat4"
            }, {
              name: "vClearCoatBumpInfos",
              size: 2,
              type: "vec2"
            }, {
              name: "vClearCoatTangentSpaceParams",
              size: 2,
              type: "vec2"
            }, {
              name: "clearCoatBumpMatrix",
              size: 16,
              type: "mat4"
            }, {
              name: "vClearCoatTintParams",
              size: 4,
              type: "vec4"
            }, {
              name: "clearCoatColorAtDistance",
              size: 1,
              type: "float"
            }, {
              name: "vClearCoatTintInfos",
              size: 2,
              type: "vec2"
            }, {
              name: "clearCoatTintMatrix",
              size: 16,
              type: "mat4"
            }]
          }
        }
      }, ds = new WeakMap, xs = new WeakMap, fs = new WeakMap, Bs = new WeakMap, Gs = new WeakMap, Ys = new WeakMap, Xs = new WeakMap, rs = new WeakMap, Es = new WeakMap, (() => {
        const ds = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ss[Symbol.metadata] ?? null) : void 0;
        qs = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Ns = [(0, Ws.I)()], Ks = [(0, Ws.I)()], ws = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Ls = [(0, Ws.A)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Vs = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Fs = [(0, Ws.A)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], is = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Os = [(0, Ws.A)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], ps = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], us = [(0, Ws.p)()], gs = [(0, Ws.I)()], es = [(0, Ws.I)()], Rs = [(0, Ws.A)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], (0, bs.h)(ss, null, qs, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isEnabled" in ss,
            get: ss => ss.isEnabled,
            set: (ss, ds) => {
              ss.isEnabled = ds
            }
          },
          metadata: ds
        }, cs, Hs), (0, bs.h)(ss, null, ws, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: ss => "indexOfRefraction" in ss,
            get: ss => ss.indexOfRefraction,
            set: (ss, ds) => {
              ss.indexOfRefraction = ds
            }
          },
          metadata: ds
        }, Zs, Cs), (0, bs.h)(ss, null, Ls, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ss => "texture" in ss,
            get: ss => ss.texture,
            set: (ss, ds) => {
              ss.texture = ds
            }
          },
          metadata: ds
        }, As, zs), (0, bs.h)(ss, null, Vs, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "useRoughnessFromMainTexture" in ss,
            get: ss => ss.useRoughnessFromMainTexture,
            set: (ss, ds) => {
              ss.useRoughnessFromMainTexture = ds
            }
          },
          metadata: ds
        }, as, ls), (0, bs.h)(ss, null, Fs, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: ss => "textureRoughness" in ss,
            get: ss => ss.textureRoughness,
            set: (ss, ds) => {
              ss.textureRoughness = ds
            }
          },
          metadata: ds
        }, os, Is), (0, bs.h)(ss, null, is, {
          kind: "accessor",
          name: "remapF0OnInterfaceChange",
          static: !1,
          private: !1,
          access: {
            has: ss => "remapF0OnInterfaceChange" in ss,
            get: ss => ss.remapF0OnInterfaceChange,
            set: (ss, ds) => {
              ss.remapF0OnInterfaceChange = ds
            }
          },
          metadata: ds
        }, Qs, ks), (0, bs.h)(ss, null, Os, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "bumpTexture" in ss,
            get: ss => ss.bumpTexture,
            set: (ss, ds) => {
              ss.bumpTexture = ds
            }
          },
          metadata: ds
        }, ns, Ms), (0, bs.h)(ss, null, ps, {
          kind: "accessor",
          name: "isTintEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isTintEnabled" in ss,
            get: ss => ss.isTintEnabled,
            set: (ss, ds) => {
              ss.isTintEnabled = ds
            }
          },
          metadata: ds
        }, ts, Ds), (0, bs.h)(ss, null, Rs, {
          kind: "accessor",
          name: "tintTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "tintTexture" in ss,
            get: ss => ss.tintTexture,
            set: (ss, ds) => {
              ss.tintTexture = ds
            }
          },
          metadata: ds
        }, Yj, Xj), (0, bs.h)(null, null, Ns, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "intensity" in ss,
            get: ss => ss.intensity,
            set: (ss, ds) => {
              ss.intensity = ds
            }
          },
          metadata: ds
        }, vs, Us), (0, bs.h)(null, null, Ks, {
          kind: "field",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: ss => "roughness" in ss,
            get: ss => ss.roughness,
            set: (ss, ds) => {
              ss.roughness = ds
            }
          },
          metadata: ds
        }, Ts, ys), (0, bs.h)(null, null, us, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "tintColor" in ss,
            get: ss => ss.tintColor,
            set: (ss, ds) => {
              ss.tintColor = ds
            }
          },
          metadata: ds
        }, dj, xj), (0, bs.h)(null, null, gs, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: ss => "tintColorAtDistance" in ss,
            get: ss => ss.tintColorAtDistance,
            set: (ss, ds) => {
              ss.tintColorAtDistance = ds
            }
          },
          metadata: ds
        }, fj, Jj), (0, bs.h)(null, null, es, {
          kind: "field",
          name: "tintThickness",
          static: !1,
          private: !1,
          access: {
            has: ss => "tintThickness" in ss,
            get: ss => ss.tintThickness,
            set: (ss, ds) => {
              ss.tintThickness = ds
            }
          },
          metadata: ds
        }, Bj, Gj), ds && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ds
        })
      })(), ss._DefaultIndexOfRefraction = 1.5, ss
    })();
    class xj extends os.e {
      constructor() {
        super(...arguments), this.IRIDESCENCE = !1, this.IRIDESCENCE_TEXTURE = !1, this.IRIDESCENCE_TEXTUREDIRECTUV = 0, this.IRIDESCENCE_THICKNESS_TEXTURE = !1, this.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0
      }
    }
    let fj = (() => {
      var ss, ds, xs, fs;
      let Bs, Gs, Ys, Xs, rs, Es, qs, Ns = ms.b,
        Ks = [],
        ws = [],
        Ls = [],
        Vs = [],
        Fs = [],
        is = [],
        Os = [],
        ps = [],
        us = [],
        gs = [],
        es = [],
        Rs = [],
        Ss = [],
        cs = [];
      return ss = class extends Ns {
        get isEnabled() {
          return (0, bs.b)(this, ds, "f")
        }
        set isEnabled(ss) {
          (0, bs.d)(this, ds, ss, "f")
        }
        get texture() {
          return (0, bs.b)(this, xs, "f")
        }
        set texture(ss) {
          (0, bs.d)(this, xs, ss, "f")
        }
        get thicknessTexture() {
          return (0, bs.b)(this, fs, "f")
        }
        set thicknessTexture(ss) {
          (0, bs.d)(this, fs, ss, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(Bs) {
          let Gs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(Bs, "PBRIridescence", 110, new xj, Gs), this._isEnabled = !1, ds.set(this, (0, bs.l)(this, Ks, !1)), this.intensity = ((0, bs.l)(this, ws), (0, bs.l)(this, Ls, 1)), this.minimumThickness = ((0, bs.l)(this, Vs), (0, bs.l)(this, Fs, ss._DefaultMinimumThickness)), this.maximumThickness = ((0, bs.l)(this, is), (0, bs.l)(this, Os, ss._DefaultMaximumThickness)), this.indexOfRefraction = ((0, bs.l)(this, ps), (0, bs.l)(this, us, ss._DefaultIndexOfRefraction)), this._texture = ((0, bs.l)(this, gs), null), xs.set(this, (0, bs.l)(this, es, null)), this._thicknessTexture = ((0, bs.l)(this, Rs), null), fs.set(this, (0, bs.l)(this, Ss, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, bs.l)(this, cs), this._internalMarkAllSubMeshesAsTexturesDirty = Bs._dirtyCallbacks[1]
        }
        isReadyForSubMesh(ss, ds) {
          if (!this._isEnabled) return !0;
          if (ss._areTexturesDirty && ds.texturesEnabled) {
            if (this._texture && hs.b.IridescenceTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._thicknessTexture && hs.b.IridescenceTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(ss, ds) {
          this._isEnabled ? (ss.IRIDESCENCE = !0, ss._areTexturesDirty && ds.texturesEnabled && (this._texture && hs.b.IridescenceTextureEnabled ? (0, sj.jb)(this._texture, ss, "IRIDESCENCE_TEXTURE") : ss.IRIDESCENCE_TEXTURE = !1, this._thicknessTexture && hs.b.IridescenceTextureEnabled ? (0, sj.jb)(this._thicknessTexture, ss, "IRIDESCENCE_THICKNESS_TEXTURE") : ss.IRIDESCENCE_THICKNESS_TEXTURE = !1)) : (ss.IRIDESCENCE = !1, ss.IRIDESCENCE_TEXTURE = !1, ss.IRIDESCENCE_THICKNESS_TEXTURE = !1, ss.IRIDESCENCE_TEXTUREDIRECTUV = 0, ss.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0)
        }
        bindForSubMesh(ss, ds) {
          if (!this._isEnabled) return;
          const xs = this._material.isFrozen;
          ss.useUbo && xs && ss.isSync || ((this._texture || this._thicknessTexture) && hs.b.IridescenceTextureEnabled && (ss.updateFloat4("vIridescenceInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._thicknessTexture?.coordinatesIndex ?? 0, this._thicknessTexture?.level ?? 0), this._texture && (0, sj.H)(this._texture, ss, "iridescence"), this._thicknessTexture && (0, sj.H)(this._thicknessTexture, ss, "iridescenceThickness")), ss.updateFloat4("vIridescenceParams", this.intensity, this.indexOfRefraction, this.minimumThickness, this.maximumThickness)), ds.texturesEnabled && (this._texture && hs.b.IridescenceTextureEnabled && ss.setTexture("iridescenceSampler", this._texture), this._thicknessTexture && hs.b.IridescenceTextureEnabled && ss.setTexture("iridescenceThicknessSampler", this._thicknessTexture))
        }
        hasTexture(ss) {
          return this._texture === ss || this._thicknessTexture === ss
        }
        getActiveTextures(ss) {
          this._texture && ss.push(this._texture), this._thicknessTexture && ss.push(this._thicknessTexture)
        }
        getAnimatables(ss) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && ss.push(this._texture), this._thicknessTexture && this._thicknessTexture.animations && this._thicknessTexture.animations.length > 0 && ss.push(this._thicknessTexture)
        }
        dispose(ss) {
          ss && (this._texture?.dispose(), this._thicknessTexture?.dispose())
        }
        getClassName() {
          return "PBRIridescenceConfiguration"
        }
        addFallbacks(ss, ds, xs) {
          return ss.IRIDESCENCE && ds.addFallback(xs++, "IRIDESCENCE"), xs
        }
        getSamplers(ss) {
          ss.push("iridescenceSampler", "iridescenceThicknessSampler")
        }
        getUniforms() {
          return {
            ubo: [{
              name: "vIridescenceParams",
              size: 4,
              type: "vec4"
            }, {
              name: "vIridescenceInfos",
              size: 4,
              type: "vec4"
            }, {
              name: "iridescenceMatrix",
              size: 16,
              type: "mat4"
            }, {
              name: "iridescenceThicknessMatrix",
              size: 16,
              type: "mat4"
            }]
          }
        }
      }, ds = new WeakMap, xs = new WeakMap, fs = new WeakMap, (() => {
        const ds = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ns[Symbol.metadata] ?? null) : void 0;
        Bs = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Gs = [(0, Ws.I)()], Ys = [(0, Ws.I)()], Xs = [(0, Ws.I)()], rs = [(0, Ws.I)()], Es = [(0, Ws.A)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], qs = [(0, Ws.A)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], (0, bs.h)(ss, null, Bs, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isEnabled" in ss,
            get: ss => ss.isEnabled,
            set: (ss, ds) => {
              ss.isEnabled = ds
            }
          },
          metadata: ds
        }, Ks, ws), (0, bs.h)(ss, null, Es, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ss => "texture" in ss,
            get: ss => ss.texture,
            set: (ss, ds) => {
              ss.texture = ds
            }
          },
          metadata: ds
        }, es, Rs), (0, bs.h)(ss, null, qs, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "thicknessTexture" in ss,
            get: ss => ss.thicknessTexture,
            set: (ss, ds) => {
              ss.thicknessTexture = ds
            }
          },
          metadata: ds
        }, Ss, cs), (0, bs.h)(null, null, Gs, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "intensity" in ss,
            get: ss => ss.intensity,
            set: (ss, ds) => {
              ss.intensity = ds
            }
          },
          metadata: ds
        }, Ls, Vs), (0, bs.h)(null, null, Ys, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: ss => "minimumThickness" in ss,
            get: ss => ss.minimumThickness,
            set: (ss, ds) => {
              ss.minimumThickness = ds
            }
          },
          metadata: ds
        }, Fs, is), (0, bs.h)(null, null, Xs, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: ss => "maximumThickness" in ss,
            get: ss => ss.maximumThickness,
            set: (ss, ds) => {
              ss.maximumThickness = ds
            }
          },
          metadata: ds
        }, Os, ps), (0, bs.h)(null, null, rs, {
          kind: "field",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: ss => "indexOfRefraction" in ss,
            get: ss => ss.indexOfRefraction,
            set: (ss, ds) => {
              ss.indexOfRefraction = ds
            }
          },
          metadata: ds
        }, us, gs), ds && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ds
        })
      })(), ss._DefaultMinimumThickness = 100, ss._DefaultMaximumThickness = 400, ss._DefaultIndexOfRefraction = 1.3, ss
    })();
    class Jj extends os.e {
      constructor() {
        super(...arguments), this.ANISOTROPIC = !1, this.ANISOTROPIC_TEXTURE = !1, this.ANISOTROPIC_TEXTUREDIRECTUV = 0, this.ANISOTROPIC_LEGACY = !1, this.MAINUV1 = !1
      }
    }
    let Bj = (() => {
      var ss, ds, xs, fs;
      let Bs, Gs, Ys, Xs, rs, Es = ms.b,
        qs = [],
        Ns = [],
        Ks = [],
        ws = [],
        Ls = [],
        Vs = [],
        Fs = [],
        is = [],
        Os = [],
        ps = [];
      return ss = class extends Es {
        get isEnabled() {
          return (0, bs.b)(this, ds, "f")
        }
        set isEnabled(ss) {
          (0, bs.d)(this, ds, ss, "f")
        }
        set angle(ss) {
          this.direction.x = Math.cos(ss), this.direction.y = Math.sin(ss)
        }
        get angle() {
          return Math.atan2(this.direction.y, this.direction.x)
        }
        get texture() {
          return (0, bs.b)(this, xs, "f")
        }
        set texture(ss) {
          (0, bs.d)(this, xs, ss, "f")
        }
        get legacy() {
          return (0, bs.b)(this, fs, "f")
        }
        set legacy(ss) {
          (0, bs.d)(this, fs, ss, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        _markAllSubMeshesAsMiscDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsMiscDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(ss) {
          let Bs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(ss, "PBRAnisotropic", 110, new Jj, Bs), this._isEnabled = !1, ds.set(this, (0, bs.l)(this, qs, !1)), this.intensity = ((0, bs.l)(this, Ns), (0, bs.l)(this, Ks, 1)), this.direction = ((0, bs.l)(this, ws), (0, bs.l)(this, Ls, new as.m(1, 0))), this._texture = ((0, bs.l)(this, Vs), null), xs.set(this, (0, bs.l)(this, Fs, null)), this._legacy = ((0, bs.l)(this, is), !1), fs.set(this, (0, bs.l)(this, Os, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, bs.l)(this, ps), this._internalMarkAllSubMeshesAsTexturesDirty = ss._dirtyCallbacks[1], this._internalMarkAllSubMeshesAsMiscDirty = ss._dirtyCallbacks[16]
        }
        isReadyForSubMesh(ss, ds) {
          return !this._isEnabled || !(ss._areTexturesDirty && ds.texturesEnabled && this._texture && hs.b.AnisotropicTextureEnabled && !this._texture.isReadyOrNotBlocking())
        }
        prepareDefinesBeforeAttributes(ss, ds, xs) {
          this._isEnabled ? (ss.ANISOTROPIC = this._isEnabled, this._isEnabled && !xs.isVerticesDataPresent(ls.l.TangentKind) && (ss._needUVs = !0, ss.MAINUV1 = !0), ss._areTexturesDirty && ds.texturesEnabled && (this._texture && hs.b.AnisotropicTextureEnabled ? (0, sj.jb)(this._texture, ss, "ANISOTROPIC_TEXTURE") : ss.ANISOTROPIC_TEXTURE = !1), ss._areMiscDirty && (ss.ANISOTROPIC_LEGACY = this._legacy)) : (ss.ANISOTROPIC = !1, ss.ANISOTROPIC_TEXTURE = !1, ss.ANISOTROPIC_TEXTUREDIRECTUV = 0, ss.ANISOTROPIC_LEGACY = !1)
        }
        bindForSubMesh(ss, ds) {
          if (!this._isEnabled) return;
          const xs = this._material.isFrozen;
          ss.useUbo && xs && ss.isSync || (this._texture && hs.b.AnisotropicTextureEnabled && (ss.updateFloat2("vAnisotropyInfos", this._texture.coordinatesIndex, this._texture.level), (0, sj.H)(this._texture, ss, "anisotropy")), ss.updateFloat3("vAnisotropy", this.direction.x, this.direction.y, this.intensity)), ds.texturesEnabled && this._texture && hs.b.AnisotropicTextureEnabled && ss.setTexture("anisotropySampler", this._texture)
        }
        hasTexture(ss) {
          return this._texture === ss
        }
        getActiveTextures(ss) {
          this._texture && ss.push(this._texture)
        }
        getAnimatables(ss) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && ss.push(this._texture)
        }
        dispose(ss) {
          ss && this._texture && this._texture.dispose()
        }
        getClassName() {
          return "PBRAnisotropicConfiguration"
        }
        addFallbacks(ss, ds, xs) {
          return ss.ANISOTROPIC && ds.addFallback(xs++, "ANISOTROPIC"), xs
        }
        getSamplers(ss) {
          ss.push("anisotropySampler")
        }
        getUniforms() {
          return {
            ubo: [{
              name: "vAnisotropy",
              size: 3,
              type: "vec3"
            }, {
              name: "vAnisotropyInfos",
              size: 2,
              type: "vec2"
            }, {
              name: "anisotropyMatrix",
              size: 16,
              type: "mat4"
            }]
          }
        }
        parse(ss, ds, xs) {
          super.parse(ss, ds, xs), void 0 === ss.legacy && (this.legacy = !0)
        }
      }, ds = new WeakMap, xs = new WeakMap, fs = new WeakMap, (() => {
        const ds = "function" === typeof Symbol && Symbol.metadata ? Object.create(Es[Symbol.metadata] ?? null) : void 0;
        Bs = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Gs = [(0, Ws.I)()], Ys = [(0, Ws.E)()], Xs = [(0, Ws.A)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], rs = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsMiscDirty")], (0, bs.h)(ss, null, Bs, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isEnabled" in ss,
            get: ss => ss.isEnabled,
            set: (ss, ds) => {
              ss.isEnabled = ds
            }
          },
          metadata: ds
        }, qs, Ns), (0, bs.h)(ss, null, Xs, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ss => "texture" in ss,
            get: ss => ss.texture,
            set: (ss, ds) => {
              ss.texture = ds
            }
          },
          metadata: ds
        }, Fs, is), (0, bs.h)(ss, null, rs, {
          kind: "accessor",
          name: "legacy",
          static: !1,
          private: !1,
          access: {
            has: ss => "legacy" in ss,
            get: ss => ss.legacy,
            set: (ss, ds) => {
              ss.legacy = ds
            }
          },
          metadata: ds
        }, Os, ps), (0, bs.h)(null, null, Gs, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "intensity" in ss,
            get: ss => ss.intensity,
            set: (ss, ds) => {
              ss.intensity = ds
            }
          },
          metadata: ds
        }, Ks, ws), (0, bs.h)(null, null, Ys, {
          kind: "field",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: ss => "direction" in ss,
            get: ss => ss.direction,
            set: (ss, ds) => {
              ss.direction = ds
            }
          },
          metadata: ds
        }, Ls, Vs), ds && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ds
        })
      })(), ss
    })();
    class Gj extends os.e {
      constructor() {
        super(...arguments), this.SHEEN = !1, this.SHEEN_TEXTURE = !1, this.SHEEN_GAMMATEXTURE = !1, this.SHEEN_TEXTURE_ROUGHNESS = !1, this.SHEEN_TEXTUREDIRECTUV = 0, this.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0, this.SHEEN_LINKWITHALBEDO = !1, this.SHEEN_ROUGHNESS = !1, this.SHEEN_ALBEDOSCALING = !1, this.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1
      }
    }
    let Yj = (() => {
      var ss, ds, xs, fs, Bs, Gs, Ys, Xs;
      let rs, Es, qs, Ns, Ks, ws, Ls, Vs, Fs, is = ms.b,
        Os = [],
        ps = [],
        us = [],
        gs = [],
        es = [],
        Rs = [],
        Ss = [],
        cs = [],
        Hs = [],
        vs = [],
        Us = [],
        Ts = [],
        ys = [],
        Zs = [],
        Cs = [],
        As = [],
        zs = [],
        as = [];
      return ss = class extends is {
        get isEnabled() {
          return (0, bs.b)(this, ds, "f")
        }
        set isEnabled(ss) {
          (0, bs.d)(this, ds, ss, "f")
        }
        get linkSheenWithAlbedo() {
          return (0, bs.b)(this, xs, "f")
        }
        set linkSheenWithAlbedo(ss) {
          (0, bs.d)(this, xs, ss, "f")
        }
        get texture() {
          return (0, bs.b)(this, fs, "f")
        }
        set texture(ss) {
          (0, bs.d)(this, fs, ss, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, bs.b)(this, Bs, "f")
        }
        set useRoughnessFromMainTexture(ss) {
          (0, bs.d)(this, Bs, ss, "f")
        }
        get roughness() {
          return (0, bs.b)(this, Gs, "f")
        }
        set roughness(ss) {
          (0, bs.d)(this, Gs, ss, "f")
        }
        get textureRoughness() {
          return (0, bs.b)(this, Ys, "f")
        }
        set textureRoughness(ss) {
          (0, bs.d)(this, Ys, ss, "f")
        }
        get albedoScaling() {
          return (0, bs.b)(this, Xs, "f")
        }
        set albedoScaling(ss) {
          (0, bs.d)(this, Xs, ss, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(ss) {
          let rs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(ss, "Sheen", 120, new Gj, rs), this._isEnabled = !1, ds.set(this, (0, bs.l)(this, Os, !1)), this._linkSheenWithAlbedo = ((0, bs.l)(this, ps), !1), xs.set(this, (0, bs.l)(this, us, !1)), this.intensity = ((0, bs.l)(this, gs), (0, bs.l)(this, es, 1)), this.color = ((0, bs.l)(this, Rs), (0, bs.l)(this, Ss, Ps.c.White())), this._texture = ((0, bs.l)(this, cs), null), fs.set(this, (0, bs.l)(this, Hs, null)), this._useRoughnessFromMainTexture = ((0, bs.l)(this, vs), !0), Bs.set(this, (0, bs.l)(this, Us, !0)), this._roughness = ((0, bs.l)(this, Ts), null), Gs.set(this, (0, bs.l)(this, ys, null)), this._textureRoughness = ((0, bs.l)(this, Zs), null), Ys.set(this, (0, bs.l)(this, Cs, null)), this._albedoScaling = ((0, bs.l)(this, As), !1), Xs.set(this, (0, bs.l)(this, zs, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, bs.l)(this, as), this._internalMarkAllSubMeshesAsTexturesDirty = ss._dirtyCallbacks[1]
        }
        isReadyForSubMesh(ss, ds) {
          if (!this._isEnabled) return !0;
          if (ss._areTexturesDirty && ds.texturesEnabled) {
            if (this._texture && hs.b.SheenTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && hs.b.SheenTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(ss, ds) {
          this._isEnabled ? (ss.SHEEN = !0, ss.SHEEN_LINKWITHALBEDO = this._linkSheenWithAlbedo, ss.SHEEN_ROUGHNESS = null !== this._roughness, ss.SHEEN_ALBEDOSCALING = this._albedoScaling, ss.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, ss._areTexturesDirty && ds.texturesEnabled && (this._texture && hs.b.SheenTextureEnabled ? ((0, sj.jb)(this._texture, ss, "SHEEN_TEXTURE"), ss.SHEEN_GAMMATEXTURE = this._texture.gammaSpace) : ss.SHEEN_TEXTURE = !1, this._textureRoughness && hs.b.SheenTextureEnabled ? (0, sj.jb)(this._textureRoughness, ss, "SHEEN_TEXTURE_ROUGHNESS") : ss.SHEEN_TEXTURE_ROUGHNESS = !1)) : (ss.SHEEN = !1, ss.SHEEN_TEXTURE = !1, ss.SHEEN_TEXTURE_ROUGHNESS = !1, ss.SHEEN_LINKWITHALBEDO = !1, ss.SHEEN_ROUGHNESS = !1, ss.SHEEN_ALBEDOSCALING = !1, ss.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, ss.SHEEN_GAMMATEXTURE = !1, ss.SHEEN_TEXTUREDIRECTUV = 0, ss.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0)
        }
        bindForSubMesh(ss, ds, xs, fs) {
          if (!this._isEnabled) return;
          const Bs = fs.materialDefines,
            Gs = this._material.isFrozen;
          ss.useUbo && Gs && ss.isSync || ((this._texture || this._textureRoughness) && hs.b.SheenTextureEnabled && (ss.updateFloat4("vSheenInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, sj.H)(this._texture, ss, "sheen"), this._textureRoughness && !Bs.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, sj.H)(this._textureRoughness, ss, "sheenRoughness")), ss.updateFloat4("vSheenColor", this.color.r, this.color.g, this.color.b, this.intensity), null !== this._roughness && ss.updateFloat("vSheenRoughness", this._roughness)), ds.texturesEnabled && (this._texture && hs.b.SheenTextureEnabled && ss.setTexture("sheenSampler", this._texture), this._textureRoughness && !Bs.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && hs.b.SheenTextureEnabled && ss.setTexture("sheenRoughnessSampler", this._textureRoughness))
        }
        hasTexture(ss) {
          return this._texture === ss || this._textureRoughness === ss
        }
        getActiveTextures(ss) {
          this._texture && ss.push(this._texture), this._textureRoughness && ss.push(this._textureRoughness)
        }
        getAnimatables(ss) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && ss.push(this._texture), this._textureRoughness && this._textureRoughness.animations && this._textureRoughness.animations.length > 0 && ss.push(this._textureRoughness)
        }
        dispose(ss) {
          ss && (this._texture?.dispose(), this._textureRoughness?.dispose())
        }
        getClassName() {
          return "PBRSheenConfiguration"
        }
        addFallbacks(ss, ds, xs) {
          return ss.SHEEN && ds.addFallback(xs++, "SHEEN"), xs
        }
        getSamplers(ss) {
          ss.push("sheenSampler", "sheenRoughnessSampler")
        }
        getUniforms() {
          return {
            ubo: [{
              name: "vSheenColor",
              size: 4,
              type: "vec4"
            }, {
              name: "vSheenRoughness",
              size: 1,
              type: "float"
            }, {
              name: "vSheenInfos",
              size: 4,
              type: "vec4"
            }, {
              name: "sheenMatrix",
              size: 16,
              type: "mat4"
            }, {
              name: "sheenRoughnessMatrix",
              size: 16,
              type: "mat4"
            }]
          }
        }
      }, ds = new WeakMap, xs = new WeakMap, fs = new WeakMap, Bs = new WeakMap, Gs = new WeakMap, Ys = new WeakMap, Xs = new WeakMap, (() => {
        const ds = "function" === typeof Symbol && Symbol.metadata ? Object.create(is[Symbol.metadata] ?? null) : void 0;
        rs = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Es = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], qs = [(0, Ws.I)()], Ns = [(0, Ws.p)()], Ks = [(0, Ws.A)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], ws = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Ls = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Vs = [(0, Ws.A)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Fs = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], (0, bs.h)(ss, null, rs, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isEnabled" in ss,
            get: ss => ss.isEnabled,
            set: (ss, ds) => {
              ss.isEnabled = ds
            }
          },
          metadata: ds
        }, Os, ps), (0, bs.h)(ss, null, Es, {
          kind: "accessor",
          name: "linkSheenWithAlbedo",
          static: !1,
          private: !1,
          access: {
            has: ss => "linkSheenWithAlbedo" in ss,
            get: ss => ss.linkSheenWithAlbedo,
            set: (ss, ds) => {
              ss.linkSheenWithAlbedo = ds
            }
          },
          metadata: ds
        }, us, gs), (0, bs.h)(ss, null, Ks, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ss => "texture" in ss,
            get: ss => ss.texture,
            set: (ss, ds) => {
              ss.texture = ds
            }
          },
          metadata: ds
        }, Hs, vs), (0, bs.h)(ss, null, ws, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "useRoughnessFromMainTexture" in ss,
            get: ss => ss.useRoughnessFromMainTexture,
            set: (ss, ds) => {
              ss.useRoughnessFromMainTexture = ds
            }
          },
          metadata: ds
        }, Us, Ts), (0, bs.h)(ss, null, Ls, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: ss => "roughness" in ss,
            get: ss => ss.roughness,
            set: (ss, ds) => {
              ss.roughness = ds
            }
          },
          metadata: ds
        }, ys, Zs), (0, bs.h)(ss, null, Vs, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: ss => "textureRoughness" in ss,
            get: ss => ss.textureRoughness,
            set: (ss, ds) => {
              ss.textureRoughness = ds
            }
          },
          metadata: ds
        }, Cs, As), (0, bs.h)(ss, null, Fs, {
          kind: "accessor",
          name: "albedoScaling",
          static: !1,
          private: !1,
          access: {
            has: ss => "albedoScaling" in ss,
            get: ss => ss.albedoScaling,
            set: (ss, ds) => {
              ss.albedoScaling = ds
            }
          },
          metadata: ds
        }, zs, as), (0, bs.h)(null, null, qs, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "intensity" in ss,
            get: ss => ss.intensity,
            set: (ss, ds) => {
              ss.intensity = ds
            }
          },
          metadata: ds
        }, es, Rs), (0, bs.h)(null, null, Ns, {
          kind: "field",
          name: "color",
          static: !1,
          private: !1,
          access: {
            has: ss => "color" in ss,
            get: ss => ss.color,
            set: (ss, ds) => {
              ss.color = ds
            }
          },
          metadata: ds
        }, Ss, cs), ds && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ds
        })
      })(), ss
    })();
    class Xj extends os.e {
      constructor() {
        super(...arguments), this.SUBSURFACE = !1, this.SS_REFRACTION = !1, this.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_TRANSLUCENCY = !1, this.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_SCATTERING = !1, this.SS_DISPERSION = !1, this.SS_THICKNESSANDMASK_TEXTURE = !1, this.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, this.SS_HAS_THICKNESS = !1, this.SS_REFRACTIONINTENSITY_TEXTURE = !1, this.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, this.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, this.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, this.SS_REFRACTIONMAP_3D = !1, this.SS_REFRACTIONMAP_OPPOSITEZ = !1, this.SS_LODINREFRACTIONALPHA = !1, this.SS_GAMMAREFRACTION = !1, this.SS_RGBDREFRACTION = !1, this.SS_LINEARSPECULARREFRACTION = !1, this.SS_LINKREFRACTIONTOTRANSPARENCY = !1, this.SS_ALBEDOFORREFRACTIONTINT = !1, this.SS_ALBEDOFORTRANSLUCENCYTINT = !1, this.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.SS_USE_THICKNESS_AS_DEPTH = !1, this.SS_USE_GLTF_TEXTURES = !1, this.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1, this.SS_TRANSLUCENCY_LEGACY = !1
      }
    }
    let rj = (() => {
      var ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs, Ns, Ks, ws, Ls, Vs, Fs;
      let is, Os, ps, us, gs, es, Rs, Ss, cs, Hs, vs, Us, Ts, ys, Zs, Cs, As, zs, ls, os, Is, Qs, ks, ns, Ms, ts, Ds, jj, dj, xj, fj = ms.b,
        Jj = [],
        Bj = [],
        Gj = [],
        Yj = [],
        rj = [],
        Ej = [],
        qj = [],
        Nj = [],
        Kj = [],
        wj = [],
        Lj = [],
        Vj = [],
        Fj = [],
        ij = [],
        Oj = [],
        pj = [],
        uj = [],
        gj = [],
        ej = [],
        Rj = [],
        Sj = [],
        bj = [],
        Wj = [],
        cj = [],
        Hj = [],
        vj = [],
        Uj = [],
        Tj = [],
        yj = [],
        Zj = [],
        Cj = [],
        Aj = [],
        zj = [],
        aj = [],
        lj = [],
        oj = [],
        mj = [],
        Ij = [],
        Qj = [],
        kj = [],
        Pj = [],
        nj = [],
        Mj = [],
        tj = [],
        hj = [],
        Dj = [],
        sd = [],
        jd = [],
        dd = [],
        xd = [],
        fd = [],
        Jd = [],
        Bd = [],
        Gd = [],
        Yd = [],
        Xd = [],
        rd = [],
        Ed = [],
        qd = [],
        Nd = [];
      return ss = class extends fj {
        get isRefractionEnabled() {
          return (0, bs.b)(this, ds, "f")
        }
        set isRefractionEnabled(ss) {
          (0, bs.d)(this, ds, ss, "f")
        }
        get isTranslucencyEnabled() {
          return (0, bs.b)(this, xs, "f")
        }
        set isTranslucencyEnabled(ss) {
          (0, bs.d)(this, xs, ss, "f")
        }
        get isDispersionEnabled() {
          return (0, bs.b)(this, fs, "f")
        }
        set isDispersionEnabled(ss) {
          (0, bs.d)(this, fs, ss, "f")
        }
        get isScatteringEnabled() {
          return (0, bs.b)(this, Bs, "f")
        }
        set isScatteringEnabled(ss) {
          (0, bs.d)(this, Bs, ss, "f")
        }
        get scatteringDiffusionProfile() {
          return this._scene.subSurfaceConfiguration ? this._scene.subSurfaceConfiguration.ssDiffusionProfileColors[this._scatteringDiffusionProfileIndex] : null
        }
        set scatteringDiffusionProfile(ss) {
          this._scene.enableSubSurfaceForPrePass() && ss && (this._scatteringDiffusionProfileIndex = this._scene.subSurfaceConfiguration.addDiffusionProfile(ss))
        }
        get useAlbedoToTintRefraction() {
          return (0, bs.b)(this, Gs, "f")
        }
        set useAlbedoToTintRefraction(ss) {
          (0, bs.d)(this, Gs, ss, "f")
        }
        get useAlbedoToTintTranslucency() {
          return (0, bs.b)(this, Ys, "f")
        }
        set useAlbedoToTintTranslucency(ss) {
          (0, bs.d)(this, Ys, ss, "f")
        }
        get thicknessTexture() {
          return (0, bs.b)(this, Xs, "f")
        }
        set thicknessTexture(ss) {
          (0, bs.d)(this, Xs, ss, "f")
        }
        get refractionTexture() {
          return (0, bs.b)(this, rs, "f")
        }
        set refractionTexture(ss) {
          (0, bs.d)(this, rs, ss, "f")
        }
        get indexOfRefraction() {
          return (0, bs.b)(this, Es, "f")
        }
        set indexOfRefraction(ss) {
          (0, bs.d)(this, Es, ss, "f")
        }
        get volumeIndexOfRefraction() {
          return this._volumeIndexOfRefraction >= 1 ? this._volumeIndexOfRefraction : this._indexOfRefraction
        }
        set volumeIndexOfRefraction(ss) {
          const ds = ss >= 1 ? ss : -1;
          this._volumeIndexOfRefraction !== ds && (this._volumeIndexOfRefraction = ds, this._markAllSubMeshesAsTexturesDirty())
        }
        get invertRefractionY() {
          return (0, bs.b)(this, qs, "f")
        }
        set invertRefractionY(ss) {
          (0, bs.d)(this, qs, ss, "f")
        }
        get linkRefractionWithTransparency() {
          return (0, bs.b)(this, Ns, "f")
        }
        set linkRefractionWithTransparency(ss) {
          (0, bs.d)(this, Ns, ss, "f")
        }
        get useMaskFromThicknessTexture() {
          return (0, bs.b)(this, Ks, "f")
        }
        set useMaskFromThicknessTexture(ss) {
          (0, bs.d)(this, Ks, ss, "f")
        }
        get refractionIntensityTexture() {
          return (0, bs.b)(this, ws, "f")
        }
        set refractionIntensityTexture(ss) {
          (0, bs.d)(this, ws, ss, "f")
        }
        get translucencyIntensityTexture() {
          return (0, bs.b)(this, Ls, "f")
        }
        set translucencyIntensityTexture(ss) {
          (0, bs.d)(this, Ls, ss, "f")
        }
        get translucencyColorTexture() {
          return (0, bs.b)(this, Vs, "f")
        }
        set translucencyColorTexture(ss) {
          (0, bs.d)(this, Vs, ss, "f")
        }
        get useGltfStyleTextures() {
          return (0, bs.b)(this, Fs, "f")
        }
        set useGltfStyleTextures(ss) {
          (0, bs.d)(this, Fs, ss, "f")
        }
        get legacyTransluceny() {
          return this.legacyTranslucency
        }
        set legacyTransluceny(ss) {
          this.legacyTranslucency = ss
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isRefractionEnabled || this._isTranslucencyEnabled || this._isScatteringEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        _markScenePrePassDirty() {
          this._enable(this._isRefractionEnabled || this._isTranslucencyEnabled || this._isScatteringEnabled), this._internalMarkAllSubMeshesAsTexturesDirty(), this._internalMarkScenePrePassDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(is) {
          let Os = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(is, "PBRSubSurface", 130, new Xj, Os), this._isRefractionEnabled = !1, ds.set(this, (0, bs.l)(this, Jj, !1)), this._isTranslucencyEnabled = ((0, bs.l)(this, Bj), !1), xs.set(this, (0, bs.l)(this, Gj, !1)), this._isDispersionEnabled = ((0, bs.l)(this, Yj), !1), fs.set(this, (0, bs.l)(this, rj, !1)), this._isScatteringEnabled = ((0, bs.l)(this, Ej), !1), Bs.set(this, (0, bs.l)(this, qj, !1)), this._scatteringDiffusionProfileIndex = ((0, bs.l)(this, Nj), (0, bs.l)(this, Kj, 0)), this.refractionIntensity = ((0, bs.l)(this, wj), (0, bs.l)(this, Lj, 1)), this.translucencyIntensity = ((0, bs.l)(this, Vj), (0, bs.l)(this, Fj, 1)), this._useAlbedoToTintRefraction = ((0, bs.l)(this, ij), !1), Gs.set(this, (0, bs.l)(this, Oj, !1)), this._useAlbedoToTintTranslucency = ((0, bs.l)(this, pj), !1), Ys.set(this, (0, bs.l)(this, uj, !1)), this._thicknessTexture = ((0, bs.l)(this, gj), null), Xs.set(this, (0, bs.l)(this, ej, null)), this._refractionTexture = ((0, bs.l)(this, Rj), null), rs.set(this, (0, bs.l)(this, Sj, null)), this._indexOfRefraction = ((0, bs.l)(this, bj), 1.5), Es.set(this, (0, bs.l)(this, Wj, 1.5)), this._volumeIndexOfRefraction = ((0, bs.l)(this, cj), (0, bs.l)(this, Hj, -1)), this._invertRefractionY = ((0, bs.l)(this, vj), !1), qs.set(this, (0, bs.l)(this, Uj, !1)), this._linkRefractionWithTransparency = ((0, bs.l)(this, Tj), !1), Ns.set(this, (0, bs.l)(this, yj, !1)), this.minimumThickness = ((0, bs.l)(this, Zj), (0, bs.l)(this, Cj, 0)), this.maximumThickness = ((0, bs.l)(this, Aj), (0, bs.l)(this, zj, 1)), this.useThicknessAsDepth = ((0, bs.l)(this, aj), (0, bs.l)(this, lj, !1)), this.tintColor = ((0, bs.l)(this, oj), (0, bs.l)(this, mj, Ps.c.White())), this.tintColorAtDistance = ((0, bs.l)(this, Ij), (0, bs.l)(this, Qj, 1)), this.dispersion = ((0, bs.l)(this, kj), (0, bs.l)(this, Pj, 0)), this.diffusionDistance = ((0, bs.l)(this, nj), (0, bs.l)(this, Mj, Ps.c.White())), this._useMaskFromThicknessTexture = ((0, bs.l)(this, tj), !1), Ks.set(this, (0, bs.l)(this, hj, !1)), this._refractionIntensityTexture = ((0, bs.l)(this, Dj), null), ws.set(this, (0, bs.l)(this, sd, null)), this._translucencyIntensityTexture = ((0, bs.l)(this, jd), null), Ls.set(this, (0, bs.l)(this, dd, null)), this.translucencyColor = ((0, bs.l)(this, xd), (0, bs.l)(this, fd, null)), this._translucencyColorTexture = ((0, bs.l)(this, Jd), null), Vs.set(this, (0, bs.l)(this, Bd, null)), this._useGltfStyleTextures = ((0, bs.l)(this, Gd), !0), Fs.set(this, (0, bs.l)(this, Yd, !0)), this.applyAlbedoAfterSubSurface = ((0, bs.l)(this, Xd), (0, bs.l)(this, rd, ss.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE)), this.legacyTranslucency = ((0, bs.l)(this, Ed), (0, bs.l)(this, qd, ss.DEFAULT_LEGACY_TRANSLUCENCY)), this._scene = (0, bs.l)(this, Nd), this._scene = is.x_(), this.registerForExtraEvents = !0, this._internalMarkAllSubMeshesAsTexturesDirty = is._dirtyCallbacks[1], this._internalMarkScenePrePassDirty = is._dirtyCallbacks[32]
        }
        isReadyForSubMesh(ss, ds) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return !0;
          if (ss._areTexturesDirty && ds.texturesEnabled) {
            if (this._thicknessTexture && hs.b.ThicknessTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1;
            if (this._refractionIntensityTexture && hs.b.RefractionIntensityTextureEnabled && !this._refractionIntensityTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyColorTexture && hs.b.TranslucencyColorTextureEnabled && !this._translucencyColorTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyIntensityTexture && hs.b.TranslucencyIntensityTextureEnabled && !this._translucencyIntensityTexture.isReadyOrNotBlocking()) return !1;
            const ss = this._getRefractionTexture(ds);
            if (ss && hs.b.RefractionTextureEnabled && !ss.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(ss, ds) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return ss.SUBSURFACE = !1, ss.SS_DISPERSION = !1, ss.SS_TRANSLUCENCY = !1, ss.SS_SCATTERING = !1, ss.SS_REFRACTION = !1, ss.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, ss.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, ss.SS_THICKNESSANDMASK_TEXTURE = !1, ss.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, ss.SS_HAS_THICKNESS = !1, ss.SS_REFRACTIONINTENSITY_TEXTURE = !1, ss.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, ss.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, ss.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, ss.SS_REFRACTIONMAP_3D = !1, ss.SS_REFRACTIONMAP_OPPOSITEZ = !1, ss.SS_LODINREFRACTIONALPHA = !1, ss.SS_GAMMAREFRACTION = !1, ss.SS_RGBDREFRACTION = !1, ss.SS_LINEARSPECULARREFRACTION = !1, ss.SS_LINKREFRACTIONTOTRANSPARENCY = !1, ss.SS_ALBEDOFORREFRACTIONTINT = !1, ss.SS_ALBEDOFORTRANSLUCENCYTINT = !1, ss.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, ss.SS_USE_THICKNESS_AS_DEPTH = !1, ss.SS_USE_GLTF_TEXTURES = !1, ss.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, ss.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, ss.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, void(ss.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1);
          if (ss._areTexturesDirty) {
            if (ss.SUBSURFACE = !0, ss.SS_DISPERSION = this._isDispersionEnabled, ss.SS_TRANSLUCENCY = this._isTranslucencyEnabled, ss.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, ss.SS_TRANSLUCENCY_LEGACY = this.legacyTranslucency, ss.SS_SCATTERING = this._isScatteringEnabled, ss.SS_THICKNESSANDMASK_TEXTURE = !1, ss.SS_REFRACTIONINTENSITY_TEXTURE = !1, ss.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, ss.SS_HAS_THICKNESS = !1, ss.SS_USE_GLTF_TEXTURES = !1, ss.SS_REFRACTION = !1, ss.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, ss.SS_REFRACTIONMAP_3D = !1, ss.SS_GAMMAREFRACTION = !1, ss.SS_RGBDREFRACTION = !1, ss.SS_LINEARSPECULARREFRACTION = !1, ss.SS_REFRACTIONMAP_OPPOSITEZ = !1, ss.SS_LODINREFRACTIONALPHA = !1, ss.SS_LINKREFRACTIONTOTRANSPARENCY = !1, ss.SS_ALBEDOFORREFRACTIONTINT = !1, ss.SS_ALBEDOFORTRANSLUCENCYTINT = !1, ss.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, ss.SS_USE_THICKNESS_AS_DEPTH = !1, ss.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, ss.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = this.applyAlbedoAfterSubSurface, ss._areTexturesDirty && ds.texturesEnabled && (this._thicknessTexture && hs.b.ThicknessTextureEnabled && (0, sj.jb)(this._thicknessTexture, ss, "SS_THICKNESSANDMASK_TEXTURE"), this._refractionIntensityTexture && hs.b.RefractionIntensityTextureEnabled && (0, sj.jb)(this._refractionIntensityTexture, ss, "SS_REFRACTIONINTENSITY_TEXTURE"), this._translucencyIntensityTexture && hs.b.TranslucencyIntensityTextureEnabled && (0, sj.jb)(this._translucencyIntensityTexture, ss, "SS_TRANSLUCENCYINTENSITY_TEXTURE"), this._translucencyColorTexture && hs.b.TranslucencyColorTextureEnabled && ((0, sj.jb)(this._translucencyColorTexture, ss, "SS_TRANSLUCENCYCOLOR_TEXTURE"), ss.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = this._translucencyColorTexture.gammaSpace)), ss.SS_HAS_THICKNESS = this.maximumThickness - this.minimumThickness !== 0, ss.SS_USE_GLTF_TEXTURES = this._useGltfStyleTextures, ss.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._refractionIntensityTexture, ss.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._translucencyIntensityTexture, this._isRefractionEnabled && ds.texturesEnabled) {
              const xs = this._getRefractionTexture(ds);
              xs && hs.b.RefractionTextureEnabled && (ss.SS_REFRACTION = !0, ss.SS_REFRACTIONMAP_3D = xs.isCube, ss.SS_GAMMAREFRACTION = xs.gammaSpace, ss.SS_RGBDREFRACTION = xs.isRGBD, ss.SS_LINEARSPECULARREFRACTION = xs.linearSpecularLOD, ss.SS_REFRACTIONMAP_OPPOSITEZ = this._scene.useRightHandedSystem && xs.isCube ? !xs.invertZ : xs.invertZ, ss.SS_LODINREFRACTIONALPHA = xs.lodLevelInAlpha, ss.SS_LINKREFRACTIONTOTRANSPARENCY = this._linkRefractionWithTransparency, ss.SS_ALBEDOFORREFRACTIONTINT = this._useAlbedoToTintRefraction, ss.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = xs.isCube && xs.boundingBoxSize, ss.SS_USE_THICKNESS_AS_DEPTH = this.useThicknessAsDepth)
            }
            this._isTranslucencyEnabled && (ss.SS_ALBEDOFORTRANSLUCENCYTINT = this._useAlbedoToTintTranslucency)
          }
        }
        hardBindForSubMesh(ss, ds, xs, fs) {
          if (this._isRefractionEnabled || this._isTranslucencyEnabled || this._isScatteringEnabled)
            if (0 === this.maximumThickness && 0 === this.minimumThickness) ss.updateFloat2("vThicknessParam", 0, 0);
            else {
              fs.getRenderingMesh().getWorldMatrix().decompose(as.k.kK[0]);
              const ds = Math.max(Math.abs(as.k.kK[0].x), Math.abs(as.k.kK[0].y), Math.abs(as.k.kK[0].z));
              ss.updateFloat2("vThicknessParam", this.minimumThickness * ds, (this.maximumThickness - this.minimumThickness) * ds)
            }
        }
        bindForSubMesh(ss, ds, xs, fs) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return;
          const Bs = fs.materialDefines,
            Gs = this._material.isFrozen,
            Ys = this._material.realTimeFiltering,
            Xs = Bs.LODBASEDMICROSFURACE,
            rs = this._getRefractionTexture(ds);
          if (!ss.useUbo || !Gs || !ss.isSync) {
            if (this._thicknessTexture && hs.b.ThicknessTextureEnabled && (ss.updateFloat2("vThicknessInfos", this._thicknessTexture.coordinatesIndex, this._thicknessTexture.level), (0, sj.H)(this._thicknessTexture, ss, "thickness")), this._refractionIntensityTexture && hs.b.RefractionIntensityTextureEnabled && Bs.SS_REFRACTIONINTENSITY_TEXTURE && (ss.updateFloat2("vRefractionIntensityInfos", this._refractionIntensityTexture.coordinatesIndex, this._refractionIntensityTexture.level), (0, sj.H)(this._refractionIntensityTexture, ss, "refractionIntensity")), this._translucencyColorTexture && hs.b.TranslucencyColorTextureEnabled && Bs.SS_TRANSLUCENCYCOLOR_TEXTURE && (ss.updateFloat2("vTranslucencyColorInfos", this._translucencyColorTexture.coordinatesIndex, this._translucencyColorTexture.level), (0, sj.H)(this._translucencyColorTexture, ss, "translucencyColor")), this._translucencyIntensityTexture && hs.b.TranslucencyIntensityTextureEnabled && Bs.SS_TRANSLUCENCYINTENSITY_TEXTURE && (ss.updateFloat2("vTranslucencyIntensityInfos", this._translucencyIntensityTexture.coordinatesIndex, this._translucencyIntensityTexture.level), (0, sj.H)(this._translucencyIntensityTexture, ss, "translucencyIntensity")), rs && hs.b.RefractionTextureEnabled) {
              ss.Qxs("refractionMatrix", rs.getRefractionTextureMatrix());
              let ds = 1;
              rs.isCube || rs.depth && (ds = rs.depth);
              const xs = rs.getSize().width,
                fs = this.volumeIndexOfRefraction;
              if (ss.updateFloat4("vRefractionInfos", rs.level, 1 / fs, ds, this._invertRefractionY ? -1 : 1), ss.updateFloat4("vRefractionMicrosurfaceInfos", xs, rs.lodGenerationScale, rs.lodGenerationOffset, 1 / this.indexOfRefraction), Ys && ss.updateFloat2("vRefractionFilteringInfo", xs, Math.log2(xs)), rs.boundingBoxSize) {
                const ds = rs;
                ss.updateVector3("vRefractionPosition", ds.boundingBoxPosition), ss.updateVector3("vRefractionSize", ds.boundingBoxSize)
              }
            }
            this._isScatteringEnabled && ss.updateFloat("scatteringDiffusionProfile", this._scatteringDiffusionProfileIndex), ss.updateColor3("vDiffusionDistance", this.diffusionDistance), ss.updateFloat4("vTintColor", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintColorAtDistance)), ss.updateColor4("vTranslucencyColor", this.translucencyColor ?? this.tintColor, 0), ss.updateFloat3("vSubSurfaceIntensity", this.refractionIntensity, this.translucencyIntensity, 0), ss.updateFloat("dispersion", this.dispersion)
          }
          ds.texturesEnabled && (this._thicknessTexture && hs.b.ThicknessTextureEnabled && ss.setTexture("thicknessSampler", this._thicknessTexture), this._refractionIntensityTexture && hs.b.RefractionIntensityTextureEnabled && Bs.SS_REFRACTIONINTENSITY_TEXTURE && ss.setTexture("refractionIntensitySampler", this._refractionIntensityTexture), this._translucencyIntensityTexture && hs.b.TranslucencyIntensityTextureEnabled && Bs.SS_TRANSLUCENCYINTENSITY_TEXTURE && ss.setTexture("translucencyIntensitySampler", this._translucencyIntensityTexture), this._translucencyColorTexture && hs.b.TranslucencyColorTextureEnabled && Bs.SS_TRANSLUCENCYCOLOR_TEXTURE && ss.setTexture("translucencyColorSampler", this._translucencyColorTexture), rs && hs.b.RefractionTextureEnabled && (Xs ? ss.setTexture("refractionSampler", rs) : (ss.setTexture("refractionSampler", rs._lodTextureMid || rs), ss.setTexture("refractionSamplerLow", rs._lodTextureLow || rs), ss.setTexture("refractionSamplerHigh", rs._lodTextureHigh || rs))))
        }
        _getRefractionTexture(ss) {
          return this._refractionTexture ? this._refractionTexture : this._isRefractionEnabled ? ss.environmentTexture : null
        }
        get disableAlphaBlending() {
          return this._isRefractionEnabled && this._linkRefractionWithTransparency
        }
        fillRenderTargetTextures(ss) {
          hs.b.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && ss.push(this._refractionTexture)
        }
        hasTexture(ss) {
          return this._thicknessTexture === ss || (this._refractionTexture === ss || (this._refractionIntensityTexture === ss || (this._translucencyIntensityTexture === ss || this._translucencyColorTexture === ss)))
        }
        hasRenderTargetTextures() {
          return !!(hs.b.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget)
        }
        getActiveTextures(ss) {
          this._thicknessTexture && ss.push(this._thicknessTexture), this._refractionTexture && ss.push(this._refractionTexture), this._refractionIntensityTexture && ss.push(this._refractionIntensityTexture), this._translucencyColorTexture && ss.push(this._translucencyColorTexture), this._translucencyIntensityTexture && ss.push(this._translucencyIntensityTexture)
        }
        getAnimatables(ss) {
          this._thicknessTexture && this._thicknessTexture.animations && this._thicknessTexture.animations.length > 0 && ss.push(this._thicknessTexture), this._refractionTexture && this._refractionTexture.animations && this._refractionTexture.animations.length > 0 && ss.push(this._refractionTexture), this._refractionIntensityTexture && this._refractionIntensityTexture.animations && this._refractionIntensityTexture.animations.length > 0 && ss.push(this._refractionIntensityTexture), this._translucencyColorTexture && this._translucencyColorTexture.animations && this._translucencyColorTexture.animations.length > 0 && ss.push(this._translucencyColorTexture), this._translucencyIntensityTexture && this._translucencyIntensityTexture.animations && this._translucencyIntensityTexture.animations.length > 0 && ss.push(this._translucencyIntensityTexture)
        }
        dispose(ss) {
          ss && (this._thicknessTexture && this._thicknessTexture.dispose(), this._refractionTexture && this._refractionTexture.dispose(), this._refractionIntensityTexture && this._refractionIntensityTexture.dispose(), this._translucencyColorTexture && this._translucencyColorTexture.dispose(), this._translucencyIntensityTexture && this._translucencyIntensityTexture.dispose())
        }
        getClassName() {
          return "PBRSubSurfaceConfiguration"
        }
        addFallbacks(ss, ds, xs) {
          return ss.SS_SCATTERING && ds.addFallback(xs++, "SS_SCATTERING"), ss.SS_TRANSLUCENCY && ds.addFallback(xs++, "SS_TRANSLUCENCY"), xs
        }
        getSamplers(ss) {
          ss.push("thicknessSampler", "refractionIntensitySampler", "translucencyIntensitySampler", "refractionSampler", "refractionSamplerLow", "refractionSamplerHigh", "translucencyColorSampler")
        }
        getUniforms() {
          return {
            ubo: [{
              name: "vRefractionMicrosurfaceInfos",
              size: 4,
              type: "vec4"
            }, {
              name: "vRefractionFilteringInfo",
              size: 2,
              type: "vec2"
            }, {
              name: "vTranslucencyIntensityInfos",
              size: 2,
              type: "vec2"
            }, {
              name: "vRefractionInfos",
              size: 4,
              type: "vec4"
            }, {
              name: "refractionMatrix",
              size: 16,
              type: "mat4"
            }, {
              name: "vThicknessInfos",
              size: 2,
              type: "vec2"
            }, {
              name: "vRefractionIntensityInfos",
              size: 2,
              type: "vec2"
            }, {
              name: "thicknessMatrix",
              size: 16,
              type: "mat4"
            }, {
              name: "refractionIntensityMatrix",
              size: 16,
              type: "mat4"
            }, {
              name: "translucencyIntensityMatrix",
              size: 16,
              type: "mat4"
            }, {
              name: "vThicknessParam",
              size: 2,
              type: "vec2"
            }, {
              name: "vDiffusionDistance",
              size: 3,
              type: "vec3"
            }, {
              name: "vTintColor",
              size: 4,
              type: "vec4"
            }, {
              name: "vSubSurfaceIntensity",
              size: 3,
              type: "vec3"
            }, {
              name: "vRefractionPosition",
              size: 3,
              type: "vec3"
            }, {
              name: "vRefractionSize",
              size: 3,
              type: "vec3"
            }, {
              name: "scatteringDiffusionProfile",
              size: 1,
              type: "float"
            }, {
              name: "dispersion",
              size: 1,
              type: "float"
            }, {
              name: "vTranslucencyColor",
              size: 4,
              type: "vec4"
            }, {
              name: "vTranslucencyColorInfos",
              size: 2,
              type: "vec2"
            }, {
              name: "translucencyColorMatrix",
              size: 16,
              type: "mat4"
            }]
          }
        }
      }, ds = new WeakMap, xs = new WeakMap, fs = new WeakMap, Bs = new WeakMap, Gs = new WeakMap, Ys = new WeakMap, Xs = new WeakMap, rs = new WeakMap, Es = new WeakMap, qs = new WeakMap, Ns = new WeakMap, Ks = new WeakMap, ws = new WeakMap, Ls = new WeakMap, Vs = new WeakMap, Fs = new WeakMap, (() => {
        const ds = "function" === typeof Symbol && Symbol.metadata ? Object.create(fj[Symbol.metadata] ?? null) : void 0;
        is = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Os = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], ps = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], us = [(0, Ws.I)(), (0, Ws.e)("_markScenePrePassDirty")], gs = [(0, Ws.I)()], es = [(0, Ws.I)()], Rs = [(0, Ws.I)()], Ss = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], cs = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Hs = [(0, Ws.A)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], vs = [(0, Ws.A)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Us = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Ts = [(0, Ws.I)()], ys = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Zs = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Cs = [(0, Ws.I)()], As = [(0, Ws.I)()], zs = [(0, Ws.I)()], ls = [(0, Ws.p)()], os = [(0, Ws.I)()], Is = [(0, Ws.I)()], Qs = [(0, Ws.p)()], ks = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], ns = [(0, Ws.A)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Ms = [(0, Ws.A)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], ts = [(0, Ws.p)()], Ds = [(0, Ws.A)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], jj = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], dj = [(0, Ws.I)()], xj = [(0, Ws.I)()], (0, bs.h)(ss, null, is, {
          kind: "accessor",
          name: "isRefractionEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isRefractionEnabled" in ss,
            get: ss => ss.isRefractionEnabled,
            set: (ss, ds) => {
              ss.isRefractionEnabled = ds
            }
          },
          metadata: ds
        }, Jj, Bj), (0, bs.h)(ss, null, Os, {
          kind: "accessor",
          name: "isTranslucencyEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isTranslucencyEnabled" in ss,
            get: ss => ss.isTranslucencyEnabled,
            set: (ss, ds) => {
              ss.isTranslucencyEnabled = ds
            }
          },
          metadata: ds
        }, Gj, Yj), (0, bs.h)(ss, null, ps, {
          kind: "accessor",
          name: "isDispersionEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isDispersionEnabled" in ss,
            get: ss => ss.isDispersionEnabled,
            set: (ss, ds) => {
              ss.isDispersionEnabled = ds
            }
          },
          metadata: ds
        }, rj, Ej), (0, bs.h)(ss, null, us, {
          kind: "accessor",
          name: "isScatteringEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isScatteringEnabled" in ss,
            get: ss => ss.isScatteringEnabled,
            set: (ss, ds) => {
              ss.isScatteringEnabled = ds
            }
          },
          metadata: ds
        }, qj, Nj), (0, bs.h)(ss, null, Ss, {
          kind: "accessor",
          name: "useAlbedoToTintRefraction",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAlbedoToTintRefraction" in ss,
            get: ss => ss.useAlbedoToTintRefraction,
            set: (ss, ds) => {
              ss.useAlbedoToTintRefraction = ds
            }
          },
          metadata: ds
        }, Oj, pj), (0, bs.h)(ss, null, cs, {
          kind: "accessor",
          name: "useAlbedoToTintTranslucency",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAlbedoToTintTranslucency" in ss,
            get: ss => ss.useAlbedoToTintTranslucency,
            set: (ss, ds) => {
              ss.useAlbedoToTintTranslucency = ds
            }
          },
          metadata: ds
        }, uj, gj), (0, bs.h)(ss, null, Hs, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "thicknessTexture" in ss,
            get: ss => ss.thicknessTexture,
            set: (ss, ds) => {
              ss.thicknessTexture = ds
            }
          },
          metadata: ds
        }, ej, Rj), (0, bs.h)(ss, null, vs, {
          kind: "accessor",
          name: "refractionTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "refractionTexture" in ss,
            get: ss => ss.refractionTexture,
            set: (ss, ds) => {
              ss.refractionTexture = ds
            }
          },
          metadata: ds
        }, Sj, bj), (0, bs.h)(ss, null, Us, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: ss => "indexOfRefraction" in ss,
            get: ss => ss.indexOfRefraction,
            set: (ss, ds) => {
              ss.indexOfRefraction = ds
            }
          },
          metadata: ds
        }, Wj, cj), (0, bs.h)(ss, null, ys, {
          kind: "accessor",
          name: "invertRefractionY",
          static: !1,
          private: !1,
          access: {
            has: ss => "invertRefractionY" in ss,
            get: ss => ss.invertRefractionY,
            set: (ss, ds) => {
              ss.invertRefractionY = ds
            }
          },
          metadata: ds
        }, Uj, Tj), (0, bs.h)(ss, null, Zs, {
          kind: "accessor",
          name: "linkRefractionWithTransparency",
          static: !1,
          private: !1,
          access: {
            has: ss => "linkRefractionWithTransparency" in ss,
            get: ss => ss.linkRefractionWithTransparency,
            set: (ss, ds) => {
              ss.linkRefractionWithTransparency = ds
            }
          },
          metadata: ds
        }, yj, Zj), (0, bs.h)(ss, null, ks, {
          kind: "accessor",
          name: "useMaskFromThicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "useMaskFromThicknessTexture" in ss,
            get: ss => ss.useMaskFromThicknessTexture,
            set: (ss, ds) => {
              ss.useMaskFromThicknessTexture = ds
            }
          },
          metadata: ds
        }, hj, Dj), (0, bs.h)(ss, null, ns, {
          kind: "accessor",
          name: "refractionIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "refractionIntensityTexture" in ss,
            get: ss => ss.refractionIntensityTexture,
            set: (ss, ds) => {
              ss.refractionIntensityTexture = ds
            }
          },
          metadata: ds
        }, sd, jd), (0, bs.h)(ss, null, Ms, {
          kind: "accessor",
          name: "translucencyIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "translucencyIntensityTexture" in ss,
            get: ss => ss.translucencyIntensityTexture,
            set: (ss, ds) => {
              ss.translucencyIntensityTexture = ds
            }
          },
          metadata: ds
        }, dd, xd), (0, bs.h)(ss, null, Ds, {
          kind: "accessor",
          name: "translucencyColorTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "translucencyColorTexture" in ss,
            get: ss => ss.translucencyColorTexture,
            set: (ss, ds) => {
              ss.translucencyColorTexture = ds
            }
          },
          metadata: ds
        }, Bd, Gd), (0, bs.h)(ss, null, jj, {
          kind: "accessor",
          name: "useGltfStyleTextures",
          static: !1,
          private: !1,
          access: {
            has: ss => "useGltfStyleTextures" in ss,
            get: ss => ss.useGltfStyleTextures,
            set: (ss, ds) => {
              ss.useGltfStyleTextures = ds
            }
          },
          metadata: ds
        }, Yd, Xd), (0, bs.h)(null, null, gs, {
          kind: "field",
          name: "_scatteringDiffusionProfileIndex",
          static: !1,
          private: !1,
          access: {
            has: ss => "_scatteringDiffusionProfileIndex" in ss,
            get: ss => ss._scatteringDiffusionProfileIndex,
            set: (ss, ds) => {
              ss._scatteringDiffusionProfileIndex = ds
            }
          },
          metadata: ds
        }, Kj, wj), (0, bs.h)(null, null, es, {
          kind: "field",
          name: "refractionIntensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "refractionIntensity" in ss,
            get: ss => ss.refractionIntensity,
            set: (ss, ds) => {
              ss.refractionIntensity = ds
            }
          },
          metadata: ds
        }, Lj, Vj), (0, bs.h)(null, null, Rs, {
          kind: "field",
          name: "translucencyIntensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "translucencyIntensity" in ss,
            get: ss => ss.translucencyIntensity,
            set: (ss, ds) => {
              ss.translucencyIntensity = ds
            }
          },
          metadata: ds
        }, Fj, ij), (0, bs.h)(null, null, Ts, {
          kind: "field",
          name: "_volumeIndexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: ss => "_volumeIndexOfRefraction" in ss,
            get: ss => ss._volumeIndexOfRefraction,
            set: (ss, ds) => {
              ss._volumeIndexOfRefraction = ds
            }
          },
          metadata: ds
        }, Hj, vj), (0, bs.h)(null, null, Cs, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: ss => "minimumThickness" in ss,
            get: ss => ss.minimumThickness,
            set: (ss, ds) => {
              ss.minimumThickness = ds
            }
          },
          metadata: ds
        }, Cj, Aj), (0, bs.h)(null, null, As, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: ss => "maximumThickness" in ss,
            get: ss => ss.maximumThickness,
            set: (ss, ds) => {
              ss.maximumThickness = ds
            }
          },
          metadata: ds
        }, zj, aj), (0, bs.h)(null, null, zs, {
          kind: "field",
          name: "useThicknessAsDepth",
          static: !1,
          private: !1,
          access: {
            has: ss => "useThicknessAsDepth" in ss,
            get: ss => ss.useThicknessAsDepth,
            set: (ss, ds) => {
              ss.useThicknessAsDepth = ds
            }
          },
          metadata: ds
        }, lj, oj), (0, bs.h)(null, null, ls, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "tintColor" in ss,
            get: ss => ss.tintColor,
            set: (ss, ds) => {
              ss.tintColor = ds
            }
          },
          metadata: ds
        }, mj, Ij), (0, bs.h)(null, null, os, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: ss => "tintColorAtDistance" in ss,
            get: ss => ss.tintColorAtDistance,
            set: (ss, ds) => {
              ss.tintColorAtDistance = ds
            }
          },
          metadata: ds
        }, Qj, kj), (0, bs.h)(null, null, Is, {
          kind: "field",
          name: "dispersion",
          static: !1,
          private: !1,
          access: {
            has: ss => "dispersion" in ss,
            get: ss => ss.dispersion,
            set: (ss, ds) => {
              ss.dispersion = ds
            }
          },
          metadata: ds
        }, Pj, nj), (0, bs.h)(null, null, Qs, {
          kind: "field",
          name: "diffusionDistance",
          static: !1,
          private: !1,
          access: {
            has: ss => "diffusionDistance" in ss,
            get: ss => ss.diffusionDistance,
            set: (ss, ds) => {
              ss.diffusionDistance = ds
            }
          },
          metadata: ds
        }, Mj, tj), (0, bs.h)(null, null, ts, {
          kind: "field",
          name: "translucencyColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "translucencyColor" in ss,
            get: ss => ss.translucencyColor,
            set: (ss, ds) => {
              ss.translucencyColor = ds
            }
          },
          metadata: ds
        }, fd, Jd), (0, bs.h)(null, null, dj, {
          kind: "field",
          name: "applyAlbedoAfterSubSurface",
          static: !1,
          private: !1,
          access: {
            has: ss => "applyAlbedoAfterSubSurface" in ss,
            get: ss => ss.applyAlbedoAfterSubSurface,
            set: (ss, ds) => {
              ss.applyAlbedoAfterSubSurface = ds
            }
          },
          metadata: ds
        }, rd, Ed), (0, bs.h)(null, null, xj, {
          kind: "field",
          name: "legacyTranslucency",
          static: !1,
          private: !1,
          access: {
            has: ss => "legacyTranslucency" in ss,
            get: ss => ss.legacyTranslucency,
            set: (ss, ds) => {
              ss.legacyTranslucency = ds
            }
          },
          metadata: ds
        }, qd, Nd), ds && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ds
        })
      })(), ss.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE = !1, ss.DEFAULT_LEGACY_TRANSLUCENCY = !1, ss
    })();
    var Ej = xs(44089),
      qj = xs(44066),
      Nj = xs(44106),
      Kj = xs(44108),
      wj = xs(44114),
      Lj = xs(44120),
      Vj = xs(44123),
      Fj = xs(44128),
      ij = xs(43610);
    const Oj = {
      effect: null,
      subMesh: null
    };
    class pj extends((0, Vj.e)((0, Lj.e)(os.e))) {}
    class uj extends((0, ns.g)(pj)) {
      constructor(ss) {
        super(ss), this.PBR = !0, this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.ALBEDO = !1, this.GAMMAALBEDO = !1, this.ALBEDODIRECTUV = 0, this.VERTEXCOLOR = !1, this.BASE_WEIGHT = !1, this.BASE_WEIGHTDIRECTUV = 0, this.BASE_DIFFUSE_ROUGHNESS = !1, this.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.AMBIENTINGRAYSCALE = !1, this.OPACITY = !1, this.VERTEXALPHA = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHAFROMALBEDO = !1, this.ALPHATESTVALUE = "0.5", this.SPECULAROVERALPHA = !1, this.RADIANCEOVERALPHA = !1, this.ALPHAFRESNEL = !1, this.LINEARALPHAFRESNEL = !1, this.PREMULTIPLYALPHA = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.GAMMAEMISSIVE = !1, this.REFLECTIVITY = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.MICROSURFACEFROMREFLECTIVITYMAP = !1, this.MICROSURFACEAUTOMATIC = !1, this.LODBASEDMICROSFURACE = !1, this.MICROSURFACEMAP = !1, this.MICROSURFACEMAPDIRECTUV = 0, this.METALLICWORKFLOW = !1, this.ROUGHNESSSTOREINMETALMAPALPHA = !1, this.ROUGHNESSSTOREINMETALMAPGREEN = !1, this.METALLNESSSTOREINMETALMAPBLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.METALLIC_REFLECTANCE = !1, this.METALLIC_REFLECTANCE_GAMMA = !1, this.METALLIC_REFLECTANCEDIRECTUV = 0, this.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = !1, this.REFLECTANCE = !1, this.REFLECTANCE_GAMMA = !1, this.REFLECTANCEDIRECTUV = 0, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.NORMAL = !1, this.TANGENT = !1, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.USELIGHTMAPASSHADOWMAP = !1, this.GAMMALIGHTMAP = !1, this.RGBDLIGHTMAP = !1, this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1, this.LINEARSPECULARREFLECTION = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.PBR = !0, this.NORMALXYSCALE = !0
      }
    }
    class gj extends((0, Fj.b)(ts.d)) {}
    let ej = (() => {
      var ss, ds;
      let fs, Bs = gj,
        Ys = [],
        Xs = [];
      return ss = class extends Bs {
        get realTimeFiltering() {
          return this._realTimeFiltering
        }
        set realTimeFiltering(ss) {
          this._realTimeFiltering = ss, this.MJs(1)
        }
        get realTimeFilteringQuality() {
          return this._realTimeFilteringQuality
        }
        set realTimeFilteringQuality(ss) {
          this._realTimeFilteringQuality = ss, this.MJs(1)
        }
        get canRenderToMRT() {
          return !0
        }
        get debugMode() {
          return (0, bs.b)(this, ds, "f")
        }
        set debugMode(ss) {
          (0, bs.d)(this, ds, ss, "f")
        }
        constructor(xs, fs) {
          super(xs, fs, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || ss.ForceGLSL), this._directIntensity = 1, this._emissiveIntensity = 1, this._environmentIntensity = 1, this._specularIntensity = 1, this._lightingInfos = new as.p(this._directIntensity, this._emissiveIntensity, this._environmentIntensity, this._specularIntensity), this._disableBumpMap = !1, this._albedoTexture = null, this._baseWeightTexture = null, this._baseDiffuseRoughnessTexture = null, this._ambientTexture = null, this._ambientTextureStrength = 1, this._ambientTextureImpactOnAnalyticalLights = ss.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, this._opacityTexture = null, this._reflectionTexture = null, this._emissiveTexture = null, this._reflectivityTexture = null, this._metallicTexture = null, this._metallic = null, this._roughness = null, this._metallicF0Factor = 1, this._metallicReflectanceColor = Ps.c.White(), this._useOnlyMetallicFromMetallicReflectanceTexture = !1, this._metallicReflectanceTexture = null, this._reflectanceTexture = null, this._microSurfaceTexture = null, this._bumpTexture = null, this._lightmapTexture = null, this._ambientColor = new Ps.c(0, 0, 0), this._albedoColor = new Ps.c(1, 1, 1), this._baseWeight = 1, this._baseDiffuseRoughness = null, this._reflectivityColor = new Ps.c(1, 1, 1), this._reflectionColor = new Ps.c(1, 1, 1), this._emissiveColor = new Ps.c(0, 0, 0), this._microSurface = .9, this._useLightmapAsShadowmap = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromAlbedoTexture = !1, this._useSpecularOverAlpha = !0, this._useMicroSurfaceFromReflectivityMapAlpha = !1, this._useRoughnessFromMetallicTextureAlpha = !0, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallnessFromMetallicTextureBlue = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useAmbientInGrayScale = !1, this._useAutoMicroSurfaceFromReflectivityMap = !1, this._lightFalloff = ss.LIGHTFALLOFF_PHYSICAL, this._useRadianceOverAlpha = !0, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new Hs.c(16), this._globalAmbientColor = new Ps.c(0, 0, 0), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, ds.set(this, (0, bs.l)(this, Ys, 0)), this.debugLimit = ((0, bs.l)(this, Xs), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this.brdf = new Qs(this), this.clearCoat = new dj(this), this.iridescence = new fj(this), this.anisotropy = new Bj(this), this.sheen = new Yj(this), this.subSurface = new rj(this), this.detailMap = new Ej.c(this), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), hs.b.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = Zs(this.x_()), this.prePassConfiguration = new ks.c
        }
        get hasRenderTargetTextures() {
          return !!(hs.b.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures
        }
        get isPrePassCapable() {
          return !this.disableDepthWrite
        }
        getClassName() {
          return "PBRBaseMaterial"
        }
        get _disableAlphaBlending() {
          return this._transparencyMode === ss.PBRMATERIAL_OPAQUE || this._transparencyMode === ss.PBRMATERIAL_ALPHATEST || this.subSurface?.disableAlphaBlending
        }
        needAlphaBlending() {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && (this.alpha < 1 || null != this._opacityTexture || this._shouldUseAlphaFromAlbedoTexture())
        }
        needAlphaTesting() {
          return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.subSurface?.disableAlphaBlending && (this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === ss.PBRMATERIAL_ALPHATEST))
        }
        _shouldUseAlphaFromAlbedoTexture() {
          return null != this._albedoTexture && this._albedoTexture.hasAlpha && this._useAlphaFromAlbedoTexture && this._transparencyMode !== ss.PBRMATERIAL_OPAQUE
        }
        _hasAlphaChannel() {
          return null != this._albedoTexture && this._albedoTexture.hasAlpha || null != this._opacityTexture
        }
        getAlphaTestTexture() {
          return this._albedoTexture
        }
        isReadyForSubMesh(ss, ds, xs) {
          this._uniformBufferLayoutBuilt || this.buildUniformLayout();
          const fs = ds._drawWrapper;
          if (fs.effect && this.isFrozen && fs._wasPreviouslyReady && fs._wasPreviouslyUsingInstances === xs) return !0;
          ds.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), ds.materialDefines = new uj(this._eventInfo.defineNames));
          const Bs = ds.materialDefines;
          if (this._isReadyForSubMesh(ds)) return !0;
          const Gs = this.x_(),
            Ys = Gs.IK();
          if (Bs._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, Gs.texturesEnabled)) {
            if (this._albedoTexture && hs.b.DiffuseTextureEnabled && !this._albedoTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseWeightTexture && hs.b.BaseWeightTextureEnabled && !this._baseWeightTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseDiffuseRoughnessTexture && hs.b.BaseDiffuseRoughnessTextureEnabled && !this._baseDiffuseRoughnessTexture.isReadyOrNotBlocking()) return !1;
            if (this._ambientTexture && hs.b.AmbientTextureEnabled && !this._ambientTexture.isReadyOrNotBlocking()) return !1;
            if (this._opacityTexture && hs.b.OpacityTextureEnabled && !this._opacityTexture.isReadyOrNotBlocking()) return !1;
            const ss = this._getReflectionTexture();
            if (ss && hs.b.ReflectionTextureEnabled) {
              if (!ss.isReadyOrNotBlocking()) return !1;
              if (ss.irradianceTexture) {
                if (!ss.irradianceTexture.isReadyOrNotBlocking()) return !1
              } else if (!ss.sphericalPolynomial && ss.getInternalTexture()?._sphericalPolynomialPromise) return !1
            }
            if (this._lightmapTexture && hs.b.LightmapTextureEnabled && !this._lightmapTexture.isReadyOrNotBlocking()) return !1;
            if (this._emissiveTexture && hs.b.EmissiveTextureEnabled && !this._emissiveTexture.isReadyOrNotBlocking()) return !1;
            if (hs.b.SpecularTextureEnabled) {
              if (this._metallicTexture) {
                if (!this._metallicTexture.isReadyOrNotBlocking()) return !1
              } else if (this._reflectivityTexture && !this._reflectivityTexture.isReadyOrNotBlocking()) return !1;
              if (this._metallicReflectanceTexture && !this._metallicReflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._reflectanceTexture && !this._reflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._microSurfaceTexture && !this._microSurfaceTexture.isReadyOrNotBlocking()) return !1
            }
            if (Ys.getCaps().standardDerivatives && this._bumpTexture && hs.b.BumpTextureEnabled && !this._disableBumpMap && !this._bumpTexture.isReady()) return !1;
            if (this._environmentBRDFTexture && hs.b.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1
          }
          if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = Bs, this._eventInfo.subMesh = ds, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
          if (Bs._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
          if (Bs.AREALIGHTUSED || Bs.CLUSTLIGHT_BATCH)
            for (let Ns = 0; Ns < ss.lightSources.length; Ns++)
              if (!ss.lightSources[Ns]._isReady()) return !1;
          if (Ys.getCaps().standardDerivatives || ss.isVerticesDataPresent(ls.l.NormalKind) || (ss.createNormals(!0), cs.d.Warn("PBRMaterial: Normals have been created for the mesh: " + ss.name)), !(0, sj.e)(Gs, ss, this._maxSimultaneousLights, this._disableLighting)) return !1;
          const Xs = ds.effect,
            rs = Bs._areLightsDisposed,
            Es = this._prepareEffect(ss, ds.getRenderingMesh(), Bs, this.onCompiled, this.onError, xs, null);
          let qs = !1;
          if (Es)
            if (this._onEffectCreatedObservable && (Oj.effect = Es, Oj.subMesh = ds, this._onEffectCreatedObservable.notifyObservers(Oj)), this.allowShaderHotSwapping && Xs && !Es.isReady()) {
              if (Bs.markAsUnprocessed(), qs = this.isFrozen, rs) return Bs._areLightsDisposed = !0, !1
            } else Gs.resetCachedMaterial(), ds.setEffect(Es, Bs, this._materialContext);
          return !(!ds.effect || !ds.effect.isReady()) && (Bs._renderId = Gs.getRenderId(), fs._wasPreviouslyReady = !qs, fs._wasPreviouslyUsingInstances = !!xs, this._checkScenePerformancePriority(), !0)
        }
        isMetallicWorkflow() {
          return !(null == this._metallic && null == this._roughness && !this._metallicTexture)
        }
        _prepareEffect(ds, xs, fs) {
          let Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            Gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            Xs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
          if (this._prepareDefines(ds, xs, fs, Ys, Xs), !fs.isDirty) return null;
          fs.markAsProcessed();
          const rs = this.x_().IK(),
            Es = new Ds.c;
          let qs = 0;
          fs.USESPHERICALINVERTEX && Es.addFallback(qs++, "USESPHERICALINVERTEX"), fs.FOG && Es.addFallback(qs, "FOG"), fs.SPECULARAA && Es.addFallback(qs, "SPECULARAA"), fs.POINTSIZE && Es.addFallback(qs, "POINTSIZE"), fs.LOGARITHMICDEPTH && Es.addFallback(qs, "LOGARITHMICDEPTH"), fs.PARALLAX && Es.addFallback(qs, "PARALLAX"), fs.PARALLAX_RHS && Es.addFallback(qs, "PARALLAX_RHS"), fs.PARALLAXOCCLUSION && Es.addFallback(qs++, "PARALLAXOCCLUSION"), fs.ENVIRONMENTBRDF && Es.addFallback(qs++, "ENVIRONMENTBRDF"), fs.TANGENT && Es.addFallback(qs++, "TANGENT"), fs.BUMP && Es.addFallback(qs++, "BUMP"), qs = (0, sj.K)(fs, Es, this._maxSimultaneousLights, qs), fs.SPECULARTERM && Es.addFallback(qs++, "SPECULARTERM"), fs.USESPHERICALFROMREFLECTIONMAP && Es.addFallback(qs++, "USESPHERICALFROMREFLECTIONMAP"), fs.USEIRRADIANCEMAP && Es.addFallback(qs++, "USEIRRADIANCEMAP"), fs.LIGHTMAP && Es.addFallback(qs++, "LIGHTMAP"), fs.NORMAL && Es.addFallback(qs++, "NORMAL"), fs.AMBIENT && Es.addFallback(qs++, "AMBIENT"), fs.EMISSIVE && Es.addFallback(qs++, "EMISSIVE"), fs.VERTEXCOLOR && Es.addFallback(qs++, "VERTEXCOLOR"), fs.MORPHTARGETS && Es.addFallback(qs++, "MORPHTARGETS"), fs.MULTIVIEW && Es.addFallback(0, "MULTIVIEW");
          const Ns = [ls.l.PositionKind];
          fs.NORMAL && Ns.push(ls.l.NormalKind), fs.TANGENT && Ns.push(ls.l.TangentKind);
          for (let ss = 1; ss <= 6; ++ss) fs["UV" + ss] && Ns.push(`uv${1===ss?"":ss}`);
          fs.VERTEXCOLOR && Ns.push(ls.l.ColorKind), (0, sj.Q)(Ns, ds, fs, Es), (0, sj.S)(Ns, fs), (0, sj.W)(Ns, ds, fs), (0, sj.M)(Ns, ds, fs);
          let Ks = "pbr";
          const ws = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vAlbedoColor", "baseWeight", "baseDiffuseRoughness", "vReflectivityColor", "vMetallicReflectanceFactors", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vAlbedoInfos", "vBaseWeightInfos", "vBaseDiffuseRoughnessInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vReflectivityInfos", "vMetallicReflectanceInfos", "vReflectanceInfos", "vMicroSurfaceSamplerInfos", "vBumpInfos", "vLightmapInfos", "mBones", "albedoMatrix", "baseWeightMatrix", "baseDiffuseRoughnessMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "reflectivityMatrix", "normalMatrix", "microSurfaceSamplerMatrix", "bumpMatrix", "lightmapMatrix", "metallicReflectanceMatrix", "reflectanceMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
            Ls = ["albedoSampler", "baseWeightSampler", "baseDiffuseRoughnessSampler", "reflectivitySampler", "ambientSampler", "emissiveSampler", "bumpSampler", "lightmapSampler", "opacitySampler", "microSurfaceSampler", "environmentBrdfSampler", "boneSampler", "metallicReflectanceSampler", "reflectanceSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
          (0, sj.zb)(ws, Ls, !0);
          const Vs = ["Material", "Scene", "Mesh"],
            Fs = {
              maxSimultaneousLights: this._maxSimultaneousLights,
              maxSimultaneousMorphTargets: fs.NUM_MORPH_INFLUENCERS
            };
          if (this._eventInfo.fallbacks = Es, this._eventInfo.fallbackRank = qs, this._eventInfo.defines = fs, this._eventInfo.uniforms = ws, this._eventInfo.attributes = Ns, this._eventInfo.samplers = Ls, this._eventInfo.uniformBuffersNames = Vs, this._eventInfo.customCode = void 0, this._eventInfo.mesh = ds, this._eventInfo.indexParameters = Fs, this._callbackPluginEventGeneric(128, this._eventInfo), wj.b.AddUniformsAndSamplers(ws, Ls), ks.c.AddUniforms(ws), ks.c.AddSamplers(Ls), (0, qj.e)(ws), this._useVertexPulling) {
            const ss = xs?.geometry;
            ss && (this._vertexPullingMetadata = (0, Nj.f)(ss), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ss, ds) => {
              ws.push(`vp_${ds}_info`)
            })))
          } else this._vertexPullingMetadata = null;
          Ms.e && (Ms.e.PrepareUniforms(ws, fs), Ms.e.PrepareSamplers(Ls, fs)), (0, sj.Ab)({
            uniformsNames: ws,
            uniformBuffersNames: Vs,
            samplers: Ls,
            defines: fs,
            maxSimultaneousLights: this._maxSimultaneousLights,
            shaderLanguage: this._shaderLanguage
          });
          const is = {};
          this.customShaderNameResolve && (Ks = this.customShaderNameResolve(Ks, ws, Vs, Ls, fs, Ns, is));
          const Os = fs.toString(),
            ps = rs.createEffect(Ks, {
              attributes: Ns,
              uniformsNames: ws,
              uniformBuffersNames: Vs,
              samplers: Ls,
              defines: Os,
              fallbacks: Es,
              onCompiled: Bs,
              onError: Gs,
              indexParameters: Fs,
              processFinalCode: is.processFinalCode,
              processCodeAfterIncludes: this._eventInfo.customCode,
              multiTarget: fs.PREPASS,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: ss._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, rs);
          return this._eventInfo.customCode = void 0, ps
        }
        _prepareDefines(ds, xs, fs) {
          let Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            Gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
          const Ys = xs.hasThinInstances,
            Xs = this.x_(),
            rs = Xs.IK();
          (0, sj.fb)(Xs, ds, fs, !0, this._maxSimultaneousLights, this._disableLighting), fs._needNormals = !0, (0, sj.pb)(Xs, fs);
          const Es = this.needAlphaBlendingForMesh(ds) && this.x_().useOrderIndependentTransparency;
          if ((0, sj.sb)(Xs, fs, this.canRenderToMRT && !Es), (0, sj.qb)(Xs, fs, Es), wj.b.PrepareDefines(rs.currentRenderPassId, ds, fs), fs.METALLICWORKFLOW = this.isMetallicWorkflow(), fs._areTexturesDirty) {
            fs._needUVs = !1;
            for (let ss = 1; ss <= 6; ++ss) fs["MAINUV" + ss] = !1;
            if (Xs.texturesEnabled) {
              fs.ALBEDODIRECTUV = 0, fs.BASE_WEIGHTDIRECTUV = 0, fs.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, fs.AMBIENTDIRECTUV = 0, fs.OPACITYDIRECTUV = 0, fs.EMISSIVEDIRECTUV = 0, fs.REFLECTIVITYDIRECTUV = 0, fs.MICROSURFACEMAPDIRECTUV = 0, fs.METALLIC_REFLECTANCEDIRECTUV = 0, fs.REFLECTANCEDIRECTUV = 0, fs.BUMPDIRECTUV = 0, fs.LIGHTMAPDIRECTUV = 0, rs.getCaps().textureLOD && (fs.LODBASEDMICROSFURACE = !0), this._albedoTexture && hs.b.DiffuseTextureEnabled ? ((0, sj.jb)(this._albedoTexture, fs, "ALBEDO"), fs.GAMMAALBEDO = this._albedoTexture.gammaSpace) : fs.ALBEDO = !1, this._baseWeightTexture && hs.b.BaseWeightTextureEnabled ? (0, sj.jb)(this._baseWeightTexture, fs, "BASE_WEIGHT") : fs.BASE_WEIGHT = !1, this._baseDiffuseRoughnessTexture && hs.b.BaseDiffuseRoughnessTextureEnabled ? (0, sj.jb)(this._baseDiffuseRoughnessTexture, fs, "BASE_DIFFUSE_ROUGHNESS") : fs.BASE_DIFFUSE_ROUGHNESS = !1, this._ambientTexture && hs.b.AmbientTextureEnabled ? ((0, sj.jb)(this._ambientTexture, fs, "AMBIENT"), fs.AMBIENTINGRAYSCALE = this._useAmbientInGrayScale) : fs.AMBIENT = !1, this._opacityTexture && hs.b.OpacityTextureEnabled ? ((0, sj.jb)(this._opacityTexture, fs, "OPACITY"), fs.OPACITYRGB = this._opacityTexture.getAlphaFromRGB) : fs.OPACITY = !1;
              const ss = this._getReflectionTexture(),
                ds = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || rs.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
              (0, sj.db)(Xs, ss, fs, this.realTimeFiltering, this.realTimeFilteringQuality, !ds), this._lightmapTexture && hs.b.LightmapTextureEnabled ? ((0, sj.jb)(this._lightmapTexture, fs, "LIGHTMAP"), fs.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, fs.GAMMALIGHTMAP = this._lightmapTexture.gammaSpace, fs.RGBDLIGHTMAP = this._lightmapTexture.isRGBD) : fs.LIGHTMAP = !1, this._emissiveTexture && hs.b.EmissiveTextureEnabled ? ((0, sj.jb)(this._emissiveTexture, fs, "EMISSIVE"), fs.GAMMAEMISSIVE = this._emissiveTexture.gammaSpace) : fs.EMISSIVE = !1, hs.b.SpecularTextureEnabled ? (this._metallicTexture ? ((0, sj.jb)(this._metallicTexture, fs, "REFLECTIVITY"), fs.ROUGHNESSSTOREINMETALMAPALPHA = this._useRoughnessFromMetallicTextureAlpha, fs.ROUGHNESSSTOREINMETALMAPGREEN = !this._useRoughnessFromMetallicTextureAlpha && this._useRoughnessFromMetallicTextureGreen, fs.METALLNESSSTOREINMETALMAPBLUE = this._useMetallnessFromMetallicTextureBlue, fs.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed, fs.REFLECTIVITY_GAMMA = !1) : this._reflectivityTexture ? ((0, sj.jb)(this._reflectivityTexture, fs, "REFLECTIVITY"), fs.MICROSURFACEFROMREFLECTIVITYMAP = this._useMicroSurfaceFromReflectivityMapAlpha, fs.MICROSURFACEAUTOMATIC = this._useAutoMicroSurfaceFromReflectivityMap, fs.REFLECTIVITY_GAMMA = this._reflectivityTexture.gammaSpace) : fs.REFLECTIVITY = !1, this._metallicReflectanceTexture || this._reflectanceTexture ? (fs.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = this._useOnlyMetallicFromMetallicReflectanceTexture, this._metallicReflectanceTexture ? ((0, sj.jb)(this._metallicReflectanceTexture, fs, "METALLIC_REFLECTANCE"), fs.METALLIC_REFLECTANCE_GAMMA = this._metallicReflectanceTexture.gammaSpace) : fs.METALLIC_REFLECTANCE = !1, this._reflectanceTexture && (!this._metallicReflectanceTexture || this._metallicReflectanceTexture && this._useOnlyMetallicFromMetallicReflectanceTexture) ? ((0, sj.jb)(this._reflectanceTexture, fs, "REFLECTANCE"), fs.REFLECTANCE_GAMMA = this._reflectanceTexture.gammaSpace) : fs.REFLECTANCE = !1) : (fs.METALLIC_REFLECTANCE = !1, fs.REFLECTANCE = !1), this._microSurfaceTexture ? (0, sj.jb)(this._microSurfaceTexture, fs, "MICROSURFACEMAP") : fs.MICROSURFACEMAP = !1) : (fs.REFLECTIVITY = !1, fs.MICROSURFACEMAP = !1), rs.getCaps().standardDerivatives && this._bumpTexture && hs.b.BumpTextureEnabled && !this._disableBumpMap ? ((0, sj.jb)(this._bumpTexture, fs, "BUMP"), this._useParallax && this._albedoTexture && hs.b.DiffuseTextureEnabled ? (fs.PARALLAX = !0, fs.PARALLAX_RHS = Xs.useRightHandedSystem, fs.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : fs.PARALLAX = !1, fs.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (fs.BUMP = !1, fs.PARALLAX = !1, fs.PARALLAX_RHS = !1, fs.PARALLAXOCCLUSION = !1, fs.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && hs.b.ReflectionTextureEnabled ? (fs.ENVIRONMENTBRDF = !0, fs.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (fs.ENVIRONMENTBRDF = !1, fs.ENVIRONMENTBRDF_RGBD = !1), this._shouldUseAlphaFromAlbedoTexture() ? fs.ALPHAFROMALBEDO = !0 : fs.ALPHAFROMALBEDO = !1
            }
            fs.SPECULAROVERALPHA = this._useSpecularOverAlpha, this._lightFalloff === ss.LIGHTFALLOFF_STANDARD ? (fs.USEPHYSICALLIGHTFALLOFF = !1, fs.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === ss.LIGHTFALLOFF_GLTF ? (fs.USEPHYSICALLIGHTFALLOFF = !1, fs.USEGLTFLIGHTFALLOFF = !0) : (fs.USEPHYSICALLIGHTFALLOFF = !0, fs.USEGLTFLIGHTFALLOFF = !1), fs.RADIANCEOVERALPHA = this._useRadianceOverAlpha, !this.backFaceCulling && this._twoSidedLighting ? fs.TWOSIDEDLIGHTING = !0 : fs.TWOSIDEDLIGHTING = !1, fs.MIRRORED = !!Xs._mirroredCameraPosition, fs.SPECULARAA = rs.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
          }(fs._areTexturesDirty || fs._areMiscDirty) && (fs.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, fs.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, fs.ALPHABLEND = this.needAlphaBlendingForMesh(ds), fs.ALPHAFRESNEL = this._useAlphaFresnel || this._useLinearAlphaFresnel, fs.LINEARALPHAFRESNEL = this._useLinearAlphaFresnel), fs._areTexturesDirty && (fs.TEXTURE_REPETITION_MODE = rs.version > 1 || rs.isWebGPU ? this.textureRepetitionMode : 0), fs._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(fs), fs.FORCENORMALFORWARD = this._forceNormalForward, fs.RADIANCEOCCLUSION = this._useRadianceOcclusion, fs.HORIZONOCCLUSION = this._useHorizonOcclusion, fs._areMiscDirty && ((0, sj.mb)(ds, Xs, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(ds), fs, this._applyDecalMapAfterDetailMap, this._useVertexPulling, xs, this._isVertexOutputInvariant), fs.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !ds.isVerticesDataPresent(ls.l.NormalKind), fs.DEBUGMODE = this._debugMode), (0, sj.$)(Xs, rs, this, fs, !!Bs, Gs, Ys), this._eventInfo.defines = fs, this._eventInfo.mesh = ds, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, sj.Z)(ds, fs, !0, !0, !0, this._transparencyMode !== ss.PBRMATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
        }
        forceCompilation(ss, ds, xs) {
          const fs = {
            clipPlane: !1,
            useInstances: !1,
            ...xs
          };
          this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
          (() => {
            if (this._breakShaderLoadedCheck) return;
            const xs = new uj(this._eventInfo.defineNames),
              Bs = this._prepareEffect(ss, ss, xs, void 0, void 0, fs.useInstances, fs.clipPlane);
            this._onEffectCreatedObservable && (Oj.effect = Bs, Oj.subMesh = null, this._onEffectCreatedObservable.notifyObservers(Oj)), Bs.isReady() ? ds && ds(this) : Bs.onCompileObservable.add((() => {
              ds && ds(this)
            }))
          })()
        }
        buildUniformLayout() {
          const ss = this._uniformBuffer;
          ss.addUniform("vAlbedoInfos", 2), ss.addUniform("vBaseWeightInfos", 2), ss.addUniform("vBaseDiffuseRoughnessInfos", 2), ss.addUniform("vAmbientInfos", 4), ss.addUniform("vOpacityInfos", 2), ss.addUniform("vEmissiveInfos", 2), ss.addUniform("vLightmapInfos", 2), ss.addUniform("vReflectivityInfos", 3), ss.addUniform("vMicroSurfaceSamplerInfos", 2), ss.addUniform("vBumpInfos", 3), ss.addUniform("albedoMatrix", 16), ss.addUniform("baseWeightMatrix", 16), ss.addUniform("baseDiffuseRoughnessMatrix", 16), ss.addUniform("ambientMatrix", 16), ss.addUniform("opacityMatrix", 16), ss.addUniform("emissiveMatrix", 16), ss.addUniform("lightmapMatrix", 16), ss.addUniform("reflectivityMatrix", 16), ss.addUniform("microSurfaceSamplerMatrix", 16), ss.addUniform("bumpMatrix", 16), ss.addUniform("vTangentSpaceParams", 2), ss.addUniform("vAlbedoColor", 4), ss.addUniform("baseWeight", 1), ss.addUniform("baseDiffuseRoughness", 1), ss.addUniform("vLightingIntensity", 4), ss.addUniform("pointSize", 1), ss.addUniform("vReflectivityColor", 4), ss.addUniform("vEmissiveColor", 3), ss.addUniform("vAmbientColor", 3), ss.addUniform("vDebugMode", 2), ss.addUniform("vMetallicReflectanceFactors", 4), ss.addUniform("vMetallicReflectanceInfos", 2), ss.addUniform("metallicReflectanceMatrix", 16), ss.addUniform("vReflectanceInfos", 2), ss.addUniform("reflectanceMatrix", 16), ss.addUniform("cameraInfo", 4), ss.addUniform("vTextureRepetitionHexTilingParams", 4), (0, sj.vb)(ss, !0, !0, !0, !0, !0), super.buildUniformLayout()
        }
        bindForSubMesh(ss, ds, xs) {
          const fs = this.x_(),
            Bs = xs.materialDefines;
          if (!Bs) return;
          const Gs = xs.effect;
          if (!Gs) return;
          this._activeEffect = Gs, ds.getMeshUniformBuffer().bindToEffect(Gs, "Mesh"), ds.transferToEffect(ss);
          const Ys = fs.IK();
          this._uniformBuffer.bindToEffect(Gs, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, fs, ds, ss, this.isFrozen), wj.b.Bind(Ys.currentRenderPassId, this._activeEffect, ds, ss, this);
          const Xs = fs.activeCamera;
          Xs ? this._uniformBuffer.updateFloat4("cameraInfo", Xs.minZ, Xs.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
          const rs = this.textureRepetitionHexTilingParams;
          this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", rs[0], rs[1], rs[2], rs[3]), this._eventInfo.subMesh = xs, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), Bs.OBJECTSPACE_NORMALMAP && (ss.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
          const Es = this._mustRebind(fs, Gs, xs, ds.visibility),
            qs = Ys._features.needToAlwaysBindUniformBuffers;
          (0, sj.i)(ds, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, Nj.b)(this._activeEffect, this._vertexPullingMetadata);
          let Ns = null;
          const Ks = this._uniformBuffer;
          if (Es) {
            if (this.bindViewProjection(Gs), Ns = this._getReflectionTexture(), !Ks.useUbo || !this.isFrozen || !Ks.isSync || xs._drawWrapper._forceRebindOnNextCall) {
              if (fs.texturesEnabled && (this._albedoTexture && hs.b.DiffuseTextureEnabled && (Ks.updateFloat2("vAlbedoInfos", this._albedoTexture.coordinatesIndex, this._albedoTexture.level), (0, sj.H)(this._albedoTexture, Ks, "albedo")), this._baseWeightTexture && hs.b.BaseWeightTextureEnabled && (Ks.updateFloat2("vBaseWeightInfos", this._baseWeightTexture.coordinatesIndex, this._baseWeightTexture.level), (0, sj.H)(this._baseWeightTexture, Ks, "baseWeight")), this._baseDiffuseRoughnessTexture && hs.b.BaseDiffuseRoughnessTextureEnabled && (Ks.updateFloat2("vBaseDiffuseRoughnessInfos", this._baseDiffuseRoughnessTexture.coordinatesIndex, this._baseDiffuseRoughnessTexture.level), (0, sj.H)(this._baseDiffuseRoughnessTexture, Ks, "baseDiffuseRoughness")), this._ambientTexture && hs.b.AmbientTextureEnabled && (Ks.updateFloat4("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level, this._ambientTextureStrength, this._ambientTextureImpactOnAnalyticalLights), (0, sj.H)(this._ambientTexture, Ks, "ambient")), this._opacityTexture && hs.b.OpacityTextureEnabled && (Ks.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, sj.H)(this._opacityTexture, Ks, "opacity")), this._emissiveTexture && hs.b.EmissiveTextureEnabled && (Ks.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, sj.H)(this._emissiveTexture, Ks, "emissive")), this._lightmapTexture && hs.b.LightmapTextureEnabled && (Ks.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, sj.H)(this._lightmapTexture, Ks, "lightmap")), hs.b.SpecularTextureEnabled && (this._metallicTexture ? (Ks.updateFloat3("vReflectivityInfos", this._metallicTexture.coordinatesIndex, this._metallicTexture.level, this._ambientTextureStrength), (0, sj.H)(this._metallicTexture, Ks, "reflectivity")) : this._reflectivityTexture && (Ks.updateFloat3("vReflectivityInfos", this._reflectivityTexture.coordinatesIndex, this._reflectivityTexture.level, 1), (0, sj.H)(this._reflectivityTexture, Ks, "reflectivity")), this._metallicReflectanceTexture && (Ks.updateFloat2("vMetallicReflectanceInfos", this._metallicReflectanceTexture.coordinatesIndex, this._metallicReflectanceTexture.level), (0, sj.H)(this._metallicReflectanceTexture, Ks, "metallicReflectance")), this._reflectanceTexture && Bs.REFLECTANCE && (Ks.updateFloat2("vReflectanceInfos", this._reflectanceTexture.coordinatesIndex, this._reflectanceTexture.level), (0, sj.H)(this._reflectanceTexture, Ks, "reflectance")), this._microSurfaceTexture && (Ks.updateFloat2("vMicroSurfaceSamplerInfos", this._microSurfaceTexture.coordinatesIndex, this._microSurfaceTexture.level), (0, sj.H)(this._microSurfaceTexture, Ks, "microSurfaceSampler"))), this._bumpTexture && Ys.getCaps().standardDerivatives && hs.b.BumpTextureEnabled && !this._disableBumpMap && (Ks.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level, this._parallaxScaleBias), (0, sj.H)(this._bumpTexture, Ks, "bump"), fs._mirroredCameraPosition ? Ks.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : Ks.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, sj.p)(fs, Bs, Ks, this._reflectionColor, Ns, this.realTimeFiltering, !0, !0, !0, !0, !0)), this.pointsCloud && Ks.updateFloat("pointSize", this.pointSize), Bs.METALLICWORKFLOW) {
                Ps.k.Color4[0].r = void 0 === this._metallic || null === this._metallic ? 1 : this._metallic, Ps.k.Color4[0].g = void 0 === this._roughness || null === this._roughness ? 1 : this._roughness;
                const ss = this.subSurface?._indexOfRefraction ?? 1.5,
                  ds = 1;
                Ps.k.Color4[0].b = ss;
                const xs = Math.pow((ss - ds) / (ss + ds), 2);
                Ps.k.Color4[0].a = xs, Ks.updateDirectColor4("vReflectivityColor", Ps.k.Color4[0]), Ks.updateColor4("vMetallicReflectanceFactors", this._metallicReflectanceColor, this._metallicF0Factor)
              } else Ks.updateColor4("vReflectivityColor", this._reflectivityColor, this._microSurface);
              Ks.updateColor3("vEmissiveColor", hs.b.EmissiveTextureEnabled ? this._emissiveColor : Ps.c.BlackReadOnly), !Bs.SS_REFRACTION && this.subSurface?._linkRefractionWithTransparency ? Ks.updateColor4("vAlbedoColor", this._albedoColor, 1) : Ks.updateColor4("vAlbedoColor", this._albedoColor, this.alpha), Ks.updateFloat("baseWeight", this._baseWeight), Ks.updateFloat("baseDiffuseRoughness", this._baseDiffuseRoughness || 0), this._lightingInfos.x = this._directIntensity, this._lightingInfos.y = this._emissiveIntensity, this._lightingInfos.z = this._environmentIntensity * fs.environmentIntensity, this._lightingInfos.w = this._specularIntensity, Ks.updateVector4("vLightingIntensity", this._lightingInfos), fs.ambientColor.multiplyToRef(this._ambientColor, this._globalAmbientColor), Ks.updateColor3("vAmbientColor", this._globalAmbientColor), Ks.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
            }
            fs.texturesEnabled && (this._albedoTexture && hs.b.DiffuseTextureEnabled && Ks.setTexture("albedoSampler", this._albedoTexture), this._baseWeightTexture && hs.b.BaseWeightTextureEnabled && Ks.setTexture("baseWeightSampler", this._baseWeightTexture), this._baseDiffuseRoughnessTexture && hs.b.BaseDiffuseRoughnessTextureEnabled && Ks.setTexture("baseDiffuseRoughnessSampler", this._baseDiffuseRoughnessTexture), this._ambientTexture && hs.b.AmbientTextureEnabled && Ks.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && hs.b.OpacityTextureEnabled && Ks.setTexture("opacitySampler", this._opacityTexture), (0, sj.t)(fs, Bs, Ks, Ns, this.realTimeFiltering), Bs.ENVIRONMENTBRDF && Ks.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), this._emissiveTexture && hs.b.EmissiveTextureEnabled && Ks.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && hs.b.LightmapTextureEnabled && Ks.setTexture("lightmapSampler", this._lightmapTexture), hs.b.SpecularTextureEnabled && (this._metallicTexture ? Ks.setTexture("reflectivitySampler", this._metallicTexture) : this._reflectivityTexture && Ks.setTexture("reflectivitySampler", this._reflectivityTexture), this._metallicReflectanceTexture && Ks.setTexture("metallicReflectanceSampler", this._metallicReflectanceTexture), this._reflectanceTexture && Bs.REFLECTANCE && Ks.setTexture("reflectanceSampler", this._reflectanceTexture), this._microSurfaceTexture && Ks.setTexture("microSurfaceSampler", this._microSurfaceTexture)), this._bumpTexture && Ys.getCaps().standardDerivatives && hs.b.BumpTextureEnabled && !this._disableBumpMap && Ks.setTexture("bumpSampler", this._bumpTexture)), this.x_().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(ds) && this.x_().depthPeelingRenderer.bind(Gs), this._eventInfo.subMesh = xs, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, qj.f)(this._activeEffect, this, fs), this.bindEyePosition(Gs)
          } else qs && (this._needToBindSceneUbo = !0);
          !Es && this.isFrozen && !qs || !fs.lightsEnabled || this._disableLighting || (0, sj.v)(fs, ds, this._activeEffect, Bs, this._maxSimultaneousLights), !Es && this.isFrozen || ((fs.fogEnabled && ds.applyFog && fs.fogMode !== zs.h.FOGMODE_NONE || Ns || this.subSurface.refractionTexture || ds.receiveShadows || Bs.PREPASS || Bs.CLUSTLIGHT_BATCH) && this.bindView(Gs), (0, sj.l)(fs, ds, this._activeEffect, !0), Bs.NUM_MORPH_INFLUENCERS && (0, sj.A)(ds, this._activeEffect), Bs.BAKED_VERTEX_ANIMATION_TEXTURE && ds.bakedVertexAnimationManager?.bind(Gs, Bs.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, sj.z)(Bs, this._activeEffect, fs)), this._afterBind(ds, this._activeEffect, xs), Ks.update()
        }
        getAnimatables() {
          const ss = super.getAnimatables();
          return this._albedoTexture && this._albedoTexture.animations && this._albedoTexture.animations.length > 0 && ss.push(this._albedoTexture), this._baseWeightTexture && this._baseWeightTexture.animations && this._baseWeightTexture.animations.length > 0 && ss.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && this._baseDiffuseRoughnessTexture.animations && this._baseDiffuseRoughnessTexture.animations.length > 0 && ss.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && ss.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && ss.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && ss.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && ss.push(this._emissiveTexture), this._metallicTexture && this._metallicTexture.animations && this._metallicTexture.animations.length > 0 ? ss.push(this._metallicTexture) : this._reflectivityTexture && this._reflectivityTexture.animations && this._reflectivityTexture.animations.length > 0 && ss.push(this._reflectivityTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && ss.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && ss.push(this._lightmapTexture), this._metallicReflectanceTexture && this._metallicReflectanceTexture.animations && this._metallicReflectanceTexture.animations.length > 0 && ss.push(this._metallicReflectanceTexture), this._reflectanceTexture && this._reflectanceTexture.animations && this._reflectanceTexture.animations.length > 0 && ss.push(this._reflectanceTexture), this._microSurfaceTexture && this._microSurfaceTexture.animations && this._microSurfaceTexture.animations.length > 0 && ss.push(this._microSurfaceTexture), ss
        }
        _getReflectionTexture() {
          return this._reflectionTexture ? this._reflectionTexture : this.x_().environmentTexture
        }
        getActiveTextures() {
          const ss = super.getActiveTextures();
          return this._albedoTexture && ss.push(this._albedoTexture), this._baseWeightTexture && ss.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && ss.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && ss.push(this._ambientTexture), this._opacityTexture && ss.push(this._opacityTexture), this._reflectionTexture && ss.push(this._reflectionTexture), this._emissiveTexture && ss.push(this._emissiveTexture), this._reflectivityTexture && ss.push(this._reflectivityTexture), this._metallicTexture && ss.push(this._metallicTexture), this._metallicReflectanceTexture && ss.push(this._metallicReflectanceTexture), this._reflectanceTexture && ss.push(this._reflectanceTexture), this._microSurfaceTexture && ss.push(this._microSurfaceTexture), this._bumpTexture && ss.push(this._bumpTexture), this._lightmapTexture && ss.push(this._lightmapTexture), ss
        }
        hasTexture(ss) {
          return !!super.hasTexture(ss) || (this._albedoTexture === ss || (this._baseWeightTexture === ss || (this._baseDiffuseRoughnessTexture === ss || (this._ambientTexture === ss || (this._opacityTexture === ss || (this._reflectionTexture === ss || (this._emissiveTexture === ss || (this._reflectivityTexture === ss || (this._metallicTexture === ss || (this._metallicReflectanceTexture === ss || (this._reflectanceTexture === ss || (this._microSurfaceTexture === ss || (this._bumpTexture === ss || this._lightmapTexture === ss)))))))))))))
        }
        setPrePassRenderer() {
          if (!this.subSurface?.isScatteringEnabled) return !1;
          const ss = this.x_().enableSubSurfaceForPrePass();
          return ss && (ss.enabled = !0), !0
        }
        dispose(ss, ds) {
          this._breakShaderLoadedCheck = !0, ds && (this._environmentBRDFTexture && this.x_().environmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._albedoTexture?.dispose(), this._baseWeightTexture?.dispose(), this._baseDiffuseRoughnessTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._metallicTexture?.dispose(), this._reflectivityTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._metallicReflectanceTexture?.dispose(), this._reflectanceTexture?.dispose(), this._microSurfaceTexture?.dispose()), this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(ss, ds)
        }
      }, ds = new WeakMap, (() => {
        const ds = "function" === typeof Symbol && Symbol.metadata ? Object.create(Bs[Symbol.metadata] ?? null) : void 0;
        fs = [(0, Ws.e)("_markAllSubMeshesAsMiscDirty")], (0, bs.h)(ss, null, fs, {
          kind: "accessor",
          name: "debugMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "debugMode" in ss,
            get: ss => ss.debugMode,
            set: (ss, ds) => {
              ss.debugMode = ds
            }
          },
          metadata: ds
        }, Ys, Xs), ds && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ds
        })
      })(), ss.PBRMATERIAL_OPAQUE = Gs.d.MATERIAL_OPAQUE, ss.PBRMATERIAL_ALPHATEST = Gs.d.MATERIAL_ALPHATEST, ss.PBRMATERIAL_ALPHABLEND = Gs.d.MATERIAL_ALPHABLEND, ss.PBRMATERIAL_ALPHATESTANDBLEND = Gs.d.MATERIAL_ALPHATESTANDBLEND, ss.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = 0, ss.LIGHTFALLOFF_PHYSICAL = 0, ss.LIGHTFALLOFF_GLTF = 1, ss.LIGHTFALLOFF_STANDARD = 2, ss.ForceGLSL = !1, ss._ShaderLoader = new Kj.c((() => [Promise.all([xs.e(670), xs.e(681)]).then((() => xs(67415))), Promise.all([xs.e(675), xs.e(671), xs.e(733), xs.e(684), xs.e(732)]).then((() => xs(67437)))]), (() => [Promise.all([xs.e(689), xs.e(691), xs.e(698)]).then((() => xs(67513))), Promise.all([xs.e(689), xs.e(692), xs.e(736), xs.e(702), xs.e(735)]).then((() => xs(67531)))])), ss
    })();
    Object.getOwnPropertyDescriptor(ej.prototype, "decalMap") || Object.defineProperty(ej.prototype, "decalMap", (0, ij.f)("PBRBaseMaterial", "decalMap")), (0, xs(56726).d)();
    var Rj = xs(43740);
    var Sj = xs(43823),
      bj = xs(56714),
      Wj = xs(43560),
      cj = xs(43569),
      Hj = xs(43665);
    let vj = !1;
    const Uj = new Ps.d,
      Tj = new Ps.d;
    class yj extends bj.c {
      get isSupported() {
        return this._engine?.getCaps().drawBuffersExtension ?? !1
      }
      get textures() {
        return this._textures
      }
      get count() {
        return this._count
      }
      get depthTexture() {
        return this._textures[this._textures.length - 1]
      }
      set wrapU(ss) {
        if (this._textures)
          for (let ds = 0; ds < this._textures.length; ds++) this._textures[ds].wrapU = ss
      }
      set wrapV(ss) {
        if (this._textures)
          for (let ds = 0; ds < this._textures.length; ds++) this._textures[ds].wrapV = ss
      }
      constructor(ss, ds, xs, fs, Bs, Gs) {
        const Ys = !(!Bs || !Bs.generateMipMaps) && Bs.generateMipMaps,
          Xs = !(!Bs || !Bs.generateDepthTexture) && Bs.generateDepthTexture,
          rs = Bs && Bs.depthTextureFormat ? Bs.depthTextureFormat : 15,
          Es = !Bs || void 0 === Bs.doNotChangeAspectRatio || Bs.doNotChangeAspectRatio,
          qs = !(!Bs || !Bs.drawOnlyOnFirstAttachmentByDefault) && Bs.drawOnlyOnFirstAttachmentByDefault;
        if (super(ss, ds, fs, Ys, Es, void 0, void 0, void 0, void 0, void 0, void 0, void 0, !0), vj || (vj = !0, cj.ThinEngine.prototype.restoreSingleAttachment = function() {
            const ss = this._gl;
            this.bindAttachments([ss.BACK])
          }, cj.ThinEngine.prototype.restoreSingleAttachmentForRenderTarget = function() {
            const ss = this._gl;
            this.bindAttachments([ss.COLOR_ATTACHMENT0])
          }, cj.ThinEngine.prototype.buildTextureLayout = function(ss) {
            let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const xs = this._gl,
              fs = [];
            if (ds) fs.push(xs.BACK);
            else
              for (let Bs = 0; Bs < ss.length; Bs++) ss[Bs] ? fs.push(xs["COLOR_ATTACHMENT" + Bs]) : fs.push(xs.NONE);
            return fs
          }, cj.ThinEngine.prototype.bindAttachments = function(ss) {
            const ds = this._gl,
              xs = this._currentRenderTarget?.textures;
            if (this._integerMRTAttachmentsMask = 0, xs)
              for (let fs = 0; fs < ss.length; fs++) ss[fs] !== ds.NONE && xs[fs] && (0, Hj.e)(xs[fs].format) && (this._integerMRTAttachmentsMask |= 1 << fs);
            ds.drawBuffers(ss)
          }, cj.ThinEngine.prototype.clearAttachments = function(ss, ds, xs, fs) {
            let Bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
            const Ys = this._currentRenderTarget?.textures;
            let Xs = !1;
            if (xs && ss && Ys)
              for (let rs = 0; rs < ds.length; rs++) {
                const ss = Ys[rs];
                if (ds[rs] !== this._gl.NONE && ss && (0, Hj.e)(ss.format)) {
                  if (this._webGLVersion < 2) throw new Error("ThinEngine.clearAttachments: integer MRT attachments require WebGL2");
                  Xs = !0;
                  break
                }
              }
            if (!Xs || !ss || !Ys) return this.bindAttachments(ds), void this.clear(ss, xs, fs, Bs, Gs);
            this.bindAttachments(ds), this._applyColorWriteState();
            for (let rs = 0; rs < ds.length; rs++) {
              const xs = Ys[rs];
              if (ds[rs] !== this._gl.NONE && xs) {
                let ds = ss;
                if ((0, Hj.e)(xs.format)) {
                  const fs = (0, Hj.f)(xs.type);
                  ds = fs ? Uj : Tj;
                  const Bs = fs ? 255 : 1;
                  ds.r = Math.round(ss.r * Bs), ds.g = Math.round(ss.g * Bs), ds.b = Math.round(ss.b * Bs), ds.a = Math.round(ss.a * Bs)
                }
                this._clearColorAttachment(rs, ds, xs.format, xs.type)
              }
            }
            if (fs || Bs) {
              const ss = this._integerMRTAttachmentsMask;
              this._integerMRTAttachmentsMask = 0;
              try {
                this.clear(null, !1, fs, Bs, Gs)
              } finally {
                this._integerMRTAttachmentsMask = ss
              }
            }
          }, cj.ThinEngine.prototype.unBindMultiColorAttachmentFramebuffer = function(ss) {
            let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              xs = arguments.length > 2 ? arguments[2] : void 0;
            this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, ss.disableAutomaticMSAAResolve || this.resolveMultiFramebuffer(ss), ds || this.generateMipMapsMultiFramebuffer(ss), xs && (ss._MSAAFramebuffer && this._bindUnboundFramebuffer(ss._framebuffer), xs()), this._bindUnboundFramebuffer(null)
          }, cj.ThinEngine.prototype.createMultipleRenderTarget = function(ss, ds) {
            let xs, fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              Bs = !1,
              Gs = !0,
              Ys = !1,
              Xs = !1,
              rs = 1,
              Es = 1,
              qs = [],
              Ns = [],
              Ks = [],
              ws = [],
              Ls = [],
              Vs = [],
              Fs = [],
              is = [],
              Os = [],
              ps = !1;
            const us = this._createHardwareRenderTargetWrapper(!0, !1, ss);
            void 0 !== ds && (Bs = void 0 !== ds.generateMipMaps && ds.generateMipMaps, Gs = void 0 === ds.generateDepthBuffer || ds.generateDepthBuffer, Ys = void 0 !== ds.generateStencilBuffer && ds.generateStencilBuffer, Xs = void 0 !== ds.generateDepthTexture && ds.generateDepthTexture, rs = ds.OEs ?? 1, Es = ds.samples ?? Es, qs = ds.types || qs, Ns = ds.samplingModes || Ns, Ks = ds.useSRGBBuffers || Ks, ws = ds.formats || ws, Ls = ds.targetTypes || Ls, Vs = ds.faceIndex || Vs, Fs = ds.layerIndex || Fs, is = ds.layerCounts || is, Os = ds.labels || Os, ps = ds.dontCreateTextures ?? !1, this.Fw > 1 && (13 === ds.depthTextureFormat || 17 === ds.depthTextureFormat || 16 === ds.depthTextureFormat || 14 === ds.depthTextureFormat || 18 === ds.depthTextureFormat) && (xs = ds.depthTextureFormat)), void 0 === xs && (xs = Ys ? 13 : 14);
            const gs = this._gl,
              es = this._currentFramebuffer,
              Rs = gs.createFramebuffer();
            this._bindUnboundFramebuffer(Rs);
            const Ss = ss.width ?? ss,
              bs = ss.height ?? ss,
              Ws = [],
              Hs = [],
              vs = this.Fw > 1 && (13 === xs || 17 === xs || 18 === xs);
            us.label = ds?.label ?? "MultiRenderTargetWrapper", us._framebuffer = Rs, us._generateDepthBuffer = Xs || Gs, us._generateStencilBuffer = Xs ? vs : Ys, us._depthStencilBuffer = this._setupFramebufferDepthAttachments(us._generateStencilBuffer, us._generateDepthBuffer, Ss, bs, 1, xs), us._attachments = Hs;
            for (let Us = 0; Us < rs; Us++) {
              let ss = Ns[Us] || 3,
                ds = qs[Us] || 0,
                xs = Ks[Us] || !1;
              const fs = ws[Us] || 5,
                Gs = Ls[Us] || 3553,
                Ys = is[Us] ?? 1;
              (1 !== ds || this._caps.textureFloatLinearFiltering) && (2 !== ds || this._caps.textureHalfFloatLinearFiltering) || (ss = 1);
              const Xs = this._getSamplingParameters(ss, Bs);
              1 !== ds || this._caps.textureFloat || (ds = 0, cs.d.Warn("Float textures are not supported. Render target forced to TEXTURETYPE_UNSIGNED_BYTE type")), xs = xs && this._caps.supportSRGBBuffers && (this.Fw > 1 || this.isWebGPU);
              const rs = this.Fw > 1,
                Es = gs[rs ? "COLOR_ATTACHMENT" + Us : "COLOR_ATTACHMENT" + Us + "_WEBGL"];
              if (Hs.push(Es), -1 === Gs || ps) continue;
              const Vs = new Wj.b(this, 6);
              Ws[Us] = Vs, gs.activeTexture(gs["TEXTURE" + Us]), gs.bindTexture(Gs, Vs._hardwareTexture.underlyingResource), gs.texParameteri(Gs, gs.TEXTURE_MAG_FILTER, Xs.mag), gs.texParameteri(Gs, gs.TEXTURE_MIN_FILTER, Xs.min), gs.texParameteri(Gs, gs.TEXTURE_WRAP_S, gs.CLAMP_TO_EDGE), gs.texParameteri(Gs, gs.TEXTURE_WRAP_T, gs.CLAMP_TO_EDGE);
              const Fs = this._getRGBABufferInternalSizedFormat(ds, fs, xs),
                es = this._getInternalFormat(fs),
                Rs = this._getWebGLTextureType(ds);
              if (!rs || 35866 !== Gs && 32879 !== Gs)
                if (34067 === Gs) {
                  for (let ss = 0; ss < 6; ss++) gs.texImage2D(gs.TEXTURE_CUBE_MAP_POSITIVE_X + ss, 0, Fs, Ss, bs, 0, es, Rs, null);
                  Vs.isCube = !0
                } else gs.texImage2D(gs.TEXTURE_2D, 0, Fs, Ss, bs, 0, es, Rs, null);
              else 35866 === Gs ? Vs.is2DArray = !0 : Vs.is3D = !0, Vs.baseDepth = Vs.depth = Ys, gs.texImage3D(Gs, 0, Fs, Ss, bs, Ys, 0, es, Rs, null);
              Bs && gs.generateMipmap(Gs), this._bindTextureDirectly(Gs, null), Vs.baseWidth = Ss, Vs.baseHeight = bs, Vs.width = Ss, Vs.height = bs, Vs.isReady = !0, Vs.samples = 1, Vs.generateMipMaps = Bs, Vs.samplingMode = ss, Vs.type = ds, Vs._useSRGBBuffer = xs, Vs.format = fs, Vs.label = Os[Us] ?? us.label + "-Texture" + Us, this._internalTexturesCache.push(Vs)
            }
            if (Xs && this._caps.depthTextureExtension && !ps) {
              const ss = new Wj.b(this, 14);
              let ds = 5,
                fs = gs.DEPTH_COMPONENT16,
                Gs = gs.DEPTH_COMPONENT,
                Ys = gs.UNSIGNED_SHORT,
                Xs = gs.DEPTH_ATTACHMENT;
              this.Fw < 2 ? fs = gs.DEPTH_COMPONENT : 14 === xs ? (ds = 1, Ys = gs.FLOAT, fs = gs.DEPTH_COMPONENT32F) : 18 === xs ? (ds = 0, Ys = gs.FLOAT_32_UNSIGNED_INT_24_8_REV, fs = gs.DEPTH32F_STENCIL8, Gs = gs.DEPTH_STENCIL, Xs = gs.DEPTH_STENCIL_ATTACHMENT) : 16 === xs ? (ds = 0, Ys = gs.UNSIGNED_INT, fs = gs.DEPTH_COMPONENT24, Xs = gs.DEPTH_ATTACHMENT) : 13 !== xs && 17 !== xs || (ds = 12, Ys = gs.UNSIGNED_INT_24_8, fs = gs.DEPTH24_STENCIL8, Gs = gs.DEPTH_STENCIL, Xs = gs.DEPTH_STENCIL_ATTACHMENT), this._bindTextureDirectly(gs.TEXTURE_2D, ss, !0), gs.texParameteri(gs.TEXTURE_2D, gs.TEXTURE_MAG_FILTER, gs.NEAREST), gs.texParameteri(gs.TEXTURE_2D, gs.TEXTURE_MIN_FILTER, gs.NEAREST), gs.texParameteri(gs.TEXTURE_2D, gs.TEXTURE_WRAP_S, gs.CLAMP_TO_EDGE), gs.texParameteri(gs.TEXTURE_2D, gs.TEXTURE_WRAP_T, gs.CLAMP_TO_EDGE), gs.texImage2D(gs.TEXTURE_2D, 0, fs, Ss, bs, 0, Gs, Ys, null), gs.framebufferTexture2D(gs.FRAMEBUFFER, Xs, gs.TEXTURE_2D, ss._hardwareTexture.underlyingResource, 0), this._bindTextureDirectly(gs.TEXTURE_2D, null), us._depthStencilTexture = ss, us._depthStencilTextureWithStencil = vs, ss.baseWidth = Ss, ss.baseHeight = bs, ss.width = Ss, ss.height = bs, ss.isReady = !0, ss.samples = 1, ss.generateMipMaps = Bs, ss.samplingMode = 1, ss.format = xs, ss.type = ds, ss.label = us.label + "-DepthStencil", Ws[rs] = ss, this._internalTexturesCache.push(ss)
            }
            if (us.setTextures(Ws), fs && gs.drawBuffers(Hs), this._bindUnboundFramebuffer(es), us.setLayerAndFaceIndices(Fs, Vs), this.resetTextureCache(), ps) {
              if (Es > 1) {
                const ss = gs.createFramebuffer();
                if (!ss) throw new Error("Unable to create multi sampled framebuffer");
                us._samples = Es, us._MSAAFramebuffer = ss, rs > 0 && fs && (this._bindUnboundFramebuffer(ss), gs.drawBuffers(Hs), this._bindUnboundFramebuffer(es))
              }
            } else this.updateMultipleRenderTargetTextureSampleCount(us, Es, fs);
            return us
          }, cj.ThinEngine.prototype.updateMultipleRenderTargetTextureSampleCount = function(ss, ds) {
            let xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (this.Fw < 2 || !ss) return 1;
            if (ss.samples === ds) return ds;
            const fs = this._gl;
            ds = Math.min(ds, this.getCaps().maxMSAASamples), ss._depthStencilBuffer && (fs.deleteRenderbuffer(ss._depthStencilBuffer), ss._depthStencilBuffer = null), ss._MSAAFramebuffer && (fs.deleteFramebuffer(ss._MSAAFramebuffer), ss._MSAAFramebuffer = null);
            const Bs = ss._attachments.length;
            for (let Ys = 0; Ys < Bs; Ys++) {
              const ds = ss.textures[Ys]._hardwareTexture;
              ds?.releaseMSAARenderBuffers()
            }
            if (ds > 1 && "function" === typeof fs.renderbufferStorageMultisample) {
              const Gs = fs.createFramebuffer();
              if (!Gs) throw new Error("Unable to create multi sampled framebuffer");
              ss._MSAAFramebuffer = Gs, this._bindUnboundFramebuffer(Gs);
              const Ys = [];
              for (let xs = 0; xs < Bs; xs++) {
                const Bs = ss.textures[xs],
                  Gs = Bs._hardwareTexture,
                  Xs = fs[this.Fw > 1 ? "COLOR_ATTACHMENT" + xs : "COLOR_ATTACHMENT" + xs + "_WEBGL"],
                  rs = this._createRenderBuffer(Bs.width, Bs.height, ds, -1, this._getRGBABufferInternalSizedFormat(Bs.type, Bs.format, Bs._useSRGBBuffer), Xs);
                if (!rs) throw new Error("Unable to create multi sampled framebuffer");
                Gs.addMSAARenderBuffer(rs), Bs.samples = ds, Ys.push(Xs)
              }
              xs && fs.drawBuffers(Ys)
            } else this._bindUnboundFramebuffer(ss._framebuffer);
            const Gs = ss._depthStencilTexture ? ss._depthStencilTexture.format : void 0;
            return ss._depthStencilBuffer = this._setupFramebufferDepthAttachments(ss._generateStencilBuffer, ss._generateDepthBuffer, ss.width, ss.height, ds, Gs), this._bindUnboundFramebuffer(null), ss._samples = ds, ds
          }, cj.ThinEngine.prototype.generateMipMapsMultiFramebuffer = function(ss) {
            const ds = ss,
              xs = this._gl;
            if (ds.isMulti)
              for (let fs = 0; fs < ds._attachments.length; fs++) {
                const ss = ds.textures[fs];
                !ss?.generateMipMaps || ss?.isCube || ss?.is3D || (this._bindTextureDirectly(xs.TEXTURE_2D, ss, !0), xs.generateMipmap(xs.TEXTURE_2D), this._bindTextureDirectly(xs.TEXTURE_2D, null))
              }
          }, cj.ThinEngine.prototype.resolveMultiFramebuffer = function(ss) {
            const ds = ss,
              xs = this._gl;
            if (!ds._MSAAFramebuffer || !ds.isMulti) return;
            let fs = ds.resolveMSAAColors ? xs.COLOR_BUFFER_BIT : 0;
            fs |= ds._generateDepthBuffer && ds.resolveMSAADepth ? xs.DEPTH_BUFFER_BIT : 0, fs |= ds._generateStencilBuffer && ds.resolveMSAAStencil ? xs.STENCIL_BUFFER_BIT : 0;
            const Bs = ds._attachments,
              Gs = Bs.length;
            xs.bindFramebuffer(xs.READ_FRAMEBUFFER, ds._MSAAFramebuffer), xs.bindFramebuffer(xs.DRAW_FRAMEBUFFER, ds._framebuffer);
            for (let Ys = 0; Ys < Gs; Ys++) {
              const ss = ds.textures[Ys];
              for (let ds = 0; ds < Gs; ds++) Bs[ds] = xs.NONE;
              Bs[Ys] = xs[this.Fw > 1 ? "COLOR_ATTACHMENT" + Ys : "COLOR_ATTACHMENT" + Ys + "_WEBGL"], xs.readBuffer(Bs[Ys]), xs.drawBuffers(Bs), xs.blitFramebuffer(0, 0, ss.width, ss.height, 0, 0, ss.width, ss.height, fs, xs.NEAREST)
            }
            for (let Ys = 0; Ys < Gs; Ys++) Bs[Ys] = xs[this.Fw > 1 ? "COLOR_ATTACHMENT" + Ys : "COLOR_ATTACHMENT" + Ys + "_WEBGL"];
            xs.drawBuffers(Bs), xs.bindFramebuffer(this._gl.FRAMEBUFFER, ds._MSAAFramebuffer)
          }), !this.isSupported) return void this.dispose();
        this._textureNames = Gs;
        const Ns = [],
          Ks = [],
          ws = [],
          Ls = [],
          Vs = [],
          Fs = [],
          is = [],
          Os = [];
        this._initTypes(xs, Ns, Ks, ws, Ls, Vs, Fs, is, Os, Bs);
        const ps = !Bs || void 0 === Bs.generateDepthBuffer || Bs.generateDepthBuffer,
          us = !(!Bs || void 0 === Bs.generateStencilBuffer) && Bs.generateStencilBuffer,
          gs = Bs && Bs.samples ? Bs.samples : 1;
        this._multiRenderTargetOptions = {
          samplingModes: Ks,
          generateMipMaps: Ys,
          generateDepthBuffer: ps,
          generateStencilBuffer: us,
          generateDepthTexture: Xs,
          depthTextureFormat: rs,
          types: Ns,
          OEs: xs,
          useSRGBBuffers: ws,
          samples: gs,
          formats: Ls,
          targetTypes: Vs,
          faceIndex: Fs,
          layerIndex: is,
          layerCounts: Os,
          labels: Gs,
          label: ss
        }, this._count = xs, this._drawOnlyOnFirstAttachmentByDefault = qs, xs > 0 && (this._createInternalTextures(), this._createTextures(Gs))
      }
      _initTypes(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es) {
        for (let qs = 0; qs < ss; qs++) Es && Es.types && void 0 !== Es.types[qs] ? ds.push(Es.types[qs]) : ds.push(Es && Es.defaultType ? Es.defaultType : 0), Es && Es.samplingModes && void 0 !== Es.samplingModes[qs] ? xs.push(Es.samplingModes[qs]) : xs.push(vs.i.BILINEAR_SAMPLINGMODE), Es && Es.useSRGBBuffers && void 0 !== Es.useSRGBBuffers[qs] ? fs.push(Es.useSRGBBuffers[qs]) : fs.push(!1), Es && Es.formats && void 0 !== Es.formats[qs] ? Bs.push(Es.formats[qs]) : Bs.push(5), Es && Es.targetTypes && void 0 !== Es.targetTypes[qs] ? Gs.push(Es.targetTypes[qs]) : Gs.push(3553), Es && Es.faceIndex && void 0 !== Es.faceIndex[qs] ? Ys.push(Es.faceIndex[qs]) : Ys.push(0), Es && Es.layerIndex && void 0 !== Es.layerIndex[qs] ? Xs.push(Es.layerIndex[qs]) : Xs.push(0), Es && Es.layerCounts && void 0 !== Es.layerCounts[qs] ? rs.push(Es.layerCounts[qs]) : rs.push(1)
      }
      _createInternaTextureIndexMapping() {
        const ss = {},
          ds = [];
        if (!this._renderTarget) return ds;
        const xs = this._renderTarget.textures;
        for (let fs = 0; fs < xs.length; fs++) {
          const Bs = xs[fs];
          if (!Bs) continue;
          const Gs = ss[Bs.uniqueId];
          void 0 !== Gs ? ds[fs] = Gs : ss[Bs.uniqueId] = fs
        }
        return ds
      }
      _rebuild() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xs = arguments.length > 2 ? arguments[2] : void 0;
        if (this._count < 1 || ss) return;
        const fs = this._createInternaTextureIndexMapping();
        this.releaseInternalTextures(), this._createInternalTextures(), ds && (this._releaseTextures(), this._createTextures(xs));
        const Bs = this._renderTarget.textures;
        for (let Gs = 0; Gs < Bs.length; Gs++) {
          const ss = this._textures[Gs];
          void 0 !== fs[Gs] && this._renderTarget.setTexture(Bs[fs[Gs]], Gs), ss._texture = Bs[Gs], ss._texture && (ss._noMipmap = !ss._texture.useMipMaps, ss._useSRGBBuffer = ss._texture._useSRGBBuffer)
        }
        1 !== this.samples && this._renderTarget.setSamples(this.samples, !this._drawOnlyOnFirstAttachmentByDefault, !0)
      }
      _createInternalTextures() {
        this._renderTarget = this._getEngine().createMultipleRenderTarget(this._size, this._multiRenderTargetOptions, !this._drawOnlyOnFirstAttachmentByDefault), this._texture = this._renderTarget.texture
      }
      _releaseTextures() {
        if (this._textures)
          for (let ss = 0; ss < this._textures.length; ss++) this._textures[ss]._texture = null, this._textures[ss].dispose()
      }
      _createTextures(ss) {
        const ds = this._renderTarget.textures;
        this._textures = [];
        for (let xs = 0; xs < ds.length; xs++) {
          const fs = new vs.i(null, this.x_());
          ss?.[xs] && (fs.name = ss[xs]), fs._texture = ds[xs], fs._texture && (fs._noMipmap = !fs._texture.useMipMaps, fs._useSRGBBuffer = fs._texture._useSRGBBuffer), this._textures.push(fs)
        }
      }
      setInternalTexture(ss, ds) {
        let xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this.renderTarget && (0 === ds && (this._texture = ss), this.renderTarget.setTexture(ss, ds, xs), this.textures[ds] || (this.textures[ds] = new vs.i(null, this.x_()), this.textures[ds].name = this._textureNames?.[ds] ?? this.textures[ds].name), this.textures[ds]._texture = ss, this.textures[ds]._noMipmap = !ss.useMipMaps, this.textures[ds]._useSRGBBuffer = ss._useSRGBBuffer, this._count = this.renderTarget.textures ? this.renderTarget.textures.length : 0, this._multiRenderTargetOptions.types && (this._multiRenderTargetOptions.types[ds] = ss.type), this._multiRenderTargetOptions.samplingModes && (this._multiRenderTargetOptions.samplingModes[ds] = ss.samplingMode), this._multiRenderTargetOptions.useSRGBBuffers && (this._multiRenderTargetOptions.useSRGBBuffers[ds] = ss._useSRGBBuffer), this._multiRenderTargetOptions.targetTypes && -1 !== this._multiRenderTargetOptions.targetTypes[ds])) {
          let xs;
          xs = ss.is2DArray ? 35866 : ss.isCube ? 34067 : ss.is3D ? 32879 : 3553, this._multiRenderTargetOptions.targetTypes[ds] = xs
        }
      }
      setLayerAndFaceIndex(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        this.textures[ss] && this.renderTarget && (this._multiRenderTargetOptions.layerIndex && (this._multiRenderTargetOptions.layerIndex[ss] = ds), this._multiRenderTargetOptions.faceIndex && (this._multiRenderTargetOptions.faceIndex[ss] = xs), this.renderTarget.setLayerAndFaceIndex(ss, ds, xs))
      }
      setLayerAndFaceIndices(ss, ds) {
        this.renderTarget && (this._multiRenderTargetOptions.layerIndex = ss, this._multiRenderTargetOptions.faceIndex = ds, this.renderTarget.setLayerAndFaceIndices(ss, ds))
      }
      get samples() {
        return this._samples
      }
      set samples(ss) {
        this._renderTarget ? this._samples = this._renderTarget.setSamples(ss) : this._samples = ss
      }
      resize(ss) {
        this._processSizeParameter(ss), this._rebuild(!1, void 0, this._textureNames)
      }
      updateCount(ss, ds, xs) {
        this._multiRenderTargetOptions.OEs = ss, this._count = ss;
        const fs = [],
          Bs = [],
          Gs = [],
          Ys = [],
          Xs = [],
          rs = [],
          Es = [],
          qs = [];
        this._textureNames = xs, this._initTypes(ss, fs, Bs, Gs, Ys, Xs, rs, Es, qs, ds), this._multiRenderTargetOptions.types = fs, this._multiRenderTargetOptions.samplingModes = Bs, this._multiRenderTargetOptions.useSRGBBuffers = Gs, this._multiRenderTargetOptions.formats = Ys, this._multiRenderTargetOptions.targetTypes = Xs, this._multiRenderTargetOptions.faceIndex = rs, this._multiRenderTargetOptions.layerIndex = Es, this._multiRenderTargetOptions.layerCounts = qs, this._multiRenderTargetOptions.labels = xs, this._rebuild(!1, !0, xs)
      }
      _unbindFrameBuffer(ss, ds) {
        this._renderTarget && ss.unBindMultiColorAttachmentFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(ds)
        }))
      }
      dispose() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._releaseTextures(), ss ? this._texture = null : this.releaseInternalTextures(), super.dispose()
      }
      releaseInternalTextures() {
        const ss = this._renderTarget?.textures;
        if (ss) {
          for (let ds = ss.length - 1; ds >= 0; ds--) this._textures[ds]._texture = null;
          this._renderTarget?.dispose(), this._renderTarget = null
        }
      }
    }
    var Zj = xs(43892);
    class Cj {
      constructor(ss) {
        this.name = Zj.e.NAME_GEOMETRYBUFFERRENDERER, this.Dw = ss
      }
      register() {
        this.Dw._gatherRenderTargetsStage.registerStep(Zj.e.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER, this, this._gatherRenderTargets)
      }
      rebuild() {}
      dispose() {}
      _gatherRenderTargets(ss) {
        this.Dw._geometryBufferRenderer && ss.push(this.Dw._geometryBufferRenderer.getGBuffer())
      }
    }
    let Aj = !1;
    var zj;
    ! function(ss) {
      ss[ss.Small = 0] = "Small", ss[ss.Medium = 1] = "Medium", ss[ss.Large = 2] = "Large", ss[ss.ExtraLarge = 3] = "ExtraLarge"
    }(zj || (zj = {}));
    const aj = ["diffuseSampler", "bumpSampler", "reflectivitySampler", "albedoSampler", "morphTargets", "boneSampler", "transmissionWeightSampler", "subsurfaceWeightSampler", "iblShadowSampler"],
      lj = ["world", "mBones", "viewProjection", "diffuseMatrix", "alphaCutOff", "view", "previousWorld", "previousViewProjection", "mPreviousBones", "bumpMatrix", "reflectivityMatrix", "albedoMatrix", "reflectivityColor", "albedoColor", "reflectionMatrix", "vTransmissionWeight", "vSubsurfaceWeight", "vEyePosition", "vTransmissionScatterAnisotropy", "vSubsurfaceScatterAnisotropy", "shadowTextureSize", "metallic", "glossiness", "vTangentSpaceParams", "vBumpInfos", "morphTargetInfluences", "morphTargetCount", "morphTargetTextureInfo", "morphTargetTextureIndices", "boneTextureInfo", "objectId", "meshBlendTag"];
    class oj {
      get renderTransparentMeshes() {
        return this._renderTransparentMeshes
      }
      set renderTransparentMeshes(ss) {
        if (ss && this._enableMeshBlendTag && !this._scene.IK().getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
        this._renderTransparentMeshes = ss
      }
      get normalsAreUnsigned() {
        return this._normalsAreUnsigned
      }
      _linkPrePassRenderer(ss) {
        if (this._enableObjectId || this._enableMeshBlendTag) throw new Error("GeometryBufferRenderer: object ID and mesh-blending tag textures are not supported when linked to the PrePassRenderer");
        this._linkedWithPrePass = !0, this._prePassRenderer = ss, this._multiRenderTarget && (this._multiRenderTarget.onClearObservable.clear(), this._multiRenderTarget.onClearObservable.add((() => {})))
      }
      _unlinkPrePassRenderer() {
        this._linkedWithPrePass = !1, this._createRenderTargets()
      }
      _resetLayout() {
        this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableReflectivity = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._attachmentsFromPrePass = []
      }
      _forceTextureType(ss, ds) {
        ss === oj.POSITION_TEXTURE_TYPE ? (this._positionIndex = ds, this._enablePosition = !0) : ss === oj.VELOCITY_TEXTURE_TYPE ? (this._velocityIndex = ds, this._enableVelocity = !0) : ss === oj.VELOCITY_LINEAR_TEXTURE_TYPE ? (this._velocityLinearIndex = ds, this._enableVelocityLinear = !0) : ss === oj.REFLECTIVITY_TEXTURE_TYPE ? (this._reflectivityIndex = ds, this._enableReflectivity = !0) : ss === oj.DEPTH_TEXTURE_TYPE ? (this._depthIndex = ds, this._enableDepth = !0) : ss === oj.NORMAL_TEXTURE_TYPE ? (this._normalIndex = ds, this._enableNormal = !0) : ss === oj.SCREENSPACE_DEPTH_TEXTURE_TYPE ? (this._screenspaceDepthIndex = ds, this._enableScreenspaceDepth = !0) : ss === oj.IRRADIANCE_TEXTURE_TYPE ? (this._irradianceIndex = ds, this._enableIrradiance = !0) : ss === oj.OBJECT_ID_TEXTURE_TYPE ? (this._objectIdIndex = ds, this._enableObjectId = !0) : ss === oj.MESH_BLEND_TAG_TEXTURE_TYPE && (this._meshBlendTagIndex = ds, this._enableMeshBlendTag = !0)
      }
      _setAttachments(ss) {
        this._attachmentsFromPrePass = ss
      }
      _linkInternalTexture(ss) {
        this._multiRenderTarget.setInternalTexture(ss, 0, !1)
      }
      get renderList() {
        return this._multiRenderTarget.renderList
      }
      set renderList(ss) {
        this._multiRenderTarget.renderList = ss
      }
      get isSupported() {
        return this._multiRenderTarget.isSupported
      }
      getTextureIndex(ss) {
        switch (ss) {
          case oj.POSITION_TEXTURE_TYPE:
            return this._positionIndex;
          case oj.VELOCITY_TEXTURE_TYPE:
            return this._velocityIndex;
          case oj.VELOCITY_LINEAR_TEXTURE_TYPE:
            return this._velocityLinearIndex;
          case oj.REFLECTIVITY_TEXTURE_TYPE:
            return this._reflectivityIndex;
          case oj.DEPTH_TEXTURE_TYPE:
            return this._depthIndex;
          case oj.NORMAL_TEXTURE_TYPE:
            return this._normalIndex;
          case oj.SCREENSPACE_DEPTH_TEXTURE_TYPE:
            return this._screenspaceDepthIndex;
          case oj.IRRADIANCE_TEXTURE_TYPE:
            return this._irradianceIndex;
          case oj.OBJECT_ID_TEXTURE_TYPE:
            return this._objectIdIndex;
          case oj.MESH_BLEND_TAG_TEXTURE_TYPE:
            return this._meshBlendTagIndex;
          default:
            return -1
        }
      }
      get enableDepth() {
        return this._enableDepth
      }
      set enableDepth(ss) {
        this._enableDepth = ss, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableNormal() {
        return this._enableNormal
      }
      set enableNormal(ss) {
        this._enableNormal = ss, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enablePosition() {
        return this._enablePosition
      }
      set enablePosition(ss) {
        this._enablePosition = ss, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableVelocity() {
        return this._enableVelocity
      }
      set enableVelocity(ss) {
        this._enableVelocity = ss, ss || (this._previousTransformationMatrices = {}), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets()), this._scene.needsPreviousWorldMatrices = ss
      }
      get enableVelocityLinear() {
        return this._enableVelocityLinear
      }
      set enableVelocityLinear(ss) {
        this._enableVelocityLinear = ss, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableReflectivity() {
        return this._enableReflectivity
      }
      set enableReflectivity(ss) {
        this._enableReflectivity = ss, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableScreenspaceDepth() {
        return this._enableScreenspaceDepth
      }
      set enableScreenspaceDepth(ss) {
        this._enableScreenspaceDepth = ss, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableIrradiance() {
        return this._enableIrradiance
      }
      set enableIrradiance(ss) {
        this._enableIrradiance = ss, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableObjectId() {
        return this._enableObjectId
      }
      set enableObjectId(ss) {
        if (ss && this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: object ID textures are not supported when linked to the PrePassRenderer");
        if (ss && 1 !== this.samples) throw new Error("GeometryBufferRenderer: object ID textures currently require samples to be 1");
        if (ss && !this._enableObjectId && !this._linkedWithPrePass) {
          const ss = this._scene.IK(),
            ds = Math.min(ss.getCaps().maxDrawBuffers ?? 1, 8),
            xs = this._assignRenderTargetIndices()[0] + 1;
          if (ss.getCaps().drawBuffersExtension && xs > ds) throw new Error(`GeometryBufferRenderer: ${xs} color attachments were requested, but this engine supports at most ${ds}`)
        }
        this._enableObjectId = ss, ss || (this._objectIdIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableMeshBlendingTag() {
        return this._enableMeshBlendTag
      }
      set enableMeshBlendingTag(ss) {
        if (this._enableMeshBlendTag !== ss) {
          if (ss) {
            const ss = this._scene.IK();
            if (! function(ss) {
                return "NATIVE" !== ss.shaderPlatformName && (ss.isWebGPU || 2 === ss.Fw)
              }(ss)) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require WebGL2 or WebGPU");
            if (this.renderTransparentMeshes && !ss.isWebGPU && !ss.getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
            if (this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: mesh-blending tag textures are not supported when linked to the PrePassRenderer");
            if (1 !== this.samples) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
            if (!this._enableMeshBlendTag) {
              const ds = Math.min(ss.getCaps().maxDrawBuffers ?? 1, 8),
                xs = this._assignRenderTargetIndices()[0] + 1;
              if (ss.getCaps().drawBuffersExtension && xs > ds) throw new Error(`GeometryBufferRenderer: ${xs} color attachments were requested, but this engine supports at most ${ds}`)
            }
          }
          this._enableMeshBlendTag = ss, ss || (this._meshBlendTagIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
        }
      }
      get Dw() {
        return this._scene
      }
      get ratio() {
        return "object" === typeof this._ratioOrDimensions ? 1 : this._ratioOrDimensions
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 15,
          fs = arguments.length > 3 ? arguments[3] : void 0;
        var Bs;
        this._previousTransformationMatrices = {}, this._previousBonesTransformationMatrices = {}, this.excludedSkinnedMeshesFromVelocity = [], this._renderTransparentMeshes = !0, this.generateNormalsInWorldSpace = !1, this._normalsAreUnsigned = !1, this._resizeObserver = null, this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableReflectivity = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._clearColor = new Ps.d(0, 0, 0, 0), this._clearDepthColor = new Ps.d(0, 0, 0, 1), this._positionIndex = -1, this._velocityIndex = -1, this._velocityLinearIndex = -1, this._reflectivityIndex = -1, this._depthIndex = -1, this._normalIndex = -1, this._screenspaceDepthIndex = -1, this._irradianceIndex = -1, this._objectIdIndex = -1, this._meshBlendTagIndex = -1, this._linkedWithPrePass = !1, this.generateIrradianceWithScatterMask = !1, this.useSpecificClearForDepthTexture = !1, this._shaderLanguage = 0, this._shadersLoaded = !1, this._scene = ss, this._ratioOrDimensions = ds, this._useUbo = ss.IK().supportsUniformBuffers, this._depthFormat = xs, this._textureTypesAndFormats = fs || {}, this._initShaderSourceAsync(), Bs = oj, Aj || (Aj = !0, Object.defineProperty(zs.h.prototype, "geometryBufferRenderer", {
          get: function() {
            return this._geometryBufferRenderer
          },
          set: function(ss) {
            ss && ss.isSupported && (this._geometryBufferRenderer = ss)
          },
          enumerable: !0,
          configurable: !0
        }), zs.h.prototype.enableGeometryBufferRenderer = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 15,
            xs = arguments.length > 2 ? arguments[2] : void 0;
          return this._geometryBufferRenderer || (this._geometryBufferRenderer = new Bs(this, ss, ds, xs), this._geometryBufferRenderer.isSupported || (this._geometryBufferRenderer = null)), this._geometryBufferRenderer
        }, zs.h.prototype.disableGeometryBufferRenderer = function() {
          this._geometryBufferRenderer && (this._geometryBufferRenderer.dispose(), this._geometryBufferRenderer = null)
        }, Bs._SceneComponentInitialization = ss => {
          let ds = ss._getComponent(Zj.e.NAME_GEOMETRYBUFFERRENDERER);
          ds || (ds = new Cj(ss), ss.GGs(ds))
        }), oj._SceneComponentInitialization(this._scene), this._createRenderTargets()
      }
      async _initShaderSourceAsync() {
        this._scene.IK().isWebGPU && !oj.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([xs.e(690).then((() => xs(67704))), Promise.all([xs.e(689), xs.e(701)]).then((() => xs(67712)))])) : await Promise.all([xs.e(673).then((() => xs(67719))), xs.e(672).then((() => xs(67721)))]), this._shadersLoaded = !0
      }
      isReady(ss, ds) {
        if (!this._shadersLoaded) return !1;
        const xs = ss.MK();
        if (xs && xs.disableDepthWrite) return !1;
        if (function(ss) {
            return ss._isGaussianSplatting || "GaussianSplattingMesh" === (ds = ss.getClassName()) || "GaussianSplattingStream" === ds;
            var ds
          }(ss.getMesh())) return !1;
        const fs = [],
          Bs = [ls.l.PositionKind],
          Gs = ss.getMesh();
        Gs.isVerticesDataPresent(ls.l.NormalKind) && (fs.push("#define HAS_NORMAL_ATTRIBUTE"), Bs.push(ls.l.NormalKind));
        let Ys = !1,
          Xs = !1;
        if (xs) {
          let ss = !1;
          if (xs.needAlphaTestingForMesh(Gs) && xs.getAlphaTestTexture() && (fs.push("#define ALPHATEST"), fs.push(`#define ALPHATEST_UV${xs.getAlphaTestTexture().coordinatesIndex+1}`), ss = !0), (xs.bumpTexture || xs.normalTexture || xs.geometryNormalTexture) && hs.b.BumpTextureEnabled) {
            const ds = xs.bumpTexture || xs.normalTexture || xs.geometryNormalTexture;
            fs.push("#define BUMP"), fs.push(`#define BUMP_UV${ds.coordinatesIndex+1}`), ss = !0
          }
          if (this._enableReflectivity) {
            let ds = !1;
            if ("PBRMetallicRoughnessMaterial" === xs.getClassName()) xs.metallicRoughnessTexture && (fs.push("#define ORMTEXTURE"), fs.push(`#define REFLECTIVITY_UV${xs.metallicRoughnessTexture.coordinatesIndex+1}`), fs.push("#define METALLICWORKFLOW"), ss = !0, ds = !0), null != xs.metallic && (fs.push("#define METALLIC"), fs.push("#define METALLICWORKFLOW"), ds = !0), null != xs.roughness && (fs.push("#define ROUGHNESS"), fs.push("#define METALLICWORKFLOW"), ds = !0), ds && (xs.baseTexture && (fs.push("#define ALBEDOTEXTURE"), fs.push(`#define ALBEDO_UV${xs.baseTexture.coordinatesIndex+1}`), xs.baseTexture.gammaSpace && fs.push("#define GAMMAALBEDO"), ss = !0), xs.baseColor && fs.push("#define ALBEDOCOLOR"));
            else if ("PBRSpecularGlossinessMaterial" === xs.getClassName()) xs.specularGlossinessTexture ? (fs.push("#define SPECULARGLOSSINESSTEXTURE"), fs.push(`#define REFLECTIVITY_UV${xs.specularGlossinessTexture.coordinatesIndex+1}`), ss = !0, xs.specularGlossinessTexture.gammaSpace && fs.push("#define GAMMAREFLECTIVITYTEXTURE")) : xs.specularColor && fs.push("#define REFLECTIVITYCOLOR"), null != xs.glossiness && fs.push("#define GLOSSINESS");
            else if ("PBRMaterial" === xs.getClassName()) xs.metallicTexture && (fs.push("#define ORMTEXTURE"), fs.push(`#define REFLECTIVITY_UV${xs.metallicTexture.coordinatesIndex+1}`), fs.push("#define METALLICWORKFLOW"), ss = !0, ds = !0), null != xs.metallic && (fs.push("#define METALLIC"), fs.push("#define METALLICWORKFLOW"), ds = !0), null != xs.roughness && (fs.push("#define ROUGHNESS"), fs.push("#define METALLICWORKFLOW"), ds = !0), ds ? (xs.albedoTexture && (fs.push("#define ALBEDOTEXTURE"), fs.push(`#define ALBEDO_UV${xs.albedoTexture.coordinatesIndex+1}`), xs.albedoTexture.gammaSpace && fs.push("#define GAMMAALBEDO"), ss = !0), xs.albedoColor && fs.push("#define ALBEDOCOLOR")) : (xs.reflectivityTexture ? (fs.push("#define SPECULARGLOSSINESSTEXTURE"), fs.push(`#define REFLECTIVITY_UV${xs.reflectivityTexture.coordinatesIndex+1}`), xs.reflectivityTexture.gammaSpace && fs.push("#define GAMMAREFLECTIVITYTEXTURE"), ss = !0) : xs.reflectivityColor && fs.push("#define REFLECTIVITYCOLOR"), null != xs.microSurface && fs.push("#define GLOSSINESS"));
            else if ("StandardMaterial" === xs.getClassName()) xs.specularTexture && (fs.push("#define REFLECTIVITYTEXTURE"), fs.push(`#define REFLECTIVITY_UV${xs.specularTexture.coordinatesIndex+1}`), xs.specularTexture.gammaSpace && fs.push("#define GAMMAREFLECTIVITYTEXTURE"), ss = !0), xs.specularColor && fs.push("#define REFLECTIVITYCOLOR");
            else if ("OpenPBRMaterial" === xs.getClassName()) {
              const ds = xs;
              fs.push("#define METALLIC"), fs.push("#define ROUGHNESS"), ds._useRoughnessFromMetallicTextureGreen && ds.baseMetalnessTexture ? (fs.push("#define ORMTEXTURE"), fs.push(`#define REFLECTIVITY_UV${ds.baseMetalnessTexture.coordinatesIndex+1}`), ss = !0) : ds.baseMetalnessTexture ? (fs.push("#define METALLIC_TEXTURE"), fs.push(`#define METALLIC_UV${ds.baseMetalnessTexture.coordinatesIndex+1}`), ss = !0) : ds.specularRoughnessTexture && (fs.push("#define ROUGHNESS_TEXTURE"), fs.push(`#define ROUGHNESS_UV${ds.specularRoughnessTexture.coordinatesIndex+1}`), ss = !0), ds.baseColorTexture && (fs.push("#define ALBEDOTEXTURE"), fs.push(`#define ALBEDO_UV${ds.baseColorTexture.coordinatesIndex+1}`), ds.baseColorTexture.gammaSpace && fs.push("#define GAMMAALBEDO"), ss = !0), ds.baseColor && fs.push("#define ALBEDOCOLOR")
            }
          }
          if (this._enableIrradiance && this.generateIrradianceWithScatterMask && (fs.push("#define IRRADIANCE_SCATTER_MASK"), "OpenPBRMaterial" === xs.getClassName())) {
            const ds = xs;
            ds.subsurfaceWeight > 0 && ds.subsurfaceWeightTexture && (fs.push("#define SUBSURFACE_WEIGHT"), fs.push(`#define SUBSURFACEWEIGHT_UV${ds.subsurfaceWeightTexture.coordinatesIndex+1}`), ss = !0), ds.transmissionWeight > 0 && ds.transmissionWeightTexture && (fs.push("#define TRANSMISSION_WEIGHT"), fs.push(`#define TRANSMISSIONWEIGHT_UV${ds.transmissionWeightTexture.coordinatesIndex+1}`), ss = !0)
          }
          ss && (fs.push("#define NEED_UV"), Gs.isVerticesDataPresent(ls.l.UVKind) && (Bs.push(ls.l.UVKind), fs.push("#define UV1"), Ys = !0), Gs.isVerticesDataPresent(ls.l.UV2Kind) && (Bs.push(ls.l.UV2Kind), fs.push("#define UV2"), Xs = !0))
        }
        if (this._enableDepth && (fs.push("#define DEPTH"), fs.push("#define DEPTH_INDEX " + this._depthIndex)), this._enableNormal && (fs.push("#define NORMAL"), fs.push("#define NORMAL_INDEX " + this._normalIndex)), this._enablePosition && (fs.push("#define POSITION"), fs.push("#define POSITION_INDEX " + this._positionIndex)), this._enableVelocity && (fs.push("#define VELOCITY"), fs.push("#define VELOCITY_INDEX " + this._velocityIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(Gs) && fs.push("#define BONES_VELOCITY_ENABLED")), this._enableVelocityLinear && (fs.push("#define VELOCITY_LINEAR"), fs.push("#define VELOCITY_LINEAR_INDEX " + this._velocityLinearIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(Gs) && fs.push("#define BONES_VELOCITY_ENABLED")), this._enableReflectivity && (fs.push("#define REFLECTIVITY"), fs.push("#define REFLECTIVITY_INDEX " + this._reflectivityIndex)), this._enableScreenspaceDepth && -1 !== this._screenspaceDepthIndex && (fs.push("#define SCREENSPACE_DEPTH_INDEX " + this._screenspaceDepthIndex), fs.push("#define SCREENSPACE_DEPTH")), this._enableIrradiance && -1 !== this._irradianceIndex) {
          fs.push("#define IRRADIANCE_INDEX " + this._irradianceIndex), fs.push("#define IRRADIANCE");
          const ss = this._scene;
          if (ss.environmentTexture) {
            const ds = {};
            let Bs = !1,
              Gs = 0;
            "OpenPBRMaterial" !== xs.getClassName() && "StandardMaterial" !== xs.getClassName() && "PBRMetallicRoughnessMaterial" !== xs.getClassName() && "PBRSpecularGlossinessMaterial" !== xs.getClassName() && "PBRMaterial" !== xs.getClassName() || (Bs = !!xs.realtimeFiltering, Gs = xs.realtimeFilteringQuality || 0), (0, sj.db)(ss, ss.environmentTexture, ds, Bs, Gs, !0);
            for (const ss in ds) ds[ss] && fs.push("#define " + ss);
            ds.USEIRRADIANCEMAP || fs.push("#define SPHERICAL_HARMONICS");
            const Ys = ss.postProcessRenderPipelineManager.supportedPipelines.find((ss => "IBLShadowsRenderPipeline" === ss.getClassName()));
            if (Ys) {
              const ss = Ys;
              ss._getAccumulatedTexture() && (fs.push("#define IBL_SHADOW_TEXTURE"), ss.coloredShadows && fs.push("#define COLORED_IBL_SHADOWS"))
            }
          }
        }
        this._enableObjectId && (fs.push("#define OBJECT_ID"), fs.push("#define OBJECT_ID_INDEX " + this._objectIdIndex)), this._enableMeshBlendTag && (fs.push("#define MESH_BLEND_TAG"), fs.push("#define MESH_BLEND_TAG_INDEX " + this._meshBlendTagIndex)), this.generateNormalsInWorldSpace && fs.push("#define NORMAL_WORLDSPACE"), this._normalsAreUnsigned && fs.push("#define ENCODE_NORMAL"), Gs.useBones && Gs.computeBonesUsingShaders && Gs.skeleton ? (Bs.push(ls.l.MatricesIndicesKind), Bs.push(ls.l.MatricesWeightsKind), Gs.numBoneInfluencers > 4 && (Bs.push(ls.l.MatricesIndicesExtraKind), Bs.push(ls.l.MatricesWeightsExtraKind)), fs.push("#define NUM_BONE_INFLUENCERS " + Gs.numBoneInfluencers), fs.push("#define BONETEXTURE " + Gs.skeleton.isUsingTextureForMatrices), fs.push("#define BonesPerMesh " + (Gs.skeleton.bones.length + 1))) : (fs.push("#define NUM_BONE_INFLUENCERS 0"), fs.push("#define BONETEXTURE false"), fs.push("#define BonesPerMesh 0"));
        const rs = Gs.morphTargetManager ? (0, sj.Y)(Gs.morphTargetManager, fs, Bs, Gs, !0, !0, !1, Ys, Xs, !1) : 0;
        ds && (fs.push("#define INSTANCES"), (0, sj.Eb)(Bs, this._enableVelocity || this._enableVelocityLinear), ss.getRenderingMesh().hasThinInstances && fs.push("#define THIN_INSTANCES")), this._linkedWithPrePass ? fs.push("#define SCENE_MRT_COUNT " + this._attachmentsFromPrePass.length) : fs.push("#define SCENE_MRT_COUNT " + this._multiRenderTarget.textures.length), (0, qj.n)(xs, this._scene, fs);
        const Es = this._scene.IK(),
          qs = ss._getDrawWrapper(void 0, !0),
          Ns = qs.defines,
          Ks = fs.join("\n");
        return Ns !== Ks && qs.setEffect(Es.createEffect("geometry", {
          attributes: Bs,
          uniformsNames: lj,
          samplers: aj,
          defines: Ks,
          onCompiled: null,
          fallbacks: null,
          onError: null,
          uniformBuffersNames: ["Scene"],
          indexParameters: {
            buffersCount: this._multiRenderTarget.textures.length - 1,
            maxSimultaneousMorphTargets: rs
          },
          shaderLanguage: this.shaderLanguage
        }, Es), Ks), qs.effect.isReady()
      }
      getGBuffer() {
        return this._multiRenderTarget
      }
      get samples() {
        return this._multiRenderTarget.samples
      }
      set samples(ss) {
        if (this._enableObjectId && 1 !== ss) throw new Error("GeometryBufferRenderer: object ID textures currently require samples to be 1");
        if (this._enableMeshBlendTag && 1 !== ss) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
        this._multiRenderTarget.samples = ss
      }
      dispose() {
        if (this._resizeObserver) {
          this._scene.IK().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null
        }
        this._multiRenderTarget?.renderTarget && this.Dw.IK()._currentRenderTarget === this._multiRenderTarget.renderTarget && this.Dw.IK().unBindFramebuffer(this._multiRenderTarget?.renderTarget), this.getGBuffer().dispose()
      }
      _assignRenderTargetIndices() {
        const ss = [],
          ds = [];
        let xs = 0;
        return this._enableDepth && (this._depthIndex = xs, xs++, ss.push("gBuffer_Depth"), ds.push(this._textureTypesAndFormats[oj.DEPTH_TEXTURE_TYPE])), this._enableNormal && (this._normalIndex = xs, xs++, ss.push("gBuffer_Normal"), ds.push(this._textureTypesAndFormats[oj.NORMAL_TEXTURE_TYPE])), this._enablePosition && (this._positionIndex = xs, xs++, ss.push("gBuffer_Position"), ds.push(this._textureTypesAndFormats[oj.POSITION_TEXTURE_TYPE])), this._enableVelocity && (this._velocityIndex = xs, xs++, ss.push("gBuffer_Velocity"), ds.push(this._textureTypesAndFormats[oj.VELOCITY_TEXTURE_TYPE])), this._enableVelocityLinear && (this._velocityLinearIndex = xs, xs++, ss.push("gBuffer_VelocityLinear"), ds.push(this._textureTypesAndFormats[oj.VELOCITY_LINEAR_TEXTURE_TYPE])), this._enableReflectivity && (this._reflectivityIndex = xs, xs++, ss.push("gBuffer_Reflectivity"), ds.push(this._textureTypesAndFormats[oj.REFLECTIVITY_TEXTURE_TYPE])), this._enableScreenspaceDepth && (this._screenspaceDepthIndex = xs, xs++, ss.push("gBuffer_ScreenspaceDepth"), ds.push(this._textureTypesAndFormats[oj.SCREENSPACE_DEPTH_TEXTURE_TYPE])), this._enableIrradiance && (this._irradianceIndex = xs, xs++, ss.push("gBuffer_Irradiance"), ds.push(this._textureTypesAndFormats[oj.IRRADIANCE_TEXTURE_TYPE])), this._enableObjectId && (this._objectIdIndex = xs, xs++, ss.push("gBuffer_ObjectId"), ds.push({
          textureType: 0,
          textureFormat: 5,
          samplingMode: 1
        })), this._enableMeshBlendTag && (this._meshBlendTagIndex = xs, xs++, ss.push("gBuffer_MeshBlendTag"), ds.push({
          textureType: 0,
          textureFormat: 8,
          samplingMode: 1
        })), [xs, ss, ds]
      }
      _createRenderTargets() {
        const ss = this._scene.IK(),
          [ds, xs, fs] = this._assignRenderTargetIndices(),
          Bs = Math.min(ss.getCaps().maxDrawBuffers ?? 1, 8);
        if (ss.getCaps().drawBuffersExtension && ds > Bs) throw new Error(`GeometryBufferRenderer: ${ds} color attachments were requested, but this engine supports at most ${Bs}`);
        let Ys = 0;
        ss._caps.textureFloat && ss._caps.textureFloatLinearFiltering ? Ys = 1 : ss._caps.textureHalfFloat && ss._caps.textureHalfFloatLinearFiltering && (Ys = 2);
        const Xs = this._getRenderTargetDimensions(),
          rs = [],
          Es = [],
          qs = [];
        for (const Gs of fs) Gs ? (rs.push(Gs.textureType), Es.push(Gs.textureFormat), qs.push(Gs.samplingMode ?? 2)) : (rs.push(Ys), Es.push(5), qs.push(2));
        if (this._normalsAreUnsigned = 11 === rs[oj.NORMAL_TEXTURE_TYPE] || 13 === rs[oj.NORMAL_TEXTURE_TYPE], this._multiRenderTarget = new yj("gBuffer", Xs, ds, this._scene, {
            generateMipMaps: !1,
            generateDepthTexture: !0,
            types: rs,
            formats: Es,
            samplingModes: qs,
            depthTextureFormat: this._depthFormat
          }, xs.concat("gBuffer_DepthBuffer")), !this.isSupported) return;
        this._multiRenderTarget.wrapU = vs.i.CLAMP_ADDRESSMODE, this._multiRenderTarget.wrapV = vs.i.CLAMP_ADDRESSMODE, this._multiRenderTarget.refreshRate = 1, this._multiRenderTarget.renderParticles = !1, this._multiRenderTarget.renderList = null;
        const Ns = [!0],
          Ks = [!1],
          ws = [!0];
        for (let Gs = 1; Gs < ds; ++Gs) Ns.push(!0), ws.push(!1), Ks.push(!0);
        const Ls = ss.buildTextureLayout(Ns),
          Vs = ss.buildTextureLayout(Ks),
          Fs = ss.buildTextureLayout(ws);
        this._multiRenderTarget.onClearObservable.add((ss => {
          const ds = this.useSpecificClearForDepthTexture ? Vs : Ls;
          ss.clearAttachments(this._clearColor, ds, !0, !0, !0), this.useSpecificClearForDepthTexture && ss.clearAttachments(this._clearDepthColor, Fs, !0, !1, !1), ss.bindAttachments(Ls)
        })), this._resizeObserver = ss.onResizeObservable.add((() => {
          this._multiRenderTarget && this._multiRenderTarget.resize(this._getRenderTargetDimensions())
        }));
        const is = ss => {
          const ds = ss.getRenderingMesh(),
            xs = ss.getEffectiveMesh(),
            fs = this._scene,
            Bs = fs.IK(),
            Ys = ss.MK();
          if (!Ys) return;
          if (xs._internalAbstractMeshDataInfo._isActiveIntermediate = !1, (this._enableVelocity || this._enableVelocityLinear) && !this._previousTransformationMatrices[xs.uniqueId] && (this._previousTransformationMatrices[xs.uniqueId] = {
              mE: as.d.Identity(),
              viewProjection: fs.getTransformMatrix()
            }, ds.skeleton)) {
            const ss = ds.skeleton.getTransformMatrices(ds);
            this._previousBonesTransformationMatrices[ds.uniqueId] = this._copyBonesTransformationMatrices(ss, new Float32Array(ss.length))
          }
          const Xs = ds._getInstancesRenderList(ss._id, !!ss.getReplacementMesh());
          if (Xs.mustReturn) return;
          const rs = Bs.getCaps().instancedArrays && (null !== Xs.visibleInstances[ss._id] || ds.hasThinInstances),
            Es = xs.getWorldMatrix();
          if (this.isReady(ss, rs)) {
            const qs = ss._getDrawWrapper();
            if (!qs) return;
            const Ns = qs.effect;
            let Ks;
            Bs.enableEffect(qs), rs || ds._bind(ss, Ns, Ys.fillMode), this._useUbo ? ((0, sj.D)(Ns, this._scene.getSceneUniformBuffer()), this._scene.finalizeSceneUbo()) : (Ns.setMatrix("viewProjection", fs.getTransformMatrix()), Ns.setMatrix("view", fs.getViewMatrix()), this._scene.bindEyePosition(Ns, "vEyePosition"));
            if (ds._instanceDataStorage.isFrozen || !Ys.backFaceCulling && null === Ys.sideOrientation) Ks = ds._effectiveSideOrientation;
            else {
              const ss = xs._getWorldMatrixDeterminant();
              Ks = Ys._getEffectiveOrientation(ds), ss < 0 && (Ks = Ks === Gs.d.ClockWiseSideOrientation ? Gs.d.CounterClockWiseSideOrientation : Gs.d.ClockWiseSideOrientation)
            }
            if (Ys._preBind(qs, Ks), Ys.needAlphaTestingForMesh(xs)) {
              const ss = Ys.getAlphaTestTexture();
              ss && (Ns.setTexture("diffuseSampler", ss), Ns.setMatrix("diffuseMatrix", ss.getTextureMatrix()), Ns.setFloat("alphaCutOff", Ys.alphaCutOff ?? .4))
            }
            if ((Ys.bumpTexture || Ys.normalTexture || Ys.geometryNormalTexture) && fs.IK().getCaps().standardDerivatives && hs.b.BumpTextureEnabled) {
              const ss = Ys.bumpTexture || Ys.normalTexture || Ys.geometryNormalTexture;
              Ns.setFloat3("vBumpInfos", ss.coordinatesIndex, 1 / ss.level, Ys.parallaxScaleBias), Ns.setMatrix("bumpMatrix", ss.getTextureMatrix()), Ns.setTexture("bumpSampler", ss), Ns.setFloat2("vTangentSpaceParams", Ys.invertNormalMapX ? -1 : 1, Ys.invertNormalMapY ? -1 : 1)
            }
            if (this._enableReflectivity)
              if ("PBRMetallicRoughnessMaterial" === Ys.getClassName()) null !== Ys.metallicRoughnessTexture && (Ns.setTexture("reflectivitySampler", Ys.metallicRoughnessTexture), Ns.setMatrix("reflectivityMatrix", Ys.metallicRoughnessTexture.getTextureMatrix())), null !== Ys.metallic && Ns.setFloat("metallic", Ys.metallic), null !== Ys.roughness && Ns.setFloat("glossiness", 1 - Ys.roughness), null !== Ys.baseTexture && (Ns.setTexture("albedoSampler", Ys.baseTexture), Ns.setMatrix("albedoMatrix", Ys.baseTexture.getTextureMatrix())), null !== Ys.baseColor && Ns.setColor3("albedoColor", Ys.baseColor);
              else if ("PBRSpecularGlossinessMaterial" === Ys.getClassName()) null !== Ys.specularGlossinessTexture ? (Ns.setTexture("reflectivitySampler", Ys.specularGlossinessTexture), Ns.setMatrix("reflectivityMatrix", Ys.specularGlossinessTexture.getTextureMatrix())) : null !== Ys.specularColor && Ns.setColor3("reflectivityColor", Ys.specularColor), null !== Ys.glossiness && Ns.setFloat("glossiness", Ys.glossiness);
            else if ("PBRMaterial" === Ys.getClassName()) null !== Ys.metallicTexture && (Ns.setTexture("reflectivitySampler", Ys.metallicTexture), Ns.setMatrix("reflectivityMatrix", Ys.metallicTexture.getTextureMatrix())), null !== Ys.metallic && Ns.setFloat("metallic", Ys.metallic), null !== Ys.roughness && Ns.setFloat("glossiness", 1 - Ys.roughness), null !== Ys.roughness || null !== Ys.metallic || null !== Ys.metallicTexture ? (null !== Ys.albedoTexture && (Ns.setTexture("albedoSampler", Ys.albedoTexture), Ns.setMatrix("albedoMatrix", Ys.albedoTexture.getTextureMatrix())), null !== Ys.albedoColor && Ns.setColor3("albedoColor", Ys.albedoColor)) : (null !== Ys.reflectivityTexture ? (Ns.setTexture("reflectivitySampler", Ys.reflectivityTexture), Ns.setMatrix("reflectivityMatrix", Ys.reflectivityTexture.getTextureMatrix())) : null !== Ys.reflectivityColor && Ns.setColor3("reflectivityColor", Ys.reflectivityColor), null !== Ys.microSurface && Ns.setFloat("glossiness", Ys.microSurface));
            else if ("StandardMaterial" === Ys.getClassName()) null !== Ys.specularTexture && (Ns.setTexture("reflectivitySampler", Ys.specularTexture), Ns.setMatrix("reflectivityMatrix", Ys.specularTexture.getTextureMatrix())), null !== Ys.specularColor && Ns.setColor3("reflectivityColor", Ys.specularColor);
            else if ("OpenPBRMaterial" === Ys.getClassName()) {
              const ss = Ys;
              ss._useRoughnessFromMetallicTextureGreen && ss.baseMetalnessTexture ? (Ns.setTexture("reflectivitySampler", ss.baseMetalnessTexture), Ns.setMatrix("reflectivityMatrix", ss.baseMetalnessTexture.getTextureMatrix())) : ss.baseMetalnessTexture ? (Ns.setTexture("metallicSampler", ss.baseMetalnessTexture), Ns.setMatrix("metallicMatrix", ss.baseMetalnessTexture.getTextureMatrix())) : ss.specularRoughnessTexture && (Ns.setTexture("roughnessSampler", ss.specularRoughnessTexture), Ns.setMatrix("roughnessMatrix", ss.specularRoughnessTexture.getTextureMatrix())), Ns.setFloat("metallic", ss.baseMetalness), Ns.setFloat("glossiness", 1 - ss.specularRoughness), null !== ss.baseColorTexture && (Ns.setTexture("albedoSampler", ss.baseColorTexture), Ns.setMatrix("albedoMatrix", ss.baseColorTexture.getTextureMatrix())), null !== ss.baseColor && Ns.setColor3("albedoColor", ss.baseColor)
            }
            if (this._enableIrradiance && fs.environmentTexture) {
              const ss = fs.environmentTexture,
                ds = fs.postProcessRenderPipelineManager.supportedPipelines.find((ss => "IBLShadowsRenderPipeline" === ss.getClassName()));
              if (ds) {
                const ss = ds._getAccumulatedTexture();
                ss && (Ns.setTexture("iblShadowSampler", ss), Ns.setFloat2("shadowTextureSize", ss.getSize().width, ss.getSize().height))
              }
              if (Ns.setMatrix("reflectionMatrix", ss.getReflectionTextureMatrix()), Ns.setFloat2("vReflectionInfos", ss.level * fs.iblIntensity, 0), Ns.setTexture("reflectionSampler", ss), ss.irradianceTexture && (Ns.setTexture("irradianceSampler", ss.irradianceTexture), ss.irradianceTexture._dominantDirection && Ns.setVector3("vReflectionDominantDirection", ss.irradianceTexture._dominantDirection)), ss.sphericalPolynomial) {
                const ds = ss.sphericalPolynomial;
                if (ds.preScaledHarmonics) {
                  const ss = ds.preScaledHarmonics;
                  Ns.setVector3("vSphericalL00", ss.l00), Ns.setVector3("vSphericalL1_1", ss.l1_1), Ns.setVector3("vSphericalL10", ss.l10), Ns.setVector3("vSphericalL11", ss.l11), Ns.setVector3("vSphericalL2_2", ss.l2_2), Ns.setVector3("vSphericalL2_1", ss.l2_1), Ns.setVector3("vSphericalL20", ss.l20), Ns.setVector3("vSphericalL21", ss.l21), Ns.setVector3("vSphericalL22", ss.l22)
                } else Ns.setFloat3("vSphericalX", ds.x.x, ds.x.y, ds.x.z), Ns.setFloat3("vSphericalY", ds.y.x, ds.y.y, ds.y.z), Ns.setFloat3("vSphericalZ", ds.z.x, ds.z.y, ds.z.z), Ns.setFloat3("vSphericalXX_ZZ", ds.xx.x - ds.zz.x, ds.xx.y - ds.zz.y, ds.xx.z - ds.zz.z), Ns.setFloat3("vSphericalYY_ZZ", ds.yy.x - ds.zz.x, ds.yy.y - ds.zz.y, ds.yy.z - ds.zz.z), Ns.setFloat3("vSphericalZZ", ds.zz.x, ds.zz.y, ds.zz.z), Ns.setFloat3("vSphericalXY", ds.xy.x, ds.xy.y, ds.xy.z), Ns.setFloat3("vSphericalYZ", ds.yz.x, ds.yz.y, ds.yz.z), Ns.setFloat3("vSphericalZX", ds.zx.x, ds.zx.y, ds.zx.z)
              }
              if (this.generateIrradianceWithScatterMask && "OpenPBRMaterial" === Ys.getClassName()) {
                const ss = Ys;
                Ns.setFloat("vSubsurfaceWeight", ss.subsurfaceWeight), ss.subsurfaceWeightTexture && (Ns.setTexture("subsurfaceWeightSampler", ss.subsurfaceWeightTexture), Ns.setMatrix("subsurfaceWeightMatrix", ss.subsurfaceWeightTexture.getTextureMatrix())), Ns.setFloat("vTransmissionWeight", ss.transmissionWeight), ss.transmissionWeightTexture && (Ns.setTexture("transmissionWeightSampler", ss.transmissionWeightTexture), Ns.setMatrix("transmissionWeightMatrix", ss.transmissionWeightTexture.getTextureMatrix())), Ns.setFloat("vTransmissionScatterAnisotropy", ss.transmissionScatterAnisotropy), Ns.setFloat("vSubsurfaceScatterAnisotropy", ss.subsurfaceScatterAnisotropy)
              }
            }
            if ((0, qj.f)(Ns, Ys, this._scene), ds.useBones && ds.computeBonesUsingShaders && ds.skeleton) {
              const ss = ds.skeleton;
              if (ss.isUsingTextureForMatrices && Ns.getUniformIndex("boneTextureInfo") > -1) {
                const xs = ss.getTransformMatrixTexture(ds);
                Ns.setTexture("boneSampler", xs), Ns.setFloat2("boneTextureInfo", ss._textureWidth, ss._textureHeight)
              } else Ns.setMatrices("mBones", ds.skeleton.getTransformMatrices(ds));
              (this._enableVelocity || this._enableVelocityLinear) && Ns.setMatrices("mPreviousBones", this._previousBonesTransformationMatrices[ds.uniqueId])
            }
            if ((0, sj.A)(ds, Ns), ds.morphTargetManager && ds.morphTargetManager.isUsingTextureForTargets && ds.morphTargetManager._bind(Ns), (this._enableVelocity || this._enableVelocityLinear) && (Ns.setMatrix("previousWorld", this._previousTransformationMatrices[xs.uniqueId].mE), Ns.setMatrix("previousViewProjection", this._previousTransformationMatrices[xs.uniqueId].viewProjection)), this._enableObjectId) {
              let ss = ds.uniqueId;
              if (this.objectIdProvider) ss = (0, wj.e)(ds, this.objectIdProvider);
              else if (ss > 16777215) throw new Error(`Invalid geometry object ID ${ss} for mesh "${ds.name}". Object IDs must be integers between 0 and 0xFFFFFF.`);
              Ns.setFloat("objectId", ss)
            }
            if (this._enableMeshBlendTag) {
              const ss = this.meshBlendTagProvider ? (0, wj.d)(ds, this.meshBlendTagProvider) : ds.meshBlendingTag;
              Ns.setInt("meshBlendTag", ss)
            }
            rs && ds.hasThinInstances && Ns.setMatrix("world", Es), ds._processRendering(xs, ss, Ns, Ys.fillMode, Xs, rs, ((ss, ds) => {
              ss || Ns.setMatrix("world", ds)
            }))
          }(this._enableVelocity || this._enableVelocityLinear) && (this._previousTransformationMatrices[xs.uniqueId].mE = Es.clone(), this._previousTransformationMatrices[xs.uniqueId].viewProjection = this._scene.getTransformMatrix().clone(), ds.skeleton && this._copyBonesTransformationMatrices(ds.skeleton.getTransformMatrices(ds), this._previousBonesTransformationMatrices[xs.uniqueId]))
        };
        this._multiRenderTarget.customIsReadyFunction = (ds, xs, fs) => {
          if ((fs || 0 === xs) && ds.KU)
            for (let Bs = 0; Bs < ds.KU.length; ++Bs) {
              const xs = ds.KU[Bs],
                fs = xs.MK(),
                Gs = xs.getRenderingMesh();
              if (!fs) continue;
              const Ys = Gs._getInstancesRenderList(xs._id, !!xs.getReplacementMesh()),
                Xs = ss.getCaps().instancedArrays && (null !== Ys.visibleInstances[xs._id] || Gs.hasThinInstances);
              if (!this.isReady(xs, Xs)) return !1
            }
          return !0
        }, this._multiRenderTarget.customRenderFunction = (ds, xs, fs, Bs) => {
          let Gs;
          if (this._linkedWithPrePass) {
            if (!this._prePassRenderer.enabled) return;
            this._scene.IK().bindAttachments(this._attachmentsFromPrePass)
          }
          if (Bs.length) {
            for (ss.setColorWrite(!1), Gs = 0; Gs < Bs.length; Gs++) is(Bs.data[Gs]);
            ss.setColorWrite(!0)
          }
          for (Gs = 0; Gs < ds.length; Gs++) is(ds.data[Gs]);
          for (ss.setDepthWrite(!1), Gs = 0; Gs < xs.length; Gs++) is(xs.data[Gs]);
          if (this.renderTransparentMeshes)
            for (Gs = 0; Gs < fs.length; Gs++) is(fs.data[Gs]);
          ss.setDepthWrite(!0)
        }
      }
      _getRenderTargetDimensions() {
        if ("object" === typeof this._ratioOrDimensions) return {
          width: Math.max(1, Math.floor(this._ratioOrDimensions.width)),
          height: Math.max(1, Math.floor(this._ratioOrDimensions.height))
        };
        const ss = this._scene.IK();
        return {
          width: Math.max(1, Math.floor(ss.getRenderWidth() * this._ratioOrDimensions)),
          height: Math.max(1, Math.floor(ss.getRenderHeight() * this._ratioOrDimensions))
        }
      }
      _copyBonesTransformationMatrices(ss, ds) {
        for (let xs = 0; xs < ss.length; xs++) ds[xs] = ss[xs];
        return ds
      }
    }
    oj.ForceGLSL = !1, oj.DEPTH_TEXTURE_TYPE = 0, oj.NORMAL_TEXTURE_TYPE = 1, oj.POSITION_TEXTURE_TYPE = 2, oj.VELOCITY_TEXTURE_TYPE = 3, oj.REFLECTIVITY_TEXTURE_TYPE = 4, oj.SCREENSPACE_DEPTH_TEXTURE_TYPE = 5, oj.VELOCITY_LINEAR_TEXTURE_TYPE = 6, oj.IRRADIANCE_TEXTURE_TYPE = 7, oj.OBJECT_ID_TEXTURE_TYPE = 8, oj.MESH_BLEND_TAG_TEXTURE_TYPE = 9, oj._SceneComponentInitialization = ss => {
      throw (0, ij.h)("GeometryBufferRendererSceneComponent")
    };
    var mj = xs(40317);
    const Ij = {
      effect: null,
      subMesh: null
    };

    function Qj(ss) {
      if ("number" === typeof ss) return 1;
      if (ss instanceof as.m) return 2;
      if (ss instanceof as.o || ss instanceof Ps.c) return 3;
      if (ss instanceof as.p || ss instanceof Ps.d) return 4;
      throw new Error("Unsupported OpenPBR property type.")
    }
    class kj {
      populateVectorFromLinkedProperties(ss) {
        const ds = Qj(ss);
        for (const xs in this.linkedProperties) {
          const ss = this.linkedProperties[xs],
            fs = ss.numComponents;
          if (ds < fs || ss.targetUniformComponentOffset > ds - fs) return void(1 == fs ? cs.d.Error(`Float property ${ss.name} has an offset that is too large.`) : cs.d.Error(`Vector${fs} property ${ss.name} won't fit in Vector${ds} or has an offset that is too large.`));
          "number" === typeof ss.value ? kj._tmpArray[ss.targetUniformComponentOffset] = ss.value : ss.value.toArray(kj._tmpArray, ss.targetUniformComponentOffset)
        }
        ss.NE(kj._tmpArray)
      }
      constructor(ss, ds) {
        this.linkedProperties = {}, this.firstLinkedKey = "", this.name = ss, this.numComponents = ds
      }
    }
    kj._tmpArray = [0, 0, 0, 0];
    class Pj {
      constructor(ss, ds, xs, fs) {
        let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          Gs = arguments.length > 5 ? arguments[5] : void 0;
        this.targetUniformComponentNum = 4, this.targetUniformComponentOffset = 0, this.name = ss, this.targetUniformName = xs, this.defaultValue = ds, this.value = ds, this.targetUniformComponentNum = fs, this.targetUniformComponentOffset = Bs, this.requiredDefine = Gs
      }
      get numComponents() {
        return "number" === typeof this.defaultValue ? 1 : Qj(this.defaultValue)
      }
    }
    class nj {
      get samplerName() {
        return this.samplerPrefix + "Sampler"
      }
      get samplerInfoName() {
        return "v" + this.samplerPrefix.charAt(0).toUpperCase() + this.samplerPrefix.slice(1) + "Infos"
      }
      get samplerMatrixName() {
        return this.samplerPrefix + "Matrix"
      }
      constructor(ss, ds, xs) {
        this.value = null, this.samplerPrefix = "", this.textureDefine = "", this.name = ss, this.samplerPrefix = ds, this.textureDefine = xs
      }
    }
    class Mj extends((0, Vj.e)((0, Lj.e)(os.e))) {}
    class tj extends(function(ss) {
      return class extends ss {
        constructor() {
          super(...arguments), this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1
        }
      }
    }(Mj)) {}
    class hj extends((0, ns.g)(tj)) {
      constructor(ss) {
        super(ss), this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.LIGHTCOUNT = 0, this.VERTEXCOLOR = !1, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.VERTEXALPHA = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHA_FROM_BASE_COLOR_TEXTURE = !1, this.ALPHATESTVALUE = "0.5", this.PREMULTIPLYALPHA = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.LODBASEDMICROSFURACE = !0, this.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = !1, this.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.SPECULAR_WEIGHT_IN_ALPHA = !1, this.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = !1, this.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = !1, this.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.USE_GLTF_STYLE_ANISOTROPY = !1, this.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = !1, this.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = !1, this.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = !1, this.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = !1, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.FUZZENVIRONMENTBRDF = !1, this.NORMAL = !1, this.TANGENT = !1, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.ANISOTROPIC = !1, this.ANISOTROPIC_OPENPBR = !0, this.ANISOTROPIC_BASE = !1, this.ANISOTROPIC_COAT = !1, this.FUZZ_IBL_SAMPLES = 6, this.REFRACTION_HIGH_QUALITY_BLUR = !1, this.FUZZ = !1, this.THIN_FILM = !1, this.IRIDESCENCE = !1, this.DISPERSION = !1, this.SCATTERING = !1, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !1, this.SSS_SAMPLE_COUNT = 16, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !1, this.TRANSMISSION_SLAB = !1, this.TRANSMISSION_SLAB_VOLUME = !1, this.SUBSURFACE_SLAB = !1, this.GEOMETRY_THIN_WALLED = !1, this.REFRACTED_BACKGROUND = !1, this.REFRACTED_LIGHTS = !1, this.REFRACTED_ENVIRONMENT = !1, this.REFRACTED_ENVIRONMENT_OPPOSITEZ = !1, this.REFRACTED_ENVIRONMENT_LOCAL_CUBE = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.BRDF_V_HEIGHT_CORRELATED = !0, this.MS_BRDF_ENERGY_CONSERVATION = !0, this.SPHERICAL_HARMONICS = !0, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !0, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 1, this.CONDUCTOR_SPECULAR_MODEL = 1, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.NORMALXYSCALE = !0
      }
    }
    class Dj extends((0, Fj.b)(ts.d)) {}
    let sd = (() => {
        var ss, ds, fs, Bs, Ys, Xs, rs, Es, qs, Ns, Ks, ws, Ls, Vs, Fs, is, Os, ps, us, gs, es, Rs, Ss, Us, Ts, ys, Zs, zs, os, ms, Is, Qs, ns, ts, jj, dj, xj, fj, Jj, Bj, Gj, Yj, Xj, rj, Ej, Lj, Vj, Fj, ij, Oj, pj, uj, gj, ej, bj, Wj, cj, Hj, vj, Uj, Tj, yj, Zj, Cj, Aj, zj, aj, lj, mj, Qj, Mj, tj, sd, jd, dd, xd, fd, Jd, Bd, Gd, Yd, Xd, rd, Ed, qd, Nd, Kd, wd, Ld, Vd, Fd, Od, pd, ud, gd, ed, Rd, Sd, bd, Wd, cd, Hd, vd;
        let Ud, Td, yd, Zd, Cd, Ad, zd, ld, od, md, Id, Qd, kd, Pd, nd, Md, td, hd, Dd, sx, jx, dx, xx, fx, Jx, Bx, Gx, Yx, Xx, rx, Ex, qx, Nx, Kx, wx, Lx, Vx, Fx, ix, Ox, px, ux, gx, ex, Rx, Sx, bx, Wx, cx, Hx, vx, Ux, Tx, yx, Zx, Cx, Ax, zx, ax, lx, ox, mx, Ix, Qx, kx, Px, nx, Mx, tx, hx, Dx, sf, jf, df, xf, ff, Jf, Bf, Gf, Yf, Xf, rf, Ef, qf, Nf, Kf, wf, Lf, Vf, Ff, Of, pf, uf, gf, ef, Rf, Sf, bf, Wf, Hf, vf, Uf, Tf, yf, Zf, Cf = Dj,
          Af = [],
          zf = [],
          af = [],
          lf = [],
          of = [],
          mf = [],
          If = [],
          Qf = [],
          kf = [],
          Pf = [],
          nf = [],
          Mf = [],
          tf = [],
          hf = [],
          Df = [],
          sJ = [],
          jJ = [],
          dJ = [],
          xJ = [],
          fJ = [],
          JJ = [],
          BJ = [],
          GJ = [],
          YJ = [],
          XJ = [],
          rJ = [],
          EJ = [],
          qJ = [],
          NJ = [],
          KJ = [],
          wJ = [],
          LJ = [],
          VJ = [],
          FJ = [],
          iJ = [],
          OJ = [],
          pJ = [],
          uJ = [],
          gJ = [],
          eJ = [],
          RJ = [],
          SJ = [],
          bJ = [],
          WJ = [],
          cJ = [],
          HJ = [],
          vJ = [],
          UJ = [],
          TJ = [],
          yJ = [],
          ZJ = [],
          CJ = [],
          AJ = [],
          zJ = [],
          aJ = [],
          lJ = [],
          oJ = [],
          mJ = [],
          IJ = [],
          QJ = [],
          kJ = [],
          PJ = [],
          nJ = [],
          MJ = [],
          tJ = [],
          hJ = [],
          DJ = [],
          sB = [],
          jB = [],
          dB = [],
          xB = [],
          fB = [],
          JB = [],
          BB = [],
          GB = [],
          YB = [],
          XB = [],
          rB = [],
          EB = [],
          qB = [],
          NB = [],
          KB = [],
          wB = [],
          LB = [],
          VB = [],
          FB = [],
          iB = [],
          OB = [],
          pB = [],
          uB = [],
          gB = [],
          eB = [],
          RB = [],
          SB = [],
          bB = [],
          WB = [],
          cB = [],
          HB = [],
          vB = [],
          UB = [],
          TB = [],
          yB = [],
          ZB = [],
          CB = [],
          AB = [],
          zB = [],
          aB = [],
          lB = [],
          oB = [],
          mB = [],
          IB = [],
          QB = [],
          kB = [],
          PB = [],
          nB = [],
          MB = [],
          tB = [],
          hB = [],
          DB = [],
          sG = [],
          jG = [],
          dG = [],
          xG = [],
          fG = [],
          JG = [],
          BG = [],
          GG = [],
          YG = [],
          XG = [],
          rG = [],
          EG = [],
          qG = [],
          NG = [],
          KG = [],
          wG = [],
          LG = [],
          VG = [],
          FG = [],
          iG = [],
          OG = [],
          pG = [],
          uG = [],
          gG = [],
          eG = [],
          RG = [],
          SG = [],
          bG = [],
          WG = [],
          cG = [],
          HG = [],
          vG = [],
          UG = [],
          TG = [],
          yG = [],
          ZG = [],
          CG = [],
          AG = [],
          zG = [],
          aG = [],
          lG = [],
          oG = [],
          mG = [],
          IG = [],
          QG = [],
          kG = [],
          PG = [],
          nG = [],
          MG = [],
          tG = [],
          hG = [],
          DG = [],
          sY = [],
          jY = [],
          dY = [],
          xY = [],
          fY = [],
          JY = [],
          BY = [],
          GY = [],
          YY = [],
          XY = [],
          rY = [],
          EY = [],
          qY = [],
          NY = [],
          KY = [],
          wY = [],
          LY = [],
          VY = [],
          FY = [],
          iY = [],
          OY = [],
          pY = [],
          uY = [],
          gY = [],
          eY = [],
          RY = [],
          SY = [],
          bY = [],
          WY = [],
          cY = [],
          HY = [],
          vY = [],
          UY = [],
          TY = [];
        return ss = class extends Cf {
          get baseWeight() {
            return (0, bs.b)(this, ds, "f")
          }
          set baseWeight(ss) {
            (0, bs.d)(this, ds, ss, "f")
          }
          get baseWeightTexture() {
            return (0, bs.b)(this, fs, "f")
          }
          set baseWeightTexture(ss) {
            (0, bs.d)(this, fs, ss, "f")
          }
          get baseColor() {
            return (0, bs.b)(this, Bs, "f")
          }
          set baseColor(ss) {
            (0, bs.d)(this, Bs, ss, "f")
          }
          get baseColorTexture() {
            return (0, bs.b)(this, Ys, "f")
          }
          set baseColorTexture(ss) {
            (0, bs.d)(this, Ys, ss, "f")
          }
          get baseDiffuseRoughness() {
            return (0, bs.b)(this, Xs, "f")
          }
          set baseDiffuseRoughness(ss) {
            (0, bs.d)(this, Xs, ss, "f")
          }
          get baseDiffuseRoughnessTexture() {
            return (0, bs.b)(this, rs, "f")
          }
          set baseDiffuseRoughnessTexture(ss) {
            (0, bs.d)(this, rs, ss, "f")
          }
          get baseMetalness() {
            return (0, bs.b)(this, Es, "f")
          }
          set baseMetalness(ss) {
            (0, bs.d)(this, Es, ss, "f")
          }
          get baseMetalnessTexture() {
            return (0, bs.b)(this, qs, "f")
          }
          set baseMetalnessTexture(ss) {
            (0, bs.d)(this, qs, ss, "f")
          }
          get specularWeight() {
            return (0, bs.b)(this, Ns, "f")
          }
          set specularWeight(ss) {
            (0, bs.d)(this, Ns, ss, "f")
          }
          get specularWeightTexture() {
            return (0, bs.b)(this, Ks, "f")
          }
          set specularWeightTexture(ss) {
            (0, bs.d)(this, Ks, ss, "f")
          }
          get specularColor() {
            return (0, bs.b)(this, ws, "f")
          }
          set specularColor(ss) {
            (0, bs.d)(this, ws, ss, "f")
          }
          get specularColorTexture() {
            return (0, bs.b)(this, Ls, "f")
          }
          set specularColorTexture(ss) {
            (0, bs.d)(this, Ls, ss, "f")
          }
          get specularRoughness() {
            return (0, bs.b)(this, Vs, "f")
          }
          set specularRoughness(ss) {
            (0, bs.d)(this, Vs, ss, "f")
          }
          get specularRoughnessTexture() {
            return (0, bs.b)(this, Fs, "f")
          }
          set specularRoughnessTexture(ss) {
            (0, bs.d)(this, Fs, ss, "f")
          }
          get specularRoughnessAnisotropy() {
            return (0, bs.b)(this, is, "f")
          }
          set specularRoughnessAnisotropy(ss) {
            (0, bs.d)(this, is, ss, "f")
          }
          get specularRoughnessAnisotropyTexture() {
            return (0, bs.b)(this, Os, "f")
          }
          set specularRoughnessAnisotropyTexture(ss) {
            (0, bs.d)(this, Os, ss, "f")
          }
          get specularIor() {
            return (0, bs.b)(this, ps, "f")
          }
          set specularIor(ss) {
            (0, bs.d)(this, ps, ss, "f")
          }
          get transmissionWeight() {
            return (0, bs.b)(this, us, "f")
          }
          set transmissionWeight(ss) {
            (0, bs.d)(this, us, ss, "f")
          }
          get transmissionWeightTexture() {
            return (0, bs.b)(this, gs, "f")
          }
          set transmissionWeightTexture(ss) {
            (0, bs.d)(this, gs, ss, "f")
          }
          get transmissionColor() {
            return (0, bs.b)(this, es, "f")
          }
          set transmissionColor(ss) {
            (0, bs.d)(this, es, ss, "f")
          }
          get transmissionColorTexture() {
            return (0, bs.b)(this, Rs, "f")
          }
          set transmissionColorTexture(ss) {
            (0, bs.d)(this, Rs, ss, "f")
          }
          get transmissionDepth() {
            return (0, bs.b)(this, Ss, "f")
          }
          set transmissionDepth(ss) {
            (0, bs.d)(this, Ss, ss, "f")
          }
          get transmissionDepthTexture() {
            return (0, bs.b)(this, Us, "f")
          }
          set transmissionDepthTexture(ss) {
            (0, bs.d)(this, Us, ss, "f")
          }
          get transmissionScatter() {
            return (0, bs.b)(this, Ts, "f")
          }
          set transmissionScatter(ss) {
            (0, bs.d)(this, Ts, ss, "f")
          }
          get transmissionScatterTexture() {
            return (0, bs.b)(this, ys, "f")
          }
          set transmissionScatterTexture(ss) {
            (0, bs.d)(this, ys, ss, "f")
          }
          get transmissionScatterAnisotropy() {
            return (0, bs.b)(this, Zs, "f")
          }
          set transmissionScatterAnisotropy(ss) {
            (0, bs.d)(this, Zs, ss, "f")
          }
          get transmissionDispersionScale() {
            return (0, bs.b)(this, zs, "f")
          }
          set transmissionDispersionScale(ss) {
            (0, bs.d)(this, zs, ss, "f")
          }
          get transmissionDispersionScaleTexture() {
            return (0, bs.b)(this, os, "f")
          }
          set transmissionDispersionScaleTexture(ss) {
            (0, bs.d)(this, os, ss, "f")
          }
          get transmissionDispersionAbbeNumber() {
            return (0, bs.b)(this, ms, "f")
          }
          set transmissionDispersionAbbeNumber(ss) {
            (0, bs.d)(this, ms, ss, "f")
          }
          get subsurfaceWeight() {
            return (0, bs.b)(this, Is, "f")
          }
          set subsurfaceWeight(ss) {
            (0, bs.d)(this, Is, ss, "f")
          }
          get subsurfaceWeightTexture() {
            return (0, bs.b)(this, Qs, "f")
          }
          set subsurfaceWeightTexture(ss) {
            (0, bs.d)(this, Qs, ss, "f")
          }
          get subsurfaceColor() {
            return (0, bs.b)(this, ns, "f")
          }
          set subsurfaceColor(ss) {
            (0, bs.d)(this, ns, ss, "f")
          }
          get subsurfaceColorTexture() {
            return (0, bs.b)(this, ts, "f")
          }
          set subsurfaceColorTexture(ss) {
            (0, bs.d)(this, ts, ss, "f")
          }
          get subsurfaceRadius() {
            return (0, bs.b)(this, jj, "f")
          }
          set subsurfaceRadius(ss) {
            (0, bs.d)(this, jj, ss, "f")
          }
          get subsurfaceRadiusScale() {
            return (0, bs.b)(this, dj, "f")
          }
          set subsurfaceRadiusScale(ss) {
            (0, bs.d)(this, dj, ss, "f")
          }
          get subsurfaceRadiusScaleTexture() {
            return (0, bs.b)(this, xj, "f")
          }
          set subsurfaceRadiusScaleTexture(ss) {
            (0, bs.d)(this, xj, ss, "f")
          }
          get subsurfaceScatterAnisotropy() {
            return (0, bs.b)(this, fj, "f")
          }
          set subsurfaceScatterAnisotropy(ss) {
            (0, bs.d)(this, fj, ss, "f")
          }
          get coatWeight() {
            return (0, bs.b)(this, Jj, "f")
          }
          set coatWeight(ss) {
            (0, bs.d)(this, Jj, ss, "f")
          }
          get coatWeightTexture() {
            return (0, bs.b)(this, Bj, "f")
          }
          set coatWeightTexture(ss) {
            (0, bs.d)(this, Bj, ss, "f")
          }
          get coatColor() {
            return (0, bs.b)(this, Gj, "f")
          }
          set coatColor(ss) {
            (0, bs.d)(this, Gj, ss, "f")
          }
          get coatColorTexture() {
            return (0, bs.b)(this, Yj, "f")
          }
          set coatColorTexture(ss) {
            (0, bs.d)(this, Yj, ss, "f")
          }
          get coatRoughness() {
            return (0, bs.b)(this, Xj, "f")
          }
          set coatRoughness(ss) {
            (0, bs.d)(this, Xj, ss, "f")
          }
          get coatRoughnessTexture() {
            return (0, bs.b)(this, rj, "f")
          }
          set coatRoughnessTexture(ss) {
            (0, bs.d)(this, rj, ss, "f")
          }
          get coatRoughnessAnisotropy() {
            return (0, bs.b)(this, Ej, "f")
          }
          set coatRoughnessAnisotropy(ss) {
            (0, bs.d)(this, Ej, ss, "f")
          }
          get coatRoughnessAnisotropyTexture() {
            return (0, bs.b)(this, Lj, "f")
          }
          set coatRoughnessAnisotropyTexture(ss) {
            (0, bs.d)(this, Lj, ss, "f")
          }
          get coatIor() {
            return (0, bs.b)(this, Vj, "f")
          }
          set coatIor(ss) {
            (0, bs.d)(this, Vj, ss, "f")
          }
          get coatDarkening() {
            return (0, bs.b)(this, Fj, "f")
          }
          set coatDarkening(ss) {
            (0, bs.d)(this, Fj, ss, "f")
          }
          get coatDarkeningTexture() {
            return (0, bs.b)(this, ij, "f")
          }
          set coatDarkeningTexture(ss) {
            (0, bs.d)(this, ij, ss, "f")
          }
          get fuzzWeight() {
            return (0, bs.b)(this, Oj, "f")
          }
          set fuzzWeight(ss) {
            (0, bs.d)(this, Oj, ss, "f")
          }
          get fuzzWeightTexture() {
            return (0, bs.b)(this, pj, "f")
          }
          set fuzzWeightTexture(ss) {
            (0, bs.d)(this, pj, ss, "f")
          }
          get fuzzColor() {
            return (0, bs.b)(this, uj, "f")
          }
          set fuzzColor(ss) {
            (0, bs.d)(this, uj, ss, "f")
          }
          get fuzzColorTexture() {
            return (0, bs.b)(this, gj, "f")
          }
          set fuzzColorTexture(ss) {
            (0, bs.d)(this, gj, ss, "f")
          }
          get fuzzRoughness() {
            return (0, bs.b)(this, ej, "f")
          }
          set fuzzRoughness(ss) {
            (0, bs.d)(this, ej, ss, "f")
          }
          get fuzzRoughnessTexture() {
            return (0, bs.b)(this, bj, "f")
          }
          set fuzzRoughnessTexture(ss) {
            (0, bs.d)(this, bj, ss, "f")
          }
          get geometryThinWalled() {
            return (0, bs.b)(this, Wj, "f")
          }
          set geometryThinWalled(ss) {
            (0, bs.d)(this, Wj, ss, "f")
          }
          get geometryNormalTexture() {
            return (0, bs.b)(this, cj, "f")
          }
          set geometryNormalTexture(ss) {
            (0, bs.d)(this, cj, ss, "f")
          }
          get geometryTangent() {
            return (0, bs.b)(this, Hj, "f")
          }
          set geometryTangent(ss) {
            (0, bs.d)(this, Hj, ss, "f")
          }
          get geometryTangentAngle() {
            return Math.atan2(this.geometryTangent.y, this.geometryTangent.x)
          }
          set geometryTangentAngle(ss) {
            this.geometryTangent = new as.m(Math.cos(ss), Math.sin(ss))
          }
          get geometryTangentTexture() {
            return (0, bs.b)(this, vj, "f")
          }
          set geometryTangentTexture(ss) {
            (0, bs.d)(this, vj, ss, "f")
          }
          get geometryCoatNormalTexture() {
            return (0, bs.b)(this, Uj, "f")
          }
          set geometryCoatNormalTexture(ss) {
            (0, bs.d)(this, Uj, ss, "f")
          }
          get geometryCoatTangent() {
            return (0, bs.b)(this, Tj, "f")
          }
          set geometryCoatTangent(ss) {
            (0, bs.d)(this, Tj, ss, "f")
          }
          get geometryCoatTangentAngle() {
            return Math.atan2(this.geometryCoatTangent.y, this.geometryCoatTangent.x)
          }
          set geometryCoatTangentAngle(ss) {
            this.geometryCoatTangent = new as.m(Math.cos(ss), Math.sin(ss))
          }
          get geometryCoatTangentTexture() {
            return (0, bs.b)(this, yj, "f")
          }
          set geometryCoatTangentTexture(ss) {
            (0, bs.d)(this, yj, ss, "f")
          }
          get geometryOpacity() {
            return (0, bs.b)(this, Zj, "f")
          }
          set geometryOpacity(ss) {
            (0, bs.d)(this, Zj, ss, "f")
          }
          get geometryOpacityTexture() {
            return (0, bs.b)(this, Cj, "f")
          }
          set geometryOpacityTexture(ss) {
            (0, bs.d)(this, Cj, ss, "f")
          }
          get geometryThickness() {
            return (0, bs.b)(this, Aj, "f")
          }
          set geometryThickness(ss) {
            (0, bs.d)(this, Aj, ss, "f")
          }
          get geometryThicknessTexture() {
            return (0, bs.b)(this, zj, "f")
          }
          set geometryThicknessTexture(ss) {
            (0, bs.d)(this, zj, ss, "f")
          }
          get emissionLuminance() {
            return (0, bs.b)(this, aj, "f")
          }
          set emissionLuminance(ss) {
            (0, bs.d)(this, aj, ss, "f")
          }
          get emissionColor() {
            return (0, bs.b)(this, lj, "f")
          }
          set emissionColor(ss) {
            (0, bs.d)(this, lj, ss, "f")
          }
          get emissionColorTexture() {
            return (0, bs.b)(this, mj, "f")
          }
          set emissionColorTexture(ss) {
            (0, bs.d)(this, mj, ss, "f")
          }
          get thinFilmWeight() {
            return (0, bs.b)(this, Qj, "f")
          }
          set thinFilmWeight(ss) {
            (0, bs.d)(this, Qj, ss, "f")
          }
          get thinFilmWeightTexture() {
            return (0, bs.b)(this, Mj, "f")
          }
          set thinFilmWeightTexture(ss) {
            (0, bs.d)(this, Mj, ss, "f")
          }
          get thinFilmThickness() {
            return (0, bs.b)(this, tj, "f")
          }
          set thinFilmThickness(ss) {
            (0, bs.d)(this, tj, ss, "f")
          }
          get thinFilmThicknessMin() {
            return (0, bs.b)(this, sd, "f")
          }
          set thinFilmThicknessMin(ss) {
            (0, bs.d)(this, sd, ss, "f")
          }
          get thinFilmThicknessTexture() {
            return (0, bs.b)(this, jd, "f")
          }
          set thinFilmThicknessTexture(ss) {
            (0, bs.d)(this, jd, ss, "f")
          }
          get thinFilmIor() {
            return (0, bs.b)(this, dd, "f")
          }
          set thinFilmIor(ss) {
            (0, bs.d)(this, dd, ss, "f")
          }
          get ambientOcclusionTexture() {
            return (0, bs.b)(this, xd, "f")
          }
          set ambientOcclusionTexture(ss) {
            (0, bs.d)(this, xd, ss, "f")
          }
          get sssQuality() {
            return this._sssQuality
          }
          set sssQuality(ss) {
            this._sssQuality !== ss && (this._sssQuality = ss, this.MJs(1))
          }
          get sssIrradianceTexture() {
            return this._sssIrradianceTexture
          }
          set sssIrradianceTexture(ss) {
            this._sssIrradianceTexture !== ss && (this._sssIrradianceTexture = ss, this._markAllSubMeshesAsTexturesDirty())
          }
          get sssDepthTexture() {
            return this._sssDepthTexture
          }
          set sssDepthTexture(ss) {
            this._sssDepthTexture !== ss && (this._sssDepthTexture = ss, this._markAllSubMeshesAsTexturesDirty())
          }
          get directIntensity() {
            return (0, bs.b)(this, fd, "f")
          }
          set directIntensity(ss) {
            (0, bs.d)(this, fd, ss, "f")
          }
          get environmentIntensity() {
            return (0, bs.b)(this, Jd, "f")
          }
          set environmentIntensity(ss) {
            (0, bs.d)(this, Jd, ss, "f")
          }
          get useSpecularWeightFromTextureAlpha() {
            return (0, bs.b)(this, Bd, "f")
          }
          set useSpecularWeightFromTextureAlpha(ss) {
            (0, bs.d)(this, Bd, ss, "f")
          }
          get forceAlphaTest() {
            return (0, bs.b)(this, Gd, "f")
          }
          set forceAlphaTest(ss) {
            (0, bs.d)(this, Gd, ss, "f")
          }
          get alphaCutOff() {
            return (0, bs.b)(this, Yd, "f")
          }
          set alphaCutOff(ss) {
            (0, bs.d)(this, Yd, ss, "f")
          }
          get useAmbientOcclusionFromMetallicTextureRed() {
            return (0, bs.b)(this, Xd, "f")
          }
          set useAmbientOcclusionFromMetallicTextureRed(ss) {
            (0, bs.d)(this, Xd, ss, "f")
          }
          get useAmbientInGrayScale() {
            return (0, bs.b)(this, rd, "f")
          }
          set useAmbientInGrayScale(ss) {
            (0, bs.d)(this, rd, ss, "f")
          }
          get hasTransparency() {
            return this.subsurfaceWeight > 0 || this.transmissionWeight > 0
          }
          get hasScattering() {
            return this.transmissionWeight > 0 && this.transmissionDepth > 0 && !this.transmissionScatter.equals(Ps.c.BlackReadOnly) || this.subsurfaceWeight > 0
          }
          get usePhysicalLightFalloff() {
            return this._lightFalloff === Gs.d.LIGHTFALLOFF_PHYSICAL
          }
          set usePhysicalLightFalloff(ss) {
            ss !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = ss ? Gs.d.LIGHTFALLOFF_PHYSICAL : Gs.d.LIGHTFALLOFF_STANDARD)
          }
          get useGLTFLightFalloff() {
            return this._lightFalloff === Gs.d.LIGHTFALLOFF_GLTF
          }
          set useGLTFLightFalloff(ss) {
            ss !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = ss ? Gs.d.LIGHTFALLOFF_GLTF : Gs.d.LIGHTFALLOFF_STANDARD)
          }
          get useObjectSpaceNormalMap() {
            return (0, bs.b)(this, Ed, "f")
          }
          set useObjectSpaceNormalMap(ss) {
            (0, bs.d)(this, Ed, ss, "f")
          }
          get useParallax() {
            return (0, bs.b)(this, qd, "f")
          }
          set useParallax(ss) {
            (0, bs.d)(this, qd, ss, "f")
          }
          get useParallaxOcclusion() {
            return (0, bs.b)(this, Nd, "f")
          }
          set useParallaxOcclusion(ss) {
            (0, bs.d)(this, Nd, ss, "f")
          }
          get parallaxScaleBias() {
            return (0, bs.b)(this, Kd, "f")
          }
          set parallaxScaleBias(ss) {
            (0, bs.d)(this, Kd, ss, "f")
          }
          get disableLighting() {
            return (0, bs.b)(this, wd, "f")
          }
          set disableLighting(ss) {
            (0, bs.d)(this, wd, ss, "f")
          }
          get forceIrradianceInFragment() {
            return (0, bs.b)(this, Ld, "f")
          }
          set forceIrradianceInFragment(ss) {
            (0, bs.d)(this, Ld, ss, "f")
          }
          get maxSimultaneousLights() {
            return (0, bs.b)(this, Vd, "f")
          }
          set maxSimultaneousLights(ss) {
            (0, bs.d)(this, Vd, ss, "f")
          }
          get invertNormalMapX() {
            return (0, bs.b)(this, Fd, "f")
          }
          set invertNormalMapX(ss) {
            (0, bs.d)(this, Fd, ss, "f")
          }
          get invertNormalMapY() {
            return (0, bs.b)(this, Od, "f")
          }
          set invertNormalMapY(ss) {
            (0, bs.d)(this, Od, ss, "f")
          }
          get twoSidedLighting() {
            return (0, bs.b)(this, pd, "f")
          }
          set twoSidedLighting(ss) {
            (0, bs.d)(this, pd, ss, "f")
          }
          get useAlphaFresnel() {
            return (0, bs.b)(this, ud, "f")
          }
          set useAlphaFresnel(ss) {
            (0, bs.d)(this, ud, ss, "f")
          }
          get useLinearAlphaFresnel() {
            return (0, bs.b)(this, gd, "f")
          }
          set useLinearAlphaFresnel(ss) {
            (0, bs.d)(this, gd, ss, "f")
          }
          get environmentBRDFTexture() {
            return (0, bs.b)(this, ed, "f")
          }
          set environmentBRDFTexture(ss) {
            (0, bs.d)(this, ed, ss, "f")
          }
          get forceNormalForward() {
            return (0, bs.b)(this, Rd, "f")
          }
          set forceNormalForward(ss) {
            (0, bs.d)(this, Rd, ss, "f")
          }
          get enableSpecularAntiAliasing() {
            return (0, bs.b)(this, Sd, "f")
          }
          set enableSpecularAntiAliasing(ss) {
            (0, bs.d)(this, Sd, ss, "f")
          }
          get useHorizonOcclusion() {
            return (0, bs.b)(this, bd, "f")
          }
          set useHorizonOcclusion(ss) {
            (0, bs.d)(this, bd, ss, "f")
          }
          get useRadianceOcclusion() {
            return (0, bs.b)(this, Wd, "f")
          }
          set useRadianceOcclusion(ss) {
            (0, bs.d)(this, Wd, ss, "f")
          }
          get unlit() {
            return (0, bs.b)(this, cd, "f")
          }
          set unlit(ss) {
            (0, bs.d)(this, cd, ss, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, bs.b)(this, Hd, "f")
          }
          set applyDecalMapAfterDetailMap(ss) {
            (0, bs.d)(this, Hd, ss, "f")
          }
          get backgroundRefractionTexture() {
            return this._backgroundRefractionTexture
          }
          set backgroundRefractionTexture(ss) {
            this._backgroundRefractionTexture = ss, this._markAllSubMeshesAsTexturesDirty()
          }
          get refractionHighQualityBlur() {
            return this._refractionHighQualityBlur
          }
          set refractionHighQualityBlur(ss) {
            this._refractionHighQualityBlur !== ss && (this._refractionHighQualityBlur = ss, this.MJs(1))
          }
          get realTimeFiltering() {
            return this._realTimeFiltering
          }
          set realTimeFiltering(ss) {
            this._realTimeFiltering = ss, this.MJs(1)
          }
          get realTimeFilteringQuality() {
            return this._realTimeFilteringQuality
          }
          set realTimeFilteringQuality(ss) {
            this._realTimeFilteringQuality = ss, this.MJs(1)
          }
          get fuzzSampleNumber() {
            return this._fuzzSampleNumber
          }
          set fuzzSampleNumber(ss) {
            this._fuzzSampleNumber = ss, this.MJs(1)
          }
          get canRenderToMRT() {
            return !0
          }
          get debugMode() {
            return (0, bs.b)(this, vd, "f")
          }
          set debugMode(ss) {
            (0, bs.d)(this, vd, ss, "f")
          }
          constructor(xs, Ws) {
            super(xs, Ws, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || ss.ForceGLSL), ds.set(this, ((0, bs.l)(this, Af), (0, bs.l)(this, zf, void 0))), this._baseWeight = ((0, bs.l)(this, af), new Pj("base_weight", 1, "vBaseWeight", 1)), fs.set(this, (0, bs.l)(this, lf, void 0)), this._baseWeightTexture = ((0, bs.l)(this, of), new nj("base_weight", "baseWeight", "BASE_WEIGHT")), Bs.set(this, (0, bs.l)(this, mf, void 0)), this._baseColor = ((0, bs.l)(this, If), new Pj("base_color", Ps.c.White(), "vBaseColor", 4)), Ys.set(this, (0, bs.l)(this, Qf, void 0)), this._baseColorTexture = ((0, bs.l)(this, kf), new nj("base_color", "baseColor", "BASE_COLOR")), Xs.set(this, (0, bs.l)(this, Pf, void 0)), this._baseDiffuseRoughness = ((0, bs.l)(this, nf), new Pj("base_diffuse_roughness", 0, "vBaseDiffuseRoughness", 1)), rs.set(this, (0, bs.l)(this, Mf, void 0)), this._baseDiffuseRoughnessTexture = ((0, bs.l)(this, tf), new nj("base_diffuse_roughness", "baseDiffuseRoughness", "BASE_DIFFUSE_ROUGHNESS")), Es.set(this, (0, bs.l)(this, hf, void 0)), this._baseMetalness = ((0, bs.l)(this, Df), new Pj("base_metalness", 0, "vReflectanceInfo", 4, 0)), qs.set(this, (0, bs.l)(this, sJ, void 0)), this._baseMetalnessTexture = ((0, bs.l)(this, jJ), new nj("base_metalness", "baseMetalness", "BASE_METALNESS")), Ns.set(this, (0, bs.l)(this, dJ, void 0)), this._specularWeight = ((0, bs.l)(this, xJ), new Pj("specular_weight", 1, "vReflectanceInfo", 4, 3)), Ks.set(this, (0, bs.l)(this, fJ, void 0)), this._specularWeightTexture = ((0, bs.l)(this, JJ), new nj("specular_weight", "specularWeight", "SPECULAR_WEIGHT")), ws.set(this, (0, bs.l)(this, BJ, void 0)), this._specularColor = ((0, bs.l)(this, GJ), new Pj("specular_color", Ps.c.White(), "vSpecularColor", 4)), Ls.set(this, (0, bs.l)(this, YJ, void 0)), this._specularColorTexture = ((0, bs.l)(this, XJ), new nj("specular_color", "specularColor", "SPECULAR_COLOR")), Vs.set(this, (0, bs.l)(this, rJ, void 0)), this._specularRoughness = ((0, bs.l)(this, EJ), new Pj("specular_roughness", .3, "vReflectanceInfo", 4, 1)), Fs.set(this, (0, bs.l)(this, qJ, void 0)), this._specularRoughnessTexture = ((0, bs.l)(this, NJ), new nj("specular_roughness", "specularRoughness", "SPECULAR_ROUGHNESS")), is.set(this, (0, bs.l)(this, KJ, void 0)), this._specularRoughnessAnisotropy = ((0, bs.l)(this, wJ), new Pj("specular_roughness_anisotropy", 0, "vSpecularAnisotropy", 3, 2)), Os.set(this, (0, bs.l)(this, LJ, void 0)), this._specularRoughnessAnisotropyTexture = ((0, bs.l)(this, VJ), new nj("specular_roughness_anisotropy", "specularRoughnessAnisotropy", "SPECULAR_ROUGHNESS_ANISOTROPY")), ps.set(this, (0, bs.l)(this, FJ, void 0)), this._specularIor = ((0, bs.l)(this, iJ), new Pj("specular_ior", 1.5, "vReflectanceInfo", 4, 2)), us.set(this, (0, bs.l)(this, OJ, void 0)), this._transmissionWeight = ((0, bs.l)(this, pJ), new Pj("transmission_weight", 0, "vTransmissionWeight", 1)), gs.set(this, (0, bs.l)(this, uJ, void 0)), this._transmissionWeightTexture = ((0, bs.l)(this, gJ), new nj("transmission_weight", "transmissionWeight", "TRANSMISSION_WEIGHT")), es.set(this, (0, bs.l)(this, eJ, void 0)), this._transmissionColor = ((0, bs.l)(this, RJ), new Pj("transmission_color", Ps.c.White(), "vTransmissionColor", 3, 0)), Rs.set(this, (0, bs.l)(this, SJ, void 0)), this._transmissionColorTexture = ((0, bs.l)(this, bJ), new nj("transmission_color", "transmissionColor", "TRANSMISSION_COLOR")), Ss.set(this, (0, bs.l)(this, WJ, void 0)), this._transmissionDepth = ((0, bs.l)(this, cJ), new Pj("transmission_depth", 0, "vTransmissionDepth", 1, 0)), Us.set(this, (0, bs.l)(this, HJ, void 0)), this._transmissionDepthTexture = ((0, bs.l)(this, vJ), new nj("transmission_depth", "transmissionDepth", "TRANSMISSION_DEPTH")), Ts.set(this, (0, bs.l)(this, UJ, void 0)), this._transmissionScatter = ((0, bs.l)(this, TJ), new Pj("transmission_scatter", Ps.c.Black(), "vTransmissionScatter", 3, 0)), ys.set(this, (0, bs.l)(this, yJ, void 0)), this._transmissionScatterTexture = ((0, bs.l)(this, ZJ), new nj("transmission_scatter", "transmissionScatter", "TRANSMISSION_SCATTER")), Zs.set(this, (0, bs.l)(this, CJ, void 0)), this._transmissionScatterAnisotropy = ((0, bs.l)(this, AJ), new Pj("transmission_scatter_anisotropy", 0, "vTransmissionScatterAnisotropy", 1, 0)), zs.set(this, (0, bs.l)(this, zJ, void 0)), this._transmissionDispersionScale = ((0, bs.l)(this, aJ), new Pj("transmission_dispersion_scale", 0, "vTransmissionDispersionScale", 1, 0)), os.set(this, (0, bs.l)(this, lJ, void 0)), this._transmissionDispersionScaleTexture = ((0, bs.l)(this, oJ), new nj("transmission_dispersion_scale", "transmissionDispersionScale", "TRANSMISSION_DISPERSION_SCALE")), ms.set(this, (0, bs.l)(this, mJ, void 0)), this._transmissionDispersionAbbeNumber = ((0, bs.l)(this, IJ), new Pj("transmission_dispersion_abbe_number", 20, "vTransmissionDispersionAbbeNumber", 1, 0)), Is.set(this, (0, bs.l)(this, QJ, void 0)), this._subsurfaceWeight = ((0, bs.l)(this, kJ), new Pj("subsurface_weight", 0, "vSubsurfaceWeight", 1, 0, "SUBSURFACE_SLAB")), Qs.set(this, (0, bs.l)(this, PJ, void 0)), this._subsurfaceWeightTexture = ((0, bs.l)(this, nJ), new nj("subsurface_weight", "subsurfaceWeight", "SUBSURFACE_WEIGHT")), ns.set(this, (0, bs.l)(this, MJ, void 0)), this._subsurfaceColor = ((0, bs.l)(this, tJ), new Pj("subsurface_color", new Ps.c(.8, .8, .8), "vSubsurfaceColor", 3, 0, "SUBSURFACE_SLAB")), ts.set(this, (0, bs.l)(this, hJ, void 0)), this._subsurfaceColorTexture = ((0, bs.l)(this, DJ), new nj("subsurface_color", "subsurfaceColor", "SUBSURFACE_COLOR")), jj.set(this, (0, bs.l)(this, sB, void 0)), this._subsurfaceRadius = ((0, bs.l)(this, jB), new Pj("subsurface_radius", .1, "vSubsurfaceRadius", 1, 0, "SUBSURFACE_SLAB")), dj.set(this, (0, bs.l)(this, dB, void 0)), this._subsurfaceRadiusScale = ((0, bs.l)(this, xB), new Pj("subsurface_radius_scale", new Ps.c(1, .5, .25), "vSubsurfaceRadiusScale", 3, 0, "SUBSURFACE_SLAB")), xj.set(this, (0, bs.l)(this, fB, void 0)), this._subsurfaceRadiusScaleTexture = ((0, bs.l)(this, JB), new nj("subsurface_radius_scale", "subsurfaceRadiusScale", "SUBSURFACE_RADIUS_SCALE")), fj.set(this, (0, bs.l)(this, BB, void 0)), this._subsurfaceScatterAnisotropy = ((0, bs.l)(this, GB), new Pj("subsurface_scatter_anisotropy", 0, "vSubsurfaceScatterAnisotropy", 1, 0, "SUBSURFACE_SLAB")), Jj.set(this, (0, bs.l)(this, YB, void 0)), this._coatWeight = ((0, bs.l)(this, XB), new Pj("coat_weight", 0, "vCoatWeight", 1, 0)), Bj.set(this, (0, bs.l)(this, rB, void 0)), this._coatWeightTexture = ((0, bs.l)(this, EB), new nj("coat_weight", "coatWeight", "COAT_WEIGHT")), Gj.set(this, (0, bs.l)(this, qB, void 0)), this._coatColor = ((0, bs.l)(this, NB), new Pj("coat_color", Ps.c.White(), "vCoatColor", 3, 0)), Yj.set(this, (0, bs.l)(this, KB, void 0)), this._coatColorTexture = ((0, bs.l)(this, wB), new nj("coat_color", "coatColor", "COAT_COLOR")), Xj.set(this, (0, bs.l)(this, LB, void 0)), this._coatRoughness = ((0, bs.l)(this, VB), new Pj("coat_roughness", 0, "vCoatRoughness", 1, 0)), rj.set(this, (0, bs.l)(this, FB, void 0)), this._coatRoughnessTexture = ((0, bs.l)(this, iB), new nj("coat_roughness", "coatRoughness", "COAT_ROUGHNESS")), Ej.set(this, (0, bs.l)(this, OB, void 0)), this._coatRoughnessAnisotropy = ((0, bs.l)(this, pB), new Pj("coat_roughness_anisotropy", 0, "vCoatRoughnessAnisotropy", 1)), Lj.set(this, (0, bs.l)(this, uB, void 0)), this._coatRoughnessAnisotropyTexture = ((0, bs.l)(this, gB), new nj("coat_roughness_anisotropy", "coatRoughnessAnisotropy", "COAT_ROUGHNESS_ANISOTROPY")), Vj.set(this, (0, bs.l)(this, eB, void 0)), this._coatIor = ((0, bs.l)(this, RB), new Pj("coat_ior", 1.5, "vCoatIor", 1, 0)), Fj.set(this, (0, bs.l)(this, SB, void 0)), this._coatDarkening = ((0, bs.l)(this, bB), new Pj("coat_darkening", 1, "vCoatDarkening", 1, 0)), ij.set(this, (0, bs.l)(this, WB, void 0)), this._coatDarkeningTexture = ((0, bs.l)(this, cB), new nj("coat_darkening", "coatDarkening", "COAT_DARKENING")), this.useCoatRoughnessFromWeightTexture = !1, Oj.set(this, (0, bs.l)(this, HB, void 0)), this._fuzzWeight = ((0, bs.l)(this, vB), new Pj("fuzz_weight", 0, "vFuzzWeight", 1, 0)), pj.set(this, (0, bs.l)(this, UB, void 0)), this._fuzzWeightTexture = ((0, bs.l)(this, TB), new nj("fuzz_weight", "fuzzWeight", "FUZZ_WEIGHT")), uj.set(this, (0, bs.l)(this, yB, void 0)), this._fuzzColor = ((0, bs.l)(this, ZB), new Pj("fuzz_color", Ps.c.White(), "vFuzzColor", 3, 0)), gj.set(this, (0, bs.l)(this, CB, void 0)), this._fuzzColorTexture = ((0, bs.l)(this, AB), new nj("fuzz_color", "fuzzColor", "FUZZ_COLOR")), ej.set(this, (0, bs.l)(this, zB, void 0)), this._fuzzRoughness = ((0, bs.l)(this, aB), new Pj("fuzz_roughness", .5, "vFuzzRoughness", 1, 0)), bj.set(this, (0, bs.l)(this, lB, void 0)), this._fuzzRoughnessTexture = ((0, bs.l)(this, oB), new nj("fuzz_roughness", "fuzzRoughness", "FUZZ_ROUGHNESS")), Wj.set(this, (0, bs.l)(this, mB, void 0)), this._geometryThinWalled = ((0, bs.l)(this, IB), new Pj("geometry_thin_walled", 0, "vGeometryThinWalled", 1, 0)), cj.set(this, (0, bs.l)(this, QB, void 0)), this._geometryNormalTexture = ((0, bs.l)(this, kB), new nj("geometry_normal", "geometryNormal", "GEOMETRY_NORMAL")), Hj.set(this, (0, bs.l)(this, PB, void 0)), this._geometryTangent = ((0, bs.l)(this, nB), new Pj("geometry_tangent", new as.m(1, 0), "vSpecularAnisotropy", 3, 0)), vj.set(this, (0, bs.l)(this, MB, void 0)), this._geometryTangentTexture = ((0, bs.l)(this, tB), new nj("geometry_tangent", "geometryTangent", "GEOMETRY_TANGENT")), Uj.set(this, (0, bs.l)(this, hB, void 0)), this._geometryCoatNormalTexture = ((0, bs.l)(this, DB), new nj("geometry_coat_normal", "geometryCoatNormal", "GEOMETRY_COAT_NORMAL")), Tj.set(this, (0, bs.l)(this, sG, void 0)), this._geometryCoatTangent = ((0, bs.l)(this, jG), new Pj("geometry_coat_tangent", new as.m(1, 0), "vGeometryCoatTangent", 2, 0)), yj.set(this, (0, bs.l)(this, dG, void 0)), this._geometryCoatTangentTexture = ((0, bs.l)(this, xG), new nj("geometry_coat_tangent", "geometryCoatTangent", "GEOMETRY_COAT_TANGENT")), Zj.set(this, (0, bs.l)(this, fG, void 0)), this._geometryOpacity = ((0, bs.l)(this, JG), new Pj("geometry_opacity", 1, "vBaseColor", 4, 3)), Cj.set(this, (0, bs.l)(this, BG, void 0)), this._geometryOpacityTexture = ((0, bs.l)(this, GG), new nj("geometry_opacity", "geometryOpacity", "GEOMETRY_OPACITY")), Aj.set(this, (0, bs.l)(this, YG, void 0)), this._geometryThickness = ((0, bs.l)(this, XG), new Pj("geometry_thickness", 0, "vGeometryThickness", 1, 0)), zj.set(this, (0, bs.l)(this, rG, void 0)), this._geometryThicknessTexture = ((0, bs.l)(this, EG), new nj("geometry_thickness", "geometryThickness", "GEOMETRY_THICKNESS")), aj.set(this, (0, bs.l)(this, qG, void 0)), this._emissionLuminance = ((0, bs.l)(this, NG), new Pj("emission_luminance", 1, "vLightingIntensity", 4, 1)), lj.set(this, (0, bs.l)(this, KG, void 0)), this._emissionColor = ((0, bs.l)(this, wG), new Pj("emission_color", Ps.c.Black(), "vEmissionColor", 3)), mj.set(this, (0, bs.l)(this, LG, void 0)), this._emissionColorTexture = ((0, bs.l)(this, VG), new nj("emission_color", "emissionColor", "EMISSION_COLOR")), Qj.set(this, (0, bs.l)(this, FG, void 0)), this._thinFilmWeight = ((0, bs.l)(this, iG), new Pj("thin_film_weight", 0, "vThinFilmWeight", 1, 0)), Mj.set(this, (0, bs.l)(this, OG, void 0)), this._thinFilmWeightTexture = ((0, bs.l)(this, pG), new nj("thin_film_weight", "thinFilmWeight", "THIN_FILM_WEIGHT")), tj.set(this, (0, bs.l)(this, uG, void 0)), this._thinFilmThickness = ((0, bs.l)(this, gG), new Pj("thin_film_thickness", .5, "vThinFilmThickness", 2, 0)), sd.set(this, (0, bs.l)(this, eG, void 0)), this._thinFilmThicknessMin = ((0, bs.l)(this, RG), new Pj("thin_film_thickness_min", 0, "vThinFilmThickness", 2, 1)), jd.set(this, (0, bs.l)(this, SG, void 0)), this._thinFilmThicknessTexture = ((0, bs.l)(this, bG), new nj("thin_film_thickness", "thinFilmThickness", "THIN_FILM_THICKNESS")), dd.set(this, (0, bs.l)(this, WG, void 0)), this._thinFilmIor = ((0, bs.l)(this, cG), new Pj("thin_film_ior", 1.4, "vThinFilmIor", 1, 0)), xd.set(this, (0, bs.l)(this, HG, void 0)), this._ambientOcclusionTexture = ((0, bs.l)(this, vG), new nj("ambient_occlusion", "ambientOcclusion", "AMBIENT_OCCLUSION")), this._sssQuality = ss.SSS_QUALITY_MEDIUM, this._sssIrradianceTexture = null, this._sssDepthTexture = null, this._uniformsList = {}, this._uniformsArray = [], this._samplersList = {}, this._samplerDefines = {}, fd.set(this, (0, bs.l)(this, UG, 1)), Jd.set(this, ((0, bs.l)(this, TG), (0, bs.l)(this, yG, 1))), Bd.set(this, ((0, bs.l)(this, ZG), (0, bs.l)(this, CG, !1))), Gd.set(this, ((0, bs.l)(this, AG), (0, bs.l)(this, zG, !1))), Yd.set(this, ((0, bs.l)(this, aG), (0, bs.l)(this, lG, .4))), Xd.set(this, ((0, bs.l)(this, oG), (0, bs.l)(this, mG, !1))), rd.set(this, ((0, bs.l)(this, IG), (0, bs.l)(this, QG, !1))), Ed.set(this, ((0, bs.l)(this, kG), (0, bs.l)(this, PG, !1))), qd.set(this, ((0, bs.l)(this, nG), (0, bs.l)(this, MG, !1))), Nd.set(this, ((0, bs.l)(this, tG), (0, bs.l)(this, hG, !1))), Kd.set(this, ((0, bs.l)(this, DG), (0, bs.l)(this, sY, .05))), wd.set(this, ((0, bs.l)(this, jY), (0, bs.l)(this, dY, !1))), Ld.set(this, ((0, bs.l)(this, xY), (0, bs.l)(this, fY, !1))), Vd.set(this, ((0, bs.l)(this, JY), (0, bs.l)(this, BY, 4))), Fd.set(this, ((0, bs.l)(this, GY), (0, bs.l)(this, YY, !1))), Od.set(this, ((0, bs.l)(this, XY), (0, bs.l)(this, rY, !1))), pd.set(this, ((0, bs.l)(this, EY), (0, bs.l)(this, qY, !1))), ud.set(this, ((0, bs.l)(this, NY), (0, bs.l)(this, KY, !1))), gd.set(this, ((0, bs.l)(this, wY), (0, bs.l)(this, LY, !1))), ed.set(this, ((0, bs.l)(this, VY), (0, bs.l)(this, FY, null))), Rd.set(this, ((0, bs.l)(this, iY), (0, bs.l)(this, OY, !1))), Sd.set(this, ((0, bs.l)(this, pY), (0, bs.l)(this, uY, !1))), bd.set(this, ((0, bs.l)(this, gY), (0, bs.l)(this, eY, !0))), Wd.set(this, ((0, bs.l)(this, RY), (0, bs.l)(this, SY, !0))), cd.set(this, ((0, bs.l)(this, bY), (0, bs.l)(this, WY, !1))), Hd.set(this, ((0, bs.l)(this, cY), (0, bs.l)(this, HY, !1))), this._lightingInfos = ((0, bs.l)(this, vY), new as.p(this.directIntensity, 1, this.environmentIntensity, 1)), this._radianceTexture = null, this._useSpecularWeightFromAlpha = !1, this._useSpecularWeightFromSpecularColorTexture = !1, this._useSpecularRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessFromGreenChannel = !1, this._useGltfStyleAnisotropy = !1, this._useFuzzRoughnessFromTextureAlpha = !1, this._useSubsurfaceWeightFromTextureAlpha = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromBaseColorTexture = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallicFromMetallicTextureBlue = !1, this._useThinFilmThicknessFromTextureGreen = !1, this._useGeometryThicknessFromGreenChannel = !1, this._lightFalloff = Gs.d.LIGHTFALLOFF_PHYSICAL, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._environmentFuzzBRDFTexture = null, this._backgroundRefractionTexture = null, this._refractionHighQualityBlur = !0, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._fuzzSampleNumber = 4, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new Hs.c(16), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, vd.set(this, (0, bs.l)(this, UY, 0)), this.debugLimit = ((0, bs.l)(this, TY), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this._transparencyMode = Gs.d.MATERIAL_OPAQUE, this.x_() && !this.x_()?.IK().isWebGPU && this.x_().IK().Fw < 2 && cs.d.Error("OpenPBRMaterial: WebGL 2.0 or above is required for this material."), ss._noiseTextures[this.x_().uniqueId] || (ss._noiseTextures[this.x_().uniqueId] = new vs.i(Sj.f.GetAssetUrl("https://assets.babylonjs.com/core/blue_noise/blue_noise_rgb.png"), this.x_(), !1, !0, 1), this.x_().f_.addOnce((() => {
              ss._noiseTextures[this.x_().uniqueId]?.dispose(), delete ss._noiseTextures[this.x_().uniqueId]
            }))), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), hs.b.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget && this._renderTargets.push(this._radianceTexture), hs.b.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget && this._renderTargets.push(this._backgroundRefractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = As(this.x_()), this._environmentFuzzBRDFTexture = Cs(this.x_()), this.prePassConfiguration = new ks.c, this._propertyList = {};
            for (const ss of Object.getOwnPropertyNames(this)) {
              const ds = this[ss];
              ds instanceof Pj && (this._propertyList[ss] = ds)
            }
            Object.keys(this._propertyList).forEach((ss => {
              const ds = this._propertyList[ss];
              let xs = this._uniformsList[ds.targetUniformName];
              xs ? xs.numComponents !== ds.targetUniformComponentNum ? cs.d.Error(`Uniform ${ds.targetUniformName} already exists of size ${xs.numComponents}, but trying to set it to ${ds.targetUniformComponentNum}.`) : xs.requiredDefine !== ds.requiredDefine && (xs.requiredDefine = void 0) : (xs = new kj(ds.targetUniformName, ds.targetUniformComponentNum), xs.requiredDefine = ds.requiredDefine, this._uniformsList[ds.targetUniformName] = xs), "" === xs.firstLinkedKey && (xs.firstLinkedKey = ds.name), xs.linkedProperties[ds.name] = ds
            })), this._uniformsArray = Object.values(this._uniformsList), this._samplersList = {};
            for (const ss of Object.getOwnPropertyNames(this)) {
              const ds = this[ss];
              ds instanceof nj && (this._samplersList[ss] = ds)
            }
            for (const ss in this._samplersList) {
              const ds = this._samplersList[ss].textureDefine;
              this._samplerDefines[ds] = {
                type: "boolean",
                default: !1
              }, this._samplerDefines[ds + "DIRECTUV"] = {
                type: "number",
                default: 0
              }, this._samplerDefines[ds + "_GAMMA"] = {
                type: "boolean",
                default: !1
              }
            }
            this._baseWeight, this._baseWeightTexture, this._baseColor, this._baseColorTexture, this._baseDiffuseRoughness, this._baseDiffuseRoughnessTexture, this._baseMetalness, this._baseMetalnessTexture, this._specularWeight, this._specularWeightTexture, this._specularColor, this._specularColorTexture, this._specularRoughness, this._specularIor, this._specularRoughnessTexture, this._specularRoughnessAnisotropy, this._specularRoughnessAnisotropyTexture, this._transmissionWeight, this._transmissionWeightTexture, this._transmissionColor, this._transmissionColorTexture, this._transmissionDepth, this._transmissionDepthTexture, this._transmissionScatter, this._transmissionScatterTexture, this._transmissionScatterAnisotropy, this._transmissionDispersionScale, this._transmissionDispersionScaleTexture, this._transmissionDispersionAbbeNumber, this._subsurfaceWeight, this._subsurfaceWeightTexture, this._subsurfaceColor, this._subsurfaceColorTexture, this._subsurfaceRadius, this._subsurfaceRadiusScale, this._subsurfaceRadiusScaleTexture, this._subsurfaceScatterAnisotropy, this._coatWeight, this._coatWeightTexture, this._coatColor, this._coatColorTexture, this._coatRoughness, this._coatRoughnessTexture, this._coatRoughnessAnisotropy, this._coatRoughnessAnisotropyTexture, this._coatIor, this._coatDarkening, this._coatDarkeningTexture, this._fuzzWeight, this._fuzzWeightTexture, this._fuzzColor, this._fuzzColorTexture, this._fuzzRoughness, this._fuzzRoughnessTexture, this._geometryThinWalled, this._geometryNormalTexture, this._geometryTangent, this._geometryTangentTexture, this._geometryCoatNormalTexture, this._geometryCoatTangent, this._geometryCoatTangentTexture, this._geometryOpacity, this._geometryOpacityTexture, this._geometryThickness, this._geometryThicknessTexture, this._thinFilmWeight, this._thinFilmWeightTexture, this._thinFilmThickness, this._thinFilmThicknessMin, this._thinFilmThicknessTexture, this._thinFilmIor, this._emissionLuminance, this._emissionColor, this._emissionColorTexture, this._ambientOcclusionTexture
          }
          get hasRenderTargetTextures() {
            return !!(hs.b.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget) || (!!(hs.b.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
          }
          get isPrePassCapable() {
            return !this.disableDepthWrite
          }
          getClassName() {
            return "OpenPBRMaterial"
          }
          get transparencyMode() {
            return this._transparencyMode
          }
          set transparencyMode(ss) {
            this._transparencyMode !== ss && (this._transparencyMode = ss, this._markAllSubMeshesAsTexturesAndMiscDirty())
          }
          _shouldUseAlphaFromBaseColorTexture() {
            return this._hasAlphaChannel() && this._transparencyMode !== Gs.d.MATERIAL_OPAQUE && !this.geometryOpacityTexture
          }
          _hasAlphaChannel() {
            return null != this.baseColorTexture && this.baseColorTexture.hasAlpha && this._useAlphaFromBaseColorTexture || null != this.geometryOpacityTexture
          }
          needAlphaBlending() {
            return this.geometryOpacity < 1 || null != this.geometryOpacityTexture
          }
          needAlphaBlendingForMesh(ss) {
            return this.geometryOpacity < 1 || null != this.geometryOpacityTexture || super.needAlphaBlendingForMesh(ss)
          }
          clone(ds) {
            let xs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const Bs = Rj.b.Clone((() => new ss(ds, this.x_())), this, {
              cloneTexturesOnlyOnce: xs
            });
            return Bs.id = ds, Bs.name = ds, this.stencil.copyTo(Bs.stencil), this._clonePlugins(Bs, fs), Bs
          }
          serialize() {
            const ss = super.serialize();
            return ss.customType = "BABYLON.OpenPBRMaterial", ss
          }
          static Parse(ds, xs, fs) {
            const Bs = Rj.b.Parse((() => new ss(ds.name, xs)), ds, xs, fs);
            return ds.stencil && Bs.stencil.parse(ds.stencil, xs, fs), Gs.d._ParsePlugins(ds, Bs, xs, fs), Bs
          }
          forceCompilation(ss, ds, xs) {
            const fs = {
              clipPlane: !1,
              useInstances: !1,
              ...xs
            };
            this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
            (() => {
              if (this._breakShaderLoadedCheck) return;
              const xs = new hj({
                  ...this._eventInfo.defineNames || {},
                  ...this._samplerDefines || {}
                }),
                Bs = this._prepareEffect(ss, ss, xs, void 0, void 0, fs.useInstances, fs.clipPlane);
              this._onEffectCreatedObservable && (Ij.effect = Bs, Ij.subMesh = null, this._onEffectCreatedObservable.notifyObservers(Ij)), Bs.isReady() ? ds && ds(this) : Bs.onCompileObservable.add((() => {
                ds && ds(this)
              }))
            })()
          }
          isReadyForSubMesh(ds, xs, fs) {
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const Bs = xs._drawWrapper;
            if (Bs.effect && this.isFrozen && Bs._wasPreviouslyReady && Bs._wasPreviouslyUsingInstances === fs) return !0;
            xs.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), xs.materialDefines = new hj({
              ...this._eventInfo.defineNames || {},
              ...this._samplerDefines || {}
            }));
            const Gs = xs.materialDefines;
            if (this._isReadyForSubMesh(xs)) return !0;
            const Ys = this.x_(),
              Xs = Ys.IK();
            if (Gs._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, Ys.texturesEnabled)) {
              for (const ss in this._samplersList) {
                const ds = this._samplersList[ss];
                if (ds.value && !ds.value.isReadyOrNotBlocking()) return !1
              }
              const ds = this._getRadianceTexture();
              if (ds && hs.b.ReflectionTextureEnabled) {
                if (!ds.isReadyOrNotBlocking()) return !1;
                if (ds.irradianceTexture) {
                  if (!ds.irradianceTexture.isReadyOrNotBlocking()) return !1
                } else if (!ds.sphericalPolynomial && ds.getInternalTexture()?._sphericalPolynomialPromise) return !1
              }
              if (this._environmentBRDFTexture && hs.b.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1;
              if (this._environmentFuzzBRDFTexture && hs.b.ReflectionTextureEnabled && !this._environmentFuzzBRDFTexture.isReady()) return !1;
              if (this._backgroundRefractionTexture && hs.b.RefractionTextureEnabled && !this._backgroundRefractionTexture.isReadyOrNotBlocking()) return !1;
              if (ss._noiseTextures[Ys.uniqueId] && !ss._noiseTextures[Ys.uniqueId].isReady()) return !1;
              if (this._sssIrradianceTexture && this._sssDepthTexture) {
                if (!this._sssIrradianceTexture.isReady()) return !1;
                if (!this._sssDepthTexture.isReady()) return !1
              }
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = Gs, this._eventInfo.subMesh = xs, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (Gs._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
            if (Gs.AREALIGHTUSED)
              for (let ss = 0; ss < ds.lightSources.length; ss++)
                if (!ds.lightSources[ss]._isReady()) return !1;
            if (Xs.getCaps().standardDerivatives || ds.isVerticesDataPresent(ls.l.NormalKind) || (ds.createNormals(!0), cs.d.Warn("OpenPBRMaterial: Normals have been created for the mesh: " + ds.name)), !(0, sj.e)(Ys, ds, this._maxSimultaneousLights, this._disableLighting)) return !1;
            const rs = xs.effect,
              Es = Gs._areLightsDisposed,
              qs = this._prepareEffect(ds, xs.getRenderingMesh(), Gs, this.onCompiled, this.onError, fs, null);
            let Ns = !1;
            if (qs)
              if (this._onEffectCreatedObservable && (Ij.effect = qs, Ij.subMesh = xs, this._onEffectCreatedObservable.notifyObservers(Ij)), this.allowShaderHotSwapping && rs && !qs.isReady()) {
                if (Gs.markAsUnprocessed(), Ns = this.isFrozen, Es) return Gs._areLightsDisposed = !0, !1
              } else Ys.resetCachedMaterial(), xs.setEffect(qs, Gs, this._materialContext);
            return !(!xs.effect || !xs.effect.isReady()) && (Gs._renderId = Ys.getRenderId(), Bs._wasPreviouslyReady = !Ns, Bs._wasPreviouslyUsingInstances = !!fs, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const ss = this._uniformBuffer;
            ss.addUniform("vTangentSpaceParams", 2), ss.addUniform("vLightingIntensity", 4), ss.addUniform("pointSize", 1), ss.addUniform("vDebugMode", 2), ss.addUniform("renderTargetSize", 2), ss.addUniform("cameraInfo", 4), ss.addUniform("vTextureRepetitionHexTilingParams", 4), ss.addUniform("backgroundRefractionMatrix", 16), ss.addUniform("vBackgroundRefractionInfos", 3), (0, sj.vb)(ss, !0, !0, !0, !0, !0), Object.values(this._uniformsList).forEach((ds => {
              ss.addUniform(ds.name, ds.numComponents)
            })), Object.values(this._samplersList).forEach((ds => {
              ss.addUniform(ds.samplerInfoName, 2), ss.addUniform(ds.samplerMatrixName, 16)
            })), super.buildUniformLayout()
          }
          bindPropertiesForSubMesh(ss, ds, xs, fs) {
            if (0 === this.geometryThickness) ss.updateFloat("vGeometryThickness", 0);
            else {
              fs.getRenderingMesh().getWorldMatrix().decompose(as.k.kK[0]);
              const ds = Math.max(Math.abs(as.k.kK[0].x), Math.abs(as.k.kK[0].y), Math.abs(as.k.kK[0].z));
              ss.updateFloat("vGeometryThickness", this.geometryThickness * ds)
            }
          }
          bindForSubMesh(ds, xs, fs) {
            const Bs = this.x_(),
              Gs = fs.materialDefines;
            if (!Gs) return;
            const Ys = fs.effect;
            if (!Ys) return;
            this._activeEffect = Ys, xs.getMeshUniformBuffer().bindToEffect(Ys, "Mesh"), xs.transferToEffect(ds);
            const Xs = Bs.IK();
            this._uniformBuffer.bindToEffect(Ys, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, Bs, xs, ds, this.isFrozen), wj.b.Bind(Xs.currentRenderPassId, this._activeEffect, xs, ds, this);
            const rs = Bs.activeCamera;
            rs ? this._uniformBuffer.updateFloat4("cameraInfo", rs.minZ, rs.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const Es = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", Es[0], Es[1], Es[2], Es[3]), this._eventInfo.subMesh = fs, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), Gs.OBJECTSPACE_NORMALMAP && (ds.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const qs = this._mustRebind(Bs, Ys, fs, xs.visibility),
              Ns = Xs._features.needToAlwaysBindUniformBuffers;
            (0, sj.i)(xs, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, Nj.b)(this._activeEffect, this._vertexPullingMetadata);
            const Ks = this._uniformBuffer;
            if (qs) {
              this.bindViewProjection(Ys);
              const ds = this._getRadianceTexture();
              if (!Ks.useUbo || !this.isFrozen || !Ks.isSync || fs._drawWrapper._forceRebindOnNextCall) {
                if (Bs.texturesEnabled) {
                  for (const ss in this._samplersList) {
                    const ds = this._samplersList[ss];
                    ds.value && (Ks.updateFloat2(ds.samplerInfoName, ds.value.coordinatesIndex, ds.value.level), (0, sj.H)(ds.value, Ks, ds.samplerPrefix))
                  }(this.geometryNormalTexture || this.geometryCoatNormalTexture) && (Bs._mirroredCameraPosition ? Ks.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : Ks.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, sj.p)(Bs, Gs, Ks, Ps.c.White(), ds, this.realTimeFiltering, !0, !0, !0, !0, !0)
                }
                this.pointsCloud && Ks.updateFloat("pointSize", this.pointSize);
                const ss = this._uniformsArray;
                for (let ds = 0, xs = ss.length; ds < xs; ds++) {
                  const xs = ss[ds];
                  (void 0 === xs.requiredDefine || Gs[xs.requiredDefine]) && (4 === xs.numComponents ? (xs.populateVectorFromLinkedProperties(as.k.Vector4[0]), Ks.updateVector4(xs.name, as.k.Vector4[0])) : 3 === xs.numComponents ? (xs.populateVectorFromLinkedProperties(as.k.kK[0]), Ks.updateVector3(xs.name, as.k.kK[0])) : 2 === xs.numComponents ? (xs.populateVectorFromLinkedProperties(as.k.Vector2[0]), Ks.updateFloat2(xs.name, as.k.Vector2[0].x, as.k.Vector2[0].y)) : 1 === xs.numComponents && Ks.updateFloat(xs.name, xs.linkedProperties[xs.firstLinkedKey].value))
                }
                this._lightingInfos.x = this.directIntensity, this._lightingInfos.y = this.emissionLuminance, this._lightingInfos.z = this.environmentIntensity * Bs.environmentIntensity, this._lightingInfos.w = 1, Ks.updateVector4("vLightingIntensity", this._lightingInfos), Ks.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
              }
              if (Bs.texturesEnabled) {
                for (const ss in this._samplersList) {
                  const ds = this._samplersList[ss];
                  ds.value && Ks.setTexture(ds.samplerName, ds.value)
                }
                if ((0, sj.t)(Bs, Gs, Ks, ds, this.realTimeFiltering), Gs.ENVIRONMENTBRDF && Ks.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), Gs.FUZZENVIRONMENTBRDF && Ks.setTexture("environmentFuzzBrdfSampler", this._environmentFuzzBRDFTexture), Gs.REFRACTED_BACKGROUND && (Ks.setTexture("backgroundRefractionSampler", this._backgroundRefractionTexture), Ks.Qxs("backgroundRefractionMatrix", this._backgroundRefractionTexture.getReflectionTextureMatrix()), as.k.kK[1].set(Math.log2(this._backgroundRefractionTexture.getSize().width), 0, 0), Ks.updateVector3("vBackgroundRefractionInfos", as.k.kK[1])), (Gs.ANISOTROPIC || Gs.FUZZ || Gs.REFRACTED_BACKGROUND || Gs.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && Ks.setTexture("blueNoiseSampler", ss._noiseTextures[this.x_().uniqueId]), Gs.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && this.sssIrradianceTexture && this.sssDepthTexture) {
                  const ss = this.sssIrradianceTexture.getSize().width,
                    ds = this.sssIrradianceTexture.getSize().height;
                  Ks.setTexture("sceneIrradianceSampler", this.sssIrradianceTexture), Ks.setTexture("sceneDepthSampler", this.sssDepthTexture), Ks.updateFloat2("renderTargetSize", ss, ds)
                }
              }
              this.x_().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(xs) && this.x_().depthPeelingRenderer.bind(Ys), this._eventInfo.subMesh = fs, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, qj.f)(this._activeEffect, this, Bs), this.bindEyePosition(Ys)
            } else Ns && (this._needToBindSceneUbo = !0);
            this.bindPropertiesForSubMesh(this._uniformBuffer, Bs, Bs.IK(), fs), !qs && this.isFrozen && !Ns || !Bs.lightsEnabled || this._disableLighting || (0, sj.v)(Bs, xs, this._activeEffect, Gs, this._maxSimultaneousLights), !qs && this.isFrozen || (this.bindView(Ys), (0, sj.l)(Bs, xs, this._activeEffect, !0), Gs.NUM_MORPH_INFLUENCERS && (0, sj.A)(xs, this._activeEffect), Gs.BAKED_VERTEX_ANIMATION_TEXTURE && xs.bakedVertexAnimationManager?.bind(Ys, Gs.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, sj.z)(Gs, this._activeEffect, Bs)), this._afterBind(xs, this._activeEffect, fs), Ks.update()
          }
          getAnimatables() {
            const ss = super.getAnimatables();
            for (const ds in this._samplersList) {
              const xs = this._samplersList[ds];
              xs.value && xs.value.animations && xs.value.animations.length > 0 && ss.push(xs.value)
            }
            return this._radianceTexture && this._radianceTexture.animations && this._radianceTexture.animations.length > 0 && ss.push(this._radianceTexture), ss
          }
          getActiveTextures() {
            const ss = super.getActiveTextures();
            for (const ds in this._samplersList) {
              const xs = this._samplersList[ds];
              xs.value && ss.push(xs.value)
            }
            return this._radianceTexture && ss.push(this._radianceTexture), ss
          }
          hasTexture(ss) {
            if (super.hasTexture(ss)) return !0;
            for (const ds in this._samplersList) {
              if (this._samplersList[ds].value === ss) return !0
            }
            return this._radianceTexture === ss
          }
          setPrePassRenderer() {
            return !1
          }
          dispose(ss, ds) {
            if (this._breakShaderLoadedCheck = !0, ds) {
              this._environmentBRDFTexture && this.x_().openPBREnvironmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._environmentFuzzBRDFTexture && this.x_().environmentFuzzBRDFTexture !== this._environmentFuzzBRDFTexture && this._environmentFuzzBRDFTexture.dispose(), this._backgroundRefractionTexture = null;
              for (const ss in this._samplersList) {
                const ds = this._samplersList[ss];
                ds.value?.dispose()
              }
              this._radianceTexture?.dispose()
            }
            this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(ss, ds)
          }
          _getRadianceTexture() {
            return this._radianceTexture ? this._radianceTexture : this.x_().environmentTexture
          }
          _prepareEffect(ds, xs, fs) {
            let Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              Gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Xs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
            if (this._prepareDefines(ds, xs, fs, Ys, Xs), !fs.isDirty) return null;
            fs.markAsProcessed();
            const rs = this.x_().IK(),
              Es = new Ds.c;
            let qs = 0;
            fs.USESPHERICALINVERTEX && Es.addFallback(qs++, "USESPHERICALINVERTEX"), fs.FOG && Es.addFallback(qs, "FOG"), fs.SPECULARAA && Es.addFallback(qs, "SPECULARAA"), fs.POINTSIZE && Es.addFallback(qs, "POINTSIZE"), fs.LOGARITHMICDEPTH && Es.addFallback(qs, "LOGARITHMICDEPTH"), fs.PARALLAX && Es.addFallback(qs, "PARALLAX"), fs.PARALLAX_RHS && Es.addFallback(qs, "PARALLAX_RHS"), fs.PARALLAXOCCLUSION && Es.addFallback(qs++, "PARALLAXOCCLUSION"), fs.ENVIRONMENTBRDF && Es.addFallback(qs++, "ENVIRONMENTBRDF"), fs.TANGENT && Es.addFallback(qs++, "TANGENT"), qs = (0, sj.K)(fs, Es, this._maxSimultaneousLights, qs), fs.SPECULARTERM && Es.addFallback(qs++, "SPECULARTERM"), fs.USESPHERICALFROMREFLECTIONMAP && Es.addFallback(qs++, "USESPHERICALFROMREFLECTIONMAP"), fs.USEIRRADIANCEMAP && Es.addFallback(qs++, "USEIRRADIANCEMAP"), fs.NORMAL && Es.addFallback(qs++, "NORMAL"), fs.VERTEXCOLOR && Es.addFallback(qs++, "VERTEXCOLOR"), fs.MORPHTARGETS && Es.addFallback(qs++, "MORPHTARGETS"), fs.MULTIVIEW && Es.addFallback(0, "MULTIVIEW");
            const Ns = [ls.l.PositionKind];
            fs.NORMAL && Ns.push(ls.l.NormalKind), fs.TANGENT && Ns.push(ls.l.TangentKind);
            for (let ss = 1; ss <= 6; ++ss) fs["UV" + ss] && Ns.push(`uv${1===ss?"":ss}`);
            fs.VERTEXCOLOR && Ns.push(ls.l.ColorKind), (0, sj.Q)(Ns, ds, fs, Es), (0, sj.S)(Ns, fs), (0, sj.W)(Ns, ds, fs), (0, sj.M)(Ns, ds, fs);
            let Ks = "openpbr";
            const ws = ["world", "view", "viewProjection", "projection", "vEyePosition", "inverseProjection", "renderTargetSize", "vLightsType", "visibility", "vFogInfos", "vFogColor", "pointSize", "mBones", "normalMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams", "backgroundRefractionMatrix", "vBackgroundRefractionInfos"];
            for (const ss in this._uniformsList) ws.push(ss);
            const Ls = ["environmentBrdfSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
            fs.FUZZENVIRONMENTBRDF && Ls.push("environmentFuzzBrdfSampler"), fs.REFRACTED_BACKGROUND && Ls.push("backgroundRefractionSampler"), (fs.ANISOTROPIC || fs.FUZZ || fs.REFRACTED_BACKGROUND || fs.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && Ls.push("blueNoiseSampler"), fs.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && (Ls.push("sceneIrradianceSampler"), Ls.push("sceneDepthSampler"));
            for (const ss in this._samplersList) {
              const ds = this._samplersList[ss];
              Ls.push(ds.samplerName), ws.push(ds.samplerInfoName), ws.push(ds.samplerMatrixName)
            }(0, sj.zb)(ws, Ls, !0);
            const Vs = ["Material", "Scene", "Mesh"],
              Fs = {
                maxSimultaneousLights: this._maxSimultaneousLights,
                maxSimultaneousMorphTargets: fs.NUM_MORPH_INFLUENCERS
              };
            if (this._eventInfo.fallbacks = Es, this._eventInfo.fallbackRank = qs, this._eventInfo.defines = fs, this._eventInfo.uniforms = ws, this._eventInfo.attributes = Ns, this._eventInfo.samplers = Ls, this._eventInfo.uniformBuffersNames = Vs, this._eventInfo.customCode = void 0, this._eventInfo.mesh = ds, this._eventInfo.indexParameters = Fs, this._callbackPluginEventGeneric(128, this._eventInfo), wj.b.AddUniformsAndSamplers(ws, Ls), ks.c.AddUniforms(ws), ks.c.AddSamplers(Ls), (0, qj.e)(ws), this._useVertexPulling) {
              const ss = xs?.geometry;
              ss && (this._vertexPullingMetadata = (0, Nj.f)(ss), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ss, ds) => {
                ws.push(`vp_${ds}_info`)
              })))
            } else this._vertexPullingMetadata = null;
            Ms.e && (Ms.e.PrepareUniforms(ws, fs), Ms.e.PrepareSamplers(Ls, fs)), (0, sj.Ab)({
              uniformsNames: ws,
              uniformBuffersNames: Vs,
              samplers: Ls,
              defines: fs,
              maxSimultaneousLights: this._maxSimultaneousLights,
              shaderLanguage: this._shaderLanguage
            });
            const is = {};
            this.customShaderNameResolve && (Ks = this.customShaderNameResolve(Ks, ws, Vs, Ls, fs, Ns, is));
            const Os = fs.toString(),
              ps = rs.createEffect(Ks, {
                attributes: Ns,
                uniformsNames: ws,
                uniformBuffersNames: Vs,
                samplers: Ls,
                defines: Os,
                fallbacks: Es,
                onCompiled: Bs,
                onError: Gs,
                indexParameters: Fs,
                processFinalCode: is.processFinalCode,
                processCodeAfterIncludes: this._eventInfo.customCode,
                multiTarget: fs.PREPASS,
                shaderLanguage: this._shaderLanguage,
                extraInitializationsAsync: ss._ShaderLoader.getLoadCallback(this._shaderLanguage)
              }, rs);
            return this._eventInfo.customCode = void 0, ps
          }
          _prepareDefines(ds, xs, fs) {
            let Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              Ys = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
            const Xs = xs.hasThinInstances,
              rs = this.x_(),
              Es = rs.IK();
            (0, sj.fb)(rs, ds, fs, !0, this._maxSimultaneousLights, this._disableLighting), fs._needNormals = !0, (0, sj.pb)(rs, fs);
            const qs = this.needAlphaBlendingForMesh(ds) && this.x_().useOrderIndependentTransparency;
            if ((0, sj.sb)(rs, fs, this.canRenderToMRT && !qs), (0, sj.qb)(rs, fs, qs), wj.b.PrepareDefines(Es.currentRenderPassId, ds, fs), fs._areTexturesDirty) {
              fs._needUVs = !1;
              for (let ss = 1; ss <= 6; ++ss) fs["MAINUV" + ss] = !1;
              if (rs.texturesEnabled) {
                for (const xs in this._samplersList) {
                  const ss = this._samplersList[xs];
                  ss.value ? ((0, sj.jb)(ss.value, fs, ss.textureDefine), fs[ss.textureDefine + "_GAMMA"] = ss.value.gammaSpace) : fs[ss.textureDefine] = !1
                }
                const ss = this._getRadianceTexture(),
                  ds = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || Es.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
                if ((0, sj.db)(rs, ss, fs, this.realTimeFiltering, this.realTimeFilteringQuality, !ds), this._baseMetalnessTexture && (fs.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed), fs.SPECULAR_WEIGHT_IN_ALPHA = this._useSpecularWeightFromAlpha, fs.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = this._useSpecularWeightFromSpecularColorTexture, fs.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useSpecularRoughnessAnisotropyFromTangentTexture, fs.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useCoatRoughnessAnisotropyFromTangentTexture, fs.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = this._useCoatRoughnessFromGreenChannel, fs.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = this._useRoughnessFromMetallicTextureGreen, fs.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = this._useFuzzRoughnessFromTextureAlpha, fs.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = this._useSubsurfaceWeightFromTextureAlpha, fs.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = this._useMetallicFromMetallicTextureBlue, fs.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = this._useThinFilmThicknessFromTextureGreen, fs.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = this._useGeometryThicknessFromGreenChannel, this.geometryNormalTexture ? (this._useParallax && this.baseColorTexture && hs.b.DiffuseTextureEnabled ? (fs.PARALLAX = !0, fs.PARALLAX_RHS = rs.useRightHandedSystem, fs.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : fs.PARALLAX = !1, fs.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (fs.PARALLAX = !1, fs.PARALLAX_RHS = !1, fs.PARALLAXOCCLUSION = !1, fs.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && hs.b.ReflectionTextureEnabled ? (fs.ENVIRONMENTBRDF = !0, fs.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (fs.ENVIRONMENTBRDF = !1, fs.ENVIRONMENTBRDF_RGBD = !1), this._environmentFuzzBRDFTexture ? fs.FUZZENVIRONMENTBRDF = !0 : fs.FUZZENVIRONMENTBRDF = !1, this.hasTransparency) {
                  fs.REFRACTED_BACKGROUND = !!this._backgroundRefractionTexture && hs.b.RefractionTextureEnabled, fs.REFRACTION_HIGH_QUALITY_BLUR = this._refractionHighQualityBlur, fs.REFRACTED_LIGHTS = !0;
                  const ss = this._getRadianceTexture();
                  ss ? (fs.REFRACTED_ENVIRONMENT = hs.b.RefractionTextureEnabled, fs.REFRACTED_ENVIRONMENT_OPPOSITEZ = this.x_().useRightHandedSystem ? !ss.invertZ : ss.invertZ, fs.REFRACTED_ENVIRONMENT_LOCAL_CUBE = ss.isCube && ss.boundingBoxSize) : fs.REFRACTED_ENVIRONMENT = !1
                } else fs.REFRACTED_BACKGROUND = !1, fs.REFRACTED_LIGHTS = !1, fs.REFRACTED_ENVIRONMENT = !1;
                this._shouldUseAlphaFromBaseColorTexture() ? fs.ALPHA_FROM_BASE_COLOR_TEXTURE = !0 : fs.ALPHA_FROM_BASE_COLOR_TEXTURE = !1
              }
              this._lightFalloff === Gs.d.LIGHTFALLOFF_STANDARD ? (fs.USEPHYSICALLIGHTFALLOFF = !1, fs.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === Gs.d.LIGHTFALLOFF_GLTF ? (fs.USEPHYSICALLIGHTFALLOFF = !1, fs.USEGLTFLIGHTFALLOFF = !0) : (fs.USEPHYSICALLIGHTFALLOFF = !0, fs.USEGLTFLIGHTFALLOFF = !1), !this.backFaceCulling && this._twoSidedLighting ? fs.TWOSIDEDLIGHTING = !0 : fs.TWOSIDEDLIGHTING = !1, fs.MIRRORED = !!rs._mirroredCameraPosition, fs.SPECULARAA = Es.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
            }(fs._areTexturesDirty || fs._areMiscDirty) && (fs.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, fs.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, fs.ALPHABLEND = this.needAlphaBlendingForMesh(ds)), fs._areTexturesDirty && (fs.TEXTURE_REPETITION_MODE = Es.version > 1 || Es.isWebGPU ? this.textureRepetitionMode : 0), fs._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(fs), fs.FORCENORMALFORWARD = this._forceNormalForward, fs.RADIANCEOCCLUSION = this._useRadianceOcclusion, fs.HORIZONOCCLUSION = this._useHorizonOcclusion, (this.specularRoughnessAnisotropy > 0 || this.coatRoughnessAnisotropy > 0) && ss._noiseTextures[rs.uniqueId] && hs.b.ReflectionTextureEnabled ? (fs.ANISOTROPIC = !0, ds.isVerticesDataPresent(ls.l.TangentKind) || (fs._needUVs = !0, fs.MAINUV1 = !0), this._useGltfStyleAnisotropy && (fs.USE_GLTF_STYLE_ANISOTROPY = !0), fs.ANISOTROPIC_BASE = this.specularRoughnessAnisotropy > 0, fs.ANISOTROPIC_COAT = this.coatRoughnessAnisotropy > 0) : (fs.ANISOTROPIC = !1, fs.USE_GLTF_STYLE_ANISOTROPY = !1, fs.ANISOTROPIC_BASE = !1, fs.ANISOTROPIC_COAT = !1), fs.THIN_FILM = this.thinFilmWeight > 0, fs.IRIDESCENCE = this.thinFilmWeight > 0, fs.DISPERSION = this.transmissionDispersionScale > 0, fs.SCATTERING = this.hasScattering;
            if (fs.SSS_SAMPLE_COUNT = [8, 16, 32][this._sssQuality] ?? 16, fs.TRANSMISSION_SLAB = this.transmissionWeight > 0, fs.TRANSMISSION_SLAB_VOLUME = this.transmissionWeight > 0 && this.transmissionDepth > 0, fs.SUBSURFACE_SLAB = this.subsurfaceWeight > 0, !fs.PREPASS && (fs.SUBSURFACE_SLAB || fs.TRANSMISSION_SLAB_VOLUME)) {
              let ss = !1;
              if (!this.sssIrradianceTexture && rs.geometryBufferRenderer) {
                const ds = rs.geometryBufferRenderer.getTextureIndex(oj.IRRADIANCE_TEXTURE_TYPE);
                this.sssIrradianceTexture = rs.geometryBufferRenderer.getGBuffer().textures[ds], ss = !0
              }
              if (!this.sssDepthTexture && rs.geometryBufferRenderer) {
                const ds = rs.geometryBufferRenderer.getTextureIndex(oj.SCREENSPACE_DEPTH_TEXTURE_TYPE);
                this.sssDepthTexture = rs.geometryBufferRenderer.getGBuffer().textures[ds], ss = !0
              }
              this.sssIrradianceTexture && this.sssDepthTexture && (fs.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !0, ss && (fs.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !0))
            }
            fs.FUZZ = this.fuzzWeight > 0 && hs.b.ReflectionTextureEnabled, fs.GEOMETRY_THIN_WALLED = 0 != this.geometryThinWalled, fs.FUZZ ? (ds.isVerticesDataPresent(ls.l.TangentKind) || (fs._needUVs = !0, fs.MAINUV1 = !0), this._environmentFuzzBRDFTexture = Cs(this.x_()), fs.FUZZ_IBL_SAMPLES = this.fuzzSampleNumber) : (this._environmentFuzzBRDFTexture = null, fs.FUZZENVIRONMENTBRDF = !1, fs.FUZZ_IBL_SAMPLES = 0), fs._areMiscDirty && ((0, sj.mb)(ds, rs, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(ds), fs, this._applyDecalMapAfterDetailMap, this._useVertexPulling, xs, this._isVertexOutputInvariant), fs.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !ds.isVerticesDataPresent(ls.l.NormalKind), fs.DEBUGMODE = this._debugMode), (0, sj.$)(rs, Es, this, fs, !!Bs, Ys, Xs), this._eventInfo.defines = fs, this._eventInfo.mesh = ds, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, sj.Z)(ds, fs, !0, !0, !0, this._transparencyMode !== Gs.d.MATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
          }
        }, ds = new WeakMap, fs = new WeakMap, Bs = new WeakMap, Ys = new WeakMap, Xs = new WeakMap, rs = new WeakMap, Es = new WeakMap, qs = new WeakMap, Ns = new WeakMap, Ks = new WeakMap, ws = new WeakMap, Ls = new WeakMap, Vs = new WeakMap, Fs = new WeakMap, is = new WeakMap, Os = new WeakMap, ps = new WeakMap, us = new WeakMap, gs = new WeakMap, es = new WeakMap, Rs = new WeakMap, Ss = new WeakMap, Us = new WeakMap, Ts = new WeakMap, ys = new WeakMap, Zs = new WeakMap, zs = new WeakMap, os = new WeakMap, ms = new WeakMap, Is = new WeakMap, Qs = new WeakMap, ns = new WeakMap, ts = new WeakMap, jj = new WeakMap, dj = new WeakMap, xj = new WeakMap, fj = new WeakMap, Jj = new WeakMap, Bj = new WeakMap, Gj = new WeakMap, Yj = new WeakMap, Xj = new WeakMap, rj = new WeakMap, Ej = new WeakMap, Lj = new WeakMap, Vj = new WeakMap, Fj = new WeakMap, ij = new WeakMap, Oj = new WeakMap, pj = new WeakMap, uj = new WeakMap, gj = new WeakMap, ej = new WeakMap, bj = new WeakMap, Wj = new WeakMap, cj = new WeakMap, Hj = new WeakMap, vj = new WeakMap, Uj = new WeakMap, Tj = new WeakMap, yj = new WeakMap, Zj = new WeakMap, Cj = new WeakMap, Aj = new WeakMap, zj = new WeakMap, aj = new WeakMap, lj = new WeakMap, mj = new WeakMap, Qj = new WeakMap, Mj = new WeakMap, tj = new WeakMap, sd = new WeakMap, jd = new WeakMap, dd = new WeakMap, xd = new WeakMap, fd = new WeakMap, Jd = new WeakMap, Bd = new WeakMap, Gd = new WeakMap, Yd = new WeakMap, Xd = new WeakMap, rd = new WeakMap, Ed = new WeakMap, qd = new WeakMap, Nd = new WeakMap, Kd = new WeakMap, wd = new WeakMap, Ld = new WeakMap, Vd = new WeakMap, Fd = new WeakMap, Od = new WeakMap, pd = new WeakMap, ud = new WeakMap, gd = new WeakMap, ed = new WeakMap, Rd = new WeakMap, Sd = new WeakMap, bd = new WeakMap, Wd = new WeakMap, cd = new WeakMap, Hd = new WeakMap, vd = new WeakMap, (() => {
          const ds = "function" === typeof Symbol && Symbol.metadata ? Object.create(Cf[Symbol.metadata] ?? null) : void 0;
          Ud = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Td = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], yd = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Zd = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Cd = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Ad = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], zd = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], ld = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], od = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], md = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Id = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Qd = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], kd = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Pd = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], nd = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Md = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], td = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], hd = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Dd = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], sx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], jx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], dx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], xx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], fx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Jx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Bx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Gx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Yx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Xx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], rx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Ex = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], qx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Nx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Kx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], wx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Lx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Vx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Fx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], ix = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Ox = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], px = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], ux = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], gx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], ex = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Rx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Sx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], bx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Wx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], cx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Hx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], vx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Ux = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Tx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], yx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Zx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Cx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Ax = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], zx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], ax = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], lx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], ox = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], mx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Ix = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Qx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], kx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Px = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], nx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Mx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], tx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], hx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], Dx = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], sf = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], jf = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], df = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], xf = [(0, Ws.d)("_markAllSubMeshesAsTexturesDirty")], ff = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Jf = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Bf = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Gf = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesAndMiscDirty")], Yf = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesAndMiscDirty")], Xf = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], rf = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Ef = [(0, Ws.I)()], qf = [(0, Ws.I)()], Nf = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Kf = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], wf = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Lf = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Vf = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsLightsDirty")], Ff = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Of = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsLightsDirty")], pf = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], uf = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], gf = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], ef = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Rf = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Sf = [(0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], bf = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Wf = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Hf = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], vf = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Uf = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsMiscDirty")], Tf = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsMiscDirty")], yf = [(0, Ws.e)("_markAllSubMeshesAsMiscDirty")], Zf = [(0, Ws.I)()], (0, bs.h)(ss, null, Ud, {
            kind: "accessor",
            name: "baseWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseWeight" in ss,
              get: ss => ss.baseWeight,
              set: (ss, ds) => {
                ss.baseWeight = ds
              }
            },
            metadata: ds
          }, zf, af), (0, bs.h)(ss, null, Td, {
            kind: "accessor",
            name: "baseWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseWeightTexture" in ss,
              get: ss => ss.baseWeightTexture,
              set: (ss, ds) => {
                ss.baseWeightTexture = ds
              }
            },
            metadata: ds
          }, lf, of), (0, bs.h)(ss, null, yd, {
            kind: "accessor",
            name: "baseColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseColor" in ss,
              get: ss => ss.baseColor,
              set: (ss, ds) => {
                ss.baseColor = ds
              }
            },
            metadata: ds
          }, mf, If), (0, bs.h)(ss, null, Zd, {
            kind: "accessor",
            name: "baseColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseColorTexture" in ss,
              get: ss => ss.baseColorTexture,
              set: (ss, ds) => {
                ss.baseColorTexture = ds
              }
            },
            metadata: ds
          }, Qf, kf), (0, bs.h)(ss, null, Cd, {
            kind: "accessor",
            name: "baseDiffuseRoughness",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseDiffuseRoughness" in ss,
              get: ss => ss.baseDiffuseRoughness,
              set: (ss, ds) => {
                ss.baseDiffuseRoughness = ds
              }
            },
            metadata: ds
          }, Pf, nf), (0, bs.h)(ss, null, Ad, {
            kind: "accessor",
            name: "baseDiffuseRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseDiffuseRoughnessTexture" in ss,
              get: ss => ss.baseDiffuseRoughnessTexture,
              set: (ss, ds) => {
                ss.baseDiffuseRoughnessTexture = ds
              }
            },
            metadata: ds
          }, Mf, tf), (0, bs.h)(ss, null, zd, {
            kind: "accessor",
            name: "baseMetalness",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseMetalness" in ss,
              get: ss => ss.baseMetalness,
              set: (ss, ds) => {
                ss.baseMetalness = ds
              }
            },
            metadata: ds
          }, hf, Df), (0, bs.h)(ss, null, ld, {
            kind: "accessor",
            name: "baseMetalnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseMetalnessTexture" in ss,
              get: ss => ss.baseMetalnessTexture,
              set: (ss, ds) => {
                ss.baseMetalnessTexture = ds
              }
            },
            metadata: ds
          }, sJ, jJ), (0, bs.h)(ss, null, od, {
            kind: "accessor",
            name: "specularWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularWeight" in ss,
              get: ss => ss.specularWeight,
              set: (ss, ds) => {
                ss.specularWeight = ds
              }
            },
            metadata: ds
          }, dJ, xJ), (0, bs.h)(ss, null, md, {
            kind: "accessor",
            name: "specularWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularWeightTexture" in ss,
              get: ss => ss.specularWeightTexture,
              set: (ss, ds) => {
                ss.specularWeightTexture = ds
              }
            },
            metadata: ds
          }, fJ, JJ), (0, bs.h)(ss, null, Id, {
            kind: "accessor",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularColor" in ss,
              get: ss => ss.specularColor,
              set: (ss, ds) => {
                ss.specularColor = ds
              }
            },
            metadata: ds
          }, BJ, GJ), (0, bs.h)(ss, null, Qd, {
            kind: "accessor",
            name: "specularColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularColorTexture" in ss,
              get: ss => ss.specularColorTexture,
              set: (ss, ds) => {
                ss.specularColorTexture = ds
              }
            },
            metadata: ds
          }, YJ, XJ), (0, bs.h)(ss, null, kd, {
            kind: "accessor",
            name: "specularRoughness",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularRoughness" in ss,
              get: ss => ss.specularRoughness,
              set: (ss, ds) => {
                ss.specularRoughness = ds
              }
            },
            metadata: ds
          }, rJ, EJ), (0, bs.h)(ss, null, Pd, {
            kind: "accessor",
            name: "specularRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularRoughnessTexture" in ss,
              get: ss => ss.specularRoughnessTexture,
              set: (ss, ds) => {
                ss.specularRoughnessTexture = ds
              }
            },
            metadata: ds
          }, qJ, NJ), (0, bs.h)(ss, null, nd, {
            kind: "accessor",
            name: "specularRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularRoughnessAnisotropy" in ss,
              get: ss => ss.specularRoughnessAnisotropy,
              set: (ss, ds) => {
                ss.specularRoughnessAnisotropy = ds
              }
            },
            metadata: ds
          }, KJ, wJ), (0, bs.h)(ss, null, Md, {
            kind: "accessor",
            name: "specularRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularRoughnessAnisotropyTexture" in ss,
              get: ss => ss.specularRoughnessAnisotropyTexture,
              set: (ss, ds) => {
                ss.specularRoughnessAnisotropyTexture = ds
              }
            },
            metadata: ds
          }, LJ, VJ), (0, bs.h)(ss, null, td, {
            kind: "accessor",
            name: "specularIor",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularIor" in ss,
              get: ss => ss.specularIor,
              set: (ss, ds) => {
                ss.specularIor = ds
              }
            },
            metadata: ds
          }, FJ, iJ), (0, bs.h)(ss, null, hd, {
            kind: "accessor",
            name: "transmissionWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionWeight" in ss,
              get: ss => ss.transmissionWeight,
              set: (ss, ds) => {
                ss.transmissionWeight = ds
              }
            },
            metadata: ds
          }, OJ, pJ), (0, bs.h)(ss, null, Dd, {
            kind: "accessor",
            name: "transmissionWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionWeightTexture" in ss,
              get: ss => ss.transmissionWeightTexture,
              set: (ss, ds) => {
                ss.transmissionWeightTexture = ds
              }
            },
            metadata: ds
          }, uJ, gJ), (0, bs.h)(ss, null, sx, {
            kind: "accessor",
            name: "transmissionColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionColor" in ss,
              get: ss => ss.transmissionColor,
              set: (ss, ds) => {
                ss.transmissionColor = ds
              }
            },
            metadata: ds
          }, eJ, RJ), (0, bs.h)(ss, null, jx, {
            kind: "accessor",
            name: "transmissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionColorTexture" in ss,
              get: ss => ss.transmissionColorTexture,
              set: (ss, ds) => {
                ss.transmissionColorTexture = ds
              }
            },
            metadata: ds
          }, SJ, bJ), (0, bs.h)(ss, null, dx, {
            kind: "accessor",
            name: "transmissionDepth",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionDepth" in ss,
              get: ss => ss.transmissionDepth,
              set: (ss, ds) => {
                ss.transmissionDepth = ds
              }
            },
            metadata: ds
          }, WJ, cJ), (0, bs.h)(ss, null, xx, {
            kind: "accessor",
            name: "transmissionDepthTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionDepthTexture" in ss,
              get: ss => ss.transmissionDepthTexture,
              set: (ss, ds) => {
                ss.transmissionDepthTexture = ds
              }
            },
            metadata: ds
          }, HJ, vJ), (0, bs.h)(ss, null, fx, {
            kind: "accessor",
            name: "transmissionScatter",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionScatter" in ss,
              get: ss => ss.transmissionScatter,
              set: (ss, ds) => {
                ss.transmissionScatter = ds
              }
            },
            metadata: ds
          }, UJ, TJ), (0, bs.h)(ss, null, Jx, {
            kind: "accessor",
            name: "transmissionScatterTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionScatterTexture" in ss,
              get: ss => ss.transmissionScatterTexture,
              set: (ss, ds) => {
                ss.transmissionScatterTexture = ds
              }
            },
            metadata: ds
          }, yJ, ZJ), (0, bs.h)(ss, null, Bx, {
            kind: "accessor",
            name: "transmissionScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionScatterAnisotropy" in ss,
              get: ss => ss.transmissionScatterAnisotropy,
              set: (ss, ds) => {
                ss.transmissionScatterAnisotropy = ds
              }
            },
            metadata: ds
          }, CJ, AJ), (0, bs.h)(ss, null, Gx, {
            kind: "accessor",
            name: "transmissionDispersionScale",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionDispersionScale" in ss,
              get: ss => ss.transmissionDispersionScale,
              set: (ss, ds) => {
                ss.transmissionDispersionScale = ds
              }
            },
            metadata: ds
          }, zJ, aJ), (0, bs.h)(ss, null, Yx, {
            kind: "accessor",
            name: "transmissionDispersionScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionDispersionScaleTexture" in ss,
              get: ss => ss.transmissionDispersionScaleTexture,
              set: (ss, ds) => {
                ss.transmissionDispersionScaleTexture = ds
              }
            },
            metadata: ds
          }, lJ, oJ), (0, bs.h)(ss, null, Xx, {
            kind: "accessor",
            name: "transmissionDispersionAbbeNumber",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionDispersionAbbeNumber" in ss,
              get: ss => ss.transmissionDispersionAbbeNumber,
              set: (ss, ds) => {
                ss.transmissionDispersionAbbeNumber = ds
              }
            },
            metadata: ds
          }, mJ, IJ), (0, bs.h)(ss, null, rx, {
            kind: "accessor",
            name: "subsurfaceWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceWeight" in ss,
              get: ss => ss.subsurfaceWeight,
              set: (ss, ds) => {
                ss.subsurfaceWeight = ds
              }
            },
            metadata: ds
          }, QJ, kJ), (0, bs.h)(ss, null, Ex, {
            kind: "accessor",
            name: "subsurfaceWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceWeightTexture" in ss,
              get: ss => ss.subsurfaceWeightTexture,
              set: (ss, ds) => {
                ss.subsurfaceWeightTexture = ds
              }
            },
            metadata: ds
          }, PJ, nJ), (0, bs.h)(ss, null, qx, {
            kind: "accessor",
            name: "subsurfaceColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceColor" in ss,
              get: ss => ss.subsurfaceColor,
              set: (ss, ds) => {
                ss.subsurfaceColor = ds
              }
            },
            metadata: ds
          }, MJ, tJ), (0, bs.h)(ss, null, Nx, {
            kind: "accessor",
            name: "subsurfaceColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceColorTexture" in ss,
              get: ss => ss.subsurfaceColorTexture,
              set: (ss, ds) => {
                ss.subsurfaceColorTexture = ds
              }
            },
            metadata: ds
          }, hJ, DJ), (0, bs.h)(ss, null, Kx, {
            kind: "accessor",
            name: "subsurfaceRadius",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceRadius" in ss,
              get: ss => ss.subsurfaceRadius,
              set: (ss, ds) => {
                ss.subsurfaceRadius = ds
              }
            },
            metadata: ds
          }, sB, jB), (0, bs.h)(ss, null, wx, {
            kind: "accessor",
            name: "subsurfaceRadiusScale",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceRadiusScale" in ss,
              get: ss => ss.subsurfaceRadiusScale,
              set: (ss, ds) => {
                ss.subsurfaceRadiusScale = ds
              }
            },
            metadata: ds
          }, dB, xB), (0, bs.h)(ss, null, Lx, {
            kind: "accessor",
            name: "subsurfaceRadiusScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceRadiusScaleTexture" in ss,
              get: ss => ss.subsurfaceRadiusScaleTexture,
              set: (ss, ds) => {
                ss.subsurfaceRadiusScaleTexture = ds
              }
            },
            metadata: ds
          }, fB, JB), (0, bs.h)(ss, null, Vx, {
            kind: "accessor",
            name: "subsurfaceScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceScatterAnisotropy" in ss,
              get: ss => ss.subsurfaceScatterAnisotropy,
              set: (ss, ds) => {
                ss.subsurfaceScatterAnisotropy = ds
              }
            },
            metadata: ds
          }, BB, GB), (0, bs.h)(ss, null, Fx, {
            kind: "accessor",
            name: "coatWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatWeight" in ss,
              get: ss => ss.coatWeight,
              set: (ss, ds) => {
                ss.coatWeight = ds
              }
            },
            metadata: ds
          }, YB, XB), (0, bs.h)(ss, null, ix, {
            kind: "accessor",
            name: "coatWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatWeightTexture" in ss,
              get: ss => ss.coatWeightTexture,
              set: (ss, ds) => {
                ss.coatWeightTexture = ds
              }
            },
            metadata: ds
          }, rB, EB), (0, bs.h)(ss, null, Ox, {
            kind: "accessor",
            name: "coatColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatColor" in ss,
              get: ss => ss.coatColor,
              set: (ss, ds) => {
                ss.coatColor = ds
              }
            },
            metadata: ds
          }, qB, NB), (0, bs.h)(ss, null, px, {
            kind: "accessor",
            name: "coatColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatColorTexture" in ss,
              get: ss => ss.coatColorTexture,
              set: (ss, ds) => {
                ss.coatColorTexture = ds
              }
            },
            metadata: ds
          }, KB, wB), (0, bs.h)(ss, null, ux, {
            kind: "accessor",
            name: "coatRoughness",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatRoughness" in ss,
              get: ss => ss.coatRoughness,
              set: (ss, ds) => {
                ss.coatRoughness = ds
              }
            },
            metadata: ds
          }, LB, VB), (0, bs.h)(ss, null, gx, {
            kind: "accessor",
            name: "coatRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatRoughnessTexture" in ss,
              get: ss => ss.coatRoughnessTexture,
              set: (ss, ds) => {
                ss.coatRoughnessTexture = ds
              }
            },
            metadata: ds
          }, FB, iB), (0, bs.h)(ss, null, ex, {
            kind: "accessor",
            name: "coatRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatRoughnessAnisotropy" in ss,
              get: ss => ss.coatRoughnessAnisotropy,
              set: (ss, ds) => {
                ss.coatRoughnessAnisotropy = ds
              }
            },
            metadata: ds
          }, OB, pB), (0, bs.h)(ss, null, Rx, {
            kind: "accessor",
            name: "coatRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatRoughnessAnisotropyTexture" in ss,
              get: ss => ss.coatRoughnessAnisotropyTexture,
              set: (ss, ds) => {
                ss.coatRoughnessAnisotropyTexture = ds
              }
            },
            metadata: ds
          }, uB, gB), (0, bs.h)(ss, null, Sx, {
            kind: "accessor",
            name: "coatIor",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatIor" in ss,
              get: ss => ss.coatIor,
              set: (ss, ds) => {
                ss.coatIor = ds
              }
            },
            metadata: ds
          }, eB, RB), (0, bs.h)(ss, null, bx, {
            kind: "accessor",
            name: "coatDarkening",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatDarkening" in ss,
              get: ss => ss.coatDarkening,
              set: (ss, ds) => {
                ss.coatDarkening = ds
              }
            },
            metadata: ds
          }, SB, bB), (0, bs.h)(ss, null, Wx, {
            kind: "accessor",
            name: "coatDarkeningTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatDarkeningTexture" in ss,
              get: ss => ss.coatDarkeningTexture,
              set: (ss, ds) => {
                ss.coatDarkeningTexture = ds
              }
            },
            metadata: ds
          }, WB, cB), (0, bs.h)(ss, null, cx, {
            kind: "accessor",
            name: "fuzzWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "fuzzWeight" in ss,
              get: ss => ss.fuzzWeight,
              set: (ss, ds) => {
                ss.fuzzWeight = ds
              }
            },
            metadata: ds
          }, HB, vB), (0, bs.h)(ss, null, Hx, {
            kind: "accessor",
            name: "fuzzWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "fuzzWeightTexture" in ss,
              get: ss => ss.fuzzWeightTexture,
              set: (ss, ds) => {
                ss.fuzzWeightTexture = ds
              }
            },
            metadata: ds
          }, UB, TB), (0, bs.h)(ss, null, vx, {
            kind: "accessor",
            name: "fuzzColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "fuzzColor" in ss,
              get: ss => ss.fuzzColor,
              set: (ss, ds) => {
                ss.fuzzColor = ds
              }
            },
            metadata: ds
          }, yB, ZB), (0, bs.h)(ss, null, Ux, {
            kind: "accessor",
            name: "fuzzColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "fuzzColorTexture" in ss,
              get: ss => ss.fuzzColorTexture,
              set: (ss, ds) => {
                ss.fuzzColorTexture = ds
              }
            },
            metadata: ds
          }, CB, AB), (0, bs.h)(ss, null, Tx, {
            kind: "accessor",
            name: "fuzzRoughness",
            static: !1,
            private: !1,
            access: {
              has: ss => "fuzzRoughness" in ss,
              get: ss => ss.fuzzRoughness,
              set: (ss, ds) => {
                ss.fuzzRoughness = ds
              }
            },
            metadata: ds
          }, zB, aB), (0, bs.h)(ss, null, yx, {
            kind: "accessor",
            name: "fuzzRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "fuzzRoughnessTexture" in ss,
              get: ss => ss.fuzzRoughnessTexture,
              set: (ss, ds) => {
                ss.fuzzRoughnessTexture = ds
              }
            },
            metadata: ds
          }, lB, oB), (0, bs.h)(ss, null, Zx, {
            kind: "accessor",
            name: "geometryThinWalled",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryThinWalled" in ss,
              get: ss => ss.geometryThinWalled,
              set: (ss, ds) => {
                ss.geometryThinWalled = ds
              }
            },
            metadata: ds
          }, mB, IB), (0, bs.h)(ss, null, Cx, {
            kind: "accessor",
            name: "geometryNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryNormalTexture" in ss,
              get: ss => ss.geometryNormalTexture,
              set: (ss, ds) => {
                ss.geometryNormalTexture = ds
              }
            },
            metadata: ds
          }, QB, kB), (0, bs.h)(ss, null, Ax, {
            kind: "accessor",
            name: "geometryTangent",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryTangent" in ss,
              get: ss => ss.geometryTangent,
              set: (ss, ds) => {
                ss.geometryTangent = ds
              }
            },
            metadata: ds
          }, PB, nB), (0, bs.h)(ss, null, zx, {
            kind: "accessor",
            name: "geometryTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryTangentTexture" in ss,
              get: ss => ss.geometryTangentTexture,
              set: (ss, ds) => {
                ss.geometryTangentTexture = ds
              }
            },
            metadata: ds
          }, MB, tB), (0, bs.h)(ss, null, ax, {
            kind: "accessor",
            name: "geometryCoatNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryCoatNormalTexture" in ss,
              get: ss => ss.geometryCoatNormalTexture,
              set: (ss, ds) => {
                ss.geometryCoatNormalTexture = ds
              }
            },
            metadata: ds
          }, hB, DB), (0, bs.h)(ss, null, lx, {
            kind: "accessor",
            name: "geometryCoatTangent",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryCoatTangent" in ss,
              get: ss => ss.geometryCoatTangent,
              set: (ss, ds) => {
                ss.geometryCoatTangent = ds
              }
            },
            metadata: ds
          }, sG, jG), (0, bs.h)(ss, null, ox, {
            kind: "accessor",
            name: "geometryCoatTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryCoatTangentTexture" in ss,
              get: ss => ss.geometryCoatTangentTexture,
              set: (ss, ds) => {
                ss.geometryCoatTangentTexture = ds
              }
            },
            metadata: ds
          }, dG, xG), (0, bs.h)(ss, null, mx, {
            kind: "accessor",
            name: "geometryOpacity",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryOpacity" in ss,
              get: ss => ss.geometryOpacity,
              set: (ss, ds) => {
                ss.geometryOpacity = ds
              }
            },
            metadata: ds
          }, fG, JG), (0, bs.h)(ss, null, Ix, {
            kind: "accessor",
            name: "geometryOpacityTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryOpacityTexture" in ss,
              get: ss => ss.geometryOpacityTexture,
              set: (ss, ds) => {
                ss.geometryOpacityTexture = ds
              }
            },
            metadata: ds
          }, BG, GG), (0, bs.h)(ss, null, Qx, {
            kind: "accessor",
            name: "geometryThickness",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryThickness" in ss,
              get: ss => ss.geometryThickness,
              set: (ss, ds) => {
                ss.geometryThickness = ds
              }
            },
            metadata: ds
          }, YG, XG), (0, bs.h)(ss, null, kx, {
            kind: "accessor",
            name: "geometryThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryThicknessTexture" in ss,
              get: ss => ss.geometryThicknessTexture,
              set: (ss, ds) => {
                ss.geometryThicknessTexture = ds
              }
            },
            metadata: ds
          }, rG, EG), (0, bs.h)(ss, null, Px, {
            kind: "accessor",
            name: "emissionLuminance",
            static: !1,
            private: !1,
            access: {
              has: ss => "emissionLuminance" in ss,
              get: ss => ss.emissionLuminance,
              set: (ss, ds) => {
                ss.emissionLuminance = ds
              }
            },
            metadata: ds
          }, qG, NG), (0, bs.h)(ss, null, nx, {
            kind: "accessor",
            name: "emissionColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "emissionColor" in ss,
              get: ss => ss.emissionColor,
              set: (ss, ds) => {
                ss.emissionColor = ds
              }
            },
            metadata: ds
          }, KG, wG), (0, bs.h)(ss, null, Mx, {
            kind: "accessor",
            name: "emissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "emissionColorTexture" in ss,
              get: ss => ss.emissionColorTexture,
              set: (ss, ds) => {
                ss.emissionColorTexture = ds
              }
            },
            metadata: ds
          }, LG, VG), (0, bs.h)(ss, null, tx, {
            kind: "accessor",
            name: "thinFilmWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "thinFilmWeight" in ss,
              get: ss => ss.thinFilmWeight,
              set: (ss, ds) => {
                ss.thinFilmWeight = ds
              }
            },
            metadata: ds
          }, FG, iG), (0, bs.h)(ss, null, hx, {
            kind: "accessor",
            name: "thinFilmWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "thinFilmWeightTexture" in ss,
              get: ss => ss.thinFilmWeightTexture,
              set: (ss, ds) => {
                ss.thinFilmWeightTexture = ds
              }
            },
            metadata: ds
          }, OG, pG), (0, bs.h)(ss, null, Dx, {
            kind: "accessor",
            name: "thinFilmThickness",
            static: !1,
            private: !1,
            access: {
              has: ss => "thinFilmThickness" in ss,
              get: ss => ss.thinFilmThickness,
              set: (ss, ds) => {
                ss.thinFilmThickness = ds
              }
            },
            metadata: ds
          }, uG, gG), (0, bs.h)(ss, null, sf, {
            kind: "accessor",
            name: "thinFilmThicknessMin",
            static: !1,
            private: !1,
            access: {
              has: ss => "thinFilmThicknessMin" in ss,
              get: ss => ss.thinFilmThicknessMin,
              set: (ss, ds) => {
                ss.thinFilmThicknessMin = ds
              }
            },
            metadata: ds
          }, eG, RG), (0, bs.h)(ss, null, jf, {
            kind: "accessor",
            name: "thinFilmThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "thinFilmThicknessTexture" in ss,
              get: ss => ss.thinFilmThicknessTexture,
              set: (ss, ds) => {
                ss.thinFilmThicknessTexture = ds
              }
            },
            metadata: ds
          }, SG, bG), (0, bs.h)(ss, null, df, {
            kind: "accessor",
            name: "thinFilmIor",
            static: !1,
            private: !1,
            access: {
              has: ss => "thinFilmIor" in ss,
              get: ss => ss.thinFilmIor,
              set: (ss, ds) => {
                ss.thinFilmIor = ds
              }
            },
            metadata: ds
          }, WG, cG), (0, bs.h)(ss, null, xf, {
            kind: "accessor",
            name: "ambientOcclusionTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "ambientOcclusionTexture" in ss,
              get: ss => ss.ambientOcclusionTexture,
              set: (ss, ds) => {
                ss.ambientOcclusionTexture = ds
              }
            },
            metadata: ds
          }, HG, vG), (0, bs.h)(ss, null, ff, {
            kind: "accessor",
            name: "directIntensity",
            static: !1,
            private: !1,
            access: {
              has: ss => "directIntensity" in ss,
              get: ss => ss.directIntensity,
              set: (ss, ds) => {
                ss.directIntensity = ds
              }
            },
            metadata: ds
          }, UG, TG), (0, bs.h)(ss, null, Jf, {
            kind: "accessor",
            name: "environmentIntensity",
            static: !1,
            private: !1,
            access: {
              has: ss => "environmentIntensity" in ss,
              get: ss => ss.environmentIntensity,
              set: (ss, ds) => {
                ss.environmentIntensity = ds
              }
            },
            metadata: ds
          }, yG, ZG), (0, bs.h)(ss, null, Bf, {
            kind: "accessor",
            name: "useSpecularWeightFromTextureAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "useSpecularWeightFromTextureAlpha" in ss,
              get: ss => ss.useSpecularWeightFromTextureAlpha,
              set: (ss, ds) => {
                ss.useSpecularWeightFromTextureAlpha = ds
              }
            },
            metadata: ds
          }, CG, AG), (0, bs.h)(ss, null, Gf, {
            kind: "accessor",
            name: "forceAlphaTest",
            static: !1,
            private: !1,
            access: {
              has: ss => "forceAlphaTest" in ss,
              get: ss => ss.forceAlphaTest,
              set: (ss, ds) => {
                ss.forceAlphaTest = ds
              }
            },
            metadata: ds
          }, zG, aG), (0, bs.h)(ss, null, Yf, {
            kind: "accessor",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: ss => "alphaCutOff" in ss,
              get: ss => ss.alphaCutOff,
              set: (ss, ds) => {
                ss.alphaCutOff = ds
              }
            },
            metadata: ds
          }, lG, oG), (0, bs.h)(ss, null, Xf, {
            kind: "accessor",
            name: "useAmbientOcclusionFromMetallicTextureRed",
            static: !1,
            private: !1,
            access: {
              has: ss => "useAmbientOcclusionFromMetallicTextureRed" in ss,
              get: ss => ss.useAmbientOcclusionFromMetallicTextureRed,
              set: (ss, ds) => {
                ss.useAmbientOcclusionFromMetallicTextureRed = ds
              }
            },
            metadata: ds
          }, mG, IG), (0, bs.h)(ss, null, rf, {
            kind: "accessor",
            name: "useAmbientInGrayScale",
            static: !1,
            private: !1,
            access: {
              has: ss => "useAmbientInGrayScale" in ss,
              get: ss => ss.useAmbientInGrayScale,
              set: (ss, ds) => {
                ss.useAmbientInGrayScale = ds
              }
            },
            metadata: ds
          }, QG, kG), (0, bs.h)(ss, null, Ef, {
            kind: "getter",
            name: "usePhysicalLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: ss => "usePhysicalLightFalloff" in ss,
              get: ss => ss.usePhysicalLightFalloff
            },
            metadata: ds
          }, null, Af), (0, bs.h)(ss, null, qf, {
            kind: "getter",
            name: "useGLTFLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: ss => "useGLTFLightFalloff" in ss,
              get: ss => ss.useGLTFLightFalloff
            },
            metadata: ds
          }, null, Af), (0, bs.h)(ss, null, Nf, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: ss => "useObjectSpaceNormalMap" in ss,
              get: ss => ss.useObjectSpaceNormalMap,
              set: (ss, ds) => {
                ss.useObjectSpaceNormalMap = ds
              }
            },
            metadata: ds
          }, PG, nG), (0, bs.h)(ss, null, Kf, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: ss => "useParallax" in ss,
              get: ss => ss.useParallax,
              set: (ss, ds) => {
                ss.useParallax = ds
              }
            },
            metadata: ds
          }, MG, tG), (0, bs.h)(ss, null, wf, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ss => "useParallaxOcclusion" in ss,
              get: ss => ss.useParallaxOcclusion,
              set: (ss, ds) => {
                ss.useParallaxOcclusion = ds
              }
            },
            metadata: ds
          }, hG, DG), (0, bs.h)(ss, null, Lf, {
            kind: "accessor",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: ss => "parallaxScaleBias" in ss,
              get: ss => ss.parallaxScaleBias,
              set: (ss, ds) => {
                ss.parallaxScaleBias = ds
              }
            },
            metadata: ds
          }, sY, jY), (0, bs.h)(ss, null, Vf, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: ss => "disableLighting" in ss,
              get: ss => ss.disableLighting,
              set: (ss, ds) => {
                ss.disableLighting = ds
              }
            },
            metadata: ds
          }, dY, xY), (0, bs.h)(ss, null, Ff, {
            kind: "accessor",
            name: "forceIrradianceInFragment",
            static: !1,
            private: !1,
            access: {
              has: ss => "forceIrradianceInFragment" in ss,
              get: ss => ss.forceIrradianceInFragment,
              set: (ss, ds) => {
                ss.forceIrradianceInFragment = ds
              }
            },
            metadata: ds
          }, fY, JY), (0, bs.h)(ss, null, Of, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: ss => "maxSimultaneousLights" in ss,
              get: ss => ss.maxSimultaneousLights,
              set: (ss, ds) => {
                ss.maxSimultaneousLights = ds
              }
            },
            metadata: ds
          }, BY, GY), (0, bs.h)(ss, null, pf, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: ss => "invertNormalMapX" in ss,
              get: ss => ss.invertNormalMapX,
              set: (ss, ds) => {
                ss.invertNormalMapX = ds
              }
            },
            metadata: ds
          }, YY, XY), (0, bs.h)(ss, null, uf, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: ss => "invertNormalMapY" in ss,
              get: ss => ss.invertNormalMapY,
              set: (ss, ds) => {
                ss.invertNormalMapY = ds
              }
            },
            metadata: ds
          }, rY, EY), (0, bs.h)(ss, null, gf, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: ss => "twoSidedLighting" in ss,
              get: ss => ss.twoSidedLighting,
              set: (ss, ds) => {
                ss.twoSidedLighting = ds
              }
            },
            metadata: ds
          }, qY, NY), (0, bs.h)(ss, null, ef, {
            kind: "accessor",
            name: "useAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: ss => "useAlphaFresnel" in ss,
              get: ss => ss.useAlphaFresnel,
              set: (ss, ds) => {
                ss.useAlphaFresnel = ds
              }
            },
            metadata: ds
          }, KY, wY), (0, bs.h)(ss, null, Rf, {
            kind: "accessor",
            name: "useLinearAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: ss => "useLinearAlphaFresnel" in ss,
              get: ss => ss.useLinearAlphaFresnel,
              set: (ss, ds) => {
                ss.useLinearAlphaFresnel = ds
              }
            },
            metadata: ds
          }, LY, VY), (0, bs.h)(ss, null, Sf, {
            kind: "accessor",
            name: "environmentBRDFTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "environmentBRDFTexture" in ss,
              get: ss => ss.environmentBRDFTexture,
              set: (ss, ds) => {
                ss.environmentBRDFTexture = ds
              }
            },
            metadata: ds
          }, FY, iY), (0, bs.h)(ss, null, bf, {
            kind: "accessor",
            name: "forceNormalForward",
            static: !1,
            private: !1,
            access: {
              has: ss => "forceNormalForward" in ss,
              get: ss => ss.forceNormalForward,
              set: (ss, ds) => {
                ss.forceNormalForward = ds
              }
            },
            metadata: ds
          }, OY, pY), (0, bs.h)(ss, null, Wf, {
            kind: "accessor",
            name: "enableSpecularAntiAliasing",
            static: !1,
            private: !1,
            access: {
              has: ss => "enableSpecularAntiAliasing" in ss,
              get: ss => ss.enableSpecularAntiAliasing,
              set: (ss, ds) => {
                ss.enableSpecularAntiAliasing = ds
              }
            },
            metadata: ds
          }, uY, gY), (0, bs.h)(ss, null, Hf, {
            kind: "accessor",
            name: "useHorizonOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ss => "useHorizonOcclusion" in ss,
              get: ss => ss.useHorizonOcclusion,
              set: (ss, ds) => {
                ss.useHorizonOcclusion = ds
              }
            },
            metadata: ds
          }, eY, RY), (0, bs.h)(ss, null, vf, {
            kind: "accessor",
            name: "useRadianceOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ss => "useRadianceOcclusion" in ss,
              get: ss => ss.useRadianceOcclusion,
              set: (ss, ds) => {
                ss.useRadianceOcclusion = ds
              }
            },
            metadata: ds
          }, SY, bY), (0, bs.h)(ss, null, Uf, {
            kind: "accessor",
            name: "unlit",
            static: !1,
            private: !1,
            access: {
              has: ss => "unlit" in ss,
              get: ss => ss.unlit,
              set: (ss, ds) => {
                ss.unlit = ds
              }
            },
            metadata: ds
          }, WY, cY), (0, bs.h)(ss, null, Tf, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: ss => "applyDecalMapAfterDetailMap" in ss,
              get: ss => ss.applyDecalMapAfterDetailMap,
              set: (ss, ds) => {
                ss.applyDecalMapAfterDetailMap = ds
              }
            },
            metadata: ds
          }, HY, vY), (0, bs.h)(ss, null, yf, {
            kind: "accessor",
            name: "debugMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "debugMode" in ss,
              get: ss => ss.debugMode,
              set: (ss, ds) => {
                ss.debugMode = ds
              }
            },
            metadata: ds
          }, UY, TY), (0, bs.h)(ss, null, Zf, {
            kind: "getter",
            name: "transparencyMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "transparencyMode" in ss,
              get: ss => ss.transparencyMode
            },
            metadata: ds
          }, null, Af), ds && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ds
          })
        })(), ss.SSS_QUALITY_LOW = 0, ss.SSS_QUALITY_MEDIUM = 1, ss.SSS_QUALITY_HIGH = 2, ss._noiseTextures = {}, ss.ForceGLSL = !1, ss._ShaderLoader = new Kj.c((() => [Promise.all([xs.e(670), xs.e(734)]).then((() => xs(67613))), Promise.all([xs.e(675), xs.e(671), xs.e(733), xs.e(738)]).then((() => xs(67628)))]), (() => [Promise.all([xs.e(689), xs.e(691), xs.e(737)]).then((() => xs(67662))), Promise.all([xs.e(689), xs.e(692), xs.e(736), xs.e(739)]).then((() => xs(67675)))])), ss
      })(),
      jd = !1;
    jd || (jd = !0, (0, Ms.h)(), (0, mj.e)("BABYLON.OpenPBRMaterial", sd));
    var dd = xs(40298);
    class xd {
      constructor(ss) {
        this.name = Zj.e.NAME_PROCEDURALTEXTURE, this.Dw = ss
      }
      register() {
        this.Dw._beforeClearStage.registerStep(Zj.e.STEP_BEFORECLEAR_PROCEDURALTEXTURE, this, this._beforeClear)
      }
      rebuild() {}
      dispose() {}
      _beforeClear() {
        if (this.Dw.proceduralTexturesEnabled) {
          Sj.f.StartPerformanceCounter("Procedural textures", this.Dw.proceduralTextures.length > 0);
          for (let ss = 0; ss < this.Dw.proceduralTextures.length; ss++) {
            const ds = this.Dw.proceduralTextures[ss];
            ds._shouldRender() && ds.render()
          }
          Sj.f.EndPerformanceCounter("Procedural textures", this.Dw.proceduralTextures.length > 0)
        }
      }
    }
    var fd = xs(44051);
    let Jd = (() => {
      var ss;
      let ds, fs, Bs, Ys, Xs, rs = vs.i,
        Es = [],
        qs = [],
        Ns = [],
        Ks = [],
        ws = [],
        Ls = [],
        Fs = [],
        is = [],
        Os = [];
      return ss = class extends rs {
        get shaderLanguage() {
          return this._shaderLanguage
        }
        constructor(ss, ds, xs, fs) {
          let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            Gs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            Ys = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
            Xs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          super(null, fs, !Gs), this.isEnabled = ((0, bs.l)(this, Es), (0, bs.l)(this, qs, !0)), this.autoClear = ((0, bs.l)(this, Ns), (0, bs.l)(this, Ks, !0)), this.onGenerated = (0, bs.l)(this, ws), this.onGeneratedObservable = new dd.c, this.onBeforeGenerationObservable = new dd.c, this.nodeMaterialSource = null, this.defines = "", this._generateMipMaps = (0, bs.l)(this, Ls, void 0), this._drawWrapper = (0, bs.l)(this, Fs), this._textures = {}, this._size = (0, bs.l)(this, is, void 0), this._textureType = (0, bs.l)(this, Os), this._currentRefreshId = -1, this._frameId = -1, this._refreshRate = 1, this._vertexBuffers = {}, this._uniforms = new Array, this._samplers = new Array, this._floats = {}, this._ints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors4 = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._matrices = {}, this._fallbackTextureUsed = !1, this._cachedDefines = null, this._contentUpdateId = -1, this._rtWrapper = null, null === Bs || Bs instanceof vs.i ? (this._options = {}, this._fallbackTexture = Bs) : (this._options = Bs, this._fallbackTexture = Bs.fallbackTexture ?? null), this._shaderLanguage = this._options.shaderLanguage ?? 0;
          let rs = (fs = this.x_() || Vs.c.LastCreatedScene)._getComponent(Zj.e.NAME_PROCEDURALTEXTURE);
          rs || (rs = new xd(fs), fs.GGs(rs)), this._options.skipSceneRegistration || fs.proceduralTextures.push(this), this._fullEngine = fs.IK(), this.name = ss, this.isRenderTarget = !0, this._size = ds, this._textureType = Xs, this._generateMipMaps = Gs, this._drawWrapper = new fd.c(this._fullEngine), this.setFragment(xs);
          const ps = this._createRtWrapper(Ys, ds, Gs, Xs);
          this._texture = ps.texture;
          const us = [];
          us.push(1, 1), us.push(-1, 1), us.push(-1, -1), us.push(1, -1), this._vertexBuffers[ls.l.PositionKind] = new ls.l(this._fullEngine, us, ls.l.PositionKind, !1, !1, 2), this._createIndexBuffer()
        }
        _createRtWrapper(ss, ds, xs, fs) {
          return ss ? (this._rtWrapper = this._fullEngine.createRenderTargetCubeTexture(ds, {
            generateMipMaps: xs,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: fs,
            ...this._options
          }), this.setFloat("face", 0)) : (this._rtWrapper = this._fullEngine.createRenderTargetTexture(ds, {
            generateMipMaps: xs,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: fs,
            ...this._options
          }), this._rtWrapper.is3D && (this.setFloat("layer", 0), this.setInt("layerNum", 0))), this._rtWrapper
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        _setEffect(ss) {
          this._drawWrapper.effect = ss
        }
        getContent() {
          return this._contentData && this._frameId === this._contentUpdateId || (this._contentData ? this._contentData.then((ss => {
            this._contentData = this.readPixels(0, 0, ss), this._contentUpdateId = this._frameId
          })) : (this._contentData = this.readPixels(0, 0), this._contentUpdateId = this._frameId)), this._contentData
        }
        _createIndexBuffer() {
          const ss = this._fullEngine,
            ds = [];
          ds.push(0), ds.push(1), ds.push(2), ds.push(0), ds.push(2), ds.push(3), this._indexBuffer = ss.createIndexBuffer(ds)
        }
        _rebuild() {
          const ss = this._vertexBuffers[ls.l.PositionKind];
          ss && ss._rebuild(), this._createIndexBuffer(), this.refreshRate === bj.c.REFRESHRATE_RENDER_ONCE && (this.refreshRate = bj.c.REFRESHRATE_RENDER_ONCE)
        }
        reset() {
          this._drawWrapper.effect?.dispose(), this._drawWrapper.effect = null, this._cachedDefines = null
        }
        _getDefines() {
          return this.defines
        }
        executeWhenReady(ss) {
          if (this.isReady()) return void ss(this);
          const ds = this.getEffect();
          ds && ds.executeWhenCompiled((() => {
            ss(this)
          }))
        }
        isReady() {
          const ss = this._fullEngine;
          if (this.nodeMaterialSource) return this._drawWrapper.effect?.isReady() ?? !1;
          if (!this._fragment) return !1;
          if (this._fallbackTextureUsed) return !0;
          if (!this._texture) return !1;
          const ds = this._getDefines();
          if (this._drawWrapper.effect && ds === this._cachedDefines && this._drawWrapper.effect.isReady()) return !0;
          const fs = {
            vertex: "procedural",
            fragmentElement: this._fragment.fragmentElement,
            fragmentSource: this._fragment.fragmentSource,
            fragment: "string" === typeof this._fragment ? this._fragment : void 0
          };
          return this._cachedDefines !== ds && (this._cachedDefines = ds, this._drawWrapper.effect = ss.createEffect(fs, [ls.l.PositionKind], this._uniforms, this._samplers, ds, void 0, void 0, (() => {
            this._rtWrapper?.dispose(), this._rtWrapper = this._texture = null, this._fallbackTexture && (this._texture = this._fallbackTexture._texture, this._texture && this._texture.incrementReferences()), this._fallbackTextureUsed = !0
          }), void 0, this._shaderLanguage, (async () => {
            this._options.extraInitializationsAsync ? 1 === this.shaderLanguage ? await Promise.all([xs.e(742).then((() => xs(67729))), this._options.extraInitializationsAsync()]) : await Promise.all([xs.e(743).then((() => xs(67735))), this._options.extraInitializationsAsync()]) : 1 === this.shaderLanguage ? await xs.e(742).then((() => xs(67729))) : await xs.e(743).then((() => xs(67735)))
          }))), this._drawWrapper.effect.isReady()
        }
        resetRefreshCounter() {
          this._currentRefreshId = -1
        }
        setFragment(ss) {
          this._fragment = ss
        }
        get refreshRate() {
          return this._refreshRate
        }
        set refreshRate(ss) {
          this._refreshRate = ss, this.resetRefreshCounter()
        }
        _shouldRender() {
          return this.isEnabled && this.isReady() && this._texture ? !this._fallbackTextureUsed && (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, this._frameId++, !0) : (this._currentRefreshId++, !1)) : (this._texture && (this._texture.isReady = !1), !1)
        }
        getRenderSize() {
          return this._size
        }
        resize(ss, ds) {
          if (this._fallbackTextureUsed || !this._rtWrapper || !this._texture) return;
          const xs = this._texture.isCube;
          this._rtWrapper.dispose();
          const fs = this._createRtWrapper(xs, ss, ds, this._textureType);
          this._texture = fs.texture, this._size = ss, this._generateMipMaps = ds
        }
        _checkUniform(ss) {
          -1 === this._uniforms.indexOf(ss) && this._uniforms.push(ss)
        }
        setTexture(ss, ds) {
          return -1 === this._samplers.indexOf(ss) && this._samplers.push(ss), this._textures[ss] = ds, this
        }
        setFloat(ss, ds) {
          return this._checkUniform(ss), this._floats[ss] = ds, this
        }
        setInt(ss, ds) {
          return this._checkUniform(ss), this._ints[ss] = ds, this
        }
        setFloats(ss, ds) {
          return this._checkUniform(ss), this._floatsArrays[ss] = ds, this
        }
        setColor3(ss, ds) {
          return this._checkUniform(ss), this._colors3[ss] = ds, this
        }
        setColor4(ss, ds) {
          return this._checkUniform(ss), this._colors4[ss] = ds, this
        }
        setVector2(ss, ds) {
          return this._checkUniform(ss), this._vectors2[ss] = ds, this
        }
        setVector3(ss, ds) {
          return this._checkUniform(ss), this._vectors3[ss] = ds, this
        }
        setVector4(ss, ds) {
          return this._checkUniform(ss), this._vectors4[ss] = ds, this
        }
        setMatrix(ss, ds) {
          return this._checkUniform(ss), this._matrices[ss] = ds, this
        }
        render(ss) {
          const ds = this.x_();
          if (!ds) return;
          const xs = this._fullEngine;
          if (xs.enableEffect(this._drawWrapper), this.onBeforeGenerationObservable.notifyObservers(this), xs.setState(!1), !this.nodeMaterialSource) {
            for (const ss in this._textures) this._drawWrapper.effect.setTexture(ss, this._textures[ss]);
            for (const ss in this._ints) this._drawWrapper.effect.setInt(ss, this._ints[ss]);
            for (const ss in this._floats) this._drawWrapper.effect.setFloat(ss, this._floats[ss]);
            for (const ss in this._floatsArrays) this._drawWrapper.effect.setArray(ss, this._floatsArrays[ss]);
            for (const ss in this._colors3) this._drawWrapper.effect.setColor3(ss, this._colors3[ss]);
            for (const ss in this._colors4) {
              const ds = this._colors4[ss];
              this._drawWrapper.effect.setFloat4(ss, ds.r, ds.g, ds.b, ds.a)
            }
            for (const ss in this._vectors2) this._drawWrapper.effect.setVector2(ss, this._vectors2[ss]);
            for (const ss in this._vectors3) this._drawWrapper.effect.setVector3(ss, this._vectors3[ss]);
            for (const ss in this._vectors4) this._drawWrapper.effect.setVector4(ss, this._vectors4[ss]);
            for (const ss in this._matrices) this._drawWrapper.effect.setMatrix(ss, this._matrices[ss])
          }
          if (!this._texture || !this._rtWrapper) return;
          xs._enableGPUDebugMarkers && xs._debugPushGroup?.(`procedural texture generation for ${this.name}`);
          const fs = xs.currentViewport;
          if (this.isCube)
            for (let Bs = 0; Bs < 6; Bs++) xs.bindFramebuffer(this._rtWrapper, Bs, void 0, void 0, !0), xs.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._drawWrapper.effect.setFloat("face", Bs), this.autoClear && xs.clear(ds.clearColor, !0, !1, !1), xs.drawElementsType(Gs.d.TriangleFillMode, 0, 6), xs.unBindFramebuffer(this._rtWrapper, !0);
          else {
            let ss = 1;
            this._rtWrapper.is3D ? ss = this._rtWrapper.depth : this._rtWrapper.is2DArray && (ss = this._rtWrapper.layers);
            for (let fs = 0; fs < ss; fs++) {
              if (xs.bindFramebuffer(this._rtWrapper, 0, void 0, void 0, !0, 0, fs), xs.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._rtWrapper.is3D || this._rtWrapper.is2DArray) {
                this._drawWrapper.effect?.setFloat("layer", 1 !== ss ? fs / (ss - 1) : 0), this._drawWrapper.effect?.setInt("layerNum", fs);
                for (const ss in this._textures) this._drawWrapper.effect.setTexture(ss, this._textures[ss])
              }
              this.autoClear && xs.clear(ds.clearColor, !0, !1, !1), xs.drawElementsType(Gs.d.TriangleFillMode, 0, 6), xs.unBindFramebuffer(this._rtWrapper, !this._generateMipMaps)
            }
          }
          fs && xs.setViewport(fs), this.isCube && xs.generateMipMapsForCubemap(this._texture, !0), xs._enableGPUDebugMarkers && xs._debugPopGroup?.(), this.onGenerated && this.onGenerated(), this.onGeneratedObservable.notifyObservers(this)
        }
        clone() {
          const ds = this.getSize(),
            xs = new ss(this.name, ds.width, this._fragment, this.x_(), this._fallbackTexture, this._generateMipMaps);
          return xs.hasAlpha = this.hasAlpha, xs.level = this.level, xs.coordinatesMode = this.coordinatesMode, xs
        }
        dispose() {
          const ss = this.x_();
          if (!ss) return;
          const ds = ss.proceduralTextures.indexOf(this);
          ds >= 0 && ss.proceduralTextures.splice(ds, 1);
          const xs = this._vertexBuffers[ls.l.PositionKind];
          xs && (xs.dispose(), this._vertexBuffers[ls.l.PositionKind] = null), this._indexBuffer && this._fullEngine._releaseBuffer(this._indexBuffer) && (this._indexBuffer = null), this.onGeneratedObservable.clear(), this.onBeforeGenerationObservable.clear(), super.dispose()
        }
      }, (() => {
        const xs = "function" === typeof Symbol && Symbol.metadata ? Object.create(rs[Symbol.metadata] ?? null) : void 0;
        ds = [(0, Ws.I)()], fs = [(0, Ws.I)()], Bs = [(0, Ws.I)()], Ys = [(0, Ws.I)()], Xs = [(0, Ws.I)()], (0, bs.h)(ss, null, Xs, {
          kind: "getter",
          name: "refreshRate",
          static: !1,
          private: !1,
          access: {
            has: ss => "refreshRate" in ss,
            get: ss => ss.refreshRate
          },
          metadata: xs
        }, null, Es), (0, bs.h)(null, null, ds, {
          kind: "field",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isEnabled" in ss,
            get: ss => ss.isEnabled,
            set: (ss, ds) => {
              ss.isEnabled = ds
            }
          },
          metadata: xs
        }, qs, Ns), (0, bs.h)(null, null, fs, {
          kind: "field",
          name: "autoClear",
          static: !1,
          private: !1,
          access: {
            has: ss => "autoClear" in ss,
            get: ss => ss.autoClear,
            set: (ss, ds) => {
              ss.autoClear = ds
            }
          },
          metadata: xs
        }, Ks, ws), (0, bs.h)(null, null, Bs, {
          kind: "field",
          name: "_generateMipMaps",
          static: !1,
          private: !1,
          access: {
            has: ss => "_generateMipMaps" in ss,
            get: ss => ss._generateMipMaps,
            set: (ss, ds) => {
              ss._generateMipMaps = ds
            }
          },
          metadata: xs
        }, Ls, Fs), (0, bs.h)(null, null, Ys, {
          kind: "field",
          name: "_size",
          static: !1,
          private: !1,
          access: {
            has: ss => "_size" in ss,
            get: ss => ss._size,
            set: (ss, ds) => {
              ss._size = ds
            }
          },
          metadata: xs
        }, is, Os), xs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: xs
        })
      })(), ss
    })();

    function Bd(ss) {
      return "texture" in ss
    }

    function Gd(ss) {
      return "value" in ss
    }
    async function Yd(ss, ds, fs) {
      const Bs = [ds.red, ds.green, ds.blue, ds.alpha],
        Gs = [],
        Ys = [];
      for (let xs = 0; xs < 4; xs++) {
        const ss = Bs[xs];
        if (ss)
          if (Bd(ss)) {
            if (ss.sourceChannel < 0 || ss.sourceChannel > 3) throw new Error("Source channel must be between 0 and 3 (R, G, B, A)");
            let ds = Gs.indexOf(ss.texture); - 1 === ds && (ds = Gs.length, Gs.push(ss.texture)), Ys[xs] = ds
          } else {
            if (!Gd(ss)) throw new Error("Invalid channel input configuration");
            if (ss.value < 0 || ss.value > 1) throw new Error("Constant value must be between 0.0 and 1.0");
            Ys[xs] = -1
          }
        else Ys[xs] = -1
      }
      let Xs = ds.outputSize;
      if (!Xs && Gs.length > 0) {
        let ss = 0;
        for (const ds of Gs) {
          const xs = ds.getSize(),
            fs = Math.max(xs.width, xs.height);
          fs > ss && (ss = fs, Xs = xs.width === xs.height ? ss : xs)
        }
      }
      Xs = Xs || 512;
      const rs = [],
        Es = new Set;
      for (let xs = 0; xs < 4; xs++) {
        const ss = Bs[xs],
          ds = ["RED", "GREEN", "BLUE", "ALPHA"][xs];
        if (ss && Bd(ss)) {
          rs.push(`${ds}_FROM_TEXTURE`);
          const ss = Ys[xs];
          Es.add(ss)
        }
      }
      Es.forEach((ss => {
        rs.push(`USE_TEXTURE${ss}`)
      }));
      const qs = {
          type: 2,
          format: 5,
          samplingMode: 1,
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          shaderLanguage: fs.IK().isWebGPU ? 1 : 0,
          extraInitializationsAsync: async () => {
            fs.IK().isWebGPU ? await Promise.all([xs.e(740).then((() => xs(67723)))]) : await Promise.all([xs.e(741).then((() => xs(67727)))])
          },
          skipSceneRegistration: !0
        },
        Ns = new Jd(ss, Xs, "textureMerger", fs, qs);
      Ns.refreshRate = -1, Ns.defines = rs.length > 0 ? "#define " + rs.join("\n#define ") + "\n" : "";
      for (let xs = 0; xs < Gs.length; xs++) Ks = Gs[xs], (ws = Ns).uOffset = Ks.uOffset, ws.vOffset = Ks.vOffset, ws.uScale = Ks.uScale, ws.vScale = Ks.vScale, ws.uAng = Ks.uAng, ws.vAng = Ks.vAng, ws.wAng = Ks.wAng, ws.uRotationCenter = Ks.uRotationCenter, ws.vRotationCenter = Ks.vRotationCenter, Ns.setTexture(`inputTexture${xs}`, Gs[xs]);
      var Ks, ws;
      for (let xs = 0; xs < 4; xs++) {
        const ss = Bs[xs],
          ds = ["red", "green", "blue", "alpha"][xs];
        if (ss && Bd(ss)) {
          const fs = Ys[xs];
          Ns.setInt(`${ds}TextureIndex`, fs), Ns.setInt(`${ds}SourceChannel`, ss.sourceChannel)
        } else {
          let fs;
          fs = ss && Gd(ss) ? ss.value : 3 === xs ? 1 : 0, Ns.setFloat(`${ds}ConstantValue`, fs)
        }
      }
      return await new Promise(((ss, ds) => {
        Ns.executeWhenReady((() => {
          try {
            Ns.render(), ss(Ns)
          } catch (xs) {
            ds(xs instanceof Error ? xs : new Error(String(xs)))
          }
        }))
      }))
    }

    function Xd(ss, ds) {
      return {
        texture: ss,
        sourceChannel: ds
      }
    }

    function rd(ss) {
      return {
        value: ss
      }
    }

    function Ed(ss, ds, xs, fs) {
      return {
        red: ss,
        green: ds,
        blue: xs,
        alpha: fs
      }
    }
    var qd = xs(43553),
      Nd = xs(43648),
      Kd = xs(40288),
      wd = xs(43701),
      Ld = xs(43637);
    class Vd {
      constructor() {
        this.renderWidth = 512, this.renderHeight = 256, this.textureSize = 512, this.deterministicLockstep = !1, this.lockstepMaxSteps = 4
      }
    }
    class Fd extends qd.c {
      isDeterministicLockStep() {
        return this._options.deterministicLockstep
      }
      getLockstepMaxSteps() {
        return this._options.lockstepMaxSteps
      }
      getHardwareScalingLevel() {
        return 1
      }
      get supportsUniformBuffers() {
        return !!this._options?.enableMultiview || this.Fw > 1 && !this.disableUniformBuffers
      }
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new Vd;
        super(null), void 0 === ss.deterministicLockstep && (ss.deterministicLockstep = !1), void 0 !== ss.timeStep && (this._timeStep = ss.timeStep), void 0 === ss.lockstepMaxSteps && (ss.lockstepMaxSteps = 4), this._options = ss, Kd.c.SetMatrixPrecision(!!ss.useHighPrecisionMatrix), this._caps = {
          maxTexturesImageUnits: 16,
          maxVertexTextureImageUnits: 16,
          maxCombinedTexturesImageUnits: 32,
          maxTextureSize: 512,
          maxCubemapTextureSize: 512,
          maxDrawBuffers: 0,
          maxRenderTextureSize: 512,
          maxVertexAttribs: 16,
          maxVaryingVectors: 16,
          maxFragmentUniformVectors: 16,
          maxVertexUniformVectors: 16,
          shaderFloatPrecision: 10,
          standardDerivatives: !1,
          astc: null,
          pvrtc: null,
          etc1: null,
          etc2: null,
          bptc: null,
          maxAnisotropy: 0,
          uintIndices: !1,
          fragmentDepthSupported: !1,
          highPrecisionShaderSupported: !0,
          colorBufferFloat: !1,
          blendFloat: !1,
          supportFloatTexturesResolve: !1,
          rg11b10ufColorRenderable: !1,
          textureFloat: !1,
          textureFloatLinearFiltering: !1,
          textureFloatRender: !1,
          textureHalfFloat: !1,
          textureHalfFloatLinearFiltering: !1,
          textureHalfFloatRender: !1,
          textureLOD: !1,
          texelFetch: !1,
          drawBuffersExtension: !1,
          depthTextureExtension: !1,
          vertexArrayObject: !1,
          instancedArrays: !1,
          supportOcclusionQuery: !1,
          canUseTimestampForTimerQuery: !1,
          maxMSAASamples: 1,
          blendMinMax: !1,
          canUseGLInstanceID: !1,
          canUseGLVertexID: !1,
          supportComputeShaders: !1,
          supportSRGBBuffers: !1,
          supportTransformFeedbacks: !1,
          textureMaxLevel: !1,
          texture2DArrayMaxLayerCount: 128,
          disableMorphTargetTexture: !1,
          textureNorm16: !1,
          blendParametersPerTarget: !1,
          dualSourceBlending: !1,
          supportReadWriteStorageTextures: !1
        }, ss.enableMultiview && (this._caps.multiview = {
          framebufferTextureMultiviewOVR: () => {}
        }), this._features = {
          forceBitmapOverHTMLImageElement: !1,
          supportRenderAndCopyToLodForFloatTextures: !1,
          supportDepthStencilTexture: !1,
          supportShadowSamplers: !1,
          uniformBufferHardCheckMatrix: !1,
          allowTexturePrefiltering: !1,
          trackUbosInFrame: !1,
          checkUbosContentBeforeUpload: !1,
          supportCSM: !1,
          basisNeedsPOT: !1,
          support3DTextures: !1,
          needTypeSuffixInShaderConstants: !1,
          supportMSAA: !1,
          supportSSAO2: !1,
          supportIBLShadows: !1,
          supportExtendedTextureFormats: !1,
          supportSwitchCaseInShader: !1,
          supportSyncTextureRead: !1,
          needsInvertingBitmap: !1,
          useUBOBindingCache: !1,
          needShaderCodeInlining: !1,
          needToAlwaysBindUniformBuffers: !1,
          supportRenderPasses: !0,
          supportSpriteInstancing: !1,
          forceVertexBufferStrideAndOffsetMultiple4Bytes: !1,
          _checkNonFloatVertexBuffersDontRecreatePipelineContext: !1
        }, ss.renderingCanvas && (this._renderingCanvas = ss.renderingCanvas), cs.d.Log(`Babylon.js v${qd.c.Version} - Null engine`);
        const ds = "undefined" !== typeof self ? self : "undefined" !== typeof global ? global : window;
        "undefined" === typeof URL && (ds.URL = {
          createObjectURL: function() {},
          revokeObjectURL: function() {}
        }), "undefined" === typeof Blob && (ds.Blob = function() {})
      }
      createVertexBuffer(ss) {
        const ds = new Nd.e;
        return ds.references = 1, ds
      }
      createIndexBuffer(ss) {
        const ds = new Nd.e;
        return ds.references = 1, ds
      }
      clear(ss, ds, xs) {}
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._options.renderWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._options.renderHeight
      }
      setViewport(ss, ds, xs) {
        this._cachedViewport = ss
      }
      createUniformBuffer(ss) {
        const ds = new Nd.e;
        return ds.references = 1, ds.capacity = ss instanceof Array ? ss.length * Float32Array.BYTES_PER_ELEMENT : ss.byteLength, ds
      }
      createDynamicUniformBuffer(ss) {
        return this.createUniformBuffer(ss)
      }
      updateUniformBuffer(ss, ds, xs, fs) {}
      bindUniformBufferBase(ss, ds, xs) {}
      bindUniformBlock(ss, ds, xs) {}
      createShaderProgram(ss, ds, xs, fs, Bs) {
        return {
          __SPECTOR_rebuildProgram: null
        }
      }
      getUniforms(ss, ds) {
        return []
      }
      getAttributes(ss, ds) {
        return []
      }
      bindSamplers(ss) {
        this._currentEffect = null
      }
      enableEffect(ss) {
        ss = null !== ss && (0, Ld.b)(ss) ? ss.effect : ss, this._currentEffect = ss, ss && (ss.onBind && ss.onBind(ss), ss._onBindObservable && ss._onBindObservable.notifyObservers(ss))
      }
      setStateCullFaceType(ss, ds) {}
      setState(ss) {}
      setIntArray(ss, ds) {
        return !0
      }
      setIntArray2(ss, ds) {
        return !0
      }
      setIntArray3(ss, ds) {
        return !0
      }
      setIntArray4(ss, ds) {
        return !0
      }
      setFloatArray(ss, ds) {
        return !0
      }
      setFloatArray2(ss, ds) {
        return !0
      }
      setFloatArray3(ss, ds) {
        return !0
      }
      setFloatArray4(ss, ds) {
        return !0
      }
      setArray(ss, ds) {
        return !0
      }
      setArray2(ss, ds) {
        return !0
      }
      setArray3(ss, ds) {
        return !0
      }
      setArray4(ss, ds) {
        return !0
      }
      setMatrices(ss, ds) {
        return !0
      }
      setMatrix3x3(ss, ds) {
        return !0
      }
      setMatrix2x2(ss, ds) {
        return !0
      }
      setFloat(ss, ds) {
        return !0
      }
      setFloat2(ss, ds, xs) {
        return !0
      }
      setFloat3(ss, ds, xs, fs) {
        return !0
      }
      setBool(ss, ds) {
        return !0
      }
      setFloat4(ss, ds, xs, fs, Bs) {
        return !0
      }
      setAlphaMode(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._alphaMode[xs] !== ss && (this.alphaState.setAlphaBlend(0 !== ss, 0), ds || this.setDepthWrite(0 === ss), this._alphaMode[xs] = ss)
      }
      bindBuffers(ss, ds, xs) {}
      wipeCaches(ss) {
        this.preventCacheWipeBetweenFrames || (this.resetTextureCache(), this._currentEffect = null, ss && (this._currentProgram = null, this._stencilStateComposer.reset(), this.depthCullingState.reset(), this.alphaState.reset()), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null)
      }
      draw(ss, ds, xs, fs) {}
      drawElementsType(ss, ds, xs, fs) {}
      drawArraysType(ss, ds, xs, fs) {}
      _createTexture() {
        return {}
      }
      _releaseTexture(ss) {}
      createTexture(ss, ds, xs, fs) {
        let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Ys = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          Xs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
        const rs = new Wj.b(this, 1),
          Es = String(ss);
        return rs.url = Es, rs.generateMipMaps = !ds, rs.samplingMode = Bs, rs.invertY = xs, rs.baseWidth = this._options.textureSize, rs.baseHeight = this._options.textureSize, rs.width = this._options.textureSize, rs.height = this._options.textureSize, Xs && (rs.format = Xs), Ys && (rs._buffer = Ys), rs.isReady = !0, Gs && setTimeout((() => {
          Gs(rs)
        })), this._internalTexturesCache.push(rs), rs
      }
      _createHardwareRenderTargetWrapper(ss, ds, xs) {
        const fs = new wd.c(ss, ds, xs, this);
        return this._renderTargetWrapperCache.push(fs), fs
      }
      createRenderTargetTexture(ss, ds) {
        const xs = this._createHardwareRenderTargetWrapper(!1, !1, ss),
          fs = {};
        void 0 !== ds && "object" === typeof ds ? (fs.generateMipMaps = ds.generateMipMaps, fs.generateDepthBuffer = void 0 === ds.generateDepthBuffer || ds.generateDepthBuffer, fs.generateStencilBuffer = fs.generateDepthBuffer && ds.generateStencilBuffer, fs.type = void 0 === ds.type ? 0 : ds.type, fs.samplingMode = void 0 === ds.samplingMode ? 3 : ds.samplingMode) : (fs.generateMipMaps = ds, fs.generateDepthBuffer = !0, fs.generateStencilBuffer = !1, fs.type = 0, fs.samplingMode = 3);
        const Bs = new Wj.b(this, 5);
        xs.setTexture(Bs);
        const Gs = ss.width || ss,
          Ys = ss.height || ss;
        return xs._generateDepthBuffer = fs.generateDepthBuffer, xs._generateStencilBuffer = !!fs.generateStencilBuffer, Bs.baseWidth = Gs, Bs.baseHeight = Ys, Bs.width = Gs, Bs.height = Ys, Bs.isReady = !0, Bs.samples = 1, Bs.generateMipMaps = !!fs.generateMipMaps, Bs.samplingMode = fs.samplingMode, Bs.type = fs.type, this._internalTexturesCache.push(Bs), xs
      }
      createMultiviewRenderTargetTexture(ss, ds) {
        if (!this.getCaps().multiview) throw new Error("Multiview is not supported");
        const xs = this._createHardwareRenderTargetWrapper(!1, !1, {
            width: ss,
            height: ds
          }),
          fs = new Wj.b(this, 5, !0);
        return fs.baseWidth = ss, fs.baseHeight = ds, fs.width = ss, fs.height = ds, fs.isMultiview = !0, fs.isReady = !0, fs.format = 5, fs.samples = 1, xs.setTextures(fs), xs
      }
      bindMultiviewFramebuffer(ss) {
        this.bindFramebuffer(ss, void 0, void 0, void 0, !0)
      }
      createRenderTargetCubeTexture(ss, ds) {
        const xs = this._createHardwareRenderTargetWrapper(!1, !0, ss),
          fs = {
            generateMipMaps: !0,
            generateDepthBuffer: !0,
            generateStencilBuffer: !1,
            type: 0,
            samplingMode: 3,
            format: 5,
            ...ds
          };
        fs.generateStencilBuffer = fs.generateDepthBuffer && fs.generateStencilBuffer, (1 !== fs.type || this._caps.textureFloatLinearFiltering) && (2 !== fs.type || this._caps.textureHalfFloatLinearFiltering) || (fs.samplingMode = 1), xs._generateDepthBuffer = fs.generateDepthBuffer, xs._generateStencilBuffer = !!fs.generateStencilBuffer;
        const Bs = new Wj.b(this, 5);
        return Bs.baseWidth = ss, Bs.baseHeight = ss, Bs.width = ss, Bs.height = ss, Bs.isReady = !0, Bs.isCube = !0, Bs.samples = 1, Bs.generateMipMaps = !!fs.generateMipMaps, Bs.samplingMode = fs.samplingMode, Bs.type = fs.type, this._internalTexturesCache.push(Bs), xs
      }
      updateTextureSamplingMode(ss, ds) {
        ds.samplingMode = ss
      }
      createRawTexture(ss, ds, xs, fs, Bs, Gs, Ys) {
        let Xs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          rs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          Es = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const qs = new Wj.b(this, 3);
        return qs.baseWidth = ds, qs.baseHeight = xs, qs.width = ds, qs.height = xs, qs.format = fs, qs.generateMipMaps = Bs, qs.samplingMode = Ys, qs.invertY = Gs, qs._compression = Xs, qs.type = rs, qs._useSRGBBuffer = Es, this._doNotHandleContextLost || (qs._bufferView = ss), qs
      }
      updateRawTexture(ss, ds, xs, fs) {
        let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Ys = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        ss && (ss._bufferView = ds, ss.format = xs, ss.invertY = fs, ss._compression = Bs, ss.type = Gs, ss._useSRGBBuffer = Ys)
      }
      bindFramebuffer(ss, ds, xs, fs, Bs) {
        this._currentRenderTarget && this.unBindFramebuffer(this._currentRenderTarget), this._currentRenderTarget = ss, this._currentFramebuffer = null, this._cachedViewport && !Bs && this.setViewport(this._cachedViewport, xs, fs)
      }
      unBindFramebuffer(ss) {
        let ds = arguments.length > 2 ? arguments[2] : void 0;
        this._currentRenderTarget = null, ds && ds(), this._currentFramebuffer = null
      }
      createDynamicVertexBuffer(ss) {
        const ds = new Nd.e;
        return ds.references = 1, ds.capacity = 1, ds
      }
      updateDynamicTexture(ss, ds, xs) {}
      areAllEffectsReady() {
        return !0
      }
      getError() {
        return 0
      }
      _getUnpackAlignement() {
        return 1
      }
      _unpackFlipY(ss) {}
      updateDynamicIndexBuffer(ss, ds) {}
      updateDynamicVertexBuffer(ss, ds, xs, fs) {}
      _bindTextureDirectly(ss, ds) {
        return this._boundTexturesCache[this._activeChannel] !== ds && (this._boundTexturesCache[this._activeChannel] = ds, !0)
      }
      _bindTexture(ss, ds) {
        ss < 0 || this._bindTextureDirectly(0, ds)
      }
      _deleteBuffer(ss) {}
      releaseEffects() {}
      displayLoadingUI() {}
      hideLoadingUI() {}
      set loadingUIText(ss) {}
      flushFramebuffer() {}
      _uploadCompressedDataToTextureDirectly(ss, ds, xs, fs, Bs) {}
      _uploadDataToTextureDirectly(ss, ds) {}
      _uploadArrayBufferViewToTexture(ss, ds) {}
      _uploadImageToTexture(ss, ds) {}
    }
    xs(43761), xs(43795), xs(43757);
    async function Od(ss) {
      const ds = ss.getInternalTexture();
      if (!ds || 1 !== ds.source) return null;
      if (ds.invertY) {
        const ds = ss.x_()?.IK();
        if (!(ds instanceof Fd)) return null
      }
      const xs = ds._buffer;
      let fs, Gs = ss.mimeType;
      try {
        xs ? ArrayBuffer.isView(xs) ? fs = xs.buffer.slice(xs.byteOffset, xs.byteOffset + xs.byteLength) : xs instanceof ArrayBuffer ? fs = xs : xs instanceof Blob ? (fs = await xs.arrayBuffer(), Gs = xs.type || Gs) : "string" === typeof xs ? (fs = await Bs.Tools.LoadFileAsync(xs), Gs = (0, rs.e)(xs) || Gs) : "undefined" !== typeof HTMLImageElement && xs instanceof HTMLImageElement && (fs = await Bs.Tools.LoadFileAsync(xs.src), Gs = (0, rs.e)(xs.src) || Gs) : (fs = await Bs.Tools.LoadFileAsync(ds.url), Gs = (0, rs.e)(ds.url) || Gs)
      } catch {
        return null
      }
      if (fs && !Gs && ds.url) {
        const ss = ds.url.match(/^data:([^;,]+)/);
        Gs = ss ? ss[1] : (0, rs.e)(ds.url)
      }
      return fs && Gs ? {
        data: fs,
        mimeType: Gs
      } : null
    }
    const pd = 1e-6,
      ud = new Fs.Color3(.04, .04, .04),
      gd = 1024,
      ed = Fs.Color3.White(),
      Rd = Fs.Color3.BlackReadOnly;

    function Sd(ss) {
      switch (ss) {
        case "image/jpeg":
        case "image/png":
        case "image/webp":
        case "image/avif":
        case "image/ktx2":
          return !0;
        default:
          return !1
      }
    }

    function bd(ss, ds, xs) {
      if (ds < ud.r) return 0;
      const fs = ud.r,
        Bs = ss * xs / (1 - ud.r) + ds - 2 * ud.r,
        Gs = Bs * Bs - 4 * fs * (ud.r - ds);
      return ps.Clamp((-Bs + Math.sqrt(Gs)) / (2 * fs), 0, 1)
    }

    function Wd(ss) {
      const ds = ss.diffuseColor.toLinearSpace(ss.x_().IK().useExactSrgbConversions).scale(.5),
        xs = ss.alpha,
        fs = function(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new as.m(0, 1),
            xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new as.m(0, .1),
            fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new as.m(0, .1),
            Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new as.m(1300, .1);
          return function(ss, ds, xs, fs, Bs) {
            return (1 - ss) * (1 - ss) * (1 - ss) * ds + 3 * (1 - ss) * (1 - ss) * ss * xs + 3 * (1 - ss) * ss * ss * fs + ss * ss * ss * Bs
          }(Math.pow(ss / Bs.x, .333333), ds.y, xs.y, fs.y, Bs.y)
        }(ps.Clamp(ss.specularPower, 0, gd));
      return {
        baseColorFactor: [ds.r, ds.g, ds.b, xs],
        metallicFactor: 0,
        roughnessFactor: fs
      }
    }

    function cd(ss, ds) {
      ds.needAlphaBlending() ? ss.alphaMode = "BLEND" : ds.needAlphaTesting() && (ss.alphaMode = "MASK", ss.alphaCutoff = ds.alphaCutOff)
    }

    function Hd(ss, ds, xs) {
      const fs = new Uint8Array(ss * ds * 4);
      for (let Bs = 0; Bs < fs.length; Bs += 4) fs[Bs] = fs[Bs + 1] = fs[Bs + 2] = fs[Bs + 3] = 255;
      return es.c.CreateRGBATexture(fs, ss, ds, xs)
    }

    function vd(ss) {
      if (ss instanceof Uint8Array) {
        const ds = ss.length,
          xs = new Float32Array(ss.length);
        for (let fs = 0; fs < ds; ++fs) xs[fs] = ss[fs] / 255;
        return xs
      }
      if (ss instanceof Float32Array) return ss;
      throw new Error("Unsupported pixel format!")
    }
    class Ud {
      constructor(ss) {
        this._exporter = ss, this._textureMap = new Map, this._internalTextureToImage = {}
      }
      getTextureInfo(ss) {
        return ss ? this._textureMap.get(ss.uniqueId) ?? null : null
      }
      async exportStandardMaterialAsync(ss, ds) {
        const xs = Wd(ss),
          fs = {
            name: ss.name
          };
        if (null == ss.backFaceCulling || ss.backFaceCulling || (ss.twoSidedLighting || Bs.Tools.Warn(ss.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), fs.doubleSided = !0), ds) {
          const ds = [],
            Bs = ss.diffuseTexture;
          Bs && ds.push(this.exportTextureAsync(Bs).then((ss => {
            ss && (xs.baseColorTexture = ss)
          })));
          const Gs = ss.bumpTexture;
          Gs && ds.push(this.exportTextureAsync(Gs).then((ss => {
            ss && (fs.normalTexture = ss, 1 !== Gs.level && (fs.normalTexture.scale = Gs.level))
          })));
          const Ys = ss.emissiveTexture;
          Ys && (fs.emissiveFactor = [1, 1, 1], ds.push(this.exportTextureAsync(Ys).then((ss => {
            ss && (fs.emissiveTexture = ss)
          }))));
          const Xs = ss.ambientTexture;
          Xs && ds.push(this.exportTextureAsync(Xs).then((ss => {
            if (ss) {
              const ds = {
                index: ss.index
              };
              fs.occlusionTexture = ds
            }
          }))), ds.length > 0 && (this._exporter._materialNeedsUVsSet.add(ss), await Promise.all(ds))
        }(ss.alpha < 1 || ss.opacityTexture) && (ss.alphaMode === Rs.b.ALPHA_COMBINE ? fs.alphaMode = "BLEND" : Bs.Tools.Warn(ss.name + ": glTF 2.0 does not support alpha mode: " + ss.alphaMode.toString())), ss.emissiveColor && !ss.emissiveColor.equalsWithEpsilon(Rd, pd) && (fs.emissiveFactor = ss.emissiveColor.cGs()), fs.pbrMetallicRoughness = xs, cd(fs, ss), await this._finishMaterialAsync(fs, ss);
        const Gs = this._exporter._materials;
        return Gs.push(fs), Gs.length - 1
      }
      async _finishMaterialAsync(ss, ds) {
        const xs = await this._exporter._extensionsPostExportMaterialAdditionalTexturesAsync("exportMaterial", ss, ds),
          fs = [];
        for (const Bs of xs) fs.push(this.exportTextureAsync(Bs));
        await Promise.all(fs), await this._exporter._extensionsPostExportMaterialAsync("exportMaterial", ss, ds)
      }
      _resizeTexturesToSameDimensions(ss, ds, xs) {
        const fs = ss ? ss.getSize() : {
            width: 0,
            height: 0
          },
          Bs = ds ? ds.getSize() : {
            width: 0,
            height: 0
          };
        let Gs, Ys;
        return fs.width < Bs.width ? (Gs = ss && ss instanceof gs.e ? us.g.CreateResizedCopy(ss, Bs.width, Bs.height, !0) : Hd(Bs.width, Bs.height, xs), Ys = ds) : fs.width > Bs.width ? (Ys = ds && ds instanceof gs.e ? us.g.CreateResizedCopy(ds, fs.width, fs.height, !0) : Hd(fs.width, fs.height, xs), Gs = ss) : (Gs = ss, Ys = ds), {
          texture1: Gs,
          texture2: Ys
        }
      }
      async _convertSpecularGlossinessTexturesToMetallicRoughnessAsync(ss, ds, xs) {
        const fs = new Array;
        if (!ss && !ds) return await Promise.reject("diffuse and specular glossiness textures are not defined!");
        const Bs = ss ? ss.x_() : ds ? ds.x_() : null;
        if (Bs) {
          const Gs = this._resizeTexturesToSameDimensions(ss, ds, Bs),
            Ys = Gs.texture1?.getSize();
          let Xs, rs;
          const Es = Ys.width,
            qs = Ys.height,
            Ns = await Gs.texture1.readPixels(),
            Ks = await Gs.texture2.readPixels();
          if (!Ns) return await Promise.reject("Failed to retrieve pixels from diffuse texture!");
          if (Xs = vd(Ns), !Ks) return await Promise.reject("Failed to retrieve pixels from specular glossiness texture!");
          rs = vd(Ks);
          const ws = rs.byteLength,
            Ls = new Uint8Array(ws),
            Vs = new Uint8Array(ws),
            is = 4,
            Os = new Fs.Color3(0, 0, 0);
          let ps = 0,
            us = 0;
          for (let ss = 0; ss < qs; ++ss)
            for (let ds = 0; ds < Es; ++ds) {
              const fs = (Es * ss + ds) * is,
                Ys = {
                  diffuseColor: new Fs.Color3(Xs[fs], Xs[fs + 1], Xs[fs + 2]).toLinearSpace(Bs.IK().useExactSrgbConversions).multiply(xs.diffuseColor),
                  specularColor: new Fs.Color3(rs[fs], rs[fs + 1], rs[fs + 2]).toLinearSpace(Bs.IK().useExactSrgbConversions).multiply(xs.specularColor),
                  glossiness: rs[fs + 3] * xs.glossiness
                },
                qs = this._convertSpecularGlossinessToMetallicRoughness(Ys);
              Os.r = Math.max(Os.r, qs.baseColor.r), Os.g = Math.max(Os.g, qs.baseColor.g), Os.b = Math.max(Os.b, qs.baseColor.b), ps = Math.max(ps, qs.metallic), us = Math.max(us, qs.roughness), Vs[fs] = 255 * qs.baseColor.r, Vs[fs + 1] = 255 * qs.baseColor.g, Vs[fs + 2] = 255 * qs.baseColor.b, Vs[fs + 3] = Gs.texture1.hasAlpha ? 255 * Xs[fs + 3] : 255, Ls[fs] = 0, Ls[fs + 1] = 255 * qs.roughness, Ls[fs + 2] = 255 * qs.metallic, Ls[fs + 3] = 255
            }
          const gs = {
            baseColor: Os,
            metallic: ps,
            roughness: us
          };
          let es = !1,
            Rs = !1;
          for (let ss = 0; ss < qs; ++ss)
            for (let ds = 0; ds < Es; ++ds) {
              const xs = (Es * ss + ds) * is;
              Vs[xs] /= gs.baseColor.r > pd ? gs.baseColor.r : 1, Vs[xs + 1] /= gs.baseColor.g > pd ? gs.baseColor.g : 1, Vs[xs + 2] /= gs.baseColor.b > pd ? gs.baseColor.b : 1;
              const fs = Fs.Color3.FromInts(Vs[xs], Vs[xs + 1], Vs[xs + 2]).toGammaSpace(Bs.IK().useExactSrgbConversions);
              Vs[xs] = 255 * fs.r, Vs[xs + 1] = 255 * fs.g, Vs[xs + 2] = 255 * fs.b, fs.equalsWithEpsilon(ed, pd) || (Rs = !0), Ls[xs + 1] /= gs.roughness > pd ? gs.roughness : 1, Ls[xs + 2] /= gs.metallic > pd ? gs.metallic : 1;
              Fs.Color3.FromInts(255, Ls[xs + 1], Ls[xs + 2]).equalsWithEpsilon(ed, pd) || (es = !0)
            }
          return es && fs.push((0, Ss.EncodeImageAsync)(Ls, Es, qs).then((ss => {
            gs.metallicRoughnessTextureData = ss
          }))), Rs && fs.push((0, Ss.EncodeImageAsync)(Vs, Es, qs).then((ss => {
            gs.baseColorTextureData = ss
          }))), await Promise.all(fs).then((() => gs))
        }
        return await Promise.reject("_ConvertSpecularGlossinessTexturesToMetallicRoughness: Scene from textures is missing!")
      }
      _convertSpecularGlossinessToMetallicRoughness(ss) {
        const ds = this._getPerceivedBrightness(ss.diffuseColor),
          xs = this._getPerceivedBrightness(ss.specularColor),
          fs = 1 - this._getMaxComponent(ss.specularColor),
          Bs = bd(ds, xs, fs),
          Gs = ss.diffuseColor.scale(fs / (1 - ud.r) / Math.max(1 - Bs, pd)),
          Ys = ss.specularColor.subtract(ud.scale(1 - Bs)).scale(1 / Math.max(Bs, pd));
        let Xs = Fs.Color3.Lerp(Gs, Ys, Bs * Bs);
        Xs = Xs.clampToRef(0, 1, Xs);
        return {
          baseColor: Xs,
          metallic: Bs,
          roughness: 1 - ss.glossiness
        }
      }
      _getPerceivedBrightness(ss) {
        return Math.sqrt(.299 * ss.r * ss.r + .587 * ss.g * ss.g + .114 * ss.b * ss.b)
      }
      _getMaxComponent(ss) {
        return Math.max(ss.r, Math.max(ss.g, ss.b))
      }
      async _convertMetalRoughFactorsToMetallicRoughnessAsync(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs) {
        const Es = [],
          qs = {
            baseColor: ss,
            metallic: ds,
            roughness: xs
          };
        if (rs)
          if (Ys instanceof sd) {
            if (Ys.geometryOpacityTexture) {
              const ss = fs && fs.getInternalTexture() ? fs.getInternalTexture().uniqueId : 0,
                ds = Ys.geometryOpacityTexture && Ys.geometryOpacityTexture.getInternalTexture() ? Ys.geometryOpacityTexture.getInternalTexture().uniqueId : 0,
                xs = Number(`${ss}${ds}`),
                Bs = this._textureMap.get(xs);
              Bs ? Xs.baseColorTexture = Bs : Es.push(Yd("baseColorOpacityTexture", Ed(fs ? Xd(fs, 0) : rd(1), fs ? Xd(fs, 1) : rd(1), fs ? Xd(fs, 2) : rd(1), Xd(Ys.geometryOpacityTexture, 0)), Ys.x_()).then((async ss => {
                const ds = await this.exportTextureAsync(ss, xs);
                ds && (Xs.baseColorTexture = ds)
              })))
            } else fs && Es.push(this.exportTextureAsync(fs).then((ss => {
              ss && (Xs.baseColorTexture = ss)
            })));
            if (Ys._useMetallicFromMetallicTextureBlue && Bs) Es.push(this.exportTextureAsync(Bs).then((ss => {
              ss && (Xs.metallicRoughnessTexture = ss)
            })));
            else if (Gs || Bs) {
              const ss = Bs && Bs.getInternalTexture() ? Bs.getInternalTexture().uniqueId : 0,
                ds = Gs && Gs.getInternalTexture() ? Gs.getInternalTexture().uniqueId : 0,
                xs = Number(`${ss}${ds}`),
                fs = this._textureMap.get(xs);
              fs ? Xs.metallicRoughnessTexture = fs : Es.push(Yd("MetalRoughTexture", Ed(Ys.ambientOcclusionTexture ? Xd(Ys.ambientOcclusionTexture, 0) : rd(1), Gs ? Xd(Gs, 0) : rd(1), Bs ? Xd(Bs, 0) : rd(1)), Ys.x_()).then((async ss => {
                const ds = await this.exportTextureAsync(ss, xs);
                ds && (Xs.metallicRoughnessTexture = ds)
              })))
            }
          } else fs && Es.push(this.exportTextureAsync(fs).then((ss => {
            ss && (Xs.baseColorTexture = ss)
          }))), Bs && Es.push(this.exportTextureAsync(Bs).then((ss => {
            ss && (Xs.metallicRoughnessTexture = ss)
          })));
        return Es.length > 0 && (this._exporter._materialNeedsUVsSet.add(Ys), await Promise.all(Es)), qs
      }
      _getTextureSampler(ss) {
        const ds = {};
        if (!ss || !(ss instanceof gs.e)) return ds;
        const xs = this._getGLTFTextureWrapMode(ss.wrapU);
        10497 !== xs && (ds.wrapS = xs);
        const fs = this._getGLTFTextureWrapMode(ss.wrapV);
        switch (10497 !== fs && (ds.wrapT = fs), ss.samplingMode) {
          case gs.e.LINEAR_LINEAR:
            ds.magFilter = 9729, ds.minFilter = 9729;
            break;
          case gs.e.LINEAR_NEAREST:
            ds.magFilter = 9729, ds.minFilter = 9728;
            break;
          case gs.e.NEAREST_LINEAR:
            ds.magFilter = 9728, ds.minFilter = 9729;
            break;
          case gs.e.NEAREST_LINEAR_MIPLINEAR:
            ds.magFilter = 9728, ds.minFilter = 9987;
            break;
          case gs.e.NEAREST_NEAREST:
            ds.magFilter = 9728, ds.minFilter = 9728;
            break;
          case gs.e.NEAREST_LINEAR_MIPNEAREST:
            ds.magFilter = 9728, ds.minFilter = 9985;
            break;
          case gs.e.LINEAR_NEAREST_MIPNEAREST:
            ds.magFilter = 9729, ds.minFilter = 9984;
            break;
          case gs.e.LINEAR_NEAREST_MIPLINEAR:
            ds.magFilter = 9729, ds.minFilter = 9986;
            break;
          case gs.e.NEAREST_NEAREST_MIPLINEAR:
            ds.magFilter = 9728, ds.minFilter = 9986;
            break;
          case gs.e.LINEAR_LINEAR_MIPLINEAR:
            ds.magFilter = 9729, ds.minFilter = 9987;
            break;
          case gs.e.LINEAR_LINEAR_MIPNEAREST:
            ds.magFilter = 9729, ds.minFilter = 9985;
            break;
          case gs.e.NEAREST_NEAREST_MIPNEAREST:
            ds.magFilter = 9728, ds.minFilter = 9984
        }
        return ds
      }
      _getGLTFTextureWrapMode(ss) {
        switch (ss) {
          case gs.e.WRAP_ADDRESSMODE:
            return 10497;
          case gs.e.CLAMP_ADDRESSMODE:
            return 33071;
          case gs.e.MIRROR_ADDRESSMODE:
            return 33648;
          default:
            return Bs.Tools.Error(`Unsupported Texture Wrap Mode ${ss}!`), 10497
        }
      }
      async _convertSpecGlossFactorsToMetallicRoughnessAsync(ss, ds, xs) {
        const fs = {
            diffuseColor: ss._albedoColor,
            specularColor: ss._reflectivityColor,
            glossiness: ss._microSurface
          },
          Bs = ss._albedoTexture,
          Gs = ss._reflectivityTexture,
          Ys = ss._useMicroSurfaceFromReflectivityMapAlpha;
        if (Gs && !Ys) return await Promise.reject("_ConvertPBRMaterial: Glossiness values not included in the reflectivity texture are currently not supported");
        if ((Bs || Gs) && xs) {
          this._exporter._materialNeedsUVsSet.add(ss);
          const xs = this._exportTextureSampler(Bs || Gs),
            Ys = await this._convertSpecularGlossinessTexturesToMetallicRoughnessAsync(Bs, Gs, fs),
            Xs = this._exporter._textures;
          if (Ys.baseColorTextureData) {
            const ss = await this._exportImageAsync(`baseColor${Xs.length}`, Ys.baseColorTextureData);
            ds.baseColorTexture = this._exportTextureInfo(ss, xs, Bs?.coordinatesIndex)
          }
          if (Ys.metallicRoughnessTextureData) {
            const ss = await this._exportImageAsync(`metallicRoughness${Xs.length}`, Ys.metallicRoughnessTextureData);
            ds.metallicRoughnessTexture = this._exportTextureInfo(ss, xs, Gs?.coordinatesIndex)
          }
          return Ys
        }
        return this._convertSpecularGlossinessToMetallicRoughness(fs)
      }
      async exportPBRMaterialAsync(ss, ds) {
        const xs = {},
          fs = {
            name: ss.name
          },
          Bs = ss.isMetallicWorkflow();
        if (Bs) {
          const ds = ss._albedoColor,
            fs = ss.alpha;
          ds && (xs.baseColorFactor = [ds.r, ds.g, ds.b, fs])
        }
        const Gs = Bs ? await this._convertMetalRoughFactorsToMetallicRoughnessAsync(ss._albedoColor, ss._metallic, ss._roughness, ss._albedoTexture, ss._metallicTexture, ss._metallicTexture, ss, xs, ds) : await this._convertSpecGlossFactorsToMetallicRoughnessAsync(ss, xs, ds);
        await this._setMetallicRoughnessPbrMaterialAsync(Gs, ss, fs, xs, ds), await this._finishMaterialAsync(fs, ss);
        const Ys = this._exporter._materials;
        return Ys.push(fs), Ys.length - 1
      }
      async _setMetallicRoughnessPbrMaterialAsync(ss, ds, xs, fs, Gs) {
        if (cd(xs, ds), ss.baseColor.equalsWithEpsilon(ed, pd) && ps.WithinEpsilon(ds.alpha, 1, pd) || (fs.baseColorFactor = [ss.baseColor.r, ss.baseColor.g, ss.baseColor.b, ds.alpha]), null != ss.metallic && 1 !== ss.metallic && (fs.metallicFactor = ss.metallic), null != ss.roughness && 1 !== ss.roughness && (fs.roughnessFactor = ss.roughness), null == ds.backFaceCulling || ds.backFaceCulling || (ds._twoSidedLighting || Bs.Tools.Warn(ds.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), xs.doubleSided = !0), Gs) {
          const ss = [],
            Bs = ds instanceof ej ? ds._bumpTexture : ds.geometryNormalTexture;
          Bs && ss.push(this.exportTextureAsync(Bs).then((ss => {
            ss && (xs.normalTexture = ss, 1 !== Bs.level && (xs.normalTexture.scale = Bs.level))
          })));
          const Gs = ds instanceof ej ? ds._ambientTexture : ds.ambientOcclusionTexture;
          Gs && ss.push(new Promise((async ss => {
            if (ds instanceof sd && fs.metallicRoughnessTexture) {
              const ds = this._exportTextureSampler(Gs),
                xs = this._exporter._textures[fs.metallicRoughnessTexture.index].source,
                Bs = this._exportTextureInfo(xs, ds, Gs.coordinatesIndex);
              return this._textureMap.set(Gs.uniqueId, Bs), this._exporter._extensionsPostExportTextures("exporter", Bs, Gs), ss(Bs)
            }
            return ss(await this.exportTextureAsync(Gs))
          })).then((async ss => {
            if (ss) {
              const fs = {
                index: ss.index,
                texCoord: ss.texCoord,
                extensions: ss.extensions
              };
              xs.occlusionTexture = fs, fs.strength = ds instanceof ej ? ds._ambientTextureStrength : ds.ambientOcclusionTexture.level
            }
          })));
          const Ys = ds instanceof ej ? ds._emissiveTexture : ds.emissionColorTexture;
          Ys && ss.push(this.exportTextureAsync(Ys).then((ss => {
            ss && (xs.emissiveTexture = ss)
          }))), ss.length > 0 && (this._exporter._materialNeedsUVsSet.add(ds), await Promise.all(ss))
        }
        const Ys = ds instanceof ej ? ds._emissiveColor : ds.emissionColor;
        Ys.equalsWithEpsilon(Rd, pd) || (xs.emissiveFactor = Ys.cGs()), xs.pbrMetallicRoughness = fs
      }
      async exportOpenPBRMaterialAsync(ss, ds) {
        const xs = {},
          fs = {
            name: ss.name
          },
          Bs = ss.baseColor,
          Gs = ss.geometryOpacity;
        Bs && (xs.baseColorFactor = [Bs.r, Bs.g, Bs.b, Gs]);
        const Ys = await this._convertMetalRoughFactorsToMetallicRoughnessAsync(ss.baseColor, ss.baseMetalness, ss.specularRoughness, ss.baseColorTexture, ss.baseMetalnessTexture, ss.specularRoughnessTexture, ss, xs, ds);
        await this._setMetallicRoughnessPbrMaterialAsync(Ys, ss, fs, xs, ds), await this._finishMaterialAsync(fs, ss);
        const Xs = this._exporter._materials;
        return Xs.push(fs), Xs.length - 1
      }
      async exportTextureAsync(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          xs = this._textureMap.get(ds ?? ss.uniqueId);
        if (xs) return xs;
        const fs = this._exportTextureSampler(ss),
          Bs = await this._exportTextureImageAsync(ss);
        return xs = this._exportTextureInfo(Bs, fs, ss.coordinatesIndex), this._textureMap.set(ds ?? ss.uniqueId, xs), this._exporter._extensionsPostExportTextures("exporter", xs, ss), xs
      }
      async _exportTextureImageAsync(ss) {
        const ds = ss.mimeType ?? "none",
          xs = this._internalTextureToImage,
          fs = ss.getInternalTexture().uniqueId;
        xs[fs] = xs[fs] || {};
        let Gs = xs[fs][ds];
        return void 0 === Gs && (Gs = (async () => {
          const xs = await Od(ss);
          if (xs && Sd(xs.mimeType) && ("none" === ds || xs.mimeType === ds)) return await this._exportImageAsync(ss.name, new Blob([xs.data], {
            type: xs.mimeType
          }));
          let fs = "image/png";
          "none" !== ds && (Sd(ds) ? fs = ds : (fs = "image/png", Bs.Tools.Warn(`Unsupported media type: ${ds}. Exporting texture as PNG.`)));
          const Gs = ss.getSize(),
            Ys = await (0, us.e)(ss),
            Xs = await (0, Ss.EncodeImageAsync)(Ys, Gs.width, Gs.height, fs);
          return await this._exportImageAsync(ss.name, Xs)
        })(), xs[fs][ds] = Gs), await Gs
      }
      async _exportImageAsync(ss, ds) {
        const xs = this._exporter._images;
        let fs;
        if (this._exporter._shouldUseGlb) {
          fs = {
            name: ss,
            mimeType: ds.type,
            bufferView: void 0
          };
          const xs = await ds.arrayBuffer(),
            Bs = this._exporter._bufferManager.createBufferView(new Uint8Array(xs));
          this._exporter._bufferManager.setBufferView(fs, Bs)
        } else {
          const Gs = ss.replace(/\.\/|\/|\.\\|\\/g, "_"),
            Ys = function(ss) {
              switch (ss) {
                case "image/jpeg":
                  return ".jpg";
                case "image/png":
                  return ".png";
                case "image/webp":
                  return ".webp";
                case "image/avif":
                  return ".avif";
                case "image/ktx2":
                  return ".ktx2"
              }
            }(ds.type);
          let Xs = Gs + Ys;
          xs.some((ss => ss.uri === Xs)) && (Xs = `${Gs}_${Bs.Tools.RandomId()}${Ys}`), fs = {
            name: ss,
            uri: Xs
          }, this._exporter._imageData[Xs] = ds
        }
        return xs.push(fs), xs.length - 1
      }
      _exportTextureInfo(ss, ds, xs) {
        const fs = this._exporter._textures;
        let Bs = fs.findIndex((xs => xs.sampler == ds && xs.source === ss)); - 1 === Bs && (Bs = fs.length, fs.push({
          source: ss,
          sampler: ds
        }));
        const Gs = {
          index: Bs
        };
        return xs && (Gs.texCoord = xs), Gs
      }
      _exportTextureSampler(ss) {
        const ds = this._getTextureSampler(ss),
          xs = this._exporter._samplers,
          fs = xs.findIndex((ss => ss.minFilter === ds.minFilter && ss.magFilter === ds.magFilter && ss.wrapS === ds.wrapS && ss.wrapT === ds.wrapT));
        return -1 !== fs ? fs : (xs.push(ds), xs.length - 1)
      }
    }
    var Td = xs(43784),
      yd = xs(43923);
    (0, yd.d)();
    var Zd = xs(40277);
    const Cd = fs.Matrix.Compose(new fs.kK(-1, 1, 1), fs.Quaternion.Identity(), fs.kK.Zero());

    function Ad(ss, ds) {
      if (!(ss instanceof Ns.d)) return !1;
      if (ds) {
        if (!ss.getWorldMatrix().equalsWithEpsilon(fs.Matrix.IdentityReadOnly, Zd.b)) return !1
      } else {
        if (!ss.getWorldMatrix().multiplyToRef(Cd, fs.TmpVectors.Matrix[0]).equalsWithEpsilon(fs.Matrix.IdentityReadOnly, Zd.b)) return !1
      }
      return !(ss instanceof Ks.c && ss.geometry)
    }
    const zd = fs.kK.ZeroReadOnly,
      ld = fs.Quaternion.Identity(),
      od = fs.kK.OneReadOnly,
      md = new fs.kK(-1, 1, 1);

    function Id(ss, ds) {
      const {
        byteOffset: xs,
        byteStride: fs,
        type: Bs,
        normalized: Gs
      } = ss, Ys = ss.getSize(), Xs = ds.reduce(((ss, ds) => ds.getTotalVertices() > ss ? ds.getTotalVertices() : ss), -Number.MAX_VALUE);
      return {
        byteOffset: xs,
        byteStride: fs,
        componentCount: Ys,
        type: Bs,
        count: Xs * Ys,
        normalized: Gs,
        totalVertices: Xs,
        kind: ss.getKind()
      }
    }

    function Qd(ss) {
      switch (ss) {
        case "MAT2":
        case "VEC4":
          return 4;
        case "MAT3":
          return 9;
        case "MAT4":
          return 16;
        case "SCALAR":
          return 1;
        case "VEC2":
          return 2;
        case "VEC3":
          return 3
      }
    }

    function kd(ss) {
      switch (ss) {
        case qs.f.PositionKind:
        case qs.f.NormalKind:
        case qs.f.TangentKind:
        case qs.f.ColorKind:
        case qs.f.MatricesIndicesKind:
        case qs.f.MatricesIndicesExtraKind:
        case qs.f.MatricesWeightsKind:
        case qs.f.MatricesWeightsExtraKind:
        case qs.f.UVKind:
        case qs.f.UV2Kind:
        case qs.f.UV3Kind:
        case qs.f.UV4Kind:
        case qs.f.UV5Kind:
        case qs.f.UV6Kind:
          return !0
      }
      return !1
    }

    function Pd(ss) {
      const ds = Math.sqrt(ss.x * ss.x + ss.y * ss.y + ss.z * ss.z);
      ds > 0 && (ss.x /= ds, ss.y /= ds, ss.z /= ds)
    }

    function nd(ss) {
      return ss.x *= -1, ss
    }

    function Md(ss) {
      if (ss.x * ss.x + ss.y * ss.y > .5) {
        const ds = Math.abs(ss.x),
          xs = Math.abs(ss.y);
        if (ds > xs) {
          const xs = Math.sign(ss.x);
          ss.x = ds, ss.y *= -xs, ss.z *= -xs, ss.w *= xs
        } else {
          const ds = Math.sign(ss.y);
          ss.x *= -ds, ss.y = xs, ss.z *= ds, ss.w *= -ds
        }
      } else {
        const ds = Math.abs(ss.z),
          xs = Math.abs(ss.w);
        if (ds > xs) {
          const xs = Math.sign(ss.z);
          ss.x *= -xs, ss.y *= xs, ss.z = ds, ss.w *= -xs
        } else {
          const ds = Math.sign(ss.w);
          ss.x *= ds, ss.y *= -ds, ss.z *= -ds, ss.w = xs
        }
      }
      return ss
    }

    function td(ss) {
      ss.Bfs(-ss.z, ss.w, ss.x, -ss.y)
    }

    function hd(ss, ds) {
      const xs = fs.kK.FromArrayToRef(ds.translation || [0, 0, 0], 0, fs.TmpVectors.kK[0]),
        Bs = fs.Quaternion.FromArrayToRef(ds.rotation || [0, 0, 0, 1], 0, fs.TmpVectors.Quaternion[0]),
        Gs = fs.Matrix.ComposeToRef(od, Bs, xs, fs.TmpVectors.Matrix[0]),
        Ys = fs.kK.FromArrayToRef(ss.translation || [0, 0, 0], 0, fs.TmpVectors.kK[2]),
        Xs = fs.Quaternion.FromArrayToRef(ss.rotation || [0, 0, 0, 1], 0, fs.TmpVectors.Quaternion[1]),
        rs = fs.Matrix.ComposeToRef(od, Xs, Ys, fs.TmpVectors.Matrix[1]);
      Gs.multiplyToRef(rs, rs), rs.decompose(void 0, Bs, xs), xs.equalsWithEpsilon(zd, Zd.b) ? delete ds.translation : ds.translation = xs.cGs(), Bs.equalsWithEpsilon(ld, Zd.b) ? delete ds.rotation : ds.rotation = Bs.cGs(), ds.scale && delete ds.scale
    }

    function Dd(ss, ds) {
      if (!(ds instanceof Ns.d)) return !1;
      if (!(1 === ds.getChildren().length && 0 === ss.getChildren().length && ss.parent === ds)) return !1;
      const xs = ss.x_(),
        fs = ss instanceof yd.h && !xs.useRightHandedSystem ? md : od;
      return !!ds.yE.equalsWithEpsilon(fs, Zd.b) || (cs.d.Warn(`Cannot collapse node ${ss.name} into parent node ${ds.name} with modified scaling.`), !1)
    }

    function sx(ss) {
      if (ss instanceof Array) {
        const ds = new Float32Array(ss);
        return new Uint8Array(ds.buffer, ds.byteOffset, ds.byteLength)
      }
      return ArrayBuffer.isView(ss) ? new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength) : new Uint8Array(ss)
    }

    function jx(ss, ds) {
      for (const [xs, fs] of Object.entries(ss)) {
        const Bs = ds[xs];
        (Array.isArray(fs) && Array.isArray(Bs) && dx(fs, Bs) || fs === Bs) && delete ss[xs]
      }
      return ss
    }

    function dx(ss, ds) {
      return ss.length === ds.length && ss.every(((ss, xs) => ss === ds[xs]))
    }
    const xx = new Map([
      [Int8Array, (ss, ds, xs) => ss.setInt8(ds, xs)],
      [Uint8Array, (ss, ds, xs) => ss.setUint8(ds, xs)],
      [Uint8ClampedArray, (ss, ds, xs) => ss.setUint8(ds, xs)],
      [Int16Array, (ss, ds, xs) => ss.setInt16(ds, xs, !0)],
      [Uint16Array, (ss, ds, xs) => ss.setUint16(ds, xs, !0)],
      [Int32Array, (ss, ds, xs) => ss.setInt32(ds, xs, !0)],
      [Uint32Array, (ss, ds, xs) => ss.setUint32(ds, xs, !0)],
      [Float32Array, (ss, ds, xs) => ss.setFloat32(ds, xs, !0)],
      [Float64Array, (ss, ds, xs) => ss.setFloat64(ds, xs, !0)]
    ]);
    class fx {
      writeTypedArray(ss) {
        this._checkGrowBuffer(ss.byteLength);
        const ds = xx.get(ss.constructor);
        for (let xs = 0; xs < ss.length; xs++) ds(this._dataView, this._byteOffset, ss[xs]), this._byteOffset += ss.BYTES_PER_ELEMENT
      }
      constructor(ss) {
        this._data = new Uint8Array(ss), this._dataView = new DataView(this._data.buffer), this._byteOffset = 0
      }
      get byteOffset() {
        return this._byteOffset
      }
      getOutputData() {
        return new Uint8Array(this._data.buffer, 0, this._byteOffset)
      }
      writeUInt8(ss) {
        this._checkGrowBuffer(1), this._dataView.setUint8(this._byteOffset, ss), this._byteOffset++
      }
      writeInt8(ss) {
        this._checkGrowBuffer(1), this._dataView.setInt8(this._byteOffset, ss), this._byteOffset++
      }
      writeInt16(ss) {
        this._checkGrowBuffer(2), this._dataView.setInt16(this._byteOffset, ss, !0), this._byteOffset += 2
      }
      writeUInt16(ss) {
        this._checkGrowBuffer(2), this._dataView.setUint16(this._byteOffset, ss, !0), this._byteOffset += 2
      }
      writeInt32(ss) {
        this._checkGrowBuffer(4), this._dataView.setInt32(this._byteOffset, ss, !0), this._byteOffset += 4
      }
      writeUInt32(ss) {
        this._checkGrowBuffer(4), this._dataView.setUint32(this._byteOffset, ss, !0), this._byteOffset += 4
      }
      writeFloat32(ss) {
        this._checkGrowBuffer(4), this._dataView.setFloat32(this._byteOffset, ss, !0), this._byteOffset += 4
      }
      writeFloat64(ss) {
        this._checkGrowBuffer(8), this._dataView.setFloat64(this._byteOffset, ss, !0), this._byteOffset += 8
      }
      _checkGrowBuffer(ss) {
        const ds = this.byteOffset + ss;
        if (ds > this._data.byteLength) {
          const ss = new Uint8Array(2 * ds);
          ss.set(this._data), this._data = ss, this._dataView = new DataView(this._data.buffer)
        }
      }
    }

    function Jx(ss) {
      return ss % 4 === 0 ? 4 : ss % 2 === 0 ? 2 : 1
    }
    class Bx {
      constructor() {
        this._bufferViewToData = new Map, this._bufferViewToProperties = new Map, this._accessorToBufferView = new Map
      }
      generateBinary(ss) {
        let ds = 0;
        this._bufferViewToData.forEach((ss => {
          ds += ss.byteLength
        }));
        const xs = new fx(ds),
          fs = Array.from(this._bufferViewToData.keys()).sort(((ss, ds) => Jx(ds.byteLength) - Jx(ss.byteLength)));
        for (const Bs of fs) {
          Bs.byteOffset = xs.byteOffset, ss.push(Bs);
          const ds = ss.length - 1,
            fs = this.getPropertiesWithBufferView(Bs);
          for (const ss of fs) ss.bufferView = ds;
          xs.writeTypedArray(this._bufferViewToData.get(Bs)), this._bufferViewToData.delete(Bs)
        }
        return xs.getOutputData()
      }
      createBufferView(ss, ds) {
        const xs = {
          buffer: 0,
          byteOffset: void 0,
          byteLength: ss.byteLength,
          byteStride: ds
        };
        return this._bufferViewToData.set(xs, ss), xs
      }
      createAccessor(ss, ds, xs, fs, Bs, Gs, Ys) {
        this._verifyBufferView(ss);
        const Xs = {
          bufferView: void 0,
          componentType: xs,
          count: fs,
          type: ds,
          min: Gs?.min,
          max: Gs?.max,
          normalized: Ys,
          byteOffset: Bs
        };
        return this.setBufferView(Xs, ss), this._accessorToBufferView.set(Xs, ss), Xs
      }
      setBufferView(ss, ds) {
        this._verifyBufferView(ds);
        this.getPropertiesWithBufferView(ds).push(ss)
      }
      removeBufferView(ss) {
        const ds = this.getPropertiesWithBufferView(ss);
        for (const xs of ds) void 0 !== xs.bufferView && delete xs.bufferView;
        this._bufferViewToData.delete(ss), this._bufferViewToProperties.delete(ss), this._accessorToBufferView.forEach(((ds, xs) => {
          ds === ss && (void 0 !== xs.byteOffset && delete xs.byteOffset, this._accessorToBufferView.delete(xs))
        }))
      }
      getBufferView(ss) {
        const ds = this._accessorToBufferView.get(ss);
        return this._verifyBufferView(ds), ds
      }
      getPropertiesWithBufferView(ss) {
        return this._verifyBufferView(ss), this._bufferViewToProperties.set(ss, this._bufferViewToProperties.get(ss) ?? []), this._bufferViewToProperties.get(ss)
      }
      getData(ss) {
        return this._verifyBufferView(ss), this._bufferViewToData.get(ss)
      }
      _verifyBufferView(ss) {
        if (void 0 === ss || !this._bufferViewToData.has(ss)) throw new Error(`BufferView ${ss} not found in BufferManager.`)
      }
    }
    var Gx = xs(43928);
    (0, Gx.f)();
    var Yx = xs(44190);
    (0, Yx.h)();
    var Xx = xs(43983),
      rx = xs(44815);
    (0, rx.e)();
    let Ex = (() => {
      var ss;
      let ds, xs, fs = [],
        Bs = [],
        Gs = [],
        Ys = [];
      return ss = class {
        get influence() {
          return this._influence
        }
        set influence(ss) {
          if (this._influence === ss) return;
          const ds = this._influence;
          this._influence = ss, this.onInfluenceChanged.hasObservers() && this.onInfluenceChanged.notifyObservers(0 === ds || 0 === ss)
        }
        get animationPropertiesOverride() {
          return !this._animationPropertiesOverride && this._scene ? this._scene.animationPropertiesOverride : this._animationPropertiesOverride
        }
        set animationPropertiesOverride(ss) {
          this._animationPropertiesOverride = ss
        }
        constructor(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            Xs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
          this.name = ss, this.animations = [], this._positions = null, this._normals = null, this._tangents = null, this._uvs = null, this._uv2s = null, this._colors = null, this._uniqueId = 0, this.onInfluenceChanged = new dd.c, this._onDataLayoutChanged = new dd.c, this.id = (0, bs.l)(this, fs, void 0), this.morphTargetManager = ((0, bs.l)(this, Bs), (0, bs.l)(this, Gs, null)), this._animationPropertiesOverride = ((0, bs.l)(this, Ys), null), this.id = ss, this.morphTargetManager = Xs, this._scene = xs || Vs.c.LastCreatedScene, this.influence = ds, this._scene && (this._uniqueId = this._scene.getUniqueId())
        }
        get uniqueId() {
          return this._uniqueId
        }
        get hasPositions() {
          return !!this._positions
        }
        get hasNormals() {
          return !!this._normals
        }
        get hasTangents() {
          return !!this._tangents
        }
        get hasUVs() {
          return !!this._uvs
        }
        get hasUV2s() {
          return !!this._uv2s
        }
        get hasColors() {
          return !!this._colors
        }
        get vertexCount() {
          return this._positions ? this._positions.length / 3 : this._normals ? this._normals.length / 3 : this._tangents ? this._tangents.length / 3 : this._uvs ? this._uvs.length / 2 : this._uv2s ? this._uv2s.length / 2 : this._colors ? this._colors.length / 4 : 0
        }
        pEs(ss) {
          const ds = this.hasPositions;
          this._positions = ss, ds !== this.hasPositions && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getPositions() {
          return this._positions
        }
        setNormals(ss) {
          const ds = this.hasNormals;
          this._normals = ss, ds !== this.hasNormals && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getNormals() {
          return this._normals
        }
        setTangents(ss) {
          const ds = this.hasTangents;
          this._tangents = ss, ds !== this.hasTangents && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getTangents() {
          return this._tangents
        }
        setUVs(ss) {
          const ds = this.hasUVs;
          this._uvs = ss, ds !== this.hasUVs && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUVs() {
          return this._uvs
        }
        setUV2s(ss) {
          const ds = this.hasUV2s;
          this._uv2s = ss, ds !== this.hasUV2s && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUV2s() {
          return this._uv2s
        }
        setColors(ss) {
          const ds = this.hasColors;
          this._colors = ss, ds !== this.hasColors && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getColors() {
          return this._colors
        }
        clone() {
          const ds = Rj.b.Clone((() => new ss(this.name, this.influence, this._scene, this.morphTargetManager)), this);
          return ds._positions = this._positions, ds._normals = this._normals, ds._tangents = this._tangents, ds._uvs = this._uvs, ds._uv2s = this._uv2s, ds._colors = this._colors, ds
        }
        serialize() {
          const ss = {};
          return ss.name = this.name, ss.influence = this.influence, null != this.id && (ss.id = this.id), ss.uniqueId = this.uniqueId, ss.positions = Array.prototype.slice.call(this.getPositions()), this.hasNormals && (ss.normals = Array.prototype.slice.call(this.getNormals())), this.hasTangents && (ss.tangents = Array.prototype.slice.call(this.getTangents())), this.hasUVs && (ss.uvs = Array.prototype.slice.call(this.getUVs())), this.hasUV2s && (ss.uv2s = Array.prototype.slice.call(this.getUV2s())), this.hasColors && (ss.colors = Array.prototype.slice.call(this.getColors())), Rj.b.AppendSerializedAnimations(this, ss), ss
        }
        getClassName() {
          return "MorphTarget"
        }
        static Parse(ds, xs) {
          let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
          const Bs = new ss(ds.name, ds.influence, xs, fs);
          if (Bs.pEs(ds.positions), null != ds.id && (Bs.id = ds.id), ds.normals && Bs.setNormals(ds.normals), ds.tangents && Bs.setTangents(ds.tangents), ds.uvs && Bs.setUVs(ds.uvs), ds.uv2s && Bs.setUV2s(ds.uv2s), ds.colors && Bs.setColors(ds.colors), ds.animations) {
            for (let ss = 0; ss < ds.animations.length; ss++) {
              const xs = ds.animations[ss],
                fs = (0, mj.c)("BABYLON.Animation");
              fs && Bs.animations.push(fs.Parse(xs))
            }
            ds.autoAnimate && xs && xs.beginAnimation(Bs, ds.autoAnimateFrom, ds.autoAnimateTo, ds.autoAnimateLoop, ds.autoAnimateSpeed || 1)
          }
          return Bs
        }
        static FromMesh(ds, xs, fs) {
          xs || (xs = ds.name);
          const Bs = new ss(xs, fs, ds.x_(), ds.morphTargetManager);
          return Bs.pEs(ds.getVerticesData(ls.l.PositionKind)), ds.isVerticesDataPresent(ls.l.NormalKind) && Bs.setNormals(ds.getVerticesData(ls.l.NormalKind)), ds.isVerticesDataPresent(ls.l.TangentKind) && Bs.setTangents(ds.getVerticesData(ls.l.TangentKind)), ds.isVerticesDataPresent(ls.l.UVKind) && Bs.setUVs(ds.getVerticesData(ls.l.UVKind)), ds.isVerticesDataPresent(ls.l.UV2Kind) && Bs.setUV2s(ds.getVerticesData(ls.l.UV2Kind)), ds.isVerticesDataPresent(ls.l.ColorKind) && Bs.setColors(ds.getVerticesData(ls.l.ColorKind)), Bs
        }
      }, (() => {
        const Xs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ds = [(0, Ws.I)()], xs = [(0, Ws.I)()], (0, bs.h)(null, null, ds, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: ss => "id" in ss,
            get: ss => ss.id,
            set: (ss, ds) => {
              ss.id = ds
            }
          },
          metadata: Xs
        }, fs, Bs), (0, bs.h)(null, null, xs, {
          kind: "field",
          name: "morphTargetManager",
          static: !1,
          private: !1,
          access: {
            has: ss => "morphTargetManager" in ss,
            get: ss => ss.morphTargetManager,
            set: (ss, ds) => {
              ss.morphTargetManager = ds
            }
          },
          metadata: Xs
        }, Gs, Ys), Xs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Xs
        })
      })(), ss
    })();
    var qx, Nx = xs(44904),
      Kx = xs(43974);
    ! function(ss) {
      ss[ss.INTANGENT = 0] = "INTANGENT", ss[ss.OUTTANGENT = 1] = "OUTTANGENT"
    }(qx || (qx = {}));
    class wx {
      static _IsTransformable(ss) {
        return ss && (ss instanceof Ns.d || ss instanceof Gx.b || ss instanceof Kx.e)
      }
      static _CreateNodeAnimation(ss, ds, xs, fs, Gs) {
        if (this._IsTransformable(ss)) {
          const Ys = [],
            Xs = [],
            rs = ds.getKeys(),
            Es = wx._CalculateMinMaxKeyFrames(rs),
            qs = wx._DeduceInterpolation(rs, xs, fs),
            Ns = qs.interpolationType,
            Ks = qs.shouldBakeAnimation;
          if (Ks ? wx._CreateBakedAnimation(ss, ds, xs, Es.min, Es.max, ds.framePerSecond, Gs, Ys, Xs, Es, fs) : "LINEAR" === Ns || "STEP" === Ns ? wx._CreateLinearOrStepAnimation(ss, ds, xs, Ys, Xs, fs) : "CUBICSPLINE" === Ns ? wx._CreateCubicSplineAnimation(ss, ds, xs, Ys, Xs, fs) : wx._CreateBakedAnimation(ss, ds, xs, Es.min, Es.max, ds.framePerSecond, Gs, Ys, Xs, Es, fs), Ys.length && Xs.length) {
            return {
              inputs: Ys,
              outputs: Xs,
              samplerInterpolation: Ns,
              inputsMin: Ks ? Es.min : Bs.Tools.FloatRound(Es.min / ds.framePerSecond),
              inputsMax: Ks ? Es.max : Bs.Tools.FloatRound(Es.max / ds.framePerSecond)
            }
          }
        }
        return null
      }
      static _DeduceAnimationInfo(ss) {
        let ds = null,
          xs = "VEC3",
          fs = !1;
        const Gs = ss.targetProperty.split(".");
        switch (Gs[0]) {
          case "yE":
            ds = "scale";
            break;
          case "position":
            ds = "translation";
            break;
          case "rotation":
            xs = "VEC4", ds = "rotation";
            break;
          case "rotationQuaternion":
            xs = "VEC4", fs = !0, ds = "rotation";
            break;
          case "influence":
            xs = "SCALAR", ds = "weights";
            break;
          default:
            Bs.Tools.Error(`Unsupported animatable property ${Gs[0]}`)
        }
        return ds ? {
          animationChannelTargetPath: ds,
          dataAccessorType: xs,
          useQuaternion: fs
        } : (Bs.Tools.Error("animation channel target path and data accessor type could be deduced"), null)
      }
      static _CreateNodeAnimationFromNodeAnimations(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs) {
        let Ns;
        if (wx._IsTransformable(ss) && ss.animations)
          for (const Ks of ss.animations) {
            if (qs && !qs(Ks)) continue;
            const Bs = wx._DeduceAnimationInfo(Ks);
            Bs && (Ns = {
              name: Ks.name,
              samplers: [],
              channels: []
            }, wx._AddAnimation(`${Ks.name}`, Ks.hasRunningRuntimeAnimations ? ds : Ns, ss, Ks, Bs.dataAccessorType, Bs.animationChannelTargetPath, fs, Gs, Ys, Xs, Bs.useQuaternion, rs, Es), Ns.samplers.length && Ns.channels.length && xs.push(Ns))
          }
      }
      static _CreateMorphTargetAnimationFromMorphTargetAnimations(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs) {
        let Ns;
        if (ss instanceof Nx.e) {
          const Bs = ss.morphTargetManager;
          if (Bs)
            for (let Ks = 0; Ks < Bs.numTargets; ++Ks) {
              const ws = Bs.getTarget(Ks);
              for (const Ls of ws.animations) {
                if (qs && !qs(Ls)) continue;
                const ws = new rx.c(`${Ls.name}`, "influence", Ls.framePerSecond, Ls.dataType, Ls.gJ, Ls.enableBlending),
                  Vs = [],
                  Fs = Ls.getKeys();
                for (let ss = 0; ss < Fs.length; ++ss) {
                  const ds = Fs[ss];
                  for (let ss = 0; ss < Bs.numTargets; ++ss) ss == Ks ? Vs.push(ds) : Vs.push({
                    frame: ds.frame,
                    value: 0
                  })
                }
                ws.setKeys(Vs, !0);
                const is = wx._DeduceAnimationInfo(ws);
                is && (Ns = {
                  name: ws.name,
                  samplers: [],
                  channels: []
                }, wx._AddAnimation(Ls.name, Ls.hasRunningRuntimeAnimations ? ds : Ns, ss, ws, is.dataAccessorType, is.animationChannelTargetPath, fs, Gs, Ys, Xs, is.useQuaternion, rs, Es, Bs.numTargets), Ns.samplers.length && Ns.channels.length && xs.push(Ns))
              }
            }
        }
      }
      static _CreateNodeAndMorphAnimationFromAnimationGroups(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es) {
        let qs;
        if (ss.animationGroups) {
          const Ns = ss.animationGroups;
          for (const Ks of Ns) {
            const Ns = new Map,
              ws = new Map,
              Ls = new Set,
              Vs = Ks.to - Ks.from;
            qs = {
              name: Ks.name,
              channels: [],
              samplers: []
            };
            for (let ds = 0; ds < Ks.targetedAnimations.length; ++ds) {
              const Es = Ks.targetedAnimations[ds],
                Vs = Es.target,
                Fs = Es.animation;
              if (rs && !rs(Fs)) continue;
              const is = Xs.has(Vs);
              if (this._IsTransformable(Vs) || 1 === Vs.length && this._IsTransformable(Vs[0])) {
                const ss = wx._DeduceAnimationInfo(Es.animation);
                if (ss) {
                  const ds = this._IsTransformable(Vs) ? Vs : this._IsTransformable(Vs[0]) ? Vs[0] : null;
                  ds && wx._AddAnimation(`${Fs.name}`, qs, ds, Fs, ss.dataAccessorType, ss.animationChannelTargetPath, xs, fs, Bs, Gs, ss.useQuaternion, Ys, is)
                }
              } else if (Vs instanceof Ex || 1 === Vs.length && Vs[0] instanceof Ex) {
                if (wx._DeduceAnimationInfo(Es.animation)) {
                  const ds = Vs instanceof Ex ? Vs : Vs[0];
                  if (ds) {
                    const xs = ss.morphTargetManagers.find((ss => {
                      for (let xs = 0; xs < ss.numTargets; ++xs)
                        if (ss.getTarget(xs) === ds) return !0;
                      return !1
                    }));
                    if (xs) {
                      const fs = ss.meshes.find((ss => ss.morphTargetManager === xs));
                      fs && (Ns.has(fs) || Ns.set(fs, new Map), Ns.get(fs)?.set(ds, Fs), Ls.add(fs), ws.set(fs, Fs))
                    }
                  }
                }
              }
            }
            Ls.forEach((ss => {
              const ds = ss.morphTargetManager;
              let Xs = null;
              const rs = [],
                Es = ws.get(ss).getKeys(),
                Ls = Es.length;
              for (let xs = 0; xs < Ls; ++xs)
                for (let fs = 0; fs < ds.numTargets; ++fs) {
                  const Bs = ds.getTarget(fs),
                    Gs = Ns.get(ss);
                  if (Gs) {
                    const ds = Gs.get(Bs);
                    ds ? (Xs || (Xs = new rx.c(`${Ks.name}_${ss.name}_MorphWeightAnimation`, "influence", ds.framePerSecond, rx.c.ANIMATIONTYPE_FLOAT, ds.gJ, ds.enableBlending)), rs.push(ds.getKeys()[xs])) : rs.push({
                      frame: Ks.from + Vs / Ls * xs,
                      value: Bs.influence,
                      inTangent: Es[0].inTangent ? 0 : void 0,
                      outTangent: Es[0].outTangent ? 0 : void 0
                    })
                  }
                }
              Xs.setKeys(rs, !0);
              const Fs = wx._DeduceAnimationInfo(Xs);
              Fs && wx._AddAnimation(`${Ks.name}_${ss.name}_MorphWeightAnimation`, qs, ss, Xs, Fs.dataAccessorType, Fs.animationChannelTargetPath, xs, fs, Bs, Gs, Fs.useQuaternion, Ys, !1, ds?.numTargets)
            })), qs.channels.length && qs.samplers.length && (Es?.set(Ks, ds.length), ds.push(qs))
          }
        }
      }
      static _AddAnimation(ss, ds, xs, Bs, Gs, Ys, Xs, rs, Es, qs, Ns, Ks, ws, Ls) {
        const Vs = wx._CreateNodeAnimation(xs, Bs, Ys, Ns, Ks);
        let Fs, is, Os, ps, us, gs;
        if (Vs) {
          if (Ls) {
            let ss, ds = 0;
            const xs = [];
            for (; Vs.inputs.length > 0;) ss = Vs.inputs.shift(), ds % Ls == 0 && xs.push(ss), ds++;
            Vs.inputs = xs
          }
          const ss = Xs.get(xs),
            Bs = new Float32Array(Vs.inputs);
          Fs = rs.createBufferView(Bs), is = rs.createAccessor(Fs, "SCALAR", 5126, Vs.inputs.length, void 0, {
            min: [Vs.inputsMin],
            max: [Vs.inputsMax]
          }), qs.push(is), Os = qs.length - 1;
          const Es = new fs.Quaternion,
            Ns = new fs.kK,
            Ks = new fs.kK,
            es = xs instanceof Gx.b,
            Rs = Qd(Gs),
            Ss = new Float32Array(Vs.outputs.length * Rs);
          Vs.outputs.forEach((function(ss, ds) {
            let xs = ss;
            switch (Ys) {
              case "translation":
                ws && (fs.kK.FromArrayToRef(ss, 0, Ks), nd(Ks), Ks.toArray(xs));
                break;
              case "rotation":
                4 === ss.length ? fs.Quaternion.FromArrayToRef(ss, 0, Es) : (xs = new Array(4), fs.kK.FromArrayToRef(ss, 0, Ns), fs.Quaternion.FromEulerVectorToRef(Ns, Es)), ws && (Md(Es), es && td(Es)), Es.toArray(xs)
            }
            Ss.set(xs, ds * Rs)
          })), Fs = rs.createBufferView(Ss), is = rs.createAccessor(Fs, Gs, 5126, Vs.outputs.length), qs.push(is), ps = qs.length - 1, us = {
            interpolation: Vs.samplerInterpolation,
            input: Os,
            output: ps
          }, ds.samplers.push(us), gs = {
            sampler: ds.samplers.length - 1,
            target: {
              node: ss,
              path: Ys
            }
          }, ds.channels.push(gs)
        }
      }
      static _CreateBakedAnimation(ss, ds, xs, Gs, Ys, Xs, rs, Es, qs, Ns, Ks) {
        let ws;
        const Ls = fs.Quaternion.Identity();
        let Vs, Fs, is, Os, ps, us = null,
          gs = null;
        Ns.min = Bs.Tools.FloatRound(Gs / Xs);
        const es = ds.getKeys();
        for (let fs = 0, Rs = es.length; fs < Rs; ++fs) {
          if (Fs = es[fs], fs + 1 < Rs)
            if (is = es[fs + 1], Fs.value.equals && Fs.value.equals(is.value) || Fs.value === is.value) {
              if (0 !== fs) continue;
              ps = Fs.frame
            } else ps = is.frame;
          else {
            if (Os = es[fs - 1], Fs.value.equals && Fs.value.equals(Os.value) || Fs.value === Os.value) continue;
            ps = Ys
          }
          if (ps)
            for (let fs = Fs.frame; fs <= ps; fs += rs) {
              if (Vs = Bs.Tools.FloatRound(fs / Xs), Vs === us) continue;
              us = Vs, gs = Vs;
              const Gs = {
                key: 0,
                repeatCount: 0,
                gJ: ds.gJ
              };
              ws = ds._interpolate(fs, Gs), wx._SetInterpolatedValue(ss, ws, Vs, ds, xs, Ls, Es, qs, Ks)
            }
        }
        gs && (Ns.max = gs)
      }
      static _ConvertFactorToVector3OrQuaternion(ss, ds, xs, Gs, Ys) {
        const Xs = wx._GetBasePositionRotationOrScale(ds, Gs, Ys),
          rs = xs.targetProperty.split("."),
          Es = rs ? rs[1] : "",
          qs = Ys ? fs.Quaternion.FromArray(Xs).normalize() : fs.kK.FromArray(Xs);
        switch (Es) {
          case "x":
          case "y":
          case "z":
            qs[Es] = ss;
            break;
          case "w":
            qs.w = ss;
            break;
          default:
            Bs.Tools.Error(`glTFAnimation: Unsupported component name "${Es}"!`)
        }
        return qs
      }
      static _SetInterpolatedValue(ss, ds, xs, Bs, Gs, Ys, Xs, rs, Es) {
        let qs;
        Xs.push(xs), "weights" !== Gs ? (Bs.dataType === rx.c.ANIMATIONTYPE_FLOAT && (ds = this._ConvertFactorToVector3OrQuaternion(ds, ss, Bs, Gs, Es)), "rotation" === Gs ? (Es ? Ys = ds : (qs = ds, fs.Quaternion.RotationYawPitchRollToRef(qs.y, qs.x, qs.z, Ys)), rs.push(Ys.cGs())) : (qs = ds, rs.push(qs.cGs()))) : rs.push([ds])
      }
      static _CreateLinearOrStepAnimation(ss, ds, xs, fs, Bs, Gs) {
        for (const Ys of ds.getKeys()) fs.push(Ys.frame / ds.framePerSecond), wx._AddKeyframeValue(Ys, ds, Bs, xs, ss, Gs)
      }
      static _CreateCubicSplineAnimation(ss, ds, xs, fs, Bs, Gs) {
        ds.getKeys().forEach((function(Ys) {
          fs.push(Ys.frame / ds.framePerSecond), wx._AddSplineTangent(qx.INTANGENT, Bs, xs, "CUBICSPLINE", Ys, Gs), wx._AddKeyframeValue(Ys, ds, Bs, xs, ss, Gs), wx._AddSplineTangent(qx.OUTTANGENT, Bs, xs, "CUBICSPLINE", Ys, Gs)
        }))
      }
      static _GetBasePositionRotationOrScale(ss, ds, xs) {
        let Bs;
        if ("rotation" === ds)
          if (xs) {
            Bs = (ss.rotationQuaternion ?? fs.Quaternion.Identity()).cGs()
          } else {
            Bs = (ss.rotation ?? fs.kK.Zero()).cGs()
          }
        else if ("translation" === ds) {
          Bs = (ss.position ?? fs.kK.Zero()).cGs()
        } else {
          Bs = (ss.yE ?? fs.kK.One()).cGs()
        }
        return Bs
      }
      static _AddKeyframeValue(ss, ds, xs, Gs, Ys, Xs) {
        let rs;
        const Es = ds.dataType;
        if (Es === rx.c.ANIMATIONTYPE_VECTOR3) {
          let ds = ss.value.cGs();
          if ("rotation" === Gs) {
            const ss = fs.kK.FromArray(ds);
            ds = fs.Quaternion.RotationYawPitchRoll(ss.y, ss.x, ss.z).cGs()
          }
          xs.push(ds)
        } else if (Es === rx.c.ANIMATIONTYPE_FLOAT) {
          if ("weights" === Gs) xs.push([ss.value]);
          else if (rs = this._ConvertFactorToVector3OrQuaternion(ss.value, Ys, ds, Gs, Xs), rs) {
            if ("rotation" === Gs) {
              const ss = Xs ? rs : fs.Quaternion.RotationYawPitchRoll(rs.y, rs.x, rs.z).normalize();
              xs.push(ss.cGs())
            }
            xs.push(rs.cGs())
          }
        } else Es === rx.c.ANIMATIONTYPE_QUATERNION ? xs.push(ss.value.normalize().cGs()) : Bs.Tools.Error("glTFAnimation: Unsupported key frame values for animation!")
      }
      static _DeduceInterpolation(ss, ds, xs) {
        let fs, Bs, Gs = !1;
        if ("rotation" === ds && !xs) return {
          interpolationType: "LINEAR",
          shouldBakeAnimation: !0
        };
        for (let Ys = 0, Xs = ss.length; Ys < Xs; ++Ys)
          if (Bs = ss[Ys], Bs.inTangent || Bs.outTangent)
            if (fs) {
              if ("CUBICSPLINE" !== fs) {
                fs = "LINEAR", Gs = !0;
                break
              }
            } else fs = "CUBICSPLINE";
        else if (fs) {
          if ("CUBICSPLINE" === fs || Bs.interpolation && 1 === Bs.interpolation && "STEP" !== fs) {
            fs = "LINEAR", Gs = !0;
            break
          }
        } else fs = Bs.interpolation && 1 === Bs.interpolation ? "STEP" : "LINEAR";
        return fs || (fs = "LINEAR"), {
          interpolationType: fs,
          shouldBakeAnimation: Gs
        }
      }
      static _AddSplineTangent(ss, ds, xs, Bs, Gs, Ys) {
        let Xs;
        const rs = ss === qx.INTANGENT ? Gs.inTangent : Gs.outTangent;
        if ("CUBICSPLINE" === Bs) {
          if ("rotation" === xs)
            if (rs)
              if (Ys) Xs = rs.cGs();
              else {
                const ss = rs;
                Xs = fs.Quaternion.RotationYawPitchRoll(ss.y, ss.x, ss.z).cGs()
              }
          else Xs = [0, 0, 0, 0];
          else Xs = "weights" === xs ? rs ? [rs] : [0] : rs ? rs.cGs() : [0, 0, 0];
          ds.push(Xs)
        }
      }
      static _CalculateMinMaxKeyFrames(ss) {
        let ds = 1 / 0,
          xs = -1 / 0;
        return ss.forEach((function(ss) {
          ds = Math.min(ds, ss.frame), xs = Math.max(xs, ss.frame)
        })), {
          min: ds,
          max: xs
        }
      }
    }

    function Lx(ss, ds, xs, Gs, Ys, Xs) {
      const rs = {
          attributes: {},
          influence: ss.influence,
          name: ss.name
        },
        Es = ds.geometry;
      if (!Es) return Bs.Tools.Warn("Attempted to export morph target data from a mesh without geometry. This should not happen."), rs;
      const Ns = Xs ? -1 : 1,
        Ks = fs.kK.Zero();
      let ws, Ls;
      if (ss.hasPositions) {
        const Gs = ss.getPositions(),
          Xs = Es.getVerticesData(qs.f.PositionKind);
        if (Xs) {
          const ss = new Float32Array(Xs.length),
            ds = [1 / 0, 1 / 0, 1 / 0],
            Bs = [-1 / 0, -1 / 0, -1 / 0];
          Ls = Xs.length / 3, ws = 0;
          for (let xs = ws; xs < Ls; ++xs) {
            const Ys = fs.kK.FromArray(Xs, 3 * xs);
            fs.kK.FromArray(Gs, 3 * xs).subtractToRef(Ys, Ks), Ks.x *= Ns, ds[0] = Math.min(ds[0], Ks.x), Bs[0] = Math.max(Bs[0], Ks.x), ds[1] = Math.min(ds[1], Ks.y), Bs[1] = Math.max(Bs[1], Ks.y), ds[2] = Math.min(ds[2], Ks.z), Bs[2] = Math.max(Bs[2], Ks.z), ss[3 * xs] = Ks.x, ss[3 * xs + 1] = Ks.y, ss[3 * xs + 2] = Ks.z
          }
          const Es = xs.createBufferView(ss, 12),
            qs = xs.createAccessor(Es, "VEC3", 5126, Gs.length / 3, 0, {
              min: ds,
              max: Bs
            });
          Ys.push(qs), rs.attributes.POSITION = Ys.length - 1
        } else Bs.Tools.Warn(`Morph target positions for mesh ${ds.name} were not exported. Mesh does not have position vertex data`)
      }
      if (ss.hasNormals) {
        const Gs = ss.getNormals(),
          Xs = Es.getVerticesData(qs.f.NormalKind);
        if (Xs) {
          const ss = new Float32Array(Xs.length);
          Ls = Xs.length / 3, ws = 0;
          for (let xs = ws; xs < Ls; ++xs) {
            const ds = fs.kK.FromArray(Xs, 3 * xs).normalize();
            fs.kK.FromArray(Gs, 3 * xs).normalize().subtractToRef(ds, Ks), ss[3 * xs] = Ks.x * Ns, ss[3 * xs + 1] = Ks.y, ss[3 * xs + 2] = Ks.z
          }
          const ds = xs.createBufferView(ss, 12),
            Bs = xs.createAccessor(ds, "VEC3", 5126, Gs.length / 3, 0);
          Ys.push(Bs), rs.attributes.NORMAL = Ys.length - 1
        } else Bs.Tools.Warn(`Morph target normals for mesh ${ds.name} were not exported. Mesh does not have normals vertex data`)
      }
      if (ss.hasTangents) {
        const Gs = ss.getTangents(),
          Xs = Es.getVerticesData(qs.f.TangentKind);
        if (Xs) {
          Ls = Xs.length / 4;
          const ss = new Float32Array(3 * Ls);
          ws = 0;
          for (let xs = ws; xs < Ls; ++xs) {
            const ds = fs.kK.FromArray(Xs, 4 * xs);
            Pd(ds);
            const Bs = fs.kK.FromArray(Gs, 3 * xs);
            Pd(Bs), Bs.subtractToRef(ds, Ks), ss[3 * xs] = Ks.x * Ns, ss[3 * xs + 1] = Ks.y, ss[3 * xs + 2] = Ks.z
          }
          const ds = xs.createBufferView(ss, 12),
            Bs = xs.createAccessor(ds, "VEC3", 5126, Ls, 0);
          Ys.push(Bs), rs.attributes.TANGENT = Ys.length - 1
        } else Bs.Tools.Warn(`Morph target tangents for mesh ${ds.name} were not exported. Mesh does not have tangents vertex data`)
      }
      if (ss.hasColors) {
        const Gs = ss.getColors(),
          Xs = Es.getVerticesData(qs.f.ColorKind),
          Ns = Es.getVertexBuffer(qs.f.ColorKind);
        if (Xs && Ns) {
          const ss = Ns.getSize();
          Ls = Xs.length / ss;
          const ds = new Float32Array(Ls * ss);
          ws = 0;
          for (let xs = ws; xs < Ls; ++xs)
            if (3 === ss) {
              const Bs = fs.kK.FromArray(Xs, xs * ss);
              fs.kK.FromArray(Gs, xs * ss).subtractToRef(Bs, Ks), ds[3 * xs] = Ks.x, ds[3 * xs + 1] = Ks.y, ds[3 * xs + 2] = Ks.z
            } else if (4 === ss) {
            const Bs = new fs.Vector4,
              Ys = fs.Vector4.FromArray(Xs, xs * ss);
            fs.Vector4.FromArray(Gs, xs * ss).subtractToRef(Ys, Bs), ds[4 * xs] = Bs.x, ds[4 * xs + 1] = Bs.y, ds[4 * xs + 2] = Bs.z, ds[4 * xs + 3] = Bs.w
          } else Bs.Tools.Warn(`Unsupported number of components for color attribute: ${ss}`);
          const Es = xs.createBufferView(ds, 4 * ss),
            qs = xs.createAccessor(Es, 3 === ss ? "VEC3" : "VEC4", 5126, Ls, 0);
          Ys.push(qs), rs.attributes.COLOR_0 = Ys.length - 1
        } else Bs.Tools.Warn(`Morph target colors for mesh ${ds.name} were not exported. Mesh does not have colors vertex data`)
      }
      return rs
    }
    var Vx = xs(56481);
    class Fx {}
    Fx.DEFAULT_COLOR = Ps.c.White(), Fx.DEFAULT_WIDTH_ATTENUATED = 1, Fx.DEFAULT_WIDTH = .1;
    var ix = xs(44811);
    class Ox {
      constructor(ss) {
        this._paths = [], this._tempPaths = [], this._holes = [], this._resolution = ss
      }
      moveTo(ss, ds) {
        this._currentPath = new ix.j(ss, ds), this._tempPaths.push(this._currentPath)
      }
      lineTo(ss, ds) {
        this._currentPath.addLineTo(ss, ds)
      }
      quadraticCurveTo(ss, ds, xs, fs) {
        this._currentPath.addQuadraticCurveTo(ss, ds, xs, fs, this._resolution)
      }
      bezierCurveTo(ss, ds, xs, fs, Bs, Gs) {
        this._currentPath.addBezierCurveTo(ss, ds, xs, fs, Bs, Gs, this._resolution)
      }
      extractHoles() {
        for (const ss of this._tempPaths) ss.area() > 0 ? this._holes.push(ss) : this._paths.push(ss);
        if (!this._paths.length && this._holes.length) {
          const ss = this._holes;
          this._holes = this._paths, this._paths = ss
        }
        this._tempPaths.length = 0
      }
      get paths() {
        return this._paths
      }
      get holes() {
        return this._holes
      }
    }

    function px(ss, ds, xs, fs, Bs, Gs) {
      const Ys = Gs.glyphs[ss] || Gs.glyphs["?"];
      if (!Ys) return null;
      const Xs = new Ox(Bs);
      if (Ys.o) {
        const ss = Ys.o.split(" ");
        for (let Bs = 0, Gs = ss.length; Bs < Gs;) {
          switch (ss[Bs++]) {
            case "m": {
              const Gs = parseInt(ss[Bs++]) * ds + xs,
                Ys = parseInt(ss[Bs++]) * ds + fs;
              Xs.moveTo(Gs, Ys);
              break
            }
            case "l": {
              const Gs = parseInt(ss[Bs++]) * ds + xs,
                Ys = parseInt(ss[Bs++]) * ds + fs;
              Xs.lineTo(Gs, Ys);
              break
            }
            case "q": {
              const Gs = parseInt(ss[Bs++]) * ds + xs,
                Ys = parseInt(ss[Bs++]) * ds + fs,
                rs = parseInt(ss[Bs++]) * ds + xs,
                Es = parseInt(ss[Bs++]) * ds + fs;
              Xs.quadraticCurveTo(rs, Es, Gs, Ys);
              break
            }
            case "b": {
              const Gs = parseInt(ss[Bs++]) * ds + xs,
                Ys = parseInt(ss[Bs++]) * ds + fs,
                rs = parseInt(ss[Bs++]) * ds + xs,
                Es = parseInt(ss[Bs++]) * ds + fs,
                qs = parseInt(ss[Bs++]) * ds + xs,
                Ns = parseInt(ss[Bs++]) * ds + fs;
              Xs.bezierCurveTo(rs, Es, qs, Ns, Gs, Ys);
              break
            }
          }
        }
      }
      return Xs.extractHoles(), {
        offsetX: Ys.ha * ds,
        shapePath: Xs
      }
    }

    function ux(ss, ds, xs, fs) {
      const Bs = Array.from(ss),
        Gs = ds / fs.resolution,
        Ys = (fs.boundingBox.yMax - fs.boundingBox.yMin + fs.underlineThickness) * Gs,
        Xs = [];
      let rs = 0,
        Es = 0;
      for (let qs = 0; qs < Bs.length; qs++) {
        const ss = Bs[qs];
        if ("\n" === ss) rs = 0, Es -= Ys;
        else {
          const ds = px(ss, Gs, rs, Es, xs, fs);
          ds && (rs += ds.offsetX, Xs.push(ds.shapePath))
        }
      }
      return Xs
    }
    class gx {
      static ConvertPoints(ss, ds) {
        if (ss.length && Array.isArray(ss) && "number" === typeof ss[0]) return [ss];
        if (ss.length && Array.isArray(ss[0]) && "number" === typeof ss[0][0]) return ss;
        if (ss.length && !Array.isArray(ss[0]) && ss[0] instanceof as.o) {
          const ds = [];
          for (let xs = 0; xs < ss.length; xs++) {
            const fs = ss[xs];
            ds.push(fs.x, fs.y, fs.z)
          }
          return [ds]
        }
        if (ss.length > 0 && Array.isArray(ss[0]) && ss[0].length > 0 && ss[0][0] instanceof as.o) {
          const ds = [],
            xs = ss;
          for (const ss of xs) ds.push(ss.flatMap((ss => [ss.x, ss.y, ss.z])));
          return ds
        }
        if (ss instanceof Float32Array) {
          if (ds?.floatArrayStride) {
            const xs = [],
              fs = 3 * ds.floatArrayStride;
            for (let ds = 0; ds < ss.length; ds += fs) {
              const Bs = new Array(fs);
              for (let xs = 0; xs < fs; xs++) Bs[xs] = ss[ds + xs];
              xs.push(Bs)
            }
            return xs
          }
          return [Array.from(ss)]
        }
        if (ss.length && ss[0] instanceof Float32Array) {
          const ds = [];
          for (const xs of ss) ds.push(Array.from(xs));
          return ds
        }
        return []
      }
      static OmitZeroLengthPredicate(ss, ds, xs) {
        const fs = [];
        return ds.subtract(ss).lengthSquared() > 0 && fs.push([ss, ds]), xs.subtract(ds).lengthSquared() > 0 && fs.push([ds, xs]), ss.subtract(xs).lengthSquared() > 0 && fs.push([xs, ss]), 0 === fs.length ? null : fs
      }
      static OmitDuplicatesPredicate(ss, ds, xs, fs) {
        const Bs = [];
        return gx._SearchInPoints(ss, ds, fs) || Bs.push([ss, ds]), gx._SearchInPoints(ds, xs, fs) || Bs.push([ds, xs]), gx._SearchInPoints(xs, ss, fs) || Bs.push([xs, ss]), 0 === Bs.length ? null : Bs
      }
      static _SearchInPoints(ss, ds, xs) {
        for (const fs of xs)
          for (let xs = 0; xs < fs.length; xs++)
            if (fs[xs]?.equals(ss) && (fs[xs + 1]?.equals(ds) || fs[xs - 1]?.equals(ds))) return !0;
        return !1
      }
      static MeshesToLines(ss, ds) {
        const xs = [];
        for (let fs = 0; fs < ss.length; fs++) {
          const Bs = ss[fs],
            Gs = Bs.getVerticesData(ls.l.PositionKind),
            Ys = Bs.HGs();
          if (Gs && Ys)
            for (let ss = 0, Xs = 0; ss < Ys.length; ss++) {
              const rs = 3 * Ys[Xs++],
                Es = 3 * Ys[Xs++],
                qs = 3 * Ys[Xs++],
                Ns = new as.o(Gs[rs], Gs[rs + 1], Gs[rs + 2]),
                Ks = new as.o(Gs[Es], Gs[Es + 1], Gs[Es + 2]),
                ws = new as.o(Gs[qs], Gs[qs + 1], Gs[qs + 2]);
              if (ds) {
                const Xs = ds(Ns, Ks, ws, xs, ss, rs, Bs, fs, Gs, Ys);
                if (Xs)
                  for (const ss of Xs) xs.push(ss)
              } else xs.push([Ns, Ks], [Ks, ws], [ws, Ns])
            }
        }
        return xs
      }
      static ToVector3Array(ss) {
        if (Array.isArray(ss[0])) {
          const ds = [],
            xs = ss;
          for (const ss of xs) {
            const xs = [];
            for (let ds = 0; ds < ss.length; ds += 3) xs.push(new as.o(ss[ds], ss[ds + 1], ss[ds + 2]));
            ds.push(xs)
          }
          return ds
        }
        const ds = ss,
          xs = [];
        for (let fs = 0; fs < ds.length; fs += 3) xs.push(new as.o(ds[fs], ds[fs + 1], ds[fs + 2]));
        return xs
      }
      static ToNumberArray(ss) {
        return ss.flatMap((ss => [ss.x, ss.y, ss.z]))
      }
      static GetPointsCountInfo(ss) {
        const ds = new Array(ss.length);
        let xs = 0;
        for (let fs = ss.length; fs--;) ds[fs] = ss[fs].length / 3, xs += ds[fs];
        return {
          total: xs,
          counts: ds
        }
      }
      static GetLineLength(ss) {
        if (0 === ss.length) return 0;
        let ds;
        ds = "number" === typeof ss[0] ? gx.ToVector3Array(ss) : ss;
        const xs = as.k.kK[0];
        let fs = 0;
        for (let Bs = 0; Bs < ds.length - 1; Bs++) {
          const ss = ds[Bs];
          fs += ds[Bs + 1].subtractToRef(ss, xs).length()
        }
        return fs
      }
      static GetLineLengthArray(ss, ds) {
        const xs = ds ? new Float32Array(ds, 0, ss.length / 3) : new Float32Array(ss.length / 3);
        let fs = 0;
        for (let Bs = 0, Gs = ss.length / 3 - 1; Bs < Gs; Bs++) {
          let ds = ss[3 * Bs + 0],
            Gs = ss[3 * Bs + 1],
            Ys = ss[3 * Bs + 2];
          ds -= ss[3 * Bs + 3], Gs -= ss[3 * Bs + 4], Ys -= ss[3 * Bs + 5];
          fs += Math.sqrt(ds * ds + Gs * Gs + Ys * Ys), xs[Bs + 1] = fs
        }
        return xs
      }
      static SegmentizeSegmentByCount(ss, ds, xs) {
        const fs = [],
          Bs = ds.subtract(ss),
          Gs = as.k.kK[0];
        Gs.vxs(xs);
        const Ys = as.k.kK[1];
        Bs.divideToRef(Gs, Ys);
        let Xs = ss.clone();
        fs.push(Xs);
        for (let rs = 0; rs < xs; rs++) Xs = Xs.clone(), fs.push(Xs.addInPlace(Ys));
        return fs
      }
      static SegmentizeLineBySegmentLength(ss, ds) {
        const xs = ss[0] instanceof as.o ? gx.GetLineSegments(ss) : "number" === typeof ss[0] ? gx.GetLineSegments(gx.ToVector3Array(ss)) : ss,
          fs = [];
        for (const Bs of xs)
          if (Bs.length > ds) {
            const ss = gx.SegmentizeSegmentByCount(Bs.point1, Bs.point2, Math.ceil(Bs.length / ds));
            for (const ds of ss) fs.push(ds)
          } else fs.push(Bs.point1), fs.push(Bs.point2);
        return fs
      }
      static SegmentizeLineBySegmentCount(ss, ds) {
        const xs = "number" === typeof ss[0] ? gx.ToVector3Array(ss) : ss,
          fs = gx.GetLineLength(xs) / ds;
        return gx.SegmentizeLineBySegmentLength(xs, fs)
      }
      static GetLineSegments(ss) {
        const ds = [];
        for (let xs = 0; xs < ss.length - 1; xs++) {
          const fs = ss[xs],
            Bs = ss[xs + 1],
            Gs = Bs.subtract(fs).length();
          ds.push({
            point1: fs,
            point2: Bs,
            length: Gs
          })
        }
        return ds
      }
      static GetMinMaxSegmentLength(ss) {
        const ds = gx.GetLineSegments(ss).sort((ss => ss.length));
        return {
          min: ds[0].length,
          max: ds[ds.length - 1].length
        }
      }
      static GetPositionOnLineByVisibility(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Bs = ds * xs;
        let Gs = 0,
          Ys = 0;
        const Xs = ss.length;
        for (let Es = 0; Es < Xs; Es++) {
          if (Bs <= Gs + ss[Es].length) {
            Ys = Es;
            break
          }
          Gs += ss[Es].length
        }
        const rs = (Bs - Gs) / ss[Ys].length;
        return ss[Ys].point2.subtractToRef(ss[Ys].point1, as.k.kK[0]), as.k.kK[0].scaleToRef(rs, as.k.kK[1]), fs || as.k.kK[1].addInPlace(ss[Ys].point1), as.k.kK[1].clone()
      }
      static GetCircleLinePoints(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss,
          Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2 * Math.PI / ds;
        const Gs = [];
        for (let Ys = 0; Ys <= ds; Ys++) Gs.push(new as.o(Math.cos(Ys * Bs) * ss, Math.sin(Ys * Bs) * fs, xs));
        return Gs
      }
      static GetBezierLinePoints(ss, ds, xs, fs) {
        return ix.f.CreateQuadraticBezier(ss, ds, xs, fs).getPoints().flatMap((ss => [ss.x, ss.y, ss.z]))
      }
      static GetArrowCap(ss, ds, xs, fs, Bs) {
        let Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Ys = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        return {
          points: [ss.clone(), ss.add(ds.multiplyByFloats(xs, xs, xs))],
          widths: [fs, Bs, Gs, Ys]
        }
      }
      static GetPointsFromText(ss, ds, xs, fs) {
        let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          Gs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        const Ys = [],
          Xs = ux(ss, ds, xs, fs);
        for (const rs of Xs) {
          for (const ss of rs.paths) {
            const ds = [],
              xs = ss.getPoints();
            for (const ss of xs) ds.push(ss.x, ss.y, Bs);
            Ys.push(ds)
          }
          if (Gs)
            for (const ss of rs.holes) {
              const ds = [],
                xs = ss.getPoints();
              for (const ss of xs) ds.push(ss.x, ss.y, Bs);
              Ys.push(ds)
            }
        }
        return Ys
      }
      static Color3toRGBAUint8(ss) {
        const ds = new Uint8Array(4 * ss.length);
        for (let xs = 0, fs = 0; xs < ss.length; xs++) ds[fs++] = 255 * ss[xs].r, ds[fs++] = 255 * ss[xs].g, ds[fs++] = 255 * ss[xs].b, ds[fs++] = 255;
        return ds
      }
      static CreateColorsTexture(ss, ds, xs, fs) {
        const Bs = fs.IK().getCaps().maxTextureSize ?? 1,
          Gs = ds.length > Bs ? Bs : ds.length,
          Ys = Math.ceil(ds.length / Bs);
        Ys > 1 && (ds = [...ds, ...Array(Gs * Ys - ds.length).fill(ds[0])]);
        const Xs = gx.Color3toRGBAUint8(ds),
          rs = new es.c(Xs, Gs, Ys, qd.c.TEXTUREFORMAT_RGBA, fs, !1, !0, xs);
        return rs.name = ss, rs
      }
      static PrepareEmptyColorsTexture(ss) {
        if (!Fx.EmptyColorsTexture) {
          const ds = new Uint8Array(4);
          Fx.EmptyColorsTexture = new es.c(ds, 1, 1, qd.c.TEXTUREFORMAT_RGBA, ss, !1, !1, es.c.NEAREST_NEAREST), Fx.EmptyColorsTexture.name = "grlEmptyColorsTexture", Fx.EmptyColorsTexture.f_.addOnce((() => {
            Fx.EmptyColorsTexture = null
          }))
        }
        return Fx.EmptyColorsTexture
      }
      static DisposeEmptyColorsTexture() {
        Fx.EmptyColorsTexture?.dispose(), Fx.EmptyColorsTexture = null
      }
      static BooleanToNumber(ss) {
        return ss ? 1 : 0
      }
    }
    class ex extends os.e {
      constructor() {
        super(...arguments), this.GREASED_LINE_HAS_COLOR = !1, this.GREASED_LINE_SIZE_ATTENUATION = !1, this.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = !1, this.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = !1, this.GREASED_LINE_CAMERA_FACING = !0, this.GREASED_LINE_USE_OFFSETS = !1
      }
    }
    class Rx extends ms.b {
      isCompatible(ss) {
        return !0
      }
      constructor(ss, ds, xs) {
        xs = xs || {
          color: Fx.DEFAULT_COLOR
        };
        const fs = new ex;
        fs.GREASED_LINE_HAS_COLOR = !!xs.color && !xs.useColors, fs.GREASED_LINE_SIZE_ATTENUATION = xs.sizeAttenuation ?? !1, fs.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === xs.colorDistributionType, fs.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = (ds ?? ss.x_()).useRightHandedSystem, fs.GREASED_LINE_CAMERA_FACING = xs.cameraFacing ?? !0, super(ss, Rx.GREASED_LINE_MATERIAL_NAME, 200, fs, !0, !0), this.colorsTexture = null, this._forceGLSL = !1, this._forceGLSL = xs?.forceGLSL || Rx.ForceGLSL, this._scene = ds ?? ss.x_(), this._engine = this._scene.IK(), this._cameraFacing = xs.cameraFacing ?? !0, this.visibility = xs.visibility ?? 1, this.useDash = xs.useDash ?? !1, this.dashRatio = xs.dashRatio ?? .5, this.dashOffset = xs.dashOffset ?? 0, this.width = xs.width ? xs.width : xs.sizeAttenuation ? Fx.DEFAULT_WIDTH_ATTENUATED : Fx.DEFAULT_WIDTH, this._sizeAttenuation = xs.sizeAttenuation ?? !1, this.colorMode = xs.colorMode ?? 0, this._color = xs.color ?? null, this.useColors = xs.useColors ?? !1, this._colorsDistributionType = xs.colorDistributionType ?? 0, this.colorsSampling = xs.colorsSampling ?? es.c.NEAREST_NEAREST, this._colors = xs.colors ?? null, this.dashCount = xs.dashCount ?? 1, this.resolution = xs.resolution ?? new as.m(this._engine.getRenderWidth(), this._engine.getRenderHeight()), xs.colorsTexture ? this.colorsTexture = xs.colorsTexture : this._colors ? this.colorsTexture = gx.CreateColorsTexture(`${ss.name}-colors-texture`, this._colors, this.colorsSampling, this._scene) : (this._color = this._color ?? Fx.DEFAULT_COLOR, gx.PrepareEmptyColorsTexture(this._scene)), this._engine.f_.add((() => {
          gx.DisposeEmptyColorsTexture()
        }))
      }
      getAttributes(ss) {
        ss.push("grl_offsets"), ss.push("grl_widths"), ss.push("grl_colorPointers"), ss.push("grl_counters"), this._cameraFacing ? (ss.push("grl_previousAndSide"), ss.push("grl_nextAndCounters")) : ss.push("grl_slopes")
      }
      getSamplers(ss) {
        ss.push("grl_colors")
      }
      getActiveTextures(ss) {
        this.colorsTexture && ss.push(this.colorsTexture)
      }
      getUniforms() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const ds = [{
          name: "grl_singleColor",
          size: 3,
          type: "vec3"
        }, {
          name: "grl_textureSize",
          size: 2,
          type: "vec2"
        }, {
          name: "grl_dashOptions",
          size: 4,
          type: "vec4"
        }, {
          name: "grl_colorMode_visibility_colorsWidth_useColors",
          size: 4,
          type: "vec4"
        }];
        return this._cameraFacing && ds.push({
          name: "grl_projection",
          size: 16,
          type: "mat4"
        }, {
          name: "grl_aspect_resolution_lineWidth",
          size: 4,
          type: "vec4"
        }), 1 === ss && ds.push({
          name: "viewProjection",
          size: 16,
          type: "mat4"
        }), {
          ubo: ds,
          vertex: this._cameraFacing && this._isGLSL(ss) ? "\n                    uniform vec4 grl_aspect_resolution_lineWidth;\n                    uniform mat4 grl_projection;\n    " : "",
          fragment: this._isGLSL(ss) ? "\n                    uniform vec4 grl_dashOptions;\n                    uniform vec2 grl_textureSize;\n                    uniform vec4 grl_colorMode_visibility_colorsWidth_useColors;\n                    uniform vec3 grl_singleColor;\n    " : ""
        }
      }
      get isEnabled() {
        return !0
      }
      bindForSubMesh(ss) {
        if (this._cameraFacing) {
          ss.Qxs("grl_projection", this._scene.getProjectionMatrix()), this._isGLSL(this._material.shaderLanguage) || ss.Qxs("viewProjection", this._scene.getTransformMatrix());
          const ds = as.k.Vector4[0];
          ds.x = this._aspect, ds.y = this._resolution.x, ds.z = this._resolution.y, ds.w = this.width, ss.updateVector4("grl_aspect_resolution_lineWidth", ds)
        }
        const ds = as.k.Vector4[0];
        ds.x = gx.BooleanToNumber(this.useDash), ds.y = this._dashArray, ds.z = this.dashOffset, ds.w = this.dashRatio, ss.updateVector4("grl_dashOptions", ds);
        const xs = as.k.Vector4[1];
        xs.x = this.colorMode, xs.y = this.visibility, xs.z = this.colorsTexture ? this.colorsTexture.getSize().width : 0, xs.w = gx.BooleanToNumber(this.useColors), ss.updateVector4("grl_colorMode_visibility_colorsWidth_useColors", xs), this._color && ss.updateColor3("grl_singleColor", this._color);
        const fs = this.colorsTexture ?? Fx.EmptyColorsTexture;
        ss.setTexture("grl_colors", fs), ss.updateFloat2("grl_textureSize", fs?.getSize().width ?? 1, fs?.getSize().height ?? 1)
      }
      prepareDefines(ss, ds, xs) {
        ss.GREASED_LINE_HAS_COLOR = !!this.color && !this.useColors, ss.GREASED_LINE_SIZE_ATTENUATION = this._sizeAttenuation, ss.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === this._colorsDistributionType, ss.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = ds.useRightHandedSystem, ss.GREASED_LINE_CAMERA_FACING = this._cameraFacing, ss.GREASED_LINE_USE_OFFSETS = !!xs.offsets
      }
      getClassName() {
        return Rx.GREASED_LINE_MATERIAL_NAME
      }
      getCustomCode(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._isGLSL(ds) ? function(ss, ds) {
          if ("vertex" === ss) {
            const ss = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute float grl_widths;\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute vec3 grl_offsets;\n                #endif\n                attribute float grl_colorPointers;\n                varying float grlCounters;\n                varying float grlColorPointer;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute vec4 grl_previousAndSide;\n                    attribute vec4 grl_nextAndCounters;\n\n                    vec2 grlFix( vec4 i, float aspect ) {\n                        vec2 res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute vec3 grl_slopes;\n                    attribute float grl_counters;\n                #endif\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    vec3 grlPositionOffset = grl_offsets;\n                #else\n                    vec3 grlPositionOffset = vec3(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (grl_slopes * grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                grlColorPointer = grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    float grlAspect = grl_aspect_resolution_lineWidth.x;\n                    float grlBaseWidth = grl_aspect_resolution_lineWidth.w;\n\n                    vec3 grlPrevious = grl_previousAndSide.xyz;\n                    float grlSide = grl_previousAndSide.w;\n\n                    vec3 grlNext = grl_nextAndCounters.xyz;\n                    grlCounters = grl_nextAndCounters.w;\n                    float grlWidth = grlBaseWidth * grl_widths;\n                    \n                    vec3 worldDir = normalize(grlNext - grlPrevious);\n                    vec3 nearPosition = positionUpdated + (worldDir * 0.01);\n                    mat4 grlMatrix = viewProjection * finalWorld;\n                    vec4 grlFinalPosition = grlMatrix * vec4(positionUpdated , 1.0);\n                    vec4 screenNearPos = grlMatrix * vec4(nearPosition, 1.0);\n                    vec2 grlLinePosition = grlFix(grlFinalPosition, grlAspect);\n                    vec2 grlLineNearPosition = grlFix(screenNearPos, grlAspect);\n                    vec2 grlDir = normalize(grlLineNearPosition - grlLinePosition);\n\n                    vec4 grlNormal = vec4(-grlDir.y, grlDir.x, 0., 1.);\n\n                    #ifdef GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM\n                        grlNormal.xy *= -.5 * grlWidth;\n                    #else\n                        grlNormal.xy *= .5 * grlWidth;\n                    #endif\n\n                    grlNormal *= grl_projection;\n\n                    #ifdef GREASED_LINE_SIZE_ATTENUATION\n                        grlNormal.xy *= grlFinalPosition.w;\n                        grlNormal.xy /= (vec4(grl_aspect_resolution_lineWidth.yz, 0., 1.) * grl_projection).xy;\n                    #endif\n\n                    grlFinalPosition.xy += grlNormal.xy * grlSide;\n                    gl_Position = grlFinalPosition;\n\n                    vPositionW = vec3(grlFinalPosition);\n                #else\n                    grlCounters = grl_counters;\n                #endif\n                "
            };
            return ds && (ss["!gl_Position\\=viewProjection\\*worldPos;"] = "//"), ss
          }
          return "fragment" === ss ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying float grlCounters;\n                    varying float grlColorPointer;\n                    uniform sampler2D grl_colors;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    float grlColorMode = grl_colorMode_visibility_colorsWidth_useColors.x;\n                    float grlVisibility = grl_colorMode_visibility_colorsWidth_useColors.y;\n                    float grlColorsWidth = grl_colorMode_visibility_colorsWidth_useColors.z;\n                    float grlUseColors = grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    float grlUseDash = grl_dashOptions.x;\n                    float grlDashArray = grl_dashOptions.y;\n                    float grlDashOffset = grl_dashOptions.z;\n                    float grlDashRatio = grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(grlCounters, grlVisibility);\n                    if(grlFinalColor.a == 0.) discard;\n\n                    if(grlUseDash == 1.){\n                        grlFinalColor.a *= ceil(mod(grlCounters + grlDashOffset, grlDashArray) - (grlDashArray * grlDashRatio));\n                        if (grlFinalColor.a == 0.) discard;\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor.rgb = grl_singleColor;\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor.rgb += grl_singleColor;\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor.rgb *= grl_singleColor;\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                vec4 grlColor = texture2D(grl_colors, vec2(grlCounters, 0.), 0.);\n                            #else\n                                vec2 lookup = vec2(fract(grlColorPointer / grl_textureSize.x), 1.0 - floor(grlColorPointer / grl_textureSize.x) / max(grl_textureSize.y - 1.0, 1.0));\n                                vec4 grlColor = texture2D(grl_colors, lookup, 0.0);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n                "
          } : null
        }(ss, this._cameraFacing) : function(ss, ds) {
          if ("vertex" === ss) {
            const ss = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute grl_widths: f32;\n                attribute grl_colorPointers: f32;\n                varying grlCounters: f32;\n                varying grlColorPointer: f32;\n\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute grl_offsets: vec3f;   \n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute grl_previousAndSide : vec4f;\n                    attribute grl_nextAndCounters : vec4f;\n\n                    fn grlFix(i: vec4f, aspect: f32) -> vec2f {\n                        var res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute grl_slopes: f32;\n                    attribute grl_counters: f32;\n                #endif\n\n\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    var grlPositionOffset: vec3f = input.grl_offsets;\n                #else\n                    var grlPositionOffset = vec3f(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (input.grl_slopes * input.grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                vertexOutputs.grlColorPointer = input.grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    let grlAspect: f32 = uniforms.grl_aspect_resolution_lineWidth.x;\n                    let grlBaseWidth: f32 = uniforms.grl_aspect_resolution_lineWidth.w;\n\n                    let grlPrevious: vec3f = input.grl_previousAndSide.xyz;\n                    let grlSide: f32 = input.grl_previousAndSide.w;\n\n                    let grlNext: vec3f = input.grl_nextAndCounters.xyz;\n                    vertexOutputs.grlCounters = input.grl_nextAndCounters.w;\n\n                    let grlWidth: f32 = grlBaseWidth * input.grl_widths;\n\n                    let worldDir: vec3f = normalize(grlNext - grlPrevious);\n                    let nearPosition: vec3f = positionUpdated + (worldDir * 0.01);\n                    let grlMatrix: mat4x4f = uniforms.viewProjection * finalWorld;\n                    let grlFinalPosition: vec4f = grlMatrix * vec4f(positionUpdated, 1.0); \n                    let screenNearPos: vec4f = grlMatrix * vec4(nearPosition, 1.0);\n                    let grlLinePosition: vec2f = grlFix(grlFinalPosition, grlAspect);\n                    let grlLineNearPosition: vec2f = grlFix(screenNearPos, grlAspect);\n                    let grlDir: vec2f = normalize(grlLineNearPosition - grlLinePosition);\n\n                    var grlNormal: vec4f = vec4f(-grlDir.y, grlDir.x, 0.0, 1.0);\n\n                    let grlHalfWidth: f32 = 0.5 * grlWidth;\n                    #if defined(GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM)\n                        grlNormal.x *= -grlHalfWidth;\n                        grlNormal.y *= -grlHalfWidth;\n                    #else\n                        grlNormal.x *= grlHalfWidth;\n                        grlNormal.y *= grlHalfWidth;\n                    #endif\n\n                    grlNormal *= uniforms.grl_projection;\n\n                    #if defined(GREASED_LINE_SIZE_ATTENUATION)\n                        grlNormal.x *= grlFinalPosition.w;\n                        grlNormal.y *= grlFinalPosition.w;\n\n                        let pr = vec4f(uniforms.grl_aspect_resolution_lineWidth.yz, 0.0, 1.0) * uniforms.grl_projection;\n                        grlNormal.x /= pr.x;\n                        grlNormal.y /= pr.y;\n                    #endif\n\n                    vertexOutputs.position = vec4f(grlFinalPosition.xy + grlNormal.xy * grlSide, grlFinalPosition.z, grlFinalPosition.w);\n                    vertexOutputs.vPositionW = vertexOutputs.position.xyz;\n                \n                #else\n                    vertexOutputs.grlCounters = input.grl_counters;\n                #endif\n                "
            };
            return ds && (ss["!vertexOutputs\\.position\\s=\\sscene\\.viewProjection\\s\\*\\sworldPos;"] = "//"), ss
          }
          return "fragment" === ss ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying grlCounters: f32;\n                    varying grlColorPointer: 32;\n\n                    var grl_colors: texture_2d<f32>;\n                    var grl_colorsSampler: sampler;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    let grlColorMode: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.x;\n                    let grlVisibility: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.y;\n                    let grlColorsWidth: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.z;\n                    let grlUseColors: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    let grlUseDash: f32 = uniforms.grl_dashOptions.x;\n                    let grlDashArray: f32 = uniforms.grl_dashOptions.y;\n                    let grlDashOffset: f32 = uniforms.grl_dashOptions.z;\n                    let grlDashRatio: f32 = uniforms.grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(fragmentInputs.grlCounters, grlVisibility);\n                    if (grlFinalColor.a == 0.0) {\n                        discard;\n                    }\n\n                    if (grlUseDash == 1.0) {\n                        let dashPosition = (fragmentInputs.grlCounters + grlDashOffset) % grlDashArray;\n                        grlFinalColor.a *= ceil(dashPosition - (grlDashArray * grlDashRatio));\n\n                        if (grlFinalColor.a == 0.0) {\n                            discard;\n                        }\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor = vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor += vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor *= vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                let grlColor: vec4f = textureSample(grl_colors, grl_colorsSampler, vec2f(fragmentInputs.grlCounters, 0.));\n                            #else\n                                let lookup: vec2f = vec2(fract(fragmentInputs.grlColorPointer / uniforms.grl_textureSize.x), 1.0 - floor(fragmentInputs.grlColorPointer / uniforms.grl_textureSize.x) / max(uniforms.grl_textureSize.y - 1.0, 1.0));\n                                let grlColor: vec4f = textureSample(grl_colors, grl_colorsSampler, lookup);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n\n\n                "
          } : null
        }(ss, this._cameraFacing)
      }
      dispose() {
        this.colorsTexture?.dispose(), super.dispose()
      }
      get colors() {
        return this._colors
      }
      set colors(ss) {
        this.setColors(ss)
      }
      setColors(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const fs = this._colors?.length ?? 0;
        if (this._colors = ss, null !== ss && 0 !== ss.length) {
          if (!ds || xs)
            if (this.colorsTexture && fs === ss.length && !xs) {
              const ds = gx.Color3toRGBAUint8(ss);
              this.colorsTexture.update(ds)
            } else this.colorsTexture?.dispose(), this.colorsTexture = gx.CreateColorsTexture(`${this._material.name}-colors-texture`, ss, this.colorsSampling, this._scene)
        } else this.colorsTexture?.dispose()
      }
      updateLazy() {
        this._colors && this.setColors(this._colors, !1, !0)
      }
      get dashCount() {
        return this._dashCount
      }
      set dashCount(ss) {
        this._dashCount = ss, this._dashArray = 1 / ss
      }
      get sizeAttenuation() {
        return this._sizeAttenuation
      }
      set sizeAttenuation(ss) {
        this._sizeAttenuation = ss, this.markAllDefinesAsDirty()
      }
      get color() {
        return this._color
      }
      set color(ss) {
        this.setColor(ss)
      }
      setColor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        null === this._color && null !== ss || null !== this._color && null === ss ? (this._color = ss, ds || this.markAllDefinesAsDirty()) : this._color = ss
      }
      get colorsDistributionType() {
        return this._colorsDistributionType
      }
      set colorsDistributionType(ss) {
        this._colorsDistributionType = ss, this.markAllDefinesAsDirty()
      }
      get resolution() {
        return this._resolution
      }
      set resolution(ss) {
        this._aspect = ss.x / ss.y, this._resolution = ss
      }
      serialize() {
        const ss = super.serialize(),
          ds = {
            colorDistributionType: this._colorsDistributionType,
            colorsSampling: this.colorsSampling,
            colorMode: this.colorMode,
            dashCount: this._dashCount,
            dashOffset: this.dashOffset,
            dashRatio: this.dashRatio,
            resolution: this._resolution,
            sizeAttenuation: this._sizeAttenuation,
            useColors: this.useColors,
            useDash: this.useDash,
            visibility: this.visibility,
            width: this.width
          };
        return this._colors && (ds.colors = this._colors), this._color && (ds.color = this._color), ss.greasedLineMaterialOptions = ds, ss
      }
      parse(ss, ds, xs) {
        super.parse(ss, ds, xs);
        const fs = ss.greasedLineMaterialOptions;
        this.colorsTexture?.dispose(), fs.color && this.setColor(fs.color, !0), fs.colorDistributionType && (this.colorsDistributionType = fs.colorDistributionType), fs.colors && (this.colors = fs.colors), fs.colorsSampling && (this.colorsSampling = fs.colorsSampling), fs.colorMode && (this.colorMode = fs.colorMode), fs.useColors && (this.useColors = fs.useColors), fs.visibility && (this.visibility = fs.visibility), fs.useDash && (this.useDash = fs.useDash), fs.dashCount && (this.dashCount = fs.dashCount), fs.dashRatio && (this.dashRatio = fs.dashRatio), fs.dashOffset && (this.dashOffset = fs.dashOffset), fs.width && (this.width = fs.width), fs.sizeAttenuation && (this.sizeAttenuation = fs.sizeAttenuation), fs.resolution && (this.resolution = fs.resolution), this.colors ? this.colorsTexture = gx.CreateColorsTexture(`${this._material.name}-colors-texture`, this.colors, this.colorsSampling, ds) : gx.PrepareEmptyColorsTexture(ds), this.markAllDefinesAsDirty()
      }
      copyTo(ss) {
        const ds = ss;
        ds.colorsTexture?.dispose(), this._colors && (ds.colorsTexture = gx.CreateColorsTexture(`${ds._material.name}-colors-texture`, this._colors, ds.colorsSampling, this._scene)), ds.setColor(this.color, !0), ds.colorsDistributionType = this.colorsDistributionType, ds.colorsSampling = this.colorsSampling, ds.colorMode = this.colorMode, ds.useColors = this.useColors, ds.visibility = this.visibility, ds.useDash = this.useDash, ds.dashCount = this.dashCount, ds.dashRatio = this.dashRatio, ds.dashOffset = this.dashOffset, ds.width = this.width, ds.sizeAttenuation = this.sizeAttenuation, ds.resolution = this.resolution, ds.markAllDefinesAsDirty()
      }
      _isGLSL(ss) {
        return 0 === ss || this._forceGLSL
      }
    }
    Rx.GREASED_LINE_MATERIAL_NAME = "GreasedLinePluginMaterial", Rx.ForceGLSL = !1;
    var Sx = xs(44140),
      bx = xs(44152),
      Wx = xs(42002),
      cx = xs(44219),
      Hx = xs(43566);
    class vx extends cx.q {
      constructor(ss, ds, fs) {
        const Bs = ds.IK(),
          Gs = Bs.isWebGPU && !(fs.forceGLSL || vx.ForceGLSL),
          Ys = ["COLOR_DISTRIBUTION_TYPE_LINE 1.", "COLOR_DISTRIBUTION_TYPE_SEGMENT 0.", "COLOR_MODE_SET 0.", "COLOR_MODE_ADD 1.", "COLOR_MODE_MULTIPLY 2."];
        ds.useRightHandedSystem && Ys.push("GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM");
        const Xs = ["position", "grl_widths", "grl_offsets", "grl_colorPointers"];
        fs.cameraFacing ? (Ys.push("GREASED_LINE_CAMERA_FACING"), Xs.push("grl_previousAndSide", "grl_nextAndCounters")) : (Xs.push("grl_slopes"), Xs.push("grl_counters"));
        const rs = ["grlColorsWidth", "grlUseColors", "grlWidth", "grlColor", "grl_colorModeAndColorDistributionType", "grlResolution", "grlAspect", "grlAizeAttenuation", "grlDashArray", "grlDashOffset", "grlDashRatio", "grlUseDash", "grlVisibility", "grlColors"];
        if (Gs || rs.push("world", "viewProjection", "view", "projection"), super(ss, ds, {
            vertex: "greasedLine",
            fragment: "greasedLine"
          }, {
            uniformBuffers: Gs ? ["Scene", "Mesh"] : void 0,
            attributes: Xs,
            uniforms: rs,
            samplers: Gs ? [] : ["grlColors"],
            defines: Ys,
            extraInitializationsAsync: async () => {
              Gs ? await Promise.all([xs.e(687).then((() => xs(67740))), xs.e(744).then((() => xs(67747)))]) : await Promise.all([xs.e(680).then((() => xs(67753))), xs.e(745).then((() => xs(67756)))])
            },
            shaderLanguage: Gs ? 1 : 0
          }), this._color = Ps.c.White(), this._colorsDistributionType = 0, this._colorsTexture = null, fs = fs || {
            color: Fx.DEFAULT_COLOR
          }, this.visibility = fs.visibility ?? 1, this.useDash = fs.useDash ?? !1, this.dashRatio = fs.dashRatio ?? .5, this.dashOffset = fs.dashOffset ?? 0, this.dashCount = fs.dashCount ?? 1, this.width = fs.width ? fs.width : fs.sizeAttenuation && fs.cameraFacing ? Fx.DEFAULT_WIDTH_ATTENUATED : Fx.DEFAULT_WIDTH, this.sizeAttenuation = fs.sizeAttenuation ?? !1, this.color = fs.color ?? Ps.c.White(), this.useColors = fs.useColors ?? !1, this.colorsDistributionType = fs.colorDistributionType ?? 0, this.colorsSampling = fs.colorsSampling ?? es.c.NEAREST_NEAREST, this.colorMode = fs.colorMode ?? 0, this._colors = fs.colors ?? null, this._cameraFacing = fs.cameraFacing ?? !0, this.resolution = fs.resolution ?? new as.m(Bs.getRenderWidth(), Bs.getRenderHeight()), fs.colorsTexture ? this.colorsTexture = fs.colorsTexture : this._colors ? this.colorsTexture = gx.CreateColorsTexture(`${this.name}-colors-texture`, this._colors, this.colorsSampling, ds) : (this._color = this._color ?? Fx.DEFAULT_COLOR, this.colorsTexture = gx.PrepareEmptyColorsTexture(ds)), Gs) {
          const ss = new Hx.d;
          ss.setParameters(), ss.samplingMode = this.colorsSampling, this.setTextureSampler("grlColorsSampler", ss)
        }
        Bs.f_.add((() => {
          gx.DisposeEmptyColorsTexture()
        }))
      }
      dispose() {
        this._colorsTexture && this._colorsTexture !== Fx.EmptyColorsTexture && this._colorsTexture.dispose(), super.dispose()
      }
      _setColorModeAndColorDistributionType() {
        this.setVector2("grl_colorModeAndColorDistributionType", new as.m(this._colorMode, this._colorsDistributionType))
      }
      updateLazy() {
        this._colors && this.setColors(this._colors, !1, !0)
      }
      get colors() {
        return this._colors
      }
      set colors(ss) {
        this.setColors(ss)
      }
      setColors(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const fs = this._colors?.length ?? 0;
        if (this._colors = ss, null !== ss && 0 !== ss.length) {
          if (!ds || xs)
            if (this._colorsTexture && fs === ss.length && !xs) {
              const ds = gx.Color3toRGBAUint8(ss);
              this._colorsTexture.update(ds)
            } else this._colorsTexture && this._colorsTexture !== Fx.EmptyColorsTexture && this._colorsTexture.dispose(), this.colorsTexture = gx.CreateColorsTexture(`${this.name}-colors-texture`, ss, this.colorsSampling, this.x_())
        } else {
          this._colorsTexture && this._colorsTexture !== Fx.EmptyColorsTexture && this._colorsTexture.dispose();
          const ss = this.x_();
          ss && (this.colorsTexture = gx.PrepareEmptyColorsTexture(ss))
        }
      }
      get colorsTexture() {
        return this._colorsTexture ?? null
      }
      set colorsTexture(ss) {
        this._colorsTexture = ss, this.setFloat("grlColorsWidth", this._colorsTexture.getSize().width), this.setTexture("grlColors", this._colorsTexture)
      }
      get width() {
        return this._width
      }
      set width(ss) {
        this._width = ss, this.setFloat("grlWidth", ss)
      }
      get useColors() {
        return this._useColors
      }
      set useColors(ss) {
        this._useColors = ss, this.setFloat("grlUseColors", gx.BooleanToNumber(ss))
      }
      get colorsSampling() {
        return this._colorsSampling
      }
      set colorsSampling(ss) {
        this._colorsSampling = ss
      }
      get visibility() {
        return this._visibility
      }
      set visibility(ss) {
        this._visibility = ss, this.setFloat("grlVisibility", ss)
      }
      get useDash() {
        return this._useDash
      }
      set useDash(ss) {
        this._useDash = ss, this.setFloat("grlUseDash", gx.BooleanToNumber(ss))
      }
      get dashOffset() {
        return this._dashOffset
      }
      set dashOffset(ss) {
        this._dashOffset = ss, this.setFloat("grlDashOffset", ss)
      }
      get dashRatio() {
        return this._dashRatio
      }
      set dashRatio(ss) {
        this._dashRatio = ss, this.setFloat("grlDashRatio", ss)
      }
      get dashCount() {
        return this._dashCount
      }
      set dashCount(ss) {
        this._dashCount = ss, this._dashArray = 1 / ss, this.setFloat("grlDashArray", this._dashArray)
      }
      get sizeAttenuation() {
        return this._sizeAttenuation
      }
      set sizeAttenuation(ss) {
        this._sizeAttenuation = ss, this.setFloat("grlSizeAttenuation", gx.BooleanToNumber(ss))
      }
      get color() {
        return this._color
      }
      set color(ss) {
        this.setColor(ss)
      }
      setColor(ss) {
        ss = ss ?? Fx.DEFAULT_COLOR, this._color = ss, this.setColor3("grlColor", ss)
      }
      get colorsDistributionType() {
        return this._colorsDistributionType
      }
      set colorsDistributionType(ss) {
        this._colorsDistributionType = ss, this._setColorModeAndColorDistributionType()
      }
      get colorMode() {
        return this._colorMode
      }
      set colorMode(ss) {
        this._colorMode = ss, this._setColorModeAndColorDistributionType()
      }
      get resolution() {
        return this._resolution
      }
      set resolution(ss) {
        this._resolution = ss, this.setVector2("grlResolution", ss), this.setFloat("grlAspect", ss.x / ss.y)
      }
      serialize() {
        const ss = super.serialize(),
          ds = {
            colorDistributionType: this._colorsDistributionType,
            colorsSampling: this._colorsSampling,
            colorMode: this._colorMode,
            color: this._color,
            dashCount: this._dashCount,
            dashOffset: this._dashOffset,
            dashRatio: this._dashRatio,
            resolution: this._resolution,
            sizeAttenuation: this._sizeAttenuation,
            useColors: this._useColors,
            useDash: this._useDash,
            visibility: this._visibility,
            width: this._width,
            cameraFacing: this._cameraFacing
          };
        return this._colors && (ds.colors = this._colors), ss.greasedLineMaterialOptions = ds, ss
      }
      parse(ss, ds, xs) {
        const fs = ss.greasedLineMaterialOptions;
        this._colorsTexture?.dispose(), fs.color && (this.color = fs.color), fs.colorDistributionType && (this.colorsDistributionType = fs.colorDistributionType), fs.colorsSampling && (this.colorsSampling = fs.colorsSampling), fs.colorMode && (this.colorMode = fs.colorMode), fs.useColors && (this.useColors = fs.useColors), fs.visibility && (this.visibility = fs.visibility), fs.useDash && (this.useDash = fs.useDash), fs.dashCount && (this.dashCount = fs.dashCount), fs.dashRatio && (this.dashRatio = fs.dashRatio), fs.dashOffset && (this.dashOffset = fs.dashOffset), fs.width && (this.width = fs.width), fs.sizeAttenuation && (this.sizeAttenuation = fs.sizeAttenuation), fs.resolution && (this.resolution = fs.resolution), fs.colors ? this.colorsTexture = gx.CreateColorsTexture(`${this.name}-colors-texture`, fs.colors, this.colorsSampling, this.x_()) : this.colorsTexture = gx.PrepareEmptyColorsTexture(ds), this._cameraFacing = fs.cameraFacing ?? !0, this.setDefine("GREASED_LINE_CAMERA_FACING", this._cameraFacing)
      }
    }
    var Ux, Tx, yx;
    vx.ForceGLSL = !1,
      function(ss) {
        ss[ss.POINTS_MODE_POINTS = 0] = "POINTS_MODE_POINTS", ss[ss.POINTS_MODE_PATHS = 1] = "POINTS_MODE_PATHS"
      }(Ux || (Ux = {})),
      function(ss) {
        ss[ss.FACES_MODE_SINGLE_SIDED = 0] = "FACES_MODE_SINGLE_SIDED", ss[ss.FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING = 1] = "FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING", ss[ss.FACES_MODE_DOUBLE_SIDED = 2] = "FACES_MODE_DOUBLE_SIDED"
      }(Tx || (Tx = {})),
      function(ss) {
        ss[ss.AUTO_DIRECTIONS_FROM_FIRST_SEGMENT = 0] = "AUTO_DIRECTIONS_FROM_FIRST_SEGMENT", ss[ss.AUTO_DIRECTIONS_FROM_ALL_SEGMENTS = 1] = "AUTO_DIRECTIONS_FROM_ALL_SEGMENTS", ss[ss.AUTO_DIRECTIONS_ENHANCED = 2] = "AUTO_DIRECTIONS_ENHANCED", ss[ss.AUTO_DIRECTIONS_FACE_TO = 3] = "AUTO_DIRECTIONS_FACE_TO", ss[ss.AUTO_DIRECTIONS_NONE = 99] = "AUTO_DIRECTIONS_NONE"
      }(yx || (yx = {}));
    class Zx extends Sx.b {
      constructor(ss, ds, xs) {
        super(ss, ds, null, null, !1, !1), this.name = ss, this._options = xs, this._lazy = !1, this._updatable = !1, this._engine = ds.IK(), this._lazy = xs.lazy ?? !1, this._updatable = xs.updatable ?? !1, this._vertexPositions = [], this._indices = [], this._uvs = [], this._points = [], this._colorPointers = xs.colorPointers ?? [], this._widths = xs.widths ?? new Array(xs.points.length).fill(1)
      }
      getClassName() {
        return "GreasedLineMesh"
      }
      _updateWidthsWithValue(ss) {
        let ds = 0;
        for (const fs of this._points) ds += fs.length;
        const xs = ds / 3 * 2 - this._widths.length;
        for (let fs = 0; fs < xs; fs++) this._widths.push(ss)
      }
      updateLazy() {
        this._setPoints(this._points), this._options.colorPointers || this._updateColorPointers(), this._createVertexBuffers(this._options.ribbonOptions?.smoothShading), !this.nK && this.refreshBoundingInfo(), this.greasedLineMaterial?.updateLazy()
      }
      addPoints(ss, ds) {
        for (const xs of ss) this._points.push(xs);
        this._lazy || this.setPoints(this._points, ds)
      }
      dispose(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super.dispose(ss, ds)
      }
      isLazy() {
        return this._lazy
      }
      get uvs() {
        return this._uvs
      }
      set uvs(ss) {
        this._uvs = ss instanceof Float32Array ? ss : new Float32Array(ss), this._createVertexBuffers()
      }
      get offsets() {
        return this._offsets
      }
      set offsets(ss) {
        this.material instanceof vx && this.material.setDefine("GREASED_LINE_USE_OFFSETS", ss?.length > 0), this._offsets = ss, this._offsetsBuffer ? this._offsetsBuffer.update(ss) : this._createOffsetsBuffer(ss)
      }
      get widths() {
        return this._widths
      }
      set widths(ss) {
        this._widths = ss, this._lazy || this._widthsBuffer && this._widthsBuffer.update(ss)
      }
      get colorPointers() {
        return this._colorPointers
      }
      set colorPointers(ss) {
        this._colorPointers = ss, this._lazy || this._colorPointersBuffer && this._colorPointersBuffer.update(ss)
      }
      get greasedLineMaterial() {
        if (this.material && this.material instanceof vx) return this.material;
        const ss = this.material?.pluginManager?.getPlugin(Rx.GREASED_LINE_MATERIAL_NAME);
        return ss || void 0
      }
      get points() {
        const ss = [];
        return Wx.b.DeepCopy(this._points, ss), ss
      }
      setPoints(ss, ds) {
        this._points = gx.ConvertPoints(ss, ds?.pointsOptions ?? this._options.pointsOptions), this._updateWidths(), ds?.colorPointers || this._updateColorPointers(), this._setPoints(this._points, ds)
      }
      _initGreasedLine() {
        this._vertexPositions = [], this._indices = [], this._uvs = []
      }
      _createLineOptions() {
        return {
          points: this._points,
          colorPointers: this._colorPointers,
          lazy: this._lazy,
          updatable: this._updatable,
          uvs: this._uvs,
          widths: this._widths,
          ribbonOptions: this._options.ribbonOptions
        }
      }
      serialize(ss) {
        super.serialize(ss), ss.type = this.getClassName(), ss.lineOptions = this._createLineOptions()
      }
      _createVertexBuffers() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ds = new bx.d;
        return ds.positions = this._vertexPositions, ds.indices = this._indices, ds.uvs = this._uvs, ss && (ds.normals = [], bx.d.ComputeNormals(this._vertexPositions, this._indices, ds.normals)), ds.applyToMesh(this, this._options.updatable), ds
      }
      _createOffsetsBuffer(ss) {
        const ds = this._scene.IK(),
          xs = new ls.c(ds, ss, this._updatable, 3);
        this.setVerticesBuffer(xs.createVertexBuffer("grl_offsets", 0, 3)), this._offsetsBuffer = xs
      }
    }
    class Cx {
      constructor(ss, ds) {
        this._indicesAccessorMap = new Map, this._vertexBufferViewMap = new Map, this._vertexAccessorMap = new Map, this._remappedBufferView = new Map, this._meshMorphTargetMap = new Map, this._vertexMapColorAlpha = new Map, this._exportedNodes = new Set, this._meshMap = new Map, this.convertedToRightHandedBuffers = new Map, this.convertToRightHanded = ss, this.wasAddedByNoopNode = ds
      }
      getIndicesAccessor(ss, ds, xs, fs, Bs) {
        return this._indicesAccessorMap.get(ss)?.get(ds)?.get(xs)?.get(fs)?.get(Bs)
      }
      setIndicesAccessor(ss, ds, xs, fs, Bs, Gs) {
        let Ys = this._indicesAccessorMap.get(ss);
        Ys || (Ys = new Map, this._indicesAccessorMap.set(ss, Ys));
        let Xs = Ys.get(ds);
        Xs || (Xs = new Map, Ys.set(ds, Xs));
        let rs = Xs.get(xs);
        rs || (rs = new Map, Xs.set(xs, rs));
        let Es = rs.get(fs);
        Es || (Es = new Map, rs.set(fs, Es)), Es.set(Bs, Gs)
      }
      pushExportedNode(ss) {
        this._exportedNodes.has(ss) || this._exportedNodes.add(ss)
      }
      getNodesSet() {
        return this._exportedNodes
      }
      getVertexBufferView(ss) {
        return this._vertexBufferViewMap.get(ss)
      }
      setVertexBufferView(ss, ds) {
        this._vertexBufferViewMap.set(ss, ds)
      }
      setRemappedBufferView(ss, ds, xs) {
        this._remappedBufferView.set(ss, new Map), this._remappedBufferView.get(ss).set(ds, xs)
      }
      getRemappedBufferView(ss, ds) {
        return this._remappedBufferView.get(ss)?.get(ds)
      }
      getVertexAccessor(ss, ds, xs) {
        return this._vertexAccessorMap.get(ss)?.get(ds)?.get(xs)
      }
      setVertexAccessor(ss, ds, xs, fs) {
        let Bs = this._vertexAccessorMap.get(ss);
        Bs || (Bs = new Map, this._vertexAccessorMap.set(ss, Bs));
        let Gs = Bs.get(ds);
        Gs || (Gs = new Map, Bs.set(ds, Gs)), Gs.set(xs, fs)
      }
      hasVertexColorAlpha(ss) {
        return this._vertexMapColorAlpha.get(ss) || !1
      }
      setHasVertexColorAlpha(ss, ds) {
        return this._vertexMapColorAlpha.set(ss, ds)
      }
      getMesh(ss) {
        return this._meshMap.get(ss)
      }
      setMesh(ss, ds) {
        this._meshMap.set(ss, ds)
      }
      bindMorphDataToMesh(ss, ds) {
        const xs = this._meshMorphTargetMap.get(ss) || [];
        this._meshMorphTargetMap.set(ss, xs), -1 === xs.indexOf(ds) && xs.push(ds)
      }
      getMorphTargetsFromMesh(ss) {
        return this._meshMorphTargetMap.get(ss)
      }
    }
    class Ax {
      _ApplyExtension(ss, ds, xs, fs) {
        if (xs >= ds.length) return Promise.resolve(ss);
        const Bs = fs(ds[xs], ss);
        return Bs ? Bs.then((async ss => ss ? await this._ApplyExtension(ss, ds, xs + 1, fs) : null)) : this._ApplyExtension(ss, ds, xs + 1, fs)
      }
      _ApplyExtensions(ss, ds) {
        const xs = [];
        for (const fs of Ax._ExtensionNames) xs.push(this._extensions[fs]);
        return this._ApplyExtension(ss, xs, 0, ds)
      }
      _extensionsPostExportNodeAsync(ss, ds, xs, fs, Bs) {
        return this._ApplyExtensions(ds, ((ds, Gs) => ds.postExportNodeAsync && ds.postExportNodeAsync(ss, Gs, xs, fs, Bs, this._bufferManager)))
      }
      _extensionsPostExportMaterialAsync(ss, ds, xs) {
        return this._ApplyExtensions(ds, ((ds, fs) => ds.postExportMaterialAsync && ds.postExportMaterialAsync(ss, fs, xs)))
      }
      async _extensionsPostExportMaterialAdditionalTexturesAsync(ss, ds, xs) {
        const fs = [];
        return await Promise.all(Ax._ExtensionNames.map((async Bs => {
          const Gs = this._extensions[Bs];
          if (Gs.postExportMaterialAdditionalTexturesAsync) {
            const Bs = await Gs.postExportMaterialAdditionalTexturesAsync(ss, ds, xs);
            fs.push(...Bs)
          }
        }))), fs
      }
      _extensionsPostExportTextures(ss, ds, xs) {
        for (const fs of Ax._ExtensionNames) {
          const Bs = this._extensions[fs];
          Bs.postExportTexture && Bs.postExportTexture(ss, ds, xs)
        }
      }
      _extensionsPostExportMeshPrimitive(ss) {
        for (const ds of Ax._ExtensionNames) {
          const xs = this._extensions[ds];
          xs.postExportMeshPrimitive && xs.postExportMeshPrimitive(ss, this._bufferManager, this._accessors)
        }
      }
      async _extensionsPreGenerateBinaryAsync() {
        for (const ss of Ax._ExtensionNames) {
          const ds = this._extensions[ss];
          ds.preGenerateBinaryAsync && await ds.preGenerateBinaryAsync(this._bufferManager)
        }
      }
      _forEachExtensions(ss) {
        for (const ds of Ax._ExtensionNames) {
          const xs = this._extensions[ds];
          xs.enabled && ss(xs)
        }
      }
      _extensionsOnExporting() {
        this._forEachExtensions((ss => {
          var ds, xs, fs;
          ss.wasUsed && ((ds = this._glTF).extensionsUsed || (ds.extensionsUsed = []), -1 === this._glTF.extensionsUsed.indexOf(ss.name) && this._glTF.extensionsUsed.push(ss.name), ss.required && ((xs = this._glTF).extensionsRequired || (xs.extensionsRequired = []), -1 === this._glTF.extensionsRequired.indexOf(ss.name) && this._glTF.extensionsRequired.push(ss.name)), (fs = this._glTF).extensions || (fs.extensions = {}), ss.onExporting && ss.onExporting())
        }))
      }
      _loadExtensions() {
        for (const ss of Ax._ExtensionNames) {
          const ds = Ax._ExtensionFactories[ss](this);
          this._extensions[ss] = ds
        }
      }
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vs.c.LastCreatedScene,
          ds = arguments.length > 1 ? arguments[1] : void 0;
        if (this._glTF = {
            asset: {
              generator: `Babylon.js v${Ls.b.Version}`,
              version: "2.0"
            }
          }, this._animations = [], this._accessors = [], this._bufferViews = [], this._cameras = [], this._images = [], this._materials = [], this._meshes = [], this._nodes = [], this._samplers = [], this._scenes = [], this._skins = [], this._textures = [], this._imageData = {}, this._shouldUseGlb = !1, this._materialExporter = new Ud(this), this._extensions = {}, this._bufferManager = new Bx, this._shouldExportNodeMap = new Map, this._nodeMap = new Map, this._animationGroupMap = new Map, this._materialMap = new Map, this._camerasMap = new Map, this._nodesCameraMap = new Map, this._skinMap = new Map, this._nodesSkinMap = new Map, this._materialNeedsUVsSet = new Set, !ss) throw new Error("No scene available to export");
        this._babylonScene = ss, this._options = {
          shouldExportNode: () => !0,
          shouldExportAnimation: () => !0,
          metadataSelector: ss => ss?.Z2?.extras,
          animationSampleRate: 1 / 60,
          exportWithoutWaitingForScene: !1,
          exportUnusedUVs: !1,
          removeNoopRootNodes: !0,
          includeCoordinateSystemConversionNodes: !1,
          meshCompressionMethod: "None",
          khrInteractivity: void 0,
          ...ds
        }, this._loadExtensions()
      }
      dispose() {
        for (const ss in this._extensions) {
          this._extensions[ss].dispose()
        }
      }
      get options() {
        return this._options
      }
      static RegisterExtension(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        Ax.UnregisterExtension(ss) && Bs.Tools.Warn(`Extension with the name ${ss} already exists`), Ax._ExtensionFactories[ss] = ds;
        const fs = xs ?? 0;
        Ax._ExtensionOrders[ss] = fs;
        let Gs = Ax._ExtensionNames.length;
        for (let Bs = 0; Bs < Ax._ExtensionNames.length; Bs++) {
          const ss = Ax._ExtensionNames[Bs];
          if (fs < Ax._ExtensionOrders[ss]) {
            Gs = Bs;
            break
          }
        }
        Ax._ExtensionNames.splice(Gs, 0, ss)
      }
      static UnregisterExtension(ss) {
        if (!Ax._ExtensionFactories[ss]) return !1;
        delete Ax._ExtensionFactories[ss], delete Ax._ExtensionOrders[ss];
        const ds = Ax._ExtensionNames.indexOf(ss);
        return -1 !== ds && Ax._ExtensionNames.splice(ds, 1), !0
      }
      _generateJSON(ss, ds, xs) {
        const fs = {
          byteLength: ss
        };
        return fs.byteLength && (this._glTF.buffers = [fs]), this._nodes && this._nodes.length && (this._glTF.nodes = this._nodes), this._meshes && this._meshes.length && (this._glTF.meshes = this._meshes), this._scenes && this._scenes.length && (this._glTF.scenes = this._scenes, this._glTF.Dw = 0), this._cameras && this._cameras.length && (this._glTF.cameras = this._cameras), this._bufferViews && this._bufferViews.length && (this._glTF.bufferViews = this._bufferViews), this._accessors && this._accessors.length && (this._glTF.accessors = this._accessors), this._animations && this._animations.length && (this._glTF.animations = this._animations), this._materials && this._materials.length && (this._glTF.materials = this._materials), this._textures && this._textures.length && (this._glTF.textures = this._textures), this._samplers && this._samplers.length && (this._glTF.samplers = this._samplers), this._skins && this._skins.length && (this._glTF.skins = this._skins), this._images && this._images.length && (this._glTF.images = this._images), this._shouldUseGlb || (fs.uri = ds + ".bin"), xs ? JSON.stringify(this._glTF, null, 2) : JSON.stringify(this._glTF)
      }
      async generateGLTFAsync(ss) {
        const ds = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const xs = this._generateJSON(ds.byteLength, ss, !0),
          fs = new Blob([ds], {
            type: "application/octet-stream"
          }),
          Bs = ss + ".gltf",
          Gs = ss + ".bin",
          Ys = new Es;
        if (Ys.files[Bs] = xs, Ys.files[Gs] = fs, this._imageData)
          for (const Xs in this._imageData) Ys.files[Xs] = this._imageData[Xs];
        return Ys
      }
      async _generateBinaryAsync() {
        return await this._exportSceneAsync(), await this._extensionsPreGenerateBinaryAsync(), this._bufferManager.generateBinary(this._bufferViews)
      }
      _getPadding(ss) {
        const ds = ss % 4;
        return 0 === ds ? ds : 4 - ds
      }
      async generateGLBAsync(ss) {
        this._shouldUseGlb = !0;
        const ds = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const xs = this._generateJSON(ds.byteLength),
          fs = ss + ".glb";
        let Bs, Gs = xs.length;
        if ("undefined" !== typeof TextEncoder) {
          Bs = (new TextEncoder).encode(xs), Gs = Bs.length
        }
        const Ys = this._getPadding(Gs),
          Xs = this._getPadding(ds.byteLength),
          rs = 28 + Gs + Ys + ds.byteLength + Xs,
          qs = new fx(rs);
        if (qs.writeUInt32(1179937895), qs.writeUInt32(2), qs.writeUInt32(rs), qs.writeUInt32(Gs + Ys), qs.writeUInt32(1313821514), Bs) qs.writeTypedArray(Bs);
        else {
          const ss = "_".charCodeAt(0);
          for (let ds = 0; ds < Gs; ++ds) {
            const fs = xs.charCodeAt(ds);
            fs != xs.codePointAt(ds) ? qs.writeUInt8(ss) : qs.writeUInt8(fs)
          }
        }
        for (let Es = 0; Es < Ys; ++Es) qs.writeUInt8(32);
        qs.writeUInt32(ds.byteLength + Xs), qs.writeUInt32(5130562), qs.writeTypedArray(ds);
        for (let Es = 0; Es < Xs; ++Es) qs.writeUInt8(0);
        const Ns = new Es;
        return Ns.files[fs] = new Blob([qs.getOutputData()], {
          type: "application/octet-stream"
        }), Ns
      }
      _setNodeTransformation(ss, ds, xs) {
        if (ds.getPivotPoint().equalsWithEpsilon(zd, Zd.b) || Bs.Tools.Warn("Pivot points are not supported in the glTF serializer"), !ds.position.equalsWithEpsilon(zd, Zd.b)) {
          const Bs = fs.TmpVectors.kK[0].Xk(ds.position);
          xs && nd(Bs), ss.translation = Bs.cGs()
        }
        ds.yE.equalsWithEpsilon(od, Zd.b) || (ss.scale = ds.yE.cGs());
        const Gs = ds.rotationQuaternion?.clone() || fs.Quaternion.FromEulerAngles(ds.rotation.x, ds.rotation.y, ds.rotation.z);
        Gs.equalsWithEpsilon(ld, Zd.b) || (xs && Md(Gs), ss.rotation = Gs.normalize().cGs())
      }
      _setCameraTransformation(ss, ds, xs) {
        const Bs = fs.TmpVectors.kK[0],
          Gs = fs.TmpVectors.Quaternion[0],
          Ys = ds.getWorldMatrix();
        if (ds.parent) {
          const ss = ds.parent.getWorldMatrix().invertToRef(fs.TmpVectors.Matrix[0]);
          Ys.multiplyToRef(ss, fs.TmpVectors.Matrix[1]).decompose(void 0, Gs, Bs)
        } else Ys.decompose(void 0, Gs, Bs);
        Bs.equalsWithEpsilon(zd, Zd.b) || (xs && nd(Bs), ss.translation = Bs.cGs()), xs && Md(Gs), this._babylonScene.useRightHandedSystem || td(Gs), Gs.equalsWithEpsilon(ld, Zd.b) || (ss.rotation = Gs.cGs())
      }
      _listAvailableCameras() {
        for (const ss of this._babylonScene.cameras) {
          const ds = {
            type: ss.mode === Gx.b.PERSPECTIVE_CAMERA ? "perspective" : "orthographic"
          };
          if (ss.name && (ds.name = ss.name), "perspective" === ds.type) ds.perspective = {
            aspectRatio: ss.IK().getAspectRatio(ss),
            yfov: ss.fovMode === Gx.b.FOVMODE_VERTICAL_FIXED ? ss.fov : ss.fov * ss.IK().getAspectRatio(ss),
            znear: ss.minZ,
            zfar: ss.maxZ
          };
          else if ("orthographic" === ds.type) {
            const xs = ss.orthoLeft && ss.orthoRight ? .5 * (ss.orthoRight - ss.orthoLeft) : .5 * ss.IK().getRenderWidth(),
              fs = ss.orthoBottom && ss.orthoTop ? .5 * (ss.orthoTop - ss.orthoBottom) : .5 * ss.IK().getRenderHeight();
            ds.orthographic = {
              xmag: xs,
              ymag: fs,
              znear: ss.minZ,
              zfar: ss.maxZ
            }
          }
          this._camerasMap.set(ss, ds)
        }
      }
      _exportAndAssignCameras() {
        const ss = Array.from(this._camerasMap.values());
        for (const ds of ss) {
          const ss = this._nodesCameraMap.get(ds);
          if (void 0 !== ss) {
            this._cameras.push(ds);
            for (const ds of ss) ds.camera = this._cameras.length - 1
          }
        }
      }
      _listAvailableSkeletons() {
        for (const ss of this._babylonScene.skeletons) {
          if (ss.bones.length <= 0) continue;
          const ds = {
            joints: []
          };
          this._skinMap.set(ss, ds)
        }
      }
      _exportAndAssignSkeletons(ss) {
        for (const xs of this._babylonScene.skeletons) {
          if (xs.bones.length <= 0) continue;
          const Gs = this._skinMap.get(xs);
          if (void 0 == Gs) continue;
          const Ys = {};
          let Xs = -1;
          for (let ss = 0; ss < xs.bones.length; ++ss) {
            const ds = xs.bones[ss],
              fs = ds.getIndex() ?? ss; - 1 !== fs && (Ys[fs] = ds, fs > Xs && (Xs = fs))
          }
          const rs = [];
          for (let xs = 0; xs <= Xs; ++xs) {
            const Xs = Ys[xs],
              Es = Xs.getTransformNode(),
              qs = Es ? this._nodeMap.get(Es) : void 0;
            if (void 0 === qs) {
              Bs.Tools.Warn("Exporting a bone without a linked transform node is currently unsupported.");
              continue
            }
            Gs.joints.push(qs);
            const Ns = Xs.getAbsoluteInverseBindMatrix().clone();
            ss.has(Es) && (ds = Ns, Cd.invertToRef(fs.TmpVectors.Matrix[0]).multiplyToRef(ds, ds).multiplyToRef(Cd, ds)), rs.push(Ns)
          }
          const Es = this._nodesSkinMap.get(Gs);
          if (Gs.joints.length > 0 && void 0 !== Es) {
            const ss = new Float32Array(16 * rs.length);
            rs.forEach(((ds, xs) => {
              ss.set(ds.m, 16 * xs)
            }));
            const ds = this._bufferManager.createBufferView(ss);
            this._accessors.push(this._bufferManager.createAccessor(ds, "MAT4", 5126, rs.length)), Gs.inverseBindMatrices = this._accessors.length - 1, this._skins.push(Gs);
            const xs = this._skins.length - 1;
            for (const fs of Es) fs.skin = xs
          }
        }
        var ds
      }
      async _exportSceneAsync() {
        const ss = {
          nodes: []
        };
        if (this._babylonScene.metadata) {
          const ds = this._options.metadataSelector(this._babylonScene.metadata);
          ds && (ss.extras = ds)
        }
        const ds = new Array,
          xs = new Array,
          fs = new Array,
          Bs = this._options.removeNoopRootNodes && !this._options.khrInteractivity;
        let Gs;
        if (Bs && !this._options.includeCoordinateSystemConversionNodes)
          for (const Es of this._babylonScene.animationGroups)
            for (const ss of Es.targetedAnimations) {
              const ds = ss.target;
              ds instanceof Ns.d && !ds.parent && (Gs ?? (Gs = new Set)).add(ds)
            }
        for (const Es of this._babylonScene.rootNodes) {
          const ss = Es.animations,
            Ys = !!ss && ss.length > 0 || Gs?.has(Es);
          Bs && !this._options.includeCoordinateSystemConversionNodes && Ad(Es, this._babylonScene.useRightHandedSystem) && !Ys ? fs.push(...Es.getChildren()) : this._babylonScene.useRightHandedSystem ? ds.push(Es) : xs.push(Es)
        }
        this._listAvailableCameras(), this._listAvailableSkeletons();
        const Ys = new Cx(!0, !1);
        ss.nodes.push(...await this._exportNodesAsync(xs, Ys));
        const Xs = new Cx(!1, !1);
        ss.nodes.push(...await this._exportNodesAsync(ds, Xs));
        const rs = new Cx(!1, !0);
        ss.nodes.push(...await this._exportNodesAsync(fs, rs)), ss.nodes.length && this._scenes.push(ss), this._exportAndAssignCameras(), this._exportAndAssignSkeletons(Ys.getNodesSet()), this._babylonScene.animationGroups.length && wx._CreateNodeAndMorphAnimationFromAnimationGroups(this._babylonScene, this._animations, this._nodeMap, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, Ys.getNodesSet(), this._options.shouldExportAnimation, this._animationGroupMap)
      }
      _getNodeIndex(ss) {
        return this._nodeMap.get(ss)
      }
      _getAnimationIndex(ss) {
        return this._animationGroupMap.get(ss)
      }
      _getCameraIndex(ss) {
        const ds = this._camerasMap.get(ss);
        if (!ds) return;
        const xs = this._cameras.indexOf(ds);
        return xs >= 0 ? xs : void 0
      }
      _getMaterialIndex(ss) {
        return this._materialMap.get(ss)
      }
      _getRootIndex(ss, ds) {
        switch (ss) {
          case "nodes":
            return this._getNodeIndex(ds);
          case "animations":
            return this._getAnimationIndex(ds);
          case "cameras":
            return this._getCameraIndex(ds);
          case "materials":
            return this._getMaterialIndex(ds);
          case "meshes": {
            const ss = this._getNodeIndex(ds);
            return void 0 === ss ? void 0 : this._nodes[ss]?.mesh
          }
          case "textures":
            return this._materialExporter.getTextureInfo(ds)?.index;
          case "images": {
            const ss = this._materialExporter.getTextureInfo(ds)?.index;
            if (void 0 === ss) return;
            const xs = this._textures[ss];
            for (const ds of ["KHR_texture_basisu", "EXT_texture_webp", "EXT_texture_avif"]) {
              const ss = xs?.extensions?.[ds]?.source;
              if ("number" === typeof ss) return ss
            }
            return xs?.source
          }
          case "samplers": {
            const ss = this._materialExporter.getTextureInfo(ds)?.index;
            return void 0 === ss ? void 0 : this._textures[ss]?.sampler
          }
          case "skins": {
            const ss = this._skinMap.get(ds),
              xs = ss ? this._skins.indexOf(ss) : -1;
            return xs >= 0 ? xs : void 0
          }
          case "scenes":
            return ds === this._babylonScene && this._scenes.length > 0 ? 0 : void 0
        }
      }
      _setNodeExtension(ss, ds, xs) {
        const fs = this._nodes[ss];
        if (!fs) throw new Error(`Cannot write ${ds}: glTF node ${ss} does not exist.`);
        fs.extensions || (fs.extensions = {}), fs.extensions[ds] = xs
      }
      _shouldExportNode(ss) {
        let ds = this._shouldExportNodeMap.get(ss);
        return void 0 === ds && (ds = this._options.shouldExportNode(ss), this._shouldExportNodeMap.set(ss, ds)), ds
      }
      async _exportNodesAsync(ss, ds) {
        const xs = new Array;
        this._exportBuffers(ss, ds);
        for (const fs of ss) await this._exportNodeAsync(fs, xs, ds);
        return xs
      }
      _collectBuffers(ss, ds, xs, fs, Bs) {
        if (this._shouldExportNode(ss) && ss instanceof Ks.c && ss.geometry) {
          const Gs = ss.geometry.getVertexBuffers();
          if (Gs)
            for (const fs in Gs) {
              if (!kd(fs)) continue;
              const Ys = Gs[fs];
              Bs.setHasVertexColorAlpha(Ys, ss.hasVertexAlpha);
              const Xs = Ys._buffer,
                rs = ds.get(Xs) || [];
              ds.set(Xs, rs), -1 === rs.indexOf(Ys) && rs.push(Ys);
              const Es = xs.get(Ys) || [];
              xs.set(Ys, Es), -1 === Es.indexOf(ss) && Es.push(ss)
            }
          const Ys = ss.morphTargetManager;
          if (Ys)
            for (let ds = 0; ds < Ys.numTargets; ds++) {
              const xs = Ys.getTarget(ds),
                Bs = fs.get(xs) || [];
              fs.set(xs, Bs), -1 === Bs.indexOf(ss) && Bs.push(ss)
            }
        }
        for (const Gs of ss.getChildren()) this._collectBuffers(Gs, ds, xs, fs, Bs)
      }
      _exportBuffers(ss, ds) {
        const xs = new Map,
          fs = new Map,
          Bs = new Map;
        for (const Xs of ss) this._collectBuffers(Xs, xs, fs, Bs, ds);
        const Gs = Array.from(xs.keys());
        for (const Xs of Gs) {
          const ss = Xs.getData();
          if (!ss) throw new Error("Buffer data is not available");
          const Bs = xs.get(Xs);
          if (!Bs) continue;
          const Gs = Bs[0].byteStride;
          if (Bs.some((ss => ss.byteStride !== Gs))) throw new Error("Vertex buffers pointing to the same buffer must have the same byte stride");
          const Ys = sx(ss).slice();
          for (const ds of Bs) {
            const ss = fs.get(ds),
              {
                byteOffset: xs,
                byteStride: Bs,
                componentCount: Gs,
                type: Xs,
                count: rs,
                normalized: Es,
                kind: Ns
              } = Id(ds, ss);
            switch (Ns) {
              case qs.f.NormalKind:
              case qs.f.TangentKind:
                (0, Td.l)(Ys, xs, Bs, Gs, Xs, rs, Es, (ss => {
                  const ds = Math.sqrt(ss[0] * ss[0] + ss[1] * ss[1] + ss[2] * ss[2]);
                  if (ds > 0) {
                    const xs = 1 / ds;
                    ss[0] *= xs, ss[1] *= xs, ss[2] *= xs
                  }
                }));
                break;
              case qs.f.ColorKind: {
                const ds = ss.filter((ss => ss.material instanceof Xx.StandardMaterial || null == ss.material)).length;
                if (0 == ds) break;
                if (ds != ss.length) {
                  cs.d.Warn("Not converting vertex color space, as buffer is shared by StandardMaterials and other material types. Results may look incorrect.");
                  break
                }
                Xs == qs.f.UNSIGNED_BYTE && cs.d.Warn("Converting uint8 vertex colors to linear space. Results may look incorrect.");
                const fs = new Fs.Color3,
                  Ns = new Fs.b,
                  Ks = this._babylonScene.IK().useExactSrgbConversions;
                (0, Td.l)(Ys, xs, Bs, Gs, Xs, rs, Es, (ss => {
                  3 === ss.length ? (fs.NE(ss, 0), fs.toLinearSpaceToRef(fs, Ks), fs.toArray(ss, 0)) : (Ns.NE(ss, 0), Ns.toLinearSpaceToRef(Ns, Ks), Ns.toArray(ss, 0))
                }))
              }
            }
          }
          if (ds.convertToRightHanded) {
            for (const ss of Bs) {
              const ds = fs.get(ss),
                {
                  byteOffset: xs,
                  byteStride: Bs,
                  componentCount: Gs,
                  type: Xs,
                  count: rs,
                  normalized: Es,
                  kind: Ns
                } = Id(ss, ds);
              switch (Ns) {
                case qs.f.PositionKind:
                case qs.f.NormalKind:
                case qs.f.TangentKind:
                  (0, Td.l)(Ys, xs, Bs, Gs, Xs, rs, Es, (ss => {
                    ss[0] = -ss[0]
                  }))
              }
            }
            ds.convertedToRightHandedBuffers.set(Xs, Ys)
          }
          const rs = this._bufferManager.createBufferView(Ys, Gs);
          ds.setVertexBufferView(Xs, rs);
          const Es = new Map;
          for (const ds of Bs) {
            const ss = fs.get(ds),
              {
                kind: xs,
                totalVertices: Bs
              } = Id(ds, ss);
            switch (xs) {
              case qs.f.MatricesIndicesKind:
              case qs.f.MatricesIndicesExtraKind:
                if (ds.type == qs.f.FLOAT) {
                  const ss = ds.getFloatData(Bs);
                  null !== ss && Es.set(ds, ss)
                }
            }
          }
          0 !== Es.size && cs.d.Warn("Joint indices conversion needed: some joint indices are stored as floats in Babylon but GLTF requires UNSIGNED BYTES. We will perform the conversion but this might lead to unused data in the buffer.");
          const Ns = Array.from(Es.keys());
          for (const xs of Ns) {
            const ss = Es.get(xs);
            if (!ss) continue;
            const fs = ss.some((ss => ss >= 256)),
              Bs = new(fs ? Uint16Array : Uint8Array)(ss.length);
            for (let ds = 0; ds < ss.length; ds++) Bs[ds] = ss[ds];
            const Gs = this._bufferManager.createBufferView(Bs, 4 * (fs ? 2 : 1));
            ds.setRemappedBufferView(Xs, xs, Gs)
          }
        }
        const Ys = Array.from(Bs.keys());
        for (const Xs of Ys) {
          const ss = Bs.get(Xs);
          if (!ss) continue;
          const xs = Lx(Xs, ss[0], this._bufferManager, this._bufferViews, this._accessors, ds.convertToRightHanded);
          for (const fs of ss) ds.bindMorphDataToMesh(fs, xs)
        }
      }
      async _exportNodeAsync(ss, ds, xs) {
        let fs = this._nodeMap.get(ss);
        if (void 0 !== fs) return void(ds.includes(fs) || ds.push(fs));
        const Bs = await this._createNodeAsync(ss, xs);
        if (Bs) {
          fs = this._nodes.length, this._nodes.push(Bs), this._nodeMap.set(ss, fs), xs.pushExportedNode(ss), ds.push(fs);
          const Gs = {
              name: "runtime animations",
              channels: [],
              samplers: []
            },
            Ys = [];
          this._babylonScene.animationGroups.length || (wx._CreateMorphTargetAnimationFromMorphTargetAnimations(ss, Gs, Ys, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, xs.convertToRightHanded, this._options.shouldExportAnimation), ss.animations.length && wx._CreateNodeAnimationFromNodeAnimations(ss, Gs, Ys, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, xs.convertToRightHanded, this._options.shouldExportAnimation)), Gs.channels.length && Gs.samplers.length && this._animations.push(Gs), Ys.forEach((ss => {
            ss.channels.length && ss.samplers.length && this._animations.push(ss)
          }))
        }
        const Gs = Bs ? [] : ds;
        for (const Ys of ss.getChildren()) await this._exportNodeAsync(Ys, Gs, xs);
        Bs && Gs.length && (Bs.children = Gs)
      }
      async _createNodeAsync(ss, ds) {
        if (!this._shouldExportNode(ss)) return null;
        const xs = {};
        if (ss.name && (xs.name = ss.name), ss.metadata) {
          const ds = this._options.metadataSelector(ss.metadata);
          ds && (xs.extras = ds)
        }
        if (ss instanceof Ns.d && (this._setNodeTransformation(xs, ss, ds.convertToRightHanded), ss instanceof Ks.c)) {
          const fs = ss instanceof ws.e ? ss.VEs : ss;
          if (fs.KU && fs.KU.length > 0 && (xs.mesh = await this._exportMeshAsync(fs, ds)), ss.skeleton) {
            const ds = this._skinMap.get(ss.skeleton);
            void 0 !== ds && (void 0 === this._nodesSkinMap.get(ds) && this._nodesSkinMap.set(ds, []), this._nodesSkinMap.get(ds)?.push(xs))
          }
        }
        if (ss instanceof yd.h) {
          const fs = this._camerasMap.get(ss);
          if (fs) {
            void 0 === this._nodesCameraMap.get(fs) && this._nodesCameraMap.set(fs, []), this._setCameraTransformation(xs, ss, ds.convertToRightHanded);
            const Bs = ss.parent;
            if (null !== Bs && Dd(ss, Bs)) {
              const ss = this._nodeMap.get(Bs);
              if (void 0 !== ss) {
                const ds = this._nodes[ss];
                return hd(xs, ds), this._nodesCameraMap.get(fs)?.push(ds), null
              }
            }
            this._nodesCameraMap.get(fs)?.push(xs)
          }
        }
        return await this._extensionsPostExportNodeAsync("exportNodeAsync", xs, ss, this._nodeMap, ds.convertToRightHanded) ? xs : (cs.d.Warn(`Not exporting node ${ss.name}`), null)
      }
      _exportIndices(ss, ds, xs, fs, Bs, Ys, Xs, rs, Es) {
        let qs = null;
        Es.mode = function(ss) {
          switch (ss) {
            case Gs.d.TriangleFillMode:
              return 4;
            case Gs.d.TriangleStripDrawMode:
              return 5;
            case Gs.d.TriangleFanDrawMode:
              return 6;
            case Gs.d.PointListDrawMode:
            case Gs.d.PointFillMode:
              return 0;
            case Gs.d.LineLoopDrawMode:
              return 2;
            case Gs.d.LineListDrawMode:
              return 1;
            case Gs.d.LineStripDrawMode:
              return 3
          }
          throw new Error(`Unknown fill mode: ${ss}`)
        }(Ys);
        const Ns = Xs !== Gs.d.CounterClockWiseSideOrientation && function(ss) {
          switch (ss) {
            case Gs.d.TriangleFillMode:
            case Gs.d.TriangleStripDrawMode:
            case Gs.d.TriangleFanDrawMode:
              return !0
          }
          return !1
        }(Ys);
        if (Ns) {
          if (Ys === Gs.d.TriangleStripDrawMode || Ys === Gs.d.TriangleFanDrawMode) throw new Error("Triangle strip/fan fill mode is not implemented");
          const Xs = ds ? new Uint32Array(fs) : new Uint16Array(fs);
          if (ss)
            for (let ds = 0; ds + 2 < fs; ds += 3) Xs[ds] = ss[xs + ds] + Bs, Xs[ds + 1] = ss[xs + ds + 2] + Bs, Xs[ds + 2] = ss[xs + ds + 1] + Bs;
          else
            for (let ss = 0; ss + 2 < fs; ss += 3) Xs[ss] = ss, Xs[ss + 1] = ss + 2, Xs[ss + 2] = ss + 1;
          qs = Xs
        } else if (ss && 0 !== Bs) {
          const Gs = ds ? new Uint32Array(fs) : new Uint16Array(fs);
          for (let ds = 0; ds < fs; ds++) Gs[ds] = ss[xs + ds] + Bs;
          qs = Gs
        } else ss && (qs = function(ss, ds, xs, fs) {
          let Bs = ss;
          return 0 === ds && xs === ss.length || (Bs = Array.isArray(ss) ? ss.slice(ds, ds + xs) : ss.subarray(ds, ds + xs)), Bs instanceof Int32Array ? new Uint32Array(Bs.buffer, Bs.byteOffset, Bs.length) : Array.isArray(Bs) ? fs ? new Uint32Array(Bs) : new Uint16Array(Bs) : Bs
        }(ss, xs, fs, ds));
        if (qs) {
          let Gs = rs.getIndicesAccessor(ss, xs, fs, Bs, Ns);
          if (void 0 === Gs) {
            const Ys = this._bufferManager.createBufferView(qs),
              Xs = ds ? 5125 : 5123;
            this._accessors.push(this._bufferManager.createAccessor(Ys, "SCALAR", Xs, fs, 0)), Gs = this._accessors.length - 1, rs.setIndicesAccessor(ss, xs, fs, Bs, Ns, Gs)
          }
          Es.indices = Gs
        }
      }
      _exportVertexBuffer(ss, ds, xs, fs, Bs, Gs) {
        const Ys = ss.getKind();
        if (!kd(Ys)) return;
        if (Ys.startsWith("uv") && !this._options.exportUnusedUVs && (!ds || !this._materialNeedsUVsSet.has(ds))) return;
        let Xs = Bs.getVertexAccessor(ss, xs, fs);
        if (void 0 === Xs) {
          const ds = Bs.convertedToRightHandedBuffers.get(ss._buffer) || ss._buffer.getData(),
            Gs = Ys === qs.f.PositionKind ? function(ss, ds, xs, fs) {
              const {
                byteOffset: Bs,
                byteStride: Gs,
                type: Ys,
                normalized: Xs
              } = ds, rs = ds.getSize(), Es = new Array(rs).fill(1 / 0), qs = new Array(rs).fill(-1 / 0);
              return (0, Td.l)(ss, Bs + xs * Gs, Gs, rs, Ys, fs * rs, Xs, (ss => {
                for (let ds = 0; ds < rs; ds++) Es[ds] = Math.min(Es[ds], ss[ds]), qs[ds] = Math.max(qs[ds], ss[ds])
              })), {
                min: Es,
                max: qs
              }
            }(ds, ss, xs, fs) : void 0,
            rs = (Ys === qs.f.MatricesIndicesKind || Ys === qs.f.MatricesIndicesExtraKind) && ss.type === qs.f.FLOAT,
            Es = rs ? qs.f.UNSIGNED_BYTE : ss.type,
            Ns = rs ? void 0 : ss.normalized,
            Ks = rs ? Bs.getRemappedBufferView(ss._buffer, ss) : Bs.getVertexBufferView(ss._buffer),
            ws = ss.byteOffset + xs * ss.byteStride;
          this._accessors.push(this._bufferManager.createAccessor(Ks, function(ss, ds) {
            if (ss == qs.f.ColorKind) return ds ? "VEC4" : "VEC3";
            switch (ss) {
              case qs.f.PositionKind:
              case qs.f.NormalKind:
                return "VEC3";
              case qs.f.TangentKind:
              case qs.f.MatricesIndicesKind:
              case qs.f.MatricesIndicesExtraKind:
              case qs.f.MatricesWeightsKind:
              case qs.f.MatricesWeightsExtraKind:
                return "VEC4";
              case qs.f.UVKind:
              case qs.f.UV2Kind:
              case qs.f.UV3Kind:
              case qs.f.UV4Kind:
              case qs.f.UV5Kind:
              case qs.f.UV6Kind:
                return "VEC2"
            }
            throw new Error(`Unknown kind ${ss}`)
          }(Ys, Bs.hasVertexColorAlpha(ss)), Es, fs, ws, Gs, Ns)), Xs = this._accessors.length - 1, Bs.setVertexAccessor(ss, xs, fs, Xs)
        }
        Gs.attributes[function(ss) {
          switch (ss) {
            case qs.f.PositionKind:
              return "POSITION";
            case qs.f.NormalKind:
              return "NORMAL";
            case qs.f.TangentKind:
              return "TANGENT";
            case qs.f.ColorKind:
              return "COLOR_0";
            case qs.f.UVKind:
              return "TEXCOORD_0";
            case qs.f.UV2Kind:
              return "TEXCOORD_1";
            case qs.f.UV3Kind:
              return "TEXCOORD_2";
            case qs.f.UV4Kind:
              return "TEXCOORD_3";
            case qs.f.UV5Kind:
              return "TEXCOORD_4";
            case qs.f.UV6Kind:
              return "TEXCOORD_5";
            case qs.f.MatricesIndicesKind:
              return "JOINTS_0";
            case qs.f.MatricesIndicesExtraKind:
              return "JOINTS_1";
            case qs.f.MatricesWeightsKind:
              return "WEIGHTS_0";
            case qs.f.MatricesWeightsExtraKind:
              return "WEIGHTS_1"
          }
          throw new Error(`Unknown kind: ${ss}`)
        }(Ys)] = Xs
      }
      async _exportMaterialAsync(ss, ds, xs, fs) {
        let Bs = this._materialMap.get(ss);
        if (void 0 === Bs) {
          const fs = ds && Object.keys(ds).some((ss => ss.startsWith("uv")));
          if ((ss = ss instanceof Yx.e ? ss.dfs[xs.materialIndex] : ss) instanceof ej) Bs = await this._materialExporter.exportPBRMaterialAsync(ss, fs);
          else if (ss instanceof Xx.StandardMaterial) Bs = await this._materialExporter.exportStandardMaterialAsync(ss, fs);
          else {
            if (!(ss instanceof sd)) return void cs.d.Warn(`Unsupported material '${ss.name}' with type ${ss.getClassName()}`);
            Bs = await this._materialExporter.exportOpenPBRMaterialAsync(ss, fs)
          }
          this._materialMap.set(ss, Bs)
        }
        fs.material = Bs
      }
      async _exportMeshAsync(ss, ds) {
        let xs = ds.getMesh(ss);
        if (void 0 !== xs) return xs;
        const fs = {
          primitives: []
        };
        xs = this._meshes.length, this._meshes.push(fs), ds.setMesh(ss, xs);
        const Bs = ss.isUnIndexed ? null : ss.HGs(),
          Ys = ss.geometry?.getVertexBuffers(),
          Xs = ds.getMorphTargetsFromMesh(ss),
          rs = ss instanceof Vx.b,
          Es = ss instanceof Zx,
          qs = ss.KU;
        if (Ys && qs && qs.length > 0)
          for (const Ns of qs) {
            const xs = {
                attributes: {}
              },
              qs = Ns.MK() || this._babylonScene.defaultMaterial;
            if (Es) {
              const ds = {
                  name: qs.name
                },
                fs = ss,
                Bs = Fs.Color3.White(),
                Gs = fs.material?.alpha ?? 1,
                Ys = fs.greasedLineMaterial?.color ?? Bs;
              (!Ys.equalsWithEpsilon(Bs, Zd.b) || Gs < 1) && (ds.pbrMetallicRoughness = {
                baseColorFactor: [...Ys.cGs(), Gs]
              }), this._materials.push(ds), xs.material = this._materials.length - 1
            } else if (rs) {
              const ds = {
                  name: qs.name
                },
                fs = ss;
              (!fs.color.equalsWithEpsilon(Fs.Color3.White(), Zd.b) || fs.alpha < 1) && (ds.pbrMetallicRoughness = {
                baseColorFactor: [...fs.color.cGs(), fs.alpha]
              }), this._materials.push(ds), xs.material = this._materials.length - 1
            } else await this._exportMaterialAsync(qs, Ys, Ns, xs);
            const Ks = rs || Es ? Gs.d.LineListDrawMode : ss.overrideRenderingFillMode ?? qs.fillMode;
            let ws = qs._getEffectiveOrientation(ss);
            ds.wasAddedByNoopNode && !ss.x_().useRightHandedSystem && (ws = ws === Gs.d.ClockWiseSideOrientation ? Gs.d.CounterClockWiseSideOrientation : Gs.d.ClockWiseSideOrientation), this._exportIndices(Bs, Bs ? (0, Td.e)(Bs, Ns.indexCount, Ns.indexStart, Ns.verticesStart) : Ns.verticesCount > 65535, Bs ? Ns.indexStart : Ns.verticesStart, Bs ? Ns.indexCount : Ns.verticesCount, -Ns.verticesStart, Ks, ws, ds, xs);
            for (const ss of Object.values(Ys)) this._exportVertexBuffer(ss, qs, Ns.verticesStart, Ns.verticesCount, ds, xs);
            if (Xs) {
              xs.targets = [];
              for (const ss of Xs) xs.targets.push(ss.attributes)
            }
            fs.primitives.push(xs), this._extensionsPostExportMeshPrimitive(xs)
          }
        if (Xs) {
          fs.weights = [], fs.extras || (fs.extras = {}), fs.extras.targetNames = [];
          for (const ss of Xs) fs.weights.push(ss.influence), fs.extras.targetNames.push(ss.name)
        }
        return xs
      }
    }
    Ax._ExtensionNames = new Array, Ax._ExtensionFactories = {}, Ax._ExtensionOrders = {};
    class zx {
      static async GLTFAsync(ss, ds, xs) {
        xs && xs.exportWithoutWaitingForScene || await ss.whenReadyAsync();
        const fs = new Ax(ss, xs),
          Bs = await fs.generateGLTFAsync(ds.replace(/\.[^/.]+$/, ""));
        return fs.dispose(), Bs
      }
      static async GLBAsync(ss, ds, xs) {
        xs && xs.exportWithoutWaitingForScene || await ss.whenReadyAsync();
        const fs = new Ax(ss, xs),
          Bs = await fs.generateGLBAsync(ds.replace(/\.[^/.]+$/, ""));
        return fs.dispose(), Bs
      }
    }
    const ax = "EXT_mesh_gpu_instancing";

    function lx(ss, ds) {
      const xs = new Float32Array(3 * ds);
      for (let fs = 0; fs < ds; fs++) xs[3 * fs + 0] = ss[4 * fs + 0], xs[3 * fs + 1] = ss[4 * fs + 1], xs[3 * fs + 2] = ss[4 * fs + 2];
      return xs
    }
    class ox {
      constructor(ss) {
        this.name = ax, this.enabled = !0, this.required = !1, this._instanceColorWarned = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportNodeAsync(ss, ds, xs, fs, Bs, Gs) {
        return await new Promise((ss => {
          if (ds && xs instanceof Sx.b && xs.hasThinInstances && this._exporter) {
            this._wasUsed = !0;
            const ss = as.o.Zero(),
              fs = as.f.Identity(),
              Ys = as.o.One(),
              Xs = xs.thinInstanceGetWorldMatrices(),
              rs = as.k.kK[2],
              Es = as.k.Quaternion[1],
              qs = as.k.kK[3];
            let Ns = !1,
              Ks = !1,
              ws = !1;
            const Ls = new Float32Array(3 * xs.Axs),
              Vs = new Float32Array(4 * xs.Axs),
              Fs = new Float32Array(3 * xs.Axs);
            let is = 0;
            for (const ds of Xs) ds.decompose(qs, Es, rs), Bs && (nd(rs), Md(Es)), Ls.set(rs.cGs(), 3 * is), Vs.set(Es.normalize().cGs(), 4 * is), Fs.set(qs.cGs(), 3 * is), Ns = Ns || !rs.equalsWithEpsilon(ss), Ks = Ks || !Es.equalsWithEpsilon(fs), ws = ws || !qs.equalsWithEpsilon(Ys), is++;
            const Os = {
              attributes: {}
            };
            Ns && (Os.attributes.TRANSLATION = this._buildAccessor(Ls, "VEC3", xs.Axs, Gs)), Ks && (Os.attributes.ROTATION = this._buildAccessor(Vs, "VEC4", xs.Axs, Gs)), ws && (Os.attributes.SCALE = this._buildAccessor(Fs, "VEC3", xs.Axs, Gs));
            let ps = xs._userThinInstanceBuffersStorage?.data?.instanceColor;
            if (ps) {
              const ss = xs.Axs,
                ds = "VEC3";
              xs.hasVertexAlpha && ps.length === 4 * ss ? (this._instanceColorWarned || (cs.d.Warn("EXT_mesh_gpu_instancing: Exporting instance colors as RGB, alpha channel of instance color is not exported"), this._instanceColorWarned = !0), ps = lx(ps, ss)) : ps.length === 4 * ss && (ps = lx(ps, ss)), ps.length === 3 * ss && (Os.attributes._COLOR_0 = this._buildAccessor(ps, ds, ss, Gs))
            }
            ds.extensions = ds.extensions || {}, ds.extensions[ax] = Os
          }
          ss(ds)
        }))
      }
      _buildAccessor(ss, ds, xs, fs) {
        const Bs = fs.createBufferView(ss),
          Gs = fs.createAccessor(Bs, ds, 5126, xs);
        return this._exporter._accessors.push(Gs), this._exporter._accessors.length - 1
      }
    }
    let mx = !1;

    function Ix() {
      mx || (mx = !0, Ax.RegisterExtension(ax, (ss => new ox(ss))))
    }
    xs(44231);
    Ix();
    var Qx = xs(56744);

    function kx(ss, ds, xs, fs) {
      const Bs = ss;
      let Gs = null,
        Ys = null,
        Xs = null,
        rs = null;
      const Es = {},
        qs = ds.find((ss => "POSITION" === ss.dracoName));
      if (!qs) throw new Error("Draco: Missing position attribute for encoding.");
      if (!xs) {
        const ss = qs.data.length / qs.size;
        xs = new(ss > 65535 ? Uint32Array : Uint16Array)(ss);
        for (let ds = 0; ds < ss; ds++) xs[ds] = ds
      }
      try {
        Gs = new Bs.Encoder, Ys = new Bs.MeshBuilder, Xs = new Bs.Mesh, Ys.AddFacesToMesh(Xs, xs.length / 3, xs);
        const ss = new Map([
          [Float32Array, (ss, ds, xs, fs, Bs, Gs) => ss.AddFloatAttribute(ds, xs, fs, Bs, Gs)],
          [Uint32Array, (ss, ds, xs, fs, Bs, Gs) => ss.AddUInt32Attribute(ds, xs, fs, Bs, Gs)],
          [Uint16Array, (ss, ds, xs, fs, Bs, Gs) => ss.AddUInt16Attribute(ds, xs, fs, Bs, Gs)],
          [Uint8Array, (ss, ds, xs, fs, Bs, Gs) => ss.AddUInt8Attribute(ds, xs, fs, Bs, Gs)],
          [Int32Array, (ss, ds, xs, fs, Bs, Gs) => ss.AddInt32Attribute(ds, xs, fs, Bs, Gs)],
          [Int16Array, (ss, ds, xs, fs, Bs, Gs) => ss.AddInt16Attribute(ds, xs, fs, Bs, Gs)],
          [Int8Array, (ss, ds, xs, fs, Bs, Gs) => ss.AddInt8Attribute(ds, xs, fs, Bs, Gs)]
        ]);
        for (const xs of ds) {
          xs.data instanceof Uint8ClampedArray && (xs.data = new Uint8Array(xs.data));
          const ds = ss.get(xs.data.constructor),
            rs = xs.data.length / xs.size;
          Es[xs.kind] = ds(Ys, Xs, Bs[xs.dracoName], rs, xs.size, xs.data), fs.quantizationBits && fs.quantizationBits[xs.dracoName] && Gs.SetAttributeQuantization(Bs[xs.dracoName], fs.quantizationBits[xs.dracoName])
        }
        fs.method && Gs.SetEncodingMethod(Bs[fs.method]), void 0 !== fs.encodeSpeed && void 0 !== fs.decodeSpeed && Gs.SetSpeedOptions(fs.encodeSpeed, fs.decodeSpeed), rs = new Bs.DracoInt8Array;
        const qs = Gs.EncodeMeshToDracoBuffer(Xs, rs);
        if (qs <= 0) throw new Error("Draco: Failed to encode.");
        const Ns = new Int8Array(qs);
        for (let ds = 0; ds < qs; ds++) Ns[ds] = rs.GetValue(ds);
        return {
          data: Ns,
          attributeIds: Es
        }
      } finally {
        Xs && Bs.destroy(Xs), Ys && Bs.destroy(Ys), Gs && Bs.destroy(Gs), rs && Bs.destroy(rs)
      }
    }

    function Px() {
      let ss;
      onmessage = ds => {
        const xs = ds.data;
        switch (xs.id) {
          case "init": {
            xs.url && importScripts(xs.url);
            const ds = xs.wasmBinary ? {
              wasmBinary: xs.wasmBinary
            } : {};
            ss = DracoEncoderModule(ds), postMessage({
              id: "initDone"
            });
            break
          }
          case "encodeMesh":
            if (!ss) throw new Error("Draco: Encoder module is not available.");
            ss.then((ss => {
              const ds = kx(ss, xs.attributes, xs.indices, xs.options);
              postMessage({
                id: "encodeMeshSuccess",
                encodedMeshData: ds
              }, ds ? [ds.data.buffer] : void 0)
            })).catch((ss => {
              postMessage({
                id: "encodeMeshError",
                errorMessage: ss.message
              })
            }))
        }
      }
    }
    class nx {
      constructor(ss) {
        if (ss.workerPool) return void(this._workerPoolPromise = Promise.resolve(ss.workerPool));
        const ds = ss.wasmBinary,
          xs = ss.numWorkers ?? ("object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1),
          fs = xs && "function" === typeof Worker && "function" === typeof URL,
          Bs = fs || !ss.jsModule,
          Gs = ss.wasmUrl && ss.wasmBinaryUrl && "object" === typeof WebAssembly ? {
            url: Bs ? Sj.f.GetBabylonScriptURL(ss.wasmUrl, !0) : "",
            wasmBinaryPromise: ds ? Promise.resolve(ds) : Sj.f.LoadFileAsync(Sj.f.GetBabylonScriptURL(ss.wasmBinaryUrl, !0))
          } : {
            url: Bs ? Sj.f.GetBabylonScriptURL(ss.fallbackUrl) : "",
            wasmBinaryPromise: Promise.resolve(void 0)
          };
        fs ? this._workerPoolPromise = Gs.wasmBinaryPromise.then((ss => {
          const ds = this._getWorkerContent(),
            fs = URL.createObjectURL(new Blob([ds], {
              type: "application/javascript"
            }));
          return new Qx.b(xs, (() => async function(ss, ds, xs) {
            return await new Promise(((fs, Bs) => {
              const Gs = ds => {
                  ss.removeEventListener("error", Gs), ss.removeEventListener("message", Ys), Bs(ds)
                },
                Ys = ds => {
                  "initDone" === ds.data.id && (ss.removeEventListener("error", Gs), ss.removeEventListener("message", Ys), fs(ss))
                };
              if (ss.addEventListener("error", Gs), ss.addEventListener("message", Ys), ds) {
                const fs = ds.slice(0);
                ss.postMessage({
                  id: "init",
                  url: xs,
                  wasmBinary: fs
                }, [fs])
              } else ss.postMessage({
                id: "init",
                url: xs
              })
            }))
          }(new Worker(fs), ss, Gs.url)))
        })) : this._modulePromise = Gs.wasmBinaryPromise.then((async ds => {
          if (!this._isModuleAvailable() && !ss.jsModule) {
            if (!Gs.url) throw new Error("Draco codec module is not available");
            await Sj.f.LoadBabylonScriptAsync(Gs.url)
          }
          return await this._createModuleAsync(ds, ss.jsModule)
        }))
      }
      async whenReadyAsync() {
        this._workerPoolPromise ? await this._workerPoolPromise : this._modulePromise && await this._modulePromise
      }
      dispose() {
        this._workerPoolPromise && this._workerPoolPromise.then((ss => {
          ss.dispose()
        })), delete this._workerPoolPromise, delete this._modulePromise
      }
    }

    function Mx() {
      const ss = ss => !!ss && "object" === typeof ss;
      for (var ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
      return xs.reduce(((ds, xs) => {
        const fs = Object.keys(xs);
        for (const Bs of fs) {
          const fs = ds[Bs],
            Gs = xs[Bs];
          Array.isArray(fs) && Array.isArray(Gs) ? ds[Bs] = fs.concat(Gs) : ss(fs) && ss(Gs) ? ds[Bs] = Mx(fs, Gs) : ds[Bs] = Gs
        }
        return ds
      }), {})
    }

    function tx(ss) {
      return ss === ls.l.PositionKind ? "POSITION" : ss === ls.l.NormalKind ? "NORMAL" : ss === ls.l.ColorKind ? "COLOR" : ss.startsWith(ls.l.UVKind) ? "TEX_COORD" : "GENERIC"
    }
    const hx = {
      decodeSpeed: 5,
      encodeSpeed: 5,
      method: "MESH_EDGEBREAKER_ENCODING",
      quantizationBits: {
        POSITION: 14,
        NORMAL: 10,
        COLOR: 8,
        TEX_COORD: 12,
        GENERIC: 12
      }
    };
    class Dx extends nx {
      static get DefaultAvailable() {
        return !!((ss = Dx.DefaultConfiguration).wasmUrl && (ss.wasmBinary || ss.wasmBinaryUrl) && "object" === typeof WebAssembly || ss.fallbackUrl);
        var ss
      }
      static get Default() {
        return Dx._Default ?? (Dx._Default = new Dx), Dx._Default
      }
      static ResetDefault(ss) {
        Dx._Default && (ss || Dx._Default.dispose(), Dx._Default = null)
      }
      _isModuleAvailable() {
        return "undefined" !== typeof DracoEncoderModule
      }
      async _createModuleAsync(ss, ds) {
        return {
          module: await (ds || DracoEncoderModule)({
            wasmBinary: ss
          })
        }
      }
      _getWorkerContent() {
        return `${kx}(${Px})()`
      }
      constructor() {
        super(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dx.DefaultConfiguration)
      }
      async _encodeAsync(ss, ds, xs) {
        const fs = xs ? Mx(hx, xs) : hx;
        if (this._workerPoolPromise) {
          const xs = await this._workerPoolPromise;
          return await new Promise(((Bs, Gs) => {
            xs.push(((xs, Ys) => {
              const Xs = ss => {
                  xs.removeEventListener("error", Xs), xs.removeEventListener("message", rs), Gs(ss), Ys()
                },
                rs = ss => {
                  "encodeMeshSuccess" === ss.data.id ? (xs.removeEventListener("error", Xs), xs.removeEventListener("message", rs), Bs(ss.data.encodedMeshData), Ys()) : "encodeMeshError" === ss.data.id && (xs.removeEventListener("error", Xs), xs.removeEventListener("message", rs), Gs(new Error(ss.data.errorMessage)), Ys())
                };
              xs.addEventListener("error", Xs), xs.addEventListener("message", rs);
              const Es = [];
              for (const ds of ss) Es.push(ds.data.buffer);
              ds && Es.push(ds.buffer), xs.postMessage({
                id: "encodeMesh",
                attributes: ss,
                indices: ds,
                options: fs
              }, Es)
            }))
          }))
        }
        if (this._modulePromise) {
          return kx((await this._modulePromise).module, ss, ds, fs)
        }
        throw new Error("Draco: Encoder module is not available")
      }
      async encodeMeshAsync(ss, ds) {
        if (0 == ss.getTotalVertices()) throw new Error("Draco: Cannot encode geometry with no vertices.");
        ss instanceof Sx.b && ss.morphTargetManager && "MESH_EDGEBREAKER_ENCODING" === ds?.method && (cs.d.Warn("Draco: Cannot use EDGEBREAKER encoding method with morph targets. Falling back to SEQUENTIAL method."), ds.method = "MESH_SEQUENTIAL_ENCODING");
        const xs = function(ss) {
            let ds = ss.HGs(void 0, !0);
            return !ds || ds instanceof Uint32Array || ds instanceof Uint16Array || (ds = ((0, Td.e)(ds, ds.length) ? Uint32Array : Uint16Array).from(ds)), ds
          }(ss),
          fs = function(ss, ds) {
            const xs = [];
            for (const fs of ss.getVerticesDataKinds()) {
              if (ds?.includes(fs)) {
                if (fs === ls.l.PositionKind) throw new Error("Draco: Cannot exclude position attribute from encoding.");
                continue
              }
              const Bs = ss.getVertexBuffer(fs),
                Gs = Bs.getSize(),
                Ys = (0, Td.u)(Bs.getData(), Gs, Bs.type, Bs.byteOffset, Bs.byteStride, ss.getTotalVertices(), !0);
              xs.push({
                kind: fs,
                dracoName: tx(fs),
                size: Gs,
                data: Ys
              })
            }
            return xs
          }(ss, ds?.excludedAttributes);
        return await this._encodeAsync(fs, xs, ds)
      }
    }
    Dx.DefaultConfiguration = {
      wasmUrl: `${Sj.f._DefaultCdnUrl}/draco_encoder_wasm_wrapper.js`,
      wasmBinaryUrl: `${Sj.f._DefaultCdnUrl}/draco_encoder.wasm`,
      fallbackUrl: `${Sj.f._DefaultCdnUrl}/draco_encoder.js`
    }, Dx._Default = null;
    const sf = "KHR_draco_mesh_compression";
    class jf {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(ss) {
        this.name = sf, this.required = !0, this._bufferViewsUsed = new Set, this._accessorsUsed = new Set, this._encodePromises = [], this._wasUsed = !1, this.enabled = "Draco" === ss.options.meshCompressionMethod && Dx.DefaultAvailable
      }
      dispose() {}
      postExportMeshPrimitive(ss, ds, xs) {
        if (!this.enabled) return;
        if (4 !== ss.mode && 5 !== ss.mode) return void cs.d.Warn("Cannot compress primitive with mode " + ss.mode + ".");
        const fs = [],
          Bs = [];
        let Gs = null;
        if (void 0 !== ss.indices) {
          const Ys = xs[ss.indices],
            Xs = ds.getBufferView(Ys);
          Gs = ds.getData(Xs).slice(), fs.push(Xs), Bs.push(Ys)
        }
        const Ys = [];
        for (const [qs, Ns] of Object.entries(ss.attributes)) {
          const ss = xs[Ns],
            Gs = ds.getBufferView(ss),
            rs = Qd(ss.type),
            Es = (0, Td.u)(ds.getData(Gs), rs, ss.componentType, ss.byteOffset || 0, Gs.byteStride || (0, Td.s)(ss.componentType) * rs, ss.count, !0);
          Ys.push({
            kind: qs,
            dracoName: (Xs = qs, "POSITION" === Xs ? "POSITION" : "NORMAL" === Xs ? "NORMAL" : Xs.startsWith("COLOR") ? "COLOR" : Xs.startsWith("TEXCOORD") ? "TEX_COORD" : "GENERIC"),
            size: Qd(ss.type),
            data: Es
          }), fs.push(Gs), Bs.push(ss)
        }
        var Xs;
        const rs = {
            method: ss.targets ? "MESH_SEQUENTIAL_ENCODING" : "MESH_EDGEBREAKER_ENCODING"
          },
          Es = Dx.Default._encodeAsync(Ys, Gs, rs).then((xs => {
            const Gs = {
                bufferView: -1,
                attributes: xs.attributeIds
              },
              Ys = ds.createBufferView(xs.data);
            ds.setBufferView(Gs, Ys);
            for (const ss of fs) this._bufferViewsUsed.add(ss);
            for (const ss of Bs) this._accessorsUsed.add(ss);
            ss.extensions || (ss.extensions = {}), ss.extensions[sf] = Gs
          })).catch((ss => {
            cs.d.Error("KHR_draco_mesh_compression: Failed to export Draco-encoded primitive. Resulting glTF may be invalid. " + ss.message)
          }));
        this._encodePromises.push(Es), this._wasUsed = !0
      }
      async preGenerateBinaryAsync(ss) {
        this.enabled && (await Promise.all(this._encodePromises), this._bufferViewsUsed.forEach((ds => {
          ss.getPropertiesWithBufferView(ds).every((ss => this._accessorsUsed.has(ss))) && ss.removeBufferView(ds)
        })), this._bufferViewsUsed.clear(), this._accessorsUsed.clear())
      }
    }
    let df = !1;

    function xf() {
      df || (df = !0, Ax.RegisterExtension(sf, (ss => new jf(ss))))
    }
    xf();
    var ff = xs(56472);
    const Jf = "KHR_lights_punctual",
      Bf = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        range: Number.MAX_VALUE
      },
      Gf = {
        innerConeAngle: 0,
        outerConeAngle: Math.PI / 4
      },
      Yf = as.o.Backward();
    class Xf {
      constructor(ss) {
        this.name = Jf, this.enabled = !0, this.required = !1, this._exporter = ss
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[Jf] = this._lights
      }
      async postExportNodeAsync(ss, ds, xs, fs, Bs) {
        return await new Promise((Gs => {
          if (!(xs instanceof Kx.e)) return void Gs(ds);
          const Ys = xs.getTypeID() == Kx.e.LIGHTTYPEID_POINTLIGHT ? "point" : xs.getTypeID() == Kx.e.LIGHTTYPEID_DIRECTIONALLIGHT ? "directional" : xs.getTypeID() == Kx.e.LIGHTTYPEID_SPOTLIGHT ? "spot" : null;
          if (!Ys || !(xs instanceof ff.b)) return cs.d.Warn(`${ss}: Light ${xs.name} is not supported in ${Jf}`), void Gs(ds);
          if (xs.falloffType !== Kx.e.FALLOFF_GLTF && cs.d.Warn(`${ss}: Light falloff for ${xs.name} does not match the ${Jf} specification!`), !xs.position.uEs(0, 0, 0)) {
            const ss = as.k.kK[0].Xk(xs.position);
            Bs && nd(ss), ds.translation = ss.cGs()
          }
          if ("point" !== Ys) {
            const ss = xs.direction.normalizeToRef(as.k.kK[0]);
            Bs && nd(ss);
            const fs = as.f.FromUnitVectorsToRef(Yf, ss, as.k.Quaternion[0]);
            as.f.IsIdentity(fs) || (ds.rotation = fs.cGs())
          }
          const Xs = {
            type: Ys,
            name: xs.name,
            color: xs.diffuse.cGs(),
            intensity: xs.intensity,
            range: xs.range
          };
          if (jx(Xs, Bf), "spot" === Ys) {
            const ss = xs;
            Xs.spot = {
              innerConeAngle: ss.innerAngle / 2,
              outerConeAngle: ss.angle / 2
            }, jx(Xs.spot, Gf)
          }
          this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(Xs);
          const rs = {
              light: this._lights.lights.length - 1
            },
            Es = xs.parent;
          if (Es && Dd(xs, Es)) {
            const ss = fs.get(Es);
            if (ss) {
              const xs = this._exporter._nodes[ss];
              return hd(ds, xs), xs.extensions || (xs.extensions = {}), xs.extensions[Jf] = rs, void Gs(null)
            }
          }
          ds.extensions || (ds.extensions = {}), ds.extensions[Jf] = rs, Gs(ds)
        }))
      }
    }
    let rf = !1;

    function Ef() {
      rf || (rf = !0, Ax.RegisterExtension(Jf, (ss => new Xf(ss))))
    }
    Ef();
    const qf = "KHR_interactivity";
    class Nf {
      constructor(ss) {
        this._exporter = ss, this.name = qf, this.enabled = !!ss.options.khrInteractivity, this.required = ss.options.khrInteractivity?.required ?? !1
      }
      dispose() {
        this._exporter = null
      }
      get wasUsed() {
        return this.enabled
      }
      onExporting() {
        var ss, ds, xs;
        const fs = this._exporter.options.khrInteractivity;
        if (!fs) return;
        const Bs = fs.build({
          getNodeCount: () => this._exporter._nodes.length,
          getNodeIndex: ss => this._exporter._getNodeIndex(ss),
          getAnimationIndex: ss => this._exporter._getAnimationIndex(ss),
          getCameraIndex: ss => this._exporter._getCameraIndex(ss),
          getMaterialIndex: ss => this._exporter._getMaterialIndex(ss),
          getRootIndex: (ss, ds) => this._exporter._getRootIndex(ss, ds),
          setNodeExtension: (ss, ds, xs) => this._exporter._setNodeExtension(ss, ds, xs)
        });
        this._exporter._glTF.extensions[qf] = Bs;
        for (const Gs of fs.additionalExtensionsUsed)(ss = this._exporter._glTF).extensionsUsed || (ss.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(Gs) && this._exporter._glTF.extensionsUsed.push(Gs);
        for (const Gs of fs.additionalExtensionsRequired)(ds = this._exporter._glTF).extensionsUsed || (ds.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(Gs) && this._exporter._glTF.extensionsUsed.push(Gs), (xs = this._exporter._glTF).extensionsRequired || (xs.extensionsRequired = []), -1 === this._exporter._glTF.extensionsRequired.indexOf(Gs) && this._exporter._glTF.extensionsRequired.push(Gs)
      }
    }
    let Kf = !1;

    function wf() {
      Kf || (Kf = !0, Ax.RegisterExtension(qf, (ss => new Nf(ss)), 200))
    }
    wf();
    const Lf = "EXT_lights_area",
      Vf = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        size: 1
      },
      Ff = {
        aspect: 1
      },
      Of = as.o.Backward();
    class pf {
      constructor(ss) {
        this.name = Lf, this.enabled = !0, this.required = !1, this._exporter = ss
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[Lf] = this._lights
      }
      async postExportNodeAsync(ss, ds, xs, fs, Bs) {
        return await new Promise((Gs => {
          if (!(xs instanceof Kx.e)) return void Gs(ds);
          const Ys = xs.getTypeID() == Kx.e.LIGHTTYPEID_RECT_AREALIGHT ? "rect" : null;
          if (!Ys) return cs.d.Warn(`${ss}: Light ${xs.name} is not supported in ${Lf}`), void Gs(ds);
          const Xs = xs;
          if (Xs.falloffType !== Kx.e.FALLOFF_GLTF && cs.d.Warn(`${ss}: Light falloff for ${xs.name} does not match the ${Lf} specification!`), !Xs.position.uEs(0, 0, 0)) {
            const ss = as.k.kK[0].Xk(Xs.position);
            Bs && nd(ss), ds.translation = ss.cGs()
          }
          const rs = as.o.Forward();
          Bs && nd(rs);
          const Es = as.f.FromUnitVectorsToRef(Of, rs, as.k.Quaternion[0]);
          as.f.IsIdentity(Es) || (ds.rotation = Es.cGs());
          const qs = {
            type: Ys,
            name: Xs.name,
            color: Xs.diffuse.cGs(),
            intensity: Xs.intensity,
            size: Xs.height,
            rect: {
              aspect: Xs.width / Xs.height
            }
          };
          jx(qs, Vf), qs.rect && jx(qs.rect, Ff), this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(qs);
          const Ns = {
              light: this._lights.lights.length - 1
            },
            Ks = xs.parent;
          if (Ks && Dd(Xs, Ks)) {
            const ss = fs.get(Ks);
            if (ss) {
              const xs = this._exporter._nodes[ss];
              return hd(ds, xs), xs.extensions || (xs.extensions = {}), xs.extensions[Lf] = Ns, void Gs(null)
            }
          }
          ds.extensions || (ds.extensions = {}), ds.extensions[Lf] = Ns, Gs(ds)
        }))
      }
    }
    let uf = !1;

    function gf() {
      uf || (uf = !0, Ax.RegisterExtension(Lf, (ss => new pf(ss))))
    }
    gf();
    const ef = "KHR_materials_anisotropy";
    class Rf {
      constructor(ss) {
        this.name = ef, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._anisoTexturesMap = {}, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, ds, xs) {
        const fs = [];
        if (xs instanceof ej) {
          if (xs.anisotropy.isEnabled && !xs.anisotropy.legacy) return xs.anisotropy.texture && fs.push(xs.anisotropy.texture), fs
        } else if (xs instanceof sd && xs.specularRoughnessAnisotropy > 0) {
          const ss = function(ss) {
            const ds = ss.specularRoughnessAnisotropyTexture,
              xs = ss.geometryTangentTexture;
            return `${ds&&ds.getInternalTexture()?ds.getInternalTexture().uniqueId:"NoStrength"}_${xs&&xs.getInternalTexture()?xs.getInternalTexture().uniqueId:"NoTangent"}`
          }(xs);
          if (this._anisoTexturesMap[ss]) fs.push(this._anisoTexturesMap[ss]);
          else {
            const ds = await async function(ss) {
              const ds = ss.x_(),
                xs = ss.specularRoughnessAnisotropyTexture,
                fs = ss.geometryTangentTexture;
              return xs || fs ? await Yd("AnisotropyTexture", Ed(fs ? Xd(fs, 0) : rd(1), fs ? Xd(fs, 1) : rd(0), xs ? Xd(xs, 0) : rd(1)), ds) : null
            }(xs);
            ds && (fs.push(ds), this._anisoTexturesMap[ss] = ds)
          }
          return fs
        }
        return []
      }
      postExportMaterialAsync(ss, ds, xs) {
        return new Promise((ss => {
          var fs;
          if (xs instanceof ej) {
            if (!xs.anisotropy.isEnabled || xs.anisotropy.legacy) return void ss(ds);
            this._wasUsed = !0, ds.extensions = ds.extensions || {};
            const fs = this._exporter._materialExporter.getTextureInfo(xs.anisotropy.texture),
              Bs = {
                anisotropyStrength: xs.anisotropy.intensity,
                anisotropyRotation: xs.anisotropy.angle,
                anisotropyTexture: fs ?? void 0
              };
            null !== Bs.anisotropyTexture && this._exporter._materialNeedsUVsSet.add(xs), ds.extensions[ef] = Bs
          } else if (xs instanceof sd && xs.specularRoughnessAnisotropy > 0) {
            this._wasUsed = !0, ds.extensions = ds.extensions || {};
            let Bs = xs.specularRoughnessTexture;
            xs._useRoughnessFromMetallicTextureGreen && (Bs = xs.baseMetalnessTexture);
            const Gs = this._anisoTexturesMap[xs.id];
            if (!Bs && !Gs) {
              let fs = xs.specularRoughness,
                Bs = xs.specularRoughnessAnisotropy;
              if (!xs._useGltfStyleAnisotropy) {
                const ss = function(ss, ds) {
                  const xs = ss * ss,
                    fs = xs * Math.sqrt(2 / (1 + (1 - ds) * (1 - ds))),
                    Bs = (1 - ds) * fs;
                  return {
                    newBaseRoughness: Math.sqrt(Bs),
                    newAnisotropyStrength: Math.min(Math.sqrt((fs - xs) / Math.max(1 - xs, 1e-4)), 1)
                  }
                }(xs.specularRoughness, xs.specularRoughnessAnisotropy);
                fs = ss.newBaseRoughness, Bs = ss.newAnisotropyStrength
              }
              ds.pbrMetallicRoughness && (ds.pbrMetallicRoughness.roughnessFactor = fs);
              const Gs = {
                anisotropyStrength: Bs,
                anisotropyRotation: xs.geometryTangentAngle + .5 * Math.PI,
                anisotropyTexture: void 0
              };
              return ds.extensions[ef] = Gs, ss(ds)
            }
            const Ys = Gs ? this._exporter._materialExporter.getTextureInfo(Gs) : null,
              Xs = {
                anisotropyStrength: xs.specularRoughnessAnisotropy,
                anisotropyRotation: xs.geometryTangentAngle,
                anisotropyTexture: Ys || void 0,
                extensions: {}
              };
            xs._useGltfStyleAnisotropy || (ds.extensions.KHR_materials_openpbr = {}, (fs = this._exporter._glTF).extensionsUsed || (fs.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr")), this._exporter._materialNeedsUVsSet.add(xs), ds.extensions[ef] = Xs
          }
          ss(ds)
        }))
      }
    }
    let Sf = !1;

    function bf() {
      Sf || (Sf = !0, Ax.RegisterExtension(ef, (ss => new Rf(ss))))
    }
    bf();
    const Wf = "KHR_materials_clearcoat";

    function Hf(ss, ds) {
      const xs = new vs.i(ds.name, ds.x_());
      return xs._texture = ss, xs.coordinatesIndex = ds.coordinatesIndex, ds instanceof vs.i && (xs.uOffset = ds.uOffset, xs.vOffset = ds.vOffset, xs.uScale = ds.uScale, xs.vScale = ds.vScale, xs.wAng = ds.wAng), xs.wrapU = ds.wrapU, xs.wrapV = ds.wrapV, xs
    }
    class vf {
      constructor(ss) {
        this.name = Wf, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = ss
      }
      dispose() {
        for (const ss of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[ss].dispose()
        }
        this._mergedTexturesMap = {};
        for (const ss of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[ss].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, ds, xs) {
        const fs = [];
        if (xs instanceof ej) {
          if (xs.clearCoat.isEnabled) return xs.clearCoat.texture && fs.push(xs.clearCoat.texture), !xs.clearCoat.useRoughnessFromMainTexture && xs.clearCoat.textureRoughness && fs.push(xs.clearCoat.textureRoughness), xs.clearCoat.bumpTexture && fs.push(xs.clearCoat.bumpTexture), fs
        } else if (xs instanceof sd && xs.coatWeight > 0) {
          let ss = !1;
          if (xs.coatWeightTexture ? xs.coatRoughnessTexture ? xs._useCoatRoughnessFromGreenChannel && xs.coatWeightTexture.getInternalTexture() === xs.coatRoughnessTexture.getInternalTexture() ? (fs.push(xs.coatWeightTexture), fs.push(xs.coatRoughnessTexture)) : ss = !0 : fs.push(xs.coatWeightTexture) : xs.coatRoughnessTexture && (xs._useCoatRoughnessFromGreenChannel ? fs.push(xs.coatRoughnessTexture) : ss = !0), ss) {
            const ss = function(ss) {
              const ds = ss.coatWeightTexture,
                xs = ds && ds.getInternalTexture() ? ds.getInternalTexture().uniqueId : "NoCoat",
                fs = ss.coatRoughnessTexture;
              return `${xs}_${fs&&fs.getInternalTexture()?fs.getInternalTexture().uniqueId:"NoRoughness"}`
            }(xs);
            if (!this._cachedInternalTexturesMap[ss]) {
              const ds = await async function(ss) {
                const ds = ss.x_(),
                  xs = ss.coatWeightTexture,
                  fs = ss.coatRoughnessTexture;
                return xs || fs ? (await Yd("CoatTexture", Ed(xs ? Xd(xs, 0) : rd(1), fs ? Xd(fs, ss._useCoatRoughnessFromGreenChannel ? 1 : 0) : rd(1)), ds)).getInternalTexture() : null
              }(xs);
              ds && (this._cachedInternalTexturesMap[ss] = ds)
            }
            this._cachedInternalTexturesMap[ss] && (xs.coatWeightTexture && (this._mergedTexturesMap[xs.coatWeightTexture.uniqueId] = Hf(this._cachedInternalTexturesMap[ss], xs.coatWeightTexture), fs.push(this._mergedTexturesMap[xs.coatWeightTexture.uniqueId])), xs.coatRoughnessTexture && (this._mergedTexturesMap[xs.coatRoughnessTexture.uniqueId] = Hf(this._cachedInternalTexturesMap[ss], xs.coatRoughnessTexture), fs.push(this._mergedTexturesMap[xs.coatRoughnessTexture.uniqueId])))
          }
          return xs.geometryCoatNormalTexture && fs.push(xs.geometryCoatNormalTexture), fs
        }
        return []
      }
      postExportMaterialAsync(ss, ds, xs) {
        return new Promise((ss => {
          if (xs instanceof ej) {
            if (!xs.clearCoat.isEnabled) return void ss(ds);
            this._wasUsed = !0, ds.extensions = ds.extensions || {};
            const fs = this._exporter._materialExporter.getTextureInfo(xs.clearCoat.texture);
            let Bs;
            Bs = xs.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(xs.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(xs.clearCoat.textureRoughness), xs.clearCoat.isTintEnabled && Sj.f.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${xs.name}`), xs.clearCoat.remapF0OnInterfaceChange && Sj.f.Warn(`Clear Color F0 remapping is not supported for glTF export. Ignoring for: ${xs.name}`);
            const Gs = this._exporter._materialExporter.getTextureInfo(xs.clearCoat.bumpTexture),
              Ys = {
                clearcoatFactor: xs.clearCoat.intensity,
                clearcoatTexture: fs ?? void 0,
                clearcoatRoughnessFactor: xs.clearCoat.roughness,
                clearcoatRoughnessTexture: Bs ?? void 0,
                clearcoatNormalTexture: Gs ?? void 0
              };
            null === Ys.clearcoatTexture && null === Ys.clearcoatRoughnessTexture && null === Ys.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(xs), ds.extensions[Wf] = Ys
          } else if (xs instanceof sd) {
            if (0 == xs.coatWeight) return void ss(ds);
            let fs, Bs, Gs, Ys;
            this._wasUsed = !0, ds.extensions = ds.extensions || {}, xs.coatWeightTexture && (fs = this._mergedTexturesMap[xs.coatWeightTexture.uniqueId], Bs = this._exporter._materialExporter.getTextureInfo(fs)), xs.coatRoughnessTexture && (Gs = this._mergedTexturesMap[xs.coatRoughnessTexture.uniqueId], Ys = this._exporter._materialExporter.getTextureInfo(Gs)), xs.coatColorTexture && Sj.f.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${xs.name}`);
            const Xs = this._exporter._materialExporter.getTextureInfo(xs.geometryCoatNormalTexture),
              rs = {
                clearcoatFactor: xs.coatWeight,
                clearcoatTexture: Bs ?? void 0,
                clearcoatRoughnessFactor: xs.coatRoughness,
                clearcoatRoughnessTexture: Ys ?? void 0,
                clearcoatNormalTexture: Xs ?? void 0
              };
            null === rs.clearcoatTexture && null === rs.clearcoatRoughnessTexture && null === rs.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(xs), ds.extensions[Wf] = rs
          }
          ss(ds)
        }))
      }
    }
    let Uf = !1;

    function Tf() {
      Uf || (Uf = !0, Ax.RegisterExtension(Wf, (ss => new vf(ss))))
    }
    Tf();
    const yf = "KHR_materials_coat";

    function Zf(ss) {
      const ds = ss.coatRoughnessAnisotropyTexture,
        xs = ss.geometryCoatTangentTexture;
      return `${ds&&ds.getInternalTexture()?ds.getInternalTexture().uniqueId:"NoStrength"}_${xs&&xs.getInternalTexture()?xs.getInternalTexture().uniqueId:"NoTangent"}`
    }

    function Cf(ss, ds) {
      const xs = new vs.i(ds.name, ds.x_());
      return xs._texture = ss, xs.coordinatesIndex = ds.coordinatesIndex, ds instanceof vs.i && (xs.uOffset = ds.uOffset, xs.vOffset = ds.vOffset, xs.uScale = ds.uScale, xs.vScale = ds.vScale, xs.wAng = ds.wAng), xs.wrapU = ds.wrapU, xs.wrapV = ds.wrapV, xs
    }
    class Af {
      constructor(ss) {
        this.name = yf, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = ss
      }
      dispose() {
        for (const ss of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[ss].dispose()
        }
        this._mergedTexturesMap = {};
        for (const ss of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[ss].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, ds, xs) {
        const fs = [];
        if (xs instanceof ej) {
          if (xs.clearCoat.isEnabled) return xs.clearCoat.texture && fs.push(xs.clearCoat.texture), !xs.clearCoat.useRoughnessFromMainTexture && xs.clearCoat.textureRoughness && fs.push(xs.clearCoat.textureRoughness), xs.clearCoat.bumpTexture && fs.push(xs.clearCoat.bumpTexture), xs.clearCoat.tintTexture && fs.push(xs.clearCoat.tintTexture), fs
        } else if (xs instanceof sd && xs.coatWeight > 0) {
          let ss = !1;
          if (xs.coatWeightTexture ? xs.coatRoughnessTexture ? xs._useCoatRoughnessFromGreenChannel && xs.coatWeightTexture.getInternalTexture() === xs.coatRoughnessTexture.getInternalTexture() ? (fs.push(xs.coatWeightTexture), fs.push(xs.coatRoughnessTexture)) : ss = !0 : fs.push(xs.coatWeightTexture) : xs.coatRoughnessTexture && (xs._useCoatRoughnessFromGreenChannel ? fs.push(xs.coatRoughnessTexture) : ss = !0), ss) {
            const ss = function(ss) {
              const ds = ss.coatWeightTexture,
                xs = ds && ds.getInternalTexture() ? ds.getInternalTexture().uniqueId : "NoCoat",
                fs = ss.coatRoughnessTexture;
              return `${xs}_${fs&&fs.getInternalTexture()?fs.getInternalTexture().uniqueId:"NoRoughness"}`
            }(xs);
            if (!this._cachedInternalTexturesMap[ss]) {
              const ds = await async function(ss) {
                const ds = ss.x_(),
                  xs = ss.coatWeightTexture,
                  fs = ss.coatRoughnessTexture;
                return xs || fs ? (await Yd("CoatTexture", Ed(xs ? Xd(xs, 0) : rd(1), fs ? Xd(fs, ss._useCoatRoughnessFromGreenChannel ? 1 : 0) : rd(1)), ds)).getInternalTexture() : null
              }(xs);
              ds && (this._cachedInternalTexturesMap[ss] = ds)
            }
            this._cachedInternalTexturesMap[ss] && (xs.coatWeightTexture && (this._mergedTexturesMap[xs.coatWeightTexture.uniqueId] = Cf(this._cachedInternalTexturesMap[ss], xs.coatWeightTexture), fs.push(this._mergedTexturesMap[xs.coatWeightTexture.uniqueId])), xs.coatRoughnessTexture && (this._mergedTexturesMap[xs.coatRoughnessTexture.uniqueId] = Cf(this._cachedInternalTexturesMap[ss], xs.coatRoughnessTexture), fs.push(this._mergedTexturesMap[xs.coatRoughnessTexture.uniqueId])))
          }
          if (xs.geometryCoatNormalTexture && fs.push(xs.geometryCoatNormalTexture), xs.coatColorTexture && fs.push(xs.coatColorTexture), xs.coatRoughnessAnisotropy > 0) {
            const ss = Zf(xs);
            if (this._mergedTexturesMap[ss]) fs.push(this._mergedTexturesMap[ss]);
            else {
              const ds = await async function(ss) {
                const ds = ss.x_(),
                  xs = ss.coatRoughnessAnisotropyTexture,
                  fs = ss.geometryCoatTangentTexture;
                return xs || fs ? await Yd("AnisotropyTexture", Ed(fs ? Xd(fs, 0) : rd(1), fs ? Xd(fs, 1) : rd(0), xs ? Xd(xs, 0) : rd(1)), ds) : null
              }(xs);
              ds && (fs.push(ds), this._mergedTexturesMap[ss] = ds)
            }
            return fs
          }
          return fs
        }
        return []
      }
      postExportMaterialAsync(ss, ds, xs) {
        return new Promise((ss => {
          var fs;
          if (xs instanceof ej) {
            if (!xs.clearCoat.isEnabled) return void ss(ds);
            this._wasUsed = !0, ds.extensions = ds.extensions || {};
            const fs = this._exporter._materialExporter.getTextureInfo(xs.clearCoat.texture);
            let Bs, Gs;
            Bs = xs.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(xs.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(xs.clearCoat.textureRoughness), xs.clearCoat.isTintEnabled && (Gs = this._exporter._materialExporter.getTextureInfo(xs.clearCoat.tintTexture));
            const Ys = this._exporter._materialExporter.getTextureInfo(xs.clearCoat.bumpTexture),
              Xs = xs.clearCoat.indexOfRefraction,
              rs = {
                coatFactor: xs.clearCoat.intensity,
                coatTexture: fs ?? void 0,
                coatRoughnessFactor: xs.clearCoat.roughness,
                coatRoughnessTexture: Bs ?? void 0,
                coatNormalTexture: Ys ?? void 0,
                coatColorFactor: xs.clearCoat.tintColor.cGs(),
                coatColorTexture: Gs ?? void 0,
                coatIor: 1.5 !== Xs ? Xs : void 0
              };
            null === rs.coatTexture && null === rs.coatRoughnessTexture && null === rs.coatRoughnessTexture && null === rs.coatColorTexture || this._exporter._materialNeedsUVsSet.add(xs), ds.extensions[yf] = rs
          } else if (xs instanceof sd) {
            if (0 == xs.coatWeight) return void ss(ds);
            let Bs, Gs, Ys, Xs;
            this._wasUsed = !0, ds.extensions = ds.extensions || {}, xs.coatWeightTexture && (Bs = this._mergedTexturesMap[xs.coatWeightTexture.uniqueId] ? this._mergedTexturesMap[xs.coatWeightTexture.uniqueId] : xs.coatWeightTexture, Gs = this._exporter._materialExporter.getTextureInfo(Bs)), xs.coatRoughnessTexture && (Ys = this._mergedTexturesMap[xs.coatRoughnessTexture.uniqueId] ? this._mergedTexturesMap[xs.coatRoughnessTexture.uniqueId] : xs.coatRoughnessTexture, Xs = this._exporter._materialExporter.getTextureInfo(Ys));
            const rs = this._exporter._materialExporter.getTextureInfo(xs.geometryCoatNormalTexture),
              Es = this._exporter._materialExporter.getTextureInfo(xs.coatColorTexture),
              qs = xs.coatIor,
              Ns = xs.coatDarkening,
              Ks = xs.coatRoughnessTexture,
              ws = Zf(xs),
              Ls = this._mergedTexturesMap[ws];
            let Vs, Fs = 0,
              is = 0;
            if (xs.coatRoughnessAnisotropy > 0) {
              if (Ks || Ls) {
                const ss = Ls ? this._exporter._materialExporter.getTextureInfo(Ls) : null;
                Fs = xs.coatRoughnessAnisotropy, is = xs.geometryCoatTangentAngle, Vs = ss || void 0
              } else {
                let ss = xs.coatRoughness,
                  fs = xs.coatRoughnessAnisotropy;
                if (!xs._useGltfStyleAnisotropy) {
                  const ds = function(ss, ds) {
                    const xs = ss * ss,
                      fs = xs * Math.sqrt(2 / (1 + (1 - ds) * (1 - ds))),
                      Bs = (1 - ds) * fs;
                    return {
                      newBaseRoughness: Math.sqrt(Bs),
                      newAnisotropyStrength: Math.min(Math.sqrt((fs - xs) / Math.max(1 - xs, 1e-4)), 1)
                    }
                  }(xs.coatRoughness, xs.coatRoughnessAnisotropy);
                  ss = ds.newBaseRoughness, fs = ds.newAnisotropyStrength
                }
                ds.pbrMetallicRoughness && (ds.pbrMetallicRoughness.roughnessFactor = ss), Fs = fs, is = xs.geometryCoatTangentAngle + .5 * Math.PI, Vs = void 0
              }
              xs._useGltfStyleAnisotropy || (ds.extensions.KHR_materials_openpbr = {}, (fs = this._exporter._glTF).extensionsUsed || (fs.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr"))
            }
            const Os = {
              coatFactor: xs.coatWeight,
              coatTexture: Gs ?? void 0,
              coatRoughnessFactor: xs.coatRoughness,
              coatRoughnessTexture: Xs ?? void 0,
              coatNormalTexture: rs ?? void 0,
              coatColorFactor: xs.coatColor.cGs(),
              coatColorTexture: Es ?? void 0,
              coatIor: 1.5 !== qs ? qs : void 0,
              coatDarkeningFactor: 1 !== Ns ? Ns : void 0,
              coatAnisotropyRotation: is,
              coatAnisotropyStrength: Fs,
              coatAnisotropyTexture: Vs
            };
            null === Os.coatTexture && null === Os.coatRoughnessTexture && null === Os.coatRoughnessTexture && null === Os.coatAnisotropyTexture && null === Os.coatColorTexture || this._exporter._materialNeedsUVsSet.add(xs), ds.extensions[yf] = Os
          }
          ss(ds)
        }))
      }
    }
    let zf = !1;

    function af() {
      zf || (zf = !0, Ax.RegisterExtension(yf, (ss => new Af(ss))))
    }
    af();
    let lf = (() => {
      var ss, ds, xs, fs, Bs, Ys, Xs, rs, Es, qs, Ns, Ks, ws, Ls, Vs, Fs, is, Os, ps, us, gs, es, Rs, Ss, cs, Hs, vs, Us, Ts, ys, Cs, As, zs, as, ls, os, ms, Is, Qs, ks, ns, Ms, ts, hs, Ds, sj, jj, dj, xj, fj, Jj, Bj, Gj, Yj, Xj, rj, Ej, qj, Nj, Kj, wj, Lj, Vj, Fj, ij, Oj, pj;
      let uj, gj, Sj, bj, Wj, cj, Hj, vj, Uj, Tj, yj, Zj, Cj, Aj, zj, aj, lj, oj, mj, Ij, Qj, kj, Pj, nj, Mj, tj, hj, Dj, sd, jd, dd, xd, fd, Jd, Bd, Gd, Yd, Xd, rd, Ed, qd, Nd, Kd, wd, Ld, Vd, Fd, Od, pd, ud, gd, ed, Rd, Sd, bd, Wd, cd, Hd, vd, Ud, Td, yd, Zd, Cd, Ad, zd, ld, od, md = ej,
        Id = [],
        Qd = [],
        kd = [],
        Pd = [],
        nd = [],
        Md = [],
        td = [],
        hd = [],
        Dd = [],
        sx = [],
        jx = [],
        dx = [],
        xx = [],
        fx = [],
        Jx = [],
        Bx = [],
        Gx = [],
        Yx = [],
        Xx = [],
        rx = [],
        Ex = [],
        qx = [],
        Nx = [],
        Kx = [],
        wx = [],
        Lx = [],
        Vx = [],
        Fx = [],
        ix = [],
        Ox = [],
        px = [],
        ux = [],
        gx = [],
        ex = [],
        Rx = [],
        Sx = [],
        bx = [],
        Wx = [],
        cx = [],
        Hx = [],
        vx = [],
        Ux = [],
        Tx = [],
        yx = [],
        Zx = [],
        Cx = [],
        Ax = [],
        zx = [],
        ax = [],
        lx = [],
        ox = [],
        mx = [],
        Ix = [],
        Qx = [],
        kx = [],
        Px = [],
        nx = [],
        Mx = [],
        tx = [],
        hx = [],
        Dx = [],
        sf = [],
        jf = [],
        df = [],
        xf = [],
        ff = [],
        Jf = [],
        Bf = [],
        Gf = [],
        Yf = [],
        Xf = [],
        rf = [],
        Ef = [],
        qf = [],
        Nf = [],
        Kf = [],
        wf = [],
        Lf = [],
        Vf = [],
        Ff = [],
        Of = [],
        pf = [],
        uf = [],
        gf = [],
        ef = [],
        Rf = [],
        Sf = [],
        bf = [],
        Wf = [],
        Hf = [],
        vf = [],
        Uf = [],
        Tf = [],
        yf = [],
        Zf = [],
        Cf = [],
        Af = [],
        zf = [],
        af = [],
        lf = [],
        of = [],
        mf = [],
        If = [],
        Qf = [],
        kf = [],
        Pf = [],
        nf = [],
        Mf = [],
        tf = [],
        hf = [],
        Df = [],
        sJ = [],
        jJ = [],
        dJ = [],
        xJ = [],
        fJ = [],
        JJ = [],
        BJ = [],
        GJ = [],
        YJ = [],
        XJ = [],
        rJ = [],
        EJ = [],
        qJ = [],
        NJ = [],
        KJ = [],
        wJ = [],
        LJ = [],
        VJ = [],
        FJ = [],
        iJ = [],
        OJ = [],
        pJ = [];
      return ss = class extends md {
        get directIntensity() {
          return (0, bs.b)(this, ds, "f")
        }
        set directIntensity(ss) {
          (0, bs.d)(this, ds, ss, "f")
        }
        get emissiveIntensity() {
          return (0, bs.b)(this, xs, "f")
        }
        set emissiveIntensity(ss) {
          (0, bs.d)(this, xs, ss, "f")
        }
        get environmentIntensity() {
          return (0, bs.b)(this, fs, "f")
        }
        set environmentIntensity(ss) {
          (0, bs.d)(this, fs, ss, "f")
        }
        get specularIntensity() {
          return (0, bs.b)(this, Bs, "f")
        }
        set specularIntensity(ss) {
          (0, bs.d)(this, Bs, ss, "f")
        }
        get disableBumpMap() {
          return (0, bs.b)(this, Ys, "f")
        }
        set disableBumpMap(ss) {
          (0, bs.d)(this, Ys, ss, "f")
        }
        get albedoTexture() {
          return (0, bs.b)(this, Xs, "f")
        }
        set albedoTexture(ss) {
          (0, bs.d)(this, Xs, ss, "f")
        }
        get baseWeightTexture() {
          return (0, bs.b)(this, rs, "f")
        }
        set baseWeightTexture(ss) {
          (0, bs.d)(this, rs, ss, "f")
        }
        get baseDiffuseRoughnessTexture() {
          return (0, bs.b)(this, Es, "f")
        }
        set baseDiffuseRoughnessTexture(ss) {
          (0, bs.d)(this, Es, ss, "f")
        }
        get ambientTexture() {
          return (0, bs.b)(this, qs, "f")
        }
        set ambientTexture(ss) {
          (0, bs.d)(this, qs, ss, "f")
        }
        get ambientTextureStrength() {
          return (0, bs.b)(this, Ns, "f")
        }
        set ambientTextureStrength(ss) {
          (0, bs.d)(this, Ns, ss, "f")
        }
        get ambientTextureImpactOnAnalyticalLights() {
          return (0, bs.b)(this, Ks, "f")
        }
        set ambientTextureImpactOnAnalyticalLights(ss) {
          (0, bs.d)(this, Ks, ss, "f")
        }
        get opacityTexture() {
          return (0, bs.b)(this, ws, "f")
        }
        set opacityTexture(ss) {
          (0, bs.d)(this, ws, ss, "f")
        }
        get reflectionTexture() {
          return (0, bs.b)(this, Ls, "f")
        }
        set reflectionTexture(ss) {
          (0, bs.d)(this, Ls, ss, "f")
        }
        get emissiveTexture() {
          return (0, bs.b)(this, Vs, "f")
        }
        set emissiveTexture(ss) {
          (0, bs.d)(this, Vs, ss, "f")
        }
        get reflectivityTexture() {
          return (0, bs.b)(this, Fs, "f")
        }
        set reflectivityTexture(ss) {
          (0, bs.d)(this, Fs, ss, "f")
        }
        get metallicTexture() {
          return (0, bs.b)(this, is, "f")
        }
        set metallicTexture(ss) {
          (0, bs.d)(this, is, ss, "f")
        }
        get metallic() {
          return (0, bs.b)(this, Os, "f")
        }
        set metallic(ss) {
          (0, bs.d)(this, Os, ss, "f")
        }
        get roughness() {
          return (0, bs.b)(this, ps, "f")
        }
        set roughness(ss) {
          (0, bs.d)(this, ps, ss, "f")
        }
        get metallicF0Factor() {
          return (0, bs.b)(this, us, "f")
        }
        set metallicF0Factor(ss) {
          (0, bs.d)(this, us, ss, "f")
        }
        get metallicReflectanceColor() {
          return (0, bs.b)(this, gs, "f")
        }
        set metallicReflectanceColor(ss) {
          (0, bs.d)(this, gs, ss, "f")
        }
        get useOnlyMetallicFromMetallicReflectanceTexture() {
          return (0, bs.b)(this, es, "f")
        }
        set useOnlyMetallicFromMetallicReflectanceTexture(ss) {
          (0, bs.d)(this, es, ss, "f")
        }
        get metallicReflectanceTexture() {
          return (0, bs.b)(this, Rs, "f")
        }
        set metallicReflectanceTexture(ss) {
          (0, bs.d)(this, Rs, ss, "f")
        }
        get reflectanceTexture() {
          return (0, bs.b)(this, Ss, "f")
        }
        set reflectanceTexture(ss) {
          (0, bs.d)(this, Ss, ss, "f")
        }
        get microSurfaceTexture() {
          return (0, bs.b)(this, cs, "f")
        }
        set microSurfaceTexture(ss) {
          (0, bs.d)(this, cs, ss, "f")
        }
        get bumpTexture() {
          return (0, bs.b)(this, Hs, "f")
        }
        set bumpTexture(ss) {
          (0, bs.d)(this, Hs, ss, "f")
        }
        get lightmapTexture() {
          return (0, bs.b)(this, vs, "f")
        }
        set lightmapTexture(ss) {
          (0, bs.d)(this, vs, ss, "f")
        }
        get refractionTexture() {
          return this.subSurface.refractionTexture
        }
        set refractionTexture(ss) {
          this.subSurface.refractionTexture = ss, ss ? this.subSurface.isRefractionEnabled = !0 : this.subSurface.linkRefractionWithTransparency || (this.subSurface.isRefractionEnabled = !1)
        }
        get ambientColor() {
          return (0, bs.b)(this, Us, "f")
        }
        set ambientColor(ss) {
          (0, bs.d)(this, Us, ss, "f")
        }
        get albedoColor() {
          return (0, bs.b)(this, Ts, "f")
        }
        set albedoColor(ss) {
          (0, bs.d)(this, Ts, ss, "f")
        }
        get baseWeight() {
          return (0, bs.b)(this, ys, "f")
        }
        set baseWeight(ss) {
          (0, bs.d)(this, ys, ss, "f")
        }
        get baseDiffuseRoughness() {
          return (0, bs.b)(this, Cs, "f")
        }
        set baseDiffuseRoughness(ss) {
          (0, bs.d)(this, Cs, ss, "f")
        }
        get reflectivityColor() {
          return (0, bs.b)(this, As, "f")
        }
        set reflectivityColor(ss) {
          (0, bs.d)(this, As, ss, "f")
        }
        get reflectionColor() {
          return (0, bs.b)(this, zs, "f")
        }
        set reflectionColor(ss) {
          (0, bs.d)(this, zs, ss, "f")
        }
        get emissiveColor() {
          return (0, bs.b)(this, as, "f")
        }
        set emissiveColor(ss) {
          (0, bs.d)(this, as, ss, "f")
        }
        get microSurface() {
          return (0, bs.b)(this, ls, "f")
        }
        set microSurface(ss) {
          (0, bs.d)(this, ls, ss, "f")
        }
        get indexOfRefraction() {
          return this.subSurface.indexOfRefraction
        }
        set indexOfRefraction(ss) {
          this.subSurface.indexOfRefraction = ss
        }
        get invertRefractionY() {
          return this.subSurface.invertRefractionY
        }
        set invertRefractionY(ss) {
          this.subSurface.invertRefractionY = ss
        }
        get linkRefractionWithTransparency() {
          return this.subSurface.linkRefractionWithTransparency
        }
        set linkRefractionWithTransparency(ss) {
          this.subSurface.linkRefractionWithTransparency = ss, ss && (this.subSurface.isRefractionEnabled = !0)
        }
        get useLightmapAsShadowmap() {
          return (0, bs.b)(this, os, "f")
        }
        set useLightmapAsShadowmap(ss) {
          (0, bs.d)(this, os, ss, "f")
        }
        get useAlphaFromAlbedoTexture() {
          return (0, bs.b)(this, ms, "f")
        }
        set useAlphaFromAlbedoTexture(ss) {
          (0, bs.d)(this, ms, ss, "f")
        }
        get forceAlphaTest() {
          return (0, bs.b)(this, Is, "f")
        }
        set forceAlphaTest(ss) {
          (0, bs.d)(this, Is, ss, "f")
        }
        get alphaCutOff() {
          return (0, bs.b)(this, Qs, "f")
        }
        set alphaCutOff(ss) {
          (0, bs.d)(this, Qs, ss, "f")
        }
        get useSpecularOverAlpha() {
          return (0, bs.b)(this, ks, "f")
        }
        set useSpecularOverAlpha(ss) {
          (0, bs.d)(this, ks, ss, "f")
        }
        get useMicroSurfaceFromReflectivityMapAlpha() {
          return (0, bs.b)(this, ns, "f")
        }
        set useMicroSurfaceFromReflectivityMapAlpha(ss) {
          (0, bs.d)(this, ns, ss, "f")
        }
        get useRoughnessFromMetallicTextureAlpha() {
          return (0, bs.b)(this, Ms, "f")
        }
        set useRoughnessFromMetallicTextureAlpha(ss) {
          (0, bs.d)(this, Ms, ss, "f")
        }
        get useRoughnessFromMetallicTextureGreen() {
          return (0, bs.b)(this, ts, "f")
        }
        set useRoughnessFromMetallicTextureGreen(ss) {
          (0, bs.d)(this, ts, ss, "f")
        }
        get useMetallnessFromMetallicTextureBlue() {
          return (0, bs.b)(this, hs, "f")
        }
        set useMetallnessFromMetallicTextureBlue(ss) {
          (0, bs.d)(this, hs, ss, "f")
        }
        get useAmbientOcclusionFromMetallicTextureRed() {
          return (0, bs.b)(this, Ds, "f")
        }
        set useAmbientOcclusionFromMetallicTextureRed(ss) {
          (0, bs.d)(this, Ds, ss, "f")
        }
        get useAmbientInGrayScale() {
          return (0, bs.b)(this, sj, "f")
        }
        set useAmbientInGrayScale(ss) {
          (0, bs.d)(this, sj, ss, "f")
        }
        get useAutoMicroSurfaceFromReflectivityMap() {
          return (0, bs.b)(this, jj, "f")
        }
        set useAutoMicroSurfaceFromReflectivityMap(ss) {
          (0, bs.d)(this, jj, ss, "f")
        }
        get usePhysicalLightFalloff() {
          return this._lightFalloff === ej.LIGHTFALLOFF_PHYSICAL
        }
        set usePhysicalLightFalloff(ss) {
          ss !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = ss ? ej.LIGHTFALLOFF_PHYSICAL : ej.LIGHTFALLOFF_STANDARD)
        }
        get useGLTFLightFalloff() {
          return this._lightFalloff === ej.LIGHTFALLOFF_GLTF
        }
        set useGLTFLightFalloff(ss) {
          ss !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = ss ? ej.LIGHTFALLOFF_GLTF : ej.LIGHTFALLOFF_STANDARD)
        }
        get useRadianceOverAlpha() {
          return (0, bs.b)(this, dj, "f")
        }
        set useRadianceOverAlpha(ss) {
          (0, bs.d)(this, dj, ss, "f")
        }
        get useObjectSpaceNormalMap() {
          return (0, bs.b)(this, xj, "f")
        }
        set useObjectSpaceNormalMap(ss) {
          (0, bs.d)(this, xj, ss, "f")
        }
        get useParallax() {
          return (0, bs.b)(this, fj, "f")
        }
        set useParallax(ss) {
          (0, bs.d)(this, fj, ss, "f")
        }
        get useParallaxOcclusion() {
          return (0, bs.b)(this, Jj, "f")
        }
        set useParallaxOcclusion(ss) {
          (0, bs.d)(this, Jj, ss, "f")
        }
        get parallaxScaleBias() {
          return (0, bs.b)(this, Bj, "f")
        }
        set parallaxScaleBias(ss) {
          (0, bs.d)(this, Bj, ss, "f")
        }
        get disableLighting() {
          return (0, bs.b)(this, Gj, "f")
        }
        set disableLighting(ss) {
          (0, bs.d)(this, Gj, ss, "f")
        }
        get forceIrradianceInFragment() {
          return (0, bs.b)(this, Yj, "f")
        }
        set forceIrradianceInFragment(ss) {
          (0, bs.d)(this, Yj, ss, "f")
        }
        get maxSimultaneousLights() {
          return (0, bs.b)(this, Xj, "f")
        }
        set maxSimultaneousLights(ss) {
          (0, bs.d)(this, Xj, ss, "f")
        }
        get invertNormalMapX() {
          return (0, bs.b)(this, rj, "f")
        }
        set invertNormalMapX(ss) {
          (0, bs.d)(this, rj, ss, "f")
        }
        get invertNormalMapY() {
          return (0, bs.b)(this, Ej, "f")
        }
        set invertNormalMapY(ss) {
          (0, bs.d)(this, Ej, ss, "f")
        }
        get twoSidedLighting() {
          return (0, bs.b)(this, qj, "f")
        }
        set twoSidedLighting(ss) {
          (0, bs.d)(this, qj, ss, "f")
        }
        get useAlphaFresnel() {
          return (0, bs.b)(this, Nj, "f")
        }
        set useAlphaFresnel(ss) {
          (0, bs.d)(this, Nj, ss, "f")
        }
        get useLinearAlphaFresnel() {
          return (0, bs.b)(this, Kj, "f")
        }
        set useLinearAlphaFresnel(ss) {
          (0, bs.d)(this, Kj, ss, "f")
        }
        get environmentBRDFTexture() {
          return (0, bs.b)(this, wj, "f")
        }
        set environmentBRDFTexture(ss) {
          (0, bs.d)(this, wj, ss, "f")
        }
        get forceNormalForward() {
          return (0, bs.b)(this, Lj, "f")
        }
        set forceNormalForward(ss) {
          (0, bs.d)(this, Lj, ss, "f")
        }
        get enableSpecularAntiAliasing() {
          return (0, bs.b)(this, Vj, "f")
        }
        set enableSpecularAntiAliasing(ss) {
          (0, bs.d)(this, Vj, ss, "f")
        }
        get useHorizonOcclusion() {
          return (0, bs.b)(this, Fj, "f")
        }
        set useHorizonOcclusion(ss) {
          (0, bs.d)(this, Fj, ss, "f")
        }
        get useRadianceOcclusion() {
          return (0, bs.b)(this, ij, "f")
        }
        set useRadianceOcclusion(ss) {
          (0, bs.d)(this, ij, ss, "f")
        }
        get unlit() {
          return (0, bs.b)(this, Oj, "f")
        }
        set unlit(ss) {
          (0, bs.d)(this, Oj, ss, "f")
        }
        get applyDecalMapAfterDetailMap() {
          return (0, bs.b)(this, pj, "f")
        }
        set applyDecalMapAfterDetailMap(ss) {
          (0, bs.d)(this, pj, ss, "f")
        }
        constructor(Gs, Ws) {
          super(Gs, Ws, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), ds.set(this, ((0, bs.l)(this, Id), (0, bs.l)(this, Qd, 1))), xs.set(this, ((0, bs.l)(this, kd), (0, bs.l)(this, Pd, 1))), fs.set(this, ((0, bs.l)(this, nd), (0, bs.l)(this, Md, 1))), Bs.set(this, ((0, bs.l)(this, td), (0, bs.l)(this, hd, 1))), Ys.set(this, ((0, bs.l)(this, Dd), (0, bs.l)(this, sx, !1))), Xs.set(this, ((0, bs.l)(this, jx), (0, bs.l)(this, dx, void 0))), rs.set(this, ((0, bs.l)(this, xx), (0, bs.l)(this, fx, void 0))), Es.set(this, ((0, bs.l)(this, Jx), (0, bs.l)(this, Bx, void 0))), qs.set(this, ((0, bs.l)(this, Gx), (0, bs.l)(this, Yx, void 0))), Ns.set(this, ((0, bs.l)(this, Xx), (0, bs.l)(this, rx, 1))), Ks.set(this, ((0, bs.l)(this, Ex), (0, bs.l)(this, qx, ss.DEFAULT_AO_ON_ANALYTICAL_LIGHTS))), ws.set(this, ((0, bs.l)(this, Nx), (0, bs.l)(this, Kx, void 0))), Ls.set(this, ((0, bs.l)(this, wx), (0, bs.l)(this, Lx, void 0))), Vs.set(this, ((0, bs.l)(this, Vx), (0, bs.l)(this, Fx, void 0))), Fs.set(this, ((0, bs.l)(this, ix), (0, bs.l)(this, Ox, void 0))), is.set(this, ((0, bs.l)(this, px), (0, bs.l)(this, ux, void 0))), Os.set(this, ((0, bs.l)(this, gx), (0, bs.l)(this, ex, void 0))), ps.set(this, ((0, bs.l)(this, Rx), (0, bs.l)(this, Sx, void 0))), us.set(this, ((0, bs.l)(this, bx), (0, bs.l)(this, Wx, 1))), gs.set(this, ((0, bs.l)(this, cx), (0, bs.l)(this, Hx, Ps.c.White()))), es.set(this, ((0, bs.l)(this, vx), (0, bs.l)(this, Ux, !1))), Rs.set(this, ((0, bs.l)(this, Tx), (0, bs.l)(this, yx, void 0))), Ss.set(this, ((0, bs.l)(this, Zx), (0, bs.l)(this, Cx, void 0))), cs.set(this, ((0, bs.l)(this, Ax), (0, bs.l)(this, zx, void 0))), Hs.set(this, ((0, bs.l)(this, ax), (0, bs.l)(this, lx, void 0))), vs.set(this, ((0, bs.l)(this, ox), (0, bs.l)(this, mx, void 0))), Us.set(this, ((0, bs.l)(this, Ix), (0, bs.l)(this, Qx, new Ps.c(0, 0, 0)))), Ts.set(this, ((0, bs.l)(this, kx), (0, bs.l)(this, Px, new Ps.c(1, 1, 1)))), ys.set(this, ((0, bs.l)(this, nx), (0, bs.l)(this, Mx, 1))), Cs.set(this, ((0, bs.l)(this, tx), (0, bs.l)(this, hx, void 0))), As.set(this, ((0, bs.l)(this, Dx), (0, bs.l)(this, sf, new Ps.c(1, 1, 1)))), zs.set(this, ((0, bs.l)(this, jf), (0, bs.l)(this, df, new Ps.c(1, 1, 1)))), as.set(this, ((0, bs.l)(this, xf), (0, bs.l)(this, ff, new Ps.c(0, 0, 0)))), ls.set(this, ((0, bs.l)(this, Jf), (0, bs.l)(this, Bf, 1))), os.set(this, ((0, bs.l)(this, Gf), (0, bs.l)(this, Yf, !1))), ms.set(this, ((0, bs.l)(this, Xf), (0, bs.l)(this, rf, !1))), Is.set(this, ((0, bs.l)(this, Ef), (0, bs.l)(this, qf, !1))), Qs.set(this, ((0, bs.l)(this, Nf), (0, bs.l)(this, Kf, .4))), ks.set(this, ((0, bs.l)(this, wf), (0, bs.l)(this, Lf, !0))), ns.set(this, ((0, bs.l)(this, Vf), (0, bs.l)(this, Ff, !1))), Ms.set(this, ((0, bs.l)(this, Of), (0, bs.l)(this, pf, !0))), ts.set(this, ((0, bs.l)(this, uf), (0, bs.l)(this, gf, !1))), hs.set(this, ((0, bs.l)(this, ef), (0, bs.l)(this, Rf, !1))), Ds.set(this, ((0, bs.l)(this, Sf), (0, bs.l)(this, bf, !1))), sj.set(this, ((0, bs.l)(this, Wf), (0, bs.l)(this, Hf, !1))), jj.set(this, ((0, bs.l)(this, vf), (0, bs.l)(this, Uf, !1))), dj.set(this, ((0, bs.l)(this, Tf), (0, bs.l)(this, yf, !0))), xj.set(this, ((0, bs.l)(this, Zf), (0, bs.l)(this, Cf, !1))), fj.set(this, ((0, bs.l)(this, Af), (0, bs.l)(this, zf, !1))), Jj.set(this, ((0, bs.l)(this, af), (0, bs.l)(this, lf, !1))), Bj.set(this, ((0, bs.l)(this, of), (0, bs.l)(this, mf, .05))), Gj.set(this, ((0, bs.l)(this, If), (0, bs.l)(this, Qf, !1))), Yj.set(this, ((0, bs.l)(this, kf), (0, bs.l)(this, Pf, !1))), Xj.set(this, ((0, bs.l)(this, nf), (0, bs.l)(this, Mf, 4))), rj.set(this, ((0, bs.l)(this, tf), (0, bs.l)(this, hf, !1))), Ej.set(this, ((0, bs.l)(this, Df), (0, bs.l)(this, sJ, !1))), qj.set(this, ((0, bs.l)(this, jJ), (0, bs.l)(this, dJ, !1))), Nj.set(this, ((0, bs.l)(this, xJ), (0, bs.l)(this, fJ, !1))), Kj.set(this, ((0, bs.l)(this, JJ), (0, bs.l)(this, BJ, !1))), wj.set(this, ((0, bs.l)(this, GJ), (0, bs.l)(this, YJ, null))), Lj.set(this, ((0, bs.l)(this, XJ), (0, bs.l)(this, rJ, !1))), Vj.set(this, ((0, bs.l)(this, EJ), (0, bs.l)(this, qJ, !1))), Fj.set(this, ((0, bs.l)(this, NJ), (0, bs.l)(this, KJ, !0))), ij.set(this, ((0, bs.l)(this, wJ), (0, bs.l)(this, LJ, !0))), Oj.set(this, ((0, bs.l)(this, VJ), (0, bs.l)(this, FJ, !1))), pj.set(this, ((0, bs.l)(this, iJ), (0, bs.l)(this, OJ, !1))), (0, bs.l)(this, pJ), this._environmentBRDFTexture = Zs(this.x_())
        }
        getClassName() {
          return "PBRMaterial"
        }
        clone(ds) {
          let xs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const Bs = Rj.b.Clone((() => new ss(ds, this.x_())), this, {
            cloneTexturesOnlyOnce: xs
          });
          return Bs.id = ds, Bs.name = ds, this.stencil.copyTo(Bs.stencil), this._clonePlugins(Bs, fs), Bs
        }
        serialize() {
          const ss = super.serialize();
          return ss.customType = "BABYLON.PBRMaterial", ss
        }
        static Parse(ds, xs, fs) {
          const Bs = Rj.b.Parse((() => new ss(ds.name, xs)), ds, xs, fs);
          return ds.stencil && Bs.stencil.parse(ds.stencil, xs, fs), Gs.d._ParsePlugins(ds, Bs, xs, fs), ds.clearCoat && Bs.clearCoat.parse(ds.clearCoat, xs, fs), ds.anisotropy && Bs.anisotropy.parse(ds.anisotropy, xs, fs), ds.brdf && Bs.brdf.parse(ds.brdf, xs, fs), ds.sheen && Bs.sheen.parse(ds.sheen, xs, fs), ds.subSurface && Bs.subSurface.parse(ds.subSurface, xs, fs), ds.iridescence && Bs.iridescence.parse(ds.iridescence, xs, fs), Bs
        }
      }, ds = new WeakMap, xs = new WeakMap, fs = new WeakMap, Bs = new WeakMap, Ys = new WeakMap, Xs = new WeakMap, rs = new WeakMap, Es = new WeakMap, qs = new WeakMap, Ns = new WeakMap, Ks = new WeakMap, ws = new WeakMap, Ls = new WeakMap, Vs = new WeakMap, Fs = new WeakMap, is = new WeakMap, Os = new WeakMap, ps = new WeakMap, us = new WeakMap, gs = new WeakMap, es = new WeakMap, Rs = new WeakMap, Ss = new WeakMap, cs = new WeakMap, Hs = new WeakMap, vs = new WeakMap, Us = new WeakMap, Ts = new WeakMap, ys = new WeakMap, Cs = new WeakMap, As = new WeakMap, zs = new WeakMap, as = new WeakMap, ls = new WeakMap, os = new WeakMap, ms = new WeakMap, Is = new WeakMap, Qs = new WeakMap, ks = new WeakMap, ns = new WeakMap, Ms = new WeakMap, ts = new WeakMap, hs = new WeakMap, Ds = new WeakMap, sj = new WeakMap, jj = new WeakMap, dj = new WeakMap, xj = new WeakMap, fj = new WeakMap, Jj = new WeakMap, Bj = new WeakMap, Gj = new WeakMap, Yj = new WeakMap, Xj = new WeakMap, rj = new WeakMap, Ej = new WeakMap, qj = new WeakMap, Nj = new WeakMap, Kj = new WeakMap, wj = new WeakMap, Lj = new WeakMap, Vj = new WeakMap, Fj = new WeakMap, ij = new WeakMap, Oj = new WeakMap, pj = new WeakMap, (() => {
        const ds = "function" === typeof Symbol && Symbol.metadata ? Object.create(md[Symbol.metadata] ?? null) : void 0;
        uj = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], gj = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Sj = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], bj = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Wj = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], cj = [(0, Ws.A)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Hj = [(0, Ws.A)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], vj = [(0, Ws.A)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Uj = [(0, Ws.A)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Tj = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], yj = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Zj = [(0, Ws.A)(), (0, Ws.e)("_markAllSubMeshesAsTexturesAndMiscDirty")], Cj = [(0, Ws.A)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Aj = [(0, Ws.A)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], zj = [(0, Ws.A)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], aj = [(0, Ws.A)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], lj = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], oj = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], mj = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Ij = [(0, Ws.p)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Qj = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], kj = [(0, Ws.A)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Pj = [(0, Ws.A)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], nj = [(0, Ws.A)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Mj = [(0, Ws.A)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], tj = [(0, Ws.A)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty", null)], hj = [(0, Ws.p)("ambient"), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Dj = [(0, Ws.p)("albedo"), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], sd = [(0, Ws.I)("baseWeight"), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], jd = [(0, Ws.I)("baseDiffuseRoughness"), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], dd = [(0, Ws.p)("reflectivity"), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], xd = [(0, Ws.p)("reflection"), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], fd = [(0, Ws.p)("emissive"), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Jd = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Bd = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Gd = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesAndMiscDirty")], Yd = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesAndMiscDirty")], Xd = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesAndMiscDirty")], rd = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Ed = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], qd = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Nd = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Kd = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], wd = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Ld = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Vd = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Fd = [(0, Ws.I)()], Od = [(0, Ws.I)()], pd = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], ud = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], gd = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], ed = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Rd = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Sd = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsLightsDirty")], bd = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Wd = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsLightsDirty")], cd = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Hd = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], vd = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Ud = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Td = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], yd = [(0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Zd = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Cd = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], Ad = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], zd = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsTexturesDirty")], ld = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsMiscDirty")], od = [(0, Ws.I)(), (0, Ws.e)("_markAllSubMeshesAsMiscDirty")], (0, bs.h)(ss, null, uj, {
          kind: "accessor",
          name: "directIntensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "directIntensity" in ss,
            get: ss => ss.directIntensity,
            set: (ss, ds) => {
              ss.directIntensity = ds
            }
          },
          metadata: ds
        }, Qd, kd), (0, bs.h)(ss, null, gj, {
          kind: "accessor",
          name: "emissiveIntensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "emissiveIntensity" in ss,
            get: ss => ss.emissiveIntensity,
            set: (ss, ds) => {
              ss.emissiveIntensity = ds
            }
          },
          metadata: ds
        }, Pd, nd), (0, bs.h)(ss, null, Sj, {
          kind: "accessor",
          name: "environmentIntensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "environmentIntensity" in ss,
            get: ss => ss.environmentIntensity,
            set: (ss, ds) => {
              ss.environmentIntensity = ds
            }
          },
          metadata: ds
        }, Md, td), (0, bs.h)(ss, null, bj, {
          kind: "accessor",
          name: "specularIntensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "specularIntensity" in ss,
            get: ss => ss.specularIntensity,
            set: (ss, ds) => {
              ss.specularIntensity = ds
            }
          },
          metadata: ds
        }, hd, Dd), (0, bs.h)(ss, null, Wj, {
          kind: "accessor",
          name: "disableBumpMap",
          static: !1,
          private: !1,
          access: {
            has: ss => "disableBumpMap" in ss,
            get: ss => ss.disableBumpMap,
            set: (ss, ds) => {
              ss.disableBumpMap = ds
            }
          },
          metadata: ds
        }, sx, jx), (0, bs.h)(ss, null, cj, {
          kind: "accessor",
          name: "albedoTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "albedoTexture" in ss,
            get: ss => ss.albedoTexture,
            set: (ss, ds) => {
              ss.albedoTexture = ds
            }
          },
          metadata: ds
        }, dx, xx), (0, bs.h)(ss, null, Hj, {
          kind: "accessor",
          name: "baseWeightTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "baseWeightTexture" in ss,
            get: ss => ss.baseWeightTexture,
            set: (ss, ds) => {
              ss.baseWeightTexture = ds
            }
          },
          metadata: ds
        }, fx, Jx), (0, bs.h)(ss, null, vj, {
          kind: "accessor",
          name: "baseDiffuseRoughnessTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "baseDiffuseRoughnessTexture" in ss,
            get: ss => ss.baseDiffuseRoughnessTexture,
            set: (ss, ds) => {
              ss.baseDiffuseRoughnessTexture = ds
            }
          },
          metadata: ds
        }, Bx, Gx), (0, bs.h)(ss, null, Uj, {
          kind: "accessor",
          name: "ambientTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "ambientTexture" in ss,
            get: ss => ss.ambientTexture,
            set: (ss, ds) => {
              ss.ambientTexture = ds
            }
          },
          metadata: ds
        }, Yx, Xx), (0, bs.h)(ss, null, Tj, {
          kind: "accessor",
          name: "ambientTextureStrength",
          static: !1,
          private: !1,
          access: {
            has: ss => "ambientTextureStrength" in ss,
            get: ss => ss.ambientTextureStrength,
            set: (ss, ds) => {
              ss.ambientTextureStrength = ds
            }
          },
          metadata: ds
        }, rx, Ex), (0, bs.h)(ss, null, yj, {
          kind: "accessor",
          name: "ambientTextureImpactOnAnalyticalLights",
          static: !1,
          private: !1,
          access: {
            has: ss => "ambientTextureImpactOnAnalyticalLights" in ss,
            get: ss => ss.ambientTextureImpactOnAnalyticalLights,
            set: (ss, ds) => {
              ss.ambientTextureImpactOnAnalyticalLights = ds
            }
          },
          metadata: ds
        }, qx, Nx), (0, bs.h)(ss, null, Zj, {
          kind: "accessor",
          name: "opacityTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "opacityTexture" in ss,
            get: ss => ss.opacityTexture,
            set: (ss, ds) => {
              ss.opacityTexture = ds
            }
          },
          metadata: ds
        }, Kx, wx), (0, bs.h)(ss, null, Cj, {
          kind: "accessor",
          name: "reflectionTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "reflectionTexture" in ss,
            get: ss => ss.reflectionTexture,
            set: (ss, ds) => {
              ss.reflectionTexture = ds
            }
          },
          metadata: ds
        }, Lx, Vx), (0, bs.h)(ss, null, Aj, {
          kind: "accessor",
          name: "emissiveTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "emissiveTexture" in ss,
            get: ss => ss.emissiveTexture,
            set: (ss, ds) => {
              ss.emissiveTexture = ds
            }
          },
          metadata: ds
        }, Fx, ix), (0, bs.h)(ss, null, zj, {
          kind: "accessor",
          name: "reflectivityTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "reflectivityTexture" in ss,
            get: ss => ss.reflectivityTexture,
            set: (ss, ds) => {
              ss.reflectivityTexture = ds
            }
          },
          metadata: ds
        }, Ox, px), (0, bs.h)(ss, null, aj, {
          kind: "accessor",
          name: "metallicTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "metallicTexture" in ss,
            get: ss => ss.metallicTexture,
            set: (ss, ds) => {
              ss.metallicTexture = ds
            }
          },
          metadata: ds
        }, ux, gx), (0, bs.h)(ss, null, lj, {
          kind: "accessor",
          name: "metallic",
          static: !1,
          private: !1,
          access: {
            has: ss => "metallic" in ss,
            get: ss => ss.metallic,
            set: (ss, ds) => {
              ss.metallic = ds
            }
          },
          metadata: ds
        }, ex, Rx), (0, bs.h)(ss, null, oj, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: ss => "roughness" in ss,
            get: ss => ss.roughness,
            set: (ss, ds) => {
              ss.roughness = ds
            }
          },
          metadata: ds
        }, Sx, bx), (0, bs.h)(ss, null, mj, {
          kind: "accessor",
          name: "metallicF0Factor",
          static: !1,
          private: !1,
          access: {
            has: ss => "metallicF0Factor" in ss,
            get: ss => ss.metallicF0Factor,
            set: (ss, ds) => {
              ss.metallicF0Factor = ds
            }
          },
          metadata: ds
        }, Wx, cx), (0, bs.h)(ss, null, Ij, {
          kind: "accessor",
          name: "metallicReflectanceColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "metallicReflectanceColor" in ss,
            get: ss => ss.metallicReflectanceColor,
            set: (ss, ds) => {
              ss.metallicReflectanceColor = ds
            }
          },
          metadata: ds
        }, Hx, vx), (0, bs.h)(ss, null, Qj, {
          kind: "accessor",
          name: "useOnlyMetallicFromMetallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "useOnlyMetallicFromMetallicReflectanceTexture" in ss,
            get: ss => ss.useOnlyMetallicFromMetallicReflectanceTexture,
            set: (ss, ds) => {
              ss.useOnlyMetallicFromMetallicReflectanceTexture = ds
            }
          },
          metadata: ds
        }, Ux, Tx), (0, bs.h)(ss, null, kj, {
          kind: "accessor",
          name: "metallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "metallicReflectanceTexture" in ss,
            get: ss => ss.metallicReflectanceTexture,
            set: (ss, ds) => {
              ss.metallicReflectanceTexture = ds
            }
          },
          metadata: ds
        }, yx, Zx), (0, bs.h)(ss, null, Pj, {
          kind: "accessor",
          name: "reflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "reflectanceTexture" in ss,
            get: ss => ss.reflectanceTexture,
            set: (ss, ds) => {
              ss.reflectanceTexture = ds
            }
          },
          metadata: ds
        }, Cx, Ax), (0, bs.h)(ss, null, nj, {
          kind: "accessor",
          name: "microSurfaceTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "microSurfaceTexture" in ss,
            get: ss => ss.microSurfaceTexture,
            set: (ss, ds) => {
              ss.microSurfaceTexture = ds
            }
          },
          metadata: ds
        }, zx, ax), (0, bs.h)(ss, null, Mj, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "bumpTexture" in ss,
            get: ss => ss.bumpTexture,
            set: (ss, ds) => {
              ss.bumpTexture = ds
            }
          },
          metadata: ds
        }, lx, ox), (0, bs.h)(ss, null, tj, {
          kind: "accessor",
          name: "lightmapTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "lightmapTexture" in ss,
            get: ss => ss.lightmapTexture,
            set: (ss, ds) => {
              ss.lightmapTexture = ds
            }
          },
          metadata: ds
        }, mx, Ix), (0, bs.h)(ss, null, hj, {
          kind: "accessor",
          name: "ambientColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "ambientColor" in ss,
            get: ss => ss.ambientColor,
            set: (ss, ds) => {
              ss.ambientColor = ds
            }
          },
          metadata: ds
        }, Qx, kx), (0, bs.h)(ss, null, Dj, {
          kind: "accessor",
          name: "albedoColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "albedoColor" in ss,
            get: ss => ss.albedoColor,
            set: (ss, ds) => {
              ss.albedoColor = ds
            }
          },
          metadata: ds
        }, Px, nx), (0, bs.h)(ss, null, sd, {
          kind: "accessor",
          name: "baseWeight",
          static: !1,
          private: !1,
          access: {
            has: ss => "baseWeight" in ss,
            get: ss => ss.baseWeight,
            set: (ss, ds) => {
              ss.baseWeight = ds
            }
          },
          metadata: ds
        }, Mx, tx), (0, bs.h)(ss, null, jd, {
          kind: "accessor",
          name: "baseDiffuseRoughness",
          static: !1,
          private: !1,
          access: {
            has: ss => "baseDiffuseRoughness" in ss,
            get: ss => ss.baseDiffuseRoughness,
            set: (ss, ds) => {
              ss.baseDiffuseRoughness = ds
            }
          },
          metadata: ds
        }, hx, Dx), (0, bs.h)(ss, null, dd, {
          kind: "accessor",
          name: "reflectivityColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "reflectivityColor" in ss,
            get: ss => ss.reflectivityColor,
            set: (ss, ds) => {
              ss.reflectivityColor = ds
            }
          },
          metadata: ds
        }, sf, jf), (0, bs.h)(ss, null, xd, {
          kind: "accessor",
          name: "reflectionColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "reflectionColor" in ss,
            get: ss => ss.reflectionColor,
            set: (ss, ds) => {
              ss.reflectionColor = ds
            }
          },
          metadata: ds
        }, df, xf), (0, bs.h)(ss, null, fd, {
          kind: "accessor",
          name: "emissiveColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "emissiveColor" in ss,
            get: ss => ss.emissiveColor,
            set: (ss, ds) => {
              ss.emissiveColor = ds
            }
          },
          metadata: ds
        }, ff, Jf), (0, bs.h)(ss, null, Jd, {
          kind: "accessor",
          name: "microSurface",
          static: !1,
          private: !1,
          access: {
            has: ss => "microSurface" in ss,
            get: ss => ss.microSurface,
            set: (ss, ds) => {
              ss.microSurface = ds
            }
          },
          metadata: ds
        }, Bf, Gf), (0, bs.h)(ss, null, Bd, {
          kind: "accessor",
          name: "useLightmapAsShadowmap",
          static: !1,
          private: !1,
          access: {
            has: ss => "useLightmapAsShadowmap" in ss,
            get: ss => ss.useLightmapAsShadowmap,
            set: (ss, ds) => {
              ss.useLightmapAsShadowmap = ds
            }
          },
          metadata: ds
        }, Yf, Xf), (0, bs.h)(ss, null, Gd, {
          kind: "accessor",
          name: "useAlphaFromAlbedoTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAlphaFromAlbedoTexture" in ss,
            get: ss => ss.useAlphaFromAlbedoTexture,
            set: (ss, ds) => {
              ss.useAlphaFromAlbedoTexture = ds
            }
          },
          metadata: ds
        }, rf, Ef), (0, bs.h)(ss, null, Yd, {
          kind: "accessor",
          name: "forceAlphaTest",
          static: !1,
          private: !1,
          access: {
            has: ss => "forceAlphaTest" in ss,
            get: ss => ss.forceAlphaTest,
            set: (ss, ds) => {
              ss.forceAlphaTest = ds
            }
          },
          metadata: ds
        }, qf, Nf), (0, bs.h)(ss, null, Xd, {
          kind: "accessor",
          name: "alphaCutOff",
          static: !1,
          private: !1,
          access: {
            has: ss => "alphaCutOff" in ss,
            get: ss => ss.alphaCutOff,
            set: (ss, ds) => {
              ss.alphaCutOff = ds
            }
          },
          metadata: ds
        }, Kf, wf), (0, bs.h)(ss, null, rd, {
          kind: "accessor",
          name: "useSpecularOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "useSpecularOverAlpha" in ss,
            get: ss => ss.useSpecularOverAlpha,
            set: (ss, ds) => {
              ss.useSpecularOverAlpha = ds
            }
          },
          metadata: ds
        }, Lf, Vf), (0, bs.h)(ss, null, Ed, {
          kind: "accessor",
          name: "useMicroSurfaceFromReflectivityMapAlpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "useMicroSurfaceFromReflectivityMapAlpha" in ss,
            get: ss => ss.useMicroSurfaceFromReflectivityMapAlpha,
            set: (ss, ds) => {
              ss.useMicroSurfaceFromReflectivityMapAlpha = ds
            }
          },
          metadata: ds
        }, Ff, Of), (0, bs.h)(ss, null, qd, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureAlpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "useRoughnessFromMetallicTextureAlpha" in ss,
            get: ss => ss.useRoughnessFromMetallicTextureAlpha,
            set: (ss, ds) => {
              ss.useRoughnessFromMetallicTextureAlpha = ds
            }
          },
          metadata: ds
        }, pf, uf), (0, bs.h)(ss, null, Nd, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureGreen",
          static: !1,
          private: !1,
          access: {
            has: ss => "useRoughnessFromMetallicTextureGreen" in ss,
            get: ss => ss.useRoughnessFromMetallicTextureGreen,
            set: (ss, ds) => {
              ss.useRoughnessFromMetallicTextureGreen = ds
            }
          },
          metadata: ds
        }, gf, ef), (0, bs.h)(ss, null, Kd, {
          kind: "accessor",
          name: "useMetallnessFromMetallicTextureBlue",
          static: !1,
          private: !1,
          access: {
            has: ss => "useMetallnessFromMetallicTextureBlue" in ss,
            get: ss => ss.useMetallnessFromMetallicTextureBlue,
            set: (ss, ds) => {
              ss.useMetallnessFromMetallicTextureBlue = ds
            }
          },
          metadata: ds
        }, Rf, Sf), (0, bs.h)(ss, null, wd, {
          kind: "accessor",
          name: "useAmbientOcclusionFromMetallicTextureRed",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAmbientOcclusionFromMetallicTextureRed" in ss,
            get: ss => ss.useAmbientOcclusionFromMetallicTextureRed,
            set: (ss, ds) => {
              ss.useAmbientOcclusionFromMetallicTextureRed = ds
            }
          },
          metadata: ds
        }, bf, Wf), (0, bs.h)(ss, null, Ld, {
          kind: "accessor",
          name: "useAmbientInGrayScale",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAmbientInGrayScale" in ss,
            get: ss => ss.useAmbientInGrayScale,
            set: (ss, ds) => {
              ss.useAmbientInGrayScale = ds
            }
          },
          metadata: ds
        }, Hf, vf), (0, bs.h)(ss, null, Vd, {
          kind: "accessor",
          name: "useAutoMicroSurfaceFromReflectivityMap",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAutoMicroSurfaceFromReflectivityMap" in ss,
            get: ss => ss.useAutoMicroSurfaceFromReflectivityMap,
            set: (ss, ds) => {
              ss.useAutoMicroSurfaceFromReflectivityMap = ds
            }
          },
          metadata: ds
        }, Uf, Tf), (0, bs.h)(ss, null, Fd, {
          kind: "getter",
          name: "usePhysicalLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: ss => "usePhysicalLightFalloff" in ss,
            get: ss => ss.usePhysicalLightFalloff
          },
          metadata: ds
        }, null, Id), (0, bs.h)(ss, null, Od, {
          kind: "getter",
          name: "useGLTFLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: ss => "useGLTFLightFalloff" in ss,
            get: ss => ss.useGLTFLightFalloff
          },
          metadata: ds
        }, null, Id), (0, bs.h)(ss, null, pd, {
          kind: "accessor",
          name: "useRadianceOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "useRadianceOverAlpha" in ss,
            get: ss => ss.useRadianceOverAlpha,
            set: (ss, ds) => {
              ss.useRadianceOverAlpha = ds
            }
          },
          metadata: ds
        }, yf, Zf), (0, bs.h)(ss, null, ud, {
          kind: "accessor",
          name: "useObjectSpaceNormalMap",
          static: !1,
          private: !1,
          access: {
            has: ss => "useObjectSpaceNormalMap" in ss,
            get: ss => ss.useObjectSpaceNormalMap,
            set: (ss, ds) => {
              ss.useObjectSpaceNormalMap = ds
            }
          },
          metadata: ds
        }, Cf, Af), (0, bs.h)(ss, null, gd, {
          kind: "accessor",
          name: "useParallax",
          static: !1,
          private: !1,
          access: {
            has: ss => "useParallax" in ss,
            get: ss => ss.useParallax,
            set: (ss, ds) => {
              ss.useParallax = ds
            }
          },
          metadata: ds
        }, zf, af), (0, bs.h)(ss, null, ed, {
          kind: "accessor",
          name: "useParallaxOcclusion",
          static: !1,
          private: !1,
          access: {
            has: ss => "useParallaxOcclusion" in ss,
            get: ss => ss.useParallaxOcclusion,
            set: (ss, ds) => {
              ss.useParallaxOcclusion = ds
            }
          },
          metadata: ds
        }, lf, of), (0, bs.h)(ss, null, Rd, {
          kind: "accessor",
          name: "parallaxScaleBias",
          static: !1,
          private: !1,
          access: {
            has: ss => "parallaxScaleBias" in ss,
            get: ss => ss.parallaxScaleBias,
            set: (ss, ds) => {
              ss.parallaxScaleBias = ds
            }
          },
          metadata: ds
        }, mf, If), (0, bs.h)(ss, null, Sd, {
          kind: "accessor",
          name: "disableLighting",
          static: !1,
          private: !1,
          access: {
            has: ss => "disableLighting" in ss,
            get: ss => ss.disableLighting,
            set: (ss, ds) => {
              ss.disableLighting = ds
            }
          },
          metadata: ds
        }, Qf, kf), (0, bs.h)(ss, null, bd, {
          kind: "accessor",
          name: "forceIrradianceInFragment",
          static: !1,
          private: !1,
          access: {
            has: ss => "forceIrradianceInFragment" in ss,
            get: ss => ss.forceIrradianceInFragment,
            set: (ss, ds) => {
              ss.forceIrradianceInFragment = ds
            }
          },
          metadata: ds
        }, Pf, nf), (0, bs.h)(ss, null, Wd, {
          kind: "accessor",
          name: "maxSimultaneousLights",
          static: !1,
          private: !1,
          access: {
            has: ss => "maxSimultaneousLights" in ss,
            get: ss => ss.maxSimultaneousLights,
            set: (ss, ds) => {
              ss.maxSimultaneousLights = ds
            }
          },
          metadata: ds
        }, Mf, tf), (0, bs.h)(ss, null, cd, {
          kind: "accessor",
          name: "invertNormalMapX",
          static: !1,
          private: !1,
          access: {
            has: ss => "invertNormalMapX" in ss,
            get: ss => ss.invertNormalMapX,
            set: (ss, ds) => {
              ss.invertNormalMapX = ds
            }
          },
          metadata: ds
        }, hf, Df), (0, bs.h)(ss, null, Hd, {
          kind: "accessor",
          name: "invertNormalMapY",
          static: !1,
          private: !1,
          access: {
            has: ss => "invertNormalMapY" in ss,
            get: ss => ss.invertNormalMapY,
            set: (ss, ds) => {
              ss.invertNormalMapY = ds
            }
          },
          metadata: ds
        }, sJ, jJ), (0, bs.h)(ss, null, vd, {
          kind: "accessor",
          name: "twoSidedLighting",
          static: !1,
          private: !1,
          access: {
            has: ss => "twoSidedLighting" in ss,
            get: ss => ss.twoSidedLighting,
            set: (ss, ds) => {
              ss.twoSidedLighting = ds
            }
          },
          metadata: ds
        }, dJ, xJ), (0, bs.h)(ss, null, Ud, {
          kind: "accessor",
          name: "useAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAlphaFresnel" in ss,
            get: ss => ss.useAlphaFresnel,
            set: (ss, ds) => {
              ss.useAlphaFresnel = ds
            }
          },
          metadata: ds
        }, fJ, JJ), (0, bs.h)(ss, null, Td, {
          kind: "accessor",
          name: "useLinearAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: ss => "useLinearAlphaFresnel" in ss,
            get: ss => ss.useLinearAlphaFresnel,
            set: (ss, ds) => {
              ss.useLinearAlphaFresnel = ds
            }
          },
          metadata: ds
        }, BJ, GJ), (0, bs.h)(ss, null, yd, {
          kind: "accessor",
          name: "environmentBRDFTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "environmentBRDFTexture" in ss,
            get: ss => ss.environmentBRDFTexture,
            set: (ss, ds) => {
              ss.environmentBRDFTexture = ds
            }
          },
          metadata: ds
        }, YJ, XJ), (0, bs.h)(ss, null, Zd, {
          kind: "accessor",
          name: "forceNormalForward",
          static: !1,
          private: !1,
          access: {
            has: ss => "forceNormalForward" in ss,
            get: ss => ss.forceNormalForward,
            set: (ss, ds) => {
              ss.forceNormalForward = ds
            }
          },
          metadata: ds
        }, rJ, EJ), (0, bs.h)(ss, null, Cd, {
          kind: "accessor",
          name: "enableSpecularAntiAliasing",
          static: !1,
          private: !1,
          access: {
            has: ss => "enableSpecularAntiAliasing" in ss,
            get: ss => ss.enableSpecularAntiAliasing,
            set: (ss, ds) => {
              ss.enableSpecularAntiAliasing = ds
            }
          },
          metadata: ds
        }, qJ, NJ), (0, bs.h)(ss, null, Ad, {
          kind: "accessor",
          name: "useHorizonOcclusion",
          static: !1,
          private: !1,
          access: {
            has: ss => "useHorizonOcclusion" in ss,
            get: ss => ss.useHorizonOcclusion,
            set: (ss, ds) => {
              ss.useHorizonOcclusion = ds
            }
          },
          metadata: ds
        }, KJ, wJ), (0, bs.h)(ss, null, zd, {
          kind: "accessor",
          name: "useRadianceOcclusion",
          static: !1,
          private: !1,
          access: {
            has: ss => "useRadianceOcclusion" in ss,
            get: ss => ss.useRadianceOcclusion,
            set: (ss, ds) => {
              ss.useRadianceOcclusion = ds
            }
          },
          metadata: ds
        }, LJ, VJ), (0, bs.h)(ss, null, ld, {
          kind: "accessor",
          name: "unlit",
          static: !1,
          private: !1,
          access: {
            has: ss => "unlit" in ss,
            get: ss => ss.unlit,
            set: (ss, ds) => {
              ss.unlit = ds
            }
          },
          metadata: ds
        }, FJ, iJ), (0, bs.h)(ss, null, od, {
          kind: "accessor",
          name: "applyDecalMapAfterDetailMap",
          static: !1,
          private: !1,
          access: {
            has: ss => "applyDecalMapAfterDetailMap" in ss,
            get: ss => ss.applyDecalMapAfterDetailMap,
            set: (ss, ds) => {
              ss.applyDecalMapAfterDetailMap = ds
            }
          },
          metadata: ds
        }, OJ, pJ), ds && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ds
        })
      })(), ss.PBRMATERIAL_OPAQUE = ej.PBRMATERIAL_OPAQUE, ss.PBRMATERIAL_ALPHATEST = ej.PBRMATERIAL_ALPHATEST, ss.PBRMATERIAL_ALPHABLEND = ej.PBRMATERIAL_ALPHABLEND, ss.PBRMATERIAL_ALPHATESTANDBLEND = ej.PBRMATERIAL_ALPHATESTANDBLEND, ss.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = ej.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, ss
    })();
    const of = "KHR_materials_diffuse_transmission";

    function mf(ss, ds) {
      const xs = ds.subSurface;
      let fs = null;
      return xs.translucencyIntensityTexture ? fs = xs.translucencyIntensityTexture : xs.thicknessTexture && xs.useMaskFromThicknessTexture && (fs = xs.thicknessTexture), fs && !xs.useGltfStyleTextures ? (cs.d.Warn(`${ss}: Translucency intensity texture is not supported when useGltfStyleTextures = false. Ignoring for: ${ds.name}`, 1), null) : fs
    }
    class If {
      constructor(ss) {
        this.name = of, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, ds, xs) {
        const fs = [];
        if (xs instanceof lf && this._isExtensionEnabled(xs)) {
          const ds = mf(ss, xs);
          return ds && fs.push(ds), xs.subSurface.translucencyColorTexture && fs.push(xs.subSurface.translucencyColorTexture), fs
        }
        return fs
      }
      _isExtensionEnabled(ss) {
        if (ss.unlit) return !1;
        const ds = ss.subSurface;
        return !!ds.isTranslucencyEnabled && (!ss.unlit && !ds.useAlbedoToTintTranslucency && ds.useGltfStyleTextures && 1 === ds.volumeIndexOfRefraction && 0 === ds.minimumThickness && 0 === ds.maximumThickness)
      }
      postExportMaterialAsync(ss, ds, xs) {
        return new Promise((fs => {
          if (xs instanceof lf && this._isExtensionEnabled(xs)) {
            this._wasUsed = !0;
            const fs = xs.subSurface,
              Bs = mf(ss, xs),
              Gs = 0 == fs.translucencyIntensity ? void 0 : fs.translucencyIntensity,
              Ys = this._exporter._materialExporter.getTextureInfo(Bs) ?? void 0,
              Xs = !fs.translucencyColor || fs.translucencyColor.equalsFloats(1, 1, 1) ? void 0 : fs.translucencyColor.cGs(),
              rs = this._exporter._materialExporter.getTextureInfo(fs.translucencyColorTexture) ?? void 0,
              Es = {
                diffuseTransmissionFactor: Gs,
                diffuseTransmissionTexture: Ys,
                diffuseTransmissionColorFactor: Xs,
                diffuseTransmissionColorTexture: rs
              };
            (Ys || rs) && this._exporter._materialNeedsUVsSet.add(xs), ds.extensions = ds.extensions || {}, ds.extensions[of] = Es
          }
          fs(ds)
        }))
      }
    }
    let Qf = !1;

    function kf() {
      Qf || (Qf = !0, Ax.RegisterExtension(of, (ss => new If(ss))))
    }
    kf();
    const Pf = "KHR_materials_dispersion";
    class nf {
      constructor() {
        this.name = Pf, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(ss) {
        if (ss.unlit) return !1;
        const ds = ss.subSurface;
        return !(!ds.isRefractionEnabled && !ds.isDispersionEnabled)
      }
      postExportMaterialAsync(ss, ds, xs) {
        return new Promise((ss => {
          if (xs instanceof lf && this._isExtensionEnabled(xs)) {
            this._wasUsed = !0;
            const ss = {
              dispersion: xs.subSurface.dispersion
            };
            ds.extensions = ds.extensions || {}, ds.extensions[Pf] = ss
          }
          ss(ds)
        }))
      }
    }
    let Mf = !1;

    function tf() {
      Mf || (Mf = !0, Ax.RegisterExtension(Pf, (() => new nf)))
    }
    tf();
    const hf = "KHR_materials_emissive_strength";
    class Df {
      constructor() {
        this.name = hf, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAsync(ss, ds, xs) {
        return await new Promise((ss => {
          if (!(xs instanceof lf)) return ss(ds);
          const fs = xs.emissiveColor.scale(xs.emissiveIntensity),
            Bs = Math.max(...fs.cGs());
          if (Bs > 1) {
            ds.emissiveFactor = fs.scale(1 / Bs).cGs(), this._wasUsed = !0;
            const ss = {
              emissiveStrength: Bs
            };
            ds.extensions || (ds.extensions = {}), ds.extensions[hf] = ss
          } else ds.emissiveFactor = fs.cGs();
          return ss(ds)
        }))
      }
    }
    let sJ = !1;

    function jJ() {
      sJ || (sJ = !0, Ax.RegisterExtension(hf, (() => new Df)))
    }
    jJ();
    const dJ = "KHR_materials_ior";
    class xJ {
      constructor() {
        this.name = dJ, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(ss) {
        return !ss.unlit && (ss instanceof sd ? 1.5 != ss.specularIor : ss instanceof lf && (void 0 != ss.indexOfRefraction && 1.5 != ss.indexOfRefraction))
      }
      postExportMaterialAsync(ss, ds, xs) {
        return new Promise((ss => {
          if (xs instanceof lf && this._isExtensionEnabled(xs)) {
            this._wasUsed = !0;
            const ss = {
              ior: xs.indexOfRefraction
            };
            ds.extensions = ds.extensions || {}, ds.extensions[dJ] = ss
          } else if (xs instanceof sd && this._isExtensionEnabled(xs)) {
            this._wasUsed = !0;
            const ss = {
              ior: xs.specularIor
            };
            ds.extensions = ds.extensions || {}, ds.extensions[dJ] = ss
          }
          ss(ds)
        }))
      }
    }
    let fJ = !1;

    function JJ() {
      fJ || (fJ = !0, Ax.RegisterExtension(dJ, (() => new xJ)))
    }
    JJ();
    const BJ = "KHR_materials_iridescence";
    class GJ {
      constructor(ss) {
        this.name = BJ, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, ds, xs) {
        const fs = [];
        if (xs instanceof ej) {
          if (xs.iridescence.isEnabled) return xs.iridescence.texture && fs.push(xs.iridescence.texture), xs.iridescence.thicknessTexture && xs.iridescence.thicknessTexture !== xs.iridescence.texture && fs.push(xs.iridescence.thicknessTexture), fs
        } else if (xs instanceof sd && xs.thinFilmWeight > 0) return xs.thinFilmWeightTexture && fs.push(xs.thinFilmWeightTexture), xs.thinFilmThicknessTexture && xs.thinFilmThicknessTexture !== xs.thinFilmWeightTexture && fs.push(xs.thinFilmThicknessTexture), fs;
        return []
      }
      postExportMaterialAsync(ss, ds, xs) {
        return new Promise((ss => {
          if (xs instanceof ej) {
            if (!xs.iridescence.isEnabled) return void ss(ds);
            this._wasUsed = !0, ds.extensions = ds.extensions || {};
            const fs = this._exporter._materialExporter.getTextureInfo(xs.iridescence.texture),
              Bs = this._exporter._materialExporter.getTextureInfo(xs.iridescence.thicknessTexture),
              Gs = {
                iridescenceFactor: xs.iridescence.intensity,
                iridescenceIor: xs.iridescence.indexOfRefraction,
                iridescenceThicknessMinimum: xs.iridescence.minimumThickness,
                iridescenceThicknessMaximum: xs.iridescence.maximumThickness,
                iridescenceTexture: fs ?? void 0,
                iridescenceThicknessTexture: Bs ?? void 0
              };
            null === Gs.iridescenceTexture && null === Gs.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(xs), ds.extensions[BJ] = Gs
          } else if (xs instanceof sd) {
            if (xs.thinFilmWeight <= 0) return void ss(ds);
            this._wasUsed = !0, ds.extensions = ds.extensions || {};
            const fs = this._exporter._materialExporter.getTextureInfo(xs.thinFilmWeightTexture),
              Bs = this._exporter._materialExporter.getTextureInfo(xs.thinFilmThicknessTexture),
              Gs = {
                iridescenceFactor: xs.thinFilmWeight,
                iridescenceIor: xs.thinFilmIor,
                iridescenceThicknessMinimum: 1e3 * xs.thinFilmThicknessMin,
                iridescenceThicknessMaximum: 1e3 * xs.thinFilmThickness,
                iridescenceTexture: fs ?? void 0,
                iridescenceThicknessTexture: Bs ?? void 0
              };
            null === Gs.iridescenceTexture && null === Gs.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(xs), ds.extensions[BJ] = Gs
          }
          ss(ds)
        }))
      }
    }
    let YJ = !1;

    function XJ() {
      YJ || (YJ = !0, Ax.RegisterExtension(BJ, (ss => new GJ(ss))))
    }
    XJ();
    const rJ = "KHR_materials_sheen";
    class EJ {
      constructor(ss) {
        this.name = rJ, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, ds, xs) {
        return xs instanceof lf && xs.sheen.isEnabled && xs.sheen.texture ? [xs.sheen.texture] : []
      }
      async postExportMaterialAsync(ss, ds, xs) {
        return await new Promise((ss => {
          if (xs instanceof lf) {
            if (!xs.sheen.isEnabled) return void ss(ds);
            this._wasUsed = !0, null == ds.extensions && (ds.extensions = {});
            const fs = {
              sheenColorFactor: xs.sheen.color.cGs(),
              sheenRoughnessFactor: xs.sheen.roughness ?? 0
            };
            null === fs.sheenColorTexture && null === fs.sheenRoughnessTexture || this._exporter._materialNeedsUVsSet.add(xs), xs.sheen.texture && (fs.sheenColorTexture = this._exporter._materialExporter.getTextureInfo(xs.sheen.texture) ?? void 0), xs.sheen.textureRoughness && !xs.sheen.useRoughnessFromMainTexture ? fs.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(xs.sheen.textureRoughness) ?? void 0 : xs.sheen.texture && xs.sheen.useRoughnessFromMainTexture && (fs.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(xs.sheen.texture) ?? void 0), ds.extensions[rJ] = fs
          }
          ss(ds)
        }))
      }
    }
    let qJ = !1;

    function NJ() {
      qJ || (qJ = !0, Ax.RegisterExtension(rJ, (ss => new EJ(ss))))
    }
    NJ();
    const KJ = "KHR_materials_fuzz";

    function wJ(ss, ds) {
      const xs = new vs.i(ds.name, ds.x_());
      return xs._texture = ss, xs.coordinatesIndex = ds.coordinatesIndex, ds instanceof vs.i && (xs.uOffset = ds.uOffset, xs.vOffset = ds.vOffset, xs.uScale = ds.uScale, xs.vScale = ds.vScale, xs.wAng = ds.wAng), xs.wrapU = ds.wrapU, xs.wrapV = ds.wrapV, xs
    }
    class LJ {
      constructor(ss) {
        this.name = KJ, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = ss
      }
      dispose() {
        for (const ss of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[ss].dispose()
        }
        this._mergedTexturesMap = {};
        for (const ss of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[ss].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, ds, xs) {
        if (xs instanceof sd) {
          const ss = [];
          if (xs.fuzzWeight > 0) {
            xs.fuzzWeightTexture && ss.push(xs.fuzzWeightTexture);
            let ds = !1;
            if (xs.fuzzRoughnessTexture && (xs._useFuzzRoughnessFromTextureAlpha ? ss.push(xs.fuzzRoughnessTexture) : ds = !0), xs.fuzzColorTexture && !ds && ss.push(xs.fuzzColorTexture), ds) {
              const ds = function(ss) {
                const ds = ss.fuzzColorTexture,
                  xs = ds && ds.getInternalTexture() ? ds.getInternalTexture().uniqueId : "NoFuzzColor",
                  fs = ss.fuzzRoughnessTexture;
                return `FuzzColor_${xs}_FuzzRoughness_${fs&&fs.getInternalTexture()?fs.getInternalTexture().uniqueId:"NoFuzzRoughness"}`
              }(xs);
              if (!this._cachedInternalTexturesMap[ds]) {
                const ss = await async function(ss) {
                  const ds = ss.x_(),
                    xs = ss.fuzzColorTexture,
                    fs = ss.fuzzRoughnessTexture;
                  return xs || fs ? (await Yd("FuzzTexture", Ed(xs ? Xd(xs, 0) : rd(1), xs ? Xd(xs, 1) : rd(1), xs ? Xd(xs, 2) : rd(1), fs ? Xd(fs, ss._useFuzzRoughnessFromTextureAlpha ? 3 : 0) : rd(1)), ds)).getInternalTexture() : null
                }(xs);
                ss && (this._cachedInternalTexturesMap[ds] = ss)
              }
              this._cachedInternalTexturesMap[ds] && (xs.fuzzColorTexture && (this._mergedTexturesMap[xs.fuzzColorTexture.uniqueId] = wJ(this._cachedInternalTexturesMap[ds], xs.fuzzColorTexture), ss.push(this._mergedTexturesMap[xs.fuzzColorTexture.uniqueId])), xs.fuzzRoughnessTexture && (this._mergedTexturesMap[xs.fuzzRoughnessTexture.uniqueId] = wJ(this._cachedInternalTexturesMap[ds], xs.fuzzRoughnessTexture), ss.push(this._mergedTexturesMap[xs.fuzzRoughnessTexture.uniqueId])))
            }
          }
          return ss
        }
        return []
      }
      async postExportMaterialAsync(ss, ds, xs) {
        return await new Promise((ss => {
          if (xs instanceof sd) {
            if (0 == xs.fuzzWeight) return void ss(ds);
            this._wasUsed = !0, null == ds.extensions && (ds.extensions = {});
            const fs = {
              fuzzFactor: xs.fuzzWeight,
              fuzzColorFactor: xs.fuzzColor.cGs(),
              fuzzRoughnessFactor: xs.fuzzRoughness
            };
            let Bs, Gs;
            xs.fuzzWeightTexture && (fs.fuzzTexture = this._exporter._materialExporter.getTextureInfo(xs.fuzzWeightTexture) ?? void 0), xs.fuzzColorTexture && (Bs = this._mergedTexturesMap[xs.fuzzColorTexture.uniqueId] ? this._mergedTexturesMap[xs.fuzzColorTexture.uniqueId] : xs.fuzzColorTexture, fs.fuzzColorTexture = this._exporter._materialExporter.getTextureInfo(Bs) ?? void 0), xs.fuzzRoughnessTexture && (Gs = this._mergedTexturesMap[xs.fuzzRoughnessTexture.uniqueId] ? this._mergedTexturesMap[xs.fuzzRoughnessTexture.uniqueId] : xs.fuzzRoughnessTexture, fs.fuzzRoughnessTexture = this._exporter._materialExporter.getTextureInfo(Gs) ?? void 0), null === fs.fuzzColorTexture && null === fs.fuzzRoughnessTexture || this._exporter._materialNeedsUVsSet.add(xs), ds.extensions[KJ] = fs
          }
          ss(ds)
        }))
      }
    }
    let VJ = !1;

    function FJ() {
      VJ || (VJ = !0, Ax.RegisterExtension(KJ, (ss => new LJ(ss))))
    }
    FJ();
    const iJ = "KHR_materials_specular";
    class OJ {
      constructor(ss) {
        this.name = iJ, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, ds, xs) {
        const fs = [];
        return xs instanceof lf && this._isExtensionEnabled(xs) ? (xs.metallicReflectanceTexture && fs.push(xs.metallicReflectanceTexture), xs.reflectanceTexture && fs.push(xs.reflectanceTexture), fs) : fs
      }
      _isExtensionEnabled(ss) {
        return !ss.unlit && (void 0 != ss.metallicF0Factor && 1 != ss.metallicF0Factor || void 0 != ss.metallicReflectanceColor && !ss.metallicReflectanceColor.equalsFloats(1, 1, 1) || this._hasTexturesExtension(ss))
      }
      _hasTexturesExtension(ss) {
        return null != ss.metallicReflectanceTexture || null != ss.reflectanceTexture
      }
      postExportMaterialAsync(ss, ds, xs) {
        return new Promise((ss => {
          var fs;
          if (xs instanceof lf && this._isExtensionEnabled(xs)) {
            this._wasUsed = !0, ds.extensions = ds.extensions || {};
            const ss = this._exporter._materialExporter.getTextureInfo(xs.metallicReflectanceTexture) ?? void 0,
              fs = this._exporter._materialExporter.getTextureInfo(xs.reflectanceTexture) ?? void 0,
              Bs = {
                specularFactor: 1 == xs.metallicF0Factor ? void 0 : xs.metallicF0Factor,
                specularTexture: ss,
                specularColorFactor: xs.metallicReflectanceColor.equalsFloats(1, 1, 1) ? void 0 : xs.metallicReflectanceColor.cGs(),
                specularColorTexture: fs
              };
            this._hasTexturesExtension(xs) && this._exporter._materialNeedsUVsSet.add(xs), ds.extensions[iJ] = Bs
          } else if (xs instanceof sd) {
            ds.extensions = ds.extensions || {};
            const Bs = this._exporter._materialExporter.getTextureInfo(xs.specularWeightTexture) ?? void 0,
              Gs = this._exporter._materialExporter.getTextureInfo(xs.specularColorTexture) ?? void 0,
              Ys = 1 == xs.specularWeight ? void 0 : xs.specularWeight,
              Xs = xs.specularColor.equalsFloats(1, 1, 1) ? void 0 : xs.specularColor.cGs();
            if (!Gs && !Bs && void 0 === Ys && void 0 === Xs) return ss(ds);
            this._wasUsed = !0;
            const rs = {
                specularEdgeColorEnabled: !0
              },
              Es = {
                specularFactor: Ys,
                specularTexture: Bs,
                specularColorFactor: Xs,
                specularColorTexture: Gs,
                extensions: {}
              };
            Es.extensions.EXT_materials_specular_edge_color = rs, (fs = this._exporter._glTF).extensionsUsed || (fs.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("EXT_materials_specular_edge_color") && this._exporter._glTF.extensionsUsed.push("EXT_materials_specular_edge_color"), (Bs || Gs) && this._exporter._materialNeedsUVsSet.add(xs), ds.extensions[iJ] = Es
          }
          ss(ds)
        }))
      }
    }
    let pJ = !1;

    function uJ() {
      pJ || (pJ = !0, Ax.RegisterExtension(iJ, (ss => new OJ(ss))))
    }
    uJ();
    const gJ = "KHR_materials_transmission";
    class eJ {
      constructor(ss) {
        this.name = gJ, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, ds, xs) {
        const fs = [];
        if (xs instanceof lf) {
          if (this._isExtensionEnabled(xs)) return xs.subSurface.refractionIntensityTexture && xs.subSurface.useGltfStyleTextures && fs.push(xs.subSurface.refractionIntensityTexture), fs
        } else xs instanceof sd && (xs.transmissionWeight > 0 && xs.transmissionWeightTexture && (fs.push(xs.transmissionWeightTexture), xs.transmissionColorTexture && fs.push(xs.transmissionColorTexture)), xs.subsurfaceWeight > 0 && xs.subsurfaceWeightTexture && fs.push(xs.subsurfaceWeightTexture));
        return fs
      }
      _isExtensionEnabled(ss) {
        if (ss instanceof sd && !ss.unlit) return ss.transmissionWeight > 0 || ss.subsurfaceWeight > 0;
        if (ss instanceof lf && !ss.unlit) {
          const ds = ss.subSurface;
          return ds.isRefractionEnabled && void 0 != ds.refractionIntensity && 0 != ds.refractionIntensity || null != ds.refractionIntensityTexture && ds.useGltfStyleTextures
        }
        return !1
      }
      async postExportMaterialAsync(ss, ds, xs) {
        if (!this._isExtensionEnabled(xs)) return ds;
        if (xs instanceof lf) {
          this._wasUsed = !0;
          const fs = xs.subSurface,
            Bs = {
              transmissionFactor: 0 === fs.refractionIntensity ? void 0 : fs.refractionIntensity
            };
          if (fs.refractionIntensityTexture)
            if (fs.useGltfStyleTextures) {
              this._exporter._materialNeedsUVsSet.add(xs);
              const ss = this._exporter._materialExporter.getTextureInfo(fs.refractionIntensityTexture);
              ss && (Bs.transmissionTexture = ss)
            } else cs.d.Warn(`${ss}: Exporting a subsurface refraction intensity texture without \`useGltfStyleTextures\` is not supported`);
          ds.extensions || (ds.extensions = {}), ds.extensions[gJ] = Bs
        } else if (xs instanceof sd) {
          this._wasUsed = !0;
          const ss = {
            transmissionFactor: (1 - xs.transmissionWeight) * xs.subsurfaceWeight + xs.transmissionWeight
          };
          if (xs.transmissionWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(xs);
            const ds = this._exporter._materialExporter.getTextureInfo(xs.transmissionWeightTexture);
            ds && (ss.transmissionTexture = ds)
          } else if (xs.subsurfaceWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(xs);
            const ds = this._exporter._materialExporter.getTextureInfo(xs.subsurfaceWeightTexture);
            ds && (ss.transmissionTexture = ds)
          }
          if (0 == xs.transmissionDepth && (!xs.transmissionColor.equals(Ps.c.White()) || xs.transmissionColorTexture) && ds.pbrMetallicRoughness && (ds.pbrMetallicRoughness.baseColorFactor || (ds.pbrMetallicRoughness.baseColorFactor = [1, 1, 1, 1]), ds.pbrMetallicRoughness.baseColorFactor[0] *= xs.transmissionColor.r, ds.pbrMetallicRoughness.baseColorFactor[1] *= xs.transmissionColor.g, ds.pbrMetallicRoughness.baseColorFactor[2] *= xs.transmissionColor.b, xs.transmissionColorTexture && !ds.pbrMetallicRoughness.baseColorTexture)) {
            const ss = this._exporter._materialExporter.getTextureInfo(xs.transmissionColorTexture);
            ss && (ds.pbrMetallicRoughness.baseColorTexture = ss, this._exporter._materialNeedsUVsSet.add(xs))
          }
          ds.extensions || (ds.extensions = {}), ds.extensions[gJ] = ss
        }
        return ds
      }
    }
    let RJ = !1;

    function SJ() {
      RJ || (RJ = !0, Ax.RegisterExtension(gJ, (ss => new eJ(ss))))
    }
    SJ();
    var bJ = xs(43988);
    const WJ = "KHR_materials_unlit";
    class cJ {
      constructor() {
        this.name = WJ, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      get wasUsed() {
        return this._wasUsed
      }
      dispose() {}
      postExportMaterialAsync(ss, ds, xs) {
        return new Promise((ss => {
          let fs = !1;
          xs instanceof lf ? fs = xs.unlit : xs instanceof bJ.g && (fs = xs.disableLighting), fs && (this._wasUsed = !0, null == ds.extensions && (ds.extensions = {}), ds.extensions[WJ] = {}), ss(ds)
        }))
      }
    }
    let HJ = !1;

    function vJ() {
      HJ || (HJ = !0, Ax.RegisterExtension(WJ, (() => new cJ)))
    }
    vJ();
    const UJ = "KHR_materials_volume";
    class TJ {
      constructor(ss) {
        this.name = UJ, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, ds, xs) {
        const fs = [];
        if (xs instanceof lf) {
          if (this._isExtensionEnabled(xs)) return xs.subSurface.thicknessTexture && fs.push(xs.subSurface.thicknessTexture), fs
        } else xs instanceof sd && (xs.transmissionWeight > 0 || xs.subsurfaceWeight > 0) && xs.geometryThicknessTexture && fs.push(xs.geometryThicknessTexture);
        return fs
      }
      _isExtensionEnabled(ss) {
        if (ss.unlit) return !1;
        const ds = ss.subSurface;
        return !(!ds.isRefractionEnabled && !ds.isTranslucencyEnabled) && (void 0 != ds.maximumThickness && 0 != ds.maximumThickness || void 0 != ds.tintColorAtDistance && ds.tintColorAtDistance != Number.POSITIVE_INFINITY || void 0 != ds.tintColor && ds.tintColor != Ps.c.White() || this._hasTexturesExtension(ss))
      }
      _hasTexturesExtension(ss) {
        return null != ss.subSurface.thicknessTexture
      }
      postExportMaterialAsync(ss, ds, xs) {
        return new Promise((ss => {
          if (xs instanceof lf && this._isExtensionEnabled(xs)) {
            this._wasUsed = !0;
            const ss = xs.subSurface,
              fs = {
                thicknessFactor: 0 == ss.maximumThickness ? void 0 : ss.maximumThickness,
                thicknessTexture: this._exporter._materialExporter.getTextureInfo(ss.thicknessTexture) ?? void 0,
                attenuationDistance: ss.tintColorAtDistance == Number.POSITIVE_INFINITY ? void 0 : ss.tintColorAtDistance,
                attenuationColor: ss.tintColor.equalsFloats(1, 1, 1) ? void 0 : ss.tintColor.cGs()
              };
            this._hasTexturesExtension(xs) && this._exporter._materialNeedsUVsSet.add(xs), ds.extensions = ds.extensions || {}, ds.extensions[UJ] = fs
          } else if (xs instanceof sd) {
            const ss = xs.transmissionWeight > 0 && !xs.geometryThinWalled,
              fs = xs.subsurfaceWeight > 0 && !xs.geometryThinWalled;
            if (ss || fs) {
              this._wasUsed = !0;
              const Bs = xs.geometryThickness,
                Gs = this._exporter._materialExporter.getTextureInfo(xs.geometryThicknessTexture) ?? void 0;
              let Ys;
              Gs && this._exporter._materialNeedsUVsSet.add(xs);
              const Xs = Ps.c.White().cGs();
              if (ss && xs.transmissionDepth > 0) {
                const ss = 1 / xs.transmissionDepth;
                let ds = new as.o(-Math.log(xs.transmissionColor.r) * ss, -Math.log(xs.transmissionColor.g) * ss, -Math.log(xs.transmissionColor.b) * ss);
                const fs = new as.o(xs.transmissionScatter.r * ss, xs.transmissionScatter.g * ss, xs.transmissionScatter.b * ss),
                  Bs = ds.subtract(fs),
                  Gs = Math.min(Bs.x, Bs.y, Bs.z);
                Gs < 0 && (Bs.x = Bs.x - Gs, Bs.y = Bs.y - Gs, Bs.z = Bs.z - Gs), ds = Bs.add(fs);
                Ys = 1 / Math.max(ds.x, ds.y, ds.z), Xs[0] = Math.exp(-ds.x * Ys), Xs[1] = Math.exp(-ds.y * Ys), Xs[2] = Math.exp(-ds.z * Ys)
              } else Ys = Number.MAX_VALUE, Xs[0] = 1, Xs[1] = 1, Xs[2] = 1;
              let rs = 1;
              const Es = Ps.c.White().cGs();
              if (fs) {
                const ss = xs.subsurfaceRadius,
                  ds = xs.subsurfaceRadiusScale,
                  fs = new as.o(ds.r, ds.g, ds.b).multiplyByFloats(ss, ss, ss),
                  Bs = new as.o(1 / Math.max(fs.x, 1e-6), 1 / Math.max(fs.y, 1e-6), 1 / Math.max(fs.z, 1e-6));
                rs = 1 / Math.max(Bs.x, Bs.y, Bs.z), Es[0] = Math.exp(-Bs.x * rs), Es[1] = Math.exp(-Bs.y * rs), Es[2] = Math.exp(-Bs.z * rs)
              }
              const qs = (1 - xs.transmissionWeight) * xs.subsurfaceWeight,
                Ns = qs + xs.transmissionWeight,
                Ks = 1 / Math.max(Ns, 1e-6),
                ws = xs.transmissionWeight * Ks,
                Ls = qs * Ks,
                Vs = Xs.map(((ss, ds) => ss * ws + Es[ds] * Ls)),
                Fs = {
                  thicknessFactor: Bs,
                  thicknessTexture: Gs,
                  attenuationDistance: Ys * ws + rs * Ls,
                  attenuationColor: Vs
                };
              ds.extensions = ds.extensions || {}, ds.extensions[UJ] = Fs
            }
          }
          ss(ds)
        }))
      }
    }
    let yJ = !1;

    function ZJ() {
      yJ || (yJ = !0, Ax.RegisterExtension(UJ, (ss => new TJ(ss))))
    }
    ZJ();
    const CJ = "KHR_materials_volume_scatter";
    class AJ {
      constructor(ss) {
        this.name = CJ, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, ds, xs) {
        const fs = [];
        return xs instanceof sd && (xs.transmissionWeight > 0 && xs.transmissionScatterTexture && fs.push(xs.transmissionScatterTexture), xs.subsurfaceWeight > 0 && xs.subsurfaceColorTexture && fs.push(xs.subsurfaceColorTexture)), fs
      }
      _isExtensionEnabled(ss) {
        if (ss.unlit) return !1;
        const ds = ss.transmissionWeight > 0 && !ss.geometryThinWalled && ss.transmissionDepth > 0 && !ss.transmissionScatter.equals(Ps.c.Black()),
          xs = ss.subsurfaceWeight > 0 && !ss.geometryThinWalled;
        return !(!ds && !xs)
      }
      postExportMaterialAsync(ss, ds, xs) {
        return new Promise((ss => {
          if (xs instanceof sd && this._isExtensionEnabled(xs)) {
            this._wasUsed = !0;
            let ss = as.o.Zero(),
              fs = 0;
            if (xs.transmissionWeight > 0) {
              ss = function(ss) {
                const ds = new as.o(Math.sqrt(1 - ss.x), Math.sqrt(1 - ss.y), Math.sqrt(1 - ss.z)),
                  xs = new as.o(1, 1, 1),
                  fs = xs.subtract(ds),
                  Bs = xs.subtract(new as.o(.139, .139, .139).multiplyInPlace(ds)),
                  Gs = xs.add(new as.o(1.17, 1.17, 1.17).multiplyInPlace(ds));
                return fs.multiplyInPlace(Bs).divideInPlace(Gs)
              }(new as.o(xs.transmissionScatter.r, xs.transmissionScatter.g, xs.transmissionScatter.b)), fs = xs.transmissionScatterAnisotropy
            }
            const Bs = as.o.Zero();
            let Gs = 0;
            xs.subsurfaceWeight > 0 && (Bs.set(xs.subsurfaceColor.r, xs.subsurfaceColor.g, xs.subsurfaceColor.b), Gs = xs.subsurfaceScatterAnisotropy);
            const Ys = (1 - xs.transmissionWeight) * xs.subsurfaceWeight,
              Xs = Ys + xs.transmissionWeight,
              rs = 1 / Math.max(Xs, 1e-6),
              Es = xs.transmissionWeight * rs,
              qs = Ys * rs,
              Ns = {
                multiscatterColorFactor: ss.multiplyByFloats(Es, Es, Es).addInPlace(Bs.multiplyByFloats(qs, qs, qs)).cGs(),
                scatterAnisotropy: fs * Es + Gs * qs
              };
            if (xs.subsurfaceWeight > 0 && xs.subsurfaceColorTexture) {
              this._exporter._materialNeedsUVsSet.add(xs);
              const ss = this._exporter._materialExporter.getTextureInfo(xs.subsurfaceColorTexture);
              ss && (Ns.multiscatterColorTexture = ss)
            } else if (xs.transmissionWeight > 0 && xs.transmissionScatterTexture) {
              this._exporter._materialNeedsUVsSet.add(xs);
              const ss = this._exporter._materialExporter.getTextureInfo(xs.transmissionScatterTexture);
              ss && (Ns.multiscatterColorTexture = ss)
            }
            ds.extensions = ds.extensions || {}, ds.extensions[CJ] = Ns
          }
          ss(ds)
        }))
      }
    }
    let zJ = !1;

    function aJ() {
      zJ || (zJ = !0, Ax.RegisterExtension(CJ, (ss => new AJ(ss)), 101))
    }
    aJ();
    const lJ = "KHR_materials_diffuse_roughness";
    class oJ {
      constructor(ss) {
        this.name = lJ, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, ds, xs) {
        const fs = [];
        if (xs instanceof ej) {
          if (xs._baseDiffuseRoughness) return xs._baseDiffuseRoughnessTexture && fs.push(xs._baseDiffuseRoughnessTexture), fs
        } else if (xs instanceof sd && xs.baseDiffuseRoughness) return xs.baseDiffuseRoughnessTexture && fs.push(xs.baseDiffuseRoughnessTexture), fs;
        return []
      }
      postExportMaterialAsync(ss, ds, xs) {
        return new Promise((ss => {
          let fs = null,
            Bs = null;
          if (xs instanceof ej ? (fs = xs._baseDiffuseRoughness, Bs = xs._baseDiffuseRoughnessTexture) : xs instanceof sd && (fs = xs.baseDiffuseRoughness, Bs = xs.baseDiffuseRoughnessTexture), !fs) return void ss(ds);
          this._wasUsed = !0, ds.extensions = ds.extensions || {};
          const Gs = {
            diffuseRoughnessFactor: fs,
            diffuseRoughnessTexture: this._exporter._materialExporter.getTextureInfo(Bs) ?? void 0
          };
          null !== Gs.diffuseRoughnessTexture && this._exporter._materialNeedsUVsSet.add(xs), ds.extensions[lJ] = Gs, ss(ds)
        }))
      }
    }
    let mJ = !1;

    function IJ() {
      mJ || (mJ = !0, Ax.RegisterExtension(lJ, (ss => new oJ(ss))))
    }
    IJ();
    const QJ = "KHR_materials_openpbr";
    class kJ {
      constructor() {
        this.name = QJ, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportMaterialAsync(ss, ds, xs) {
        return new Promise((ss => {
          xs instanceof sd && (this._wasUsed = !0, ds.extensions = ds.extensions || {}, ds.extensions[QJ] = {}), ss(ds)
        }))
      }
    }
    let PJ = !1;

    function nJ() {
      PJ || (PJ = !0, Ax.RegisterExtension(QJ, (() => new kJ)))
    }
    nJ();
    const MJ = "KHR_texture_transform";
    class tJ {
      constructor() {
        this.name = MJ, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportTexture(ss, ds, xs) {
        if (xs.x_() || Sj.f.Warn(`${ss}: "scene" is not defined for Babylon texture ${xs.name}!`), (0 !== xs.uAng || 0 !== xs.vAng) && (Sj.f.Warn(`${ss}: Texture ${xs.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== xs.uRotationCenter || 0 !== xs.vRotationCenter)) return;
        const fs = {};
        let Bs = !1;
        if (0 === xs.uOffset && 0 === xs.vOffset || (fs.offset = [xs.uOffset, xs.vOffset], Bs = !0), 1 === xs.uScale && 1 === xs.vScale || (fs.scale = [xs.uScale, xs.vScale], Bs = !0), 0 !== xs.wAng) {
          if (0 !== xs.uRotationCenter || 0 !== xs.vRotationCenter) {
            if (xs.homogeneousRotationInUVTransform && xs.uScale !== xs.vScale) return void Sj.f.Warn(`${ss}: Texture ${xs.name} with homogenousRotationInUVTransform, non-uniform scaling, and non-zero rotation cannot be exported with ${MJ}.`);
            Sj.f.Warn(`${ss}: Texture ${xs.name} with non-origin rotation center will be exported using an adjusted offset with ${MJ}.`), fs.offset = function(ss) {
              const {
                uOffset: ds,
                vOffset: xs,
                uRotationCenter: fs,
                vRotationCenter: Bs,
                uScale: Gs,
                vScale: Ys,
                wAng: Xs
              } = ss, rs = Math.cos(Xs), Es = Math.sin(Xs), qs = fs * Gs, Ns = Bs * Ys;
              return [ds + (qs * (1 - rs) + Ns * Es), xs + (Ns * (1 - rs) - qs * Es)]
            }(xs)
          }
          fs.rotation = -xs.wAng, Bs = !0
        }
        0 !== xs.coordinatesIndex && (fs.texCoord = xs.coordinatesIndex, Bs = !0), Bs && (this._wasUsed = !0, ds.extensions || (ds.extensions = {}), ds.extensions[MJ] = fs)
      }
    }
    let hJ = !1;

    function DJ() {
      hJ || (hJ = !0, Ax.RegisterExtension(MJ, (() => new tJ)))
    }
    DJ();
    var sB = xs(43763);
    const jB = "KHR_texture_basisu";
    class dB {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(ss) {
        this.name = jB, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      postExportTexture(ss, ds) {
        const xs = this._exporter._textures[ds.index],
          fs = xs.source;
        if (void 0 === fs) return;
        const Bs = this._exporter._images[fs];
        "image/ktx2" === (Bs.mimeType || (0, sB.h)(Bs.uri)) && (xs.source = void 0, xs.extensions || (xs.extensions = {}), xs.extensions[jB] = {
          source: fs
        }, this._wasUsed = !0)
      }
    }
    let xB = !1;

    function fB() {
      xB || (xB = !0, Ax.RegisterExtension(jB, (ss => new dB(ss))))
    }
    fB();
    const JB = "EXT_texture_webp";
    class BB {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(ss) {
        this.name = JB, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      postExportTexture(ss, ds) {
        const xs = this._exporter._textures[ds.index],
          fs = xs.source;
        if (void 0 === fs) return;
        const Bs = this._exporter._images[fs];
        "image/webp" === (Bs.mimeType || (0, sB.h)(Bs.uri)) && (xs.source = void 0, xs.extensions || (xs.extensions = {}), xs.extensions[JB] = {
          source: fs
        }, this._wasUsed = !0)
      }
    }
    let GB = !1;

    function YB() {
      GB || (GB = !0, Ax.RegisterExtension(JB, (ss => new BB(ss))))
    }
    YB();
    const XB = "EXT_texture_avif";
    class rB {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(ss) {
        this.name = XB, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      postExportTexture(ss, ds) {
        const xs = this._exporter._textures[ds.index],
          fs = xs.source;
        if (void 0 === fs) return;
        const Bs = this._exporter._images[fs];
        "image/avif" === (Bs.mimeType || (0, sB.h)(Bs.uri)) && (xs.source = void 0, xs.extensions || (xs.extensions = {}), xs.extensions[XB] = {
          source: fs
        }, this._wasUsed = !0)
      }
    }
    let EB = !1;

    function qB() {
      EB || (EB = !0, Ax.RegisterExtension(XB, (ss => new rB(ss))))
    }
    qB();
    class NB {
      static CreateSTL(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
          Bs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Gs = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ys = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Xs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          rs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        const Es = function(ss, ds, xs) {
            const Bs = [3 * ss[xs], 3 * ss[xs + 1], 3 * ss[xs + 2]],
              Gs = [new fs.kK(ds[Bs[0]], ds[Bs[0] + 2], ds[Bs[0] + 1]), new fs.kK(ds[Bs[1]], ds[Bs[1] + 2], ds[Bs[1] + 1]), new fs.kK(ds[Bs[2]], ds[Bs[2] + 2], ds[Bs[2] + 1])],
              Ys = Gs[0].subtract(Gs[1]),
              Xs = Gs[2].subtract(Gs[1]);
            return {
              v: Gs,
              n: fs.kK.Cross(Xs, Ys).normalize()
            }
          },
          Ns = function(ss, ds, xs, fs) {
            return ds = Ks(ss, ds, xs.x, fs), ds = Ks(ss, ds, xs.y, fs), Ks(ss, ds, xs.z, fs)
          },
          Ks = function(ss, ds, xs, fs) {
            return ss.setFloat32(ds, xs, fs), ds + 4
          },
          Ls = function(ss) {
            if (Xs) {
              let ds = ss;
              ss instanceof ws.e && (ds = ss.VEs);
              const xs = ds.getVerticesData(qs.f.PositionKind, !0, !0);
              if (!xs) return [];
              const Bs = fs.kK.Zero();
              let Gs;
              for (Gs = 0; Gs < xs.length; Gs += 3) fs.kK.TransformCoordinatesFromFloatsToRef(xs[Gs], xs[Gs + 1], xs[Gs + 2], ss.computeWorldMatrix(!0), Bs).toArray(xs, Gs);
              return xs
            }
            return ss.getVerticesData(qs.f.PositionKind) || []
          };
        Xs && (Ys = !0);
        let Vs = "",
          Fs = 0,
          is = 0;
        if (Bs) {
          for (let xs = 0; xs < ss.length; xs++) {
            const ds = ss[xs].HGs();
            Fs += ds ? ds.length / 3 : 0
          }
          const ds = new ArrayBuffer(84 + 50 * Fs);
          Vs = new DataView(ds), is += 80, Vs.setUint32(is, Fs, Gs), is += 4
        } else rs || (Vs = "solid stlmesh\r\n");
        for (let fs = 0; fs < ss.length; fs++) {
          const ds = ss[fs];
          !Bs && rs && (Vs += "solid " + ds.name + "\r\n"), !Ys && ds instanceof Nx.e && ds.bakeCurrentTransformIntoVertices();
          const xs = Ls(ds),
            Xs = ds.HGs() || [];
          for (let ss = 0; ss < Xs.length; ss += 3) {
            const ds = Es(Xs, xs, ss);
            Bs ? (is = Ns(Vs, is, ds.n, Gs), is = Ns(Vs, is, ds.v[0], Gs), is = Ns(Vs, is, ds.v[1], Gs), is = Ns(Vs, is, ds.v[2], Gs), is += 2) : (Vs += "\tfacet normal " + ds.n.x + " " + ds.n.y + " " + ds.n.z + "\r\n", Vs += "\t\touter loop\r\n", Vs += "\t\t\tvertex " + ds.v[0].x + " " + ds.v[0].y + " " + ds.v[0].z + "\r\n", Vs += "\t\t\tvertex " + ds.v[1].x + " " + ds.v[1].y + " " + ds.v[1].z + "\r\n", Vs += "\t\t\tvertex " + ds.v[2].x + " " + ds.v[2].y + " " + ds.v[2].z + "\r\n", Vs += "\t\tendloop\r\n", Vs += "\tendfacet\r\n")
          }!Bs && rs && (Vs += "endsolid " + name + "\r\n")
        }
        if (Bs || rs || (Vs += "endsolid stlmesh"), ds) {
          const ss = document.createElement("a"),
            ds = new Blob([Vs], {
              type: "application/octet-stream"
            });
          ss.href = window.URL.createObjectURL(ds), ss.download = xs + ".stl", ss.click()
        }
        return Vs
      }
    }

    function KB(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
        fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Bs = [];
      for (let Gs = 0; Gs < ss.length / xs; Gs++) {
        const Ys = ss[Gs * xs] * (fs ? -1 : 1),
          Xs = ss[Gs * xs + 1],
          rs = ss[Gs * xs + 2];
        Bs.push(`(${Ys.toPrecision(ds.precision)}, ${Xs.toPrecision(ds.precision)}, ${rs.toPrecision(ds.precision)})`)
      }
      return Bs.join(", ")
    }

    function wB(ss, ds) {
      const xs = [];
      for (let fs = 0; fs < ss.length / 2; fs++) {
        const Bs = ss[2 * fs],
          Gs = ss[2 * fs + 1];
        xs.push(`(${Bs.toPrecision(ds.precision)}, ${(1-Gs).toPrecision(ds.precision)})`)
      }
      return xs.join(", ")
    }

    function LB(ss, ds, xs, fs) {
      const Bs = ss.getVerticesData(qs.f.PositionKind),
        Gs = ss.getVerticesData(qs.f.NormalKind);
      if (Bs && Gs) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${xs}"\n\t\tint[] faceVertexCounts = [${function(ss){const ds=ss.HGs()?.length?ss.getTotalIndices():ss.getTotalVertices();return Array(ds/3).fill(3).join(", ")}(ss)}]\n\t\tint[] faceVertexIndices = [${function(ss){const ds=ss.HGs(),xs=ds?.length??ss.getTotalVertices(),fs=[];if(null!==ds)for(let Bs=0;Bs<xs;Bs++)fs.push(ds[Bs]);else for(let Bs=0;Bs<xs;Bs++)fs.push(Bs);return fs.join(", ")}(ss)}]\n\t\tnormal3f[] normals = [${KB(Gs,ds,void 0,fs)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)\n\t\tpoint3f[] points = [${KB(Bs,ds,void 0,fs)}]\n        ${function(ss,ds){let xs="";for(let Bs=0;Bs<4;Bs++){const fs=Bs>0?Bs:"",Gs=ss.getVerticesData(qs.f.UVKind+(fs?fs+1:""));Gs&&(xs+=`\n\t\ttexCoord2f[] primvars:st${fs} = [${wB(Gs,ds)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)`)}const fs=ss.getVerticesData(qs.f.ColorKind);return fs&&(xs+=`\
      n\ tcolor3f[] primvars: displayColor = [$ {
        KB(fs, ds, fs.length / ss.getTotalVertices())
      }](\n\ t\ tinterpolation = "vertex"\
        n\ t\ t)`),xs}(ss,ds)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
    }

    function VB(ss, ds, xs, fs) {
      return `\n        def "Geometry"\n        {\n        ${LB(ss,ds,xs,fs)}\n        }\n        `
    }

    function FB(ss) {
      let ds = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      return ds += ss, fflate.strToU8(ds)
    }

    function iB(ss) {
      const ds = ss.m;
      return `( ${OB(ds,0)}, ${OB(ds,4)}, ${OB(ds,8)}, ${OB(ds,12)} )`
    }

    function OB(ss, ds) {
      return `(${ss[ds+0]}, ${ss[ds+1]}, ${ss[ds+2]}, ${ss[ds+3]})`
    }

    function pB(ss, ds) {
      const xs = "Object_" + ss.uniqueId,
        fs = iB(ds);
      return `def Xform "${xs}" (\n\tprepend references = @./geometries/Geometry_${ss.geometry.uniqueId}.usda@</Geometry>\n\tprepend apiSchemas = ["MaterialBindingAPI"]\n)\n{\n\tmatrix4d xformOp:transform = ${fs}\n\tuniform token[] xformOpOrder = ["xformOp:transform"]\t\n\n    rel material:binding = </Root/Materials/Material_${ss.material.uniqueId}>\n}\n\n`
    }

    function uB(ss) {
      switch (ss) {
        case Rs.b.TEXTURE_CLAMP_ADDRESSMODE:
          return "clamp";
        case Rs.b.TEXTURE_MIRROR_ADDRESSMODE:
          return "mirror";
        case Rs.b.TEXTURE_WRAP_ADDRESSMODE:
        default:
          return "repeat"
      }
    }

    function gB(ss) {
      return `(${ss.x}, ${ss.y})`
    }

    function eB(ss) {
      return `(${ss.r}, ${ss.g}, ${ss.b})`
    }

    function RB(ss) {
      return "image/jpeg" === ss || "image/png" === ss
    }

    function SB(ss, ds, xs, Bs, Gs, Ys) {
      const Xs = ss.getInternalTexture().uniqueId + "_" + ss.invertY,
        Es = ss.mimeType || (0, rs.e)(ss.getInternalTexture()?.url ?? ""),
        qs = RB(Es) ? Es : "image/png",
        Ns = "image/jpeg" === qs ? "jpg" : "png";
      Gs[Xs] = {
        texture: ss,
        mimeType: qs,
        ext: Ns
      };
      const Ks = ss.coordinatesIndex > 0 ? "st" + ss.coordinatesIndex : "st",
        ws = new fs.Vector2(ss.uScale, ss.vScale),
        Ls = new fs.Vector2(ss.uOffset, ss.vOffset),
        Vs = ss.wAng,
        Fs = Math.sin(Vs),
        is = Math.cos(Vs);
      return Ls.y = 1 - Ls.y - ws.y, Ls.x += Fs * ws.x, Ls.y += (1 - is) * ws.y, `\n    def Shader "PrimvarReader_${xs}"\n    {\n        uniform token info:id = "UsdPrimvarReader_float2"\n        float2 inputs:fallback = (0.0, 0.0)\n        token inputs:varname = "${Ks}"\n        float2 outputs:result\n    }\n\n    def Shader "Transform2d_${xs}"\n    {\n        uniform token info:id = "UsdTransform2d"\n        token inputs:in.connect = </Root/Materials/Material_${ds.uniqueId}/PrimvarReader_${xs}.outputs:result>\n        float inputs:rotation = ${(Vs*(180/Math.PI)).toFixed(Ys.precision)}\n        float2 inputs:scale = ${gB(ws)}\n        float2 inputs:translation = ${gB(Ls)}\n        float2 outputs:result\n    }\n\n    def Shader "Texture_${ss.uniqueId}_${xs}"\n    {\n        uniform token info:id = "UsdUVTexture"\n        asset inputs:file = @textures/Texture_${Xs}.${Ns}@\n        float2 inputs:st.connect = </Root/Materials/Material_${ds.uniqueId}/Transform2d_${xs}.outputs:result>\n        ${Bs?"float4 inputs:scale = "+function(ss){return`(${ss.r}, ${ss.g}, ${ss.b}, 1.0)`}(Bs):""}\n        token inputs:sourceColorSpace = "${ss.gammaSpace?"sRGB":"raw"}"\n        token inputs:wrapS = "${uB(ss.wrapU)}"\n        token inputs:wrapT = "${uB(ss.wrapV)}"\n        float outputs:r\n        float outputs:g\n        float outputs:b\n        float3 outputs:rgb\n        ${ds.needAlphaBlending()||ds.needAlphaTesting()?"float outputs:a":""}\n    }`
    }

    function bB(ss, ds, xs) {
      const fs = "\t\t\t",
        Bs = [],
        Gs = [],
        {
          diffuseMap: Ys,
          diffuse: Xs,
          alphaCutOff: rs,
          emissiveMap: Es,
          emissive: qs,
          normalMap: Ns,
          roughnessMap: Ks,
          roughnessChannel: ws,
          roughness: Ls,
          metalnessMap: Vs,
          metalnessChannel: is,
          metalness: Os,
          aoMap: ps,
          aoMapChannel: us,
          aoMapIntensity: gs,
          alphaMap: es,
          ior: Rs,
          clearCoatEnabled: Ss,
          clearCoat: bs,
          clearCoatMap: Ws,
          clearCoatRoughness: cs,
          clearCoatRoughnessMap: Hs
        } = function(ss) {
          const ds = {
            diffuseMap: null,
            diffuse: null,
            alphaCutOff: 0,
            emissiveMap: null,
            emissive: null,
            normalMap: null,
            roughnessMap: null,
            roughnessChannel: "a",
            roughness: 0,
            metalnessMap: null,
            metalnessChannel: "r",
            metalness: 0,
            aoMap: null,
            aoMapChannel: "rgb",
            aoMapIntensity: 0,
            alphaMap: null,
            ior: 1,
            clearCoatEnabled: !1,
            clearCoat: 0,
            clearCoatMap: null,
            clearCoatRoughness: 0,
            clearCoatRoughnessMap: null
          };
          return ss instanceof Xx.StandardMaterial ? {
            ...ds,
            diffuseMap: ss.diffuseTexture,
            diffuse: ss.diffuseColor,
            alphaCutOff: ss.alphaCutOff,
            emissiveMap: ss.emissiveTexture,
            emissive: ss.emissiveColor,
            roughness: 1,
            alphaMap: ss.opacityTexture
          } : ss instanceof ej ? {
            ...ds,
            diffuseMap: ss._albedoTexture,
            diffuse: ss._albedoColor,
            alphaCutOff: ss._alphaCutOff,
            emissiveMap: ss._emissiveTexture,
            emissive: ss._emissiveColor,
            normalMap: ss._bumpTexture,
            roughnessMap: ss._metallicTexture,
            roughnessChannel: ss._useRoughnessFromMetallicTextureAlpha ? "a" : "g",
            roughness: ss._roughness ?? 1,
            metalnessMap: ss._metallicTexture,
            metalnessChannel: ss._useMetallnessFromMetallicTextureBlue ? "b" : "r",
            metalness: ss._metallic ?? 0,
            aoMap: ss._ambientTexture,
            aoMapChannel: ss._useAmbientInGrayScale ? "r" : "rgb",
            aoMapIntensity: ss._ambientTextureStrength,
            alphaMap: ss._opacityTexture,
            ior: ss.subSurface.indexOfRefraction,
            clearCoatEnabled: ss.clearCoat.isEnabled,
            clearCoat: ss.clearCoat.intensity,
            clearCoatMap: ss.clearCoat.texture,
            clearCoatRoughness: ss.clearCoat.roughness,
            clearCoatRoughnessMap: ss.clearCoat.useRoughnessFromMainTexture ? ss.clearCoat.texture : ss.clearCoat.textureRoughness
          } : ds
        }(ss);
      return null !== Ys ? (Bs.push(`${fs}color3f inputs:diffuseColor.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Ys.uniqueId}_diffuse.outputs:rgb>`), ss.needAlphaBlending() ? Bs.push(`${fs}float inputs:opacity.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Ys.uniqueId}_diffuse.outputs:a>`) : ss.needAlphaTesting() && (Bs.push(`${fs}float inputs:opacity.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Ys.uniqueId}_diffuse.outputs:a>`), Bs.push(`${fs}float inputs:opacityThreshold = ${rs}`)), Gs.push(SB(Ys, ss, "diffuse", Xs, ds, xs))) : Bs.push(`${fs}color3f inputs:diffuseColor = ${eB(Xs||Fs.Color3.White())}`), null !== Es ? (Bs.push(`${fs}color3f inputs:emissiveColor.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Es.uniqueId}_emissive.outputs:rgb>`), Gs.push(SB(Es, ss, "emissive", qs, ds, xs))) : qs && qs.toLuminance() > 0 && Bs.push(`${fs}color3f inputs:emissiveColor = ${eB(qs)}`), null !== Ns && (Bs.push(`${fs}normal3f inputs:normal.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Ns.uniqueId}_normal.outputs:rgb>`), Gs.push(SB(Ns, ss, "normal", null, ds, xs))), null !== ps && (Bs.push(`${fs}float inputs:occlusion.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${ps.uniqueId}_occlusion.outputs:${us}>`), Gs.push(SB(ps, ss, "occlusion", new Fs.Color3(gs, gs, gs), ds, xs))), null !== Ks ? (Bs.push(`${fs}float inputs:roughness.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Ks.uniqueId}_roughness.outputs:${ws}>`), Gs.push(SB(Ks, ss, "roughness", new Fs.Color3(Ls, Ls, Ls), ds, xs))) : Bs.push(`${fs}float inputs:roughness = ${Ls}`), null !== Vs ? (Bs.push(`${fs}float inputs:metallic.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Vs.uniqueId}_metallic.outputs:${is}>`), Gs.push(SB(Vs, ss, "metallic", new Fs.Color3(Os, Os, Os), ds, xs))) : Bs.push(`${fs}float inputs:metallic = ${Os}`), null !== es ? (Bs.push(`${fs}float inputs:opacity.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${es.uniqueId}_opacity.outputs:r>`), Bs.push(`${fs}float inputs:opacityThreshold = 0.0001`), Gs.push(SB(es, ss, "opacity", null, ds, xs))) : Bs.push(`${fs}float inputs:opacity = ${ss.alpha}`), Ss && (null !== Ws ? (Bs.push(`${fs}float inputs:clearcoat.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Ws.uniqueId}_clearcoat.outputs:r>`), Gs.push(SB(Ws, ss, "clearcoat", new Fs.Color3(bs, bs, bs), ds, xs))) : Bs.push(`${fs}float inputs:clearcoat = ${bs}`), null !== Hs ? (Bs.push(`${fs}float inputs:clearcoatRoughness.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Hs.uniqueId}_clearcoatRoughness.outputs:g>`), Gs.push(SB(Hs, ss, "clearcoatRoughness", new Fs.Color3(cs, cs, cs), ds, xs))) : Bs.push(`${fs}float inputs:clearcoatRoughness = ${cs}`)), Bs.push(`${fs}float inputs:ior = ${Rs}`), `\n\tdef Material "Material_${ss.uniqueId}"\n\t{\n\t\tdef Shader "PreviewSurface"\n\t\t{\n\t\t\tuniform token info:id = "UsdPreviewSurface"\n${Bs.join("\n")}\n\t\t\tint inputs:useSpecularWorkflow = 0\n\t\t\ttoken outputs:surface\n\t\t}\n\n\t\ttoken outputs:surface.connect = </Root/Materials/Material_${ss.uniqueId}/PreviewSurface.outputs:surface>\n\n${Gs.join("\n")}\n\n\t}\n`
    }

    function WB(ss) {
      ss.computeWorldMatrix(!0);
      const ds = ss.getWorldMatrix().clone(),
        xs = ss.x_().useRightHandedSystem;
      let fs = ss.material?._getEffectiveOrientation(ss) ?? ss.sideOrientation,
        Ys = !xs,
        Xs = ss.parent;
      for (; Xs;) {
        if (Ad(Xs, xs) && null === Xs.parent) {
          xs || (ds.multiplyToRef(Xs.getWorldMatrix().invert(), ds), fs = fs === Gs.d.ClockWiseSideOrientation ? Gs.d.CounterClockWiseSideOrientation : Gs.d.ClockWiseSideOrientation), Ys = !1;
          break
        }
        Xs = Xs.parent
      }
      return ds.determinant() < 0 && Bs.Tools.Warn(`Mesh ${ss.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
        matrix: ds,
        windingOrder: fs === Gs.d.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
        convertToRightHanded: Ys
      }
    }
    async function cB(ss, ds, xs) {
      const Gs = {
        fflateUrl: "https://unpkg.com/fflate@0.8.2",
        includeAnchoringProperties: !0,
        anchoringType: "plane",
        planeAnchoringAlignment: "horizontal",
        modelFileName: "model.usda",
        precision: 5,
        exportCamera: !1,
        cameraSensorWidth: 35,
        ...ds
      };
      "undefined" === typeof fflate && await Bs.Tools.LoadScriptAsync(Gs.fflateUrl);
      const Ys = {};
      Ys[Gs.modelFileName] = null;
      let Xs = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      Xs += function(ss) {
        return `def Xform "Root"\n    {\n        def Scope "Scenes" (\n            kind = "sceneLibrary"\n        )\n        {\n            def Xform "Scene" (\n                customData = {\n                    bool preliminary_collidesWithEnvironment = 0\n                    string sceneName = "Scene"\n                }\n                sceneName = "Scene"\n            )\n            {${!0===ss.includeAnchoringProperties?`\n\t\ttoken preliminary:anchoring:type = "${ss.anchoringType}"\n\t\ttoken preliminary:planeAnchoring:alignment = "${ss.planeAnchoringAlignment}"`:""}\n            `
      }(Gs);
      const rs = {};
      for (const fs of ss.meshes) {
        if (0 === fs.getTotalVertices()) continue;
        const ss = fs,
          ds = ss.geometry,
          Es = ss.material;
        if (!Es || !ds || xs && !xs(ss)) continue;
        if (-1 !== ["StandardMaterial", "PBRMaterial", "PBRMetallicRoughnessMaterial"].indexOf(Es.getClassName())) {
          const xs = "geometries/Geometry_" + ds.uniqueId + ".usda",
            {
              matrix: fs,
              windingOrder: Bs,
              convertToRightHanded: qs
            } = WB(ss);
          if (!(xs in Ys)) {
            const ss = VB(ds, Gs, Bs, qs);
            Ys[xs] = FB(ss)
          }
          Es.uniqueId in rs || (rs[Es.uniqueId] = Es), Xs += pB(ss, fs)
        } else Bs.Tools.Warn("USDZExportAsync does not support this material type: " + Es.getClassName())
      }
      ss.activeCamera && Gs.exportCamera && (Xs += function(ss, ds) {
        const xs = "Camera_" + ss.uniqueId,
          Bs = iB(fs.Matrix.RotationY(Math.PI).multiply(ss.getWorldMatrix()));
        if (ss.mode === Rs.b.ORTHOGRAPHIC_CAMERA) return `def Camera "${xs}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${Bs}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${ss.minZ.toPrecision(ds.precision)}, ${ss.maxZ.toPrecision(ds.precision)})\n\t\t\tfloat horizontalAperture = ${(10*(Math.abs(ss.orthoLeft||1)+Math.abs(ss.orthoRight||1))).toPrecision(ds.precision)}\n\t\t\tfloat verticalAperture = ${(10*(Math.abs(ss.orthoTop||1)+Math.abs(ss.orthoBottom||1))).toPrecision(ds.precision)}\n\t\t\ttoken projection = "orthographic"\n\t\t}\n\t\n\t`;
        {
          const fs = ss.IK().getAspectRatio(ss),
            Gs = ds.cameraSensorWidth || 35;
          return `def Camera "${xs}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${Bs}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${ss.minZ.toPrecision(ds.precision)}, ${ss.maxZ.toPrecision(ds.precision)})\n\t\t\tfloat focalLength = ${(Gs/(2*Math.tan(.5*ss.fov))).toPrecision(ds.precision)}\n            token projection = "perspective"\n\t\t\tfloat horizontalAperture = ${(Gs*fs).toPrecision(ds.precision)}\n\t\t\tfloat verticalAperture = ${(Gs/fs).toPrecision(ds.precision)}            \n\t\t}\n\t\n\t`
        }
      }(ss.activeCamera, Gs)), Xs += "\n            }\n        }";
      const Es = {};
      Xs += function(ss, ds, xs) {
        const fs = [];
        for (const Bs in ss) {
          const Gs = ss[Bs];
          fs.push(bB(Gs, ds, xs))
        }
        return `\n    def "Materials"\n{\n${fs.join("")}\n}\n\n`
      }(rs, Es, Gs), Xs += "\n    }", Ys[Gs.modelFileName] = fflate.strToU8(Xs);
      for (const fs in Es) {
        const {
          texture: ss,
          ext: ds,
          mimeType: xs
        } = Es[fs], Bs = await Od(ss);
        if (Bs && RB(Bs.mimeType) && Bs.mimeType === xs) Ys[`textures/Texture_${fs}.${ds}`] = new Uint8Array(Bs.data);
        else {
          const Bs = ss.getSize(),
            Gs = await (0, us.e)(ss),
            Xs = await Ss.DumpTools.DumpDataAsync(Bs.width, Bs.height, Gs, xs, void 0, !1, !0);
          Ys[`textures/Texture_${fs}.${ds}`] = new Uint8Array(Xs).slice()
        }
      }
      let qs = 0;
      for (const fs in Ys) {
        const ss = Ys[fs];
        if (!ss) continue;
        qs += 34 + fs.length;
        const ds = 63 & qs;
        if (4 !== ds) {
          const xs = new Uint8Array(64 - ds);
          Ys[fs] = [ss, {
            extra: {
              12345: xs
            }
          }]
        }
        qs = ss.length
      }
      return fflate.zipSync(Ys, {
        level: 0
      })
    }
    var HB = xs(44821);
    class vB {
      static Export(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          xs = arguments.length > 2 ? arguments[2] : void 0;
        if (!ss || 0 === ss.bones.length) throw new Error("Invalid or empty skeleton provided");
        let fs = ds;
        ds && 0 !== ds.length || (fs = ss.animations.map((ss => ss.name)));
        let Bs = null;
        for (const Es of fs) {
          const ds = ss.getAnimationRange(Es);
          ds && (Bs = Bs ? new HB.e("animation-range", Math.min(Bs.from, ds.from), Math.max(Bs.to, ds.to)) : ds)
        }
        if (!Bs && (ss.animations.length > 0 && (Bs = ss.getAnimationRange(ss.animations[0].name)), !Bs)) throw new Error("No animation range found in skeleton");
        const Gs = xs || 1 / (ss.animations[0]?.framePerSecond || 30),
          Ys = this._BuildBoneHierarchy(ss, fs);
        let Xs = 0;
        for (const Es of Ys) Es.positionKeys.length > 0 && (Xs = Math.max(Xs, Es.positionKeys.length)), Es.rotationKeys.length > 0 && (Xs = Math.max(Xs, Es.rotationKeys.length));
        0 === Xs && (Xs = Math.floor((Bs.to - Bs.from) / Gs) + 1);
        let rs = "";
        return rs += "HIERARCHY\n", rs += this._ExportHierarchy(Ys, 0), rs += "MOTION\n", rs += `Frames: ${Xs}\n`, rs += `Frame Time: ${Gs.toFixed(6)}\n`, rs += this._ExportMotionData(Ys, Xs, 0, fs), rs
      }
      static _BuildBoneHierarchy(ss, ds) {
        const xs = new Map,
          fs = [];
        for (const Bs of ss.bones) {
          const ss = {
            bone: Bs,
            children: [],
            hasPositionChannels: !1,
            hasRotationChannels: !1,
            positionKeys: [],
            rotationKeys: []
          };
          xs.set(Bs, ss)
        }
        for (const Bs of ss.bones) {
          const ss = xs.get(Bs);
          if (Bs.animations.length > 0)
            for (const xs of Bs.animations) ds.includes(xs.name) && ("position" === xs.targetProperty ? (ss.hasPositionChannels = !0, ss.positionKeys.push(...xs.getKeys())) : "rotationQuaternion" === xs.targetProperty && (ss.hasRotationChannels = !0, ss.rotationKeys.push(...xs.getKeys())));
          if (Bs.getParent()) {
            const ds = xs.get(Bs.getParent());
            ds && ds.children.push(ss)
          } else fs.push(ss)
        }
        return fs
      }
      static _ExportHierarchy(ss, ds) {
        let xs = "";
        const fs = "    ".repeat(ds);
        for (const Bs of ss) {
          const ss = Bs.bone;
          if (this._IsEndSite(Bs)) {
            xs += `${fs}End Site\n`, xs += `${fs}{\n`;
            const ds = this._GetBoneOffset(ss);
            xs += `${fs}    OFFSET ${ds.x.toFixed(6)} ${ds.y.toFixed(6)} ${ds.z.toFixed(6)}\n`, xs += `${fs}}\n`
          } else {
            xs += `${0===ds?"ROOT":`${fs}JOINT`} ${ss.name}\n`, xs += `${fs}{\n`;
            const Gs = this._GetBoneOffset(ss);
            xs += `${fs}    OFFSET ${Gs.x.toFixed(6)} ${Gs.y.toFixed(6)} ${Gs.z.toFixed(6)}\n`;
            const Ys = [];
            Bs.hasPositionChannels && Ys.push("Xposition", "Yposition", "Zposition"), Bs.hasRotationChannels && Ys.push("Zrotation", "Xrotation", "Yrotation"), Ys.length > 0 && (xs += `${fs}    CHANNELS ${Ys.length} ${Ys.join(" ")}\n`), Bs.children.length > 0 && (xs += this._ExportHierarchy(Bs.children, ds + 1)), xs += `${fs}}\n`
          }
        }
        return xs
      }
      static _IsEndSite(ss) {
        return 0 === ss.children.length
      }
      static _GetBoneOffset(ss) {
        try {
          if (!ss.getParent()) return ss.getRestMatrix().getTranslation();
          return ss.getLocalMatrix().getTranslation()
        } catch (ds) {
          return fs.kK.Zero()
        }
      }
      static _ExportMotionData(ss, ds, xs, fs) {
        let Bs = "";
        for (let Gs = 0; Gs < ds; Gs++) {
          const ds = [];
          this._CollectFrameValues(ss, Gs + xs, ds, fs), Bs += ds.map((ss => ss.toFixed(6))).join(" ") + "\n"
        }
        return Bs
      }
      static _CollectFrameValues(ss, ds, xs, fs) {
        for (const Bs of ss)
          if (!this._IsEndSite(Bs)) {
            if (Bs.hasPositionChannels) {
              const ss = this._GetPositionAtFrameIndex(Bs.positionKeys, ds);
              xs.push(ss.x, ss.y, ss.z)
            }
            if (Bs.hasRotationChannels) {
              const ss = this._GetRotationAtFrameIndex(Bs.rotationKeys, ds),
                fs = this._QuaternionToEuler(ss);
              xs.push(fs.z, fs.x, fs.y)
            }
            Bs.children.length > 0 && this._CollectFrameValues(Bs.children, ds, xs, fs)
          }
      }
      static _GetPositionAtFrameIndex(ss, ds) {
        if (0 === ss.length) return fs.kK.Zero();
        return ss[Math.max(0, Math.min(ds, ss.length - 1))].value.clone()
      }
      static _GetRotationAtFrameIndex(ss, ds) {
        if (0 === ss.length) return fs.Quaternion.Identity();
        return ss[Math.max(0, Math.min(ds, ss.length - 1))].value.clone()
      }
      static _QuaternionToEuler(ss) {
        const ds = new fs.Matrix;
        ss.toRotationMatrix(ds);
        const xs = ds.m;
        let Gs, Ys, Xs;
        const rs = Math.sqrt(xs[0] * xs[0] + xs[1] * xs[1]);
        return rs > Zd.b ? (Gs = Math.atan2(xs[6], xs[10]), Ys = Math.atan2(-xs[2], rs), Xs = Math.atan2(xs[1], xs[0])) : (Gs = Math.atan2(-xs[9], xs[5]), Ys = Math.atan2(-xs[2], rs), Xs = 0), new fs.kK(Bs.Tools.ToDegrees(Gs), Bs.Tools.ToDegrees(Ys), Bs.Tools.ToDegrees(Xs))
      }
    }

    function UB(ss) {
      return "string" === typeof ss?.name
    }
    const TB = Symbol("__xml:meta$__"),
      yB = Symbol("__xml:name$__");

    function ZB(ss, ds) {
      Object.prototype.hasOwnProperty.call(ss.metadata, TB) || (ss.metadata[TB] = []), ss.metadata[TB].push(ds)
    }

    function CB(ss) {
      return (ds, xs) => {
        ds[yB] = ss
      }
    }

    function AB() {
      return (ss, ds) => ZB(ds, {
        kind: "none",
        prop: String(ds.name),
        ignore: !0
      })
    }

    function zB(ss) {
      return (ds, xs) => ZB(xs, {
        kind: "attr",
        prop: String(xs.name),
        ...ss
      })
    }

    function aB(ss) {
      return (ds, xs) => ZB(xs, {
        kind: "elem",
        prop: String(xs.name),
        ...ss
      })
    }

    function lB(ss) {
      const ds = "function" === typeof ss ? ss : ss?.constructor,
        xs = ds?.[Symbol.metadata];
      if (!xs) return [];
      const fs = [];
      let Bs = xs;
      for (; Bs;) Object.prototype.hasOwnProperty.call(Bs, TB) && fs.push(...Bs[TB]), Bs = Object.getPrototypeOf(Bs);
      return fs
    }

    function oB(ss) {
      const ds = ss?.constructor?.[yB];
      return ds || void 0
    }

    function mB(ss) {
      return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(ss)
    }

    function IB(ss) {
      if (UB(ss)) return ss;
      const ds = (ss ?? "").trim();
      if (!ds) return {
        name: ""
      };
      const xs = ds.indexOf(":");
      if (-1 === xs) return {
        name: ds
      };
      if (-1 !== ds.indexOf(":", xs + 1)) return {
        name: ds
      };
      const fs = ds.slice(0, xs),
        Bs = ds.slice(xs + 1);
      return mB(fs) && mB(Bs) ? {
        ns: fs,
        name: Bs
      } : {
        name: ds
      }
    }

    function QB(ss, ds) {
      return ds ? `${ds}:${ss}` : ss
    }
    const kB = Object.freeze({
        eps: 1e-6,
        maxDecimalsCap: 15,
        trimTrailingZeros: !0,
        allowScientific: !1,
        snapNearZero: !0
      }),
      PB = Object.freeze({
        number: kB
      });

    function nB(ss) {
      const ds = ss?.eps ?? kB.eps;
      return {
        eps: ds,
        maxDecimalsCap: ss?.maxDecimalsCap ?? kB.maxDecimalsCap,
        trimTrailingZeros: ss?.trimTrailingZeros ?? kB.trimTrailingZeros,
        fixedDecimals: ss?.fixedDecimals,
        allowScientific: ss?.allowScientific ?? kB.allowScientific,
        snapNearZero: ss?.snapNearZero ?? kB.snapNearZero,
        zeroThreshold: ss?.zeroThreshold ?? ds,
        perAttributeEps: ss?.perAttributeEps
      }
    }

    function MB(ss) {
      return {
        number: nB(ss?.number)
      }
    }
    class tB {
      constructor(ss) {
        if (this.o = ss, this._o = ss.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
      }
      toString(ss) {
        if (!Number.isFinite(ss)) throw new Error(`Cannot format non-finite number: ${ss}`);
        const ds = this._o,
          xs = this._clampInt(ds.maxDecimalsCap ?? 15, 0, 20),
          fs = ds.trimTrailingZeros ?? !0,
          Bs = ds.snapNearZero ?? !0,
          Gs = ds.zeroThreshold ?? ds.eps,
          Ys = 1 / ds.eps;
        let Xs, rs = Math.round(ss * Ys) / Ys;
        if (Object.is(rs, -0) && (rs = 0), Bs && Math.abs(rs) <= Gs && (rs = 0), Xs = void 0 !== ds.fixedDecimals ? this._clampInt(ds.fixedDecimals, 0, xs) : this._clampInt(Math.ceil(-Math.log10(ds.eps)), 0, xs), ds.allowScientific, 0 === Xs) return String(Math.trunc(rs));
        let Es = rs.toFixed(Xs);
        if (fs && void 0 === ds.fixedDecimals && (Es = Es.replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "").replace(/\.$/, "")), /[eE]/.test(Es)) throw new Error(`Scientific notation not allowed in XML output: ${Es}`);
        return Es
      }
      _clampInt(ss, ds, xs) {
        return Number.isFinite(ss) ? (ss = Math.trunc(ss), Math.max(ds, Math.min(xs, ss))) : ds
      }
    }

    function hB(ss) {
      return ss instanceof Date
    }

    function DB(ss) {
      return "string" === typeof ss
    }

    function sG(ss) {
      return "string" === typeof ss || "number" === typeof ss || "boolean" === typeof ss || "bigint" === typeof ss || hB(ss)
    }

    function jG(ss) {
      return "number" === typeof ss || "boolean" === typeof ss || "bigint" === typeof ss || hB(ss)
    }
    class dG {
      constructor(ss, ds) {
        this._ns = new Map, this._prefixCount = 0, this._builder = ss, this._format = MB(ds), this._nFmt = new tB(this._format)
      }
      withNamespace() {
        for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
        for (const fs of ds) this._assignNamespace(fs);
        return this
      }
      serialize(ss, ds) {
        if (!(ds = ds ?? oB(ss))) throw new Error("can not find name for given object");
        const xs = IB(ds);
        xs.ns && this._assignNamespace(xs.ns, "xmlns"), this._gatherNamespaces(ss, new WeakSet);
        const fs = this._builder.ele(null, xs.name);
        for (const [Bs, Gs] of Array.from(this._ns.entries())) fs.att("xmlns", Gs, Bs);
        this._writeObjectContent(fs, ss, (new WeakSet).add(ss)), this._builder.end()
      }
      _writeObject(ss, ds, xs) {
        if (xs.has(ds)) return;
        if (xs.add(ds), Array.isArray(ds)) {
          for (const fs of ds) jG(fs) || (DB(fs) ? this._builder.text(fs) : this._writeObject(ss, fs, xs));
          return
        }
        const fs = oB(ds);
        if (!fs) return;
        const Bs = IB(fs),
          Gs = this._getPrefix(Bs),
          Ys = QB(Bs.name, Gs);
        ss.ele(null, Ys), this._writeObjectContent(ss, ds, xs), this._builder.end()
      }
      _getPrefix(ss) {
        if (ss.ns) {
          const ds = this._ns.get(ss.ns.toLowerCase());
          if ("xmlns" !== ds) return ds
        }
      }
      _writeObjectContent(ss, ds, xs) {
        const fs = lB(ds) ?? [],
          Bs = new Map;
        for (const Ys of fs) {
          const ss = Bs.get(Ys.prop) ?? [];
          ss.push(Ys), Bs.set(Ys.prop, ss)
        }
        const Gs = Object.keys(ds).sort(((ss, ds) => {
          const xs = (Bs.get(ss) ?? []).some((ss => "attr" === ss.kind));
          return xs === (Bs.get(ds) ?? []).some((ss => "attr" === ss.kind)) ? 0 : xs ? -1 : 1
        }));
        for (const Ys of Gs) {
          const fs = ds[Ys];
          if (null === fs || void 0 === fs) continue;
          const Gs = Bs.get(Ys);
          if (Gs) {
            if (Gs.some((ss => !0 === ss.ignore || "none" === ss.kind))) continue;
            for (const ds of Gs) {
              const xs = ds.name ?? ds.prop.toLowerCase();
              if (xs) switch (ds.kind) {
                case "attr": {
                  let Bs = null;
                  if ("number" === typeof fs && this._nFmt && (Bs = this._nFmt.toString(fs)), ds.formatter) {
                    Bs = new ds.formatter(this._format).toString(fs)
                  }
                  if (Bs = Bs ?? fs.toString(), Bs) {
                    const ds = IB(xs),
                      fs = this._getPrefix(ds),
                      Gs = QB(ds.name, fs);
                    ss.att(null, Gs, Bs)
                  }
                  break
                }
              }
            }
          } else jG(fs) || (DB(fs) ? this._builder.text(fs) : this._writeObject(ss, fs, xs))
        }
      }
      _gatherNamespaces(ss, ds) {
        if (ds.has(ss)) return;
        if (ds.add(ss), Array.isArray(ss)) {
          for (const xs of ss) sG(xs) || this._gatherNamespaces(xs, ds);
          return
        }
        const xs = oB(ss);
        xs && this._assignNamespace(xs);
        const fs = lB(ss) ?? [],
          Bs = new Map;
        for (const Ys of fs) {
          const ss = Bs.get(Ys.prop) ?? [];
          ss.push(Ys), Bs.set(Ys.prop, ss)
        }
        const Gs = [];
        for (const Ys of Object.keys(ss)) {
          const ds = ss[Ys];
          if (null === ds || void 0 === ds) continue;
          const xs = Bs.get(Ys);
          if (xs) {
            if (xs.some((ss => !0 === ss.ignore || "none" === ss.kind))) continue;
            for (const ss of xs) ss.name && this._assignNamespace(ss.name)
          }
          Gs.push(ds)
        }
        for (const Ys of Gs) sG(Ys) || this._gatherNamespaces(Ys, ds)
      }
      _assignNamespace(ss, ds) {
        const xs = IB(ss);
        if (xs?.ns) {
          const ss = xs.ns.toLowerCase();
          this._ns.get(ss) || this._ns.set(ss, ds ?? this._buildNsPrefix(ss))
        } else if ("xmlns" === ds) {
          const ss = xs.name.toLowerCase();
          this._ns.get(ss) || this._ns.set(ss, ds ?? this._buildNsPrefix(ss))
        }
      }
      _buildNsPrefix(ss) {
        let ds, xs = !1;
        do {
          ds = "ns" + this._prefixCount++;
          for (const ss of Array.from(this._ns.values()))
            if (ss === ds) {
              xs = !0;
              break
            }
        } while (xs);
        return ds
      }
    }
    class xG {}
    var fG;
    xG.OpenTag = "<", xG.CloseTag = ">", xG.Slash = "/", xG.Question = "?", xG.Quote = '"', xG.Equal = "=", xG.Space = " ", xG.Semicolon = ":", xG.Dec = "<?xml", xG.Xml = "xml", xG.Xmlns = "xmlns", xG.Xsi = "xsi", xG.VersionKeyword = "version", xG.EncodingKeyword = "encoding", xG.StandaloneKeyword = "standalone",
      function(ss) {
        ss[ss.Declaration = 0] = "Declaration", ss[ss.Tag = 1] = "Tag", ss[ss.Attribute = 2] = "Attribute", ss[ss.Text = 3] = "Text"
      }(fG || (fG = {}));
    class JG {
      constructor(ss) {
        this._ctxStack = [], this._d = 0, this._w = ss
      }
      dec(ss, ds, xs) {
        return this._w.write(xG.Dec), this._writeAttStr(xG.VersionKeyword, ss), ds && this._writeAttStr(xG.EncodingKeyword, ds), void 0 !== xs && this._writeAttStr(xG.StandaloneKeyword, xs ? "yes" : "no"), this._w.write(xG.Question, xG.CloseTag), this
      }
      att(ss, ds, xs) {
        const fs = this._peekContext();
        if (!fs) throw new Error("att() without open element");
        if (fs.closed) throw new Error(`att() after start tag closed for <${fs.name}>`);
        if (this._isXmlnsDecl(ss, ds)) {
          if (ds === xG.Xmlns) fs.defaultNs = xs, this._registerNamespace(fs, "", xs), this._writeAttStr(xG.Xmlns, xs);
          else if (ss) this._registerNamespace(fs, ds, xs), this._writeAttStr(`${ss}:${ds}`, xs);
          else {
            const ss = ds.slice(6);
            this._registerNamespace(fs, ss, xs), this._writeAttStr(ds, xs)
          }
          return fs.lastToken = fG.Attribute, this
        }
        let Bs = ds;
        if (ss) {
          Bs = `${this._ensurePrefixDeclared(fs,ss)}:${ds}`
        }
        return fs.lastToken = fG.Attribute, this._writeAttStr(Bs, xs), this
      }
      ele(ss, ds) {
        const xs = this._peekContext();
        xs && this._closeOpenTagIfNeeded(xs);
        let fs = ds;
        if (ss) {
          fs = `${this._lookupPrefix(ss)??ss}:${ds}`
        }
        return this._pushContext(fs, ++this._d), this._w.write(xG.OpenTag, fs), this
      }
      text(ss) {
        const ds = this._peekContext();
        if (!ds) throw new Error("text() without open element");
        return this._closeOpenTagIfNeeded(ds), ds.lastToken = fG.Text, this._w.write(this._escText(ss)), this
      }
      end() {
        const ss = this._popContext();
        return ss && (this._d--, ss.closed ? this._w.write(xG.OpenTag, xG.Slash, ss.name, xG.CloseTag) : this._w.write(xG.Slash, xG.CloseTag)), this
      }
      _pushContext(ss, ds) {
        const xs = new JG.Context(ss, ds);
        return this._ctxStack.push(xs), xs
      }
      _popContext() {
        return this._ctxStack.pop()
      }
      _peekContext() {
        return this._ctxStack[this._ctxStack.length - 1]
      }
      get _contextDepth() {
        return this._ctxStack.length
      }
      _writeAttStr(ss, ds) {
        this._w.write(xG.Space, ss, xG.Equal, xG.Quote, this._escAttr(ds), xG.Quote)
      }
      _lookupPrefix(ss) {
        let ds = this._ctxStack.length - 1;
        if (ds >= 0)
          do {
            const xs = this._ctxStack[ds--],
              fs = xs.ns2prefix?.get(ss);
            if (fs) return fs
          } while (ds >= 0)
      }
      _escText(ss) {
        return ss.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      }
      _escAttr(ss) {
        return this._escText(ss).replace(/"/g, "&quot;").replace(/'/g, "&apos;")
      }
      _isXmlnsDecl(ss, ds) {
        if (ss) return ss === xG.Xmlns;
        const xs = ds.length,
          fs = xG.Xmlns.length;
        return xs >= fs && (ds.startsWith(xG.Xmlns) && (ds.length == fs || ds[fs] == xG.Semicolon))
      }
      _registerNamespace(ss, ds, xs) {
        if (ds === xG.Xml || ds === xG.Xmlns) throw new Error(`reserved prefix '${ds}'`);
        const fs = ss.prefix2ns.get(ds);
        if (fs && fs !== xs) throw new Error(`prefix '${ds}' already bound to a different namespace`);
        ss.ns2prefix.get(xs) || ss.ns2prefix.set(xs, ds), ss.prefix2ns.set(ds, xs)
      }
      _allocPrefix(ss) {
        let ds = 1;
        for (;;) {
          const xs = "ns" + ds++;
          if (!ss.prefix2ns.has(xs)) return xs
        }
      }
      _ensurePrefixDeclared(ss, ds) {
        const xs = this._lookupPrefix(ds);
        if (xs) return xs;
        if (ss.closed) throw new Error(`can not declare namespace after start tag closed for <${ss.name}>`);
        const fs = this._allocPrefix(ss);
        return this._writeAttStr(`${xG.Xmlns}:${fs}`, ds), this._registerNamespace(ss, fs, ds), fs
      }
      _closeOpenTagIfNeeded(ss) {
        ss.closed || (this._w.write(xG.CloseTag), ss.closed = !0)
      }
    }
    JG.Context = class {
      constructor(ss, ds) {
        this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = ss, this.depth = ds
      }
    };
    class BG {
      constructor() {
        this.count = 0, this._chunks = []
      }
      write() {
        for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
        if (0 === ds.length) return this;
        const fs = ds.join("");
        return this._chunks.push(fs), this.count += fs.length, this
      }
      toString() {
        return this._chunks.join("")
      }
      clear() {
        this._chunks = [], this.count = 0
      }
    }
    class GG {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._sink = ss, this._opts = ds, this.count = 0, this._encoder = new TextEncoder, this._pending = "", this._pendingChars = 0
      }
      write() {
        for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
        if (0 === ds.length) return this;
        const fs = ds.join("");
        if (0 === fs.length) return this;
        this._pending += fs, this._pendingChars += fs.length;
        const Bs = this._opts.flushChars ?? 65536;
        return this._pendingChars >= Bs && this.flush(), this
      }
      flush() {
        if (0 === this._pendingChars) return this;
        const ss = this._encoder.encode(this._pending);
        return this._sink.push(ss), this.count += ss.length, this._pending = "", this._pendingChars = 0, this
      }
      finish() {
        this.flush(), this._sink.push(new Uint8Array(0), !0)
      }
      clear() {
        this._pending = "", this._pendingChars = 0, this.count = 0
      }
    }
    const YG = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02",
      XG = "http://schemas.microsoft.com/3dmanufacturing/trianglesets/2021/07";
    var rG, EG;
    ! function(ss) {
      ss.micron = "micron", ss.millimeter = "millimeter", ss.centimeter = "centimeter", ss.inch = "inch", ss.foot = "foot", ss.meter = "meter"
    }(rG || (rG = {})),
    function(ss) {
      ss.model = "model", ss.solidsupport = "solidsupport", ss.support = "support", ss.surface = "surface", ss.other = "other"
    }(EG || (EG = {}));
    const qG = "http://schemas.openxmlformats.org/package/2006/content-types",
      NG = "http://schemas.openxmlformats.org/package/2006/relationships";
    var KG;
    ! function(ss) {
      ss.Relationships = "application/vnd.openxmlformats-package.relationships+xml", ss.Model = "application/vnd.ms-package.3dmanufacturing-3dmodel+xml", ss.Materials = "application/vnd.ms-package.3dmanufacturing-material+xml", ss.Colors = "application/vnd.ms-package.3dmanufacturing-colors+xml", ss.Texture = "application/vnd.ms-package.3dmanufacturing-texture+xml", ss.Texture2D = "application/vnd.ms-package.3dmanufacturing-texture2d+xml", ss.Production = "application/vnd.ms-package.3dmanufacturing-production+xml", ss.Slice = "application/vnd.ms-package.3dmanufacturing-slice+xml", ss.BeamLattice = "application/vnd.ms-package.3dmanufacturing-beamlattice+xml", ss.SecureContent = "application/vnd.ms-package.3dmanufacturing-securecontent+xml", ss.Png = "image/png", ss.Jpeg = "image/jpeg", ss.Tiff = "image/tiff", ss.Xml = "application/xml"
    }(KG || (KG = {}));
    const wG = "_rels/",
      LG = "3D/",
      VG = "3dmodel.model",
      FG = ".rels",
      iG = "[Content_Types].xml";
    class OG {
      static IsKnown(ss) {
        return OG.Known.has(ss)
      }
      static IsThreeDimModel(ss) {
        return ss === OG.ThreeDimModel
      }
    }
    OG.ThreeDimModel = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel", OG.Thumbnail = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail", OG.PrintTicket = "http://schemas.microsoft.com/3dmanufacturing/2013/01/printticket", OG.MustPreserve = "http://schemas.openxmlformats.org/package/2006/relationships/mustpreserve", OG.Known = new Set([OG.ThreeDimModel, OG.Thumbnail, OG.PrintTicket, OG.MustPreserve]);
    let pG = (() => {
        let ss, ds, xs = [CB({
            ns: qG,
            name: "Types"
          })],
          fs = [];
        ds = class {
          constructor() {
            this.items = []
          }
        };
        return (0, bs.m)(ds, "ThreeMfContentTypes"), (() => {
          const Bs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, bs.h)(null, ss = {
            value: ds
          }, xs, {
            kind: "class",
            name: ds.name,
            metadata: Bs
          }, null, fs), ds = ss.value, Bs && Object.defineProperty(ds, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Bs
          }), (0, bs.l)(ds, fs)
        })(), ds
      })(),
      uG = (() => {
        let ss, ds, xs, fs, Bs = [CB({
            ns: qG,
            name: "Default"
          })],
          Gs = [],
          Ys = [],
          Xs = [],
          rs = [],
          Es = [];
        ds = class {
          constructor(ss, ds) {
            this.ext = (0, bs.l)(this, Ys, void 0), this.ct = ((0, bs.l)(this, Xs), (0, bs.l)(this, rs, void 0)), (0, bs.l)(this, Es), this.ext = ss, this.ct = ds
          }
        };
        return (0, bs.m)(ds, "ThreeMfContentType"), (() => {
          const qs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          xs = [zB({
            name: {
              ns: qG,
              name: "Extension"
            }
          })], fs = [zB({
            name: {
              ns: qG,
              name: "ContentType"
            }
          })], (0, bs.h)(null, null, xs, {
            kind: "field",
            name: "ext",
            static: !1,
            private: !1,
            access: {
              has: ss => "ext" in ss,
              get: ss => ss.ext,
              set: (ss, ds) => {
                ss.ext = ds
              }
            },
            metadata: qs
          }, Ys, Xs), (0, bs.h)(null, null, fs, {
            kind: "field",
            name: "ct",
            static: !1,
            private: !1,
            access: {
              has: ss => "ct" in ss,
              get: ss => ss.ct,
              set: (ss, ds) => {
                ss.ct = ds
              }
            },
            metadata: qs
          }, rs, Es), (0, bs.h)(null, ss = {
            value: ds
          }, Bs, {
            kind: "class",
            name: ds.name,
            metadata: qs
          }, null, Gs), ds = ss.value, qs && Object.defineProperty(ds, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: qs
          }), (0, bs.l)(ds, Gs)
        })(), ds
      })(),
      gG = (() => {
        let ss, ds, xs = [CB({
            ns: NG,
            name: "Relationships"
          })],
          fs = [];
        ds = class {
          constructor() {
            this.items = []
          }
        };
        return (0, bs.m)(ds, "ThreeMfRelationships"), (() => {
          const Bs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, bs.h)(null, ss = {
            value: ds
          }, xs, {
            kind: "class",
            name: ds.name,
            metadata: Bs
          }, null, fs), ds = ss.value, Bs && Object.defineProperty(ds, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Bs
          }), (0, bs.l)(ds, fs)
        })(), ds
      })(),
      eG = (() => {
        let ss, ds, xs, fs, Bs, Gs = [CB({
            ns: NG,
            name: "Relationship"
          })],
          Ys = [],
          Xs = [],
          rs = [],
          Es = [],
          qs = [],
          Ns = [],
          Ks = [];
        ds = class {
          constructor(ss, ds, xs) {
            this.id = (0, bs.l)(this, Xs, void 0), this.type = ((0, bs.l)(this, rs), (0, bs.l)(this, Es, void 0)), this.target = ((0, bs.l)(this, qs), (0, bs.l)(this, Ns, void 0)), (0, bs.l)(this, Ks), this.id = ss, this.type = ds, this.target = xs
          }
        };
        return (0, bs.m)(ds, "ThreeMfRelationship"), (() => {
          const ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          xs = [zB({
            name: "Id"
          })], fs = [zB({
            name: "Type"
          })], Bs = [zB({
            name: "Target"
          })], (0, bs.h)(null, null, xs, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: ss => "id" in ss,
              get: ss => ss.id,
              set: (ss, ds) => {
                ss.id = ds
              }
            },
            metadata: ws
          }, Xs, rs), (0, bs.h)(null, null, fs, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: ss => "type" in ss,
              get: ss => ss.type,
              set: (ss, ds) => {
                ss.type = ds
              }
            },
            metadata: ws
          }, Es, qs), (0, bs.h)(null, null, Bs, {
            kind: "field",
            name: "target",
            static: !1,
            private: !1,
            access: {
              has: ss => "target" in ss,
              get: ss => ss.target,
              set: (ss, ds) => {
                ss.target = ds
              }
            },
            metadata: ws
          }, Ns, Ks), (0, bs.h)(null, ss = {
            value: ds
          }, Gs, {
            kind: "class",
            name: ds.name,
            metadata: ws
          }, null, Ys), ds = ss.value, ws && Object.defineProperty(ds, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ws
          }), (0, bs.l)(ds, Ys)
        })(), ds
      })();
    class RG {
      constructor(ss, ds, xs) {
        this.contentTypes = ss, this.relationships = ds, this.model = xs
      }
    }
    class SG {
      static Zero() {
        return new SG([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
      }
      constructor(ss) {
        this.values = ss
      }
      toString() {
        return this.values.join(" ")
      }
    }
    class bG {
      constructor(ss) {
        this.o = ss, this._f = new tB(ss)
      }
      toString(ss) {
        return ss.values.map((ss => this._f.toString(ss))).join(" ")
      }
    }
    let WG = (() => {
        let ss, ds, xs, fs, Bs, Gs = [CB({
            ns: YG,
            name: "model"
          })],
          Ys = [],
          Xs = [],
          rs = [],
          Es = [],
          qs = [],
          Ns = [],
          Ks = [];
        ds = class {
          constructor() {
            this.unit = (0, bs.l)(this, Xs, rG.millimeter), this.requiredextensions = ((0, bs.l)(this, rs), (0, bs.l)(this, Es, void 0)), this.recommendedextensions = ((0, bs.l)(this, qs), (0, bs.l)(this, Ns, void 0)), this.metadata = (0, bs.l)(this, Ks)
          }
        };
        return (0, bs.m)(ds, "ThreeMfModel"), (() => {
          const ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          xs = [zB({
            name: "unit"
          })], fs = [zB({
            name: "requiredextensions"
          })], Bs = [zB({
            name: "recommendedextensions"
          })], (0, bs.h)(null, null, xs, {
            kind: "field",
            name: "unit",
            static: !1,
            private: !1,
            access: {
              has: ss => "unit" in ss,
              get: ss => ss.unit,
              set: (ss, ds) => {
                ss.unit = ds
              }
            },
            metadata: ws
          }, Xs, rs), (0, bs.h)(null, null, fs, {
            kind: "field",
            name: "requiredextensions",
            static: !1,
            private: !1,
            access: {
              has: ss => "requiredextensions" in ss,
              get: ss => ss.requiredextensions,
              set: (ss, ds) => {
                ss.requiredextensions = ds
              }
            },
            metadata: ws
          }, Es, qs), (0, bs.h)(null, null, Bs, {
            kind: "field",
            name: "recommendedextensions",
            static: !1,
            private: !1,
            access: {
              has: ss => "recommendedextensions" in ss,
              get: ss => ss.recommendedextensions,
              set: (ss, ds) => {
                ss.recommendedextensions = ds
              }
            },
            metadata: ws
          }, Ns, Ks), (0, bs.h)(null, ss = {
            value: ds
          }, Gs, {
            kind: "class",
            name: ds.name,
            metadata: ws
          }, null, Ys), ds = ss.value, ws && Object.defineProperty(ds, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ws
          })
        })(), ds.KnownMeta = ["Title", "Designer", "Description", "Copyright", "LicenseTerms", "Rating", "CreationDate", "ModificationDate", "Application"], (0, bs.l)(ds, Ys), ds
      })(),
      cG = (() => {
        let ss, ds, xs, fs, Bs, Gs = [CB({
            ns: YG,
            name: "meta"
          })],
          Ys = [],
          Xs = [],
          rs = [],
          Es = [],
          qs = [],
          Ns = [],
          Ks = [];
        ds = class {
          constructor(ss, ds, xs, fs) {
            this.name = (0, bs.l)(this, Xs, void 0), this.preserve = ((0, bs.l)(this, rs), (0, bs.l)(this, Es, void 0)), this.type = ((0, bs.l)(this, qs), (0, bs.l)(this, Ns, void 0)), this.value = (0, bs.l)(this, Ks), this.name = ss, this.value = ds, this.preserve = xs, this.type = fs
          }
        };
        return (0, bs.m)(ds, "ThreeMfMeta"), (() => {
          const ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          xs = [zB({
            name: "name"
          })], fs = [zB({
            name: "preserve"
          })], Bs = [zB({
            name: "type"
          })], (0, bs.h)(null, null, xs, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ss => "name" in ss,
              get: ss => ss.name,
              set: (ss, ds) => {
                ss.name = ds
              }
            },
            metadata: ws
          }, Xs, rs), (0, bs.h)(null, null, fs, {
            kind: "field",
            name: "preserve",
            static: !1,
            private: !1,
            access: {
              has: ss => "preserve" in ss,
              get: ss => ss.preserve,
              set: (ss, ds) => {
                ss.preserve = ds
              }
            },
            metadata: ws
          }, Es, qs), (0, bs.h)(null, null, Bs, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: ss => "type" in ss,
              get: ss => ss.type,
              set: (ss, ds) => {
                ss.type = ds
              }
            },
            metadata: ws
          }, Ns, Ks), (0, bs.h)(null, ss = {
            value: ds
          }, Gs, {
            kind: "class",
            name: ds.name,
            metadata: ws
          }, null, Ys), ds = ss.value, ws && Object.defineProperty(ds, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ws
          }), (0, bs.l)(ds, Ys)
        })(), ds
      })(),
      HG = (() => {
        let ss, ds, xs = [CB({
            ns: YG,
            name: "metadatagroup"
          })],
          fs = [];
        ds = class {
          constructor() {
            this.metadata = []
          }
        };
        return (0, bs.m)(ds, "ThreeMfMetadataGroup"), (() => {
          const Bs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, bs.h)(null, ss = {
            value: ds
          }, xs, {
            kind: "class",
            name: ds.name,
            metadata: Bs
          }, null, fs), ds = ss.value, Bs && Object.defineProperty(ds, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Bs
          }), (0, bs.l)(ds, fs)
        })(), ds
      })(),
      vG = (() => {
        let ss, ds, xs = [CB({
            ns: YG,
            name: "resources"
          })],
          fs = [];
        ds = class {
          constructor() {
            this.object = []
          }
        };
        return (0, bs.m)(ds, "ThreeMfResources"), (() => {
          const Bs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, bs.h)(null, ss = {
            value: ds
          }, xs, {
            kind: "class",
            name: ds.name,
            metadata: Bs
          }, null, fs), ds = ss.value, Bs && Object.defineProperty(ds, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Bs
          }), (0, bs.l)(ds, fs)
        })(), ds
      })(),
      UG = (() => {
        let ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es = [CB({
            ns: YG,
            name: "object"
          })],
          qs = [],
          Ns = [],
          Ks = [],
          ws = [],
          Ls = [],
          Vs = [],
          Fs = [],
          is = [],
          Os = [],
          ps = [],
          us = [],
          gs = [],
          es = [],
          Rs = [],
          Ss = [];
        ds = class {
          constructor(ss) {
            let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EG.model;
            this.id = (0, bs.l)(this, Ns, void 0), this.type = ((0, bs.l)(this, Ks), (0, bs.l)(this, ws, void 0)), this.thumbnail = ((0, bs.l)(this, Ls), (0, bs.l)(this, Vs, void 0)), this.partnumber = ((0, bs.l)(this, Fs), (0, bs.l)(this, is, void 0)), this.name = ((0, bs.l)(this, Os), (0, bs.l)(this, ps, void 0)), this.pid = ((0, bs.l)(this, us), (0, bs.l)(this, gs, void 0)), this.pindex = ((0, bs.l)(this, es), (0, bs.l)(this, Rs, void 0)), this.metadatagroup = (0, bs.l)(this, Ss), this.id = ss, this.type = ds
          }
        };
        return (0, bs.m)(ds, "ThreeMfObject"), (() => {
          const Ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          xs = [zB({
            name: "id"
          })], fs = [zB({
            name: "type"
          })], Bs = [zB({
            name: "thumbnail"
          })], Gs = [zB({
            name: "partnumber"
          })], Ys = [zB({
            name: "name"
          })], Xs = [zB({
            name: "pid"
          })], rs = [zB({
            name: "pindex"
          })], (0, bs.h)(null, null, xs, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: ss => "id" in ss,
              get: ss => ss.id,
              set: (ss, ds) => {
                ss.id = ds
              }
            },
            metadata: Ws
          }, Ns, Ks), (0, bs.h)(null, null, fs, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: ss => "type" in ss,
              get: ss => ss.type,
              set: (ss, ds) => {
                ss.type = ds
              }
            },
            metadata: Ws
          }, ws, Ls), (0, bs.h)(null, null, Bs, {
            kind: "field",
            name: "thumbnail",
            static: !1,
            private: !1,
            access: {
              has: ss => "thumbnail" in ss,
              get: ss => ss.thumbnail,
              set: (ss, ds) => {
                ss.thumbnail = ds
              }
            },
            metadata: Ws
          }, Vs, Fs), (0, bs.h)(null, null, Gs, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: ss => "partnumber" in ss,
              get: ss => ss.partnumber,
              set: (ss, ds) => {
                ss.partnumber = ds
              }
            },
            metadata: Ws
          }, is, Os), (0, bs.h)(null, null, Ys, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ss => "name" in ss,
              get: ss => ss.name,
              set: (ss, ds) => {
                ss.name = ds
              }
            },
            metadata: Ws
          }, ps, us), (0, bs.h)(null, null, Xs, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: ss => "pid" in ss,
              get: ss => ss.pid,
              set: (ss, ds) => {
                ss.pid = ds
              }
            },
            metadata: Ws
          }, gs, es), (0, bs.h)(null, null, rs, {
            kind: "field",
            name: "pindex",
            static: !1,
            private: !1,
            access: {
              has: ss => "pindex" in ss,
              get: ss => ss.pindex,
              set: (ss, ds) => {
                ss.pindex = ds
              }
            },
            metadata: Ws
          }, Rs, Ss), (0, bs.h)(null, ss = {
            value: ds
          }, Es, {
            kind: "class",
            name: ds.name,
            metadata: Ws
          }, null, qs), ds = ss.value, Ws && Object.defineProperty(ds, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ws
          }), (0, bs.l)(ds, qs)
        })(), ds
      })(),
      TG = (() => {
        let ss, ds, xs = [CB({
            ns: YG,
            name: "mesh"
          })],
          fs = [];
        ds = class {
          constructor(ss, ds) {
            this.vertices = ss ?? new yG, this.triangles = ds ?? new CG
          }
        };
        return (0, bs.m)(ds, "ThreeMfMesh"), (() => {
          const Bs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, bs.h)(null, ss = {
            value: ds
          }, xs, {
            kind: "class",
            name: ds.name,
            metadata: Bs
          }, null, fs), ds = ss.value, Bs && Object.defineProperty(ds, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Bs
          }), (0, bs.l)(ds, fs)
        })(), ds
      })(),
      yG = (() => {
        let ss, ds, xs = [CB({
            ns: YG,
            name: "vertices"
          })],
          fs = [];
        ds = class {
          constructor() {
            this.vertex = []
          }
        };
        return (0, bs.m)(ds, "ThreeMfVertices"), (() => {
          const Bs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, bs.h)(null, ss = {
            value: ds
          }, xs, {
            kind: "class",
            name: ds.name,
            metadata: Bs
          }, null, fs), ds = ss.value, Bs && Object.defineProperty(ds, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Bs
          }), (0, bs.l)(ds, fs)
        })(), ds
      })(),
      ZG = (() => {
        let ss, ds, xs, fs, Bs, Gs = [CB({
            ns: YG,
            name: "vertex"
          })],
          Ys = [],
          Xs = [],
          rs = [],
          Es = [],
          qs = [],
          Ns = [],
          Ks = [];
        ds = class {
          constructor() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
              ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
              xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.x = (0, bs.l)(this, Xs, void 0), this.y = ((0, bs.l)(this, rs), (0, bs.l)(this, Es, void 0)), this.z = ((0, bs.l)(this, qs), (0, bs.l)(this, Ns, void 0)), (0, bs.l)(this, Ks), this.x = ss, this.y = ds, this.z = xs
          }
        };
        return (0, bs.m)(ds, "ThreeMfVertex"), (() => {
          const ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          xs = [zB({
            name: "x"
          })], fs = [zB({
            name: "y"
          })], Bs = [zB({
            name: "z"
          })], (0, bs.h)(null, null, xs, {
            kind: "field",
            name: "x",
            static: !1,
            private: !1,
            access: {
              has: ss => "x" in ss,
              get: ss => ss.x,
              set: (ss, ds) => {
                ss.x = ds
              }
            },
            metadata: ws
          }, Xs, rs), (0, bs.h)(null, null, fs, {
            kind: "field",
            name: "y",
            static: !1,
            private: !1,
            access: {
              has: ss => "y" in ss,
              get: ss => ss.y,
              set: (ss, ds) => {
                ss.y = ds
              }
            },
            metadata: ws
          }, Es, qs), (0, bs.h)(null, null, Bs, {
            kind: "field",
            name: "z",
            static: !1,
            private: !1,
            access: {
              has: ss => "z" in ss,
              get: ss => ss.z,
              set: (ss, ds) => {
                ss.z = ds
              }
            },
            metadata: ws
          }, Ns, Ks), (0, bs.h)(null, ss = {
            value: ds
          }, Gs, {
            kind: "class",
            name: ds.name,
            metadata: ws
          }, null, Ys), ds = ss.value, ws && Object.defineProperty(ds, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ws
          }), (0, bs.l)(ds, Ys)
        })(), ds
      })(),
      CG = (() => {
        let ss, ds, xs = [CB({
            ns: YG,
            name: "triangles"
          })],
          fs = [];
        ds = class {
          constructor() {
            this.triangle = []
          }
        };
        return (0, bs.m)(ds, "ThreeMfTriangles"), (() => {
          const Bs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, bs.h)(null, ss = {
            value: ds
          }, xs, {
            kind: "class",
            name: ds.name,
            metadata: Bs
          }, null, fs), ds = ss.value, Bs && Object.defineProperty(ds, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Bs
          }), (0, bs.l)(ds, fs)
        })(), ds
      })(),
      AG = (() => {
        let ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es = [CB({
            ns: YG,
            name: "triangle"
          })],
          qs = [],
          Ns = [],
          Ks = [],
          ws = [],
          Ls = [],
          Vs = [],
          Fs = [],
          is = [],
          Os = [],
          ps = [],
          us = [],
          gs = [],
          es = [],
          Rs = [],
          Ss = [];
        ds = class {
          constructor(ss, ds, xs) {
            this.v1 = (0, bs.l)(this, Ns, void 0), this.v2 = ((0, bs.l)(this, Ks), (0, bs.l)(this, ws, void 0)), this.v3 = ((0, bs.l)(this, Ls), (0, bs.l)(this, Vs, void 0)), this.p1 = ((0, bs.l)(this, Fs), (0, bs.l)(this, is, void 0)), this.p2 = ((0, bs.l)(this, Os), (0, bs.l)(this, ps, void 0)), this.p3 = ((0, bs.l)(this, us), (0, bs.l)(this, gs, void 0)), this.pid = ((0, bs.l)(this, es), (0, bs.l)(this, Rs, void 0)), (0, bs.l)(this, Ss), this.v1 = ss, this.v2 = ds, this.v3 = xs
          }
        };
        return (0, bs.m)(ds, "ThreeMfTriangle"), (() => {
          const Ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          xs = [zB({
            name: "v1"
          })], fs = [zB({
            name: "v2"
          })], Bs = [zB({
            name: "v3"
          })], Gs = [zB({
            name: "p1"
          })], Ys = [zB({
            name: "p2"
          })], Xs = [zB({
            name: "p3"
          })], rs = [zB({
            name: "pid"
          })], (0, bs.h)(null, null, xs, {
            kind: "field",
            name: "v1",
            static: !1,
            private: !1,
            access: {
              has: ss => "v1" in ss,
              get: ss => ss.v1,
              set: (ss, ds) => {
                ss.v1 = ds
              }
            },
            metadata: Ws
          }, Ns, Ks), (0, bs.h)(null, null, fs, {
            kind: "field",
            name: "v2",
            static: !1,
            private: !1,
            access: {
              has: ss => "v2" in ss,
              get: ss => ss.v2,
              set: (ss, ds) => {
                ss.v2 = ds
              }
            },
            metadata: Ws
          }, ws, Ls), (0, bs.h)(null, null, Bs, {
            kind: "field",
            name: "v3",
            static: !1,
            private: !1,
            access: {
              has: ss => "v3" in ss,
              get: ss => ss.v3,
              set: (ss, ds) => {
                ss.v3 = ds
              }
            },
            metadata: Ws
          }, Vs, Fs), (0, bs.h)(null, null, Gs, {
            kind: "field",
            name: "p1",
            static: !1,
            private: !1,
            access: {
              has: ss => "p1" in ss,
              get: ss => ss.p1,
              set: (ss, ds) => {
                ss.p1 = ds
              }
            },
            metadata: Ws
          }, is, Os), (0, bs.h)(null, null, Ys, {
            kind: "field",
            name: "p2",
            static: !1,
            private: !1,
            access: {
              has: ss => "p2" in ss,
              get: ss => ss.p2,
              set: (ss, ds) => {
                ss.p2 = ds
              }
            },
            metadata: Ws
          }, ps, us), (0, bs.h)(null, null, Xs, {
            kind: "field",
            name: "p3",
            static: !1,
            private: !1,
            access: {
              has: ss => "p3" in ss,
              get: ss => ss.p3,
              set: (ss, ds) => {
                ss.p3 = ds
              }
            },
            metadata: Ws
          }, gs, es), (0, bs.h)(null, null, rs, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: ss => "pid" in ss,
              get: ss => ss.pid,
              set: (ss, ds) => {
                ss.pid = ds
              }
            },
            metadata: Ws
          }, Rs, Ss), (0, bs.h)(null, ss = {
            value: ds
          }, Es, {
            kind: "class",
            name: ds.name,
            metadata: Ws
          }, null, qs), ds = ss.value, Ws && Object.defineProperty(ds, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ws
          }), (0, bs.l)(ds, qs)
        })(), ds
      })(),
      zG = (() => {
        let ss, ds, xs = [CB({
            ns: YG,
            name: "components"
          })],
          fs = [];
        ds = class {
          constructor() {
            this.component = []
          }
        };
        return (0, bs.m)(ds, "ThreeMfComponents"), (() => {
          const Bs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, bs.h)(null, ss = {
            value: ds
          }, xs, {
            kind: "class",
            name: ds.name,
            metadata: Bs
          }, null, fs), ds = ss.value, Bs && Object.defineProperty(ds, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Bs
          }), (0, bs.l)(ds, fs)
        })(), ds
      })(),
      aG = (() => {
        let ss, ds, xs, fs, Bs = [CB({
            ns: YG,
            name: "component"
          })],
          Gs = [],
          Ys = [],
          Xs = [],
          rs = [],
          Es = [];
        ds = class {
          constructor(ss, ds) {
            this.objectid = (0, bs.l)(this, Ys, void 0), this.transform = ((0, bs.l)(this, Xs), (0, bs.l)(this, rs, void 0)), (0, bs.l)(this, Es), this.objectid = ss, this.transform = ds
          }
        };
        return (0, bs.m)(ds, "ThreeMfComponent"), (() => {
          const qs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          xs = [zB({
            name: "objectid"
          })], fs = [zB({
            name: "transform",
            formatter: bG
          })], (0, bs.h)(null, null, xs, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: ss => "objectid" in ss,
              get: ss => ss.objectid,
              set: (ss, ds) => {
                ss.objectid = ds
              }
            },
            metadata: qs
          }, Ys, Xs), (0, bs.h)(null, null, fs, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: ss => "transform" in ss,
              get: ss => ss.transform,
              set: (ss, ds) => {
                ss.transform = ds
              }
            },
            metadata: qs
          }, rs, Es), (0, bs.h)(null, ss = {
            value: ds
          }, Bs, {
            kind: "class",
            name: ds.name,
            metadata: qs
          }, null, Gs), ds = ss.value, qs && Object.defineProperty(ds, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: qs
          }), (0, bs.l)(ds, Gs)
        })(), ds
      })(),
      lG = (() => {
        let ss, ds, xs, fs = [CB({
            ns: YG,
            name: "basematerials"
          })],
          Bs = [],
          Gs = [],
          Ys = [];
        ds = class {
          constructor(ss) {
            this.id = (0, bs.l)(this, Gs, void 0), this.base = ((0, bs.l)(this, Ys), []), this.id = ss
          }
        };
        return (0, bs.m)(ds, "ThreeMfBaseMaterials"), (() => {
          const Xs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          xs = [zB({
            name: "id"
          })], (0, bs.h)(null, null, xs, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: ss => "id" in ss,
              get: ss => ss.id,
              set: (ss, ds) => {
                ss.id = ds
              }
            },
            metadata: Xs
          }, Gs, Ys), (0, bs.h)(null, ss = {
            value: ds
          }, fs, {
            kind: "class",
            name: ds.name,
            metadata: Xs
          }, null, Bs), ds = ss.value, Xs && Object.defineProperty(ds, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Xs
          }), (0, bs.l)(ds, Bs)
        })(), ds
      })(),
      oG = (() => {
        let ss, ds, xs, fs, Bs = [CB({
            ns: YG,
            name: "base"
          })],
          Gs = [],
          Ys = [],
          Xs = [],
          rs = [],
          Es = [];
        ds = class {
          constructor(ss, ds) {
            this.name = (0, bs.l)(this, Ys, void 0), this.displaycolor = ((0, bs.l)(this, Xs), (0, bs.l)(this, rs, void 0)), (0, bs.l)(this, Es), this.name = ss, this.displaycolor = ds
          }
        };
        return (0, bs.m)(ds, "ThreeMfBase"), (() => {
          const qs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          xs = [zB({
            name: "name"
          })], fs = [zB({
            name: "displaycolor"
          })], (0, bs.h)(null, null, xs, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ss => "name" in ss,
              get: ss => ss.name,
              set: (ss, ds) => {
                ss.name = ds
              }
            },
            metadata: qs
          }, Ys, Xs), (0, bs.h)(null, null, fs, {
            kind: "field",
            name: "displaycolor",
            static: !1,
            private: !1,
            access: {
              has: ss => "displaycolor" in ss,
              get: ss => ss.displaycolor,
              set: (ss, ds) => {
                ss.displaycolor = ds
              }
            },
            metadata: qs
          }, rs, Es), (0, bs.h)(null, ss = {
            value: ds
          }, Bs, {
            kind: "class",
            name: ds.name,
            metadata: qs
          }, null, Gs), ds = ss.value, qs && Object.defineProperty(ds, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: qs
          }), (0, bs.l)(ds, Gs)
        })(), ds
      })(),
      mG = (() => {
        let ss, ds, xs = [CB({
            ns: YG,
            name: "build"
          })],
          fs = [];
        ds = class {
          constructor() {
            this.item = []
          }
        };
        return (0, bs.m)(ds, "ThreeMfBuild"), (() => {
          const Bs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, bs.h)(null, ss = {
            value: ds
          }, xs, {
            kind: "class",
            name: ds.name,
            metadata: Bs
          }, null, fs), ds = ss.value, Bs && Object.defineProperty(ds, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Bs
          }), (0, bs.l)(ds, fs)
        })(), ds
      })(),
      IG = (() => {
        let ss, ds, xs, fs, Bs, Gs = [CB({
            ns: YG,
            name: "item"
          })],
          Ys = [],
          Xs = [],
          rs = [],
          Es = [],
          qs = [],
          Ns = [],
          Ks = [];
        ds = class {
          constructor(ss, ds, xs) {
            this.objectid = (0, bs.l)(this, Xs, void 0), this.transform = ((0, bs.l)(this, rs), (0, bs.l)(this, Es, void 0)), this.partnumber = ((0, bs.l)(this, qs), (0, bs.l)(this, Ns, void 0)), this.metadatagroup = (0, bs.l)(this, Ks), this.objectid = ss, this.transform = ds, this.partnumber = xs
          }
        };
        return (0, bs.m)(ds, "ThreeMfItem"), (() => {
          const ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          xs = [zB({
            name: "objectid"
          })], fs = [zB({
            name: "transform",
            formatter: bG
          })], Bs = [zB({
            name: "partnumber"
          })], (0, bs.h)(null, null, xs, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: ss => "objectid" in ss,
              get: ss => ss.objectid,
              set: (ss, ds) => {
                ss.objectid = ds
              }
            },
            metadata: ws
          }, Xs, rs), (0, bs.h)(null, null, fs, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: ss => "transform" in ss,
              get: ss => ss.transform,
              set: (ss, ds) => {
                ss.transform = ds
              }
            },
            metadata: ws
          }, Es, qs), (0, bs.h)(null, null, Bs, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: ss => "partnumber" in ss,
              get: ss => ss.partnumber,
              set: (ss, ds) => {
                ss.partnumber = ds
              }
            },
            metadata: ws
          }, Ns, Ks), (0, bs.h)(null, ss = {
            value: ds
          }, Gs, {
            kind: "class",
            name: ds.name,
            metadata: ws
          }, null, Ys), ds = ss.value, ws && Object.defineProperty(ds, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ws
          }), (0, bs.l)(ds, Ys)
        })(), ds
      })();
    class QG {
      constructor(ss, ds) {
        this._object = new UG(ss, ds)
      }
      withName(ss) {
        return this._object.name = ss, this
      }
      withThumbnail(ss) {
        return this._object.thumbnail = ss, this
      }
      withProperty(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._object.pid = ss, this._object.id = ds, this
      }
      build() {
        return this._object
      }
      reset(ss, ds) {
        this._object = new UG(ss, ds)
      }
    }
    class kG extends QG {
      constructor(ss) {
        super(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EG.model), this._object.content = new zG
      }
      withComponent(ss, ds) {
        return this._object.content.component.push(new aG(ss, ds)), this
      }
    }
    class PG extends QG {
      constructor(ss) {
        super(ss, EG.model)
      }
      withPostProcessHandlers(ss, ds) {
        return this._vh = ss, this._th = ds, this
      }
      withData(ss) {
        return this._object.content = this._buildMesh(ss), this
      }
      withMaterial(ss, ds) {
        return this._object.pid = ss, this._object.pindex = ds, this
      }
      _buildMesh(ss) {
        const ds = this._buildVertices(ss.positions),
          xs = this._buildTriangle(ss.indices);
        return new TG(ds, xs)
      }
      _buildVertices(ss) {
        const ds = new yG;
        if (ss)
          for (let xs = 0; xs < ss.length;) {
            const fs = ss[xs++],
              Bs = ss[xs++],
              Gs = ss[xs++];
            let Ys = new ZG(fs, Bs, Gs);
            this._vh && (Ys = this._vh(Ys)), ds.vertex.push(Ys)
          }
        return ds
      }
      _buildTriangle(ss) {
        const ds = new CG;
        if (ss)
          for (let xs = 0; xs < ss.length;) {
            const fs = ss[xs++],
              Bs = ss[xs++],
              Gs = ss[xs++];
            let Ys = new AG(fs, Bs, Gs);
            this._th && (Ys = this._th(Ys)), ds.triangle.push(Ys)
          }
        return ds
      }
    }
    class nG {
      constructor(ss) {
        this._m = new lG(ss)
      }
      withColor(ss, ds) {
        this._m.base = this._m.base ?? [];
        let xs = this._m.base.find((ds => ds.name.toLowerCase() === ss.toLowerCase()));
        return xs ? (xs.displaycolor = this._rgbaToHex(ds), this) : (xs = new oG(ss, this._rgbaToHex(ds)), this._m.base.push(xs), this)
      }
      build() {
        return this._m
      }
      _rgbaToHex(ss) {
        const ds = ss => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(ss, 1 / 2.2)))),
          xs = ds(ss.r).toString(16).padStart(2, "0").toUpperCase(),
          fs = ds(ss.g).toString(16).padStart(2, "0").toUpperCase(),
          Bs = ds(ss.b).toString(16).padStart(2, "0").toUpperCase();
        if ("number" === typeof ss.a) {
          return `#${xs}${fs}${Bs}${Math.round(Math.min(255,Math.max(0,255*ss.a))).toString(16).padStart(2,"0").toUpperCase()}`
        }
        return `#${xs}${fs}${Bs}`
      }
    }
    class MG {
      constructor() {
        this._model = new WG, this._objects = new Map
      }
      withMetaData(ss, ds, xs, fs) {
        return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new cG(ss, ds, xs, fs)), this
      }
      withMaterial(ss) {
        return ss instanceof nG && (ss = ss.build()), ss && (this._model.resources = this._model.resources ?? new vG, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(ss)), this
      }
      withMesh(ss) {
        return ss instanceof PG && (ss = ss.build()), this._model.resources = this._model.resources ?? new vG, this._model.resources.object.push(ss), this
      }
      withComponents(ss) {
        return ss instanceof kG && (ss = ss.build()), this._model.resources = this._model.resources ?? new vG, this._model.resources.object.push(ss), this
      }
      withBuild(ss, ds, xs) {
        return this._model.build = this._model.build ?? new mG, this._model.build.item?.push(new IG(ss, ds, xs)), this
      }
      withUnit(ss) {
        return this._model.unit = ss, this
      }
      reset() {
        return this._model = new WG, this._objects = new Map, this
      }
      build() {
        if (!this._model.resources?.object?.length) throw new Error("Invalid state: resources MUST be defined ");
        if (!this._model.build?.item?.length) throw new Error("Invalid state: Build MUST be defined ");
        return this._model
      }
    }
    MG.KnownMetaSet = new Set(WG.KnownMeta.map((ss => ss.toLowerCase())));
    class tG {
      withContentType(ss) {
        this._cts || (this._cts = new pG);
        const ds = this._cts.items;
        return ds.some((ds => ds.ext === ss.ext && ds.ct === ss.ct)) || ds.push(ss), this
      }
      withRelationship(ss) {
        this._rs || (this._rs = new gG);
        const ds = this._rs.items;
        return ds.some((ds => ds.id === ss.id)) || ds.push(ss), this.withContentType(new uG("rels", KG.Relationships)), this
      }
      withModel(ss) {
        return ss instanceof MG && (ss = ss.build()), this._m = ss, this.withContentType(new uG("model", KG.Model)), this
      }
      build() {
        if (!this._m) throw new Error("Invalid state: you Must provide at least a model.");
        const ss = `${LG}${VG}`;
        if (!this._rs) {
          const ds = `/${ss}`;
          this.withRelationship(new eG("rel0", OG.ThreeDimModel, ds))
        }
        return new RG(this._cts, this._rs, this._m)
      }
    }
    class hG {
      constructor(ss) {
        this._o = ss
      }
      get options() {
        return this._o
      }
      async serializeAsync(ss) {
        const ds = await this.ensureZipLibReadyAsync();
        if (!ds) return;
        const xs = ds.Zip,
          fs = ds.ZipDeflate;
        if (!xs || !fs) throw new Error("fflate Zip / ZipDeflate not available");
        const Bs = function(ss, ds, xs) {
          const Bs = new fs(ds, {
            level: 6
          });
          ss.add(Bs);
          const Gs = function(ss) {
              return {
                push: (ds, xs) => ss.push(ds, xs)
              }
            }(Bs),
            Ys = new GG(Gs),
            Xs = new JG(Ys).dec("1.0", "UTF-8");
          new dG(Xs).serialize(xs), Ys.finish()
        };
        for (var Gs = arguments.length, Ys = new Array(Gs > 1 ? Gs - 1 : 0), Xs = 1; Xs < Gs; Xs++) Ys[Xs - 1] = arguments[Xs];
        const rs = this.toDocument(...Ys);
        if (!rs) return;
        const Es = new xs(ss);
        Bs(Es, iG, rs.contentTypes), Bs(Es, `${wG}${FG}`, rs.relationships), Bs(Es, `${LG}${VG}`, rs.model), Es.end()
      }
      toDocument() {
        const ss = (new MG).withUnit(this._o?.unit ?? rG.millimeter);
        if (this.options.metadata)
          for (const Bs in this.options.metadata) ss.withMetaData(Bs, this.options.metadata[Bs]);
        for (var ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
        return (new tG).withModel(this.toModel(ss, ...xs)).build()
      }
    }
    class DG {
      static async SerializeToMemoryAsync(ss) {
        const ds = new Array;
        let xs = 0;
        for (var fs = arguments.length, Bs = new Array(fs > 1 ? fs - 1 : 0), Gs = 1; Gs < fs; Gs++) Bs[Gs - 1] = arguments[Gs];
        if (await ss.serializeAsync((function(ss, fs, Bs) {
            ds.push(fs), xs += fs.length
          }), ...Bs), !xs) return;
        const Ys = new Uint8Array(xs);
        let Xs = 0;
        for (const rs of ds) Ys.set(rs, Xs), Xs += rs.length;
        return Ys
      }
    }
    class sY {}
    sY.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class jY {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._from = ss, this._to = ds, this._step = xs, this._i = ss
      }
      next() {
        if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
        const ss = this._i;
        return this._i += this._step, ss
      }
      reset() {
        return this._i = this._from, this
      }
    }
    class dY extends hG {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super({
          ...dY.DefaultOptions,
          ...ss
        })
      }
      toModel(ss) {
        for (var ds = arguments.length, xs = new Array(ds > 1 ? ds - 1 : 0), fs = 1; fs < ds; fs++) xs[fs - 1] = arguments[fs];
        xs = xs.filter((ss => ss instanceof Nx.e || ss instanceof ws.e));
        const Bs = new jY,
          Gs = ss,
          Ys = new Map,
          Xs = this.options.exportInstances ? [] : null;
        for (let rs = 0; rs < xs.length; rs++) {
          const ss = xs[rs];
          if (ss instanceof ws.e) {
            Xs?.push(ss);
            continue
          }
          const ds = ss.name || `mesh${rs}`,
            fs = ss.getWorldMatrix(),
            Es = this._handleBabylonTo3mfMatrixTransformToRef(fs, SG.Zero()),
            qs = ss.KU;
          if (void 0 === qs) continue;
          const Ns = 1 == qs.length;
          for (let xs = 0; xs < qs.length; xs++) {
            const fs = qs[xs],
              Xs = this._extractSubMesh(ss, fs);
            if (Xs) {
              const ss = Ns ? `${ds}` : `${ds}_${xs}`,
                rs = new PG(Bs.next()).withData(Xs).withName(ss).build();
              Gs.withMesh(rs), Gs.withBuild(rs.id, Es), Ys.set(fs, rs)
            }
          }
        }
        if (Xs && Xs.length) {
          const ss = this._groupBy(Xs, (ss => ss.VEs));
          for (const [ds, xs] of Array.from(ss.entries()))
            if (xs && xs.length)
              for (let ss = 0; ss < xs.length; ss++) {
                const fs = xs[ss].getWorldMatrix(),
                  Bs = ds.KU;
                for (let ss = 0; ss < Bs.length; ss++) {
                  const ds = Bs[ss],
                    xs = Ys.get(ds);
                  xs && Gs.withBuild(xs.id, this._handleBabylonTo3mfMatrixTransformToRef(fs, SG.Zero()))
                }
              }
        }
        return Gs.build()
      }
      async ensureZipLibReadyAsync() {
        return this._fflateReadyPromise || (this._fflateReadyPromise = (async () => {
          const ss = globalThis;
          return ss.fflate || await Bs.Tools.LoadScriptAsync(sY.FFLATEUrl), ss.fflate
        })()), await this._fflateReadyPromise
      }
      _extractSubMesh(ss, ds) {
        const xs = ss.HGs();
        if (!xs) return;
        const fs = ss.getVerticesData(dY._PositionKind);
        if (!fs) return;
        if (0 == ds.indexStart && ds.indexCount == xs.length) return {
          positions: fs,
          indices: xs
        };
        const Bs = ds.indexStart,
          Gs = new Map,
          Ys = [],
          Xs = new Uint32Array(ds.indexCount);
        for (let rs = 0; rs < ds.indexCount; rs++) {
          const ss = xs[Bs + rs];
          let ds = Gs.get(ss);
          if (void 0 === ds) {
            ds = Gs.size, Gs.set(ss, ds);
            const xs = 3 * ss;
            Ys.push(fs[xs], fs[xs + 1], fs[xs + 2])
          }
          Xs[rs] = ds
        }
        return {
          positions: new Float32Array(Ys),
          indices: Xs
        }
      }
      _groupBy(ss, ds) {
        const xs = new Map;
        for (const fs of ss) {
          const ss = ds(fs),
            Bs = xs.get(ss);
          Bs ? Bs.push(fs) : xs.set(ss, [fs])
        }
        return xs
      }
      _handleBabylonTo3mfMatrixTransformToRef(ss, ds) {
        const xs = ss.multiplyToRef(dY._R_BJS_TO_3MF, as.d.Zero()).m;
        return ds.values = [xs[0], xs[1], xs[2], xs[4], xs[5], xs[6], xs[8], xs[9], xs[10], xs[12], xs[13], xs[14]], ds
      }
    }
    dY.DefaultOptions = {
      unit: rG.meter,
      exportInstances: !1
    }, dY._PositionKind = "position", dY._R_BJS_TO_3MF = as.d.RotationX(Math.PI / 2).multiply(as.d.Scaling(1, -1, 1))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);