export const id = 289;
export const ids = [289, 294];
export const modules = {
  56751: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => bs
    });
    var Ps = qs(56677),
      as = qs(43527);
    let Ys = !1;

    function bs() {
      Ys || (Ys = !0, as.d.prototype._sphericalPolynomialTargetSize = 0, as.d.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(as.d.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Ps.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((ss => {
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
  40192: (ss, Ms, qs) => {
    qs.d(Ms, {
      Color3: () => Ps.c,
      c: () => Ps.f
    });
    var Ps = qs(40196);
    (0, Ps.j)()
  },
  40801: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as
    });
    var Ps = qs(40809);
    class as {
      static GetPlanes(ss) {
        const Ms = [];
        for (let qs = 0; qs < 6; qs++) Ms.push(new Ps.b(0, 0, 0, 0));
        return as.GetPlanesToRef(ss, Ms), Ms
      }
      static GetNearPlaneToRef(ss, Ms) {
        const qs = ss.m;
        Ms.normal.x = qs[3] + qs[2], Ms.normal.y = qs[7] + qs[6], Ms.normal.z = qs[11] + qs[10], Ms.d = qs[15] + qs[14], Ms.normalize()
      }
      static GetFarPlaneToRef(ss, Ms) {
        const qs = ss.m;
        Ms.normal.x = qs[3] - qs[2], Ms.normal.y = qs[7] - qs[6], Ms.normal.z = qs[11] - qs[10], Ms.d = qs[15] - qs[14], Ms.normalize()
      }
      static GetLeftPlaneToRef(ss, Ms) {
        const qs = ss.m;
        Ms.normal.x = qs[3] + qs[0], Ms.normal.y = qs[7] + qs[4], Ms.normal.z = qs[11] + qs[8], Ms.d = qs[15] + qs[12], Ms.normalize()
      }
      static GetRightPlaneToRef(ss, Ms) {
        const qs = ss.m;
        Ms.normal.x = qs[3] - qs[0], Ms.normal.y = qs[7] - qs[4], Ms.normal.z = qs[11] - qs[8], Ms.d = qs[15] - qs[12], Ms.normalize()
      }
      static GetTopPlaneToRef(ss, Ms) {
        const qs = ss.m;
        Ms.normal.x = qs[3] - qs[1], Ms.normal.y = qs[7] - qs[5], Ms.normal.z = qs[11] - qs[9], Ms.d = qs[15] - qs[13], Ms.normalize()
      }
      static GetBottomPlaneToRef(ss, Ms) {
        const qs = ss.m;
        Ms.normal.x = qs[3] + qs[1], Ms.normal.y = qs[7] + qs[5], Ms.normal.z = qs[11] + qs[9], Ms.d = qs[15] + qs[13], Ms.normalize()
      }
      static GetPlanesToRef(ss, Ms) {
        as.GetNearPlaneToRef(ss, Ms[0]), as.GetFarPlaneToRef(ss, Ms[1]), as.GetLeftPlaneToRef(ss, Ms[2]), as.GetRightPlaneToRef(ss, Ms[3]), as.GetTopPlaneToRef(ss, Ms[4]), as.GetBottomPlaneToRef(ss, Ms[5])
      }
      static IsPointInFrustum(ss, Ms) {
        for (let qs = 0; qs < 6; qs++)
          if (Ms[qs].dotCoordinate(ss) < 0) return !1;
        return !0
      }
    }
  },
  40809: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => as
    });
    var Ps = qs(40067);
    class as {
      constructor(ss, Ms, qs, as) {
        this.normal = new Ps.l(ss, Ms, qs), this.d = as
      }
      mbs() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new as(this.normal.x, this.normal.y, this.normal.z, this.d)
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
        let Ms = 0;
        return 0 !== ss && (Ms = 1 / ss), this.normal.x *= Ms, this.normal.y *= Ms, this.normal.z *= Ms, this.d *= Ms, this
      }
      transform(ss) {
        const Ms = as._TmpMatrix;
        ss.invertToRef(Ms);
        const qs = Ms.m,
          Ps = this.normal.x,
          Ys = this.normal.y,
          bs = this.normal.z,
          gs = this.d,
          vs = Ps * qs[0] + Ys * qs[1] + bs * qs[2] + gs * qs[3],
          Fs = Ps * qs[4] + Ys * qs[5] + bs * qs[6] + gs * qs[7],
          zs = Ps * qs[8] + Ys * qs[9] + bs * qs[10] + gs * qs[11],
          Xs = Ps * qs[12] + Ys * qs[13] + bs * qs[14] + gs * qs[15];
        return new as(vs, Fs, zs, Xs)
      }
      dotCoordinate(ss) {
        return this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z + this.d
      }
      copyFromPoints(ss, Ms, qs) {
        const Ps = Ms.x - ss.x,
          as = Ms.y - ss.y,
          Ys = Ms.z - ss.z,
          bs = qs.x - ss.x,
          gs = qs.y - ss.y,
          vs = qs.z - ss.z,
          Fs = as * vs - Ys * gs,
          zs = Ys * bs - Ps * vs,
          Xs = Ps * gs - as * bs,
          ds = Math.sqrt(Fs * Fs + zs * zs + Xs * Xs);
        let os;
        return os = 0 !== ds ? 1 / ds : 0, this.normal.x = Fs * os, this.normal.y = zs * os, this.normal.z = Xs * os, this.d = -(this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z), this
      }
      isFrontFacingTo(ss, Ms) {
        return Ps.l.Dot(this.normal, ss) <= Ms
      }
      signedDistanceTo(ss) {
        return Ps.l.Dot(ss, this.normal) + this.d
      }
      static FromArray(ss) {
        return new as(ss[0], ss[1], ss[2], ss[3])
      }
      static FromPoints(ss, Ms, qs) {
        const Ps = new as(0, 0, 0, 0);
        return Ps.copyFromPoints(ss, Ms, qs), Ps
      }
      static FromPositionAndNormal(ss, Ms) {
        const qs = new as(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(ss, Ms, qs)
      }
      static FromPositionAndNormalToRef(ss, Ms, qs) {
        return qs.normal.uL(Ms), qs.normal.normalize(), qs.d = -ss.dot(qs.normal), qs
      }
      static SignedDistanceToPlaneFromPositionAndNormal(ss, Ms, qs) {
        const as = -(Ms.x * ss.x + Ms.y * ss.y + Ms.z * ss.z);
        return Ps.l.Dot(qs, Ms) + as
      }
    }
    as._TmpMatrix = Ps.c.Identity()
  },
  40063: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      Matrix: () => Ps.c,
      Quaternion: () => Ps.f,
      RegisterMathVector: () => Ps.g,
      TmpVectors: () => Ps.i,
      Vector2: () => Ps.k,
      uB: () => Ps.l,
      Vector4: () => Ps.o
    });
    var Ps = qs(40067);
    (0, Ps.g)()
  },
  41144: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps
    });
    class Ps {
      constructor(ss, Ms, qs, Ps) {
        this.x = ss, this.y = Ms, this.width = qs, this.height = Ps
      }
      toGlobal(ss, Ms) {
        return new Ps(this.x * ss, this.y * Ms, this.width * ss, this.height * Ms)
      }
      toGlobalToRef(ss, Ms, qs) {
        return qs.x = this.x * ss, qs.y = this.y * Ms, qs.width = this.width * ss, qs.height = this.height * Ms, this
      }
      clone() {
        return new Ps(this.x, this.y, this.width, this.height)
      }
    }
  },
  56677: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Fs
    });
    var Ps = qs(40067),
      as = qs(40101),
      Ys = qs(43523),
      bs = qs(40076),
      gs = qs(40196);
    class vs {
      constructor(ss, Ms, qs, Ps) {
        this.name = ss, this.worldAxisForNormal = Ms, this.worldAxisForFileX = qs, this.worldAxisForFileY = Ps
      }
    }
    class Fs {
      static _NearestPow2Floor(ss) {
        return ss <= 1 ? 1 : 1 << Math.floor(Math.log2(ss))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(ss) {
        if (!ss.isCube) return null;
        ss.kN()?.hB().flushFramebuffer();
        const Ms = ss.getSize().width,
          qs = ss._sphericalPolynomialTargetSize,
          Ps = qs > 0 ? this._NearestPow2Floor(qs) : 0,
          as = !ss.noMipmap && !0 === ss._texture?.generateMipMaps,
          Ys = Ps > 0 && Ps < Ms && as,
          bs = Ys ? Math.max(0, Math.round(Math.log2(Ms / Ps))) : 0,
          gs = Ys ? Math.max(1, Math.floor(Ms / Math.pow(2, bs))) : Ms,
          vs = ss.readPixels(0, bs, void 0, !1),
          Fs = ss.readPixels(1, bs, void 0, !1);
        let zs, Xs;
        ss.isRenderTarget ? (zs = ss.readPixels(3, bs, void 0, !1), Xs = ss.readPixels(2, bs, void 0, !1)) : (zs = ss.readPixels(2, bs, void 0, !1), Xs = ss.readPixels(3, bs, void 0, !1));
        const ds = ss.readPixels(4, bs, void 0, !1),
          os = ss.readPixels(5, bs, void 0, !1),
          Bs = ss.gammaSpace,
          Os = Ps > 0 && Ps < Ms && !Ys;
        return new Promise((ss => {
          Promise.all([Fs, vs, zs, Xs, ds, os]).then((qs => {
            let [as, Ys, bs, vs, Fs, zs] = qs, Xs = gs;
            if (Os) {
              const ss = 4;
              as = this._DownsampleFace(as, Ms, Ps, ss), Ys = this._DownsampleFace(Ys, Ms, Ps, ss), bs = this._DownsampleFace(bs, Ms, Ps, ss), vs = this._DownsampleFace(vs, Ms, Ps, ss), Fs = this._DownsampleFace(Fs, Ms, Ps, ss), zs = this._DownsampleFace(zs, Ms, Ps, ss), Xs = Ps
            }
            const ds = {
              size: Xs,
              right: Ys,
              left: as,
              up: bs,
              down: vs,
              front: Fs,
              back: zs,
              format: 5,
              type: as instanceof Float32Array ? 1 : 0,
              gammaSpace: Bs
            };
            ss(this.ConvertCubeMapToSphericalPolynomial(ds))
          }))
        }))
      }
      static _AreaElement(ss, Ms) {
        return Math.atan2(ss * Ms, Math.sqrt(ss * ss + Ms * Ms + 1))
      }
      static _DownsampleFace(ss, Ms, qs, Ps) {
        const as = ss instanceof Float32Array ? ss : Float32Array.from(ss),
          Ys = qs * qs * Ps,
          bs = new Float32Array(Ys),
          gs = Ms / qs,
          vs = 1 / (gs * gs);
        for (let zs = 0; zs < qs; zs++) {
          const ss = Math.floor(zs * gs),
            Ys = Math.floor((zs + 1) * gs);
          for (let Fs = 0; Fs < qs; Fs++) {
            const Xs = Math.floor(Fs * gs),
              ds = Math.floor((Fs + 1) * gs),
              os = (zs * qs + Fs) * Ps;
            for (let qs = 0; qs < Ps; qs++) {
              let gs = 0;
              for (let bs = ss; bs < Ys; bs++)
                for (let ss = Xs; ss < ds; ss++) gs += as[(bs * Ms + ss) * Ps + qs];
              bs[os + qs] = gs * vs
            }
          }
        }
        if (ss instanceof Float32Array) return bs;
        const Fs = new(0, ss.constructor)(Ys);
        for (let zs = 0; zs < Ys; zs++) Fs[zs] = bs[zs] + .5 | 0;
        return Fs
      }
      static ConvertCubeMapToSphericalPolynomial(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const qs = Ms > 0 ? this._NearestPow2Floor(Ms) : 0;
        if (qs > 0 && ss.size > qs) {
          const Ms = 5 === ss.format ? 4 : 3,
            Ps = ["right", "left", "up", "down", "front", "back"],
            as = {};
          for (const Ys of Ps) as[Ys] = this._DownsampleFace(ss[Ys], ss.size, qs, Ms);
          ss = {
            ...ss,
            ...as,
            size: qs
          }
        }
        const Ps = new Ys.d;
        let vs = 0;
        const Fs = 2 / ss.size,
          zs = Fs,
          Xs = .5 * Fs,
          ds = Xs - 1;
        for (let Ys = 0; Ys < 6; Ys++) {
          const Ms = this._FileFaces[Ys],
            qs = ss[Ms.name];
          let os = ds;
          const Bs = 5 === ss.format ? 4 : 3;
          for (let Ys = 0; Ys < ss.size; Ys++) {
            let Os = ds;
            for (let zs = 0; zs < ss.size; zs++) {
              const ds = Ms.worldAxisForFileX.scale(Os).add(Ms.worldAxisForFileY.scale(os)).add(Ms.worldAxisForNormal);
              ds.normalize();
              const is = this._AreaElement(Os - Xs, os - Xs) - this._AreaElement(Os - Xs, os + Xs) - this._AreaElement(Os + Xs, os - Xs) + this._AreaElement(Os + Xs, os + Xs);
              let Ds = qs[Ys * ss.size * Bs + zs * Bs + 0],
                ts = qs[Ys * ss.size * Bs + zs * Bs + 1],
                Gs = qs[Ys * ss.size * Bs + zs * Bs + 2];
              isNaN(Ds) && (Ds = 0), isNaN(ts) && (ts = 0), isNaN(Gs) && (Gs = 0), 0 === ss.type && (Ds /= 255, ts /= 255, Gs /= 255), ss.gammaSpace && (Ds = Math.pow((0, as.Clamp)(Ds), bs.i), ts = Math.pow((0, as.Clamp)(ts), bs.i), Gs = Math.pow((0, as.Clamp)(Gs), bs.i));
              const Zs = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const ss = Math.max(Ds, ts, Gs);
                if (ss > Zs) {
                  const Ms = Zs / ss;
                  Ds *= Ms, ts *= Ms, Gs *= Ms
                }
              } else Ds = (0, as.Clamp)(Ds, 0, Zs), ts = (0, as.Clamp)(ts, 0, Zs), Gs = (0, as.Clamp)(Gs, 0, Zs);
              const Us = new gs.c(Ds, ts, Gs);
              Ps.addLight(ds, Us, is), vs += is, Os += Fs
            }
            os += zs
          }
        }
        const os = 6 * (4 * Math.PI) / 6 / vs;
        return Ps.scaleInPlace(os), Ps.convertIncidentRadianceToIrradiance(), Ps.convertIrradianceToLambertianRadiance(), Ys.g.FromHarmonics(Ps)
      }
    }
    Fs._FileFaces = [new vs("right", new Ps.l(1, 0, 0), new Ps.l(0, 0, -1), new Ps.l(0, -1, 0)), new vs("left", new Ps.l(-1, 0, 0), new Ps.l(0, 0, 1), new Ps.l(0, -1, 0)), new vs("up", new Ps.l(0, 1, 0), new Ps.l(1, 0, 0), new Ps.l(0, 0, 1)), new vs("down", new Ps.l(0, -1, 0), new Ps.l(1, 0, 0), new Ps.l(0, 0, -1)), new vs("front", new Ps.l(0, 0, 1), new Ps.l(1, 0, 0), new Ps.l(0, -1, 0)), new vs("back", new Ps.l(0, 0, -1), new Ps.l(-1, 0, 0), new Ps.l(0, -1, 0))], Fs.MAX_HDRI_VALUE = 4096, Fs.PRESERVE_CLAMPED_COLORS = !1
  },
  56562: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ps.i,
      e: () => Ps.p
    });
    var Ps = qs(43580);
    (0, Ps.v)()
  },
  40945: (ss, Ms, qs) => {
    function Ps() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
        const Ms = 16 * Math.random() | 0;
        return ("x" === ss ? Ms : 3 & Ms | 8).toString(16)
      }))
    }
    qs.d(Ms, {
      b: () => Ps
    })
  },
  56721: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys
    });
    var Ps = qs(56709),
      as = qs(56727);
    class Ys {
      static ExpandRGBDTexture(ss) {
        const Ms = ss._texture;
        if (!Ms || !ss.isRGBD) return;
        const as = Ms.hB(),
          Ys = as.getCaps(),
          bs = Ms.isReady;
        let gs = !1;
        Ys.textureHalfFloatRender && Ys.textureHalfFloatLinearFiltering ? (gs = !0, Ms.type = 2) : Ys.textureFloatRender && Ys.textureFloatLinearFiltering && (gs = !0, Ms.type = 1), gs && (Ms.isReady = !1, Ms._isRGBD = !1, Ms.invertY = !1);
        const vs = async () => {
          const Ys = as.isWebGPU,
            bs = Ys ? 1 : 0;
          Ms.isReady = !1, Ys ? await qs.e(694).then((() => qs(67423))) : await qs.e(676).then((() => qs(67425)));
          const gs = new Ps.d("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, as, !1, void 0, Ms.type, void 0, null, !1, void 0, bs);
          gs.externalTextureSamplerBinding = !0;
          const vs = as.createRenderTargetTexture(Ms.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: Ms.samplingMode,
            type: Ms.type,
            format: 5
          });
          gs.onEffectCreatedObservable.addOnce((qs => {
            qs.executeWhenCompiled((() => {
              gs.onApply = ss => {
                ss._bindTexture("textureSampler", Ms), ss.setFloat2("scale", 1, 1)
              }, ss.kN()?.postProcessManager.directRender([gs], vs, !0), as.restoreDefaultFramebuffer(), as._releaseTexture(Ms), gs && gs.dispose(), vs._swapAndDie(Ms), Ms.isReady = !0
            }))
          }))
        };
        gs && (bs ? vs() : ss.onLoadObservable.addOnce(vs))
      }
      static async EncodeTextureToRGBD(ss, Ms) {
        let Ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return Ms.hB().isWebGPU ? await qs.e(695).then((() => qs(67435))) : await qs.e(677).then((() => qs(67429))), await (0, as.d)("rgbdEncode", ss, Ms, Ps, 1, 5)
      }
    }
  },
  67260: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      AsyncLoop: () => Ps.e,
      RegisterTools: () => Ps.h,
      Tools: () => Ps.j,
      className: () => Ps.l
    });
    var Ps = qs(43637);
    (0, Ps.h)()
  },
  56774: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as
    });
    class Ps {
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
        for (const Ms of this._workerInfos)
          if (Ms.idle) return this._execute(Ms, ss), !0;
        return !1
      }
      _execute(ss, Ms) {
        ss.idle = !1, ss.workerPromise.then((qs => {
          Ms(qs, (() => {
            const Ms = this._pendingActions.shift();
            Ms ? this._execute(ss, Ms) : ss.idle = !0
          }))
        }))
      }
    }
    class as extends Ps {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : as.DefaultOptions;
        super([]), this._maxWorkers = ss, this._createWorkerAsync = Ms, this._options = qs
      }
      push(ss) {
        if (!this._executeOnIdleWorker(ss))
          if (this._workerInfos.length < this._maxWorkers) {
            const Ms = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(Ms), this._execute(Ms, ss)
          } else this._pendingActions.push(ss)
      }
      _execute(ss, Ms) {
        ss.timeoutId && (clearTimeout(ss.timeoutId), delete ss.timeoutId), super._execute(ss, ((qs, Ps) => {
          Ms(qs, (() => {
            Ps(), ss.idle && (ss.timeoutId = setTimeout((() => {
              ss.workerPromise.then((ss => {
                ss.terminate()
              }));
              const Ms = this._workerInfos.indexOf(ss); - 1 !== Ms && this._workerInfos.splice(Ms, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    as.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  },
  67292: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      AbstractThreeMfSerializer: () => ug,
      BVHExporter: () => Sb,
      ContentTypeFileName: () => Og,
      DefaultXmlSerializerFormatOptions: () => Cb,
      DefaultXmlSerializerNumberOptions: () => yb,
      EXT_lights_area: () => Da,
      EXT_mesh_gpu_instancing: () => fP,
      EXT_texture_avif: () => bb,
      EXT_texture_webp: () => qb,
      GLTF2Export: () => TP,
      GLTFData: () => Fs,
      GetXmlFieldMeta: () => Tb,
      GetXmlName: () => lb,
      IsQualifiedName: () => pb,
      KHR_draco_mesh_compression: () => mP,
      KHR_interactivity: () => Xa,
      KHR_lights_punctual: () => ga,
      KHR_materials_anisotropy: () => Ua,
      KHR_materials_clearcoat: () => Sa,
      KHR_materials_coat: () => ka,
      KHR_materials_diffuse_roughness: () => lY,
      KHR_materials_diffuse_transmission: () => fa,
      KHR_materials_dispersion: () => ea,
      KHR_materials_emissive_strength: () => Va,
      KHR_materials_fuzz: () => dY,
      KHR_materials_ior: () => ma,
      KHR_materials_iridescence: () => PY,
      KHR_materials_openpbr: () => yY,
      KHR_materials_sheen: () => gY,
      KHR_materials_specular: () => JY,
      KHR_materials_transmission: () => GY,
      KHR_materials_unlit: () => EY,
      KHR_materials_volume: () => HY,
      KHR_materials_volume_scatter: () => kY,
      KHR_texture_basisu: () => jY,
      KHR_texture_transform: () => NY,
      Known3mfRelationshipTypes: () => Jg,
      KnownI3mfContentType: () => zg,
      Matrix3d: () => Ug,
      MatrixFormatter: () => Qg,
      ModelFileName: () => og,
      NumberFormatter: () => Nb,
      OBJExport: () => bs,
      Object3dDirName: () => dg,
      OpenXmlContentTypesNamespace: () => vg,
      OpenXmlRelationshipsNamespace: () => Fg,
      RegisterEXT_lights_area: () => Ga,
      RegisterEXT_mesh_gpu_instancing: () => yP,
      RegisterEXT_texture_avif: () => vb,
      RegisterEXT_texture_webp: () => ab,
      RegisterKHR_draco_mesh_compression: () => Ma,
      RegisterKHR_interactivity: () => oa,
      RegisterKHR_lights_punctual: () => Fa,
      RegisterKHR_materials_anisotropy: () => Wa,
      RegisterKHR_materials_clearcoat: () => Ha,
      RegisterKHR_materials_coat: () => La,
      RegisterKHR_materials_diffuse_roughness: () => fY,
      RegisterKHR_materials_diffuse_transmission: () => ya,
      RegisterKHR_materials_dispersion: () => Na,
      RegisterKHR_materials_emissive_strength: () => ra,
      RegisterKHR_materials_fuzz: () => BY,
      RegisterKHR_materials_ior: () => MY,
      RegisterKHR_materials_iridescence: () => YY,
      RegisterKHR_materials_openpbr: () => eY,
      RegisterKHR_materials_sheen: () => FY,
      RegisterKHR_materials_specular: () => DY,
      RegisterKHR_materials_transmission: () => UY,
      RegisterKHR_materials_unlit: () => SY,
      RegisterKHR_materials_volume: () => nY,
      RegisterKHR_materials_volume_scatter: () => LY,
      RegisterKHR_texture_basisu: () => sb,
      RegisterKHR_texture_transform: () => VY,
      RelationshipDirName: () => Xg,
      RelationshipFileName: () => Bg,
      ResolveFormatOptions: () => hb,
      ResolveNumberOptions: () => eb,
      STLExport: () => Fb,
      ST_ObjectType: () => gg,
      ST_Unit: () => bg,
      StringXmlWriter: () => qg,
      ThreeDimModelNamespace: () => ag,
      ThreeMf: () => Vg,
      ThreeMfBase: () => lg,
      ThreeMfBaseMaterials: () => Tg,
      ThreeMfBuild: () => Ag,
      ThreeMfComponent: () => Lg,
      ThreeMfComponents: () => xg,
      ThreeMfComponentsBuilder: () => yg,
      ThreeMfContentType: () => Dg,
      ThreeMfContentTypes: () => ig,
      ThreeMfDocument: () => Zg,
      ThreeMfDocumentBuilder: () => Ng,
      ThreeMfItem: () => fg,
      ThreeMfMaterialBuilder: () => eg,
      ThreeMfMesh: () => Hg,
      ThreeMfMeshBuilder: () => Cg,
      ThreeMfMeta: () => Eg,
      ThreeMfMetadataGroup: () => cg,
      ThreeMfModel: () => Wg,
      ThreeMfModelBuilder: () => hg,
      ThreeMfObject: () => pg,
      ThreeMfObjectBuilder: () => Rg,
      ThreeMfRelationship: () => Gg,
      ThreeMfRelationships: () => tg,
      ThreeMfResources: () => Sg,
      ThreeMfSerializer: () => jg,
      ThreeMfSerializerGlobalConfiguration: () => wg,
      ThreeMfTriangle: () => kg,
      ThreeMfTriangles: () => Ig,
      ThreeMfVertex: () => ng,
      ThreeMfVertices: () => Kg,
      ToQualifiedString: () => Rb,
      TokenType: () => sg,
      TriangleSetsNamespace: () => Yg,
      USDZExportAsync: () => Eb,
      Utf8XmlWriterToBytes: () => Pg,
      XmlAttr: () => xb,
      XmlBuilder: () => Mg,
      XmlElem: () => Lb,
      XmlIgnore: () => kb,
      XmlName: () => Ib,
      XmlNameToParts: () => fb,
      XmlSerializer: () => jb,
      _ConvertToGLTFPBRMetallicRoughness: () => Sq,
      _SolveMetallic: () => cq,
      __IGLTFExporterExtension: () => gs
    });
    var Ps = qs(40063),
      as = qs(67260),
      Ys = qs(43825);
    class bs {
      static OBJ(ss, Ms, qs, bs) {
        const gs = [];
        let vs = 1,
          Fs = 1;
        Ms && (qs || (qs = "mat"), gs.push("mtllib " + qs + ".mtl"));
        for (let zs = 0; zs < ss.length; zs++) {
          const qs = ss[zs],
            Xs = qs.name || `mesh${zs}}`;
          gs.push(`o ${Xs}`);
          let ds = null;
          if (bs) {
            const ss = qs.computeWorldMatrix(!0);
            ds = new Ps.Matrix, ss.invertToRef(ds), qs.bakeTransformIntoVertices(ss)
          }
          if (Ms) {
            const ss = qs.material;
            ss && gs.push("usemtl " + ss.id)
          }
          const os = qs.geometry;
          if (!os) {
            as.Tools.Warn("No geometry is present on the mesh");
            continue
          }
          const Bs = os.getVerticesData("position"),
            Os = os.getVerticesData("normal"),
            is = os.getVerticesData("uv"),
            Ds = os.Mgs();
          let ts = 0,
            Gs = 0;
          if (!Bs || !Ds) {
            as.Tools.Warn("There are no position vertices or indices on the mesh!");
            continue
          }
          const Zs = ss[0].kN().useRightHandedSystem ? 1 : -1;
          for (let ss = 0; ss < Bs.length; ss += 3) gs.push("v " + Bs[ss] * Zs + " " + Bs[ss + 1] + " " + Bs[ss + 2]), ts++;
          if (null != Os)
            for (let ss = 0; ss < Os.length; ss += 3) gs.push("vn " + Os[ss] * Zs + " " + Os[ss + 1] + " " + Os[ss + 2]);
          if (null != is)
            for (let ss = 0; ss < is.length; ss += 2) gs.push("vt " + is[ss] + " " + is[ss + 1]), Gs++;
          const Us = ["", "", ""],
            Qs = (qs.material || qs.kN().defaultMaterial)._getEffectiveOrientation(qs),
            [Ws, Es] = Qs === Ys.b.ClockWiseSideOrientation ? [2, 1] : [1, 2];
          for (let ss = 0; ss < Ds.length; ss += 3) {
            const Ms = [String(Ds[ss] + vs), String(Ds[ss + Ws] + vs), String(Ds[ss + Es] + vs)],
              qs = [String(Ds[ss] + Fs), String(Ds[ss + Ws] + Fs), String(Ds[ss + Es] + Fs)],
              Ps = Ms,
              as = null != is ? qs : Us,
              Ys = null != Os ? Ms : Us;
            gs.push("f " + Ps[0] + "/" + as[0] + "/" + Ys[0] + " " + Ps[1] + "/" + as[1] + "/" + Ys[1] + " " + Ps[2] + "/" + as[2] + "/" + Ys[2])
          }
          bs && ds && qs.bakeTransformIntoVertices(ds), vs += ts, Fs += Gs
        }
        return gs.join("\n")
      }
      static MTL(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mat1";
        const qs = [],
          Ps = ss.material;
        qs.push("newmtl " + Ms), qs.push("  Ns " + Ps.specularPower.toFixed(4)), qs.push("  Ni 1.5000"), qs.push("  d " + Ps.alpha.toFixed(4)), qs.push("  Tr 0.0000"), qs.push("  Tf 1.0000 1.0000 1.0000"), qs.push("  illum 2"), qs.push("  Ka " + Ps.ambientColor.r.toFixed(4) + " " + Ps.ambientColor.g.toFixed(4) + " " + Ps.ambientColor.b.toFixed(4)), qs.push("  Kd " + Ps.diffuseColor.r.toFixed(4) + " " + Ps.diffuseColor.g.toFixed(4) + " " + Ps.diffuseColor.b.toFixed(4)), qs.push("  Ks " + Ps.specularColor.r.toFixed(4) + " " + Ps.specularColor.g.toFixed(4) + " " + Ps.specularColor.b.toFixed(4)), qs.push("  Ke " + Ps.emissiveColor.r.toFixed(4) + " " + Ps.emissiveColor.g.toFixed(4) + " " + Ps.emissiveColor.b.toFixed(4));
        Ps.ambientTexture && qs.push("  map_Ka " + Ps.ambientTexture.name), Ps.diffuseTexture && qs.push("  map_Kd " + Ps.diffuseTexture.name), Ps.specularTexture && qs.push("  map_Ks " + Ps.specularTexture.name), Ps.bumpTexture && qs.push("  map_bump -imfchan z " + Ps.bumpTexture.name), Ps.opacityTexture && qs.push("  map_d " + Ps.opacityTexture.name);
        return qs.join("\n")
      }
    }
    var gs = 0,
      vs = qs(56562);
    class Fs {
      constructor() {
        this.files = {}
      }
      get glTFFiles() {
        return this.files
      }
      downloadFiles() {
        for (const ss in this.files) {
          const Ms = this.files[ss],
            qs = new Blob([Ms], {
              type: (0, vs.d)(ss)
            });
          as.Tools.Download(qs, ss)
        }
      }
    }
    var zs = qs(44641),
      Xs = qs(44585),
      ds = qs(56547),
      os = qs(44601),
      Bs = qs(43349),
      Os = qs(40091),
      is = qs(40192),
      Ds = qs(40101);
    const ts = Ds.HighestCommonFactor,
      Gs = {
        ...Ds,
        TwoPi: 2 * Math.PI,
        Sign: Math.sign,
        Log2: Math.log2,
        HCF: ts
      };
    var Zs = qs(56727),
      Us = qs(44622),
      Qs = qs(56501),
      Ws = qs(56509),
      Es = qs(56747);
    (0, Es.RegisterDumpTools)();
    var cs = qs(43529),
      Ss = qs(43533),
      ps = qs(41789),
      Hs = qs(43646),
      Ks = qs(44014),
      ns = qs(56721);
    let Is = 0;
    const ks = (ss, Ms, qs, Ps) => {
        if (!ss[qs]) {
          const as = ss.useDelayedTextureLoading;
          ss.useDelayedTextureLoading = !1;
          const Ys = ss._blockEntityCollection;
          ss._blockEntityCollection = !1;
          const bs = Ks.e.CreateFromBase64String(Ms, Ps + Is++, ss, !0, !1, Ks.e.BILINEAR_SAMPLINGMODE);
          ss._blockEntityCollection = Ys;
          const gs = ss.hB().getLoadedTexturesCache(),
            vs = gs.indexOf(bs.getInternalTexture()); - 1 !== vs && gs.splice(vs, 1), bs.isRGBD = !0, bs.wrapU = Ks.e.CLAMP_ADDRESSMODE, bs.wrapV = Ks.e.CLAMP_ADDRESSMODE, ss[qs] = bs, ss.useDelayedTextureLoading = as, ns.b.ExpandRGBDTexture(bs);
          const Fs = ss.hB().eB.add((() => {
            bs.isRGBD = !0;
            const Ms = ss.onBeforeRenderObservable.add((() => {
              bs.isReady() && (ss.onBeforeRenderObservable.remove(Ms), ns.b.ExpandRGBDTexture(bs))
            }))
          }));
          ss.lN.add((() => {
            ss.hB().eB.remove(Fs)
          }))
        }
        return ss[qs]
      },
      xs = ss => ks(ss, "data:image/png;base64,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", "environmentBRDFTexture", "EnvironmentBRDFTexture"),
      Ls = ss => ks(ss, "data:image/png;base64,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", "environmentFuzzBRDFTexture", "EnvironmentFuzzBRDFTexture"),
      Ts = ss => ks(ss, "data:image/png;base64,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", "openPBREnvironmentBRDFTexture", "OpenPBREnvironmentBRDFTexture");
    var ls = qs(43633),
      As = qs(40067),
      fs = qs(43680),
      Rs = qs(43819),
      ys = qs(43900);
    class Cs extends Rs.c {
      constructor() {
        super(...arguments), this.BRDF_V_HEIGHT_CORRELATED = !1, this.MS_BRDF_ENERGY_CONSERVATION = !1, this.SPHERICAL_HARMONICS = !1, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !1, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 0, this.CONDUCTOR_SPECULAR_MODEL = 0
      }
    }
    let es = (() => {
      var ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs;
      let zs, Xs, ds, os, Bs, Os, is, Ds, ts, Gs = ys.e,
        Zs = [],
        Us = [],
        Qs = [],
        Ws = [],
        Es = [],
        ps = [],
        Hs = [],
        Ks = [],
        ns = [],
        Is = [],
        ks = [],
        xs = [],
        Ls = [],
        Ts = [],
        ls = [],
        As = [],
        fs = [],
        Rs = [];
      return ss = class extends Gs {
        get useEnergyConservation() {
          return (0, cs.d)(this, Ms, "f")
        }
        set useEnergyConservation(ss) {
          (0, cs.f)(this, Ms, ss, "f")
        }
        get useSmithVisibilityHeightCorrelated() {
          return (0, cs.d)(this, qs, "f")
        }
        set useSmithVisibilityHeightCorrelated(ss) {
          (0, cs.f)(this, qs, ss, "f")
        }
        get useSphericalHarmonics() {
          return (0, cs.d)(this, Ps, "f")
        }
        set useSphericalHarmonics(ss) {
          (0, cs.f)(this, Ps, ss, "f")
        }
        get useSpecularGlossinessInputEnergyConservation() {
          return (0, cs.d)(this, as, "f")
        }
        set useSpecularGlossinessInputEnergyConservation(ss) {
          (0, cs.f)(this, as, ss, "f")
        }
        get mixIblRadianceWithIrradiance() {
          return (0, cs.d)(this, Ys, "f")
        }
        set mixIblRadianceWithIrradiance(ss) {
          (0, cs.f)(this, Ys, ss, "f")
        }
        get useLegacySpecularEnergyConservation() {
          return (0, cs.d)(this, bs, "f")
        }
        set useLegacySpecularEnergyConservation(ss) {
          (0, cs.f)(this, bs, ss, "f")
        }
        get baseDiffuseModel() {
          return (0, cs.d)(this, gs, "f")
        }
        set baseDiffuseModel(ss) {
          (0, cs.f)(this, gs, ss, "f")
        }
        get dielectricSpecularModel() {
          return (0, cs.d)(this, vs, "f")
        }
        set dielectricSpecularModel(ss) {
          (0, cs.f)(this, vs, ss, "f")
        }
        get conductorSpecularModel() {
          return (0, cs.d)(this, Fs, "f")
        }
        set conductorSpecularModel(ss) {
          (0, cs.f)(this, Fs, ss, "f")
        }
        _markAllSubMeshesAsMiscDirty() {
          this._internalMarkAllSubMeshesAsMiscDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(zs) {
          let Xs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(zs, "PBRBRDF", 90, new Cs, Xs), this._useEnergyConservation = ss.DEFAULT_USE_ENERGY_CONSERVATION, Ms.set(this, (0, cs.m)(this, Zs, ss.DEFAULT_USE_ENERGY_CONSERVATION)), this._useSmithVisibilityHeightCorrelated = ((0, cs.m)(this, Us), ss.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED), qs.set(this, (0, cs.m)(this, Qs, ss.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED)), this._useSphericalHarmonics = ((0, cs.m)(this, Ws), ss.DEFAULT_USE_SPHERICAL_HARMONICS), Ps.set(this, (0, cs.m)(this, Es, ss.DEFAULT_USE_SPHERICAL_HARMONICS)), this._useSpecularGlossinessInputEnergyConservation = ((0, cs.m)(this, ps), ss.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION), as.set(this, (0, cs.m)(this, Hs, ss.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION)), this._mixIblRadianceWithIrradiance = ((0, cs.m)(this, Ks), ss.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE), Ys.set(this, (0, cs.m)(this, ns, ss.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE)), this._useLegacySpecularEnergyConservation = ((0, cs.m)(this, Is), ss.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION), bs.set(this, (0, cs.m)(this, ks, ss.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION)), this._baseDiffuseModel = ((0, cs.m)(this, xs), ss.DEFAULT_DIFFUSE_MODEL), gs.set(this, (0, cs.m)(this, Ls, ss.DEFAULT_DIFFUSE_MODEL)), this._dielectricSpecularModel = ((0, cs.m)(this, Ts), ss.DEFAULT_DIELECTRIC_SPECULAR_MODEL), vs.set(this, (0, cs.m)(this, ls, ss.DEFAULT_DIELECTRIC_SPECULAR_MODEL)), this._conductorSpecularModel = ((0, cs.m)(this, As), ss.DEFAULT_CONDUCTOR_SPECULAR_MODEL), Fs.set(this, (0, cs.m)(this, fs, ss.DEFAULT_CONDUCTOR_SPECULAR_MODEL)), this._internalMarkAllSubMeshesAsMiscDirty = (0, cs.m)(this, Rs), this._internalMarkAllSubMeshesAsMiscDirty = zs._dirtyCallbacks[16], this._enable(!0)
        }
        prepareDefines(ss) {
          ss.BRDF_V_HEIGHT_CORRELATED = this._useSmithVisibilityHeightCorrelated, ss.MS_BRDF_ENERGY_CONSERVATION = this._useEnergyConservation && this._useSmithVisibilityHeightCorrelated, ss.SPHERICAL_HARMONICS = this._useSphericalHarmonics, ss.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = this._useSpecularGlossinessInputEnergyConservation, ss.MIX_IBL_RADIANCE_WITH_IRRADIANCE = this._mixIblRadianceWithIrradiance && !this._material._disableLighting, ss.LEGACY_SPECULAR_ENERGY_CONSERVATION = this._useLegacySpecularEnergyConservation, ss.BASE_DIFFUSE_MODEL = this._baseDiffuseModel, ss.DIELECTRIC_SPECULAR_MODEL = this._dielectricSpecularModel, ss.CONDUCTOR_SPECULAR_MODEL = this._conductorSpecularModel
        }
        getClassName() {
          return "PBRBRDFConfiguration"
        }
      }, Ms = new WeakMap, qs = new WeakMap, Ps = new WeakMap, as = new WeakMap, Ys = new WeakMap, bs = new WeakMap, gs = new WeakMap, vs = new WeakMap, Fs = new WeakMap, (() => {
        const Ms = "function" === typeof Symbol && Symbol.metadata ? Object.create(Gs[Symbol.metadata] ?? null) : void 0;
        zs = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsMiscDirty")], Xs = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsMiscDirty")], ds = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsMiscDirty")], os = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsMiscDirty")], Bs = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsMiscDirty")], Os = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsMiscDirty")], is = [(0, Ss.M)("baseDiffuseModel"), (0, Ss.g)("_markAllSubMeshesAsMiscDirty")], Ds = [(0, Ss.M)("dielectricSpecularModel"), (0, Ss.g)("_markAllSubMeshesAsMiscDirty")], ts = [(0, Ss.M)("conductorSpecularModel"), (0, Ss.g)("_markAllSubMeshesAsMiscDirty")], (0, cs.i)(ss, null, zs, {
          kind: "accessor",
          name: "useEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: ss => "useEnergyConservation" in ss,
            get: ss => ss.useEnergyConservation,
            set: (ss, Ms) => {
              ss.useEnergyConservation = Ms
            }
          },
          metadata: Ms
        }, Zs, Us), (0, cs.i)(ss, null, Xs, {
          kind: "accessor",
          name: "useSmithVisibilityHeightCorrelated",
          static: !1,
          private: !1,
          access: {
            has: ss => "useSmithVisibilityHeightCorrelated" in ss,
            get: ss => ss.useSmithVisibilityHeightCorrelated,
            set: (ss, Ms) => {
              ss.useSmithVisibilityHeightCorrelated = Ms
            }
          },
          metadata: Ms
        }, Qs, Ws), (0, cs.i)(ss, null, ds, {
          kind: "accessor",
          name: "useSphericalHarmonics",
          static: !1,
          private: !1,
          access: {
            has: ss => "useSphericalHarmonics" in ss,
            get: ss => ss.useSphericalHarmonics,
            set: (ss, Ms) => {
              ss.useSphericalHarmonics = Ms
            }
          },
          metadata: Ms
        }, Es, ps), (0, cs.i)(ss, null, os, {
          kind: "accessor",
          name: "useSpecularGlossinessInputEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: ss => "useSpecularGlossinessInputEnergyConservation" in ss,
            get: ss => ss.useSpecularGlossinessInputEnergyConservation,
            set: (ss, Ms) => {
              ss.useSpecularGlossinessInputEnergyConservation = Ms
            }
          },
          metadata: Ms
        }, Hs, Ks), (0, cs.i)(ss, null, Bs, {
          kind: "accessor",
          name: "mixIblRadianceWithIrradiance",
          static: !1,
          private: !1,
          access: {
            has: ss => "mixIblRadianceWithIrradiance" in ss,
            get: ss => ss.mixIblRadianceWithIrradiance,
            set: (ss, Ms) => {
              ss.mixIblRadianceWithIrradiance = Ms
            }
          },
          metadata: Ms
        }, ns, Is), (0, cs.i)(ss, null, Os, {
          kind: "accessor",
          name: "useLegacySpecularEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: ss => "useLegacySpecularEnergyConservation" in ss,
            get: ss => ss.useLegacySpecularEnergyConservation,
            set: (ss, Ms) => {
              ss.useLegacySpecularEnergyConservation = Ms
            }
          },
          metadata: Ms
        }, ks, xs), (0, cs.i)(ss, null, is, {
          kind: "accessor",
          name: "baseDiffuseModel",
          static: !1,
          private: !1,
          access: {
            has: ss => "baseDiffuseModel" in ss,
            get: ss => ss.baseDiffuseModel,
            set: (ss, Ms) => {
              ss.baseDiffuseModel = Ms
            }
          },
          metadata: Ms
        }, Ls, Ts), (0, cs.i)(ss, null, Ds, {
          kind: "accessor",
          name: "dielectricSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: ss => "dielectricSpecularModel" in ss,
            get: ss => ss.dielectricSpecularModel,
            set: (ss, Ms) => {
              ss.dielectricSpecularModel = Ms
            }
          },
          metadata: Ms
        }, ls, As), (0, cs.i)(ss, null, ts, {
          kind: "accessor",
          name: "conductorSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: ss => "conductorSpecularModel" in ss,
            get: ss => ss.conductorSpecularModel,
            set: (ss, Ms) => {
              ss.conductorSpecularModel = Ms
            }
          },
          metadata: Ms
        }, fs, Rs), Ms && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ms
        })
      })(), ss.DEFAULT_USE_ENERGY_CONSERVATION = !0, ss.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED = !0, ss.DEFAULT_USE_SPHERICAL_HARMONICS = !0, ss.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION = !0, ss.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, ss.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION = !0, ss.DEFAULT_DIFFUSE_MODEL = 0, ss.DEFAULT_DIELECTRIC_SPECULAR_MODEL = 0, ss.DEFAULT_CONDUCTOR_SPECULAR_MODEL = 0, ss
    })();
    var hs = qs(43806),
      Ns = qs(40196),
      us = qs(43813),
      Vs = qs(43652),
      ws = qs(43891),
      rs = qs(43884),
      ms = qs(43896),
      sM = qs(43868);
    class MM extends Rs.c {
      constructor() {
        super(...arguments), this.CLEARCOAT = !1, this.CLEARCOAT_DEFAULTIOR = !1, this.CLEARCOAT_TEXTURE = !1, this.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this.CLEARCOAT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, this.CLEARCOAT_BUMP = !1, this.CLEARCOAT_BUMPDIRECTUV = 0, this.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, this.CLEARCOAT_REMAP_F0 = !1, this.CLEARCOAT_TINT = !1, this.CLEARCOAT_TINT_TEXTURE = !1, this.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TINT_GAMMATEXTURE = !1
      }
    }
    let qM = (() => {
      var ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs;
      let zs, Xs, ds, os, Bs, Os, is, Ds, ts, Gs, Zs, Us, Qs, Ws, Es = ys.e,
        ps = [],
        Hs = [],
        Ks = [],
        ns = [],
        Is = [],
        ks = [],
        xs = [],
        Ls = [],
        Ts = [],
        ls = [],
        As = [],
        fs = [],
        Rs = [],
        Cs = [],
        es = [],
        hs = [],
        us = [],
        Vs = [],
        ws = [],
        ms = [],
        qM = [],
        PM = [],
        aM = [],
        YM = [],
        bM = [],
        gM = [],
        vM = [],
        FM = [];
      return ss = class extends Es {
        get isEnabled() {
          return (0, cs.d)(this, Ms, "f")
        }
        set isEnabled(ss) {
          (0, cs.f)(this, Ms, ss, "f")
        }
        get indexOfRefraction() {
          return (0, cs.d)(this, qs, "f")
        }
        set indexOfRefraction(ss) {
          (0, cs.f)(this, qs, ss, "f")
        }
        get texture() {
          return (0, cs.d)(this, Ps, "f")
        }
        set texture(ss) {
          (0, cs.f)(this, Ps, ss, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, cs.d)(this, as, "f")
        }
        set useRoughnessFromMainTexture(ss) {
          (0, cs.f)(this, as, ss, "f")
        }
        get textureRoughness() {
          return (0, cs.d)(this, Ys, "f")
        }
        set textureRoughness(ss) {
          (0, cs.f)(this, Ys, ss, "f")
        }
        get remapF0OnInterfaceChange() {
          return (0, cs.d)(this, bs, "f")
        }
        set remapF0OnInterfaceChange(ss) {
          (0, cs.f)(this, bs, ss, "f")
        }
        get bumpTexture() {
          return (0, cs.d)(this, gs, "f")
        }
        set bumpTexture(ss) {
          (0, cs.f)(this, gs, ss, "f")
        }
        get isTintEnabled() {
          return (0, cs.d)(this, vs, "f")
        }
        set isTintEnabled(ss) {
          (0, cs.f)(this, vs, ss, "f")
        }
        get tintTexture() {
          return (0, cs.d)(this, Fs, "f")
        }
        set tintTexture(ss) {
          (0, cs.f)(this, Fs, ss, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(zs) {
          let Xs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(zs, "PBRClearCoat", 100, new MM, Xs), this._isEnabled = !1, Ms.set(this, (0, cs.m)(this, ps, !1)), this.intensity = ((0, cs.m)(this, Hs), (0, cs.m)(this, Ks, 1)), this.roughness = ((0, cs.m)(this, ns), (0, cs.m)(this, Is, 0)), this._indexOfRefraction = ((0, cs.m)(this, ks), ss._DefaultIndexOfRefraction), qs.set(this, (0, cs.m)(this, xs, ss._DefaultIndexOfRefraction)), this._texture = ((0, cs.m)(this, Ls), null), Ps.set(this, (0, cs.m)(this, Ts, null)), this._useRoughnessFromMainTexture = ((0, cs.m)(this, ls), !0), as.set(this, (0, cs.m)(this, As, !0)), this._textureRoughness = ((0, cs.m)(this, fs), null), Ys.set(this, (0, cs.m)(this, Rs, null)), this._remapF0OnInterfaceChange = ((0, cs.m)(this, Cs), !0), bs.set(this, (0, cs.m)(this, es, !0)), this._bumpTexture = ((0, cs.m)(this, hs), null), gs.set(this, (0, cs.m)(this, us, null)), this._isTintEnabled = ((0, cs.m)(this, Vs), !1), vs.set(this, (0, cs.m)(this, ws, !1)), this.tintColor = ((0, cs.m)(this, ms), (0, cs.m)(this, qM, Ns.c.White())), this.tintColorAtDistance = ((0, cs.m)(this, PM), (0, cs.m)(this, aM, 1)), this.tintThickness = ((0, cs.m)(this, YM), (0, cs.m)(this, bM, 1)), this._tintTexture = ((0, cs.m)(this, gM), null), Fs.set(this, (0, cs.m)(this, vM, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, cs.m)(this, FM), this._internalMarkAllSubMeshesAsTexturesDirty = zs._dirtyCallbacks[1]
        }
        isReadyForSubMesh(ss, Ms, qs) {
          if (!this._isEnabled) return !0;
          const Ps = this._material._disableBumpMap;
          if (ss._areTexturesDirty && Ms.texturesEnabled) {
            if (this._texture && rs.e.ClearCoatTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && rs.e.ClearCoatTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1;
            if (qs.getCaps().standardDerivatives && this._bumpTexture && rs.e.ClearCoatBumpTextureEnabled && !Ps && !this._bumpTexture.isReady()) return !1;
            if (this._isTintEnabled && this._tintTexture && rs.e.ClearCoatTintTextureEnabled && !this._tintTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(Ms, qs) {
          this._isEnabled ? (Ms.CLEARCOAT = !0, Ms.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, Ms.CLEARCOAT_REMAP_F0 = this._remapF0OnInterfaceChange, Ms._areTexturesDirty && qs.texturesEnabled && (this._texture && rs.e.ClearCoatTextureEnabled ? (0, sM._)(this._texture, Ms, "CLEARCOAT_TEXTURE") : Ms.CLEARCOAT_TEXTURE = !1, this._textureRoughness && rs.e.ClearCoatTextureEnabled ? (0, sM._)(this._textureRoughness, Ms, "CLEARCOAT_TEXTURE_ROUGHNESS") : Ms.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this._bumpTexture && rs.e.ClearCoatBumpTextureEnabled ? (0, sM._)(this._bumpTexture, Ms, "CLEARCOAT_BUMP") : Ms.CLEARCOAT_BUMP = !1, Ms.CLEARCOAT_DEFAULTIOR = this._indexOfRefraction === ss._DefaultIndexOfRefraction, this._isTintEnabled ? (Ms.CLEARCOAT_TINT = !0, this._tintTexture && rs.e.ClearCoatTintTextureEnabled ? ((0, sM._)(this._tintTexture, Ms, "CLEARCOAT_TINT_TEXTURE"), Ms.CLEARCOAT_TINT_GAMMATEXTURE = this._tintTexture.gammaSpace) : Ms.CLEARCOAT_TINT_TEXTURE = !1) : (Ms.CLEARCOAT_TINT = !1, Ms.CLEARCOAT_TINT_TEXTURE = !1))) : (Ms.CLEARCOAT = !1, Ms.CLEARCOAT_TEXTURE = !1, Ms.CLEARCOAT_TEXTURE_ROUGHNESS = !1, Ms.CLEARCOAT_BUMP = !1, Ms.CLEARCOAT_TINT = !1, Ms.CLEARCOAT_TINT_TEXTURE = !1, Ms.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, Ms.CLEARCOAT_DEFAULTIOR = !1, Ms.CLEARCOAT_TEXTUREDIRECTUV = 0, Ms.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, Ms.CLEARCOAT_BUMPDIRECTUV = 0, Ms.CLEARCOAT_REMAP_F0 = !1, Ms.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, Ms.CLEARCOAT_TINT_GAMMATEXTURE = !1)
        }
        bindForSubMesh(ss, Ms, qs, Ps) {
          if (!this._isEnabled) return;
          const as = Ps.materialDefines,
            Ys = this._material.isFrozen,
            bs = this._material._disableBumpMap,
            gs = this._material._invertNormalMapX,
            vs = this._material._invertNormalMapY;
          if (!ss.useUbo || !Ys || !ss.isSync) {
            (this._texture || this._textureRoughness) && rs.e.ClearCoatTextureEnabled && (ss.updateFloat4("vClearCoatInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, sM.v)(this._texture, ss, "clearCoat"), this._textureRoughness && !as.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, sM.v)(this._textureRoughness, ss, "clearCoatRoughness")), this._bumpTexture && qs.getCaps().standardDerivatives && rs.e.ClearCoatTextureEnabled && !bs && (ss.updateFloat2("vClearCoatBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level), (0, sM.v)(this._bumpTexture, ss, "clearCoatBump"), Ms._mirroredCameraPosition ? ss.updateFloat2("vClearCoatTangentSpaceParams", gs ? 1 : -1, vs ? 1 : -1) : ss.updateFloat2("vClearCoatTangentSpaceParams", gs ? -1 : 1, vs ? -1 : 1)), this._tintTexture && rs.e.ClearCoatTintTextureEnabled && (ss.updateFloat2("vClearCoatTintInfos", this._tintTexture.coordinatesIndex, this._tintTexture.level), (0, sM.v)(this._tintTexture, ss, "clearCoatTint")), ss.updateFloat2("vClearCoatParams", this.intensity, this.roughness);
            const Ps = 1 - this._indexOfRefraction,
              Ys = 1 + this._indexOfRefraction,
              Fs = Math.pow(-Ps / Ys, 2),
              zs = 1 / this._indexOfRefraction;
            ss.updateFloat4("vClearCoatRefractionParams", Fs, zs, Ps, Ys), this._isTintEnabled && (ss.updateFloat4("vClearCoatTintParams", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintThickness)), ss.updateFloat("clearCoatColorAtDistance", Math.max(1e-5, this.tintColorAtDistance)))
          }
          Ms.texturesEnabled && (this._texture && rs.e.ClearCoatTextureEnabled && ss.setTexture("clearCoatSampler", this._texture), this._textureRoughness && !as.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && rs.e.ClearCoatTextureEnabled && ss.setTexture("clearCoatRoughnessSampler", this._textureRoughness), this._bumpTexture && qs.getCaps().standardDerivatives && rs.e.ClearCoatBumpTextureEnabled && !bs && ss.setTexture("clearCoatBumpSampler", this._bumpTexture), this._isTintEnabled && this._tintTexture && rs.e.ClearCoatTintTextureEnabled && ss.setTexture("clearCoatTintSampler", this._tintTexture))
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
        addFallbacks(ss, Ms, qs) {
          return ss.CLEARCOAT_BUMP && Ms.addFallback(qs++, "CLEARCOAT_BUMP"), ss.CLEARCOAT_TINT && Ms.addFallback(qs++, "CLEARCOAT_TINT"), ss.CLEARCOAT && Ms.addFallback(qs++, "CLEARCOAT"), qs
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
      }, Ms = new WeakMap, qs = new WeakMap, Ps = new WeakMap, as = new WeakMap, Ys = new WeakMap, bs = new WeakMap, gs = new WeakMap, vs = new WeakMap, Fs = new WeakMap, (() => {
        const Ms = "function" === typeof Symbol && Symbol.metadata ? Object.create(Es[Symbol.metadata] ?? null) : void 0;
        zs = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Xs = [(0, Ss.M)()], ds = [(0, Ss.M)()], os = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Bs = [(0, Ss.G)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Os = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], is = [(0, Ss.G)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Ds = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], ts = [(0, Ss.G)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Gs = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Zs = [(0, Ss.o)()], Us = [(0, Ss.M)()], Qs = [(0, Ss.M)()], Ws = [(0, Ss.G)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], (0, cs.i)(ss, null, zs, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isEnabled" in ss,
            get: ss => ss.isEnabled,
            set: (ss, Ms) => {
              ss.isEnabled = Ms
            }
          },
          metadata: Ms
        }, ps, Hs), (0, cs.i)(ss, null, os, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: ss => "indexOfRefraction" in ss,
            get: ss => ss.indexOfRefraction,
            set: (ss, Ms) => {
              ss.indexOfRefraction = Ms
            }
          },
          metadata: Ms
        }, xs, Ls), (0, cs.i)(ss, null, Bs, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ss => "texture" in ss,
            get: ss => ss.texture,
            set: (ss, Ms) => {
              ss.texture = Ms
            }
          },
          metadata: Ms
        }, Ts, ls), (0, cs.i)(ss, null, Os, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "useRoughnessFromMainTexture" in ss,
            get: ss => ss.useRoughnessFromMainTexture,
            set: (ss, Ms) => {
              ss.useRoughnessFromMainTexture = Ms
            }
          },
          metadata: Ms
        }, As, fs), (0, cs.i)(ss, null, is, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: ss => "textureRoughness" in ss,
            get: ss => ss.textureRoughness,
            set: (ss, Ms) => {
              ss.textureRoughness = Ms
            }
          },
          metadata: Ms
        }, Rs, Cs), (0, cs.i)(ss, null, Ds, {
          kind: "accessor",
          name: "remapF0OnInterfaceChange",
          static: !1,
          private: !1,
          access: {
            has: ss => "remapF0OnInterfaceChange" in ss,
            get: ss => ss.remapF0OnInterfaceChange,
            set: (ss, Ms) => {
              ss.remapF0OnInterfaceChange = Ms
            }
          },
          metadata: Ms
        }, es, hs), (0, cs.i)(ss, null, ts, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "bumpTexture" in ss,
            get: ss => ss.bumpTexture,
            set: (ss, Ms) => {
              ss.bumpTexture = Ms
            }
          },
          metadata: Ms
        }, us, Vs), (0, cs.i)(ss, null, Gs, {
          kind: "accessor",
          name: "isTintEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isTintEnabled" in ss,
            get: ss => ss.isTintEnabled,
            set: (ss, Ms) => {
              ss.isTintEnabled = Ms
            }
          },
          metadata: Ms
        }, ws, ms), (0, cs.i)(ss, null, Ws, {
          kind: "accessor",
          name: "tintTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "tintTexture" in ss,
            get: ss => ss.tintTexture,
            set: (ss, Ms) => {
              ss.tintTexture = Ms
            }
          },
          metadata: Ms
        }, vM, FM), (0, cs.i)(null, null, Xs, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "intensity" in ss,
            get: ss => ss.intensity,
            set: (ss, Ms) => {
              ss.intensity = Ms
            }
          },
          metadata: Ms
        }, Ks, ns), (0, cs.i)(null, null, ds, {
          kind: "field",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: ss => "roughness" in ss,
            get: ss => ss.roughness,
            set: (ss, Ms) => {
              ss.roughness = Ms
            }
          },
          metadata: Ms
        }, Is, ks), (0, cs.i)(null, null, Zs, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "tintColor" in ss,
            get: ss => ss.tintColor,
            set: (ss, Ms) => {
              ss.tintColor = Ms
            }
          },
          metadata: Ms
        }, qM, PM), (0, cs.i)(null, null, Us, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: ss => "tintColorAtDistance" in ss,
            get: ss => ss.tintColorAtDistance,
            set: (ss, Ms) => {
              ss.tintColorAtDistance = Ms
            }
          },
          metadata: Ms
        }, aM, YM), (0, cs.i)(null, null, Qs, {
          kind: "field",
          name: "tintThickness",
          static: !1,
          private: !1,
          access: {
            has: ss => "tintThickness" in ss,
            get: ss => ss.tintThickness,
            set: (ss, Ms) => {
              ss.tintThickness = Ms
            }
          },
          metadata: Ms
        }, bM, gM), Ms && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ms
        })
      })(), ss._DefaultIndexOfRefraction = 1.5, ss
    })();
    class PM extends Rs.c {
      constructor() {
        super(...arguments), this.IRIDESCENCE = !1, this.IRIDESCENCE_TEXTURE = !1, this.IRIDESCENCE_TEXTUREDIRECTUV = 0, this.IRIDESCENCE_THICKNESS_TEXTURE = !1, this.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0
      }
    }
    let aM = (() => {
      var ss, Ms, qs, Ps;
      let as, Ys, bs, gs, vs, Fs, zs, Xs = ys.e,
        ds = [],
        os = [],
        Bs = [],
        Os = [],
        is = [],
        Ds = [],
        ts = [],
        Gs = [],
        Zs = [],
        Us = [],
        Qs = [],
        Ws = [],
        Es = [],
        ps = [];
      return ss = class extends Xs {
        get isEnabled() {
          return (0, cs.d)(this, Ms, "f")
        }
        set isEnabled(ss) {
          (0, cs.f)(this, Ms, ss, "f")
        }
        get texture() {
          return (0, cs.d)(this, qs, "f")
        }
        set texture(ss) {
          (0, cs.f)(this, qs, ss, "f")
        }
        get thicknessTexture() {
          return (0, cs.d)(this, Ps, "f")
        }
        set thicknessTexture(ss) {
          (0, cs.f)(this, Ps, ss, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(as) {
          let Ys = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(as, "PBRIridescence", 110, new PM, Ys), this._isEnabled = !1, Ms.set(this, (0, cs.m)(this, ds, !1)), this.intensity = ((0, cs.m)(this, os), (0, cs.m)(this, Bs, 1)), this.minimumThickness = ((0, cs.m)(this, Os), (0, cs.m)(this, is, ss._DefaultMinimumThickness)), this.maximumThickness = ((0, cs.m)(this, Ds), (0, cs.m)(this, ts, ss._DefaultMaximumThickness)), this.indexOfRefraction = ((0, cs.m)(this, Gs), (0, cs.m)(this, Zs, ss._DefaultIndexOfRefraction)), this._texture = ((0, cs.m)(this, Us), null), qs.set(this, (0, cs.m)(this, Qs, null)), this._thicknessTexture = ((0, cs.m)(this, Ws), null), Ps.set(this, (0, cs.m)(this, Es, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, cs.m)(this, ps), this._internalMarkAllSubMeshesAsTexturesDirty = as._dirtyCallbacks[1]
        }
        isReadyForSubMesh(ss, Ms) {
          if (!this._isEnabled) return !0;
          if (ss._areTexturesDirty && Ms.texturesEnabled) {
            if (this._texture && rs.e.IridescenceTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._thicknessTexture && rs.e.IridescenceTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(ss, Ms) {
          this._isEnabled ? (ss.IRIDESCENCE = !0, ss._areTexturesDirty && Ms.texturesEnabled && (this._texture && rs.e.IridescenceTextureEnabled ? (0, sM._)(this._texture, ss, "IRIDESCENCE_TEXTURE") : ss.IRIDESCENCE_TEXTURE = !1, this._thicknessTexture && rs.e.IridescenceTextureEnabled ? (0, sM._)(this._thicknessTexture, ss, "IRIDESCENCE_THICKNESS_TEXTURE") : ss.IRIDESCENCE_THICKNESS_TEXTURE = !1)) : (ss.IRIDESCENCE = !1, ss.IRIDESCENCE_TEXTURE = !1, ss.IRIDESCENCE_THICKNESS_TEXTURE = !1, ss.IRIDESCENCE_TEXTUREDIRECTUV = 0, ss.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0)
        }
        bindForSubMesh(ss, Ms) {
          if (!this._isEnabled) return;
          const qs = this._material.isFrozen;
          ss.useUbo && qs && ss.isSync || ((this._texture || this._thicknessTexture) && rs.e.IridescenceTextureEnabled && (ss.updateFloat4("vIridescenceInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._thicknessTexture?.coordinatesIndex ?? 0, this._thicknessTexture?.level ?? 0), this._texture && (0, sM.v)(this._texture, ss, "iridescence"), this._thicknessTexture && (0, sM.v)(this._thicknessTexture, ss, "iridescenceThickness")), ss.updateFloat4("vIridescenceParams", this.intensity, this.indexOfRefraction, this.minimumThickness, this.maximumThickness)), Ms.texturesEnabled && (this._texture && rs.e.IridescenceTextureEnabled && ss.setTexture("iridescenceSampler", this._texture), this._thicknessTexture && rs.e.IridescenceTextureEnabled && ss.setTexture("iridescenceThicknessSampler", this._thicknessTexture))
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
        addFallbacks(ss, Ms, qs) {
          return ss.IRIDESCENCE && Ms.addFallback(qs++, "IRIDESCENCE"), qs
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
      }, Ms = new WeakMap, qs = new WeakMap, Ps = new WeakMap, (() => {
        const Ms = "function" === typeof Symbol && Symbol.metadata ? Object.create(Xs[Symbol.metadata] ?? null) : void 0;
        as = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Ys = [(0, Ss.M)()], bs = [(0, Ss.M)()], gs = [(0, Ss.M)()], vs = [(0, Ss.M)()], Fs = [(0, Ss.G)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], zs = [(0, Ss.G)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], (0, cs.i)(ss, null, as, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isEnabled" in ss,
            get: ss => ss.isEnabled,
            set: (ss, Ms) => {
              ss.isEnabled = Ms
            }
          },
          metadata: Ms
        }, ds, os), (0, cs.i)(ss, null, Fs, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ss => "texture" in ss,
            get: ss => ss.texture,
            set: (ss, Ms) => {
              ss.texture = Ms
            }
          },
          metadata: Ms
        }, Qs, Ws), (0, cs.i)(ss, null, zs, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "thicknessTexture" in ss,
            get: ss => ss.thicknessTexture,
            set: (ss, Ms) => {
              ss.thicknessTexture = Ms
            }
          },
          metadata: Ms
        }, Es, ps), (0, cs.i)(null, null, Ys, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "intensity" in ss,
            get: ss => ss.intensity,
            set: (ss, Ms) => {
              ss.intensity = Ms
            }
          },
          metadata: Ms
        }, Bs, Os), (0, cs.i)(null, null, bs, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: ss => "minimumThickness" in ss,
            get: ss => ss.minimumThickness,
            set: (ss, Ms) => {
              ss.minimumThickness = Ms
            }
          },
          metadata: Ms
        }, is, Ds), (0, cs.i)(null, null, gs, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: ss => "maximumThickness" in ss,
            get: ss => ss.maximumThickness,
            set: (ss, Ms) => {
              ss.maximumThickness = Ms
            }
          },
          metadata: Ms
        }, ts, Gs), (0, cs.i)(null, null, vs, {
          kind: "field",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: ss => "indexOfRefraction" in ss,
            get: ss => ss.indexOfRefraction,
            set: (ss, Ms) => {
              ss.indexOfRefraction = Ms
            }
          },
          metadata: Ms
        }, Zs, Us), Ms && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ms
        })
      })(), ss._DefaultMinimumThickness = 100, ss._DefaultMaximumThickness = 400, ss._DefaultIndexOfRefraction = 1.3, ss
    })();
    class YM extends Rs.c {
      constructor() {
        super(...arguments), this.ANISOTROPIC = !1, this.ANISOTROPIC_TEXTURE = !1, this.ANISOTROPIC_TEXTUREDIRECTUV = 0, this.ANISOTROPIC_LEGACY = !1, this.MAINUV1 = !1
      }
    }
    let bM = (() => {
      var ss, Ms, qs, Ps;
      let as, Ys, bs, gs, vs, Fs = ys.e,
        zs = [],
        Xs = [],
        ds = [],
        os = [],
        Bs = [],
        Os = [],
        is = [],
        Ds = [],
        ts = [],
        Gs = [];
      return ss = class extends Fs {
        get isEnabled() {
          return (0, cs.d)(this, Ms, "f")
        }
        set isEnabled(ss) {
          (0, cs.f)(this, Ms, ss, "f")
        }
        set angle(ss) {
          this.direction.x = Math.cos(ss), this.direction.y = Math.sin(ss)
        }
        get angle() {
          return Math.atan2(this.direction.y, this.direction.x)
        }
        get texture() {
          return (0, cs.d)(this, qs, "f")
        }
        set texture(ss) {
          (0, cs.f)(this, qs, ss, "f")
        }
        get legacy() {
          return (0, cs.d)(this, Ps, "f")
        }
        set legacy(ss) {
          (0, cs.f)(this, Ps, ss, "f")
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
          let as = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(ss, "PBRAnisotropic", 110, new YM, as), this._isEnabled = !1, Ms.set(this, (0, cs.m)(this, zs, !1)), this.intensity = ((0, cs.m)(this, Xs), (0, cs.m)(this, ds, 1)), this.direction = ((0, cs.m)(this, os), (0, cs.m)(this, Bs, new As.k(1, 0))), this._texture = ((0, cs.m)(this, Os), null), qs.set(this, (0, cs.m)(this, is, null)), this._legacy = ((0, cs.m)(this, Ds), !1), Ps.set(this, (0, cs.m)(this, ts, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, cs.m)(this, Gs), this._internalMarkAllSubMeshesAsTexturesDirty = ss._dirtyCallbacks[1], this._internalMarkAllSubMeshesAsMiscDirty = ss._dirtyCallbacks[16]
        }
        isReadyForSubMesh(ss, Ms) {
          return !this._isEnabled || !(ss._areTexturesDirty && Ms.texturesEnabled && this._texture && rs.e.AnisotropicTextureEnabled && !this._texture.isReadyOrNotBlocking())
        }
        prepareDefinesBeforeAttributes(ss, Ms, qs) {
          this._isEnabled ? (ss.ANISOTROPIC = this._isEnabled, this._isEnabled && !qs.isVerticesDataPresent(fs.g.TangentKind) && (ss._needUVs = !0, ss.MAINUV1 = !0), ss._areTexturesDirty && Ms.texturesEnabled && (this._texture && rs.e.AnisotropicTextureEnabled ? (0, sM._)(this._texture, ss, "ANISOTROPIC_TEXTURE") : ss.ANISOTROPIC_TEXTURE = !1), ss._areMiscDirty && (ss.ANISOTROPIC_LEGACY = this._legacy)) : (ss.ANISOTROPIC = !1, ss.ANISOTROPIC_TEXTURE = !1, ss.ANISOTROPIC_TEXTUREDIRECTUV = 0, ss.ANISOTROPIC_LEGACY = !1)
        }
        bindForSubMesh(ss, Ms) {
          if (!this._isEnabled) return;
          const qs = this._material.isFrozen;
          ss.useUbo && qs && ss.isSync || (this._texture && rs.e.AnisotropicTextureEnabled && (ss.updateFloat2("vAnisotropyInfos", this._texture.coordinatesIndex, this._texture.level), (0, sM.v)(this._texture, ss, "anisotropy")), ss.updateFloat3("vAnisotropy", this.direction.x, this.direction.y, this.intensity)), Ms.texturesEnabled && this._texture && rs.e.AnisotropicTextureEnabled && ss.setTexture("anisotropySampler", this._texture)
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
        addFallbacks(ss, Ms, qs) {
          return ss.ANISOTROPIC && Ms.addFallback(qs++, "ANISOTROPIC"), qs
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
        parse(ss, Ms, qs) {
          super.parse(ss, Ms, qs), void 0 === ss.legacy && (this.legacy = !0)
        }
      }, Ms = new WeakMap, qs = new WeakMap, Ps = new WeakMap, (() => {
        const Ms = "function" === typeof Symbol && Symbol.metadata ? Object.create(Fs[Symbol.metadata] ?? null) : void 0;
        as = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Ys = [(0, Ss.M)()], bs = [(0, Ss.I)()], gs = [(0, Ss.G)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], vs = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsMiscDirty")], (0, cs.i)(ss, null, as, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isEnabled" in ss,
            get: ss => ss.isEnabled,
            set: (ss, Ms) => {
              ss.isEnabled = Ms
            }
          },
          metadata: Ms
        }, zs, Xs), (0, cs.i)(ss, null, gs, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ss => "texture" in ss,
            get: ss => ss.texture,
            set: (ss, Ms) => {
              ss.texture = Ms
            }
          },
          metadata: Ms
        }, is, Ds), (0, cs.i)(ss, null, vs, {
          kind: "accessor",
          name: "legacy",
          static: !1,
          private: !1,
          access: {
            has: ss => "legacy" in ss,
            get: ss => ss.legacy,
            set: (ss, Ms) => {
              ss.legacy = Ms
            }
          },
          metadata: Ms
        }, ts, Gs), (0, cs.i)(null, null, Ys, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "intensity" in ss,
            get: ss => ss.intensity,
            set: (ss, Ms) => {
              ss.intensity = Ms
            }
          },
          metadata: Ms
        }, ds, os), (0, cs.i)(null, null, bs, {
          kind: "field",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: ss => "direction" in ss,
            get: ss => ss.direction,
            set: (ss, Ms) => {
              ss.direction = Ms
            }
          },
          metadata: Ms
        }, Bs, Os), Ms && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ms
        })
      })(), ss
    })();
    class gM extends Rs.c {
      constructor() {
        super(...arguments), this.SHEEN = !1, this.SHEEN_TEXTURE = !1, this.SHEEN_GAMMATEXTURE = !1, this.SHEEN_TEXTURE_ROUGHNESS = !1, this.SHEEN_TEXTUREDIRECTUV = 0, this.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0, this.SHEEN_LINKWITHALBEDO = !1, this.SHEEN_ROUGHNESS = !1, this.SHEEN_ALBEDOSCALING = !1, this.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1
      }
    }
    let vM = (() => {
      var ss, Ms, qs, Ps, as, Ys, bs, gs;
      let vs, Fs, zs, Xs, ds, os, Bs, Os, is, Ds = ys.e,
        ts = [],
        Gs = [],
        Zs = [],
        Us = [],
        Qs = [],
        Ws = [],
        Es = [],
        ps = [],
        Hs = [],
        Ks = [],
        ns = [],
        Is = [],
        ks = [],
        xs = [],
        Ls = [],
        Ts = [],
        ls = [],
        As = [];
      return ss = class extends Ds {
        get isEnabled() {
          return (0, cs.d)(this, Ms, "f")
        }
        set isEnabled(ss) {
          (0, cs.f)(this, Ms, ss, "f")
        }
        get linkSheenWithAlbedo() {
          return (0, cs.d)(this, qs, "f")
        }
        set linkSheenWithAlbedo(ss) {
          (0, cs.f)(this, qs, ss, "f")
        }
        get texture() {
          return (0, cs.d)(this, Ps, "f")
        }
        set texture(ss) {
          (0, cs.f)(this, Ps, ss, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, cs.d)(this, as, "f")
        }
        set useRoughnessFromMainTexture(ss) {
          (0, cs.f)(this, as, ss, "f")
        }
        get roughness() {
          return (0, cs.d)(this, Ys, "f")
        }
        set roughness(ss) {
          (0, cs.f)(this, Ys, ss, "f")
        }
        get textureRoughness() {
          return (0, cs.d)(this, bs, "f")
        }
        set textureRoughness(ss) {
          (0, cs.f)(this, bs, ss, "f")
        }
        get albedoScaling() {
          return (0, cs.d)(this, gs, "f")
        }
        set albedoScaling(ss) {
          (0, cs.f)(this, gs, ss, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(ss) {
          let vs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(ss, "Sheen", 120, new gM, vs), this._isEnabled = !1, Ms.set(this, (0, cs.m)(this, ts, !1)), this._linkSheenWithAlbedo = ((0, cs.m)(this, Gs), !1), qs.set(this, (0, cs.m)(this, Zs, !1)), this.intensity = ((0, cs.m)(this, Us), (0, cs.m)(this, Qs, 1)), this.color = ((0, cs.m)(this, Ws), (0, cs.m)(this, Es, Ns.c.White())), this._texture = ((0, cs.m)(this, ps), null), Ps.set(this, (0, cs.m)(this, Hs, null)), this._useRoughnessFromMainTexture = ((0, cs.m)(this, Ks), !0), as.set(this, (0, cs.m)(this, ns, !0)), this._roughness = ((0, cs.m)(this, Is), null), Ys.set(this, (0, cs.m)(this, ks, null)), this._textureRoughness = ((0, cs.m)(this, xs), null), bs.set(this, (0, cs.m)(this, Ls, null)), this._albedoScaling = ((0, cs.m)(this, Ts), !1), gs.set(this, (0, cs.m)(this, ls, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, cs.m)(this, As), this._internalMarkAllSubMeshesAsTexturesDirty = ss._dirtyCallbacks[1]
        }
        isReadyForSubMesh(ss, Ms) {
          if (!this._isEnabled) return !0;
          if (ss._areTexturesDirty && Ms.texturesEnabled) {
            if (this._texture && rs.e.SheenTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && rs.e.SheenTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(ss, Ms) {
          this._isEnabled ? (ss.SHEEN = !0, ss.SHEEN_LINKWITHALBEDO = this._linkSheenWithAlbedo, ss.SHEEN_ROUGHNESS = null !== this._roughness, ss.SHEEN_ALBEDOSCALING = this._albedoScaling, ss.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, ss._areTexturesDirty && Ms.texturesEnabled && (this._texture && rs.e.SheenTextureEnabled ? ((0, sM._)(this._texture, ss, "SHEEN_TEXTURE"), ss.SHEEN_GAMMATEXTURE = this._texture.gammaSpace) : ss.SHEEN_TEXTURE = !1, this._textureRoughness && rs.e.SheenTextureEnabled ? (0, sM._)(this._textureRoughness, ss, "SHEEN_TEXTURE_ROUGHNESS") : ss.SHEEN_TEXTURE_ROUGHNESS = !1)) : (ss.SHEEN = !1, ss.SHEEN_TEXTURE = !1, ss.SHEEN_TEXTURE_ROUGHNESS = !1, ss.SHEEN_LINKWITHALBEDO = !1, ss.SHEEN_ROUGHNESS = !1, ss.SHEEN_ALBEDOSCALING = !1, ss.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, ss.SHEEN_GAMMATEXTURE = !1, ss.SHEEN_TEXTUREDIRECTUV = 0, ss.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0)
        }
        bindForSubMesh(ss, Ms, qs, Ps) {
          if (!this._isEnabled) return;
          const as = Ps.materialDefines,
            Ys = this._material.isFrozen;
          ss.useUbo && Ys && ss.isSync || ((this._texture || this._textureRoughness) && rs.e.SheenTextureEnabled && (ss.updateFloat4("vSheenInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, sM.v)(this._texture, ss, "sheen"), this._textureRoughness && !as.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, sM.v)(this._textureRoughness, ss, "sheenRoughness")), ss.updateFloat4("vSheenColor", this.color.r, this.color.g, this.color.b, this.intensity), null !== this._roughness && ss.updateFloat("vSheenRoughness", this._roughness)), Ms.texturesEnabled && (this._texture && rs.e.SheenTextureEnabled && ss.setTexture("sheenSampler", this._texture), this._textureRoughness && !as.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && rs.e.SheenTextureEnabled && ss.setTexture("sheenRoughnessSampler", this._textureRoughness))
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
        addFallbacks(ss, Ms, qs) {
          return ss.SHEEN && Ms.addFallback(qs++, "SHEEN"), qs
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
      }, Ms = new WeakMap, qs = new WeakMap, Ps = new WeakMap, as = new WeakMap, Ys = new WeakMap, bs = new WeakMap, gs = new WeakMap, (() => {
        const Ms = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ds[Symbol.metadata] ?? null) : void 0;
        vs = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Fs = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], zs = [(0, Ss.M)()], Xs = [(0, Ss.o)()], ds = [(0, Ss.G)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], os = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Bs = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Os = [(0, Ss.G)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], is = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], (0, cs.i)(ss, null, vs, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isEnabled" in ss,
            get: ss => ss.isEnabled,
            set: (ss, Ms) => {
              ss.isEnabled = Ms
            }
          },
          metadata: Ms
        }, ts, Gs), (0, cs.i)(ss, null, Fs, {
          kind: "accessor",
          name: "linkSheenWithAlbedo",
          static: !1,
          private: !1,
          access: {
            has: ss => "linkSheenWithAlbedo" in ss,
            get: ss => ss.linkSheenWithAlbedo,
            set: (ss, Ms) => {
              ss.linkSheenWithAlbedo = Ms
            }
          },
          metadata: Ms
        }, Zs, Us), (0, cs.i)(ss, null, ds, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ss => "texture" in ss,
            get: ss => ss.texture,
            set: (ss, Ms) => {
              ss.texture = Ms
            }
          },
          metadata: Ms
        }, Hs, Ks), (0, cs.i)(ss, null, os, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "useRoughnessFromMainTexture" in ss,
            get: ss => ss.useRoughnessFromMainTexture,
            set: (ss, Ms) => {
              ss.useRoughnessFromMainTexture = Ms
            }
          },
          metadata: Ms
        }, ns, Is), (0, cs.i)(ss, null, Bs, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: ss => "roughness" in ss,
            get: ss => ss.roughness,
            set: (ss, Ms) => {
              ss.roughness = Ms
            }
          },
          metadata: Ms
        }, ks, xs), (0, cs.i)(ss, null, Os, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: ss => "textureRoughness" in ss,
            get: ss => ss.textureRoughness,
            set: (ss, Ms) => {
              ss.textureRoughness = Ms
            }
          },
          metadata: Ms
        }, Ls, Ts), (0, cs.i)(ss, null, is, {
          kind: "accessor",
          name: "albedoScaling",
          static: !1,
          private: !1,
          access: {
            has: ss => "albedoScaling" in ss,
            get: ss => ss.albedoScaling,
            set: (ss, Ms) => {
              ss.albedoScaling = Ms
            }
          },
          metadata: Ms
        }, ls, As), (0, cs.i)(null, null, zs, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "intensity" in ss,
            get: ss => ss.intensity,
            set: (ss, Ms) => {
              ss.intensity = Ms
            }
          },
          metadata: Ms
        }, Qs, Ws), (0, cs.i)(null, null, Xs, {
          kind: "field",
          name: "color",
          static: !1,
          private: !1,
          access: {
            has: ss => "color" in ss,
            get: ss => ss.color,
            set: (ss, Ms) => {
              ss.color = Ms
            }
          },
          metadata: Ms
        }, Es, ps), Ms && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ms
        })
      })(), ss
    })();
    class FM extends Rs.c {
      constructor() {
        super(...arguments), this.SUBSURFACE = !1, this.SS_REFRACTION = !1, this.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_TRANSLUCENCY = !1, this.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_SCATTERING = !1, this.SS_DISPERSION = !1, this.SS_THICKNESSANDMASK_TEXTURE = !1, this.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, this.SS_HAS_THICKNESS = !1, this.SS_REFRACTIONINTENSITY_TEXTURE = !1, this.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, this.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, this.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, this.SS_REFRACTIONMAP_3D = !1, this.SS_REFRACTIONMAP_OPPOSITEZ = !1, this.SS_LODINREFRACTIONALPHA = !1, this.SS_GAMMAREFRACTION = !1, this.SS_RGBDREFRACTION = !1, this.SS_LINEARSPECULARREFRACTION = !1, this.SS_LINKREFRACTIONTOTRANSPARENCY = !1, this.SS_ALBEDOFORREFRACTIONTINT = !1, this.SS_ALBEDOFORTRANSLUCENCYTINT = !1, this.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.SS_USE_THICKNESS_AS_DEPTH = !1, this.SS_USE_GLTF_TEXTURES = !1, this.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1, this.SS_TRANSLUCENCY_LEGACY = !1
      }
    }
    let zM = (() => {
      var ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs, Xs, ds, os, Bs, Os, is;
      let Ds, ts, Gs, Zs, Us, Qs, Ws, Es, ps, Hs, Ks, ns, Is, ks, xs, Ls, Ts, ls, fs, Rs, Cs, es, hs, us, Vs, ws, ms, MM, qM, PM, aM = ys.e,
        YM = [],
        bM = [],
        gM = [],
        vM = [],
        zM = [],
        XM = [],
        dM = [],
        oM = [],
        BM = [],
        OM = [],
        JM = [],
        iM = [],
        DM = [],
        tM = [],
        GM = [],
        ZM = [],
        UM = [],
        QM = [],
        WM = [],
        EM = [],
        cM = [],
        SM = [],
        pM = [],
        HM = [],
        KM = [],
        nM = [],
        IM = [],
        kM = [],
        xM = [],
        LM = [],
        TM = [],
        lM = [],
        AM = [],
        fM = [],
        RM = [],
        yM = [],
        CM = [],
        eM = [],
        hM = [],
        NM = [],
        uM = [],
        VM = [],
        wM = [],
        rM = [],
        jM = [],
        mM = [],
        sq = [],
        Mq = [],
        qq = [],
        Pq = [],
        aq = [],
        Yq = [],
        bq = [],
        gq = [],
        vq = [],
        Fq = [],
        zq = [],
        Xq = [],
        dq = [],
        oq = [];
      return ss = class extends aM {
        get isRefractionEnabled() {
          return (0, cs.d)(this, Ms, "f")
        }
        set isRefractionEnabled(ss) {
          (0, cs.f)(this, Ms, ss, "f")
        }
        get isTranslucencyEnabled() {
          return (0, cs.d)(this, qs, "f")
        }
        set isTranslucencyEnabled(ss) {
          (0, cs.f)(this, qs, ss, "f")
        }
        get isDispersionEnabled() {
          return (0, cs.d)(this, Ps, "f")
        }
        set isDispersionEnabled(ss) {
          (0, cs.f)(this, Ps, ss, "f")
        }
        get isScatteringEnabled() {
          return (0, cs.d)(this, as, "f")
        }
        set isScatteringEnabled(ss) {
          (0, cs.f)(this, as, ss, "f")
        }
        get scatteringDiffusionProfile() {
          return this._scene.subSurfaceConfiguration ? this._scene.subSurfaceConfiguration.ssDiffusionProfileColors[this._scatteringDiffusionProfileIndex] : null
        }
        set scatteringDiffusionProfile(ss) {
          this._scene.enableSubSurfaceForPrePass() && ss && (this._scatteringDiffusionProfileIndex = this._scene.subSurfaceConfiguration.addDiffusionProfile(ss))
        }
        get useAlbedoToTintRefraction() {
          return (0, cs.d)(this, Ys, "f")
        }
        set useAlbedoToTintRefraction(ss) {
          (0, cs.f)(this, Ys, ss, "f")
        }
        get useAlbedoToTintTranslucency() {
          return (0, cs.d)(this, bs, "f")
        }
        set useAlbedoToTintTranslucency(ss) {
          (0, cs.f)(this, bs, ss, "f")
        }
        get thicknessTexture() {
          return (0, cs.d)(this, gs, "f")
        }
        set thicknessTexture(ss) {
          (0, cs.f)(this, gs, ss, "f")
        }
        get refractionTexture() {
          return (0, cs.d)(this, vs, "f")
        }
        set refractionTexture(ss) {
          (0, cs.f)(this, vs, ss, "f")
        }
        get indexOfRefraction() {
          return (0, cs.d)(this, Fs, "f")
        }
        set indexOfRefraction(ss) {
          (0, cs.f)(this, Fs, ss, "f")
        }
        get volumeIndexOfRefraction() {
          return this._volumeIndexOfRefraction >= 1 ? this._volumeIndexOfRefraction : this._indexOfRefraction
        }
        set volumeIndexOfRefraction(ss) {
          const Ms = ss >= 1 ? ss : -1;
          this._volumeIndexOfRefraction !== Ms && (this._volumeIndexOfRefraction = Ms, this._markAllSubMeshesAsTexturesDirty())
        }
        get invertRefractionY() {
          return (0, cs.d)(this, zs, "f")
        }
        set invertRefractionY(ss) {
          (0, cs.f)(this, zs, ss, "f")
        }
        get linkRefractionWithTransparency() {
          return (0, cs.d)(this, Xs, "f")
        }
        set linkRefractionWithTransparency(ss) {
          (0, cs.f)(this, Xs, ss, "f")
        }
        get useMaskFromThicknessTexture() {
          return (0, cs.d)(this, ds, "f")
        }
        set useMaskFromThicknessTexture(ss) {
          (0, cs.f)(this, ds, ss, "f")
        }
        get refractionIntensityTexture() {
          return (0, cs.d)(this, os, "f")
        }
        set refractionIntensityTexture(ss) {
          (0, cs.f)(this, os, ss, "f")
        }
        get translucencyIntensityTexture() {
          return (0, cs.d)(this, Bs, "f")
        }
        set translucencyIntensityTexture(ss) {
          (0, cs.f)(this, Bs, ss, "f")
        }
        get translucencyColorTexture() {
          return (0, cs.d)(this, Os, "f")
        }
        set translucencyColorTexture(ss) {
          (0, cs.f)(this, Os, ss, "f")
        }
        get useGltfStyleTextures() {
          return (0, cs.d)(this, is, "f")
        }
        set useGltfStyleTextures(ss) {
          (0, cs.f)(this, is, ss, "f")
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
        constructor(Ds) {
          let ts = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(Ds, "PBRSubSurface", 130, new FM, ts), this._isRefractionEnabled = !1, Ms.set(this, (0, cs.m)(this, YM, !1)), this._isTranslucencyEnabled = ((0, cs.m)(this, bM), !1), qs.set(this, (0, cs.m)(this, gM, !1)), this._isDispersionEnabled = ((0, cs.m)(this, vM), !1), Ps.set(this, (0, cs.m)(this, zM, !1)), this._isScatteringEnabled = ((0, cs.m)(this, XM), !1), as.set(this, (0, cs.m)(this, dM, !1)), this._scatteringDiffusionProfileIndex = ((0, cs.m)(this, oM), (0, cs.m)(this, BM, 0)), this.refractionIntensity = ((0, cs.m)(this, OM), (0, cs.m)(this, JM, 1)), this.translucencyIntensity = ((0, cs.m)(this, iM), (0, cs.m)(this, DM, 1)), this._useAlbedoToTintRefraction = ((0, cs.m)(this, tM), !1), Ys.set(this, (0, cs.m)(this, GM, !1)), this._useAlbedoToTintTranslucency = ((0, cs.m)(this, ZM), !1), bs.set(this, (0, cs.m)(this, UM, !1)), this._thicknessTexture = ((0, cs.m)(this, QM), null), gs.set(this, (0, cs.m)(this, WM, null)), this._refractionTexture = ((0, cs.m)(this, EM), null), vs.set(this, (0, cs.m)(this, cM, null)), this._indexOfRefraction = ((0, cs.m)(this, SM), 1.5), Fs.set(this, (0, cs.m)(this, pM, 1.5)), this._volumeIndexOfRefraction = ((0, cs.m)(this, HM), (0, cs.m)(this, KM, -1)), this._invertRefractionY = ((0, cs.m)(this, nM), !1), zs.set(this, (0, cs.m)(this, IM, !1)), this._linkRefractionWithTransparency = ((0, cs.m)(this, kM), !1), Xs.set(this, (0, cs.m)(this, xM, !1)), this.minimumThickness = ((0, cs.m)(this, LM), (0, cs.m)(this, TM, 0)), this.maximumThickness = ((0, cs.m)(this, lM), (0, cs.m)(this, AM, 1)), this.useThicknessAsDepth = ((0, cs.m)(this, fM), (0, cs.m)(this, RM, !1)), this.tintColor = ((0, cs.m)(this, yM), (0, cs.m)(this, CM, Ns.c.White())), this.tintColorAtDistance = ((0, cs.m)(this, eM), (0, cs.m)(this, hM, 1)), this.dispersion = ((0, cs.m)(this, NM), (0, cs.m)(this, uM, 0)), this.diffusionDistance = ((0, cs.m)(this, VM), (0, cs.m)(this, wM, Ns.c.White())), this._useMaskFromThicknessTexture = ((0, cs.m)(this, rM), !1), ds.set(this, (0, cs.m)(this, jM, !1)), this._refractionIntensityTexture = ((0, cs.m)(this, mM), null), os.set(this, (0, cs.m)(this, sq, null)), this._translucencyIntensityTexture = ((0, cs.m)(this, Mq), null), Bs.set(this, (0, cs.m)(this, qq, null)), this.translucencyColor = ((0, cs.m)(this, Pq), (0, cs.m)(this, aq, null)), this._translucencyColorTexture = ((0, cs.m)(this, Yq), null), Os.set(this, (0, cs.m)(this, bq, null)), this._useGltfStyleTextures = ((0, cs.m)(this, gq), !0), is.set(this, (0, cs.m)(this, vq, !0)), this.applyAlbedoAfterSubSurface = ((0, cs.m)(this, Fq), (0, cs.m)(this, zq, ss.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE)), this.legacyTranslucency = ((0, cs.m)(this, Xq), (0, cs.m)(this, dq, ss.DEFAULT_LEGACY_TRANSLUCENCY)), this._scene = (0, cs.m)(this, oq), this._scene = Ds.kN(), this.registerForExtraEvents = !0, this._internalMarkAllSubMeshesAsTexturesDirty = Ds._dirtyCallbacks[1], this._internalMarkScenePrePassDirty = Ds._dirtyCallbacks[32]
        }
        isReadyForSubMesh(ss, Ms) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return !0;
          if (ss._areTexturesDirty && Ms.texturesEnabled) {
            if (this._thicknessTexture && rs.e.ThicknessTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1;
            if (this._refractionIntensityTexture && rs.e.RefractionIntensityTextureEnabled && !this._refractionIntensityTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyColorTexture && rs.e.TranslucencyColorTextureEnabled && !this._translucencyColorTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyIntensityTexture && rs.e.TranslucencyIntensityTextureEnabled && !this._translucencyIntensityTexture.isReadyOrNotBlocking()) return !1;
            const ss = this._getRefractionTexture(Ms);
            if (ss && rs.e.RefractionTextureEnabled && !ss.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(ss, Ms) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return ss.SUBSURFACE = !1, ss.SS_DISPERSION = !1, ss.SS_TRANSLUCENCY = !1, ss.SS_SCATTERING = !1, ss.SS_REFRACTION = !1, ss.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, ss.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, ss.SS_THICKNESSANDMASK_TEXTURE = !1, ss.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, ss.SS_HAS_THICKNESS = !1, ss.SS_REFRACTIONINTENSITY_TEXTURE = !1, ss.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, ss.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, ss.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, ss.SS_REFRACTIONMAP_3D = !1, ss.SS_REFRACTIONMAP_OPPOSITEZ = !1, ss.SS_LODINREFRACTIONALPHA = !1, ss.SS_GAMMAREFRACTION = !1, ss.SS_RGBDREFRACTION = !1, ss.SS_LINEARSPECULARREFRACTION = !1, ss.SS_LINKREFRACTIONTOTRANSPARENCY = !1, ss.SS_ALBEDOFORREFRACTIONTINT = !1, ss.SS_ALBEDOFORTRANSLUCENCYTINT = !1, ss.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, ss.SS_USE_THICKNESS_AS_DEPTH = !1, ss.SS_USE_GLTF_TEXTURES = !1, ss.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, ss.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, ss.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, void(ss.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1);
          if (ss._areTexturesDirty) {
            if (ss.SUBSURFACE = !0, ss.SS_DISPERSION = this._isDispersionEnabled, ss.SS_TRANSLUCENCY = this._isTranslucencyEnabled, ss.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, ss.SS_TRANSLUCENCY_LEGACY = this.legacyTranslucency, ss.SS_SCATTERING = this._isScatteringEnabled, ss.SS_THICKNESSANDMASK_TEXTURE = !1, ss.SS_REFRACTIONINTENSITY_TEXTURE = !1, ss.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, ss.SS_HAS_THICKNESS = !1, ss.SS_USE_GLTF_TEXTURES = !1, ss.SS_REFRACTION = !1, ss.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, ss.SS_REFRACTIONMAP_3D = !1, ss.SS_GAMMAREFRACTION = !1, ss.SS_RGBDREFRACTION = !1, ss.SS_LINEARSPECULARREFRACTION = !1, ss.SS_REFRACTIONMAP_OPPOSITEZ = !1, ss.SS_LODINREFRACTIONALPHA = !1, ss.SS_LINKREFRACTIONTOTRANSPARENCY = !1, ss.SS_ALBEDOFORREFRACTIONTINT = !1, ss.SS_ALBEDOFORTRANSLUCENCYTINT = !1, ss.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, ss.SS_USE_THICKNESS_AS_DEPTH = !1, ss.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, ss.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = this.applyAlbedoAfterSubSurface, ss._areTexturesDirty && Ms.texturesEnabled && (this._thicknessTexture && rs.e.ThicknessTextureEnabled && (0, sM._)(this._thicknessTexture, ss, "SS_THICKNESSANDMASK_TEXTURE"), this._refractionIntensityTexture && rs.e.RefractionIntensityTextureEnabled && (0, sM._)(this._refractionIntensityTexture, ss, "SS_REFRACTIONINTENSITY_TEXTURE"), this._translucencyIntensityTexture && rs.e.TranslucencyIntensityTextureEnabled && (0, sM._)(this._translucencyIntensityTexture, ss, "SS_TRANSLUCENCYINTENSITY_TEXTURE"), this._translucencyColorTexture && rs.e.TranslucencyColorTextureEnabled && ((0, sM._)(this._translucencyColorTexture, ss, "SS_TRANSLUCENCYCOLOR_TEXTURE"), ss.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = this._translucencyColorTexture.gammaSpace)), ss.SS_HAS_THICKNESS = this.maximumThickness - this.minimumThickness !== 0, ss.SS_USE_GLTF_TEXTURES = this._useGltfStyleTextures, ss.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._refractionIntensityTexture, ss.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._translucencyIntensityTexture, this._isRefractionEnabled && Ms.texturesEnabled) {
              const qs = this._getRefractionTexture(Ms);
              qs && rs.e.RefractionTextureEnabled && (ss.SS_REFRACTION = !0, ss.SS_REFRACTIONMAP_3D = qs.isCube, ss.SS_GAMMAREFRACTION = qs.gammaSpace, ss.SS_RGBDREFRACTION = qs.isRGBD, ss.SS_LINEARSPECULARREFRACTION = qs.linearSpecularLOD, ss.SS_REFRACTIONMAP_OPPOSITEZ = this._scene.useRightHandedSystem && qs.isCube ? !qs.invertZ : qs.invertZ, ss.SS_LODINREFRACTIONALPHA = qs.lodLevelInAlpha, ss.SS_LINKREFRACTIONTOTRANSPARENCY = this._linkRefractionWithTransparency, ss.SS_ALBEDOFORREFRACTIONTINT = this._useAlbedoToTintRefraction, ss.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = qs.isCube && qs.boundingBoxSize, ss.SS_USE_THICKNESS_AS_DEPTH = this.useThicknessAsDepth)
            }
            this._isTranslucencyEnabled && (ss.SS_ALBEDOFORTRANSLUCENCYTINT = this._useAlbedoToTintTranslucency)
          }
        }
        hardBindForSubMesh(ss, Ms, qs, Ps) {
          if (this._isRefractionEnabled || this._isTranslucencyEnabled || this._isScatteringEnabled)
            if (0 === this.maximumThickness && 0 === this.minimumThickness) ss.updateFloat2("vThicknessParam", 0, 0);
            else {
              Ps.getRenderingMesh().getWorldMatrix().decompose(As.i.uB[0]);
              const Ms = Math.max(Math.abs(As.i.uB[0].x), Math.abs(As.i.uB[0].y), Math.abs(As.i.uB[0].z));
              ss.updateFloat2("vThicknessParam", this.minimumThickness * Ms, (this.maximumThickness - this.minimumThickness) * Ms)
            }
        }
        bindForSubMesh(ss, Ms, qs, Ps) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return;
          const as = Ps.materialDefines,
            Ys = this._material.isFrozen,
            bs = this._material.realTimeFiltering,
            gs = as.LODBASEDMICROSFURACE,
            vs = this._getRefractionTexture(Ms);
          if (!ss.useUbo || !Ys || !ss.isSync) {
            if (this._thicknessTexture && rs.e.ThicknessTextureEnabled && (ss.updateFloat2("vThicknessInfos", this._thicknessTexture.coordinatesIndex, this._thicknessTexture.level), (0, sM.v)(this._thicknessTexture, ss, "thickness")), this._refractionIntensityTexture && rs.e.RefractionIntensityTextureEnabled && as.SS_REFRACTIONINTENSITY_TEXTURE && (ss.updateFloat2("vRefractionIntensityInfos", this._refractionIntensityTexture.coordinatesIndex, this._refractionIntensityTexture.level), (0, sM.v)(this._refractionIntensityTexture, ss, "refractionIntensity")), this._translucencyColorTexture && rs.e.TranslucencyColorTextureEnabled && as.SS_TRANSLUCENCYCOLOR_TEXTURE && (ss.updateFloat2("vTranslucencyColorInfos", this._translucencyColorTexture.coordinatesIndex, this._translucencyColorTexture.level), (0, sM.v)(this._translucencyColorTexture, ss, "translucencyColor")), this._translucencyIntensityTexture && rs.e.TranslucencyIntensityTextureEnabled && as.SS_TRANSLUCENCYINTENSITY_TEXTURE && (ss.updateFloat2("vTranslucencyIntensityInfos", this._translucencyIntensityTexture.coordinatesIndex, this._translucencyIntensityTexture.level), (0, sM.v)(this._translucencyIntensityTexture, ss, "translucencyIntensity")), vs && rs.e.RefractionTextureEnabled) {
              ss.jqs("refractionMatrix", vs.getRefractionTextureMatrix());
              let Ms = 1;
              vs.isCube || vs.depth && (Ms = vs.depth);
              const qs = vs.getSize().width,
                Ps = this.volumeIndexOfRefraction;
              if (ss.updateFloat4("vRefractionInfos", vs.level, 1 / Ps, Ms, this._invertRefractionY ? -1 : 1), ss.updateFloat4("vRefractionMicrosurfaceInfos", qs, vs.lodGenerationScale, vs.lodGenerationOffset, 1 / this.indexOfRefraction), bs && ss.updateFloat2("vRefractionFilteringInfo", qs, Math.log2(qs)), vs.boundingBoxSize) {
                const Ms = vs;
                ss.updateVector3("vRefractionPosition", Ms.boundingBoxPosition), ss.updateVector3("vRefractionSize", Ms.boundingBoxSize)
              }
            }
            this._isScatteringEnabled && ss.updateFloat("scatteringDiffusionProfile", this._scatteringDiffusionProfileIndex), ss.updateColor3("vDiffusionDistance", this.diffusionDistance), ss.updateFloat4("vTintColor", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintColorAtDistance)), ss.updateColor4("vTranslucencyColor", this.translucencyColor ?? this.tintColor, 0), ss.updateFloat3("vSubSurfaceIntensity", this.refractionIntensity, this.translucencyIntensity, 0), ss.updateFloat("dispersion", this.dispersion)
          }
          Ms.texturesEnabled && (this._thicknessTexture && rs.e.ThicknessTextureEnabled && ss.setTexture("thicknessSampler", this._thicknessTexture), this._refractionIntensityTexture && rs.e.RefractionIntensityTextureEnabled && as.SS_REFRACTIONINTENSITY_TEXTURE && ss.setTexture("refractionIntensitySampler", this._refractionIntensityTexture), this._translucencyIntensityTexture && rs.e.TranslucencyIntensityTextureEnabled && as.SS_TRANSLUCENCYINTENSITY_TEXTURE && ss.setTexture("translucencyIntensitySampler", this._translucencyIntensityTexture), this._translucencyColorTexture && rs.e.TranslucencyColorTextureEnabled && as.SS_TRANSLUCENCYCOLOR_TEXTURE && ss.setTexture("translucencyColorSampler", this._translucencyColorTexture), vs && rs.e.RefractionTextureEnabled && (gs ? ss.setTexture("refractionSampler", vs) : (ss.setTexture("refractionSampler", vs._lodTextureMid || vs), ss.setTexture("refractionSamplerLow", vs._lodTextureLow || vs), ss.setTexture("refractionSamplerHigh", vs._lodTextureHigh || vs))))
        }
        _getRefractionTexture(ss) {
          return this._refractionTexture ? this._refractionTexture : this._isRefractionEnabled ? ss.environmentTexture : null
        }
        get disableAlphaBlending() {
          return this._isRefractionEnabled && this._linkRefractionWithTransparency
        }
        fillRenderTargetTextures(ss) {
          rs.e.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && ss.push(this._refractionTexture)
        }
        hasTexture(ss) {
          return this._thicknessTexture === ss || (this._refractionTexture === ss || (this._refractionIntensityTexture === ss || (this._translucencyIntensityTexture === ss || this._translucencyColorTexture === ss)))
        }
        hasRenderTargetTextures() {
          return !!(rs.e.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget)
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
        addFallbacks(ss, Ms, qs) {
          return ss.SS_SCATTERING && Ms.addFallback(qs++, "SS_SCATTERING"), ss.SS_TRANSLUCENCY && Ms.addFallback(qs++, "SS_TRANSLUCENCY"), qs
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
      }, Ms = new WeakMap, qs = new WeakMap, Ps = new WeakMap, as = new WeakMap, Ys = new WeakMap, bs = new WeakMap, gs = new WeakMap, vs = new WeakMap, Fs = new WeakMap, zs = new WeakMap, Xs = new WeakMap, ds = new WeakMap, os = new WeakMap, Bs = new WeakMap, Os = new WeakMap, is = new WeakMap, (() => {
        const Ms = "function" === typeof Symbol && Symbol.metadata ? Object.create(aM[Symbol.metadata] ?? null) : void 0;
        Ds = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], ts = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Gs = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Zs = [(0, Ss.M)(), (0, Ss.g)("_markScenePrePassDirty")], Us = [(0, Ss.M)()], Qs = [(0, Ss.M)()], Ws = [(0, Ss.M)()], Es = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], ps = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Hs = [(0, Ss.G)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Ks = [(0, Ss.G)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], ns = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Is = [(0, Ss.M)()], ks = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], xs = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Ls = [(0, Ss.M)()], Ts = [(0, Ss.M)()], ls = [(0, Ss.M)()], fs = [(0, Ss.o)()], Rs = [(0, Ss.M)()], Cs = [(0, Ss.M)()], es = [(0, Ss.o)()], hs = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], us = [(0, Ss.G)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Vs = [(0, Ss.G)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], ws = [(0, Ss.o)()], ms = [(0, Ss.G)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], MM = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], qM = [(0, Ss.M)()], PM = [(0, Ss.M)()], (0, cs.i)(ss, null, Ds, {
          kind: "accessor",
          name: "isRefractionEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isRefractionEnabled" in ss,
            get: ss => ss.isRefractionEnabled,
            set: (ss, Ms) => {
              ss.isRefractionEnabled = Ms
            }
          },
          metadata: Ms
        }, YM, bM), (0, cs.i)(ss, null, ts, {
          kind: "accessor",
          name: "isTranslucencyEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isTranslucencyEnabled" in ss,
            get: ss => ss.isTranslucencyEnabled,
            set: (ss, Ms) => {
              ss.isTranslucencyEnabled = Ms
            }
          },
          metadata: Ms
        }, gM, vM), (0, cs.i)(ss, null, Gs, {
          kind: "accessor",
          name: "isDispersionEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isDispersionEnabled" in ss,
            get: ss => ss.isDispersionEnabled,
            set: (ss, Ms) => {
              ss.isDispersionEnabled = Ms
            }
          },
          metadata: Ms
        }, zM, XM), (0, cs.i)(ss, null, Zs, {
          kind: "accessor",
          name: "isScatteringEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isScatteringEnabled" in ss,
            get: ss => ss.isScatteringEnabled,
            set: (ss, Ms) => {
              ss.isScatteringEnabled = Ms
            }
          },
          metadata: Ms
        }, dM, oM), (0, cs.i)(ss, null, Es, {
          kind: "accessor",
          name: "useAlbedoToTintRefraction",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAlbedoToTintRefraction" in ss,
            get: ss => ss.useAlbedoToTintRefraction,
            set: (ss, Ms) => {
              ss.useAlbedoToTintRefraction = Ms
            }
          },
          metadata: Ms
        }, GM, ZM), (0, cs.i)(ss, null, ps, {
          kind: "accessor",
          name: "useAlbedoToTintTranslucency",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAlbedoToTintTranslucency" in ss,
            get: ss => ss.useAlbedoToTintTranslucency,
            set: (ss, Ms) => {
              ss.useAlbedoToTintTranslucency = Ms
            }
          },
          metadata: Ms
        }, UM, QM), (0, cs.i)(ss, null, Hs, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "thicknessTexture" in ss,
            get: ss => ss.thicknessTexture,
            set: (ss, Ms) => {
              ss.thicknessTexture = Ms
            }
          },
          metadata: Ms
        }, WM, EM), (0, cs.i)(ss, null, Ks, {
          kind: "accessor",
          name: "refractionTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "refractionTexture" in ss,
            get: ss => ss.refractionTexture,
            set: (ss, Ms) => {
              ss.refractionTexture = Ms
            }
          },
          metadata: Ms
        }, cM, SM), (0, cs.i)(ss, null, ns, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: ss => "indexOfRefraction" in ss,
            get: ss => ss.indexOfRefraction,
            set: (ss, Ms) => {
              ss.indexOfRefraction = Ms
            }
          },
          metadata: Ms
        }, pM, HM), (0, cs.i)(ss, null, ks, {
          kind: "accessor",
          name: "invertRefractionY",
          static: !1,
          private: !1,
          access: {
            has: ss => "invertRefractionY" in ss,
            get: ss => ss.invertRefractionY,
            set: (ss, Ms) => {
              ss.invertRefractionY = Ms
            }
          },
          metadata: Ms
        }, IM, kM), (0, cs.i)(ss, null, xs, {
          kind: "accessor",
          name: "linkRefractionWithTransparency",
          static: !1,
          private: !1,
          access: {
            has: ss => "linkRefractionWithTransparency" in ss,
            get: ss => ss.linkRefractionWithTransparency,
            set: (ss, Ms) => {
              ss.linkRefractionWithTransparency = Ms
            }
          },
          metadata: Ms
        }, xM, LM), (0, cs.i)(ss, null, hs, {
          kind: "accessor",
          name: "useMaskFromThicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "useMaskFromThicknessTexture" in ss,
            get: ss => ss.useMaskFromThicknessTexture,
            set: (ss, Ms) => {
              ss.useMaskFromThicknessTexture = Ms
            }
          },
          metadata: Ms
        }, jM, mM), (0, cs.i)(ss, null, us, {
          kind: "accessor",
          name: "refractionIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "refractionIntensityTexture" in ss,
            get: ss => ss.refractionIntensityTexture,
            set: (ss, Ms) => {
              ss.refractionIntensityTexture = Ms
            }
          },
          metadata: Ms
        }, sq, Mq), (0, cs.i)(ss, null, Vs, {
          kind: "accessor",
          name: "translucencyIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "translucencyIntensityTexture" in ss,
            get: ss => ss.translucencyIntensityTexture,
            set: (ss, Ms) => {
              ss.translucencyIntensityTexture = Ms
            }
          },
          metadata: Ms
        }, qq, Pq), (0, cs.i)(ss, null, ms, {
          kind: "accessor",
          name: "translucencyColorTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "translucencyColorTexture" in ss,
            get: ss => ss.translucencyColorTexture,
            set: (ss, Ms) => {
              ss.translucencyColorTexture = Ms
            }
          },
          metadata: Ms
        }, bq, gq), (0, cs.i)(ss, null, MM, {
          kind: "accessor",
          name: "useGltfStyleTextures",
          static: !1,
          private: !1,
          access: {
            has: ss => "useGltfStyleTextures" in ss,
            get: ss => ss.useGltfStyleTextures,
            set: (ss, Ms) => {
              ss.useGltfStyleTextures = Ms
            }
          },
          metadata: Ms
        }, vq, Fq), (0, cs.i)(null, null, Us, {
          kind: "field",
          name: "_scatteringDiffusionProfileIndex",
          static: !1,
          private: !1,
          access: {
            has: ss => "_scatteringDiffusionProfileIndex" in ss,
            get: ss => ss._scatteringDiffusionProfileIndex,
            set: (ss, Ms) => {
              ss._scatteringDiffusionProfileIndex = Ms
            }
          },
          metadata: Ms
        }, BM, OM), (0, cs.i)(null, null, Qs, {
          kind: "field",
          name: "refractionIntensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "refractionIntensity" in ss,
            get: ss => ss.refractionIntensity,
            set: (ss, Ms) => {
              ss.refractionIntensity = Ms
            }
          },
          metadata: Ms
        }, JM, iM), (0, cs.i)(null, null, Ws, {
          kind: "field",
          name: "translucencyIntensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "translucencyIntensity" in ss,
            get: ss => ss.translucencyIntensity,
            set: (ss, Ms) => {
              ss.translucencyIntensity = Ms
            }
          },
          metadata: Ms
        }, DM, tM), (0, cs.i)(null, null, Is, {
          kind: "field",
          name: "_volumeIndexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: ss => "_volumeIndexOfRefraction" in ss,
            get: ss => ss._volumeIndexOfRefraction,
            set: (ss, Ms) => {
              ss._volumeIndexOfRefraction = Ms
            }
          },
          metadata: Ms
        }, KM, nM), (0, cs.i)(null, null, Ls, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: ss => "minimumThickness" in ss,
            get: ss => ss.minimumThickness,
            set: (ss, Ms) => {
              ss.minimumThickness = Ms
            }
          },
          metadata: Ms
        }, TM, lM), (0, cs.i)(null, null, Ts, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: ss => "maximumThickness" in ss,
            get: ss => ss.maximumThickness,
            set: (ss, Ms) => {
              ss.maximumThickness = Ms
            }
          },
          metadata: Ms
        }, AM, fM), (0, cs.i)(null, null, ls, {
          kind: "field",
          name: "useThicknessAsDepth",
          static: !1,
          private: !1,
          access: {
            has: ss => "useThicknessAsDepth" in ss,
            get: ss => ss.useThicknessAsDepth,
            set: (ss, Ms) => {
              ss.useThicknessAsDepth = Ms
            }
          },
          metadata: Ms
        }, RM, yM), (0, cs.i)(null, null, fs, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "tintColor" in ss,
            get: ss => ss.tintColor,
            set: (ss, Ms) => {
              ss.tintColor = Ms
            }
          },
          metadata: Ms
        }, CM, eM), (0, cs.i)(null, null, Rs, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: ss => "tintColorAtDistance" in ss,
            get: ss => ss.tintColorAtDistance,
            set: (ss, Ms) => {
              ss.tintColorAtDistance = Ms
            }
          },
          metadata: Ms
        }, hM, NM), (0, cs.i)(null, null, Cs, {
          kind: "field",
          name: "dispersion",
          static: !1,
          private: !1,
          access: {
            has: ss => "dispersion" in ss,
            get: ss => ss.dispersion,
            set: (ss, Ms) => {
              ss.dispersion = Ms
            }
          },
          metadata: Ms
        }, uM, VM), (0, cs.i)(null, null, es, {
          kind: "field",
          name: "diffusionDistance",
          static: !1,
          private: !1,
          access: {
            has: ss => "diffusionDistance" in ss,
            get: ss => ss.diffusionDistance,
            set: (ss, Ms) => {
              ss.diffusionDistance = Ms
            }
          },
          metadata: Ms
        }, wM, rM), (0, cs.i)(null, null, ws, {
          kind: "field",
          name: "translucencyColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "translucencyColor" in ss,
            get: ss => ss.translucencyColor,
            set: (ss, Ms) => {
              ss.translucencyColor = Ms
            }
          },
          metadata: Ms
        }, aq, Yq), (0, cs.i)(null, null, qM, {
          kind: "field",
          name: "applyAlbedoAfterSubSurface",
          static: !1,
          private: !1,
          access: {
            has: ss => "applyAlbedoAfterSubSurface" in ss,
            get: ss => ss.applyAlbedoAfterSubSurface,
            set: (ss, Ms) => {
              ss.applyAlbedoAfterSubSurface = Ms
            }
          },
          metadata: Ms
        }, zq, Xq), (0, cs.i)(null, null, PM, {
          kind: "field",
          name: "legacyTranslucency",
          static: !1,
          private: !1,
          access: {
            has: ss => "legacyTranslucency" in ss,
            get: ss => ss.legacyTranslucency,
            set: (ss, Ms) => {
              ss.legacyTranslucency = Ms
            }
          },
          metadata: Ms
        }, dq, oq), Ms && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ms
        })
      })(), ss.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE = !1, ss.DEFAULT_LEGACY_TRANSLUCENCY = !1, ss
    })();
    var XM = qs(43898),
      dM = qs(43876),
      oM = qs(43905),
      BM = qs(43914),
      OM = qs(43921),
      JM = qs(43926),
      iM = qs(43930),
      DM = qs(43938),
      tM = qs(43408);
    const GM = {
      effect: null,
      subMesh: null
    };
    class ZM extends((0, iM.b)((0, JM.d)(Rs.c))) {}
    class UM extends((0, us.g)(ZM)) {
      constructor(ss) {
        super(ss), this.PBR = !0, this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.ALBEDO = !1, this.GAMMAALBEDO = !1, this.ALBEDODIRECTUV = 0, this.VERTEXCOLOR = !1, this.BASE_WEIGHT = !1, this.BASE_WEIGHTDIRECTUV = 0, this.BASE_DIFFUSE_ROUGHNESS = !1, this.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.AMBIENTINGRAYSCALE = !1, this.OPACITY = !1, this.VERTEXALPHA = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHAFROMALBEDO = !1, this.ALPHATESTVALUE = "0.5", this.SPECULAROVERALPHA = !1, this.RADIANCEOVERALPHA = !1, this.ALPHAFRESNEL = !1, this.LINEARALPHAFRESNEL = !1, this.PREMULTIPLYALPHA = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.GAMMAEMISSIVE = !1, this.REFLECTIVITY = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.MICROSURFACEFROMREFLECTIVITYMAP = !1, this.MICROSURFACEAUTOMATIC = !1, this.LODBASEDMICROSFURACE = !1, this.MICROSURFACEMAP = !1, this.MICROSURFACEMAPDIRECTUV = 0, this.METALLICWORKFLOW = !1, this.ROUGHNESSSTOREINMETALMAPALPHA = !1, this.ROUGHNESSSTOREINMETALMAPGREEN = !1, this.METALLNESSSTOREINMETALMAPBLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.METALLIC_REFLECTANCE = !1, this.METALLIC_REFLECTANCE_GAMMA = !1, this.METALLIC_REFLECTANCEDIRECTUV = 0, this.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = !1, this.REFLECTANCE = !1, this.REFLECTANCE_GAMMA = !1, this.REFLECTANCEDIRECTUV = 0, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.NORMAL = !1, this.TANGENT = !1, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.USELIGHTMAPASSHADOWMAP = !1, this.GAMMALIGHTMAP = !1, this.RGBDLIGHTMAP = !1, this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1, this.LINEARSPECULARREFLECTION = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.PBR = !0, this.NORMALXYSCALE = !0
      }
    }
    class QM extends((0, DM.d)(ws.e)) {}
    let WM = (() => {
      var ss, Ms;
      let Ps, as = QM,
        bs = [],
        gs = [];
      return ss = class extends as {
        get realTimeFiltering() {
          return this._realTimeFiltering
        }
        set realTimeFiltering(ss) {
          this._realTimeFiltering = ss, this.dYs(1)
        }
        get realTimeFilteringQuality() {
          return this._realTimeFilteringQuality
        }
        set realTimeFilteringQuality(ss) {
          this._realTimeFilteringQuality = ss, this.dYs(1)
        }
        get canRenderToMRT() {
          return !0
        }
        get debugMode() {
          return (0, cs.d)(this, Ms, "f")
        }
        set debugMode(ss) {
          (0, cs.f)(this, Ms, ss, "f")
        }
        constructor(qs, Ps) {
          super(qs, Ps, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || ss.ForceGLSL), this._directIntensity = 1, this._emissiveIntensity = 1, this._environmentIntensity = 1, this._specularIntensity = 1, this._lightingInfos = new As.o(this._directIntensity, this._emissiveIntensity, this._environmentIntensity, this._specularIntensity), this._disableBumpMap = !1, this._albedoTexture = null, this._baseWeightTexture = null, this._baseDiffuseRoughnessTexture = null, this._ambientTexture = null, this._ambientTextureStrength = 1, this._ambientTextureImpactOnAnalyticalLights = ss.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, this._opacityTexture = null, this._reflectionTexture = null, this._emissiveTexture = null, this._reflectivityTexture = null, this._metallicTexture = null, this._metallic = null, this._roughness = null, this._metallicF0Factor = 1, this._metallicReflectanceColor = Ns.c.White(), this._useOnlyMetallicFromMetallicReflectanceTexture = !1, this._metallicReflectanceTexture = null, this._reflectanceTexture = null, this._microSurfaceTexture = null, this._bumpTexture = null, this._lightmapTexture = null, this._ambientColor = new Ns.c(0, 0, 0), this._albedoColor = new Ns.c(1, 1, 1), this._baseWeight = 1, this._baseDiffuseRoughness = null, this._reflectivityColor = new Ns.c(1, 1, 1), this._reflectionColor = new Ns.c(1, 1, 1), this._emissiveColor = new Ns.c(0, 0, 0), this._microSurface = .9, this._useLightmapAsShadowmap = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromAlbedoTexture = !1, this._useSpecularOverAlpha = !0, this._useMicroSurfaceFromReflectivityMapAlpha = !1, this._useRoughnessFromMetallicTextureAlpha = !0, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallnessFromMetallicTextureBlue = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useAmbientInGrayScale = !1, this._useAutoMicroSurfaceFromReflectivityMap = !1, this._lightFalloff = ss.LIGHTFALLOFF_PHYSICAL, this._useRadianceOverAlpha = !0, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new Hs.e(16), this._globalAmbientColor = new Ns.c(0, 0, 0), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, Ms.set(this, (0, cs.m)(this, bs, 0)), this.debugLimit = ((0, cs.m)(this, gs), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this.brdf = new es(this), this.clearCoat = new qM(this), this.iridescence = new aM(this), this.anisotropy = new bM(this), this.sheen = new vM(this), this.subSurface = new zM(this), this.detailMap = new XM.b(this), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), rs.e.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = xs(this.kN()), this.prePassConfiguration = new hs.d
        }
        get hasRenderTargetTextures() {
          return !!(rs.e.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures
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
        isReadyForSubMesh(ss, Ms, qs) {
          this._uniformBufferLayoutBuilt || this.buildUniformLayout();
          const Ps = Ms._drawWrapper;
          if (Ps.effect && this.isFrozen && Ps._wasPreviouslyReady && Ps._wasPreviouslyUsingInstances === qs) return !0;
          Ms.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), Ms.materialDefines = new UM(this._eventInfo.defineNames));
          const as = Ms.materialDefines;
          if (this._isReadyForSubMesh(Ms)) return !0;
          const Ys = this.kN(),
            bs = Ys.hB();
          if (as._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, Ys.texturesEnabled)) {
            if (this._albedoTexture && rs.e.DiffuseTextureEnabled && !this._albedoTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseWeightTexture && rs.e.BaseWeightTextureEnabled && !this._baseWeightTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseDiffuseRoughnessTexture && rs.e.BaseDiffuseRoughnessTextureEnabled && !this._baseDiffuseRoughnessTexture.isReadyOrNotBlocking()) return !1;
            if (this._ambientTexture && rs.e.AmbientTextureEnabled && !this._ambientTexture.isReadyOrNotBlocking()) return !1;
            if (this._opacityTexture && rs.e.OpacityTextureEnabled && !this._opacityTexture.isReadyOrNotBlocking()) return !1;
            const ss = this._getReflectionTexture();
            if (ss && rs.e.ReflectionTextureEnabled) {
              if (!ss.isReadyOrNotBlocking()) return !1;
              if (ss.irradianceTexture) {
                if (!ss.irradianceTexture.isReadyOrNotBlocking()) return !1
              } else if (!ss.sphericalPolynomial && ss.getInternalTexture()?._sphericalPolynomialPromise) return !1
            }
            if (this._lightmapTexture && rs.e.LightmapTextureEnabled && !this._lightmapTexture.isReadyOrNotBlocking()) return !1;
            if (this._emissiveTexture && rs.e.EmissiveTextureEnabled && !this._emissiveTexture.isReadyOrNotBlocking()) return !1;
            if (rs.e.SpecularTextureEnabled) {
              if (this._metallicTexture) {
                if (!this._metallicTexture.isReadyOrNotBlocking()) return !1
              } else if (this._reflectivityTexture && !this._reflectivityTexture.isReadyOrNotBlocking()) return !1;
              if (this._metallicReflectanceTexture && !this._metallicReflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._reflectanceTexture && !this._reflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._microSurfaceTexture && !this._microSurfaceTexture.isReadyOrNotBlocking()) return !1
            }
            if (bs.getCaps().standardDerivatives && this._bumpTexture && rs.e.BumpTextureEnabled && !this._disableBumpMap && !this._bumpTexture.isReady()) return !1;
            if (this._environmentBRDFTexture && rs.e.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1
          }
          if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = as, this._eventInfo.subMesh = Ms, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
          if (as._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
          if (as.AREALIGHTUSED || as.CLUSTLIGHT_BATCH)
            for (let Xs = 0; Xs < ss.lightSources.length; Xs++)
              if (!ss.lightSources[Xs]._isReady()) return !1;
          if (bs.getCaps().standardDerivatives || ss.isVerticesDataPresent(fs.g.NormalKind) || (ss.createNormals(!0), ps.e.Warn("PBRMaterial: Normals have been created for the mesh: " + ss.name)), !(0, sM.c)(Ys, ss, this._maxSimultaneousLights, this._disableLighting)) return !1;
          const gs = Ms.effect,
            vs = as._areLightsDisposed,
            Fs = this._prepareEffect(ss, Ms.getRenderingMesh(), as, this.onCompiled, this.onError, qs, null);
          let zs = !1;
          if (Fs)
            if (this._onEffectCreatedObservable && (GM.effect = Fs, GM.subMesh = Ms, this._onEffectCreatedObservable.notifyObservers(GM)), this.allowShaderHotSwapping && gs && !Fs.isReady()) {
              if (as.markAsUnprocessed(), zs = this.isFrozen, vs) return as._areLightsDisposed = !0, !1
            } else Ys.resetCachedMaterial(), Ms.setEffect(Fs, as, this._materialContext);
          return !(!Ms.effect || !Ms.effect.isReady()) && (as._renderId = Ys.getRenderId(), Ps._wasPreviouslyReady = !zs, Ps._wasPreviouslyUsingInstances = !!qs, this._checkScenePerformancePriority(), !0)
        }
        isMetallicWorkflow() {
          return !(null == this._metallic && null == this._roughness && !this._metallicTexture)
        }
        _prepareEffect(Ms, qs, Ps) {
          let as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            Ys = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            bs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            gs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
          if (this._prepareDefines(Ms, qs, Ps, bs, gs), !Ps.isDirty) return null;
          Ps.markAsProcessed();
          const vs = this.kN().hB(),
            Fs = new ms.e;
          let zs = 0;
          Ps.USESPHERICALINVERTEX && Fs.addFallback(zs++, "USESPHERICALINVERTEX"), Ps.FOG && Fs.addFallback(zs, "FOG"), Ps.SPECULARAA && Fs.addFallback(zs, "SPECULARAA"), Ps.POINTSIZE && Fs.addFallback(zs, "POINTSIZE"), Ps.LOGARITHMICDEPTH && Fs.addFallback(zs, "LOGARITHMICDEPTH"), Ps.PARALLAX && Fs.addFallback(zs, "PARALLAX"), Ps.PARALLAX_RHS && Fs.addFallback(zs, "PARALLAX_RHS"), Ps.PARALLAXOCCLUSION && Fs.addFallback(zs++, "PARALLAXOCCLUSION"), Ps.ENVIRONMENTBRDF && Fs.addFallback(zs++, "ENVIRONMENTBRDF"), Ps.TANGENT && Fs.addFallback(zs++, "TANGENT"), Ps.BUMP && Fs.addFallback(zs++, "BUMP"), zs = (0, sM.y)(Ps, Fs, this._maxSimultaneousLights, zs), Ps.SPECULARTERM && Fs.addFallback(zs++, "SPECULARTERM"), Ps.USESPHERICALFROMREFLECTIONMAP && Fs.addFallback(zs++, "USESPHERICALFROMREFLECTIONMAP"), Ps.USEIRRADIANCEMAP && Fs.addFallback(zs++, "USEIRRADIANCEMAP"), Ps.LIGHTMAP && Fs.addFallback(zs++, "LIGHTMAP"), Ps.NORMAL && Fs.addFallback(zs++, "NORMAL"), Ps.AMBIENT && Fs.addFallback(zs++, "AMBIENT"), Ps.EMISSIVE && Fs.addFallback(zs++, "EMISSIVE"), Ps.VERTEXCOLOR && Fs.addFallback(zs++, "VERTEXCOLOR"), Ps.MORPHTARGETS && Fs.addFallback(zs++, "MORPHTARGETS"), Ps.MULTIVIEW && Fs.addFallback(0, "MULTIVIEW");
          const Xs = [fs.g.PositionKind];
          Ps.NORMAL && Xs.push(fs.g.NormalKind), Ps.TANGENT && Xs.push(fs.g.TangentKind);
          for (let ss = 1; ss <= 6; ++ss) Ps["UV" + ss] && Xs.push(`uv${1===ss?"":ss}`);
          Ps.VERTEXCOLOR && Xs.push(fs.g.ColorKind), (0, sM.G)(Xs, Ms, Ps, Fs), (0, sM.K)(Xs, Ps), (0, sM.M)(Xs, Ms, Ps), (0, sM.C)(Xs, Ms, Ps);
          let ds = "pbr";
          const os = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vAlbedoColor", "baseWeight", "baseDiffuseRoughness", "vReflectivityColor", "vMetallicReflectanceFactors", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vAlbedoInfos", "vBaseWeightInfos", "vBaseDiffuseRoughnessInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vReflectivityInfos", "vMetallicReflectanceInfos", "vReflectanceInfos", "vMicroSurfaceSamplerInfos", "vBumpInfos", "vLightmapInfos", "mBones", "albedoMatrix", "baseWeightMatrix", "baseDiffuseRoughnessMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "reflectivityMatrix", "normalMatrix", "microSurfaceSamplerMatrix", "bumpMatrix", "lightmapMatrix", "metallicReflectanceMatrix", "reflectanceMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
            Bs = ["albedoSampler", "baseWeightSampler", "baseDiffuseRoughnessSampler", "reflectivitySampler", "ambientSampler", "emissiveSampler", "bumpSampler", "lightmapSampler", "opacitySampler", "microSurfaceSampler", "environmentBrdfSampler", "boneSampler", "metallicReflectanceSampler", "reflectanceSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
          (0, sM.pb)(os, Bs, !0);
          const Os = ["Material", "Scene", "Mesh"],
            is = {
              maxSimultaneousLights: this._maxSimultaneousLights,
              maxSimultaneousMorphTargets: Ps.NUM_MORPH_INFLUENCERS
            };
          if (this._eventInfo.fallbacks = Fs, this._eventInfo.fallbackRank = zs, this._eventInfo.defines = Ps, this._eventInfo.uniforms = os, this._eventInfo.attributes = Xs, this._eventInfo.samplers = Bs, this._eventInfo.uniformBuffersNames = Os, this._eventInfo.customCode = void 0, this._eventInfo.mesh = Ms, this._eventInfo.indexParameters = is, this._callbackPluginEventGeneric(128, this._eventInfo), OM.d.AddUniformsAndSamplers(os, Bs), hs.d.AddUniforms(os), hs.d.AddSamplers(Bs), (0, dM.c)(os), this._useVertexPulling) {
            const ss = qs?.geometry;
            ss && (this._vertexPullingMetadata = (0, oM.h)(ss), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ss, Ms) => {
              os.push(`vp_${Ms}_info`)
            })))
          } else this._vertexPullingMetadata = null;
          Vs.b && (Vs.b.PrepareUniforms(os, Ps), Vs.b.PrepareSamplers(Bs, Ps)), (0, sM.tb)({
            uniformsNames: os,
            uniformBuffersNames: Os,
            samplers: Bs,
            defines: Ps,
            maxSimultaneousLights: this._maxSimultaneousLights,
            shaderLanguage: this._shaderLanguage
          });
          const Ds = {};
          this.customShaderNameResolve && (ds = this.customShaderNameResolve(ds, os, Os, Bs, Ps, Xs, Ds));
          const ts = Ps.toString(),
            Gs = vs.createEffect(ds, {
              attributes: Xs,
              uniformsNames: os,
              uniformBuffersNames: Os,
              samplers: Bs,
              defines: ts,
              fallbacks: Fs,
              onCompiled: as,
              onError: Ys,
              indexParameters: is,
              processFinalCode: Ds.processFinalCode,
              processCodeAfterIncludes: this._eventInfo.customCode,
              multiTarget: Ps.PREPASS,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: ss._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, vs);
          return this._eventInfo.customCode = void 0, Gs
        }
        _prepareDefines(Ms, qs, Ps) {
          let as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            Ys = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
          const bs = qs.hasThinInstances,
            gs = this.kN(),
            vs = gs.hB();
          (0, sM.X)(gs, Ms, Ps, !0, this._maxSimultaneousLights, this._disableLighting), Ps._needNormals = !0, (0, sM.db)(gs, Ps);
          const Fs = this.needAlphaBlendingForMesh(Ms) && this.kN().useOrderIndependentTransparency;
          if ((0, sM.lb)(gs, Ps, this.canRenderToMRT && !Fs), (0, sM.hb)(gs, Ps, Fs), OM.d.PrepareDefines(vs.currentRenderPassId, Ms, Ps), Ps.METALLICWORKFLOW = this.isMetallicWorkflow(), Ps._areTexturesDirty) {
            Ps._needUVs = !1;
            for (let ss = 1; ss <= 6; ++ss) Ps["MAINUV" + ss] = !1;
            if (gs.texturesEnabled) {
              Ps.ALBEDODIRECTUV = 0, Ps.BASE_WEIGHTDIRECTUV = 0, Ps.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, Ps.AMBIENTDIRECTUV = 0, Ps.OPACITYDIRECTUV = 0, Ps.EMISSIVEDIRECTUV = 0, Ps.REFLECTIVITYDIRECTUV = 0, Ps.MICROSURFACEMAPDIRECTUV = 0, Ps.METALLIC_REFLECTANCEDIRECTUV = 0, Ps.REFLECTANCEDIRECTUV = 0, Ps.BUMPDIRECTUV = 0, Ps.LIGHTMAPDIRECTUV = 0, vs.getCaps().textureLOD && (Ps.LODBASEDMICROSFURACE = !0), this._albedoTexture && rs.e.DiffuseTextureEnabled ? ((0, sM._)(this._albedoTexture, Ps, "ALBEDO"), Ps.GAMMAALBEDO = this._albedoTexture.gammaSpace) : Ps.ALBEDO = !1, this._baseWeightTexture && rs.e.BaseWeightTextureEnabled ? (0, sM._)(this._baseWeightTexture, Ps, "BASE_WEIGHT") : Ps.BASE_WEIGHT = !1, this._baseDiffuseRoughnessTexture && rs.e.BaseDiffuseRoughnessTextureEnabled ? (0, sM._)(this._baseDiffuseRoughnessTexture, Ps, "BASE_DIFFUSE_ROUGHNESS") : Ps.BASE_DIFFUSE_ROUGHNESS = !1, this._ambientTexture && rs.e.AmbientTextureEnabled ? ((0, sM._)(this._ambientTexture, Ps, "AMBIENT"), Ps.AMBIENTINGRAYSCALE = this._useAmbientInGrayScale) : Ps.AMBIENT = !1, this._opacityTexture && rs.e.OpacityTextureEnabled ? ((0, sM._)(this._opacityTexture, Ps, "OPACITY"), Ps.OPACITYRGB = this._opacityTexture.getAlphaFromRGB) : Ps.OPACITY = !1;
              const ss = this._getReflectionTexture(),
                Ms = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || vs.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
              (0, sM.U)(gs, ss, Ps, this.realTimeFiltering, this.realTimeFilteringQuality, !Ms), this._lightmapTexture && rs.e.LightmapTextureEnabled ? ((0, sM._)(this._lightmapTexture, Ps, "LIGHTMAP"), Ps.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, Ps.GAMMALIGHTMAP = this._lightmapTexture.gammaSpace, Ps.RGBDLIGHTMAP = this._lightmapTexture.isRGBD) : Ps.LIGHTMAP = !1, this._emissiveTexture && rs.e.EmissiveTextureEnabled ? ((0, sM._)(this._emissiveTexture, Ps, "EMISSIVE"), Ps.GAMMAEMISSIVE = this._emissiveTexture.gammaSpace) : Ps.EMISSIVE = !1, rs.e.SpecularTextureEnabled ? (this._metallicTexture ? ((0, sM._)(this._metallicTexture, Ps, "REFLECTIVITY"), Ps.ROUGHNESSSTOREINMETALMAPALPHA = this._useRoughnessFromMetallicTextureAlpha, Ps.ROUGHNESSSTOREINMETALMAPGREEN = !this._useRoughnessFromMetallicTextureAlpha && this._useRoughnessFromMetallicTextureGreen, Ps.METALLNESSSTOREINMETALMAPBLUE = this._useMetallnessFromMetallicTextureBlue, Ps.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed, Ps.REFLECTIVITY_GAMMA = !1) : this._reflectivityTexture ? ((0, sM._)(this._reflectivityTexture, Ps, "REFLECTIVITY"), Ps.MICROSURFACEFROMREFLECTIVITYMAP = this._useMicroSurfaceFromReflectivityMapAlpha, Ps.MICROSURFACEAUTOMATIC = this._useAutoMicroSurfaceFromReflectivityMap, Ps.REFLECTIVITY_GAMMA = this._reflectivityTexture.gammaSpace) : Ps.REFLECTIVITY = !1, this._metallicReflectanceTexture || this._reflectanceTexture ? (Ps.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = this._useOnlyMetallicFromMetallicReflectanceTexture, this._metallicReflectanceTexture ? ((0, sM._)(this._metallicReflectanceTexture, Ps, "METALLIC_REFLECTANCE"), Ps.METALLIC_REFLECTANCE_GAMMA = this._metallicReflectanceTexture.gammaSpace) : Ps.METALLIC_REFLECTANCE = !1, this._reflectanceTexture && (!this._metallicReflectanceTexture || this._metallicReflectanceTexture && this._useOnlyMetallicFromMetallicReflectanceTexture) ? ((0, sM._)(this._reflectanceTexture, Ps, "REFLECTANCE"), Ps.REFLECTANCE_GAMMA = this._reflectanceTexture.gammaSpace) : Ps.REFLECTANCE = !1) : (Ps.METALLIC_REFLECTANCE = !1, Ps.REFLECTANCE = !1), this._microSurfaceTexture ? (0, sM._)(this._microSurfaceTexture, Ps, "MICROSURFACEMAP") : Ps.MICROSURFACEMAP = !1) : (Ps.REFLECTIVITY = !1, Ps.MICROSURFACEMAP = !1), vs.getCaps().standardDerivatives && this._bumpTexture && rs.e.BumpTextureEnabled && !this._disableBumpMap ? ((0, sM._)(this._bumpTexture, Ps, "BUMP"), this._useParallax && this._albedoTexture && rs.e.DiffuseTextureEnabled ? (Ps.PARALLAX = !0, Ps.PARALLAX_RHS = gs.useRightHandedSystem, Ps.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : Ps.PARALLAX = !1, Ps.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (Ps.BUMP = !1, Ps.PARALLAX = !1, Ps.PARALLAX_RHS = !1, Ps.PARALLAXOCCLUSION = !1, Ps.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && rs.e.ReflectionTextureEnabled ? (Ps.ENVIRONMENTBRDF = !0, Ps.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (Ps.ENVIRONMENTBRDF = !1, Ps.ENVIRONMENTBRDF_RGBD = !1), this._shouldUseAlphaFromAlbedoTexture() ? Ps.ALPHAFROMALBEDO = !0 : Ps.ALPHAFROMALBEDO = !1
            }
            Ps.SPECULAROVERALPHA = this._useSpecularOverAlpha, this._lightFalloff === ss.LIGHTFALLOFF_STANDARD ? (Ps.USEPHYSICALLIGHTFALLOFF = !1, Ps.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === ss.LIGHTFALLOFF_GLTF ? (Ps.USEPHYSICALLIGHTFALLOFF = !1, Ps.USEGLTFLIGHTFALLOFF = !0) : (Ps.USEPHYSICALLIGHTFALLOFF = !0, Ps.USEGLTFLIGHTFALLOFF = !1), Ps.RADIANCEOVERALPHA = this._useRadianceOverAlpha, !this.backFaceCulling && this._twoSidedLighting ? Ps.TWOSIDEDLIGHTING = !0 : Ps.TWOSIDEDLIGHTING = !1, Ps.MIRRORED = !!gs._mirroredCameraPosition, Ps.SPECULARAA = vs.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
          }(Ps._areTexturesDirty || Ps._areMiscDirty) && (Ps.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, Ps.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, Ps.ALPHABLEND = this.needAlphaBlendingForMesh(Ms), Ps.ALPHAFRESNEL = this._useAlphaFresnel || this._useLinearAlphaFresnel, Ps.LINEARALPHAFRESNEL = this._useLinearAlphaFresnel), Ps._areTexturesDirty && (Ps.TEXTURE_REPETITION_MODE = vs.version > 1 || vs.isWebGPU ? this.textureRepetitionMode : 0), Ps._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(Ps), Ps.FORCENORMALFORWARD = this._forceNormalForward, Ps.RADIANCEOCCLUSION = this._useRadianceOcclusion, Ps.HORIZONOCCLUSION = this._useHorizonOcclusion, Ps._areMiscDirty && ((0, sM.cb)(Ms, gs, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(Ms), Ps, this._applyDecalMapAfterDetailMap, this._useVertexPulling, qs, this._isVertexOutputInvariant), Ps.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !Ms.isVerticesDataPresent(fs.g.NormalKind), Ps.DEBUGMODE = this._debugMode), (0, sM.R)(gs, vs, this, Ps, !!as, Ys, bs), this._eventInfo.defines = Ps, this._eventInfo.mesh = Ms, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, sM.P)(Ms, Ps, !0, !0, !0, this._transparencyMode !== ss.PBRMATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
        }
        forceCompilation(ss, Ms, qs) {
          const Ps = {
            clipPlane: !1,
            useInstances: !1,
            ...qs
          };
          this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
          (() => {
            if (this._breakShaderLoadedCheck) return;
            const qs = new UM(this._eventInfo.defineNames),
              as = this._prepareEffect(ss, ss, qs, void 0, void 0, Ps.useInstances, Ps.clipPlane);
            this._onEffectCreatedObservable && (GM.effect = as, GM.subMesh = null, this._onEffectCreatedObservable.notifyObservers(GM)), as.isReady() ? Ms && Ms(this) : as.onCompileObservable.add((() => {
              Ms && Ms(this)
            }))
          })()
        }
        buildUniformLayout() {
          const ss = this._uniformBuffer;
          ss.addUniform("vAlbedoInfos", 2), ss.addUniform("vBaseWeightInfos", 2), ss.addUniform("vBaseDiffuseRoughnessInfos", 2), ss.addUniform("vAmbientInfos", 4), ss.addUniform("vOpacityInfos", 2), ss.addUniform("vEmissiveInfos", 2), ss.addUniform("vLightmapInfos", 2), ss.addUniform("vReflectivityInfos", 3), ss.addUniform("vMicroSurfaceSamplerInfos", 2), ss.addUniform("vBumpInfos", 3), ss.addUniform("albedoMatrix", 16), ss.addUniform("baseWeightMatrix", 16), ss.addUniform("baseDiffuseRoughnessMatrix", 16), ss.addUniform("ambientMatrix", 16), ss.addUniform("opacityMatrix", 16), ss.addUniform("emissiveMatrix", 16), ss.addUniform("lightmapMatrix", 16), ss.addUniform("reflectivityMatrix", 16), ss.addUniform("microSurfaceSamplerMatrix", 16), ss.addUniform("bumpMatrix", 16), ss.addUniform("vTangentSpaceParams", 2), ss.addUniform("vAlbedoColor", 4), ss.addUniform("baseWeight", 1), ss.addUniform("baseDiffuseRoughness", 1), ss.addUniform("vLightingIntensity", 4), ss.addUniform("pointSize", 1), ss.addUniform("vReflectivityColor", 4), ss.addUniform("vEmissiveColor", 3), ss.addUniform("vAmbientColor", 3), ss.addUniform("vDebugMode", 2), ss.addUniform("vMetallicReflectanceFactors", 4), ss.addUniform("vMetallicReflectanceInfos", 2), ss.addUniform("metallicReflectanceMatrix", 16), ss.addUniform("vReflectanceInfos", 2), ss.addUniform("reflectanceMatrix", 16), ss.addUniform("cameraInfo", 4), ss.addUniform("vTextureRepetitionHexTilingParams", 4), (0, sM.ob)(ss, !0, !0, !0, !0, !0), super.buildUniformLayout()
        }
        bindForSubMesh(ss, Ms, qs) {
          const Ps = this.kN(),
            as = qs.materialDefines;
          if (!as) return;
          const Ys = qs.effect;
          if (!Ys) return;
          this._activeEffect = Ys, Ms.getMeshUniformBuffer().bindToEffect(Ys, "Mesh"), Ms.transferToEffect(ss);
          const bs = Ps.hB();
          this._uniformBuffer.bindToEffect(Ys, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, Ps, Ms, ss, this.isFrozen), OM.d.Bind(bs.currentRenderPassId, this._activeEffect, Ms, ss, this);
          const gs = Ps.activeCamera;
          gs ? this._uniformBuffer.updateFloat4("cameraInfo", gs.minZ, gs.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
          const vs = this.textureRepetitionHexTilingParams;
          this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", vs[0], vs[1], vs[2], vs[3]), this._eventInfo.subMesh = qs, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), as.OBJECTSPACE_NORMALMAP && (ss.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
          const Fs = this._mustRebind(Ps, Ys, qs, Ms.visibility),
            zs = bs._features.needToAlwaysBindUniformBuffers;
          (0, sM.g)(Ms, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, oM.e)(this._activeEffect, this._vertexPullingMetadata);
          let Xs = null;
          const ds = this._uniformBuffer;
          if (Fs) {
            if (this.bindViewProjection(Ys), Xs = this._getReflectionTexture(), !ds.useUbo || !this.isFrozen || !ds.isSync || qs._drawWrapper._forceRebindOnNextCall) {
              if (Ps.texturesEnabled && (this._albedoTexture && rs.e.DiffuseTextureEnabled && (ds.updateFloat2("vAlbedoInfos", this._albedoTexture.coordinatesIndex, this._albedoTexture.level), (0, sM.v)(this._albedoTexture, ds, "albedo")), this._baseWeightTexture && rs.e.BaseWeightTextureEnabled && (ds.updateFloat2("vBaseWeightInfos", this._baseWeightTexture.coordinatesIndex, this._baseWeightTexture.level), (0, sM.v)(this._baseWeightTexture, ds, "baseWeight")), this._baseDiffuseRoughnessTexture && rs.e.BaseDiffuseRoughnessTextureEnabled && (ds.updateFloat2("vBaseDiffuseRoughnessInfos", this._baseDiffuseRoughnessTexture.coordinatesIndex, this._baseDiffuseRoughnessTexture.level), (0, sM.v)(this._baseDiffuseRoughnessTexture, ds, "baseDiffuseRoughness")), this._ambientTexture && rs.e.AmbientTextureEnabled && (ds.updateFloat4("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level, this._ambientTextureStrength, this._ambientTextureImpactOnAnalyticalLights), (0, sM.v)(this._ambientTexture, ds, "ambient")), this._opacityTexture && rs.e.OpacityTextureEnabled && (ds.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, sM.v)(this._opacityTexture, ds, "opacity")), this._emissiveTexture && rs.e.EmissiveTextureEnabled && (ds.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, sM.v)(this._emissiveTexture, ds, "emissive")), this._lightmapTexture && rs.e.LightmapTextureEnabled && (ds.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, sM.v)(this._lightmapTexture, ds, "lightmap")), rs.e.SpecularTextureEnabled && (this._metallicTexture ? (ds.updateFloat3("vReflectivityInfos", this._metallicTexture.coordinatesIndex, this._metallicTexture.level, this._ambientTextureStrength), (0, sM.v)(this._metallicTexture, ds, "reflectivity")) : this._reflectivityTexture && (ds.updateFloat3("vReflectivityInfos", this._reflectivityTexture.coordinatesIndex, this._reflectivityTexture.level, 1), (0, sM.v)(this._reflectivityTexture, ds, "reflectivity")), this._metallicReflectanceTexture && (ds.updateFloat2("vMetallicReflectanceInfos", this._metallicReflectanceTexture.coordinatesIndex, this._metallicReflectanceTexture.level), (0, sM.v)(this._metallicReflectanceTexture, ds, "metallicReflectance")), this._reflectanceTexture && as.REFLECTANCE && (ds.updateFloat2("vReflectanceInfos", this._reflectanceTexture.coordinatesIndex, this._reflectanceTexture.level), (0, sM.v)(this._reflectanceTexture, ds, "reflectance")), this._microSurfaceTexture && (ds.updateFloat2("vMicroSurfaceSamplerInfos", this._microSurfaceTexture.coordinatesIndex, this._microSurfaceTexture.level), (0, sM.v)(this._microSurfaceTexture, ds, "microSurfaceSampler"))), this._bumpTexture && bs.getCaps().standardDerivatives && rs.e.BumpTextureEnabled && !this._disableBumpMap && (ds.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level, this._parallaxScaleBias), (0, sM.v)(this._bumpTexture, ds, "bump"), Ps._mirroredCameraPosition ? ds.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : ds.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, sM.l)(Ps, as, ds, this._reflectionColor, Xs, this.realTimeFiltering, !0, !0, !0, !0, !0)), this.pointsCloud && ds.updateFloat("pointSize", this.pointSize), as.METALLICWORKFLOW) {
                Ns.k.Color4[0].r = void 0 === this._metallic || null === this._metallic ? 1 : this._metallic, Ns.k.Color4[0].g = void 0 === this._roughness || null === this._roughness ? 1 : this._roughness;
                const ss = this.subSurface?._indexOfRefraction ?? 1.5,
                  Ms = 1;
                Ns.k.Color4[0].b = ss;
                const qs = Math.pow((ss - Ms) / (ss + Ms), 2);
                Ns.k.Color4[0].a = qs, ds.updateDirectColor4("vReflectivityColor", Ns.k.Color4[0]), ds.updateColor4("vMetallicReflectanceFactors", this._metallicReflectanceColor, this._metallicF0Factor)
              } else ds.updateColor4("vReflectivityColor", this._reflectivityColor, this._microSurface);
              ds.updateColor3("vEmissiveColor", rs.e.EmissiveTextureEnabled ? this._emissiveColor : Ns.c.BlackReadOnly), !as.SS_REFRACTION && this.subSurface?._linkRefractionWithTransparency ? ds.updateColor4("vAlbedoColor", this._albedoColor, 1) : ds.updateColor4("vAlbedoColor", this._albedoColor, this.alpha), ds.updateFloat("baseWeight", this._baseWeight), ds.updateFloat("baseDiffuseRoughness", this._baseDiffuseRoughness || 0), this._lightingInfos.x = this._directIntensity, this._lightingInfos.y = this._emissiveIntensity, this._lightingInfos.z = this._environmentIntensity * Ps.environmentIntensity, this._lightingInfos.w = this._specularIntensity, ds.updateVector4("vLightingIntensity", this._lightingInfos), Ps.ambientColor.multiplyToRef(this._ambientColor, this._globalAmbientColor), ds.updateColor3("vAmbientColor", this._globalAmbientColor), ds.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
            }
            Ps.texturesEnabled && (this._albedoTexture && rs.e.DiffuseTextureEnabled && ds.setTexture("albedoSampler", this._albedoTexture), this._baseWeightTexture && rs.e.BaseWeightTextureEnabled && ds.setTexture("baseWeightSampler", this._baseWeightTexture), this._baseDiffuseRoughnessTexture && rs.e.BaseDiffuseRoughnessTextureEnabled && ds.setTexture("baseDiffuseRoughnessSampler", this._baseDiffuseRoughnessTexture), this._ambientTexture && rs.e.AmbientTextureEnabled && ds.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && rs.e.OpacityTextureEnabled && ds.setTexture("opacitySampler", this._opacityTexture), (0, sM.m)(Ps, as, ds, Xs, this.realTimeFiltering), as.ENVIRONMENTBRDF && ds.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), this._emissiveTexture && rs.e.EmissiveTextureEnabled && ds.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && rs.e.LightmapTextureEnabled && ds.setTexture("lightmapSampler", this._lightmapTexture), rs.e.SpecularTextureEnabled && (this._metallicTexture ? ds.setTexture("reflectivitySampler", this._metallicTexture) : this._reflectivityTexture && ds.setTexture("reflectivitySampler", this._reflectivityTexture), this._metallicReflectanceTexture && ds.setTexture("metallicReflectanceSampler", this._metallicReflectanceTexture), this._reflectanceTexture && as.REFLECTANCE && ds.setTexture("reflectanceSampler", this._reflectanceTexture), this._microSurfaceTexture && ds.setTexture("microSurfaceSampler", this._microSurfaceTexture)), this._bumpTexture && bs.getCaps().standardDerivatives && rs.e.BumpTextureEnabled && !this._disableBumpMap && ds.setTexture("bumpSampler", this._bumpTexture)), this.kN().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(Ms) && this.kN().depthPeelingRenderer.bind(Ys), this._eventInfo.subMesh = qs, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, dM.f)(this._activeEffect, this, Ps), this.bindEyePosition(Ys)
          } else zs && (this._needToBindSceneUbo = !0);
          !Fs && this.isFrozen && !zs || !Ps.lightsEnabled || this._disableLighting || (0, sM.n)(Ps, Ms, this._activeEffect, as, this._maxSimultaneousLights), !Fs && this.isFrozen || ((Ps.fogEnabled && Ms.applyFog && Ps.fogMode !== ls.g.FOGMODE_NONE || Xs || this.subSurface.refractionTexture || Ms.receiveShadows || as.PREPASS || as.CLUSTLIGHT_BATCH) && this.bindView(Ys), (0, sM.k)(Ps, Ms, this._activeEffect, !0), as.NUM_MORPH_INFLUENCERS && (0, sM.r)(Ms, this._activeEffect), as.BAKED_VERTEX_ANIMATION_TEXTURE && Ms.bakedVertexAnimationManager?.bind(Ys, as.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, sM.o)(as, this._activeEffect, Ps)), this._afterBind(Ms, this._activeEffect, qs), ds.update()
        }
        getAnimatables() {
          const ss = super.getAnimatables();
          return this._albedoTexture && this._albedoTexture.animations && this._albedoTexture.animations.length > 0 && ss.push(this._albedoTexture), this._baseWeightTexture && this._baseWeightTexture.animations && this._baseWeightTexture.animations.length > 0 && ss.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && this._baseDiffuseRoughnessTexture.animations && this._baseDiffuseRoughnessTexture.animations.length > 0 && ss.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && ss.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && ss.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && ss.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && ss.push(this._emissiveTexture), this._metallicTexture && this._metallicTexture.animations && this._metallicTexture.animations.length > 0 ? ss.push(this._metallicTexture) : this._reflectivityTexture && this._reflectivityTexture.animations && this._reflectivityTexture.animations.length > 0 && ss.push(this._reflectivityTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && ss.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && ss.push(this._lightmapTexture), this._metallicReflectanceTexture && this._metallicReflectanceTexture.animations && this._metallicReflectanceTexture.animations.length > 0 && ss.push(this._metallicReflectanceTexture), this._reflectanceTexture && this._reflectanceTexture.animations && this._reflectanceTexture.animations.length > 0 && ss.push(this._reflectanceTexture), this._microSurfaceTexture && this._microSurfaceTexture.animations && this._microSurfaceTexture.animations.length > 0 && ss.push(this._microSurfaceTexture), ss
        }
        _getReflectionTexture() {
          return this._reflectionTexture ? this._reflectionTexture : this.kN().environmentTexture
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
          const ss = this.kN().enableSubSurfaceForPrePass();
          return ss && (ss.enabled = !0), !0
        }
        dispose(ss, Ms) {
          this._breakShaderLoadedCheck = !0, Ms && (this._environmentBRDFTexture && this.kN().environmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._albedoTexture?.dispose(), this._baseWeightTexture?.dispose(), this._baseDiffuseRoughnessTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._metallicTexture?.dispose(), this._reflectivityTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._metallicReflectanceTexture?.dispose(), this._reflectanceTexture?.dispose(), this._microSurfaceTexture?.dispose()), this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(ss, Ms)
        }
      }, Ms = new WeakMap, (() => {
        const Ms = "function" === typeof Symbol && Symbol.metadata ? Object.create(as[Symbol.metadata] ?? null) : void 0;
        Ps = [(0, Ss.g)("_markAllSubMeshesAsMiscDirty")], (0, cs.i)(ss, null, Ps, {
          kind: "accessor",
          name: "debugMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "debugMode" in ss,
            get: ss => ss.debugMode,
            set: (ss, Ms) => {
              ss.debugMode = Ms
            }
          },
          metadata: Ms
        }, bs, gs), Ms && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ms
        })
      })(), ss.PBRMATERIAL_OPAQUE = Ys.b.MATERIAL_OPAQUE, ss.PBRMATERIAL_ALPHATEST = Ys.b.MATERIAL_ALPHATEST, ss.PBRMATERIAL_ALPHABLEND = Ys.b.MATERIAL_ALPHABLEND, ss.PBRMATERIAL_ALPHATESTANDBLEND = Ys.b.MATERIAL_ALPHATESTANDBLEND, ss.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = 0, ss.LIGHTFALLOFF_PHYSICAL = 0, ss.LIGHTFALLOFF_GLTF = 1, ss.LIGHTFALLOFF_STANDARD = 2, ss.ForceGLSL = !1, ss._ShaderLoader = new BM.c((() => [Promise.all([qs.e(669), qs.e(680)]).then((() => qs(67536))), Promise.all([qs.e(674), qs.e(670), qs.e(732), qs.e(683), qs.e(731)]).then((() => qs(67551)))]), (() => [Promise.all([qs.e(688), qs.e(690), qs.e(697)]).then((() => qs(67620))), Promise.all([qs.e(688), qs.e(691), qs.e(735), qs.e(701), qs.e(734)]).then((() => qs(67642)))])), ss
    })();
    Object.getOwnPropertyDescriptor(WM.prototype, "decalMap") || Object.defineProperty(WM.prototype, "decalMap", (0, tM.g)("PBRBaseMaterial", "decalMap")), (0, qs(56751).c)();
    var EM = qs(43552);
    var cM = qs(43637),
      SM = qs(56734),
      pM = qs(43358),
      HM = qs(43364),
      KM = qs(43466);
    let nM = !1;
    const IM = new Ns.f,
      kM = new Ns.f;
    class xM extends SM.d {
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
          for (let Ms = 0; Ms < this._textures.length; Ms++) this._textures[Ms].wrapU = ss
      }
      set wrapV(ss) {
        if (this._textures)
          for (let Ms = 0; Ms < this._textures.length; Ms++) this._textures[Ms].wrapV = ss
      }
      constructor(ss, Ms, qs, Ps, as, Ys) {
        const bs = !(!as || !as.generateMipMaps) && as.generateMipMaps,
          gs = !(!as || !as.generateDepthTexture) && as.generateDepthTexture,
          vs = as && as.depthTextureFormat ? as.depthTextureFormat : 15,
          Fs = !as || void 0 === as.doNotChangeAspectRatio || as.doNotChangeAspectRatio,
          zs = !(!as || !as.drawOnlyOnFirstAttachmentByDefault) && as.drawOnlyOnFirstAttachmentByDefault;
        if (super(ss, Ms, Ps, bs, Fs, void 0, void 0, void 0, void 0, void 0, void 0, void 0, !0), nM || (nM = !0, HM.ThinEngine.prototype.restoreSingleAttachment = function() {
            const ss = this._gl;
            this.bindAttachments([ss.BACK])
          }, HM.ThinEngine.prototype.restoreSingleAttachmentForRenderTarget = function() {
            const ss = this._gl;
            this.bindAttachments([ss.COLOR_ATTACHMENT0])
          }, HM.ThinEngine.prototype.buildTextureLayout = function(ss) {
            let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const qs = this._gl,
              Ps = [];
            if (Ms) Ps.push(qs.BACK);
            else
              for (let as = 0; as < ss.length; as++) ss[as] ? Ps.push(qs["COLOR_ATTACHMENT" + as]) : Ps.push(qs.NONE);
            return Ps
          }, HM.ThinEngine.prototype.bindAttachments = function(ss) {
            const Ms = this._gl,
              qs = this._currentRenderTarget?.textures;
            if (this._integerMRTAttachmentsMask = 0, qs)
              for (let Ps = 0; Ps < ss.length; Ps++) ss[Ps] !== Ms.NONE && qs[Ps] && (0, KM.h)(qs[Ps].format) && (this._integerMRTAttachmentsMask |= 1 << Ps);
            Ms.drawBuffers(ss)
          }, HM.ThinEngine.prototype.clearAttachments = function(ss, Ms, qs, Ps) {
            let as = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
            const bs = this._currentRenderTarget?.textures;
            let gs = !1;
            if (qs && ss && bs)
              for (let vs = 0; vs < Ms.length; vs++) {
                const ss = bs[vs];
                if (Ms[vs] !== this._gl.NONE && ss && (0, KM.h)(ss.format)) {
                  if (this._webGLVersion < 2) throw new Error("ThinEngine.clearAttachments: integer MRT attachments require WebGL2");
                  gs = !0;
                  break
                }
              }
            if (!gs || !ss || !bs) return this.bindAttachments(Ms), void this.clear(ss, qs, Ps, as, Ys);
            this.bindAttachments(Ms), this._applyColorWriteState();
            for (let vs = 0; vs < Ms.length; vs++) {
              const qs = bs[vs];
              if (Ms[vs] !== this._gl.NONE && qs) {
                let Ms = ss;
                if ((0, KM.h)(qs.format)) {
                  const Ps = (0, KM.j)(qs.type);
                  Ms = Ps ? IM : kM;
                  const as = Ps ? 255 : 1;
                  Ms.r = Math.round(ss.r * as), Ms.g = Math.round(ss.g * as), Ms.b = Math.round(ss.b * as), Ms.a = Math.round(ss.a * as)
                }
                this._clearColorAttachment(vs, Ms, qs.format, qs.type)
              }
            }
            if (Ps || as) {
              const ss = this._integerMRTAttachmentsMask;
              this._integerMRTAttachmentsMask = 0;
              try {
                this.clear(null, !1, Ps, as, Ys)
              } finally {
                this._integerMRTAttachmentsMask = ss
              }
            }
          }, HM.ThinEngine.prototype.unBindMultiColorAttachmentFramebuffer = function(ss) {
            let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              qs = arguments.length > 2 ? arguments[2] : void 0;
            this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, ss.disableAutomaticMSAAResolve || this.resolveMultiFramebuffer(ss), Ms || this.generateMipMapsMultiFramebuffer(ss), qs && (ss._MSAAFramebuffer && this._bindUnboundFramebuffer(ss._framebuffer), qs()), this._bindUnboundFramebuffer(null)
          }, HM.ThinEngine.prototype.createMultipleRenderTarget = function(ss, Ms) {
            let qs, Ps = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              as = !1,
              Ys = !0,
              bs = !1,
              gs = !1,
              vs = 1,
              Fs = 1,
              zs = [],
              Xs = [],
              ds = [],
              os = [],
              Bs = [],
              Os = [],
              is = [],
              Ds = [],
              ts = [],
              Gs = !1;
            const Zs = this._createHardwareRenderTargetWrapper(!0, !1, ss);
            void 0 !== Ms && (as = void 0 !== Ms.generateMipMaps && Ms.generateMipMaps, Ys = void 0 === Ms.generateDepthBuffer || Ms.generateDepthBuffer, bs = void 0 !== Ms.generateStencilBuffer && Ms.generateStencilBuffer, gs = void 0 !== Ms.generateDepthTexture && Ms.generateDepthTexture, vs = Ms.Kzs ?? 1, Fs = Ms.samples ?? Fs, zs = Ms.types || zs, Xs = Ms.samplingModes || Xs, ds = Ms.useSRGBBuffers || ds, os = Ms.formats || os, Bs = Ms.targetTypes || Bs, Os = Ms.faceIndex || Os, is = Ms.layerIndex || is, Ds = Ms.layerCounts || Ds, ts = Ms.labels || ts, Gs = Ms.dontCreateTextures ?? !1, this.tO > 1 && (13 === Ms.depthTextureFormat || 17 === Ms.depthTextureFormat || 16 === Ms.depthTextureFormat || 14 === Ms.depthTextureFormat || 18 === Ms.depthTextureFormat) && (qs = Ms.depthTextureFormat)), void 0 === qs && (qs = bs ? 13 : 14);
            const Us = this._gl,
              Qs = this._currentFramebuffer,
              Ws = Us.createFramebuffer();
            this._bindUnboundFramebuffer(Ws);
            const Es = ss.width ?? ss,
              cs = ss.height ?? ss,
              Ss = [],
              Hs = [],
              Ks = this.tO > 1 && (13 === qs || 17 === qs || 18 === qs);
            Zs.label = Ms?.label ?? "MultiRenderTargetWrapper", Zs._framebuffer = Ws, Zs._generateDepthBuffer = gs || Ys, Zs._generateStencilBuffer = gs ? Ks : bs, Zs._depthStencilBuffer = this._setupFramebufferDepthAttachments(Zs._generateStencilBuffer, Zs._generateDepthBuffer, Es, cs, 1, qs), Zs._attachments = Hs;
            for (let ns = 0; ns < vs; ns++) {
              let ss = Xs[ns] || 3,
                Ms = zs[ns] || 0,
                qs = ds[ns] || !1;
              const Ps = os[ns] || 5,
                Ys = Bs[ns] || 3553,
                bs = Ds[ns] ?? 1;
              (1 !== Ms || this._caps.textureFloatLinearFiltering) && (2 !== Ms || this._caps.textureHalfFloatLinearFiltering) || (ss = 1);
              const gs = this._getSamplingParameters(ss, as);
              1 !== Ms || this._caps.textureFloat || (Ms = 0, ps.e.Warn("Float textures are not supported. Render target forced to TEXTURETYPE_UNSIGNED_BYTE type")), qs = qs && this._caps.supportSRGBBuffers && (this.tO > 1 || this.isWebGPU);
              const vs = this.tO > 1,
                Fs = Us[vs ? "COLOR_ATTACHMENT" + ns : "COLOR_ATTACHMENT" + ns + "_WEBGL"];
              if (Hs.push(Fs), -1 === Ys || Gs) continue;
              const Os = new pM.e(this, 6);
              Ss[ns] = Os, Us.activeTexture(Us["TEXTURE" + ns]), Us.bindTexture(Ys, Os._hardwareTexture.underlyingResource), Us.texParameteri(Ys, Us.TEXTURE_MAG_FILTER, gs.mag), Us.texParameteri(Ys, Us.TEXTURE_MIN_FILTER, gs.min), Us.texParameteri(Ys, Us.TEXTURE_WRAP_S, Us.CLAMP_TO_EDGE), Us.texParameteri(Ys, Us.TEXTURE_WRAP_T, Us.CLAMP_TO_EDGE);
              const is = this._getRGBABufferInternalSizedFormat(Ms, Ps, qs),
                Qs = this._getInternalFormat(Ps),
                Ws = this._getWebGLTextureType(Ms);
              if (!vs || 35866 !== Ys && 32879 !== Ys)
                if (34067 === Ys) {
                  for (let ss = 0; ss < 6; ss++) Us.texImage2D(Us.TEXTURE_CUBE_MAP_POSITIVE_X + ss, 0, is, Es, cs, 0, Qs, Ws, null);
                  Os.isCube = !0
                } else Us.texImage2D(Us.TEXTURE_2D, 0, is, Es, cs, 0, Qs, Ws, null);
              else 35866 === Ys ? Os.is2DArray = !0 : Os.is3D = !0, Os.baseDepth = Os.depth = bs, Us.texImage3D(Ys, 0, is, Es, cs, bs, 0, Qs, Ws, null);
              as && Us.generateMipmap(Ys), this._bindTextureDirectly(Ys, null), Os.baseWidth = Es, Os.baseHeight = cs, Os.width = Es, Os.height = cs, Os.isReady = !0, Os.samples = 1, Os.generateMipMaps = as, Os.samplingMode = ss, Os.type = Ms, Os._useSRGBBuffer = qs, Os.format = Ps, Os.label = ts[ns] ?? Zs.label + "-Texture" + ns, this._internalTexturesCache.push(Os)
            }
            if (gs && this._caps.depthTextureExtension && !Gs) {
              const ss = new pM.e(this, 14);
              let Ms = 5,
                Ps = Us.DEPTH_COMPONENT16,
                Ys = Us.DEPTH_COMPONENT,
                bs = Us.UNSIGNED_SHORT,
                gs = Us.DEPTH_ATTACHMENT;
              this.tO < 2 ? Ps = Us.DEPTH_COMPONENT : 14 === qs ? (Ms = 1, bs = Us.FLOAT, Ps = Us.DEPTH_COMPONENT32F) : 18 === qs ? (Ms = 0, bs = Us.FLOAT_32_UNSIGNED_INT_24_8_REV, Ps = Us.DEPTH32F_STENCIL8, Ys = Us.DEPTH_STENCIL, gs = Us.DEPTH_STENCIL_ATTACHMENT) : 16 === qs ? (Ms = 0, bs = Us.UNSIGNED_INT, Ps = Us.DEPTH_COMPONENT24, gs = Us.DEPTH_ATTACHMENT) : 13 !== qs && 17 !== qs || (Ms = 12, bs = Us.UNSIGNED_INT_24_8, Ps = Us.DEPTH24_STENCIL8, Ys = Us.DEPTH_STENCIL, gs = Us.DEPTH_STENCIL_ATTACHMENT), this._bindTextureDirectly(Us.TEXTURE_2D, ss, !0), Us.texParameteri(Us.TEXTURE_2D, Us.TEXTURE_MAG_FILTER, Us.NEAREST), Us.texParameteri(Us.TEXTURE_2D, Us.TEXTURE_MIN_FILTER, Us.NEAREST), Us.texParameteri(Us.TEXTURE_2D, Us.TEXTURE_WRAP_S, Us.CLAMP_TO_EDGE), Us.texParameteri(Us.TEXTURE_2D, Us.TEXTURE_WRAP_T, Us.CLAMP_TO_EDGE), Us.texImage2D(Us.TEXTURE_2D, 0, Ps, Es, cs, 0, Ys, bs, null), Us.framebufferTexture2D(Us.FRAMEBUFFER, gs, Us.TEXTURE_2D, ss._hardwareTexture.underlyingResource, 0), this._bindTextureDirectly(Us.TEXTURE_2D, null), Zs._depthStencilTexture = ss, Zs._depthStencilTextureWithStencil = Ks, ss.baseWidth = Es, ss.baseHeight = cs, ss.width = Es, ss.height = cs, ss.isReady = !0, ss.samples = 1, ss.generateMipMaps = as, ss.samplingMode = 1, ss.format = qs, ss.type = Ms, ss.label = Zs.label + "-DepthStencil", Ss[vs] = ss, this._internalTexturesCache.push(ss)
            }
            if (Zs.setTextures(Ss), Ps && Us.drawBuffers(Hs), this._bindUnboundFramebuffer(Qs), Zs.setLayerAndFaceIndices(is, Os), this.resetTextureCache(), Gs) {
              if (Fs > 1) {
                const ss = Us.createFramebuffer();
                if (!ss) throw new Error("Unable to create multi sampled framebuffer");
                Zs._samples = Fs, Zs._MSAAFramebuffer = ss, vs > 0 && Ps && (this._bindUnboundFramebuffer(ss), Us.drawBuffers(Hs), this._bindUnboundFramebuffer(Qs))
              }
            } else this.updateMultipleRenderTargetTextureSampleCount(Zs, Fs, Ps);
            return Zs
          }, HM.ThinEngine.prototype.updateMultipleRenderTargetTextureSampleCount = function(ss, Ms) {
            let qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (this.tO < 2 || !ss) return 1;
            if (ss.samples === Ms) return Ms;
            const Ps = this._gl;
            Ms = Math.min(Ms, this.getCaps().maxMSAASamples), ss._depthStencilBuffer && (Ps.deleteRenderbuffer(ss._depthStencilBuffer), ss._depthStencilBuffer = null), ss._MSAAFramebuffer && (Ps.deleteFramebuffer(ss._MSAAFramebuffer), ss._MSAAFramebuffer = null);
            const as = ss._attachments.length;
            for (let bs = 0; bs < as; bs++) {
              const Ms = ss.textures[bs]._hardwareTexture;
              Ms?.releaseMSAARenderBuffers()
            }
            if (Ms > 1 && "function" === typeof Ps.renderbufferStorageMultisample) {
              const Ys = Ps.createFramebuffer();
              if (!Ys) throw new Error("Unable to create multi sampled framebuffer");
              ss._MSAAFramebuffer = Ys, this._bindUnboundFramebuffer(Ys);
              const bs = [];
              for (let qs = 0; qs < as; qs++) {
                const as = ss.textures[qs],
                  Ys = as._hardwareTexture,
                  gs = Ps[this.tO > 1 ? "COLOR_ATTACHMENT" + qs : "COLOR_ATTACHMENT" + qs + "_WEBGL"],
                  vs = this._createRenderBuffer(as.width, as.height, Ms, -1, this._getRGBABufferInternalSizedFormat(as.type, as.format, as._useSRGBBuffer), gs);
                if (!vs) throw new Error("Unable to create multi sampled framebuffer");
                Ys.addMSAARenderBuffer(vs), as.samples = Ms, bs.push(gs)
              }
              qs && Ps.drawBuffers(bs)
            } else this._bindUnboundFramebuffer(ss._framebuffer);
            const Ys = ss._depthStencilTexture ? ss._depthStencilTexture.format : void 0;
            return ss._depthStencilBuffer = this._setupFramebufferDepthAttachments(ss._generateStencilBuffer, ss._generateDepthBuffer, ss.width, ss.height, Ms, Ys), this._bindUnboundFramebuffer(null), ss._samples = Ms, Ms
          }, HM.ThinEngine.prototype.generateMipMapsMultiFramebuffer = function(ss) {
            const Ms = ss,
              qs = this._gl;
            if (Ms.isMulti)
              for (let Ps = 0; Ps < Ms._attachments.length; Ps++) {
                const ss = Ms.textures[Ps];
                !ss?.generateMipMaps || ss?.isCube || ss?.is3D || (this._bindTextureDirectly(qs.TEXTURE_2D, ss, !0), qs.generateMipmap(qs.TEXTURE_2D), this._bindTextureDirectly(qs.TEXTURE_2D, null))
              }
          }, HM.ThinEngine.prototype.resolveMultiFramebuffer = function(ss) {
            const Ms = ss,
              qs = this._gl;
            if (!Ms._MSAAFramebuffer || !Ms.isMulti) return;
            let Ps = Ms.resolveMSAAColors ? qs.COLOR_BUFFER_BIT : 0;
            Ps |= Ms._generateDepthBuffer && Ms.resolveMSAADepth ? qs.DEPTH_BUFFER_BIT : 0, Ps |= Ms._generateStencilBuffer && Ms.resolveMSAAStencil ? qs.STENCIL_BUFFER_BIT : 0;
            const as = Ms._attachments,
              Ys = as.length;
            qs.bindFramebuffer(qs.READ_FRAMEBUFFER, Ms._MSAAFramebuffer), qs.bindFramebuffer(qs.DRAW_FRAMEBUFFER, Ms._framebuffer);
            for (let bs = 0; bs < Ys; bs++) {
              const ss = Ms.textures[bs];
              for (let Ms = 0; Ms < Ys; Ms++) as[Ms] = qs.NONE;
              as[bs] = qs[this.tO > 1 ? "COLOR_ATTACHMENT" + bs : "COLOR_ATTACHMENT" + bs + "_WEBGL"], qs.readBuffer(as[bs]), qs.drawBuffers(as), qs.blitFramebuffer(0, 0, ss.width, ss.height, 0, 0, ss.width, ss.height, Ps, qs.NEAREST)
            }
            for (let bs = 0; bs < Ys; bs++) as[bs] = qs[this.tO > 1 ? "COLOR_ATTACHMENT" + bs : "COLOR_ATTACHMENT" + bs + "_WEBGL"];
            qs.drawBuffers(as), qs.bindFramebuffer(this._gl.FRAMEBUFFER, Ms._MSAAFramebuffer)
          }), !this.isSupported) return void this.dispose();
        this._textureNames = Ys;
        const Xs = [],
          ds = [],
          os = [],
          Bs = [],
          Os = [],
          is = [],
          Ds = [],
          ts = [];
        this._initTypes(qs, Xs, ds, os, Bs, Os, is, Ds, ts, as);
        const Gs = !as || void 0 === as.generateDepthBuffer || as.generateDepthBuffer,
          Zs = !(!as || void 0 === as.generateStencilBuffer) && as.generateStencilBuffer,
          Us = as && as.samples ? as.samples : 1;
        this._multiRenderTargetOptions = {
          samplingModes: ds,
          generateMipMaps: bs,
          generateDepthBuffer: Gs,
          generateStencilBuffer: Zs,
          generateDepthTexture: gs,
          depthTextureFormat: vs,
          types: Xs,
          Kzs: qs,
          useSRGBBuffers: os,
          samples: Us,
          formats: Bs,
          targetTypes: Os,
          faceIndex: is,
          layerIndex: Ds,
          layerCounts: ts,
          labels: Ys,
          label: ss
        }, this._count = qs, this._drawOnlyOnFirstAttachmentByDefault = zs, qs > 0 && (this._createInternalTextures(), this._createTextures(Ys))
      }
      _initTypes(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs) {
        for (let zs = 0; zs < ss; zs++) Fs && Fs.types && void 0 !== Fs.types[zs] ? Ms.push(Fs.types[zs]) : Ms.push(Fs && Fs.defaultType ? Fs.defaultType : 0), Fs && Fs.samplingModes && void 0 !== Fs.samplingModes[zs] ? qs.push(Fs.samplingModes[zs]) : qs.push(Ks.e.BILINEAR_SAMPLINGMODE), Fs && Fs.useSRGBBuffers && void 0 !== Fs.useSRGBBuffers[zs] ? Ps.push(Fs.useSRGBBuffers[zs]) : Ps.push(!1), Fs && Fs.formats && void 0 !== Fs.formats[zs] ? as.push(Fs.formats[zs]) : as.push(5), Fs && Fs.targetTypes && void 0 !== Fs.targetTypes[zs] ? Ys.push(Fs.targetTypes[zs]) : Ys.push(3553), Fs && Fs.faceIndex && void 0 !== Fs.faceIndex[zs] ? bs.push(Fs.faceIndex[zs]) : bs.push(0), Fs && Fs.layerIndex && void 0 !== Fs.layerIndex[zs] ? gs.push(Fs.layerIndex[zs]) : gs.push(0), Fs && Fs.layerCounts && void 0 !== Fs.layerCounts[zs] ? vs.push(Fs.layerCounts[zs]) : vs.push(1)
      }
      _createInternaTextureIndexMapping() {
        const ss = {},
          Ms = [];
        if (!this._renderTarget) return Ms;
        const qs = this._renderTarget.textures;
        for (let Ps = 0; Ps < qs.length; Ps++) {
          const as = qs[Ps];
          if (!as) continue;
          const Ys = ss[as.uniqueId];
          void 0 !== Ys ? Ms[Ps] = Ys : ss[as.uniqueId] = Ps
        }
        return Ms
      }
      _rebuild() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          qs = arguments.length > 2 ? arguments[2] : void 0;
        if (this._count < 1 || ss) return;
        const Ps = this._createInternaTextureIndexMapping();
        this.releaseInternalTextures(), this._createInternalTextures(), Ms && (this._releaseTextures(), this._createTextures(qs));
        const as = this._renderTarget.textures;
        for (let Ys = 0; Ys < as.length; Ys++) {
          const ss = this._textures[Ys];
          void 0 !== Ps[Ys] && this._renderTarget.setTexture(as[Ps[Ys]], Ys), ss._texture = as[Ys], ss._texture && (ss._noMipmap = !ss._texture.useMipMaps, ss._useSRGBBuffer = ss._texture._useSRGBBuffer)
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
        const Ms = this._renderTarget.textures;
        this._textures = [];
        for (let qs = 0; qs < Ms.length; qs++) {
          const Ps = new Ks.e(null, this.kN());
          ss?.[qs] && (Ps.name = ss[qs]), Ps._texture = Ms[qs], Ps._texture && (Ps._noMipmap = !Ps._texture.useMipMaps, Ps._useSRGBBuffer = Ps._texture._useSRGBBuffer), this._textures.push(Ps)
        }
      }
      setInternalTexture(ss, Ms) {
        let qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this.renderTarget && (0 === Ms && (this._texture = ss), this.renderTarget.setTexture(ss, Ms, qs), this.textures[Ms] || (this.textures[Ms] = new Ks.e(null, this.kN()), this.textures[Ms].name = this._textureNames?.[Ms] ?? this.textures[Ms].name), this.textures[Ms]._texture = ss, this.textures[Ms]._noMipmap = !ss.useMipMaps, this.textures[Ms]._useSRGBBuffer = ss._useSRGBBuffer, this._count = this.renderTarget.textures ? this.renderTarget.textures.length : 0, this._multiRenderTargetOptions.types && (this._multiRenderTargetOptions.types[Ms] = ss.type), this._multiRenderTargetOptions.samplingModes && (this._multiRenderTargetOptions.samplingModes[Ms] = ss.samplingMode), this._multiRenderTargetOptions.useSRGBBuffers && (this._multiRenderTargetOptions.useSRGBBuffers[Ms] = ss._useSRGBBuffer), this._multiRenderTargetOptions.targetTypes && -1 !== this._multiRenderTargetOptions.targetTypes[Ms])) {
          let qs;
          qs = ss.is2DArray ? 35866 : ss.isCube ? 34067 : ss.is3D ? 32879 : 3553, this._multiRenderTargetOptions.targetTypes[Ms] = qs
        }
      }
      setLayerAndFaceIndex(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        this.textures[ss] && this.renderTarget && (this._multiRenderTargetOptions.layerIndex && (this._multiRenderTargetOptions.layerIndex[ss] = Ms), this._multiRenderTargetOptions.faceIndex && (this._multiRenderTargetOptions.faceIndex[ss] = qs), this.renderTarget.setLayerAndFaceIndex(ss, Ms, qs))
      }
      setLayerAndFaceIndices(ss, Ms) {
        this.renderTarget && (this._multiRenderTargetOptions.layerIndex = ss, this._multiRenderTargetOptions.faceIndex = Ms, this.renderTarget.setLayerAndFaceIndices(ss, Ms))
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
      updateCount(ss, Ms, qs) {
        this._multiRenderTargetOptions.Kzs = ss, this._count = ss;
        const Ps = [],
          as = [],
          Ys = [],
          bs = [],
          gs = [],
          vs = [],
          Fs = [],
          zs = [];
        this._textureNames = qs, this._initTypes(ss, Ps, as, Ys, bs, gs, vs, Fs, zs, Ms), this._multiRenderTargetOptions.types = Ps, this._multiRenderTargetOptions.samplingModes = as, this._multiRenderTargetOptions.useSRGBBuffers = Ys, this._multiRenderTargetOptions.formats = bs, this._multiRenderTargetOptions.targetTypes = gs, this._multiRenderTargetOptions.faceIndex = vs, this._multiRenderTargetOptions.layerIndex = Fs, this._multiRenderTargetOptions.layerCounts = zs, this._multiRenderTargetOptions.labels = qs, this._rebuild(!1, !0, qs)
      }
      _unbindFrameBuffer(ss, Ms) {
        this._renderTarget && ss.unBindMultiColorAttachmentFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(Ms)
        }))
      }
      dispose() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._releaseTextures(), ss ? this._texture = null : this.releaseInternalTextures(), super.dispose()
      }
      releaseInternalTextures() {
        const ss = this._renderTarget?.textures;
        if (ss) {
          for (let Ms = ss.length - 1; Ms >= 0; Ms--) this._textures[Ms]._texture = null;
          this._renderTarget?.dispose(), this._renderTarget = null
        }
      }
    }
    var LM = qs(43711);
    class TM {
      constructor(ss) {
        this.name = LM.d.NAME_GEOMETRYBUFFERRENDERER, this.mO = ss
      }
      register() {
        this.mO._gatherRenderTargetsStage.registerStep(LM.d.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER, this, this._gatherRenderTargets)
      }
      rebuild() {}
      dispose() {}
      _gatherRenderTargets(ss) {
        this.mO._geometryBufferRenderer && ss.push(this.mO._geometryBufferRenderer.getGBuffer())
      }
    }
    let lM = !1;
    var AM;
    ! function(ss) {
      ss[ss.Small = 0] = "Small", ss[ss.Medium = 1] = "Medium", ss[ss.Large = 2] = "Large", ss[ss.ExtraLarge = 3] = "ExtraLarge"
    }(AM || (AM = {}));
    const fM = ["diffuseSampler", "bumpSampler", "reflectivitySampler", "albedoSampler", "morphTargets", "boneSampler", "transmissionWeightSampler", "subsurfaceWeightSampler", "iblShadowSampler"],
      RM = ["world", "mBones", "viewProjection", "diffuseMatrix", "alphaCutOff", "view", "previousWorld", "previousViewProjection", "mPreviousBones", "bumpMatrix", "reflectivityMatrix", "albedoMatrix", "reflectivityColor", "albedoColor", "reflectionMatrix", "vTransmissionWeight", "vSubsurfaceWeight", "vEyePosition", "vTransmissionScatterAnisotropy", "vSubsurfaceScatterAnisotropy", "shadowTextureSize", "metallic", "glossiness", "vTangentSpaceParams", "vBumpInfos", "morphTargetInfluences", "morphTargetCount", "morphTargetTextureInfo", "morphTargetTextureIndices", "boneTextureInfo", "objectId", "meshBlendTag"];
    class yM {
      get renderTransparentMeshes() {
        return this._renderTransparentMeshes
      }
      set renderTransparentMeshes(ss) {
        if (ss && this._enableMeshBlendTag && !this._scene.hB().getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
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
      _forceTextureType(ss, Ms) {
        ss === yM.POSITION_TEXTURE_TYPE ? (this._positionIndex = Ms, this._enablePosition = !0) : ss === yM.VELOCITY_TEXTURE_TYPE ? (this._velocityIndex = Ms, this._enableVelocity = !0) : ss === yM.VELOCITY_LINEAR_TEXTURE_TYPE ? (this._velocityLinearIndex = Ms, this._enableVelocityLinear = !0) : ss === yM.REFLECTIVITY_TEXTURE_TYPE ? (this._reflectivityIndex = Ms, this._enableReflectivity = !0) : ss === yM.DEPTH_TEXTURE_TYPE ? (this._depthIndex = Ms, this._enableDepth = !0) : ss === yM.NORMAL_TEXTURE_TYPE ? (this._normalIndex = Ms, this._enableNormal = !0) : ss === yM.SCREENSPACE_DEPTH_TEXTURE_TYPE ? (this._screenspaceDepthIndex = Ms, this._enableScreenspaceDepth = !0) : ss === yM.IRRADIANCE_TEXTURE_TYPE ? (this._irradianceIndex = Ms, this._enableIrradiance = !0) : ss === yM.OBJECT_ID_TEXTURE_TYPE ? (this._objectIdIndex = Ms, this._enableObjectId = !0) : ss === yM.MESH_BLEND_TAG_TEXTURE_TYPE && (this._meshBlendTagIndex = Ms, this._enableMeshBlendTag = !0)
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
          case yM.POSITION_TEXTURE_TYPE:
            return this._positionIndex;
          case yM.VELOCITY_TEXTURE_TYPE:
            return this._velocityIndex;
          case yM.VELOCITY_LINEAR_TEXTURE_TYPE:
            return this._velocityLinearIndex;
          case yM.REFLECTIVITY_TEXTURE_TYPE:
            return this._reflectivityIndex;
          case yM.DEPTH_TEXTURE_TYPE:
            return this._depthIndex;
          case yM.NORMAL_TEXTURE_TYPE:
            return this._normalIndex;
          case yM.SCREENSPACE_DEPTH_TEXTURE_TYPE:
            return this._screenspaceDepthIndex;
          case yM.IRRADIANCE_TEXTURE_TYPE:
            return this._irradianceIndex;
          case yM.OBJECT_ID_TEXTURE_TYPE:
            return this._objectIdIndex;
          case yM.MESH_BLEND_TAG_TEXTURE_TYPE:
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
          const ss = this._scene.hB(),
            Ms = Math.min(ss.getCaps().maxDrawBuffers ?? 1, 8),
            qs = this._assignRenderTargetIndices()[0] + 1;
          if (ss.getCaps().drawBuffersExtension && qs > Ms) throw new Error(`GeometryBufferRenderer: ${qs} color attachments were requested, but this engine supports at most ${Ms}`)
        }
        this._enableObjectId = ss, ss || (this._objectIdIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableMeshBlendingTag() {
        return this._enableMeshBlendTag
      }
      set enableMeshBlendingTag(ss) {
        if (this._enableMeshBlendTag !== ss) {
          if (ss) {
            const ss = this._scene.hB();
            if (! function(ss) {
                return "NATIVE" !== ss.shaderPlatformName && (ss.isWebGPU || 2 === ss.tO)
              }(ss)) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require WebGL2 or WebGPU");
            if (this.renderTransparentMeshes && !ss.isWebGPU && !ss.getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
            if (this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: mesh-blending tag textures are not supported when linked to the PrePassRenderer");
            if (1 !== this.samples) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
            if (!this._enableMeshBlendTag) {
              const Ms = Math.min(ss.getCaps().maxDrawBuffers ?? 1, 8),
                qs = this._assignRenderTargetIndices()[0] + 1;
              if (ss.getCaps().drawBuffersExtension && qs > Ms) throw new Error(`GeometryBufferRenderer: ${qs} color attachments were requested, but this engine supports at most ${Ms}`)
            }
          }
          this._enableMeshBlendTag = ss, ss || (this._meshBlendTagIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
        }
      }
      get mO() {
        return this._scene
      }
      get ratio() {
        return "object" === typeof this._ratioOrDimensions ? 1 : this._ratioOrDimensions
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 15,
          Ps = arguments.length > 3 ? arguments[3] : void 0;
        var as;
        this._previousTransformationMatrices = {}, this._previousBonesTransformationMatrices = {}, this.excludedSkinnedMeshesFromVelocity = [], this._renderTransparentMeshes = !0, this.generateNormalsInWorldSpace = !1, this._normalsAreUnsigned = !1, this._resizeObserver = null, this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableReflectivity = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._clearColor = new Ns.f(0, 0, 0, 0), this._clearDepthColor = new Ns.f(0, 0, 0, 1), this._positionIndex = -1, this._velocityIndex = -1, this._velocityLinearIndex = -1, this._reflectivityIndex = -1, this._depthIndex = -1, this._normalIndex = -1, this._screenspaceDepthIndex = -1, this._irradianceIndex = -1, this._objectIdIndex = -1, this._meshBlendTagIndex = -1, this._linkedWithPrePass = !1, this.generateIrradianceWithScatterMask = !1, this.useSpecificClearForDepthTexture = !1, this._shaderLanguage = 0, this._shadersLoaded = !1, this._scene = ss, this._ratioOrDimensions = Ms, this._useUbo = ss.hB().supportsUniformBuffers, this._depthFormat = qs, this._textureTypesAndFormats = Ps || {}, this._initShaderSourceAsync(), as = yM, lM || (lM = !0, Object.defineProperty(ls.g.prototype, "geometryBufferRenderer", {
          get: function() {
            return this._geometryBufferRenderer
          },
          set: function(ss) {
            ss && ss.isSupported && (this._geometryBufferRenderer = ss)
          },
          enumerable: !0,
          configurable: !0
        }), ls.g.prototype.enableGeometryBufferRenderer = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 15,
            qs = arguments.length > 2 ? arguments[2] : void 0;
          return this._geometryBufferRenderer || (this._geometryBufferRenderer = new as(this, ss, Ms, qs), this._geometryBufferRenderer.isSupported || (this._geometryBufferRenderer = null)), this._geometryBufferRenderer
        }, ls.g.prototype.disableGeometryBufferRenderer = function() {
          this._geometryBufferRenderer && (this._geometryBufferRenderer.dispose(), this._geometryBufferRenderer = null)
        }, as._SceneComponentInitialization = ss => {
          let Ms = ss._getComponent(LM.d.NAME_GEOMETRYBUFFERRENDERER);
          Ms || (Ms = new TM(ss), ss.Ebs(Ms))
        }), yM._SceneComponentInitialization(this._scene), this._createRenderTargets()
      }
      async _initShaderSourceAsync() {
        this._scene.hB().isWebGPU && !yM.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([qs.e(689).then((() => qs(67839))), Promise.all([qs.e(688), qs.e(700)]).then((() => qs(67844)))])) : await Promise.all([qs.e(672).then((() => qs(67852))), qs.e(671).then((() => qs(67858)))]), this._shadersLoaded = !0
      }
      isReady(ss, Ms) {
        if (!this._shadersLoaded) return !1;
        const qs = ss.rB();
        if (qs && qs.disableDepthWrite) return !1;
        if (function(ss) {
            return ss._isGaussianSplatting || "GaussianSplattingMesh" === (Ms = ss.getClassName()) || "GaussianSplattingStream" === Ms;
            var Ms
          }(ss.getMesh())) return !1;
        const Ps = [],
          as = [fs.g.PositionKind],
          Ys = ss.getMesh();
        Ys.isVerticesDataPresent(fs.g.NormalKind) && (Ps.push("#define HAS_NORMAL_ATTRIBUTE"), as.push(fs.g.NormalKind));
        let bs = !1,
          gs = !1;
        if (qs) {
          let ss = !1;
          if (qs.needAlphaTestingForMesh(Ys) && qs.getAlphaTestTexture() && (Ps.push("#define ALPHATEST"), Ps.push(`#define ALPHATEST_UV${qs.getAlphaTestTexture().coordinatesIndex+1}`), ss = !0), (qs.bumpTexture || qs.normalTexture || qs.geometryNormalTexture) && rs.e.BumpTextureEnabled) {
            const Ms = qs.bumpTexture || qs.normalTexture || qs.geometryNormalTexture;
            Ps.push("#define BUMP"), Ps.push(`#define BUMP_UV${Ms.coordinatesIndex+1}`), ss = !0
          }
          if (this._enableReflectivity) {
            let Ms = !1;
            if ("PBRMetallicRoughnessMaterial" === qs.getClassName()) qs.metallicRoughnessTexture && (Ps.push("#define ORMTEXTURE"), Ps.push(`#define REFLECTIVITY_UV${qs.metallicRoughnessTexture.coordinatesIndex+1}`), Ps.push("#define METALLICWORKFLOW"), ss = !0, Ms = !0), null != qs.metallic && (Ps.push("#define METALLIC"), Ps.push("#define METALLICWORKFLOW"), Ms = !0), null != qs.roughness && (Ps.push("#define ROUGHNESS"), Ps.push("#define METALLICWORKFLOW"), Ms = !0), Ms && (qs.baseTexture && (Ps.push("#define ALBEDOTEXTURE"), Ps.push(`#define ALBEDO_UV${qs.baseTexture.coordinatesIndex+1}`), qs.baseTexture.gammaSpace && Ps.push("#define GAMMAALBEDO"), ss = !0), qs.baseColor && Ps.push("#define ALBEDOCOLOR"));
            else if ("PBRSpecularGlossinessMaterial" === qs.getClassName()) qs.specularGlossinessTexture ? (Ps.push("#define SPECULARGLOSSINESSTEXTURE"), Ps.push(`#define REFLECTIVITY_UV${qs.specularGlossinessTexture.coordinatesIndex+1}`), ss = !0, qs.specularGlossinessTexture.gammaSpace && Ps.push("#define GAMMAREFLECTIVITYTEXTURE")) : qs.specularColor && Ps.push("#define REFLECTIVITYCOLOR"), null != qs.glossiness && Ps.push("#define GLOSSINESS");
            else if ("PBRMaterial" === qs.getClassName()) qs.metallicTexture && (Ps.push("#define ORMTEXTURE"), Ps.push(`#define REFLECTIVITY_UV${qs.metallicTexture.coordinatesIndex+1}`), Ps.push("#define METALLICWORKFLOW"), ss = !0, Ms = !0), null != qs.metallic && (Ps.push("#define METALLIC"), Ps.push("#define METALLICWORKFLOW"), Ms = !0), null != qs.roughness && (Ps.push("#define ROUGHNESS"), Ps.push("#define METALLICWORKFLOW"), Ms = !0), Ms ? (qs.albedoTexture && (Ps.push("#define ALBEDOTEXTURE"), Ps.push(`#define ALBEDO_UV${qs.albedoTexture.coordinatesIndex+1}`), qs.albedoTexture.gammaSpace && Ps.push("#define GAMMAALBEDO"), ss = !0), qs.albedoColor && Ps.push("#define ALBEDOCOLOR")) : (qs.reflectivityTexture ? (Ps.push("#define SPECULARGLOSSINESSTEXTURE"), Ps.push(`#define REFLECTIVITY_UV${qs.reflectivityTexture.coordinatesIndex+1}`), qs.reflectivityTexture.gammaSpace && Ps.push("#define GAMMAREFLECTIVITYTEXTURE"), ss = !0) : qs.reflectivityColor && Ps.push("#define REFLECTIVITYCOLOR"), null != qs.microSurface && Ps.push("#define GLOSSINESS"));
            else if ("StandardMaterial" === qs.getClassName()) qs.specularTexture && (Ps.push("#define REFLECTIVITYTEXTURE"), Ps.push(`#define REFLECTIVITY_UV${qs.specularTexture.coordinatesIndex+1}`), qs.specularTexture.gammaSpace && Ps.push("#define GAMMAREFLECTIVITYTEXTURE"), ss = !0), qs.specularColor && Ps.push("#define REFLECTIVITYCOLOR");
            else if ("OpenPBRMaterial" === qs.getClassName()) {
              const Ms = qs;
              Ps.push("#define METALLIC"), Ps.push("#define ROUGHNESS"), Ms._useRoughnessFromMetallicTextureGreen && Ms.baseMetalnessTexture ? (Ps.push("#define ORMTEXTURE"), Ps.push(`#define REFLECTIVITY_UV${Ms.baseMetalnessTexture.coordinatesIndex+1}`), ss = !0) : Ms.baseMetalnessTexture ? (Ps.push("#define METALLIC_TEXTURE"), Ps.push(`#define METALLIC_UV${Ms.baseMetalnessTexture.coordinatesIndex+1}`), ss = !0) : Ms.specularRoughnessTexture && (Ps.push("#define ROUGHNESS_TEXTURE"), Ps.push(`#define ROUGHNESS_UV${Ms.specularRoughnessTexture.coordinatesIndex+1}`), ss = !0), Ms.baseColorTexture && (Ps.push("#define ALBEDOTEXTURE"), Ps.push(`#define ALBEDO_UV${Ms.baseColorTexture.coordinatesIndex+1}`), Ms.baseColorTexture.gammaSpace && Ps.push("#define GAMMAALBEDO"), ss = !0), Ms.baseColor && Ps.push("#define ALBEDOCOLOR")
            }
          }
          if (this._enableIrradiance && this.generateIrradianceWithScatterMask && (Ps.push("#define IRRADIANCE_SCATTER_MASK"), "OpenPBRMaterial" === qs.getClassName())) {
            const Ms = qs;
            Ms.subsurfaceWeight > 0 && Ms.subsurfaceWeightTexture && (Ps.push("#define SUBSURFACE_WEIGHT"), Ps.push(`#define SUBSURFACEWEIGHT_UV${Ms.subsurfaceWeightTexture.coordinatesIndex+1}`), ss = !0), Ms.transmissionWeight > 0 && Ms.transmissionWeightTexture && (Ps.push("#define TRANSMISSION_WEIGHT"), Ps.push(`#define TRANSMISSIONWEIGHT_UV${Ms.transmissionWeightTexture.coordinatesIndex+1}`), ss = !0)
          }
          ss && (Ps.push("#define NEED_UV"), Ys.isVerticesDataPresent(fs.g.UVKind) && (as.push(fs.g.UVKind), Ps.push("#define UV1"), bs = !0), Ys.isVerticesDataPresent(fs.g.UV2Kind) && (as.push(fs.g.UV2Kind), Ps.push("#define UV2"), gs = !0))
        }
        if (this._enableDepth && (Ps.push("#define DEPTH"), Ps.push("#define DEPTH_INDEX " + this._depthIndex)), this._enableNormal && (Ps.push("#define NORMAL"), Ps.push("#define NORMAL_INDEX " + this._normalIndex)), this._enablePosition && (Ps.push("#define POSITION"), Ps.push("#define POSITION_INDEX " + this._positionIndex)), this._enableVelocity && (Ps.push("#define VELOCITY"), Ps.push("#define VELOCITY_INDEX " + this._velocityIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(Ys) && Ps.push("#define BONES_VELOCITY_ENABLED")), this._enableVelocityLinear && (Ps.push("#define VELOCITY_LINEAR"), Ps.push("#define VELOCITY_LINEAR_INDEX " + this._velocityLinearIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(Ys) && Ps.push("#define BONES_VELOCITY_ENABLED")), this._enableReflectivity && (Ps.push("#define REFLECTIVITY"), Ps.push("#define REFLECTIVITY_INDEX " + this._reflectivityIndex)), this._enableScreenspaceDepth && -1 !== this._screenspaceDepthIndex && (Ps.push("#define SCREENSPACE_DEPTH_INDEX " + this._screenspaceDepthIndex), Ps.push("#define SCREENSPACE_DEPTH")), this._enableIrradiance && -1 !== this._irradianceIndex) {
          Ps.push("#define IRRADIANCE_INDEX " + this._irradianceIndex), Ps.push("#define IRRADIANCE");
          const ss = this._scene;
          if (ss.environmentTexture) {
            const Ms = {};
            let as = !1,
              Ys = 0;
            "OpenPBRMaterial" !== qs.getClassName() && "StandardMaterial" !== qs.getClassName() && "PBRMetallicRoughnessMaterial" !== qs.getClassName() && "PBRSpecularGlossinessMaterial" !== qs.getClassName() && "PBRMaterial" !== qs.getClassName() || (as = !!qs.realtimeFiltering, Ys = qs.realtimeFilteringQuality || 0), (0, sM.U)(ss, ss.environmentTexture, Ms, as, Ys, !0);
            for (const ss in Ms) Ms[ss] && Ps.push("#define " + ss);
            Ms.USEIRRADIANCEMAP || Ps.push("#define SPHERICAL_HARMONICS");
            const bs = ss.postProcessRenderPipelineManager.supportedPipelines.find((ss => "IBLShadowsRenderPipeline" === ss.getClassName()));
            if (bs) {
              const ss = bs;
              ss._getAccumulatedTexture() && (Ps.push("#define IBL_SHADOW_TEXTURE"), ss.coloredShadows && Ps.push("#define COLORED_IBL_SHADOWS"))
            }
          }
        }
        this._enableObjectId && (Ps.push("#define OBJECT_ID"), Ps.push("#define OBJECT_ID_INDEX " + this._objectIdIndex)), this._enableMeshBlendTag && (Ps.push("#define MESH_BLEND_TAG"), Ps.push("#define MESH_BLEND_TAG_INDEX " + this._meshBlendTagIndex)), this.generateNormalsInWorldSpace && Ps.push("#define NORMAL_WORLDSPACE"), this._normalsAreUnsigned && Ps.push("#define ENCODE_NORMAL"), Ys.useBones && Ys.computeBonesUsingShaders && Ys.skeleton ? (as.push(fs.g.MatricesIndicesKind), as.push(fs.g.MatricesWeightsKind), Ys.numBoneInfluencers > 4 && (as.push(fs.g.MatricesIndicesExtraKind), as.push(fs.g.MatricesWeightsExtraKind)), Ps.push("#define NUM_BONE_INFLUENCERS " + Ys.numBoneInfluencers), Ps.push("#define BONETEXTURE " + Ys.skeleton.isUsingTextureForMatrices), Ps.push("#define BonesPerMesh " + (Ys.skeleton.bones.length + 1))) : (Ps.push("#define NUM_BONE_INFLUENCERS 0"), Ps.push("#define BONETEXTURE false"), Ps.push("#define BonesPerMesh 0"));
        const vs = Ys.morphTargetManager ? (0, sM.O)(Ys.morphTargetManager, Ps, as, Ys, !0, !0, !1, bs, gs, !1) : 0;
        Ms && (Ps.push("#define INSTANCES"), (0, sM.wb)(as, this._enableVelocity || this._enableVelocityLinear), ss.getRenderingMesh().hasThinInstances && Ps.push("#define THIN_INSTANCES")), this._linkedWithPrePass ? Ps.push("#define SCENE_MRT_COUNT " + this._attachmentsFromPrePass.length) : Ps.push("#define SCENE_MRT_COUNT " + this._multiRenderTarget.textures.length), (0, dM.i)(qs, this._scene, Ps);
        const Fs = this._scene.hB(),
          zs = ss._getDrawWrapper(void 0, !0),
          Xs = zs.defines,
          ds = Ps.join("\n");
        return Xs !== ds && zs.setEffect(Fs.createEffect("geometry", {
          attributes: as,
          uniformsNames: RM,
          samplers: fM,
          defines: ds,
          onCompiled: null,
          fallbacks: null,
          onError: null,
          uniformBuffersNames: ["Scene"],
          indexParameters: {
            buffersCount: this._multiRenderTarget.textures.length - 1,
            maxSimultaneousMorphTargets: vs
          },
          shaderLanguage: this.shaderLanguage
        }, Fs), ds), zs.effect.isReady()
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
          this._scene.hB().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null
        }
        this._multiRenderTarget?.renderTarget && this.mO.hB()._currentRenderTarget === this._multiRenderTarget.renderTarget && this.mO.hB().unBindFramebuffer(this._multiRenderTarget?.renderTarget), this.getGBuffer().dispose()
      }
      _assignRenderTargetIndices() {
        const ss = [],
          Ms = [];
        let qs = 0;
        return this._enableDepth && (this._depthIndex = qs, qs++, ss.push("gBuffer_Depth"), Ms.push(this._textureTypesAndFormats[yM.DEPTH_TEXTURE_TYPE])), this._enableNormal && (this._normalIndex = qs, qs++, ss.push("gBuffer_Normal"), Ms.push(this._textureTypesAndFormats[yM.NORMAL_TEXTURE_TYPE])), this._enablePosition && (this._positionIndex = qs, qs++, ss.push("gBuffer_Position"), Ms.push(this._textureTypesAndFormats[yM.POSITION_TEXTURE_TYPE])), this._enableVelocity && (this._velocityIndex = qs, qs++, ss.push("gBuffer_Velocity"), Ms.push(this._textureTypesAndFormats[yM.VELOCITY_TEXTURE_TYPE])), this._enableVelocityLinear && (this._velocityLinearIndex = qs, qs++, ss.push("gBuffer_VelocityLinear"), Ms.push(this._textureTypesAndFormats[yM.VELOCITY_LINEAR_TEXTURE_TYPE])), this._enableReflectivity && (this._reflectivityIndex = qs, qs++, ss.push("gBuffer_Reflectivity"), Ms.push(this._textureTypesAndFormats[yM.REFLECTIVITY_TEXTURE_TYPE])), this._enableScreenspaceDepth && (this._screenspaceDepthIndex = qs, qs++, ss.push("gBuffer_ScreenspaceDepth"), Ms.push(this._textureTypesAndFormats[yM.SCREENSPACE_DEPTH_TEXTURE_TYPE])), this._enableIrradiance && (this._irradianceIndex = qs, qs++, ss.push("gBuffer_Irradiance"), Ms.push(this._textureTypesAndFormats[yM.IRRADIANCE_TEXTURE_TYPE])), this._enableObjectId && (this._objectIdIndex = qs, qs++, ss.push("gBuffer_ObjectId"), Ms.push({
          textureType: 0,
          textureFormat: 5,
          samplingMode: 1
        })), this._enableMeshBlendTag && (this._meshBlendTagIndex = qs, qs++, ss.push("gBuffer_MeshBlendTag"), Ms.push({
          textureType: 0,
          textureFormat: 8,
          samplingMode: 1
        })), [qs, ss, Ms]
      }
      _createRenderTargets() {
        const ss = this._scene.hB(),
          [Ms, qs, Ps] = this._assignRenderTargetIndices(),
          as = Math.min(ss.getCaps().maxDrawBuffers ?? 1, 8);
        if (ss.getCaps().drawBuffersExtension && Ms > as) throw new Error(`GeometryBufferRenderer: ${Ms} color attachments were requested, but this engine supports at most ${as}`);
        let bs = 0;
        ss._caps.textureFloat && ss._caps.textureFloatLinearFiltering ? bs = 1 : ss._caps.textureHalfFloat && ss._caps.textureHalfFloatLinearFiltering && (bs = 2);
        const gs = this._getRenderTargetDimensions(),
          vs = [],
          Fs = [],
          zs = [];
        for (const Ys of Ps) Ys ? (vs.push(Ys.textureType), Fs.push(Ys.textureFormat), zs.push(Ys.samplingMode ?? 2)) : (vs.push(bs), Fs.push(5), zs.push(2));
        if (this._normalsAreUnsigned = 11 === vs[yM.NORMAL_TEXTURE_TYPE] || 13 === vs[yM.NORMAL_TEXTURE_TYPE], this._multiRenderTarget = new xM("gBuffer", gs, Ms, this._scene, {
            generateMipMaps: !1,
            generateDepthTexture: !0,
            types: vs,
            formats: Fs,
            samplingModes: zs,
            depthTextureFormat: this._depthFormat
          }, qs.concat("gBuffer_DepthBuffer")), !this.isSupported) return;
        this._multiRenderTarget.wrapU = Ks.e.CLAMP_ADDRESSMODE, this._multiRenderTarget.wrapV = Ks.e.CLAMP_ADDRESSMODE, this._multiRenderTarget.refreshRate = 1, this._multiRenderTarget.renderParticles = !1, this._multiRenderTarget.renderList = null;
        const Xs = [!0],
          ds = [!1],
          os = [!0];
        for (let Ys = 1; Ys < Ms; ++Ys) Xs.push(!0), os.push(!1), ds.push(!0);
        const Bs = ss.buildTextureLayout(Xs),
          Os = ss.buildTextureLayout(ds),
          is = ss.buildTextureLayout(os);
        this._multiRenderTarget.onClearObservable.add((ss => {
          const Ms = this.useSpecificClearForDepthTexture ? Os : Bs;
          ss.clearAttachments(this._clearColor, Ms, !0, !0, !0), this.useSpecificClearForDepthTexture && ss.clearAttachments(this._clearDepthColor, is, !0, !1, !1), ss.bindAttachments(Bs)
        })), this._resizeObserver = ss.onResizeObservable.add((() => {
          this._multiRenderTarget && this._multiRenderTarget.resize(this._getRenderTargetDimensions())
        }));
        const Ds = ss => {
          const Ms = ss.getRenderingMesh(),
            qs = ss.getEffectiveMesh(),
            Ps = this._scene,
            as = Ps.hB(),
            bs = ss.rB();
          if (!bs) return;
          if (qs._internalAbstractMeshDataInfo._isActiveIntermediate = !1, (this._enableVelocity || this._enableVelocityLinear) && !this._previousTransformationMatrices[qs.uniqueId] && (this._previousTransformationMatrices[qs.uniqueId] = {
              ZX: As.c.Identity(),
              viewProjection: Ps.getTransformMatrix()
            }, Ms.skeleton)) {
            const ss = Ms.skeleton.getTransformMatrices(Ms);
            this._previousBonesTransformationMatrices[Ms.uniqueId] = this._copyBonesTransformationMatrices(ss, new Float32Array(ss.length))
          }
          const gs = Ms._getInstancesRenderList(ss._id, !!ss.getReplacementMesh());
          if (gs.mustReturn) return;
          const vs = as.getCaps().instancedArrays && (null !== gs.visibleInstances[ss._id] || Ms.hasThinInstances),
            Fs = qs.getWorldMatrix();
          if (this.isReady(ss, vs)) {
            const zs = ss._getDrawWrapper();
            if (!zs) return;
            const Xs = zs.effect;
            let ds;
            as.enableEffect(zs), vs || Ms._bind(ss, Xs, bs.fillMode), this._useUbo ? ((0, sM.u)(Xs, this._scene.getSceneUniformBuffer()), this._scene.finalizeSceneUbo()) : (Xs.setMatrix("viewProjection", Ps.getTransformMatrix()), Xs.setMatrix("view", Ps.getViewMatrix()), this._scene.bindEyePosition(Xs, "vEyePosition"));
            if (Ms._instanceDataStorage.isFrozen || !bs.backFaceCulling && null === bs.sideOrientation) ds = Ms._effectiveSideOrientation;
            else {
              const ss = qs._getWorldMatrixDeterminant();
              ds = bs._getEffectiveOrientation(Ms), ss < 0 && (ds = ds === Ys.b.ClockWiseSideOrientation ? Ys.b.CounterClockWiseSideOrientation : Ys.b.ClockWiseSideOrientation)
            }
            if (bs._preBind(zs, ds), bs.needAlphaTestingForMesh(qs)) {
              const ss = bs.getAlphaTestTexture();
              ss && (Xs.setTexture("diffuseSampler", ss), Xs.setMatrix("diffuseMatrix", ss.getTextureMatrix()), Xs.setFloat("alphaCutOff", bs.alphaCutOff ?? .4))
            }
            if ((bs.bumpTexture || bs.normalTexture || bs.geometryNormalTexture) && Ps.hB().getCaps().standardDerivatives && rs.e.BumpTextureEnabled) {
              const ss = bs.bumpTexture || bs.normalTexture || bs.geometryNormalTexture;
              Xs.setFloat3("vBumpInfos", ss.coordinatesIndex, 1 / ss.level, bs.parallaxScaleBias), Xs.setMatrix("bumpMatrix", ss.getTextureMatrix()), Xs.setTexture("bumpSampler", ss), Xs.setFloat2("vTangentSpaceParams", bs.invertNormalMapX ? -1 : 1, bs.invertNormalMapY ? -1 : 1)
            }
            if (this._enableReflectivity)
              if ("PBRMetallicRoughnessMaterial" === bs.getClassName()) null !== bs.metallicRoughnessTexture && (Xs.setTexture("reflectivitySampler", bs.metallicRoughnessTexture), Xs.setMatrix("reflectivityMatrix", bs.metallicRoughnessTexture.getTextureMatrix())), null !== bs.metallic && Xs.setFloat("metallic", bs.metallic), null !== bs.roughness && Xs.setFloat("glossiness", 1 - bs.roughness), null !== bs.baseTexture && (Xs.setTexture("albedoSampler", bs.baseTexture), Xs.setMatrix("albedoMatrix", bs.baseTexture.getTextureMatrix())), null !== bs.baseColor && Xs.setColor3("albedoColor", bs.baseColor);
              else if ("PBRSpecularGlossinessMaterial" === bs.getClassName()) null !== bs.specularGlossinessTexture ? (Xs.setTexture("reflectivitySampler", bs.specularGlossinessTexture), Xs.setMatrix("reflectivityMatrix", bs.specularGlossinessTexture.getTextureMatrix())) : null !== bs.specularColor && Xs.setColor3("reflectivityColor", bs.specularColor), null !== bs.glossiness && Xs.setFloat("glossiness", bs.glossiness);
            else if ("PBRMaterial" === bs.getClassName()) null !== bs.metallicTexture && (Xs.setTexture("reflectivitySampler", bs.metallicTexture), Xs.setMatrix("reflectivityMatrix", bs.metallicTexture.getTextureMatrix())), null !== bs.metallic && Xs.setFloat("metallic", bs.metallic), null !== bs.roughness && Xs.setFloat("glossiness", 1 - bs.roughness), null !== bs.roughness || null !== bs.metallic || null !== bs.metallicTexture ? (null !== bs.albedoTexture && (Xs.setTexture("albedoSampler", bs.albedoTexture), Xs.setMatrix("albedoMatrix", bs.albedoTexture.getTextureMatrix())), null !== bs.albedoColor && Xs.setColor3("albedoColor", bs.albedoColor)) : (null !== bs.reflectivityTexture ? (Xs.setTexture("reflectivitySampler", bs.reflectivityTexture), Xs.setMatrix("reflectivityMatrix", bs.reflectivityTexture.getTextureMatrix())) : null !== bs.reflectivityColor && Xs.setColor3("reflectivityColor", bs.reflectivityColor), null !== bs.microSurface && Xs.setFloat("glossiness", bs.microSurface));
            else if ("StandardMaterial" === bs.getClassName()) null !== bs.specularTexture && (Xs.setTexture("reflectivitySampler", bs.specularTexture), Xs.setMatrix("reflectivityMatrix", bs.specularTexture.getTextureMatrix())), null !== bs.specularColor && Xs.setColor3("reflectivityColor", bs.specularColor);
            else if ("OpenPBRMaterial" === bs.getClassName()) {
              const ss = bs;
              ss._useRoughnessFromMetallicTextureGreen && ss.baseMetalnessTexture ? (Xs.setTexture("reflectivitySampler", ss.baseMetalnessTexture), Xs.setMatrix("reflectivityMatrix", ss.baseMetalnessTexture.getTextureMatrix())) : ss.baseMetalnessTexture ? (Xs.setTexture("metallicSampler", ss.baseMetalnessTexture), Xs.setMatrix("metallicMatrix", ss.baseMetalnessTexture.getTextureMatrix())) : ss.specularRoughnessTexture && (Xs.setTexture("roughnessSampler", ss.specularRoughnessTexture), Xs.setMatrix("roughnessMatrix", ss.specularRoughnessTexture.getTextureMatrix())), Xs.setFloat("metallic", ss.baseMetalness), Xs.setFloat("glossiness", 1 - ss.specularRoughness), null !== ss.baseColorTexture && (Xs.setTexture("albedoSampler", ss.baseColorTexture), Xs.setMatrix("albedoMatrix", ss.baseColorTexture.getTextureMatrix())), null !== ss.baseColor && Xs.setColor3("albedoColor", ss.baseColor)
            }
            if (this._enableIrradiance && Ps.environmentTexture) {
              const ss = Ps.environmentTexture,
                Ms = Ps.postProcessRenderPipelineManager.supportedPipelines.find((ss => "IBLShadowsRenderPipeline" === ss.getClassName()));
              if (Ms) {
                const ss = Ms._getAccumulatedTexture();
                ss && (Xs.setTexture("iblShadowSampler", ss), Xs.setFloat2("shadowTextureSize", ss.getSize().width, ss.getSize().height))
              }
              if (Xs.setMatrix("reflectionMatrix", ss.getReflectionTextureMatrix()), Xs.setFloat2("vReflectionInfos", ss.level * Ps.iblIntensity, 0), Xs.setTexture("reflectionSampler", ss), ss.irradianceTexture && (Xs.setTexture("irradianceSampler", ss.irradianceTexture), ss.irradianceTexture._dominantDirection && Xs.setVector3("vReflectionDominantDirection", ss.irradianceTexture._dominantDirection)), ss.sphericalPolynomial) {
                const Ms = ss.sphericalPolynomial;
                if (Ms.preScaledHarmonics) {
                  const ss = Ms.preScaledHarmonics;
                  Xs.setVector3("vSphericalL00", ss.l00), Xs.setVector3("vSphericalL1_1", ss.l1_1), Xs.setVector3("vSphericalL10", ss.l10), Xs.setVector3("vSphericalL11", ss.l11), Xs.setVector3("vSphericalL2_2", ss.l2_2), Xs.setVector3("vSphericalL2_1", ss.l2_1), Xs.setVector3("vSphericalL20", ss.l20), Xs.setVector3("vSphericalL21", ss.l21), Xs.setVector3("vSphericalL22", ss.l22)
                } else Xs.setFloat3("vSphericalX", Ms.x.x, Ms.x.y, Ms.x.z), Xs.setFloat3("vSphericalY", Ms.y.x, Ms.y.y, Ms.y.z), Xs.setFloat3("vSphericalZ", Ms.z.x, Ms.z.y, Ms.z.z), Xs.setFloat3("vSphericalXX_ZZ", Ms.xx.x - Ms.zz.x, Ms.xx.y - Ms.zz.y, Ms.xx.z - Ms.zz.z), Xs.setFloat3("vSphericalYY_ZZ", Ms.yy.x - Ms.zz.x, Ms.yy.y - Ms.zz.y, Ms.yy.z - Ms.zz.z), Xs.setFloat3("vSphericalZZ", Ms.zz.x, Ms.zz.y, Ms.zz.z), Xs.setFloat3("vSphericalXY", Ms.xy.x, Ms.xy.y, Ms.xy.z), Xs.setFloat3("vSphericalYZ", Ms.yz.x, Ms.yz.y, Ms.yz.z), Xs.setFloat3("vSphericalZX", Ms.zx.x, Ms.zx.y, Ms.zx.z)
              }
              if (this.generateIrradianceWithScatterMask && "OpenPBRMaterial" === bs.getClassName()) {
                const ss = bs;
                Xs.setFloat("vSubsurfaceWeight", ss.subsurfaceWeight), ss.subsurfaceWeightTexture && (Xs.setTexture("subsurfaceWeightSampler", ss.subsurfaceWeightTexture), Xs.setMatrix("subsurfaceWeightMatrix", ss.subsurfaceWeightTexture.getTextureMatrix())), Xs.setFloat("vTransmissionWeight", ss.transmissionWeight), ss.transmissionWeightTexture && (Xs.setTexture("transmissionWeightSampler", ss.transmissionWeightTexture), Xs.setMatrix("transmissionWeightMatrix", ss.transmissionWeightTexture.getTextureMatrix())), Xs.setFloat("vTransmissionScatterAnisotropy", ss.transmissionScatterAnisotropy), Xs.setFloat("vSubsurfaceScatterAnisotropy", ss.subsurfaceScatterAnisotropy)
              }
            }
            if ((0, dM.f)(Xs, bs, this._scene), Ms.useBones && Ms.computeBonesUsingShaders && Ms.skeleton) {
              const ss = Ms.skeleton;
              if (ss.isUsingTextureForMatrices && Xs.getUniformIndex("boneTextureInfo") > -1) {
                const qs = ss.getTransformMatrixTexture(Ms);
                Xs.setTexture("boneSampler", qs), Xs.setFloat2("boneTextureInfo", ss._textureWidth, ss._textureHeight)
              } else Xs.setMatrices("mBones", Ms.skeleton.getTransformMatrices(Ms));
              (this._enableVelocity || this._enableVelocityLinear) && Xs.setMatrices("mPreviousBones", this._previousBonesTransformationMatrices[Ms.uniqueId])
            }
            if ((0, sM.r)(Ms, Xs), Ms.morphTargetManager && Ms.morphTargetManager.isUsingTextureForTargets && Ms.morphTargetManager._bind(Xs), (this._enableVelocity || this._enableVelocityLinear) && (Xs.setMatrix("previousWorld", this._previousTransformationMatrices[qs.uniqueId].ZX), Xs.setMatrix("previousViewProjection", this._previousTransformationMatrices[qs.uniqueId].viewProjection)), this._enableObjectId) {
              let ss = Ms.uniqueId;
              if (this.objectIdProvider) ss = (0, OM.h)(Ms, this.objectIdProvider);
              else if (ss > 16777215) throw new Error(`Invalid geometry object ID ${ss} for mesh "${Ms.name}". Object IDs must be integers between 0 and 0xFFFFFF.`);
              Xs.setFloat("objectId", ss)
            }
            if (this._enableMeshBlendTag) {
              const ss = this.meshBlendTagProvider ? (0, OM.e)(Ms, this.meshBlendTagProvider) : Ms.meshBlendingTag;
              Xs.setInt("meshBlendTag", ss)
            }
            vs && Ms.hasThinInstances && Xs.setMatrix("world", Fs), Ms._processRendering(qs, ss, Xs, bs.fillMode, gs, vs, ((ss, Ms) => {
              ss || Xs.setMatrix("world", Ms)
            }))
          }(this._enableVelocity || this._enableVelocityLinear) && (this._previousTransformationMatrices[qs.uniqueId].ZX = Fs.clone(), this._previousTransformationMatrices[qs.uniqueId].viewProjection = this._scene.getTransformMatrix().clone(), Ms.skeleton && this._copyBonesTransformationMatrices(Ms.skeleton.getTransformMatrices(Ms), this._previousBonesTransformationMatrices[qs.uniqueId]))
        };
        this._multiRenderTarget.customIsReadyFunction = (Ms, qs, Ps) => {
          if ((Ps || 0 === qs) && Ms.iH)
            for (let as = 0; as < Ms.iH.length; ++as) {
              const qs = Ms.iH[as],
                Ps = qs.rB(),
                Ys = qs.getRenderingMesh();
              if (!Ps) continue;
              const bs = Ys._getInstancesRenderList(qs._id, !!qs.getReplacementMesh()),
                gs = ss.getCaps().instancedArrays && (null !== bs.visibleInstances[qs._id] || Ys.hasThinInstances);
              if (!this.isReady(qs, gs)) return !1
            }
          return !0
        }, this._multiRenderTarget.customRenderFunction = (Ms, qs, Ps, as) => {
          let Ys;
          if (this._linkedWithPrePass) {
            if (!this._prePassRenderer.enabled) return;
            this._scene.hB().bindAttachments(this._attachmentsFromPrePass)
          }
          if (as.length) {
            for (ss.setColorWrite(!1), Ys = 0; Ys < as.length; Ys++) Ds(as.data[Ys]);
            ss.setColorWrite(!0)
          }
          for (Ys = 0; Ys < Ms.length; Ys++) Ds(Ms.data[Ys]);
          for (ss.setDepthWrite(!1), Ys = 0; Ys < qs.length; Ys++) Ds(qs.data[Ys]);
          if (this.renderTransparentMeshes)
            for (Ys = 0; Ys < Ps.length; Ys++) Ds(Ps.data[Ys]);
          ss.setDepthWrite(!0)
        }
      }
      _getRenderTargetDimensions() {
        if ("object" === typeof this._ratioOrDimensions) return {
          width: Math.max(1, Math.floor(this._ratioOrDimensions.width)),
          height: Math.max(1, Math.floor(this._ratioOrDimensions.height))
        };
        const ss = this._scene.hB();
        return {
          width: Math.max(1, Math.floor(ss.getRenderWidth() * this._ratioOrDimensions)),
          height: Math.max(1, Math.floor(ss.getRenderHeight() * this._ratioOrDimensions))
        }
      }
      _copyBonesTransformationMatrices(ss, Ms) {
        for (let qs = 0; qs < ss.length; qs++) Ms[qs] = ss[qs];
        return Ms
      }
    }
    yM.ForceGLSL = !1, yM.DEPTH_TEXTURE_TYPE = 0, yM.NORMAL_TEXTURE_TYPE = 1, yM.POSITION_TEXTURE_TYPE = 2, yM.VELOCITY_TEXTURE_TYPE = 3, yM.REFLECTIVITY_TEXTURE_TYPE = 4, yM.SCREENSPACE_DEPTH_TEXTURE_TYPE = 5, yM.VELOCITY_LINEAR_TEXTURE_TYPE = 6, yM.IRRADIANCE_TEXTURE_TYPE = 7, yM.OBJECT_ID_TEXTURE_TYPE = 8, yM.MESH_BLEND_TAG_TEXTURE_TYPE = 9, yM._SceneComponentInitialization = ss => {
      throw (0, tM.m)("GeometryBufferRendererSceneComponent")
    };
    var CM = qs(40115);
    const eM = {
      effect: null,
      subMesh: null
    };

    function hM(ss) {
      if ("number" === typeof ss) return 1;
      if (ss instanceof As.k) return 2;
      if (ss instanceof As.l || ss instanceof Ns.c) return 3;
      if (ss instanceof As.o || ss instanceof Ns.f) return 4;
      throw new Error("Unsupported OpenPBR property type.")
    }
    class NM {
      populateVectorFromLinkedProperties(ss) {
        const Ms = hM(ss);
        for (const qs in this.linkedProperties) {
          const ss = this.linkedProperties[qs],
            Ps = ss.numComponents;
          if (Ms < Ps || ss.targetUniformComponentOffset > Ms - Ps) return void(1 == Ps ? ps.e.Error(`Float property ${ss.name} has an offset that is too large.`) : ps.e.Error(`Vector${Ps} property ${ss.name} won't fit in Vector${Ms} or has an offset that is too large.`));
          "number" === typeof ss.value ? NM._tmpArray[ss.targetUniformComponentOffset] = ss.value : ss.value.toArray(NM._tmpArray, ss.targetUniformComponentOffset)
        }
        ss.Nz(NM._tmpArray)
      }
      constructor(ss, Ms) {
        this.linkedProperties = {}, this.firstLinkedKey = "", this.name = ss, this.numComponents = Ms
      }
    }
    NM._tmpArray = [0, 0, 0, 0];
    class uM {
      constructor(ss, Ms, qs, Ps) {
        let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          Ys = arguments.length > 5 ? arguments[5] : void 0;
        this.targetUniformComponentNum = 4, this.targetUniformComponentOffset = 0, this.name = ss, this.targetUniformName = qs, this.defaultValue = Ms, this.value = Ms, this.targetUniformComponentNum = Ps, this.targetUniformComponentOffset = as, this.requiredDefine = Ys
      }
      get numComponents() {
        return "number" === typeof this.defaultValue ? 1 : hM(this.defaultValue)
      }
    }
    class VM {
      get samplerName() {
        return this.samplerPrefix + "Sampler"
      }
      get samplerInfoName() {
        return "v" + this.samplerPrefix.charAt(0).toUpperCase() + this.samplerPrefix.slice(1) + "Infos"
      }
      get samplerMatrixName() {
        return this.samplerPrefix + "Matrix"
      }
      constructor(ss, Ms, qs) {
        this.value = null, this.samplerPrefix = "", this.textureDefine = "", this.name = ss, this.samplerPrefix = Ms, this.textureDefine = qs
      }
    }
    class wM extends((0, iM.b)((0, JM.d)(Rs.c))) {}
    class rM extends(function(ss) {
      return class extends ss {
        constructor() {
          super(...arguments), this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1
        }
      }
    }(wM)) {}
    class jM extends((0, us.g)(rM)) {
      constructor(ss) {
        super(ss), this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.LIGHTCOUNT = 0, this.VERTEXCOLOR = !1, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.VERTEXALPHA = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHA_FROM_BASE_COLOR_TEXTURE = !1, this.ALPHATESTVALUE = "0.5", this.PREMULTIPLYALPHA = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.LODBASEDMICROSFURACE = !0, this.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = !1, this.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.SPECULAR_WEIGHT_IN_ALPHA = !1, this.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = !1, this.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = !1, this.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.USE_GLTF_STYLE_ANISOTROPY = !1, this.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = !1, this.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = !1, this.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = !1, this.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = !1, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.FUZZENVIRONMENTBRDF = !1, this.NORMAL = !1, this.TANGENT = !1, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.ANISOTROPIC = !1, this.ANISOTROPIC_OPENPBR = !0, this.ANISOTROPIC_BASE = !1, this.ANISOTROPIC_COAT = !1, this.FUZZ_IBL_SAMPLES = 6, this.REFRACTION_HIGH_QUALITY_BLUR = !1, this.FUZZ = !1, this.THIN_FILM = !1, this.IRIDESCENCE = !1, this.DISPERSION = !1, this.SCATTERING = !1, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !1, this.SSS_SAMPLE_COUNT = 16, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !1, this.TRANSMISSION_SLAB = !1, this.TRANSMISSION_SLAB_VOLUME = !1, this.SUBSURFACE_SLAB = !1, this.GEOMETRY_THIN_WALLED = !1, this.REFRACTED_BACKGROUND = !1, this.REFRACTED_LIGHTS = !1, this.REFRACTED_ENVIRONMENT = !1, this.REFRACTED_ENVIRONMENT_OPPOSITEZ = !1, this.REFRACTED_ENVIRONMENT_LOCAL_CUBE = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.BRDF_V_HEIGHT_CORRELATED = !0, this.MS_BRDF_ENERGY_CONSERVATION = !0, this.SPHERICAL_HARMONICS = !0, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !0, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 1, this.CONDUCTOR_SPECULAR_MODEL = 1, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.NORMALXYSCALE = !0
      }
    }
    class mM extends((0, DM.d)(ws.e)) {}
    let sq = (() => {
        var ss, Ms, Ps, as, bs, gs, vs, Fs, zs, Xs, ds, os, Bs, Os, is, Ds, ts, Gs, Zs, Us, Qs, Ws, Es, ns, Is, ks, xs, ls, Rs, ys, Cs, es, us, ws, MM, qM, PM, aM, YM, bM, gM, vM, FM, zM, XM, JM, iM, DM, tM, GM, ZM, UM, QM, WM, SM, pM, HM, KM, nM, IM, kM, xM, LM, TM, lM, AM, fM, RM, CM, hM, wM, rM, sq, Mq, qq, Pq, aq, Yq, bq, gq, vq, Fq, zq, Xq, dq, oq, Bq, Oq, Jq, iq, Dq, tq, Gq, Zq, Uq, Qq, Wq, Eq, cq, Sq, pq, Hq, Kq;
        let nq, Iq, kq, xq, Lq, Tq, lq, Aq, fq, Rq, yq, Cq, eq, hq, Nq, uq, Vq, wq, rq, jq, mq, sP, MP, qP, PP, aP, YP, bP, gP, vP, FP, zP, XP, dP, oP, BP, OP, JP, iP, DP, tP, GP, ZP, UP, QP, WP, EP, cP, SP, pP, HP, KP, nP, IP, kP, xP, LP, TP, lP, AP, fP, RP, yP, CP, eP, hP, NP, uP, VP, wP, rP, jP, mP, sa, Ma, qa, Pa, aa, Ya, ba, ga, va, Fa, za, Xa, da, oa, Ba, Oa, Ja, ia, Da, ta, Ga, Za, Ua, Qa, Wa, Ea, ca, Sa, pa, Ha, Ka, na, Ia = mM,
          ka = [],
          xa = [],
          La = [],
          Ta = [],
          la = [],
          Aa = [],
          fa = [],
          Ra = [],
          ya = [],
          Ca = [],
          ea = [],
          ha = [],
          Na = [],
          ua = [],
          Va = [],
          wa = [],
          ra = [],
          ja = [],
          ma = [],
          sY = [],
          MY = [],
          qY = [],
          PY = [],
          aY = [],
          YY = [],
          bY = [],
          gY = [],
          vY = [],
          FY = [],
          zY = [],
          XY = [],
          dY = [],
          oY = [],
          BY = [],
          OY = [],
          JY = [],
          iY = [],
          DY = [],
          tY = [],
          GY = [],
          ZY = [],
          UY = [],
          QY = [],
          WY = [],
          EY = [],
          cY = [],
          SY = [],
          pY = [],
          HY = [],
          KY = [],
          nY = [],
          IY = [],
          kY = [],
          xY = [],
          LY = [],
          TY = [],
          lY = [],
          AY = [],
          fY = [],
          RY = [],
          yY = [],
          CY = [],
          eY = [],
          hY = [],
          NY = [],
          uY = [],
          VY = [],
          wY = [],
          rY = [],
          jY = [],
          mY = [],
          sb = [],
          Mb = [],
          qb = [],
          Pb = [],
          ab = [],
          Yb = [],
          bb = [],
          gb = [],
          vb = [],
          Fb = [],
          zb = [],
          Xb = [],
          db = [],
          ob = [],
          Bb = [],
          Ob = [],
          Jb = [],
          ib = [],
          Db = [],
          tb = [],
          Gb = [],
          Zb = [],
          Ub = [],
          Qb = [],
          Wb = [],
          Eb = [],
          cb = [],
          Sb = [],
          pb = [],
          Hb = [],
          Kb = [],
          nb = [],
          Ib = [],
          kb = [],
          xb = [],
          Lb = [],
          Tb = [],
          lb = [],
          Ab = [],
          fb = [],
          Rb = [],
          yb = [],
          Cb = [],
          eb = [],
          hb = [],
          Nb = [],
          ub = [],
          Vb = [],
          wb = [],
          rb = [],
          jb = [],
          mb = [],
          sg = [],
          Mg = [],
          qg = [],
          Pg = [],
          ag = [],
          Yg = [],
          bg = [],
          gg = [],
          vg = [],
          Fg = [],
          zg = [],
          Xg = [],
          dg = [],
          og = [],
          Bg = [],
          Og = [],
          Jg = [],
          ig = [],
          Dg = [],
          tg = [],
          Gg = [],
          Zg = [],
          Ug = [],
          Qg = [],
          Wg = [],
          Eg = [],
          cg = [],
          Sg = [],
          pg = [],
          Hg = [],
          Kg = [],
          ng = [],
          Ig = [],
          kg = [],
          xg = [],
          Lg = [],
          Tg = [],
          lg = [],
          Ag = [],
          fg = [],
          Rg = [],
          yg = [],
          Cg = [],
          eg = [],
          hg = [],
          Ng = [],
          ug = [],
          Vg = [],
          wg = [],
          rg = [],
          jg = [],
          mg = [],
          sv = [],
          Mv = [],
          qv = [],
          Pv = [],
          av = [],
          Yv = [],
          bv = [],
          gv = [],
          vv = [],
          Fv = [],
          zv = [],
          Xv = [],
          dv = [],
          ov = [],
          Bv = [],
          Ov = [],
          Jv = [],
          iv = [],
          Dv = [],
          tv = [],
          Gv = [],
          Zv = [],
          Uv = [],
          Qv = [],
          Wv = [],
          Ev = [],
          cv = [],
          Sv = [],
          pv = [],
          Hv = [];
        return ss = class extends Ia {
          get baseWeight() {
            return (0, cs.d)(this, Ms, "f")
          }
          set baseWeight(ss) {
            (0, cs.f)(this, Ms, ss, "f")
          }
          get baseWeightTexture() {
            return (0, cs.d)(this, Ps, "f")
          }
          set baseWeightTexture(ss) {
            (0, cs.f)(this, Ps, ss, "f")
          }
          get baseColor() {
            return (0, cs.d)(this, as, "f")
          }
          set baseColor(ss) {
            (0, cs.f)(this, as, ss, "f")
          }
          get baseColorTexture() {
            return (0, cs.d)(this, bs, "f")
          }
          set baseColorTexture(ss) {
            (0, cs.f)(this, bs, ss, "f")
          }
          get baseDiffuseRoughness() {
            return (0, cs.d)(this, gs, "f")
          }
          set baseDiffuseRoughness(ss) {
            (0, cs.f)(this, gs, ss, "f")
          }
          get baseDiffuseRoughnessTexture() {
            return (0, cs.d)(this, vs, "f")
          }
          set baseDiffuseRoughnessTexture(ss) {
            (0, cs.f)(this, vs, ss, "f")
          }
          get baseMetalness() {
            return (0, cs.d)(this, Fs, "f")
          }
          set baseMetalness(ss) {
            (0, cs.f)(this, Fs, ss, "f")
          }
          get baseMetalnessTexture() {
            return (0, cs.d)(this, zs, "f")
          }
          set baseMetalnessTexture(ss) {
            (0, cs.f)(this, zs, ss, "f")
          }
          get specularWeight() {
            return (0, cs.d)(this, Xs, "f")
          }
          set specularWeight(ss) {
            (0, cs.f)(this, Xs, ss, "f")
          }
          get specularWeightTexture() {
            return (0, cs.d)(this, ds, "f")
          }
          set specularWeightTexture(ss) {
            (0, cs.f)(this, ds, ss, "f")
          }
          get specularColor() {
            return (0, cs.d)(this, os, "f")
          }
          set specularColor(ss) {
            (0, cs.f)(this, os, ss, "f")
          }
          get specularColorTexture() {
            return (0, cs.d)(this, Bs, "f")
          }
          set specularColorTexture(ss) {
            (0, cs.f)(this, Bs, ss, "f")
          }
          get specularRoughness() {
            return (0, cs.d)(this, Os, "f")
          }
          set specularRoughness(ss) {
            (0, cs.f)(this, Os, ss, "f")
          }
          get specularRoughnessTexture() {
            return (0, cs.d)(this, is, "f")
          }
          set specularRoughnessTexture(ss) {
            (0, cs.f)(this, is, ss, "f")
          }
          get specularRoughnessAnisotropy() {
            return (0, cs.d)(this, Ds, "f")
          }
          set specularRoughnessAnisotropy(ss) {
            (0, cs.f)(this, Ds, ss, "f")
          }
          get specularRoughnessAnisotropyTexture() {
            return (0, cs.d)(this, ts, "f")
          }
          set specularRoughnessAnisotropyTexture(ss) {
            (0, cs.f)(this, ts, ss, "f")
          }
          get specularIor() {
            return (0, cs.d)(this, Gs, "f")
          }
          set specularIor(ss) {
            (0, cs.f)(this, Gs, ss, "f")
          }
          get transmissionWeight() {
            return (0, cs.d)(this, Zs, "f")
          }
          set transmissionWeight(ss) {
            (0, cs.f)(this, Zs, ss, "f")
          }
          get transmissionWeightTexture() {
            return (0, cs.d)(this, Us, "f")
          }
          set transmissionWeightTexture(ss) {
            (0, cs.f)(this, Us, ss, "f")
          }
          get transmissionColor() {
            return (0, cs.d)(this, Qs, "f")
          }
          set transmissionColor(ss) {
            (0, cs.f)(this, Qs, ss, "f")
          }
          get transmissionColorTexture() {
            return (0, cs.d)(this, Ws, "f")
          }
          set transmissionColorTexture(ss) {
            (0, cs.f)(this, Ws, ss, "f")
          }
          get transmissionDepth() {
            return (0, cs.d)(this, Es, "f")
          }
          set transmissionDepth(ss) {
            (0, cs.f)(this, Es, ss, "f")
          }
          get transmissionDepthTexture() {
            return (0, cs.d)(this, ns, "f")
          }
          set transmissionDepthTexture(ss) {
            (0, cs.f)(this, ns, ss, "f")
          }
          get transmissionScatter() {
            return (0, cs.d)(this, Is, "f")
          }
          set transmissionScatter(ss) {
            (0, cs.f)(this, Is, ss, "f")
          }
          get transmissionScatterTexture() {
            return (0, cs.d)(this, ks, "f")
          }
          set transmissionScatterTexture(ss) {
            (0, cs.f)(this, ks, ss, "f")
          }
          get transmissionScatterAnisotropy() {
            return (0, cs.d)(this, xs, "f")
          }
          set transmissionScatterAnisotropy(ss) {
            (0, cs.f)(this, xs, ss, "f")
          }
          get transmissionDispersionScale() {
            return (0, cs.d)(this, ls, "f")
          }
          set transmissionDispersionScale(ss) {
            (0, cs.f)(this, ls, ss, "f")
          }
          get transmissionDispersionScaleTexture() {
            return (0, cs.d)(this, Rs, "f")
          }
          set transmissionDispersionScaleTexture(ss) {
            (0, cs.f)(this, Rs, ss, "f")
          }
          get transmissionDispersionAbbeNumber() {
            return (0, cs.d)(this, ys, "f")
          }
          set transmissionDispersionAbbeNumber(ss) {
            (0, cs.f)(this, ys, ss, "f")
          }
          get subsurfaceWeight() {
            return (0, cs.d)(this, Cs, "f")
          }
          set subsurfaceWeight(ss) {
            (0, cs.f)(this, Cs, ss, "f")
          }
          get subsurfaceWeightTexture() {
            return (0, cs.d)(this, es, "f")
          }
          set subsurfaceWeightTexture(ss) {
            (0, cs.f)(this, es, ss, "f")
          }
          get subsurfaceColor() {
            return (0, cs.d)(this, us, "f")
          }
          set subsurfaceColor(ss) {
            (0, cs.f)(this, us, ss, "f")
          }
          get subsurfaceColorTexture() {
            return (0, cs.d)(this, ws, "f")
          }
          set subsurfaceColorTexture(ss) {
            (0, cs.f)(this, ws, ss, "f")
          }
          get subsurfaceRadius() {
            return (0, cs.d)(this, MM, "f")
          }
          set subsurfaceRadius(ss) {
            (0, cs.f)(this, MM, ss, "f")
          }
          get subsurfaceRadiusScale() {
            return (0, cs.d)(this, qM, "f")
          }
          set subsurfaceRadiusScale(ss) {
            (0, cs.f)(this, qM, ss, "f")
          }
          get subsurfaceRadiusScaleTexture() {
            return (0, cs.d)(this, PM, "f")
          }
          set subsurfaceRadiusScaleTexture(ss) {
            (0, cs.f)(this, PM, ss, "f")
          }
          get subsurfaceScatterAnisotropy() {
            return (0, cs.d)(this, aM, "f")
          }
          set subsurfaceScatterAnisotropy(ss) {
            (0, cs.f)(this, aM, ss, "f")
          }
          get coatWeight() {
            return (0, cs.d)(this, YM, "f")
          }
          set coatWeight(ss) {
            (0, cs.f)(this, YM, ss, "f")
          }
          get coatWeightTexture() {
            return (0, cs.d)(this, bM, "f")
          }
          set coatWeightTexture(ss) {
            (0, cs.f)(this, bM, ss, "f")
          }
          get coatColor() {
            return (0, cs.d)(this, gM, "f")
          }
          set coatColor(ss) {
            (0, cs.f)(this, gM, ss, "f")
          }
          get coatColorTexture() {
            return (0, cs.d)(this, vM, "f")
          }
          set coatColorTexture(ss) {
            (0, cs.f)(this, vM, ss, "f")
          }
          get coatRoughness() {
            return (0, cs.d)(this, FM, "f")
          }
          set coatRoughness(ss) {
            (0, cs.f)(this, FM, ss, "f")
          }
          get coatRoughnessTexture() {
            return (0, cs.d)(this, zM, "f")
          }
          set coatRoughnessTexture(ss) {
            (0, cs.f)(this, zM, ss, "f")
          }
          get coatRoughnessAnisotropy() {
            return (0, cs.d)(this, XM, "f")
          }
          set coatRoughnessAnisotropy(ss) {
            (0, cs.f)(this, XM, ss, "f")
          }
          get coatRoughnessAnisotropyTexture() {
            return (0, cs.d)(this, JM, "f")
          }
          set coatRoughnessAnisotropyTexture(ss) {
            (0, cs.f)(this, JM, ss, "f")
          }
          get coatIor() {
            return (0, cs.d)(this, iM, "f")
          }
          set coatIor(ss) {
            (0, cs.f)(this, iM, ss, "f")
          }
          get coatDarkening() {
            return (0, cs.d)(this, DM, "f")
          }
          set coatDarkening(ss) {
            (0, cs.f)(this, DM, ss, "f")
          }
          get coatDarkeningTexture() {
            return (0, cs.d)(this, tM, "f")
          }
          set coatDarkeningTexture(ss) {
            (0, cs.f)(this, tM, ss, "f")
          }
          get fuzzWeight() {
            return (0, cs.d)(this, GM, "f")
          }
          set fuzzWeight(ss) {
            (0, cs.f)(this, GM, ss, "f")
          }
          get fuzzWeightTexture() {
            return (0, cs.d)(this, ZM, "f")
          }
          set fuzzWeightTexture(ss) {
            (0, cs.f)(this, ZM, ss, "f")
          }
          get fuzzColor() {
            return (0, cs.d)(this, UM, "f")
          }
          set fuzzColor(ss) {
            (0, cs.f)(this, UM, ss, "f")
          }
          get fuzzColorTexture() {
            return (0, cs.d)(this, QM, "f")
          }
          set fuzzColorTexture(ss) {
            (0, cs.f)(this, QM, ss, "f")
          }
          get fuzzRoughness() {
            return (0, cs.d)(this, WM, "f")
          }
          set fuzzRoughness(ss) {
            (0, cs.f)(this, WM, ss, "f")
          }
          get fuzzRoughnessTexture() {
            return (0, cs.d)(this, SM, "f")
          }
          set fuzzRoughnessTexture(ss) {
            (0, cs.f)(this, SM, ss, "f")
          }
          get geometryThinWalled() {
            return (0, cs.d)(this, pM, "f")
          }
          set geometryThinWalled(ss) {
            (0, cs.f)(this, pM, ss, "f")
          }
          get geometryNormalTexture() {
            return (0, cs.d)(this, HM, "f")
          }
          set geometryNormalTexture(ss) {
            (0, cs.f)(this, HM, ss, "f")
          }
          get geometryTangent() {
            return (0, cs.d)(this, KM, "f")
          }
          set geometryTangent(ss) {
            (0, cs.f)(this, KM, ss, "f")
          }
          get geometryTangentAngle() {
            return Math.atan2(this.geometryTangent.y, this.geometryTangent.x)
          }
          set geometryTangentAngle(ss) {
            this.geometryTangent = new As.k(Math.cos(ss), Math.sin(ss))
          }
          get geometryTangentTexture() {
            return (0, cs.d)(this, nM, "f")
          }
          set geometryTangentTexture(ss) {
            (0, cs.f)(this, nM, ss, "f")
          }
          get geometryCoatNormalTexture() {
            return (0, cs.d)(this, IM, "f")
          }
          set geometryCoatNormalTexture(ss) {
            (0, cs.f)(this, IM, ss, "f")
          }
          get geometryCoatTangent() {
            return (0, cs.d)(this, kM, "f")
          }
          set geometryCoatTangent(ss) {
            (0, cs.f)(this, kM, ss, "f")
          }
          get geometryCoatTangentAngle() {
            return Math.atan2(this.geometryCoatTangent.y, this.geometryCoatTangent.x)
          }
          set geometryCoatTangentAngle(ss) {
            this.geometryCoatTangent = new As.k(Math.cos(ss), Math.sin(ss))
          }
          get geometryCoatTangentTexture() {
            return (0, cs.d)(this, xM, "f")
          }
          set geometryCoatTangentTexture(ss) {
            (0, cs.f)(this, xM, ss, "f")
          }
          get geometryOpacity() {
            return (0, cs.d)(this, LM, "f")
          }
          set geometryOpacity(ss) {
            (0, cs.f)(this, LM, ss, "f")
          }
          get geometryOpacityTexture() {
            return (0, cs.d)(this, TM, "f")
          }
          set geometryOpacityTexture(ss) {
            (0, cs.f)(this, TM, ss, "f")
          }
          get geometryThickness() {
            return (0, cs.d)(this, lM, "f")
          }
          set geometryThickness(ss) {
            (0, cs.f)(this, lM, ss, "f")
          }
          get geometryThicknessTexture() {
            return (0, cs.d)(this, AM, "f")
          }
          set geometryThicknessTexture(ss) {
            (0, cs.f)(this, AM, ss, "f")
          }
          get emissionLuminance() {
            return (0, cs.d)(this, fM, "f")
          }
          set emissionLuminance(ss) {
            (0, cs.f)(this, fM, ss, "f")
          }
          get emissionColor() {
            return (0, cs.d)(this, RM, "f")
          }
          set emissionColor(ss) {
            (0, cs.f)(this, RM, ss, "f")
          }
          get emissionColorTexture() {
            return (0, cs.d)(this, CM, "f")
          }
          set emissionColorTexture(ss) {
            (0, cs.f)(this, CM, ss, "f")
          }
          get thinFilmWeight() {
            return (0, cs.d)(this, hM, "f")
          }
          set thinFilmWeight(ss) {
            (0, cs.f)(this, hM, ss, "f")
          }
          get thinFilmWeightTexture() {
            return (0, cs.d)(this, wM, "f")
          }
          set thinFilmWeightTexture(ss) {
            (0, cs.f)(this, wM, ss, "f")
          }
          get thinFilmThickness() {
            return (0, cs.d)(this, rM, "f")
          }
          set thinFilmThickness(ss) {
            (0, cs.f)(this, rM, ss, "f")
          }
          get thinFilmThicknessMin() {
            return (0, cs.d)(this, sq, "f")
          }
          set thinFilmThicknessMin(ss) {
            (0, cs.f)(this, sq, ss, "f")
          }
          get thinFilmThicknessTexture() {
            return (0, cs.d)(this, Mq, "f")
          }
          set thinFilmThicknessTexture(ss) {
            (0, cs.f)(this, Mq, ss, "f")
          }
          get thinFilmIor() {
            return (0, cs.d)(this, qq, "f")
          }
          set thinFilmIor(ss) {
            (0, cs.f)(this, qq, ss, "f")
          }
          get ambientOcclusionTexture() {
            return (0, cs.d)(this, Pq, "f")
          }
          set ambientOcclusionTexture(ss) {
            (0, cs.f)(this, Pq, ss, "f")
          }
          get sssQuality() {
            return this._sssQuality
          }
          set sssQuality(ss) {
            this._sssQuality !== ss && (this._sssQuality = ss, this.dYs(1))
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
            return (0, cs.d)(this, aq, "f")
          }
          set directIntensity(ss) {
            (0, cs.f)(this, aq, ss, "f")
          }
          get environmentIntensity() {
            return (0, cs.d)(this, Yq, "f")
          }
          set environmentIntensity(ss) {
            (0, cs.f)(this, Yq, ss, "f")
          }
          get useSpecularWeightFromTextureAlpha() {
            return (0, cs.d)(this, bq, "f")
          }
          set useSpecularWeightFromTextureAlpha(ss) {
            (0, cs.f)(this, bq, ss, "f")
          }
          get forceAlphaTest() {
            return (0, cs.d)(this, gq, "f")
          }
          set forceAlphaTest(ss) {
            (0, cs.f)(this, gq, ss, "f")
          }
          get alphaCutOff() {
            return (0, cs.d)(this, vq, "f")
          }
          set alphaCutOff(ss) {
            (0, cs.f)(this, vq, ss, "f")
          }
          get useAmbientOcclusionFromMetallicTextureRed() {
            return (0, cs.d)(this, Fq, "f")
          }
          set useAmbientOcclusionFromMetallicTextureRed(ss) {
            (0, cs.f)(this, Fq, ss, "f")
          }
          get useAmbientInGrayScale() {
            return (0, cs.d)(this, zq, "f")
          }
          set useAmbientInGrayScale(ss) {
            (0, cs.f)(this, zq, ss, "f")
          }
          get hasTransparency() {
            return this.subsurfaceWeight > 0 || this.transmissionWeight > 0
          }
          get hasScattering() {
            return this.transmissionWeight > 0 && this.transmissionDepth > 0 && !this.transmissionScatter.equals(Ns.c.BlackReadOnly) || this.subsurfaceWeight > 0
          }
          get usePhysicalLightFalloff() {
            return this._lightFalloff === Ys.b.LIGHTFALLOFF_PHYSICAL
          }
          set usePhysicalLightFalloff(ss) {
            ss !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = ss ? Ys.b.LIGHTFALLOFF_PHYSICAL : Ys.b.LIGHTFALLOFF_STANDARD)
          }
          get useGLTFLightFalloff() {
            return this._lightFalloff === Ys.b.LIGHTFALLOFF_GLTF
          }
          set useGLTFLightFalloff(ss) {
            ss !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = ss ? Ys.b.LIGHTFALLOFF_GLTF : Ys.b.LIGHTFALLOFF_STANDARD)
          }
          get useObjectSpaceNormalMap() {
            return (0, cs.d)(this, Xq, "f")
          }
          set useObjectSpaceNormalMap(ss) {
            (0, cs.f)(this, Xq, ss, "f")
          }
          get useParallax() {
            return (0, cs.d)(this, dq, "f")
          }
          set useParallax(ss) {
            (0, cs.f)(this, dq, ss, "f")
          }
          get useParallaxOcclusion() {
            return (0, cs.d)(this, oq, "f")
          }
          set useParallaxOcclusion(ss) {
            (0, cs.f)(this, oq, ss, "f")
          }
          get parallaxScaleBias() {
            return (0, cs.d)(this, Bq, "f")
          }
          set parallaxScaleBias(ss) {
            (0, cs.f)(this, Bq, ss, "f")
          }
          get disableLighting() {
            return (0, cs.d)(this, Oq, "f")
          }
          set disableLighting(ss) {
            (0, cs.f)(this, Oq, ss, "f")
          }
          get forceIrradianceInFragment() {
            return (0, cs.d)(this, Jq, "f")
          }
          set forceIrradianceInFragment(ss) {
            (0, cs.f)(this, Jq, ss, "f")
          }
          get maxSimultaneousLights() {
            return (0, cs.d)(this, iq, "f")
          }
          set maxSimultaneousLights(ss) {
            (0, cs.f)(this, iq, ss, "f")
          }
          get invertNormalMapX() {
            return (0, cs.d)(this, Dq, "f")
          }
          set invertNormalMapX(ss) {
            (0, cs.f)(this, Dq, ss, "f")
          }
          get invertNormalMapY() {
            return (0, cs.d)(this, tq, "f")
          }
          set invertNormalMapY(ss) {
            (0, cs.f)(this, tq, ss, "f")
          }
          get twoSidedLighting() {
            return (0, cs.d)(this, Gq, "f")
          }
          set twoSidedLighting(ss) {
            (0, cs.f)(this, Gq, ss, "f")
          }
          get useAlphaFresnel() {
            return (0, cs.d)(this, Zq, "f")
          }
          set useAlphaFresnel(ss) {
            (0, cs.f)(this, Zq, ss, "f")
          }
          get useLinearAlphaFresnel() {
            return (0, cs.d)(this, Uq, "f")
          }
          set useLinearAlphaFresnel(ss) {
            (0, cs.f)(this, Uq, ss, "f")
          }
          get environmentBRDFTexture() {
            return (0, cs.d)(this, Qq, "f")
          }
          set environmentBRDFTexture(ss) {
            (0, cs.f)(this, Qq, ss, "f")
          }
          get forceNormalForward() {
            return (0, cs.d)(this, Wq, "f")
          }
          set forceNormalForward(ss) {
            (0, cs.f)(this, Wq, ss, "f")
          }
          get enableSpecularAntiAliasing() {
            return (0, cs.d)(this, Eq, "f")
          }
          set enableSpecularAntiAliasing(ss) {
            (0, cs.f)(this, Eq, ss, "f")
          }
          get useHorizonOcclusion() {
            return (0, cs.d)(this, cq, "f")
          }
          set useHorizonOcclusion(ss) {
            (0, cs.f)(this, cq, ss, "f")
          }
          get useRadianceOcclusion() {
            return (0, cs.d)(this, Sq, "f")
          }
          set useRadianceOcclusion(ss) {
            (0, cs.f)(this, Sq, ss, "f")
          }
          get unlit() {
            return (0, cs.d)(this, pq, "f")
          }
          set unlit(ss) {
            (0, cs.f)(this, pq, ss, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, cs.d)(this, Hq, "f")
          }
          set applyDecalMapAfterDetailMap(ss) {
            (0, cs.f)(this, Hq, ss, "f")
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
            this._refractionHighQualityBlur !== ss && (this._refractionHighQualityBlur = ss, this.dYs(1))
          }
          get realTimeFiltering() {
            return this._realTimeFiltering
          }
          set realTimeFiltering(ss) {
            this._realTimeFiltering = ss, this.dYs(1)
          }
          get realTimeFilteringQuality() {
            return this._realTimeFilteringQuality
          }
          set realTimeFilteringQuality(ss) {
            this._realTimeFilteringQuality = ss, this.dYs(1)
          }
          get fuzzSampleNumber() {
            return this._fuzzSampleNumber
          }
          set fuzzSampleNumber(ss) {
            this._fuzzSampleNumber = ss, this.dYs(1)
          }
          get canRenderToMRT() {
            return !0
          }
          get debugMode() {
            return (0, cs.d)(this, Kq, "f")
          }
          set debugMode(ss) {
            (0, cs.f)(this, Kq, ss, "f")
          }
          constructor(qs, Ss) {
            super(qs, Ss, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || ss.ForceGLSL), Ms.set(this, ((0, cs.m)(this, ka), (0, cs.m)(this, xa, void 0))), this._baseWeight = ((0, cs.m)(this, La), new uM("base_weight", 1, "vBaseWeight", 1)), Ps.set(this, (0, cs.m)(this, Ta, void 0)), this._baseWeightTexture = ((0, cs.m)(this, la), new VM("base_weight", "baseWeight", "BASE_WEIGHT")), as.set(this, (0, cs.m)(this, Aa, void 0)), this._baseColor = ((0, cs.m)(this, fa), new uM("base_color", Ns.c.White(), "vBaseColor", 4)), bs.set(this, (0, cs.m)(this, Ra, void 0)), this._baseColorTexture = ((0, cs.m)(this, ya), new VM("base_color", "baseColor", "BASE_COLOR")), gs.set(this, (0, cs.m)(this, Ca, void 0)), this._baseDiffuseRoughness = ((0, cs.m)(this, ea), new uM("base_diffuse_roughness", 0, "vBaseDiffuseRoughness", 1)), vs.set(this, (0, cs.m)(this, ha, void 0)), this._baseDiffuseRoughnessTexture = ((0, cs.m)(this, Na), new VM("base_diffuse_roughness", "baseDiffuseRoughness", "BASE_DIFFUSE_ROUGHNESS")), Fs.set(this, (0, cs.m)(this, ua, void 0)), this._baseMetalness = ((0, cs.m)(this, Va), new uM("base_metalness", 0, "vReflectanceInfo", 4, 0)), zs.set(this, (0, cs.m)(this, wa, void 0)), this._baseMetalnessTexture = ((0, cs.m)(this, ra), new VM("base_metalness", "baseMetalness", "BASE_METALNESS")), Xs.set(this, (0, cs.m)(this, ja, void 0)), this._specularWeight = ((0, cs.m)(this, ma), new uM("specular_weight", 1, "vReflectanceInfo", 4, 3)), ds.set(this, (0, cs.m)(this, sY, void 0)), this._specularWeightTexture = ((0, cs.m)(this, MY), new VM("specular_weight", "specularWeight", "SPECULAR_WEIGHT")), os.set(this, (0, cs.m)(this, qY, void 0)), this._specularColor = ((0, cs.m)(this, PY), new uM("specular_color", Ns.c.White(), "vSpecularColor", 4)), Bs.set(this, (0, cs.m)(this, aY, void 0)), this._specularColorTexture = ((0, cs.m)(this, YY), new VM("specular_color", "specularColor", "SPECULAR_COLOR")), Os.set(this, (0, cs.m)(this, bY, void 0)), this._specularRoughness = ((0, cs.m)(this, gY), new uM("specular_roughness", .3, "vReflectanceInfo", 4, 1)), is.set(this, (0, cs.m)(this, vY, void 0)), this._specularRoughnessTexture = ((0, cs.m)(this, FY), new VM("specular_roughness", "specularRoughness", "SPECULAR_ROUGHNESS")), Ds.set(this, (0, cs.m)(this, zY, void 0)), this._specularRoughnessAnisotropy = ((0, cs.m)(this, XY), new uM("specular_roughness_anisotropy", 0, "vSpecularAnisotropy", 3, 2)), ts.set(this, (0, cs.m)(this, dY, void 0)), this._specularRoughnessAnisotropyTexture = ((0, cs.m)(this, oY), new VM("specular_roughness_anisotropy", "specularRoughnessAnisotropy", "SPECULAR_ROUGHNESS_ANISOTROPY")), Gs.set(this, (0, cs.m)(this, BY, void 0)), this._specularIor = ((0, cs.m)(this, OY), new uM("specular_ior", 1.5, "vReflectanceInfo", 4, 2)), Zs.set(this, (0, cs.m)(this, JY, void 0)), this._transmissionWeight = ((0, cs.m)(this, iY), new uM("transmission_weight", 0, "vTransmissionWeight", 1)), Us.set(this, (0, cs.m)(this, DY, void 0)), this._transmissionWeightTexture = ((0, cs.m)(this, tY), new VM("transmission_weight", "transmissionWeight", "TRANSMISSION_WEIGHT")), Qs.set(this, (0, cs.m)(this, GY, void 0)), this._transmissionColor = ((0, cs.m)(this, ZY), new uM("transmission_color", Ns.c.White(), "vTransmissionColor", 3, 0)), Ws.set(this, (0, cs.m)(this, UY, void 0)), this._transmissionColorTexture = ((0, cs.m)(this, QY), new VM("transmission_color", "transmissionColor", "TRANSMISSION_COLOR")), Es.set(this, (0, cs.m)(this, WY, void 0)), this._transmissionDepth = ((0, cs.m)(this, EY), new uM("transmission_depth", 0, "vTransmissionDepth", 1, 0)), ns.set(this, (0, cs.m)(this, cY, void 0)), this._transmissionDepthTexture = ((0, cs.m)(this, SY), new VM("transmission_depth", "transmissionDepth", "TRANSMISSION_DEPTH")), Is.set(this, (0, cs.m)(this, pY, void 0)), this._transmissionScatter = ((0, cs.m)(this, HY), new uM("transmission_scatter", Ns.c.Black(), "vTransmissionScatter", 3, 0)), ks.set(this, (0, cs.m)(this, KY, void 0)), this._transmissionScatterTexture = ((0, cs.m)(this, nY), new VM("transmission_scatter", "transmissionScatter", "TRANSMISSION_SCATTER")), xs.set(this, (0, cs.m)(this, IY, void 0)), this._transmissionScatterAnisotropy = ((0, cs.m)(this, kY), new uM("transmission_scatter_anisotropy", 0, "vTransmissionScatterAnisotropy", 1, 0)), ls.set(this, (0, cs.m)(this, xY, void 0)), this._transmissionDispersionScale = ((0, cs.m)(this, LY), new uM("transmission_dispersion_scale", 0, "vTransmissionDispersionScale", 1, 0)), Rs.set(this, (0, cs.m)(this, TY, void 0)), this._transmissionDispersionScaleTexture = ((0, cs.m)(this, lY), new VM("transmission_dispersion_scale", "transmissionDispersionScale", "TRANSMISSION_DISPERSION_SCALE")), ys.set(this, (0, cs.m)(this, AY, void 0)), this._transmissionDispersionAbbeNumber = ((0, cs.m)(this, fY), new uM("transmission_dispersion_abbe_number", 20, "vTransmissionDispersionAbbeNumber", 1, 0)), Cs.set(this, (0, cs.m)(this, RY, void 0)), this._subsurfaceWeight = ((0, cs.m)(this, yY), new uM("subsurface_weight", 0, "vSubsurfaceWeight", 1, 0, "SUBSURFACE_SLAB")), es.set(this, (0, cs.m)(this, CY, void 0)), this._subsurfaceWeightTexture = ((0, cs.m)(this, eY), new VM("subsurface_weight", "subsurfaceWeight", "SUBSURFACE_WEIGHT")), us.set(this, (0, cs.m)(this, hY, void 0)), this._subsurfaceColor = ((0, cs.m)(this, NY), new uM("subsurface_color", new Ns.c(.8, .8, .8), "vSubsurfaceColor", 3, 0, "SUBSURFACE_SLAB")), ws.set(this, (0, cs.m)(this, uY, void 0)), this._subsurfaceColorTexture = ((0, cs.m)(this, VY), new VM("subsurface_color", "subsurfaceColor", "SUBSURFACE_COLOR")), MM.set(this, (0, cs.m)(this, wY, void 0)), this._subsurfaceRadius = ((0, cs.m)(this, rY), new uM("subsurface_radius", .1, "vSubsurfaceRadius", 1, 0, "SUBSURFACE_SLAB")), qM.set(this, (0, cs.m)(this, jY, void 0)), this._subsurfaceRadiusScale = ((0, cs.m)(this, mY), new uM("subsurface_radius_scale", new Ns.c(1, .5, .25), "vSubsurfaceRadiusScale", 3, 0, "SUBSURFACE_SLAB")), PM.set(this, (0, cs.m)(this, sb, void 0)), this._subsurfaceRadiusScaleTexture = ((0, cs.m)(this, Mb), new VM("subsurface_radius_scale", "subsurfaceRadiusScale", "SUBSURFACE_RADIUS_SCALE")), aM.set(this, (0, cs.m)(this, qb, void 0)), this._subsurfaceScatterAnisotropy = ((0, cs.m)(this, Pb), new uM("subsurface_scatter_anisotropy", 0, "vSubsurfaceScatterAnisotropy", 1, 0, "SUBSURFACE_SLAB")), YM.set(this, (0, cs.m)(this, ab, void 0)), this._coatWeight = ((0, cs.m)(this, Yb), new uM("coat_weight", 0, "vCoatWeight", 1, 0)), bM.set(this, (0, cs.m)(this, bb, void 0)), this._coatWeightTexture = ((0, cs.m)(this, gb), new VM("coat_weight", "coatWeight", "COAT_WEIGHT")), gM.set(this, (0, cs.m)(this, vb, void 0)), this._coatColor = ((0, cs.m)(this, Fb), new uM("coat_color", Ns.c.White(), "vCoatColor", 3, 0)), vM.set(this, (0, cs.m)(this, zb, void 0)), this._coatColorTexture = ((0, cs.m)(this, Xb), new VM("coat_color", "coatColor", "COAT_COLOR")), FM.set(this, (0, cs.m)(this, db, void 0)), this._coatRoughness = ((0, cs.m)(this, ob), new uM("coat_roughness", 0, "vCoatRoughness", 1, 0)), zM.set(this, (0, cs.m)(this, Bb, void 0)), this._coatRoughnessTexture = ((0, cs.m)(this, Ob), new VM("coat_roughness", "coatRoughness", "COAT_ROUGHNESS")), XM.set(this, (0, cs.m)(this, Jb, void 0)), this._coatRoughnessAnisotropy = ((0, cs.m)(this, ib), new uM("coat_roughness_anisotropy", 0, "vCoatRoughnessAnisotropy", 1)), JM.set(this, (0, cs.m)(this, Db, void 0)), this._coatRoughnessAnisotropyTexture = ((0, cs.m)(this, tb), new VM("coat_roughness_anisotropy", "coatRoughnessAnisotropy", "COAT_ROUGHNESS_ANISOTROPY")), iM.set(this, (0, cs.m)(this, Gb, void 0)), this._coatIor = ((0, cs.m)(this, Zb), new uM("coat_ior", 1.5, "vCoatIor", 1, 0)), DM.set(this, (0, cs.m)(this, Ub, void 0)), this._coatDarkening = ((0, cs.m)(this, Qb), new uM("coat_darkening", 1, "vCoatDarkening", 1, 0)), tM.set(this, (0, cs.m)(this, Wb, void 0)), this._coatDarkeningTexture = ((0, cs.m)(this, Eb), new VM("coat_darkening", "coatDarkening", "COAT_DARKENING")), this.useCoatRoughnessFromWeightTexture = !1, GM.set(this, (0, cs.m)(this, cb, void 0)), this._fuzzWeight = ((0, cs.m)(this, Sb), new uM("fuzz_weight", 0, "vFuzzWeight", 1, 0)), ZM.set(this, (0, cs.m)(this, pb, void 0)), this._fuzzWeightTexture = ((0, cs.m)(this, Hb), new VM("fuzz_weight", "fuzzWeight", "FUZZ_WEIGHT")), UM.set(this, (0, cs.m)(this, Kb, void 0)), this._fuzzColor = ((0, cs.m)(this, nb), new uM("fuzz_color", Ns.c.White(), "vFuzzColor", 3, 0)), QM.set(this, (0, cs.m)(this, Ib, void 0)), this._fuzzColorTexture = ((0, cs.m)(this, kb), new VM("fuzz_color", "fuzzColor", "FUZZ_COLOR")), WM.set(this, (0, cs.m)(this, xb, void 0)), this._fuzzRoughness = ((0, cs.m)(this, Lb), new uM("fuzz_roughness", .5, "vFuzzRoughness", 1, 0)), SM.set(this, (0, cs.m)(this, Tb, void 0)), this._fuzzRoughnessTexture = ((0, cs.m)(this, lb), new VM("fuzz_roughness", "fuzzRoughness", "FUZZ_ROUGHNESS")), pM.set(this, (0, cs.m)(this, Ab, void 0)), this._geometryThinWalled = ((0, cs.m)(this, fb), new uM("geometry_thin_walled", 0, "vGeometryThinWalled", 1, 0)), HM.set(this, (0, cs.m)(this, Rb, void 0)), this._geometryNormalTexture = ((0, cs.m)(this, yb), new VM("geometry_normal", "geometryNormal", "GEOMETRY_NORMAL")), KM.set(this, (0, cs.m)(this, Cb, void 0)), this._geometryTangent = ((0, cs.m)(this, eb), new uM("geometry_tangent", new As.k(1, 0), "vSpecularAnisotropy", 3, 0)), nM.set(this, (0, cs.m)(this, hb, void 0)), this._geometryTangentTexture = ((0, cs.m)(this, Nb), new VM("geometry_tangent", "geometryTangent", "GEOMETRY_TANGENT")), IM.set(this, (0, cs.m)(this, ub, void 0)), this._geometryCoatNormalTexture = ((0, cs.m)(this, Vb), new VM("geometry_coat_normal", "geometryCoatNormal", "GEOMETRY_COAT_NORMAL")), kM.set(this, (0, cs.m)(this, wb, void 0)), this._geometryCoatTangent = ((0, cs.m)(this, rb), new uM("geometry_coat_tangent", new As.k(1, 0), "vGeometryCoatTangent", 2, 0)), xM.set(this, (0, cs.m)(this, jb, void 0)), this._geometryCoatTangentTexture = ((0, cs.m)(this, mb), new VM("geometry_coat_tangent", "geometryCoatTangent", "GEOMETRY_COAT_TANGENT")), LM.set(this, (0, cs.m)(this, sg, void 0)), this._geometryOpacity = ((0, cs.m)(this, Mg), new uM("geometry_opacity", 1, "vBaseColor", 4, 3)), TM.set(this, (0, cs.m)(this, qg, void 0)), this._geometryOpacityTexture = ((0, cs.m)(this, Pg), new VM("geometry_opacity", "geometryOpacity", "GEOMETRY_OPACITY")), lM.set(this, (0, cs.m)(this, ag, void 0)), this._geometryThickness = ((0, cs.m)(this, Yg), new uM("geometry_thickness", 0, "vGeometryThickness", 1, 0)), AM.set(this, (0, cs.m)(this, bg, void 0)), this._geometryThicknessTexture = ((0, cs.m)(this, gg), new VM("geometry_thickness", "geometryThickness", "GEOMETRY_THICKNESS")), fM.set(this, (0, cs.m)(this, vg, void 0)), this._emissionLuminance = ((0, cs.m)(this, Fg), new uM("emission_luminance", 1, "vLightingIntensity", 4, 1)), RM.set(this, (0, cs.m)(this, zg, void 0)), this._emissionColor = ((0, cs.m)(this, Xg), new uM("emission_color", Ns.c.Black(), "vEmissionColor", 3)), CM.set(this, (0, cs.m)(this, dg, void 0)), this._emissionColorTexture = ((0, cs.m)(this, og), new VM("emission_color", "emissionColor", "EMISSION_COLOR")), hM.set(this, (0, cs.m)(this, Bg, void 0)), this._thinFilmWeight = ((0, cs.m)(this, Og), new uM("thin_film_weight", 0, "vThinFilmWeight", 1, 0)), wM.set(this, (0, cs.m)(this, Jg, void 0)), this._thinFilmWeightTexture = ((0, cs.m)(this, ig), new VM("thin_film_weight", "thinFilmWeight", "THIN_FILM_WEIGHT")), rM.set(this, (0, cs.m)(this, Dg, void 0)), this._thinFilmThickness = ((0, cs.m)(this, tg), new uM("thin_film_thickness", .5, "vThinFilmThickness", 2, 0)), sq.set(this, (0, cs.m)(this, Gg, void 0)), this._thinFilmThicknessMin = ((0, cs.m)(this, Zg), new uM("thin_film_thickness_min", 0, "vThinFilmThickness", 2, 1)), Mq.set(this, (0, cs.m)(this, Ug, void 0)), this._thinFilmThicknessTexture = ((0, cs.m)(this, Qg), new VM("thin_film_thickness", "thinFilmThickness", "THIN_FILM_THICKNESS")), qq.set(this, (0, cs.m)(this, Wg, void 0)), this._thinFilmIor = ((0, cs.m)(this, Eg), new uM("thin_film_ior", 1.4, "vThinFilmIor", 1, 0)), Pq.set(this, (0, cs.m)(this, cg, void 0)), this._ambientOcclusionTexture = ((0, cs.m)(this, Sg), new VM("ambient_occlusion", "ambientOcclusion", "AMBIENT_OCCLUSION")), this._sssQuality = ss.SSS_QUALITY_MEDIUM, this._sssIrradianceTexture = null, this._sssDepthTexture = null, this._uniformsList = {}, this._uniformsArray = [], this._samplersList = {}, this._samplerDefines = {}, aq.set(this, (0, cs.m)(this, pg, 1)), Yq.set(this, ((0, cs.m)(this, Hg), (0, cs.m)(this, Kg, 1))), bq.set(this, ((0, cs.m)(this, ng), (0, cs.m)(this, Ig, !1))), gq.set(this, ((0, cs.m)(this, kg), (0, cs.m)(this, xg, !1))), vq.set(this, ((0, cs.m)(this, Lg), (0, cs.m)(this, Tg, .4))), Fq.set(this, ((0, cs.m)(this, lg), (0, cs.m)(this, Ag, !1))), zq.set(this, ((0, cs.m)(this, fg), (0, cs.m)(this, Rg, !1))), Xq.set(this, ((0, cs.m)(this, yg), (0, cs.m)(this, Cg, !1))), dq.set(this, ((0, cs.m)(this, eg), (0, cs.m)(this, hg, !1))), oq.set(this, ((0, cs.m)(this, Ng), (0, cs.m)(this, ug, !1))), Bq.set(this, ((0, cs.m)(this, Vg), (0, cs.m)(this, wg, .05))), Oq.set(this, ((0, cs.m)(this, rg), (0, cs.m)(this, jg, !1))), Jq.set(this, ((0, cs.m)(this, mg), (0, cs.m)(this, sv, !1))), iq.set(this, ((0, cs.m)(this, Mv), (0, cs.m)(this, qv, 4))), Dq.set(this, ((0, cs.m)(this, Pv), (0, cs.m)(this, av, !1))), tq.set(this, ((0, cs.m)(this, Yv), (0, cs.m)(this, bv, !1))), Gq.set(this, ((0, cs.m)(this, gv), (0, cs.m)(this, vv, !1))), Zq.set(this, ((0, cs.m)(this, Fv), (0, cs.m)(this, zv, !1))), Uq.set(this, ((0, cs.m)(this, Xv), (0, cs.m)(this, dv, !1))), Qq.set(this, ((0, cs.m)(this, ov), (0, cs.m)(this, Bv, null))), Wq.set(this, ((0, cs.m)(this, Ov), (0, cs.m)(this, Jv, !1))), Eq.set(this, ((0, cs.m)(this, iv), (0, cs.m)(this, Dv, !1))), cq.set(this, ((0, cs.m)(this, tv), (0, cs.m)(this, Gv, !0))), Sq.set(this, ((0, cs.m)(this, Zv), (0, cs.m)(this, Uv, !0))), pq.set(this, ((0, cs.m)(this, Qv), (0, cs.m)(this, Wv, !1))), Hq.set(this, ((0, cs.m)(this, Ev), (0, cs.m)(this, cv, !1))), this._lightingInfos = ((0, cs.m)(this, Sv), new As.o(this.directIntensity, 1, this.environmentIntensity, 1)), this._radianceTexture = null, this._useSpecularWeightFromAlpha = !1, this._useSpecularWeightFromSpecularColorTexture = !1, this._useSpecularRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessFromGreenChannel = !1, this._useGltfStyleAnisotropy = !1, this._useFuzzRoughnessFromTextureAlpha = !1, this._useSubsurfaceWeightFromTextureAlpha = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromBaseColorTexture = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallicFromMetallicTextureBlue = !1, this._useThinFilmThicknessFromTextureGreen = !1, this._useGeometryThicknessFromGreenChannel = !1, this._lightFalloff = Ys.b.LIGHTFALLOFF_PHYSICAL, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._environmentFuzzBRDFTexture = null, this._backgroundRefractionTexture = null, this._refractionHighQualityBlur = !0, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._fuzzSampleNumber = 4, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new Hs.e(16), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, Kq.set(this, (0, cs.m)(this, pv, 0)), this.debugLimit = ((0, cs.m)(this, Hv), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this._transparencyMode = Ys.b.MATERIAL_OPAQUE, this.kN() && !this.kN()?.hB().isWebGPU && this.kN().hB().tO < 2 && ps.e.Error("OpenPBRMaterial: WebGL 2.0 or above is required for this material."), ss._noiseTextures[this.kN().uniqueId] || (ss._noiseTextures[this.kN().uniqueId] = new Ks.e(cM.j.GetAssetUrl("https://assets.babylonjs.com/core/blue_noise/blue_noise_rgb.png"), this.kN(), !1, !0, 1), this.kN().lN.addOnce((() => {
              ss._noiseTextures[this.kN().uniqueId]?.dispose(), delete ss._noiseTextures[this.kN().uniqueId]
            }))), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), rs.e.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget && this._renderTargets.push(this._radianceTexture), rs.e.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget && this._renderTargets.push(this._backgroundRefractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = Ts(this.kN()), this._environmentFuzzBRDFTexture = Ls(this.kN()), this.prePassConfiguration = new hs.d, this._propertyList = {};
            for (const ss of Object.getOwnPropertyNames(this)) {
              const Ms = this[ss];
              Ms instanceof uM && (this._propertyList[ss] = Ms)
            }
            Object.keys(this._propertyList).forEach((ss => {
              const Ms = this._propertyList[ss];
              let qs = this._uniformsList[Ms.targetUniformName];
              qs ? qs.numComponents !== Ms.targetUniformComponentNum ? ps.e.Error(`Uniform ${Ms.targetUniformName} already exists of size ${qs.numComponents}, but trying to set it to ${Ms.targetUniformComponentNum}.`) : qs.requiredDefine !== Ms.requiredDefine && (qs.requiredDefine = void 0) : (qs = new NM(Ms.targetUniformName, Ms.targetUniformComponentNum), qs.requiredDefine = Ms.requiredDefine, this._uniformsList[Ms.targetUniformName] = qs), "" === qs.firstLinkedKey && (qs.firstLinkedKey = Ms.name), qs.linkedProperties[Ms.name] = Ms
            })), this._uniformsArray = Object.values(this._uniformsList), this._samplersList = {};
            for (const ss of Object.getOwnPropertyNames(this)) {
              const Ms = this[ss];
              Ms instanceof VM && (this._samplersList[ss] = Ms)
            }
            for (const ss in this._samplersList) {
              const Ms = this._samplersList[ss].textureDefine;
              this._samplerDefines[Ms] = {
                type: "boolean",
                default: !1
              }, this._samplerDefines[Ms + "DIRECTUV"] = {
                type: "number",
                default: 0
              }, this._samplerDefines[Ms + "_GAMMA"] = {
                type: "boolean",
                default: !1
              }
            }
            this._baseWeight, this._baseWeightTexture, this._baseColor, this._baseColorTexture, this._baseDiffuseRoughness, this._baseDiffuseRoughnessTexture, this._baseMetalness, this._baseMetalnessTexture, this._specularWeight, this._specularWeightTexture, this._specularColor, this._specularColorTexture, this._specularRoughness, this._specularIor, this._specularRoughnessTexture, this._specularRoughnessAnisotropy, this._specularRoughnessAnisotropyTexture, this._transmissionWeight, this._transmissionWeightTexture, this._transmissionColor, this._transmissionColorTexture, this._transmissionDepth, this._transmissionDepthTexture, this._transmissionScatter, this._transmissionScatterTexture, this._transmissionScatterAnisotropy, this._transmissionDispersionScale, this._transmissionDispersionScaleTexture, this._transmissionDispersionAbbeNumber, this._subsurfaceWeight, this._subsurfaceWeightTexture, this._subsurfaceColor, this._subsurfaceColorTexture, this._subsurfaceRadius, this._subsurfaceRadiusScale, this._subsurfaceRadiusScaleTexture, this._subsurfaceScatterAnisotropy, this._coatWeight, this._coatWeightTexture, this._coatColor, this._coatColorTexture, this._coatRoughness, this._coatRoughnessTexture, this._coatRoughnessAnisotropy, this._coatRoughnessAnisotropyTexture, this._coatIor, this._coatDarkening, this._coatDarkeningTexture, this._fuzzWeight, this._fuzzWeightTexture, this._fuzzColor, this._fuzzColorTexture, this._fuzzRoughness, this._fuzzRoughnessTexture, this._geometryThinWalled, this._geometryNormalTexture, this._geometryTangent, this._geometryTangentTexture, this._geometryCoatNormalTexture, this._geometryCoatTangent, this._geometryCoatTangentTexture, this._geometryOpacity, this._geometryOpacityTexture, this._geometryThickness, this._geometryThicknessTexture, this._thinFilmWeight, this._thinFilmWeightTexture, this._thinFilmThickness, this._thinFilmThicknessMin, this._thinFilmThicknessTexture, this._thinFilmIor, this._emissionLuminance, this._emissionColor, this._emissionColorTexture, this._ambientOcclusionTexture
          }
          get hasRenderTargetTextures() {
            return !!(rs.e.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget) || (!!(rs.e.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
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
            return this._hasAlphaChannel() && this._transparencyMode !== Ys.b.MATERIAL_OPAQUE && !this.geometryOpacityTexture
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
          clone(Ms) {
            let qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              Ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const as = EM.e.Clone((() => new ss(Ms, this.kN())), this, {
              cloneTexturesOnlyOnce: qs
            });
            return as.id = Ms, as.name = Ms, this.stencil.copyTo(as.stencil), this._clonePlugins(as, Ps), as
          }
          serialize() {
            const ss = super.serialize();
            return ss.customType = "BABYLON.OpenPBRMaterial", ss
          }
          static Parse(Ms, qs, Ps) {
            const as = EM.e.Parse((() => new ss(Ms.name, qs)), Ms, qs, Ps);
            return Ms.stencil && as.stencil.parse(Ms.stencil, qs, Ps), Ys.b._ParsePlugins(Ms, as, qs, Ps), as
          }
          forceCompilation(ss, Ms, qs) {
            const Ps = {
              clipPlane: !1,
              useInstances: !1,
              ...qs
            };
            this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
            (() => {
              if (this._breakShaderLoadedCheck) return;
              const qs = new jM({
                  ...this._eventInfo.defineNames || {},
                  ...this._samplerDefines || {}
                }),
                as = this._prepareEffect(ss, ss, qs, void 0, void 0, Ps.useInstances, Ps.clipPlane);
              this._onEffectCreatedObservable && (eM.effect = as, eM.subMesh = null, this._onEffectCreatedObservable.notifyObservers(eM)), as.isReady() ? Ms && Ms(this) : as.onCompileObservable.add((() => {
                Ms && Ms(this)
              }))
            })()
          }
          isReadyForSubMesh(Ms, qs, Ps) {
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const as = qs._drawWrapper;
            if (as.effect && this.isFrozen && as._wasPreviouslyReady && as._wasPreviouslyUsingInstances === Ps) return !0;
            qs.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), qs.materialDefines = new jM({
              ...this._eventInfo.defineNames || {},
              ...this._samplerDefines || {}
            }));
            const Ys = qs.materialDefines;
            if (this._isReadyForSubMesh(qs)) return !0;
            const bs = this.kN(),
              gs = bs.hB();
            if (Ys._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, bs.texturesEnabled)) {
              for (const ss in this._samplersList) {
                const Ms = this._samplersList[ss];
                if (Ms.value && !Ms.value.isReadyOrNotBlocking()) return !1
              }
              const Ms = this._getRadianceTexture();
              if (Ms && rs.e.ReflectionTextureEnabled) {
                if (!Ms.isReadyOrNotBlocking()) return !1;
                if (Ms.irradianceTexture) {
                  if (!Ms.irradianceTexture.isReadyOrNotBlocking()) return !1
                } else if (!Ms.sphericalPolynomial && Ms.getInternalTexture()?._sphericalPolynomialPromise) return !1
              }
              if (this._environmentBRDFTexture && rs.e.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1;
              if (this._environmentFuzzBRDFTexture && rs.e.ReflectionTextureEnabled && !this._environmentFuzzBRDFTexture.isReady()) return !1;
              if (this._backgroundRefractionTexture && rs.e.RefractionTextureEnabled && !this._backgroundRefractionTexture.isReadyOrNotBlocking()) return !1;
              if (ss._noiseTextures[bs.uniqueId] && !ss._noiseTextures[bs.uniqueId].isReady()) return !1;
              if (this._sssIrradianceTexture && this._sssDepthTexture) {
                if (!this._sssIrradianceTexture.isReady()) return !1;
                if (!this._sssDepthTexture.isReady()) return !1
              }
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = Ys, this._eventInfo.subMesh = qs, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (Ys._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
            if (Ys.AREALIGHTUSED)
              for (let ss = 0; ss < Ms.lightSources.length; ss++)
                if (!Ms.lightSources[ss]._isReady()) return !1;
            if (gs.getCaps().standardDerivatives || Ms.isVerticesDataPresent(fs.g.NormalKind) || (Ms.createNormals(!0), ps.e.Warn("OpenPBRMaterial: Normals have been created for the mesh: " + Ms.name)), !(0, sM.c)(bs, Ms, this._maxSimultaneousLights, this._disableLighting)) return !1;
            const vs = qs.effect,
              Fs = Ys._areLightsDisposed,
              zs = this._prepareEffect(Ms, qs.getRenderingMesh(), Ys, this.onCompiled, this.onError, Ps, null);
            let Xs = !1;
            if (zs)
              if (this._onEffectCreatedObservable && (eM.effect = zs, eM.subMesh = qs, this._onEffectCreatedObservable.notifyObservers(eM)), this.allowShaderHotSwapping && vs && !zs.isReady()) {
                if (Ys.markAsUnprocessed(), Xs = this.isFrozen, Fs) return Ys._areLightsDisposed = !0, !1
              } else bs.resetCachedMaterial(), qs.setEffect(zs, Ys, this._materialContext);
            return !(!qs.effect || !qs.effect.isReady()) && (Ys._renderId = bs.getRenderId(), as._wasPreviouslyReady = !Xs, as._wasPreviouslyUsingInstances = !!Ps, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const ss = this._uniformBuffer;
            ss.addUniform("vTangentSpaceParams", 2), ss.addUniform("vLightingIntensity", 4), ss.addUniform("pointSize", 1), ss.addUniform("vDebugMode", 2), ss.addUniform("renderTargetSize", 2), ss.addUniform("cameraInfo", 4), ss.addUniform("vTextureRepetitionHexTilingParams", 4), ss.addUniform("backgroundRefractionMatrix", 16), ss.addUniform("vBackgroundRefractionInfos", 3), (0, sM.ob)(ss, !0, !0, !0, !0, !0), Object.values(this._uniformsList).forEach((Ms => {
              ss.addUniform(Ms.name, Ms.numComponents)
            })), Object.values(this._samplersList).forEach((Ms => {
              ss.addUniform(Ms.samplerInfoName, 2), ss.addUniform(Ms.samplerMatrixName, 16)
            })), super.buildUniformLayout()
          }
          bindPropertiesForSubMesh(ss, Ms, qs, Ps) {
            if (0 === this.geometryThickness) ss.updateFloat("vGeometryThickness", 0);
            else {
              Ps.getRenderingMesh().getWorldMatrix().decompose(As.i.uB[0]);
              const Ms = Math.max(Math.abs(As.i.uB[0].x), Math.abs(As.i.uB[0].y), Math.abs(As.i.uB[0].z));
              ss.updateFloat("vGeometryThickness", this.geometryThickness * Ms)
            }
          }
          bindForSubMesh(Ms, qs, Ps) {
            const as = this.kN(),
              Ys = Ps.materialDefines;
            if (!Ys) return;
            const bs = Ps.effect;
            if (!bs) return;
            this._activeEffect = bs, qs.getMeshUniformBuffer().bindToEffect(bs, "Mesh"), qs.transferToEffect(Ms);
            const gs = as.hB();
            this._uniformBuffer.bindToEffect(bs, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, as, qs, Ms, this.isFrozen), OM.d.Bind(gs.currentRenderPassId, this._activeEffect, qs, Ms, this);
            const vs = as.activeCamera;
            vs ? this._uniformBuffer.updateFloat4("cameraInfo", vs.minZ, vs.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const Fs = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", Fs[0], Fs[1], Fs[2], Fs[3]), this._eventInfo.subMesh = Ps, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), Ys.OBJECTSPACE_NORMALMAP && (Ms.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const zs = this._mustRebind(as, bs, Ps, qs.visibility),
              Xs = gs._features.needToAlwaysBindUniformBuffers;
            (0, sM.g)(qs, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, oM.e)(this._activeEffect, this._vertexPullingMetadata);
            const ds = this._uniformBuffer;
            if (zs) {
              this.bindViewProjection(bs);
              const Ms = this._getRadianceTexture();
              if (!ds.useUbo || !this.isFrozen || !ds.isSync || Ps._drawWrapper._forceRebindOnNextCall) {
                if (as.texturesEnabled) {
                  for (const ss in this._samplersList) {
                    const Ms = this._samplersList[ss];
                    Ms.value && (ds.updateFloat2(Ms.samplerInfoName, Ms.value.coordinatesIndex, Ms.value.level), (0, sM.v)(Ms.value, ds, Ms.samplerPrefix))
                  }(this.geometryNormalTexture || this.geometryCoatNormalTexture) && (as._mirroredCameraPosition ? ds.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : ds.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, sM.l)(as, Ys, ds, Ns.c.White(), Ms, this.realTimeFiltering, !0, !0, !0, !0, !0)
                }
                this.pointsCloud && ds.updateFloat("pointSize", this.pointSize);
                const ss = this._uniformsArray;
                for (let Ms = 0, qs = ss.length; Ms < qs; Ms++) {
                  const qs = ss[Ms];
                  (void 0 === qs.requiredDefine || Ys[qs.requiredDefine]) && (4 === qs.numComponents ? (qs.populateVectorFromLinkedProperties(As.i.Vector4[0]), ds.updateVector4(qs.name, As.i.Vector4[0])) : 3 === qs.numComponents ? (qs.populateVectorFromLinkedProperties(As.i.uB[0]), ds.updateVector3(qs.name, As.i.uB[0])) : 2 === qs.numComponents ? (qs.populateVectorFromLinkedProperties(As.i.Vector2[0]), ds.updateFloat2(qs.name, As.i.Vector2[0].x, As.i.Vector2[0].y)) : 1 === qs.numComponents && ds.updateFloat(qs.name, qs.linkedProperties[qs.firstLinkedKey].value))
                }
                this._lightingInfos.x = this.directIntensity, this._lightingInfos.y = this.emissionLuminance, this._lightingInfos.z = this.environmentIntensity * as.environmentIntensity, this._lightingInfos.w = 1, ds.updateVector4("vLightingIntensity", this._lightingInfos), ds.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
              }
              if (as.texturesEnabled) {
                for (const ss in this._samplersList) {
                  const Ms = this._samplersList[ss];
                  Ms.value && ds.setTexture(Ms.samplerName, Ms.value)
                }
                if ((0, sM.m)(as, Ys, ds, Ms, this.realTimeFiltering), Ys.ENVIRONMENTBRDF && ds.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), Ys.FUZZENVIRONMENTBRDF && ds.setTexture("environmentFuzzBrdfSampler", this._environmentFuzzBRDFTexture), Ys.REFRACTED_BACKGROUND && (ds.setTexture("backgroundRefractionSampler", this._backgroundRefractionTexture), ds.jqs("backgroundRefractionMatrix", this._backgroundRefractionTexture.getReflectionTextureMatrix()), As.i.uB[1].set(Math.log2(this._backgroundRefractionTexture.getSize().width), 0, 0), ds.updateVector3("vBackgroundRefractionInfos", As.i.uB[1])), (Ys.ANISOTROPIC || Ys.FUZZ || Ys.REFRACTED_BACKGROUND || Ys.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && ds.setTexture("blueNoiseSampler", ss._noiseTextures[this.kN().uniqueId]), Ys.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && this.sssIrradianceTexture && this.sssDepthTexture) {
                  const ss = this.sssIrradianceTexture.getSize().width,
                    Ms = this.sssIrradianceTexture.getSize().height;
                  ds.setTexture("sceneIrradianceSampler", this.sssIrradianceTexture), ds.setTexture("sceneDepthSampler", this.sssDepthTexture), ds.updateFloat2("renderTargetSize", ss, Ms)
                }
              }
              this.kN().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(qs) && this.kN().depthPeelingRenderer.bind(bs), this._eventInfo.subMesh = Ps, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, dM.f)(this._activeEffect, this, as), this.bindEyePosition(bs)
            } else Xs && (this._needToBindSceneUbo = !0);
            this.bindPropertiesForSubMesh(this._uniformBuffer, as, as.hB(), Ps), !zs && this.isFrozen && !Xs || !as.lightsEnabled || this._disableLighting || (0, sM.n)(as, qs, this._activeEffect, Ys, this._maxSimultaneousLights), !zs && this.isFrozen || (this.bindView(bs), (0, sM.k)(as, qs, this._activeEffect, !0), Ys.NUM_MORPH_INFLUENCERS && (0, sM.r)(qs, this._activeEffect), Ys.BAKED_VERTEX_ANIMATION_TEXTURE && qs.bakedVertexAnimationManager?.bind(bs, Ys.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, sM.o)(Ys, this._activeEffect, as)), this._afterBind(qs, this._activeEffect, Ps), ds.update()
          }
          getAnimatables() {
            const ss = super.getAnimatables();
            for (const Ms in this._samplersList) {
              const qs = this._samplersList[Ms];
              qs.value && qs.value.animations && qs.value.animations.length > 0 && ss.push(qs.value)
            }
            return this._radianceTexture && this._radianceTexture.animations && this._radianceTexture.animations.length > 0 && ss.push(this._radianceTexture), ss
          }
          getActiveTextures() {
            const ss = super.getActiveTextures();
            for (const Ms in this._samplersList) {
              const qs = this._samplersList[Ms];
              qs.value && ss.push(qs.value)
            }
            return this._radianceTexture && ss.push(this._radianceTexture), ss
          }
          hasTexture(ss) {
            if (super.hasTexture(ss)) return !0;
            for (const Ms in this._samplersList) {
              if (this._samplersList[Ms].value === ss) return !0
            }
            return this._radianceTexture === ss
          }
          setPrePassRenderer() {
            return !1
          }
          dispose(ss, Ms) {
            if (this._breakShaderLoadedCheck = !0, Ms) {
              this._environmentBRDFTexture && this.kN().openPBREnvironmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._environmentFuzzBRDFTexture && this.kN().environmentFuzzBRDFTexture !== this._environmentFuzzBRDFTexture && this._environmentFuzzBRDFTexture.dispose(), this._backgroundRefractionTexture = null;
              for (const ss in this._samplersList) {
                const Ms = this._samplersList[ss];
                Ms.value?.dispose()
              }
              this._radianceTexture?.dispose()
            }
            this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(ss, Ms)
          }
          _getRadianceTexture() {
            return this._radianceTexture ? this._radianceTexture : this.kN().environmentTexture
          }
          _prepareEffect(Ms, qs, Ps) {
            let as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              Ys = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              bs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              gs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
            if (this._prepareDefines(Ms, qs, Ps, bs, gs), !Ps.isDirty) return null;
            Ps.markAsProcessed();
            const vs = this.kN().hB(),
              Fs = new ms.e;
            let zs = 0;
            Ps.USESPHERICALINVERTEX && Fs.addFallback(zs++, "USESPHERICALINVERTEX"), Ps.FOG && Fs.addFallback(zs, "FOG"), Ps.SPECULARAA && Fs.addFallback(zs, "SPECULARAA"), Ps.POINTSIZE && Fs.addFallback(zs, "POINTSIZE"), Ps.LOGARITHMICDEPTH && Fs.addFallback(zs, "LOGARITHMICDEPTH"), Ps.PARALLAX && Fs.addFallback(zs, "PARALLAX"), Ps.PARALLAX_RHS && Fs.addFallback(zs, "PARALLAX_RHS"), Ps.PARALLAXOCCLUSION && Fs.addFallback(zs++, "PARALLAXOCCLUSION"), Ps.ENVIRONMENTBRDF && Fs.addFallback(zs++, "ENVIRONMENTBRDF"), Ps.TANGENT && Fs.addFallback(zs++, "TANGENT"), zs = (0, sM.y)(Ps, Fs, this._maxSimultaneousLights, zs), Ps.SPECULARTERM && Fs.addFallback(zs++, "SPECULARTERM"), Ps.USESPHERICALFROMREFLECTIONMAP && Fs.addFallback(zs++, "USESPHERICALFROMREFLECTIONMAP"), Ps.USEIRRADIANCEMAP && Fs.addFallback(zs++, "USEIRRADIANCEMAP"), Ps.NORMAL && Fs.addFallback(zs++, "NORMAL"), Ps.VERTEXCOLOR && Fs.addFallback(zs++, "VERTEXCOLOR"), Ps.MORPHTARGETS && Fs.addFallback(zs++, "MORPHTARGETS"), Ps.MULTIVIEW && Fs.addFallback(0, "MULTIVIEW");
            const Xs = [fs.g.PositionKind];
            Ps.NORMAL && Xs.push(fs.g.NormalKind), Ps.TANGENT && Xs.push(fs.g.TangentKind);
            for (let ss = 1; ss <= 6; ++ss) Ps["UV" + ss] && Xs.push(`uv${1===ss?"":ss}`);
            Ps.VERTEXCOLOR && Xs.push(fs.g.ColorKind), (0, sM.G)(Xs, Ms, Ps, Fs), (0, sM.K)(Xs, Ps), (0, sM.M)(Xs, Ms, Ps), (0, sM.C)(Xs, Ms, Ps);
            let ds = "openpbr";
            const os = ["world", "view", "viewProjection", "projection", "vEyePosition", "inverseProjection", "renderTargetSize", "vLightsType", "visibility", "vFogInfos", "vFogColor", "pointSize", "mBones", "normalMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams", "backgroundRefractionMatrix", "vBackgroundRefractionInfos"];
            for (const ss in this._uniformsList) os.push(ss);
            const Bs = ["environmentBrdfSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
            Ps.FUZZENVIRONMENTBRDF && Bs.push("environmentFuzzBrdfSampler"), Ps.REFRACTED_BACKGROUND && Bs.push("backgroundRefractionSampler"), (Ps.ANISOTROPIC || Ps.FUZZ || Ps.REFRACTED_BACKGROUND || Ps.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && Bs.push("blueNoiseSampler"), Ps.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && (Bs.push("sceneIrradianceSampler"), Bs.push("sceneDepthSampler"));
            for (const ss in this._samplersList) {
              const Ms = this._samplersList[ss];
              Bs.push(Ms.samplerName), os.push(Ms.samplerInfoName), os.push(Ms.samplerMatrixName)
            }(0, sM.pb)(os, Bs, !0);
            const Os = ["Material", "Scene", "Mesh"],
              is = {
                maxSimultaneousLights: this._maxSimultaneousLights,
                maxSimultaneousMorphTargets: Ps.NUM_MORPH_INFLUENCERS
              };
            if (this._eventInfo.fallbacks = Fs, this._eventInfo.fallbackRank = zs, this._eventInfo.defines = Ps, this._eventInfo.uniforms = os, this._eventInfo.attributes = Xs, this._eventInfo.samplers = Bs, this._eventInfo.uniformBuffersNames = Os, this._eventInfo.customCode = void 0, this._eventInfo.mesh = Ms, this._eventInfo.indexParameters = is, this._callbackPluginEventGeneric(128, this._eventInfo), OM.d.AddUniformsAndSamplers(os, Bs), hs.d.AddUniforms(os), hs.d.AddSamplers(Bs), (0, dM.c)(os), this._useVertexPulling) {
              const ss = qs?.geometry;
              ss && (this._vertexPullingMetadata = (0, oM.h)(ss), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ss, Ms) => {
                os.push(`vp_${Ms}_info`)
              })))
            } else this._vertexPullingMetadata = null;
            Vs.b && (Vs.b.PrepareUniforms(os, Ps), Vs.b.PrepareSamplers(Bs, Ps)), (0, sM.tb)({
              uniformsNames: os,
              uniformBuffersNames: Os,
              samplers: Bs,
              defines: Ps,
              maxSimultaneousLights: this._maxSimultaneousLights,
              shaderLanguage: this._shaderLanguage
            });
            const Ds = {};
            this.customShaderNameResolve && (ds = this.customShaderNameResolve(ds, os, Os, Bs, Ps, Xs, Ds));
            const ts = Ps.toString(),
              Gs = vs.createEffect(ds, {
                attributes: Xs,
                uniformsNames: os,
                uniformBuffersNames: Os,
                samplers: Bs,
                defines: ts,
                fallbacks: Fs,
                onCompiled: as,
                onError: Ys,
                indexParameters: is,
                processFinalCode: Ds.processFinalCode,
                processCodeAfterIncludes: this._eventInfo.customCode,
                multiTarget: Ps.PREPASS,
                shaderLanguage: this._shaderLanguage,
                extraInitializationsAsync: ss._ShaderLoader.getLoadCallback(this._shaderLanguage)
              }, vs);
            return this._eventInfo.customCode = void 0, Gs
          }
          _prepareDefines(Ms, qs, Ps) {
            let as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
            const gs = qs.hasThinInstances,
              vs = this.kN(),
              Fs = vs.hB();
            (0, sM.X)(vs, Ms, Ps, !0, this._maxSimultaneousLights, this._disableLighting), Ps._needNormals = !0, (0, sM.db)(vs, Ps);
            const zs = this.needAlphaBlendingForMesh(Ms) && this.kN().useOrderIndependentTransparency;
            if ((0, sM.lb)(vs, Ps, this.canRenderToMRT && !zs), (0, sM.hb)(vs, Ps, zs), OM.d.PrepareDefines(Fs.currentRenderPassId, Ms, Ps), Ps._areTexturesDirty) {
              Ps._needUVs = !1;
              for (let ss = 1; ss <= 6; ++ss) Ps["MAINUV" + ss] = !1;
              if (vs.texturesEnabled) {
                for (const qs in this._samplersList) {
                  const ss = this._samplersList[qs];
                  ss.value ? ((0, sM._)(ss.value, Ps, ss.textureDefine), Ps[ss.textureDefine + "_GAMMA"] = ss.value.gammaSpace) : Ps[ss.textureDefine] = !1
                }
                const ss = this._getRadianceTexture(),
                  Ms = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || Fs.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
                if ((0, sM.U)(vs, ss, Ps, this.realTimeFiltering, this.realTimeFilteringQuality, !Ms), this._baseMetalnessTexture && (Ps.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed), Ps.SPECULAR_WEIGHT_IN_ALPHA = this._useSpecularWeightFromAlpha, Ps.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = this._useSpecularWeightFromSpecularColorTexture, Ps.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useSpecularRoughnessAnisotropyFromTangentTexture, Ps.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useCoatRoughnessAnisotropyFromTangentTexture, Ps.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = this._useCoatRoughnessFromGreenChannel, Ps.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = this._useRoughnessFromMetallicTextureGreen, Ps.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = this._useFuzzRoughnessFromTextureAlpha, Ps.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = this._useSubsurfaceWeightFromTextureAlpha, Ps.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = this._useMetallicFromMetallicTextureBlue, Ps.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = this._useThinFilmThicknessFromTextureGreen, Ps.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = this._useGeometryThicknessFromGreenChannel, this.geometryNormalTexture ? (this._useParallax && this.baseColorTexture && rs.e.DiffuseTextureEnabled ? (Ps.PARALLAX = !0, Ps.PARALLAX_RHS = vs.useRightHandedSystem, Ps.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : Ps.PARALLAX = !1, Ps.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (Ps.PARALLAX = !1, Ps.PARALLAX_RHS = !1, Ps.PARALLAXOCCLUSION = !1, Ps.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && rs.e.ReflectionTextureEnabled ? (Ps.ENVIRONMENTBRDF = !0, Ps.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (Ps.ENVIRONMENTBRDF = !1, Ps.ENVIRONMENTBRDF_RGBD = !1), this._environmentFuzzBRDFTexture ? Ps.FUZZENVIRONMENTBRDF = !0 : Ps.FUZZENVIRONMENTBRDF = !1, this.hasTransparency) {
                  Ps.REFRACTED_BACKGROUND = !!this._backgroundRefractionTexture && rs.e.RefractionTextureEnabled, Ps.REFRACTION_HIGH_QUALITY_BLUR = this._refractionHighQualityBlur, Ps.REFRACTED_LIGHTS = !0;
                  const ss = this._getRadianceTexture();
                  ss ? (Ps.REFRACTED_ENVIRONMENT = rs.e.RefractionTextureEnabled, Ps.REFRACTED_ENVIRONMENT_OPPOSITEZ = this.kN().useRightHandedSystem ? !ss.invertZ : ss.invertZ, Ps.REFRACTED_ENVIRONMENT_LOCAL_CUBE = ss.isCube && ss.boundingBoxSize) : Ps.REFRACTED_ENVIRONMENT = !1
                } else Ps.REFRACTED_BACKGROUND = !1, Ps.REFRACTED_LIGHTS = !1, Ps.REFRACTED_ENVIRONMENT = !1;
                this._shouldUseAlphaFromBaseColorTexture() ? Ps.ALPHA_FROM_BASE_COLOR_TEXTURE = !0 : Ps.ALPHA_FROM_BASE_COLOR_TEXTURE = !1
              }
              this._lightFalloff === Ys.b.LIGHTFALLOFF_STANDARD ? (Ps.USEPHYSICALLIGHTFALLOFF = !1, Ps.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === Ys.b.LIGHTFALLOFF_GLTF ? (Ps.USEPHYSICALLIGHTFALLOFF = !1, Ps.USEGLTFLIGHTFALLOFF = !0) : (Ps.USEPHYSICALLIGHTFALLOFF = !0, Ps.USEGLTFLIGHTFALLOFF = !1), !this.backFaceCulling && this._twoSidedLighting ? Ps.TWOSIDEDLIGHTING = !0 : Ps.TWOSIDEDLIGHTING = !1, Ps.MIRRORED = !!vs._mirroredCameraPosition, Ps.SPECULARAA = Fs.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
            }(Ps._areTexturesDirty || Ps._areMiscDirty) && (Ps.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, Ps.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, Ps.ALPHABLEND = this.needAlphaBlendingForMesh(Ms)), Ps._areTexturesDirty && (Ps.TEXTURE_REPETITION_MODE = Fs.version > 1 || Fs.isWebGPU ? this.textureRepetitionMode : 0), Ps._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(Ps), Ps.FORCENORMALFORWARD = this._forceNormalForward, Ps.RADIANCEOCCLUSION = this._useRadianceOcclusion, Ps.HORIZONOCCLUSION = this._useHorizonOcclusion, (this.specularRoughnessAnisotropy > 0 || this.coatRoughnessAnisotropy > 0) && ss._noiseTextures[vs.uniqueId] && rs.e.ReflectionTextureEnabled ? (Ps.ANISOTROPIC = !0, Ms.isVerticesDataPresent(fs.g.TangentKind) || (Ps._needUVs = !0, Ps.MAINUV1 = !0), this._useGltfStyleAnisotropy && (Ps.USE_GLTF_STYLE_ANISOTROPY = !0), Ps.ANISOTROPIC_BASE = this.specularRoughnessAnisotropy > 0, Ps.ANISOTROPIC_COAT = this.coatRoughnessAnisotropy > 0) : (Ps.ANISOTROPIC = !1, Ps.USE_GLTF_STYLE_ANISOTROPY = !1, Ps.ANISOTROPIC_BASE = !1, Ps.ANISOTROPIC_COAT = !1), Ps.THIN_FILM = this.thinFilmWeight > 0, Ps.IRIDESCENCE = this.thinFilmWeight > 0, Ps.DISPERSION = this.transmissionDispersionScale > 0, Ps.SCATTERING = this.hasScattering;
            if (Ps.SSS_SAMPLE_COUNT = [8, 16, 32][this._sssQuality] ?? 16, Ps.TRANSMISSION_SLAB = this.transmissionWeight > 0, Ps.TRANSMISSION_SLAB_VOLUME = this.transmissionWeight > 0 && this.transmissionDepth > 0, Ps.SUBSURFACE_SLAB = this.subsurfaceWeight > 0, !Ps.PREPASS && (Ps.SUBSURFACE_SLAB || Ps.TRANSMISSION_SLAB_VOLUME)) {
              let ss = !1;
              if (!this.sssIrradianceTexture && vs.geometryBufferRenderer) {
                const Ms = vs.geometryBufferRenderer.getTextureIndex(yM.IRRADIANCE_TEXTURE_TYPE);
                this.sssIrradianceTexture = vs.geometryBufferRenderer.getGBuffer().textures[Ms], ss = !0
              }
              if (!this.sssDepthTexture && vs.geometryBufferRenderer) {
                const Ms = vs.geometryBufferRenderer.getTextureIndex(yM.SCREENSPACE_DEPTH_TEXTURE_TYPE);
                this.sssDepthTexture = vs.geometryBufferRenderer.getGBuffer().textures[Ms], ss = !0
              }
              this.sssIrradianceTexture && this.sssDepthTexture && (Ps.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !0, ss && (Ps.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !0))
            }
            Ps.FUZZ = this.fuzzWeight > 0 && rs.e.ReflectionTextureEnabled, Ps.GEOMETRY_THIN_WALLED = 0 != this.geometryThinWalled, Ps.FUZZ ? (Ms.isVerticesDataPresent(fs.g.TangentKind) || (Ps._needUVs = !0, Ps.MAINUV1 = !0), this._environmentFuzzBRDFTexture = Ls(this.kN()), Ps.FUZZ_IBL_SAMPLES = this.fuzzSampleNumber) : (this._environmentFuzzBRDFTexture = null, Ps.FUZZENVIRONMENTBRDF = !1, Ps.FUZZ_IBL_SAMPLES = 0), Ps._areMiscDirty && ((0, sM.cb)(Ms, vs, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(Ms), Ps, this._applyDecalMapAfterDetailMap, this._useVertexPulling, qs, this._isVertexOutputInvariant), Ps.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !Ms.isVerticesDataPresent(fs.g.NormalKind), Ps.DEBUGMODE = this._debugMode), (0, sM.R)(vs, Fs, this, Ps, !!as, bs, gs), this._eventInfo.defines = Ps, this._eventInfo.mesh = Ms, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, sM.P)(Ms, Ps, !0, !0, !0, this._transparencyMode !== Ys.b.MATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
          }
        }, Ms = new WeakMap, Ps = new WeakMap, as = new WeakMap, bs = new WeakMap, gs = new WeakMap, vs = new WeakMap, Fs = new WeakMap, zs = new WeakMap, Xs = new WeakMap, ds = new WeakMap, os = new WeakMap, Bs = new WeakMap, Os = new WeakMap, is = new WeakMap, Ds = new WeakMap, ts = new WeakMap, Gs = new WeakMap, Zs = new WeakMap, Us = new WeakMap, Qs = new WeakMap, Ws = new WeakMap, Es = new WeakMap, ns = new WeakMap, Is = new WeakMap, ks = new WeakMap, xs = new WeakMap, ls = new WeakMap, Rs = new WeakMap, ys = new WeakMap, Cs = new WeakMap, es = new WeakMap, us = new WeakMap, ws = new WeakMap, MM = new WeakMap, qM = new WeakMap, PM = new WeakMap, aM = new WeakMap, YM = new WeakMap, bM = new WeakMap, gM = new WeakMap, vM = new WeakMap, FM = new WeakMap, zM = new WeakMap, XM = new WeakMap, JM = new WeakMap, iM = new WeakMap, DM = new WeakMap, tM = new WeakMap, GM = new WeakMap, ZM = new WeakMap, UM = new WeakMap, QM = new WeakMap, WM = new WeakMap, SM = new WeakMap, pM = new WeakMap, HM = new WeakMap, KM = new WeakMap, nM = new WeakMap, IM = new WeakMap, kM = new WeakMap, xM = new WeakMap, LM = new WeakMap, TM = new WeakMap, lM = new WeakMap, AM = new WeakMap, fM = new WeakMap, RM = new WeakMap, CM = new WeakMap, hM = new WeakMap, wM = new WeakMap, rM = new WeakMap, sq = new WeakMap, Mq = new WeakMap, qq = new WeakMap, Pq = new WeakMap, aq = new WeakMap, Yq = new WeakMap, bq = new WeakMap, gq = new WeakMap, vq = new WeakMap, Fq = new WeakMap, zq = new WeakMap, Xq = new WeakMap, dq = new WeakMap, oq = new WeakMap, Bq = new WeakMap, Oq = new WeakMap, Jq = new WeakMap, iq = new WeakMap, Dq = new WeakMap, tq = new WeakMap, Gq = new WeakMap, Zq = new WeakMap, Uq = new WeakMap, Qq = new WeakMap, Wq = new WeakMap, Eq = new WeakMap, cq = new WeakMap, Sq = new WeakMap, pq = new WeakMap, Hq = new WeakMap, Kq = new WeakMap, (() => {
          const Ms = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ia[Symbol.metadata] ?? null) : void 0;
          nq = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], Iq = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], kq = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], xq = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], Lq = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], Tq = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], lq = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], Aq = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], fq = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], Rq = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], yq = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], Cq = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], eq = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], hq = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], Nq = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], uq = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], Vq = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], wq = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], rq = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], jq = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], mq = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], sP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], MP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], qP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], PP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], aP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], YP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], bP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], gP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], vP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], FP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], zP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], XP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], dP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], oP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], BP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], OP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], JP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], iP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], DP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], tP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], GP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], ZP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], UP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], QP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], WP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], EP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], cP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], SP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], pP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], HP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], KP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], nP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], IP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], kP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], xP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], LP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], TP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], lP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], AP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], fP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], RP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], yP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], CP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], eP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], hP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], NP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], uP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], VP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], wP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], rP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], jP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], mP = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], sa = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], Ma = [(0, Ss.c)("_markAllSubMeshesAsTexturesDirty")], qa = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Pa = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], aa = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Ya = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], ba = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], ga = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], va = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Fa = [(0, Ss.M)()], za = [(0, Ss.M)()], Xa = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], da = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], oa = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Ba = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Oa = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsLightsDirty")], Ja = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], ia = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsLightsDirty")], Da = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], ta = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Ga = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Za = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Ua = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Qa = [(0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Wa = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Ea = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], ca = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Sa = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], pa = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsMiscDirty")], Ha = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsMiscDirty")], Ka = [(0, Ss.g)("_markAllSubMeshesAsMiscDirty")], na = [(0, Ss.M)()], (0, cs.i)(ss, null, nq, {
            kind: "accessor",
            name: "baseWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseWeight" in ss,
              get: ss => ss.baseWeight,
              set: (ss, Ms) => {
                ss.baseWeight = Ms
              }
            },
            metadata: Ms
          }, xa, La), (0, cs.i)(ss, null, Iq, {
            kind: "accessor",
            name: "baseWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseWeightTexture" in ss,
              get: ss => ss.baseWeightTexture,
              set: (ss, Ms) => {
                ss.baseWeightTexture = Ms
              }
            },
            metadata: Ms
          }, Ta, la), (0, cs.i)(ss, null, kq, {
            kind: "accessor",
            name: "baseColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseColor" in ss,
              get: ss => ss.baseColor,
              set: (ss, Ms) => {
                ss.baseColor = Ms
              }
            },
            metadata: Ms
          }, Aa, fa), (0, cs.i)(ss, null, xq, {
            kind: "accessor",
            name: "baseColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseColorTexture" in ss,
              get: ss => ss.baseColorTexture,
              set: (ss, Ms) => {
                ss.baseColorTexture = Ms
              }
            },
            metadata: Ms
          }, Ra, ya), (0, cs.i)(ss, null, Lq, {
            kind: "accessor",
            name: "baseDiffuseRoughness",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseDiffuseRoughness" in ss,
              get: ss => ss.baseDiffuseRoughness,
              set: (ss, Ms) => {
                ss.baseDiffuseRoughness = Ms
              }
            },
            metadata: Ms
          }, Ca, ea), (0, cs.i)(ss, null, Tq, {
            kind: "accessor",
            name: "baseDiffuseRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseDiffuseRoughnessTexture" in ss,
              get: ss => ss.baseDiffuseRoughnessTexture,
              set: (ss, Ms) => {
                ss.baseDiffuseRoughnessTexture = Ms
              }
            },
            metadata: Ms
          }, ha, Na), (0, cs.i)(ss, null, lq, {
            kind: "accessor",
            name: "baseMetalness",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseMetalness" in ss,
              get: ss => ss.baseMetalness,
              set: (ss, Ms) => {
                ss.baseMetalness = Ms
              }
            },
            metadata: Ms
          }, ua, Va), (0, cs.i)(ss, null, Aq, {
            kind: "accessor",
            name: "baseMetalnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseMetalnessTexture" in ss,
              get: ss => ss.baseMetalnessTexture,
              set: (ss, Ms) => {
                ss.baseMetalnessTexture = Ms
              }
            },
            metadata: Ms
          }, wa, ra), (0, cs.i)(ss, null, fq, {
            kind: "accessor",
            name: "specularWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularWeight" in ss,
              get: ss => ss.specularWeight,
              set: (ss, Ms) => {
                ss.specularWeight = Ms
              }
            },
            metadata: Ms
          }, ja, ma), (0, cs.i)(ss, null, Rq, {
            kind: "accessor",
            name: "specularWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularWeightTexture" in ss,
              get: ss => ss.specularWeightTexture,
              set: (ss, Ms) => {
                ss.specularWeightTexture = Ms
              }
            },
            metadata: Ms
          }, sY, MY), (0, cs.i)(ss, null, yq, {
            kind: "accessor",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularColor" in ss,
              get: ss => ss.specularColor,
              set: (ss, Ms) => {
                ss.specularColor = Ms
              }
            },
            metadata: Ms
          }, qY, PY), (0, cs.i)(ss, null, Cq, {
            kind: "accessor",
            name: "specularColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularColorTexture" in ss,
              get: ss => ss.specularColorTexture,
              set: (ss, Ms) => {
                ss.specularColorTexture = Ms
              }
            },
            metadata: Ms
          }, aY, YY), (0, cs.i)(ss, null, eq, {
            kind: "accessor",
            name: "specularRoughness",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularRoughness" in ss,
              get: ss => ss.specularRoughness,
              set: (ss, Ms) => {
                ss.specularRoughness = Ms
              }
            },
            metadata: Ms
          }, bY, gY), (0, cs.i)(ss, null, hq, {
            kind: "accessor",
            name: "specularRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularRoughnessTexture" in ss,
              get: ss => ss.specularRoughnessTexture,
              set: (ss, Ms) => {
                ss.specularRoughnessTexture = Ms
              }
            },
            metadata: Ms
          }, vY, FY), (0, cs.i)(ss, null, Nq, {
            kind: "accessor",
            name: "specularRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularRoughnessAnisotropy" in ss,
              get: ss => ss.specularRoughnessAnisotropy,
              set: (ss, Ms) => {
                ss.specularRoughnessAnisotropy = Ms
              }
            },
            metadata: Ms
          }, zY, XY), (0, cs.i)(ss, null, uq, {
            kind: "accessor",
            name: "specularRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularRoughnessAnisotropyTexture" in ss,
              get: ss => ss.specularRoughnessAnisotropyTexture,
              set: (ss, Ms) => {
                ss.specularRoughnessAnisotropyTexture = Ms
              }
            },
            metadata: Ms
          }, dY, oY), (0, cs.i)(ss, null, Vq, {
            kind: "accessor",
            name: "specularIor",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularIor" in ss,
              get: ss => ss.specularIor,
              set: (ss, Ms) => {
                ss.specularIor = Ms
              }
            },
            metadata: Ms
          }, BY, OY), (0, cs.i)(ss, null, wq, {
            kind: "accessor",
            name: "transmissionWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionWeight" in ss,
              get: ss => ss.transmissionWeight,
              set: (ss, Ms) => {
                ss.transmissionWeight = Ms
              }
            },
            metadata: Ms
          }, JY, iY), (0, cs.i)(ss, null, rq, {
            kind: "accessor",
            name: "transmissionWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionWeightTexture" in ss,
              get: ss => ss.transmissionWeightTexture,
              set: (ss, Ms) => {
                ss.transmissionWeightTexture = Ms
              }
            },
            metadata: Ms
          }, DY, tY), (0, cs.i)(ss, null, jq, {
            kind: "accessor",
            name: "transmissionColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionColor" in ss,
              get: ss => ss.transmissionColor,
              set: (ss, Ms) => {
                ss.transmissionColor = Ms
              }
            },
            metadata: Ms
          }, GY, ZY), (0, cs.i)(ss, null, mq, {
            kind: "accessor",
            name: "transmissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionColorTexture" in ss,
              get: ss => ss.transmissionColorTexture,
              set: (ss, Ms) => {
                ss.transmissionColorTexture = Ms
              }
            },
            metadata: Ms
          }, UY, QY), (0, cs.i)(ss, null, sP, {
            kind: "accessor",
            name: "transmissionDepth",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionDepth" in ss,
              get: ss => ss.transmissionDepth,
              set: (ss, Ms) => {
                ss.transmissionDepth = Ms
              }
            },
            metadata: Ms
          }, WY, EY), (0, cs.i)(ss, null, MP, {
            kind: "accessor",
            name: "transmissionDepthTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionDepthTexture" in ss,
              get: ss => ss.transmissionDepthTexture,
              set: (ss, Ms) => {
                ss.transmissionDepthTexture = Ms
              }
            },
            metadata: Ms
          }, cY, SY), (0, cs.i)(ss, null, qP, {
            kind: "accessor",
            name: "transmissionScatter",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionScatter" in ss,
              get: ss => ss.transmissionScatter,
              set: (ss, Ms) => {
                ss.transmissionScatter = Ms
              }
            },
            metadata: Ms
          }, pY, HY), (0, cs.i)(ss, null, PP, {
            kind: "accessor",
            name: "transmissionScatterTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionScatterTexture" in ss,
              get: ss => ss.transmissionScatterTexture,
              set: (ss, Ms) => {
                ss.transmissionScatterTexture = Ms
              }
            },
            metadata: Ms
          }, KY, nY), (0, cs.i)(ss, null, aP, {
            kind: "accessor",
            name: "transmissionScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionScatterAnisotropy" in ss,
              get: ss => ss.transmissionScatterAnisotropy,
              set: (ss, Ms) => {
                ss.transmissionScatterAnisotropy = Ms
              }
            },
            metadata: Ms
          }, IY, kY), (0, cs.i)(ss, null, YP, {
            kind: "accessor",
            name: "transmissionDispersionScale",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionDispersionScale" in ss,
              get: ss => ss.transmissionDispersionScale,
              set: (ss, Ms) => {
                ss.transmissionDispersionScale = Ms
              }
            },
            metadata: Ms
          }, xY, LY), (0, cs.i)(ss, null, bP, {
            kind: "accessor",
            name: "transmissionDispersionScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionDispersionScaleTexture" in ss,
              get: ss => ss.transmissionDispersionScaleTexture,
              set: (ss, Ms) => {
                ss.transmissionDispersionScaleTexture = Ms
              }
            },
            metadata: Ms
          }, TY, lY), (0, cs.i)(ss, null, gP, {
            kind: "accessor",
            name: "transmissionDispersionAbbeNumber",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionDispersionAbbeNumber" in ss,
              get: ss => ss.transmissionDispersionAbbeNumber,
              set: (ss, Ms) => {
                ss.transmissionDispersionAbbeNumber = Ms
              }
            },
            metadata: Ms
          }, AY, fY), (0, cs.i)(ss, null, vP, {
            kind: "accessor",
            name: "subsurfaceWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceWeight" in ss,
              get: ss => ss.subsurfaceWeight,
              set: (ss, Ms) => {
                ss.subsurfaceWeight = Ms
              }
            },
            metadata: Ms
          }, RY, yY), (0, cs.i)(ss, null, FP, {
            kind: "accessor",
            name: "subsurfaceWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceWeightTexture" in ss,
              get: ss => ss.subsurfaceWeightTexture,
              set: (ss, Ms) => {
                ss.subsurfaceWeightTexture = Ms
              }
            },
            metadata: Ms
          }, CY, eY), (0, cs.i)(ss, null, zP, {
            kind: "accessor",
            name: "subsurfaceColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceColor" in ss,
              get: ss => ss.subsurfaceColor,
              set: (ss, Ms) => {
                ss.subsurfaceColor = Ms
              }
            },
            metadata: Ms
          }, hY, NY), (0, cs.i)(ss, null, XP, {
            kind: "accessor",
            name: "subsurfaceColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceColorTexture" in ss,
              get: ss => ss.subsurfaceColorTexture,
              set: (ss, Ms) => {
                ss.subsurfaceColorTexture = Ms
              }
            },
            metadata: Ms
          }, uY, VY), (0, cs.i)(ss, null, dP, {
            kind: "accessor",
            name: "subsurfaceRadius",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceRadius" in ss,
              get: ss => ss.subsurfaceRadius,
              set: (ss, Ms) => {
                ss.subsurfaceRadius = Ms
              }
            },
            metadata: Ms
          }, wY, rY), (0, cs.i)(ss, null, oP, {
            kind: "accessor",
            name: "subsurfaceRadiusScale",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceRadiusScale" in ss,
              get: ss => ss.subsurfaceRadiusScale,
              set: (ss, Ms) => {
                ss.subsurfaceRadiusScale = Ms
              }
            },
            metadata: Ms
          }, jY, mY), (0, cs.i)(ss, null, BP, {
            kind: "accessor",
            name: "subsurfaceRadiusScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceRadiusScaleTexture" in ss,
              get: ss => ss.subsurfaceRadiusScaleTexture,
              set: (ss, Ms) => {
                ss.subsurfaceRadiusScaleTexture = Ms
              }
            },
            metadata: Ms
          }, sb, Mb), (0, cs.i)(ss, null, OP, {
            kind: "accessor",
            name: "subsurfaceScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceScatterAnisotropy" in ss,
              get: ss => ss.subsurfaceScatterAnisotropy,
              set: (ss, Ms) => {
                ss.subsurfaceScatterAnisotropy = Ms
              }
            },
            metadata: Ms
          }, qb, Pb), (0, cs.i)(ss, null, JP, {
            kind: "accessor",
            name: "coatWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatWeight" in ss,
              get: ss => ss.coatWeight,
              set: (ss, Ms) => {
                ss.coatWeight = Ms
              }
            },
            metadata: Ms
          }, ab, Yb), (0, cs.i)(ss, null, iP, {
            kind: "accessor",
            name: "coatWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatWeightTexture" in ss,
              get: ss => ss.coatWeightTexture,
              set: (ss, Ms) => {
                ss.coatWeightTexture = Ms
              }
            },
            metadata: Ms
          }, bb, gb), (0, cs.i)(ss, null, DP, {
            kind: "accessor",
            name: "coatColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatColor" in ss,
              get: ss => ss.coatColor,
              set: (ss, Ms) => {
                ss.coatColor = Ms
              }
            },
            metadata: Ms
          }, vb, Fb), (0, cs.i)(ss, null, tP, {
            kind: "accessor",
            name: "coatColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatColorTexture" in ss,
              get: ss => ss.coatColorTexture,
              set: (ss, Ms) => {
                ss.coatColorTexture = Ms
              }
            },
            metadata: Ms
          }, zb, Xb), (0, cs.i)(ss, null, GP, {
            kind: "accessor",
            name: "coatRoughness",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatRoughness" in ss,
              get: ss => ss.coatRoughness,
              set: (ss, Ms) => {
                ss.coatRoughness = Ms
              }
            },
            metadata: Ms
          }, db, ob), (0, cs.i)(ss, null, ZP, {
            kind: "accessor",
            name: "coatRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatRoughnessTexture" in ss,
              get: ss => ss.coatRoughnessTexture,
              set: (ss, Ms) => {
                ss.coatRoughnessTexture = Ms
              }
            },
            metadata: Ms
          }, Bb, Ob), (0, cs.i)(ss, null, UP, {
            kind: "accessor",
            name: "coatRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatRoughnessAnisotropy" in ss,
              get: ss => ss.coatRoughnessAnisotropy,
              set: (ss, Ms) => {
                ss.coatRoughnessAnisotropy = Ms
              }
            },
            metadata: Ms
          }, Jb, ib), (0, cs.i)(ss, null, QP, {
            kind: "accessor",
            name: "coatRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatRoughnessAnisotropyTexture" in ss,
              get: ss => ss.coatRoughnessAnisotropyTexture,
              set: (ss, Ms) => {
                ss.coatRoughnessAnisotropyTexture = Ms
              }
            },
            metadata: Ms
          }, Db, tb), (0, cs.i)(ss, null, WP, {
            kind: "accessor",
            name: "coatIor",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatIor" in ss,
              get: ss => ss.coatIor,
              set: (ss, Ms) => {
                ss.coatIor = Ms
              }
            },
            metadata: Ms
          }, Gb, Zb), (0, cs.i)(ss, null, EP, {
            kind: "accessor",
            name: "coatDarkening",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatDarkening" in ss,
              get: ss => ss.coatDarkening,
              set: (ss, Ms) => {
                ss.coatDarkening = Ms
              }
            },
            metadata: Ms
          }, Ub, Qb), (0, cs.i)(ss, null, cP, {
            kind: "accessor",
            name: "coatDarkeningTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatDarkeningTexture" in ss,
              get: ss => ss.coatDarkeningTexture,
              set: (ss, Ms) => {
                ss.coatDarkeningTexture = Ms
              }
            },
            metadata: Ms
          }, Wb, Eb), (0, cs.i)(ss, null, SP, {
            kind: "accessor",
            name: "fuzzWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "fuzzWeight" in ss,
              get: ss => ss.fuzzWeight,
              set: (ss, Ms) => {
                ss.fuzzWeight = Ms
              }
            },
            metadata: Ms
          }, cb, Sb), (0, cs.i)(ss, null, pP, {
            kind: "accessor",
            name: "fuzzWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "fuzzWeightTexture" in ss,
              get: ss => ss.fuzzWeightTexture,
              set: (ss, Ms) => {
                ss.fuzzWeightTexture = Ms
              }
            },
            metadata: Ms
          }, pb, Hb), (0, cs.i)(ss, null, HP, {
            kind: "accessor",
            name: "fuzzColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "fuzzColor" in ss,
              get: ss => ss.fuzzColor,
              set: (ss, Ms) => {
                ss.fuzzColor = Ms
              }
            },
            metadata: Ms
          }, Kb, nb), (0, cs.i)(ss, null, KP, {
            kind: "accessor",
            name: "fuzzColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "fuzzColorTexture" in ss,
              get: ss => ss.fuzzColorTexture,
              set: (ss, Ms) => {
                ss.fuzzColorTexture = Ms
              }
            },
            metadata: Ms
          }, Ib, kb), (0, cs.i)(ss, null, nP, {
            kind: "accessor",
            name: "fuzzRoughness",
            static: !1,
            private: !1,
            access: {
              has: ss => "fuzzRoughness" in ss,
              get: ss => ss.fuzzRoughness,
              set: (ss, Ms) => {
                ss.fuzzRoughness = Ms
              }
            },
            metadata: Ms
          }, xb, Lb), (0, cs.i)(ss, null, IP, {
            kind: "accessor",
            name: "fuzzRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "fuzzRoughnessTexture" in ss,
              get: ss => ss.fuzzRoughnessTexture,
              set: (ss, Ms) => {
                ss.fuzzRoughnessTexture = Ms
              }
            },
            metadata: Ms
          }, Tb, lb), (0, cs.i)(ss, null, kP, {
            kind: "accessor",
            name: "geometryThinWalled",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryThinWalled" in ss,
              get: ss => ss.geometryThinWalled,
              set: (ss, Ms) => {
                ss.geometryThinWalled = Ms
              }
            },
            metadata: Ms
          }, Ab, fb), (0, cs.i)(ss, null, xP, {
            kind: "accessor",
            name: "geometryNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryNormalTexture" in ss,
              get: ss => ss.geometryNormalTexture,
              set: (ss, Ms) => {
                ss.geometryNormalTexture = Ms
              }
            },
            metadata: Ms
          }, Rb, yb), (0, cs.i)(ss, null, LP, {
            kind: "accessor",
            name: "geometryTangent",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryTangent" in ss,
              get: ss => ss.geometryTangent,
              set: (ss, Ms) => {
                ss.geometryTangent = Ms
              }
            },
            metadata: Ms
          }, Cb, eb), (0, cs.i)(ss, null, TP, {
            kind: "accessor",
            name: "geometryTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryTangentTexture" in ss,
              get: ss => ss.geometryTangentTexture,
              set: (ss, Ms) => {
                ss.geometryTangentTexture = Ms
              }
            },
            metadata: Ms
          }, hb, Nb), (0, cs.i)(ss, null, lP, {
            kind: "accessor",
            name: "geometryCoatNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryCoatNormalTexture" in ss,
              get: ss => ss.geometryCoatNormalTexture,
              set: (ss, Ms) => {
                ss.geometryCoatNormalTexture = Ms
              }
            },
            metadata: Ms
          }, ub, Vb), (0, cs.i)(ss, null, AP, {
            kind: "accessor",
            name: "geometryCoatTangent",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryCoatTangent" in ss,
              get: ss => ss.geometryCoatTangent,
              set: (ss, Ms) => {
                ss.geometryCoatTangent = Ms
              }
            },
            metadata: Ms
          }, wb, rb), (0, cs.i)(ss, null, fP, {
            kind: "accessor",
            name: "geometryCoatTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryCoatTangentTexture" in ss,
              get: ss => ss.geometryCoatTangentTexture,
              set: (ss, Ms) => {
                ss.geometryCoatTangentTexture = Ms
              }
            },
            metadata: Ms
          }, jb, mb), (0, cs.i)(ss, null, RP, {
            kind: "accessor",
            name: "geometryOpacity",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryOpacity" in ss,
              get: ss => ss.geometryOpacity,
              set: (ss, Ms) => {
                ss.geometryOpacity = Ms
              }
            },
            metadata: Ms
          }, sg, Mg), (0, cs.i)(ss, null, yP, {
            kind: "accessor",
            name: "geometryOpacityTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryOpacityTexture" in ss,
              get: ss => ss.geometryOpacityTexture,
              set: (ss, Ms) => {
                ss.geometryOpacityTexture = Ms
              }
            },
            metadata: Ms
          }, qg, Pg), (0, cs.i)(ss, null, CP, {
            kind: "accessor",
            name: "geometryThickness",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryThickness" in ss,
              get: ss => ss.geometryThickness,
              set: (ss, Ms) => {
                ss.geometryThickness = Ms
              }
            },
            metadata: Ms
          }, ag, Yg), (0, cs.i)(ss, null, eP, {
            kind: "accessor",
            name: "geometryThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryThicknessTexture" in ss,
              get: ss => ss.geometryThicknessTexture,
              set: (ss, Ms) => {
                ss.geometryThicknessTexture = Ms
              }
            },
            metadata: Ms
          }, bg, gg), (0, cs.i)(ss, null, hP, {
            kind: "accessor",
            name: "emissionLuminance",
            static: !1,
            private: !1,
            access: {
              has: ss => "emissionLuminance" in ss,
              get: ss => ss.emissionLuminance,
              set: (ss, Ms) => {
                ss.emissionLuminance = Ms
              }
            },
            metadata: Ms
          }, vg, Fg), (0, cs.i)(ss, null, NP, {
            kind: "accessor",
            name: "emissionColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "emissionColor" in ss,
              get: ss => ss.emissionColor,
              set: (ss, Ms) => {
                ss.emissionColor = Ms
              }
            },
            metadata: Ms
          }, zg, Xg), (0, cs.i)(ss, null, uP, {
            kind: "accessor",
            name: "emissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "emissionColorTexture" in ss,
              get: ss => ss.emissionColorTexture,
              set: (ss, Ms) => {
                ss.emissionColorTexture = Ms
              }
            },
            metadata: Ms
          }, dg, og), (0, cs.i)(ss, null, VP, {
            kind: "accessor",
            name: "thinFilmWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "thinFilmWeight" in ss,
              get: ss => ss.thinFilmWeight,
              set: (ss, Ms) => {
                ss.thinFilmWeight = Ms
              }
            },
            metadata: Ms
          }, Bg, Og), (0, cs.i)(ss, null, wP, {
            kind: "accessor",
            name: "thinFilmWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "thinFilmWeightTexture" in ss,
              get: ss => ss.thinFilmWeightTexture,
              set: (ss, Ms) => {
                ss.thinFilmWeightTexture = Ms
              }
            },
            metadata: Ms
          }, Jg, ig), (0, cs.i)(ss, null, rP, {
            kind: "accessor",
            name: "thinFilmThickness",
            static: !1,
            private: !1,
            access: {
              has: ss => "thinFilmThickness" in ss,
              get: ss => ss.thinFilmThickness,
              set: (ss, Ms) => {
                ss.thinFilmThickness = Ms
              }
            },
            metadata: Ms
          }, Dg, tg), (0, cs.i)(ss, null, jP, {
            kind: "accessor",
            name: "thinFilmThicknessMin",
            static: !1,
            private: !1,
            access: {
              has: ss => "thinFilmThicknessMin" in ss,
              get: ss => ss.thinFilmThicknessMin,
              set: (ss, Ms) => {
                ss.thinFilmThicknessMin = Ms
              }
            },
            metadata: Ms
          }, Gg, Zg), (0, cs.i)(ss, null, mP, {
            kind: "accessor",
            name: "thinFilmThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "thinFilmThicknessTexture" in ss,
              get: ss => ss.thinFilmThicknessTexture,
              set: (ss, Ms) => {
                ss.thinFilmThicknessTexture = Ms
              }
            },
            metadata: Ms
          }, Ug, Qg), (0, cs.i)(ss, null, sa, {
            kind: "accessor",
            name: "thinFilmIor",
            static: !1,
            private: !1,
            access: {
              has: ss => "thinFilmIor" in ss,
              get: ss => ss.thinFilmIor,
              set: (ss, Ms) => {
                ss.thinFilmIor = Ms
              }
            },
            metadata: Ms
          }, Wg, Eg), (0, cs.i)(ss, null, Ma, {
            kind: "accessor",
            name: "ambientOcclusionTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "ambientOcclusionTexture" in ss,
              get: ss => ss.ambientOcclusionTexture,
              set: (ss, Ms) => {
                ss.ambientOcclusionTexture = Ms
              }
            },
            metadata: Ms
          }, cg, Sg), (0, cs.i)(ss, null, qa, {
            kind: "accessor",
            name: "directIntensity",
            static: !1,
            private: !1,
            access: {
              has: ss => "directIntensity" in ss,
              get: ss => ss.directIntensity,
              set: (ss, Ms) => {
                ss.directIntensity = Ms
              }
            },
            metadata: Ms
          }, pg, Hg), (0, cs.i)(ss, null, Pa, {
            kind: "accessor",
            name: "environmentIntensity",
            static: !1,
            private: !1,
            access: {
              has: ss => "environmentIntensity" in ss,
              get: ss => ss.environmentIntensity,
              set: (ss, Ms) => {
                ss.environmentIntensity = Ms
              }
            },
            metadata: Ms
          }, Kg, ng), (0, cs.i)(ss, null, aa, {
            kind: "accessor",
            name: "useSpecularWeightFromTextureAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "useSpecularWeightFromTextureAlpha" in ss,
              get: ss => ss.useSpecularWeightFromTextureAlpha,
              set: (ss, Ms) => {
                ss.useSpecularWeightFromTextureAlpha = Ms
              }
            },
            metadata: Ms
          }, Ig, kg), (0, cs.i)(ss, null, Ya, {
            kind: "accessor",
            name: "forceAlphaTest",
            static: !1,
            private: !1,
            access: {
              has: ss => "forceAlphaTest" in ss,
              get: ss => ss.forceAlphaTest,
              set: (ss, Ms) => {
                ss.forceAlphaTest = Ms
              }
            },
            metadata: Ms
          }, xg, Lg), (0, cs.i)(ss, null, ba, {
            kind: "accessor",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: ss => "alphaCutOff" in ss,
              get: ss => ss.alphaCutOff,
              set: (ss, Ms) => {
                ss.alphaCutOff = Ms
              }
            },
            metadata: Ms
          }, Tg, lg), (0, cs.i)(ss, null, ga, {
            kind: "accessor",
            name: "useAmbientOcclusionFromMetallicTextureRed",
            static: !1,
            private: !1,
            access: {
              has: ss => "useAmbientOcclusionFromMetallicTextureRed" in ss,
              get: ss => ss.useAmbientOcclusionFromMetallicTextureRed,
              set: (ss, Ms) => {
                ss.useAmbientOcclusionFromMetallicTextureRed = Ms
              }
            },
            metadata: Ms
          }, Ag, fg), (0, cs.i)(ss, null, va, {
            kind: "accessor",
            name: "useAmbientInGrayScale",
            static: !1,
            private: !1,
            access: {
              has: ss => "useAmbientInGrayScale" in ss,
              get: ss => ss.useAmbientInGrayScale,
              set: (ss, Ms) => {
                ss.useAmbientInGrayScale = Ms
              }
            },
            metadata: Ms
          }, Rg, yg), (0, cs.i)(ss, null, Fa, {
            kind: "getter",
            name: "usePhysicalLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: ss => "usePhysicalLightFalloff" in ss,
              get: ss => ss.usePhysicalLightFalloff
            },
            metadata: Ms
          }, null, ka), (0, cs.i)(ss, null, za, {
            kind: "getter",
            name: "useGLTFLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: ss => "useGLTFLightFalloff" in ss,
              get: ss => ss.useGLTFLightFalloff
            },
            metadata: Ms
          }, null, ka), (0, cs.i)(ss, null, Xa, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: ss => "useObjectSpaceNormalMap" in ss,
              get: ss => ss.useObjectSpaceNormalMap,
              set: (ss, Ms) => {
                ss.useObjectSpaceNormalMap = Ms
              }
            },
            metadata: Ms
          }, Cg, eg), (0, cs.i)(ss, null, da, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: ss => "useParallax" in ss,
              get: ss => ss.useParallax,
              set: (ss, Ms) => {
                ss.useParallax = Ms
              }
            },
            metadata: Ms
          }, hg, Ng), (0, cs.i)(ss, null, oa, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ss => "useParallaxOcclusion" in ss,
              get: ss => ss.useParallaxOcclusion,
              set: (ss, Ms) => {
                ss.useParallaxOcclusion = Ms
              }
            },
            metadata: Ms
          }, ug, Vg), (0, cs.i)(ss, null, Ba, {
            kind: "accessor",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: ss => "parallaxScaleBias" in ss,
              get: ss => ss.parallaxScaleBias,
              set: (ss, Ms) => {
                ss.parallaxScaleBias = Ms
              }
            },
            metadata: Ms
          }, wg, rg), (0, cs.i)(ss, null, Oa, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: ss => "disableLighting" in ss,
              get: ss => ss.disableLighting,
              set: (ss, Ms) => {
                ss.disableLighting = Ms
              }
            },
            metadata: Ms
          }, jg, mg), (0, cs.i)(ss, null, Ja, {
            kind: "accessor",
            name: "forceIrradianceInFragment",
            static: !1,
            private: !1,
            access: {
              has: ss => "forceIrradianceInFragment" in ss,
              get: ss => ss.forceIrradianceInFragment,
              set: (ss, Ms) => {
                ss.forceIrradianceInFragment = Ms
              }
            },
            metadata: Ms
          }, sv, Mv), (0, cs.i)(ss, null, ia, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: ss => "maxSimultaneousLights" in ss,
              get: ss => ss.maxSimultaneousLights,
              set: (ss, Ms) => {
                ss.maxSimultaneousLights = Ms
              }
            },
            metadata: Ms
          }, qv, Pv), (0, cs.i)(ss, null, Da, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: ss => "invertNormalMapX" in ss,
              get: ss => ss.invertNormalMapX,
              set: (ss, Ms) => {
                ss.invertNormalMapX = Ms
              }
            },
            metadata: Ms
          }, av, Yv), (0, cs.i)(ss, null, ta, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: ss => "invertNormalMapY" in ss,
              get: ss => ss.invertNormalMapY,
              set: (ss, Ms) => {
                ss.invertNormalMapY = Ms
              }
            },
            metadata: Ms
          }, bv, gv), (0, cs.i)(ss, null, Ga, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: ss => "twoSidedLighting" in ss,
              get: ss => ss.twoSidedLighting,
              set: (ss, Ms) => {
                ss.twoSidedLighting = Ms
              }
            },
            metadata: Ms
          }, vv, Fv), (0, cs.i)(ss, null, Za, {
            kind: "accessor",
            name: "useAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: ss => "useAlphaFresnel" in ss,
              get: ss => ss.useAlphaFresnel,
              set: (ss, Ms) => {
                ss.useAlphaFresnel = Ms
              }
            },
            metadata: Ms
          }, zv, Xv), (0, cs.i)(ss, null, Ua, {
            kind: "accessor",
            name: "useLinearAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: ss => "useLinearAlphaFresnel" in ss,
              get: ss => ss.useLinearAlphaFresnel,
              set: (ss, Ms) => {
                ss.useLinearAlphaFresnel = Ms
              }
            },
            metadata: Ms
          }, dv, ov), (0, cs.i)(ss, null, Qa, {
            kind: "accessor",
            name: "environmentBRDFTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "environmentBRDFTexture" in ss,
              get: ss => ss.environmentBRDFTexture,
              set: (ss, Ms) => {
                ss.environmentBRDFTexture = Ms
              }
            },
            metadata: Ms
          }, Bv, Ov), (0, cs.i)(ss, null, Wa, {
            kind: "accessor",
            name: "forceNormalForward",
            static: !1,
            private: !1,
            access: {
              has: ss => "forceNormalForward" in ss,
              get: ss => ss.forceNormalForward,
              set: (ss, Ms) => {
                ss.forceNormalForward = Ms
              }
            },
            metadata: Ms
          }, Jv, iv), (0, cs.i)(ss, null, Ea, {
            kind: "accessor",
            name: "enableSpecularAntiAliasing",
            static: !1,
            private: !1,
            access: {
              has: ss => "enableSpecularAntiAliasing" in ss,
              get: ss => ss.enableSpecularAntiAliasing,
              set: (ss, Ms) => {
                ss.enableSpecularAntiAliasing = Ms
              }
            },
            metadata: Ms
          }, Dv, tv), (0, cs.i)(ss, null, ca, {
            kind: "accessor",
            name: "useHorizonOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ss => "useHorizonOcclusion" in ss,
              get: ss => ss.useHorizonOcclusion,
              set: (ss, Ms) => {
                ss.useHorizonOcclusion = Ms
              }
            },
            metadata: Ms
          }, Gv, Zv), (0, cs.i)(ss, null, Sa, {
            kind: "accessor",
            name: "useRadianceOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ss => "useRadianceOcclusion" in ss,
              get: ss => ss.useRadianceOcclusion,
              set: (ss, Ms) => {
                ss.useRadianceOcclusion = Ms
              }
            },
            metadata: Ms
          }, Uv, Qv), (0, cs.i)(ss, null, pa, {
            kind: "accessor",
            name: "unlit",
            static: !1,
            private: !1,
            access: {
              has: ss => "unlit" in ss,
              get: ss => ss.unlit,
              set: (ss, Ms) => {
                ss.unlit = Ms
              }
            },
            metadata: Ms
          }, Wv, Ev), (0, cs.i)(ss, null, Ha, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: ss => "applyDecalMapAfterDetailMap" in ss,
              get: ss => ss.applyDecalMapAfterDetailMap,
              set: (ss, Ms) => {
                ss.applyDecalMapAfterDetailMap = Ms
              }
            },
            metadata: Ms
          }, cv, Sv), (0, cs.i)(ss, null, Ka, {
            kind: "accessor",
            name: "debugMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "debugMode" in ss,
              get: ss => ss.debugMode,
              set: (ss, Ms) => {
                ss.debugMode = Ms
              }
            },
            metadata: Ms
          }, pv, Hv), (0, cs.i)(ss, null, na, {
            kind: "getter",
            name: "transparencyMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "transparencyMode" in ss,
              get: ss => ss.transparencyMode
            },
            metadata: Ms
          }, null, ka), Ms && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ms
          })
        })(), ss.SSS_QUALITY_LOW = 0, ss.SSS_QUALITY_MEDIUM = 1, ss.SSS_QUALITY_HIGH = 2, ss._noiseTextures = {}, ss.ForceGLSL = !1, ss._ShaderLoader = new BM.c((() => [Promise.all([qs.e(669), qs.e(733)]).then((() => qs(67736))), Promise.all([qs.e(674), qs.e(670), qs.e(732), qs.e(737)]).then((() => qs(67743)))]), (() => [Promise.all([qs.e(688), qs.e(690), qs.e(736)]).then((() => qs(67785))), Promise.all([qs.e(688), qs.e(691), qs.e(735), qs.e(738)]).then((() => qs(67800)))])), ss
      })(),
      Mq = !1;
    Mq || (Mq = !0, (0, Vs.d)(), (0, CM.e)("BABYLON.OpenPBRMaterial", sq));
    var qq = qs(40093);
    class Pq {
      constructor(ss) {
        this.name = LM.d.NAME_PROCEDURALTEXTURE, this.mO = ss
      }
      register() {
        this.mO._beforeClearStage.registerStep(LM.d.STEP_BEFORECLEAR_PROCEDURALTEXTURE, this, this._beforeClear)
      }
      rebuild() {}
      dispose() {}
      _beforeClear() {
        if (this.mO.proceduralTexturesEnabled) {
          cM.j.StartPerformanceCounter("Procedural textures", this.mO.proceduralTextures.length > 0);
          for (let ss = 0; ss < this.mO.proceduralTextures.length; ss++) {
            const Ms = this.mO.proceduralTextures[ss];
            Ms._shouldRender() && Ms.render()
          }
          cM.j.EndPerformanceCounter("Procedural textures", this.mO.proceduralTextures.length > 0)
        }
      }
    }
    var aq = qs(43863);
    let Yq = (() => {
      var ss;
      let Ms, Ps, as, bs, gs, vs = Ks.e,
        Fs = [],
        zs = [],
        Xs = [],
        ds = [],
        os = [],
        Bs = [],
        is = [],
        Ds = [],
        ts = [];
      return ss = class extends vs {
        get shaderLanguage() {
          return this._shaderLanguage
        }
        constructor(ss, Ms, qs, Ps) {
          let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            Ys = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            bs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
            gs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          super(null, Ps, !Ys), this.isEnabled = ((0, cs.m)(this, Fs), (0, cs.m)(this, zs, !0)), this.autoClear = ((0, cs.m)(this, Xs), (0, cs.m)(this, ds, !0)), this.onGenerated = (0, cs.m)(this, os), this.onGeneratedObservable = new qq.d, this.onBeforeGenerationObservable = new qq.d, this.nodeMaterialSource = null, this.defines = "", this._generateMipMaps = (0, cs.m)(this, Bs, void 0), this._drawWrapper = (0, cs.m)(this, is), this._textures = {}, this._size = (0, cs.m)(this, Ds, void 0), this._textureType = (0, cs.m)(this, ts), this._currentRefreshId = -1, this._frameId = -1, this._refreshRate = 1, this._vertexBuffers = {}, this._uniforms = new Array, this._samplers = new Array, this._floats = {}, this._ints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors4 = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._matrices = {}, this._fallbackTextureUsed = !1, this._cachedDefines = null, this._contentUpdateId = -1, this._rtWrapper = null, null === as || as instanceof Ks.e ? (this._options = {}, this._fallbackTexture = as) : (this._options = as, this._fallbackTexture = as.fallbackTexture ?? null), this._shaderLanguage = this._options.shaderLanguage ?? 0;
          let vs = (Ps = this.kN() || Os.d.LastCreatedScene)._getComponent(LM.d.NAME_PROCEDURALTEXTURE);
          vs || (vs = new Pq(Ps), Ps.Ebs(vs)), this._options.skipSceneRegistration || Ps.proceduralTextures.push(this), this._fullEngine = Ps.hB(), this.name = ss, this.isRenderTarget = !0, this._size = Ms, this._textureType = gs, this._generateMipMaps = Ys, this._drawWrapper = new aq.c(this._fullEngine), this.setFragment(qs);
          const Gs = this._createRtWrapper(bs, Ms, Ys, gs);
          this._texture = Gs.texture;
          const Zs = [];
          Zs.push(1, 1), Zs.push(-1, 1), Zs.push(-1, -1), Zs.push(1, -1), this._vertexBuffers[fs.g.PositionKind] = new fs.g(this._fullEngine, Zs, fs.g.PositionKind, !1, !1, 2), this._createIndexBuffer()
        }
        _createRtWrapper(ss, Ms, qs, Ps) {
          return ss ? (this._rtWrapper = this._fullEngine.createRenderTargetCubeTexture(Ms, {
            generateMipMaps: qs,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: Ps,
            ...this._options
          }), this.setFloat("face", 0)) : (this._rtWrapper = this._fullEngine.createRenderTargetTexture(Ms, {
            generateMipMaps: qs,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: Ps,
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
            Ms = [];
          Ms.push(0), Ms.push(1), Ms.push(2), Ms.push(0), Ms.push(2), Ms.push(3), this._indexBuffer = ss.createIndexBuffer(Ms)
        }
        _rebuild() {
          const ss = this._vertexBuffers[fs.g.PositionKind];
          ss && ss._rebuild(), this._createIndexBuffer(), this.refreshRate === SM.d.REFRESHRATE_RENDER_ONCE && (this.refreshRate = SM.d.REFRESHRATE_RENDER_ONCE)
        }
        reset() {
          this._drawWrapper.effect?.dispose(), this._drawWrapper.effect = null, this._cachedDefines = null
        }
        _getDefines() {
          return this.defines
        }
        executeWhenReady(ss) {
          if (this.isReady()) return void ss(this);
          const Ms = this.getEffect();
          Ms && Ms.executeWhenCompiled((() => {
            ss(this)
          }))
        }
        isReady() {
          const ss = this._fullEngine;
          if (this.nodeMaterialSource) return this._drawWrapper.effect?.isReady() ?? !1;
          if (!this._fragment) return !1;
          if (this._fallbackTextureUsed) return !0;
          if (!this._texture) return !1;
          const Ms = this._getDefines();
          if (this._drawWrapper.effect && Ms === this._cachedDefines && this._drawWrapper.effect.isReady()) return !0;
          const Ps = {
            vertex: "procedural",
            fragmentElement: this._fragment.fragmentElement,
            fragmentSource: this._fragment.fragmentSource,
            fragment: "string" === typeof this._fragment ? this._fragment : void 0
          };
          return this._cachedDefines !== Ms && (this._cachedDefines = Ms, this._drawWrapper.effect = ss.createEffect(Ps, [fs.g.PositionKind], this._uniforms, this._samplers, Ms, void 0, void 0, (() => {
            this._rtWrapper?.dispose(), this._rtWrapper = this._texture = null, this._fallbackTexture && (this._texture = this._fallbackTexture._texture, this._texture && this._texture.incrementReferences()), this._fallbackTextureUsed = !0
          }), void 0, this._shaderLanguage, (async () => {
            this._options.extraInitializationsAsync ? 1 === this.shaderLanguage ? await Promise.all([qs.e(741).then((() => qs(67877))), this._options.extraInitializationsAsync()]) : await Promise.all([qs.e(742).then((() => qs(67880))), this._options.extraInitializationsAsync()]) : 1 === this.shaderLanguage ? await qs.e(741).then((() => qs(67877))) : await qs.e(742).then((() => qs(67880)))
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
        resize(ss, Ms) {
          if (this._fallbackTextureUsed || !this._rtWrapper || !this._texture) return;
          const qs = this._texture.isCube;
          this._rtWrapper.dispose();
          const Ps = this._createRtWrapper(qs, ss, Ms, this._textureType);
          this._texture = Ps.texture, this._size = ss, this._generateMipMaps = Ms
        }
        _checkUniform(ss) {
          -1 === this._uniforms.indexOf(ss) && this._uniforms.push(ss)
        }
        setTexture(ss, Ms) {
          return -1 === this._samplers.indexOf(ss) && this._samplers.push(ss), this._textures[ss] = Ms, this
        }
        setFloat(ss, Ms) {
          return this._checkUniform(ss), this._floats[ss] = Ms, this
        }
        setInt(ss, Ms) {
          return this._checkUniform(ss), this._ints[ss] = Ms, this
        }
        setFloats(ss, Ms) {
          return this._checkUniform(ss), this._floatsArrays[ss] = Ms, this
        }
        setColor3(ss, Ms) {
          return this._checkUniform(ss), this._colors3[ss] = Ms, this
        }
        setColor4(ss, Ms) {
          return this._checkUniform(ss), this._colors4[ss] = Ms, this
        }
        setVector2(ss, Ms) {
          return this._checkUniform(ss), this._vectors2[ss] = Ms, this
        }
        setVector3(ss, Ms) {
          return this._checkUniform(ss), this._vectors3[ss] = Ms, this
        }
        setVector4(ss, Ms) {
          return this._checkUniform(ss), this._vectors4[ss] = Ms, this
        }
        setMatrix(ss, Ms) {
          return this._checkUniform(ss), this._matrices[ss] = Ms, this
        }
        render(ss) {
          const Ms = this.kN();
          if (!Ms) return;
          const qs = this._fullEngine;
          if (qs.enableEffect(this._drawWrapper), this.onBeforeGenerationObservable.notifyObservers(this), qs.setState(!1), !this.nodeMaterialSource) {
            for (const ss in this._textures) this._drawWrapper.effect.setTexture(ss, this._textures[ss]);
            for (const ss in this._ints) this._drawWrapper.effect.setInt(ss, this._ints[ss]);
            for (const ss in this._floats) this._drawWrapper.effect.setFloat(ss, this._floats[ss]);
            for (const ss in this._floatsArrays) this._drawWrapper.effect.setArray(ss, this._floatsArrays[ss]);
            for (const ss in this._colors3) this._drawWrapper.effect.setColor3(ss, this._colors3[ss]);
            for (const ss in this._colors4) {
              const Ms = this._colors4[ss];
              this._drawWrapper.effect.setFloat4(ss, Ms.r, Ms.g, Ms.b, Ms.a)
            }
            for (const ss in this._vectors2) this._drawWrapper.effect.setVector2(ss, this._vectors2[ss]);
            for (const ss in this._vectors3) this._drawWrapper.effect.setVector3(ss, this._vectors3[ss]);
            for (const ss in this._vectors4) this._drawWrapper.effect.setVector4(ss, this._vectors4[ss]);
            for (const ss in this._matrices) this._drawWrapper.effect.setMatrix(ss, this._matrices[ss])
          }
          if (!this._texture || !this._rtWrapper) return;
          qs._enableGPUDebugMarkers && qs._debugPushGroup?.(`procedural texture generation for ${this.name}`);
          const Ps = qs.currentViewport;
          if (this.isCube)
            for (let as = 0; as < 6; as++) qs.bindFramebuffer(this._rtWrapper, as, void 0, void 0, !0), qs.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._drawWrapper.effect.setFloat("face", as), this.autoClear && qs.clear(Ms.clearColor, !0, !1, !1), qs.drawElementsType(Ys.b.TriangleFillMode, 0, 6), qs.unBindFramebuffer(this._rtWrapper, !0);
          else {
            let ss = 1;
            this._rtWrapper.is3D ? ss = this._rtWrapper.depth : this._rtWrapper.is2DArray && (ss = this._rtWrapper.layers);
            for (let Ps = 0; Ps < ss; Ps++) {
              if (qs.bindFramebuffer(this._rtWrapper, 0, void 0, void 0, !0, 0, Ps), qs.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._rtWrapper.is3D || this._rtWrapper.is2DArray) {
                this._drawWrapper.effect?.setFloat("layer", 1 !== ss ? Ps / (ss - 1) : 0), this._drawWrapper.effect?.setInt("layerNum", Ps);
                for (const ss in this._textures) this._drawWrapper.effect.setTexture(ss, this._textures[ss])
              }
              this.autoClear && qs.clear(Ms.clearColor, !0, !1, !1), qs.drawElementsType(Ys.b.TriangleFillMode, 0, 6), qs.unBindFramebuffer(this._rtWrapper, !this._generateMipMaps)
            }
          }
          Ps && qs.setViewport(Ps), this.isCube && qs.generateMipMapsForCubemap(this._texture, !0), qs._enableGPUDebugMarkers && qs._debugPopGroup?.(), this.onGenerated && this.onGenerated(), this.onGeneratedObservable.notifyObservers(this)
        }
        clone() {
          const Ms = this.getSize(),
            qs = new ss(this.name, Ms.width, this._fragment, this.kN(), this._fallbackTexture, this._generateMipMaps);
          return qs.hasAlpha = this.hasAlpha, qs.level = this.level, qs.coordinatesMode = this.coordinatesMode, qs
        }
        dispose() {
          const ss = this.kN();
          if (!ss) return;
          const Ms = ss.proceduralTextures.indexOf(this);
          Ms >= 0 && ss.proceduralTextures.splice(Ms, 1);
          const qs = this._vertexBuffers[fs.g.PositionKind];
          qs && (qs.dispose(), this._vertexBuffers[fs.g.PositionKind] = null), this._indexBuffer && this._fullEngine._releaseBuffer(this._indexBuffer) && (this._indexBuffer = null), this.onGeneratedObservable.clear(), this.onBeforeGenerationObservable.clear(), super.dispose()
        }
      }, (() => {
        const qs = "function" === typeof Symbol && Symbol.metadata ? Object.create(vs[Symbol.metadata] ?? null) : void 0;
        Ms = [(0, Ss.M)()], Ps = [(0, Ss.M)()], as = [(0, Ss.M)()], bs = [(0, Ss.M)()], gs = [(0, Ss.M)()], (0, cs.i)(ss, null, gs, {
          kind: "getter",
          name: "refreshRate",
          static: !1,
          private: !1,
          access: {
            has: ss => "refreshRate" in ss,
            get: ss => ss.refreshRate
          },
          metadata: qs
        }, null, Fs), (0, cs.i)(null, null, Ms, {
          kind: "field",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isEnabled" in ss,
            get: ss => ss.isEnabled,
            set: (ss, Ms) => {
              ss.isEnabled = Ms
            }
          },
          metadata: qs
        }, zs, Xs), (0, cs.i)(null, null, Ps, {
          kind: "field",
          name: "autoClear",
          static: !1,
          private: !1,
          access: {
            has: ss => "autoClear" in ss,
            get: ss => ss.autoClear,
            set: (ss, Ms) => {
              ss.autoClear = Ms
            }
          },
          metadata: qs
        }, ds, os), (0, cs.i)(null, null, as, {
          kind: "field",
          name: "_generateMipMaps",
          static: !1,
          private: !1,
          access: {
            has: ss => "_generateMipMaps" in ss,
            get: ss => ss._generateMipMaps,
            set: (ss, Ms) => {
              ss._generateMipMaps = Ms
            }
          },
          metadata: qs
        }, Bs, is), (0, cs.i)(null, null, bs, {
          kind: "field",
          name: "_size",
          static: !1,
          private: !1,
          access: {
            has: ss => "_size" in ss,
            get: ss => ss._size,
            set: (ss, Ms) => {
              ss._size = Ms
            }
          },
          metadata: qs
        }, Ds, ts), qs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: qs
        })
      })(), ss
    })();

    function bq(ss) {
      return "texture" in ss
    }

    function gq(ss) {
      return "value" in ss
    }
    async function vq(ss, Ms, Ps) {
      const as = [Ms.red, Ms.green, Ms.blue, Ms.alpha],
        Ys = [],
        bs = [];
      for (let qs = 0; qs < 4; qs++) {
        const ss = as[qs];
        if (ss)
          if (bq(ss)) {
            if (ss.sourceChannel < 0 || ss.sourceChannel > 3) throw new Error("Source channel must be between 0 and 3 (R, G, B, A)");
            let Ms = Ys.indexOf(ss.texture); - 1 === Ms && (Ms = Ys.length, Ys.push(ss.texture)), bs[qs] = Ms
          } else {
            if (!gq(ss)) throw new Error("Invalid channel input configuration");
            if (ss.value < 0 || ss.value > 1) throw new Error("Constant value must be between 0.0 and 1.0");
            bs[qs] = -1
          }
        else bs[qs] = -1
      }
      let gs = Ms.outputSize;
      if (!gs && Ys.length > 0) {
        let ss = 0;
        for (const Ms of Ys) {
          const qs = Ms.getSize(),
            Ps = Math.max(qs.width, qs.height);
          Ps > ss && (ss = Ps, gs = qs.width === qs.height ? ss : qs)
        }
      }
      gs = gs || 512;
      const vs = [],
        Fs = new Set;
      for (let qs = 0; qs < 4; qs++) {
        const ss = as[qs],
          Ms = ["RED", "GREEN", "BLUE", "ALPHA"][qs];
        if (ss && bq(ss)) {
          vs.push(`${Ms}_FROM_TEXTURE`);
          const ss = bs[qs];
          Fs.add(ss)
        }
      }
      Fs.forEach((ss => {
        vs.push(`USE_TEXTURE${ss}`)
      }));
      const zs = {
          type: 2,
          format: 5,
          samplingMode: 1,
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          shaderLanguage: Ps.hB().isWebGPU ? 1 : 0,
          extraInitializationsAsync: async () => {
            Ps.hB().isWebGPU ? await Promise.all([qs.e(739).then((() => qs(67867)))]) : await Promise.all([qs.e(740).then((() => qs(67873)))])
          },
          skipSceneRegistration: !0
        },
        Xs = new Yq(ss, gs, "textureMerger", Ps, zs);
      Xs.refreshRate = -1, Xs.defines = vs.length > 0 ? "#define " + vs.join("\n#define ") + "\n" : "";
      for (let qs = 0; qs < Ys.length; qs++) ds = Ys[qs], (os = Xs).uOffset = ds.uOffset, os.vOffset = ds.vOffset, os.uScale = ds.uScale, os.vScale = ds.vScale, os.uAng = ds.uAng, os.vAng = ds.vAng, os.wAng = ds.wAng, os.uRotationCenter = ds.uRotationCenter, os.vRotationCenter = ds.vRotationCenter, Xs.setTexture(`inputTexture${qs}`, Ys[qs]);
      var ds, os;
      for (let qs = 0; qs < 4; qs++) {
        const ss = as[qs],
          Ms = ["red", "green", "blue", "alpha"][qs];
        if (ss && bq(ss)) {
          const Ps = bs[qs];
          Xs.setInt(`${Ms}TextureIndex`, Ps), Xs.setInt(`${Ms}SourceChannel`, ss.sourceChannel)
        } else {
          let Ps;
          Ps = ss && gq(ss) ? ss.value : 3 === qs ? 1 : 0, Xs.setFloat(`${Ms}ConstantValue`, Ps)
        }
      }
      return await new Promise(((ss, Ms) => {
        Xs.executeWhenReady((() => {
          try {
            Xs.render(), ss(Xs)
          } catch (qs) {
            Ms(qs instanceof Error ? qs : new Error(String(qs)))
          }
        }))
      }))
    }

    function Fq(ss, Ms) {
      return {
        texture: ss,
        sourceChannel: Ms
      }
    }

    function zq(ss) {
      return {
        value: ss
      }
    }

    function Xq(ss, Ms, qs, Ps) {
      return {
        red: ss,
        green: Ms,
        blue: qs,
        alpha: Ps
      }
    }
    var dq = qs(43354),
      oq = qs(43445),
      Bq = qs(40086),
      Oq = qs(43514),
      Jq = qs(43440);
    class iq {
      constructor() {
        this.renderWidth = 512, this.renderHeight = 256, this.textureSize = 512, this.deterministicLockstep = !1, this.lockstepMaxSteps = 4
      }
    }
    class Dq extends dq.e {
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
        return !!this._options?.enableMultiview || this.tO > 1 && !this.disableUniformBuffers
      }
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new iq;
        super(null), void 0 === ss.deterministicLockstep && (ss.deterministicLockstep = !1), void 0 !== ss.timeStep && (this._timeStep = ss.timeStep), void 0 === ss.lockstepMaxSteps && (ss.lockstepMaxSteps = 4), this._options = ss, Bq.d.SetMatrixPrecision(!!ss.useHighPrecisionMatrix), this._caps = {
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
        }, ss.renderingCanvas && (this._renderingCanvas = ss.renderingCanvas), ps.e.Log(`Babylon.js v${dq.e.Version} - Null engine`);
        const Ms = "undefined" !== typeof self ? self : "undefined" !== typeof global ? global : window;
        "undefined" === typeof URL && (Ms.URL = {
          createObjectURL: function() {},
          revokeObjectURL: function() {}
        }), "undefined" === typeof Blob && (Ms.Blob = function() {})
      }
      createVertexBuffer(ss) {
        const Ms = new oq.e;
        return Ms.references = 1, Ms
      }
      createIndexBuffer(ss) {
        const Ms = new oq.e;
        return Ms.references = 1, Ms
      }
      clear(ss, Ms, qs) {}
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._options.renderWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._options.renderHeight
      }
      setViewport(ss, Ms, qs) {
        this._cachedViewport = ss
      }
      createUniformBuffer(ss) {
        const Ms = new oq.e;
        return Ms.references = 1, Ms.capacity = ss instanceof Array ? ss.length * Float32Array.BYTES_PER_ELEMENT : ss.byteLength, Ms
      }
      createDynamicUniformBuffer(ss) {
        return this.createUniformBuffer(ss)
      }
      updateUniformBuffer(ss, Ms, qs, Ps) {}
      bindUniformBufferBase(ss, Ms, qs) {}
      bindUniformBlock(ss, Ms, qs) {}
      createShaderProgram(ss, Ms, qs, Ps, as) {
        return {
          __SPECTOR_rebuildProgram: null
        }
      }
      getUniforms(ss, Ms) {
        return []
      }
      getAttributes(ss, Ms) {
        return []
      }
      bindSamplers(ss) {
        this._currentEffect = null
      }
      enableEffect(ss) {
        ss = null !== ss && (0, Jq.d)(ss) ? ss.effect : ss, this._currentEffect = ss, ss && (ss.onBind && ss.onBind(ss), ss._onBindObservable && ss._onBindObservable.notifyObservers(ss))
      }
      setStateCullFaceType(ss, Ms) {}
      setState(ss) {}
      setIntArray(ss, Ms) {
        return !0
      }
      setIntArray2(ss, Ms) {
        return !0
      }
      setIntArray3(ss, Ms) {
        return !0
      }
      setIntArray4(ss, Ms) {
        return !0
      }
      setFloatArray(ss, Ms) {
        return !0
      }
      setFloatArray2(ss, Ms) {
        return !0
      }
      setFloatArray3(ss, Ms) {
        return !0
      }
      setFloatArray4(ss, Ms) {
        return !0
      }
      setArray(ss, Ms) {
        return !0
      }
      setArray2(ss, Ms) {
        return !0
      }
      setArray3(ss, Ms) {
        return !0
      }
      setArray4(ss, Ms) {
        return !0
      }
      setMatrices(ss, Ms) {
        return !0
      }
      setMatrix3x3(ss, Ms) {
        return !0
      }
      setMatrix2x2(ss, Ms) {
        return !0
      }
      setFloat(ss, Ms) {
        return !0
      }
      setFloat2(ss, Ms, qs) {
        return !0
      }
      setFloat3(ss, Ms, qs, Ps) {
        return !0
      }
      setBool(ss, Ms) {
        return !0
      }
      setFloat4(ss, Ms, qs, Ps, as) {
        return !0
      }
      setAlphaMode(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._alphaMode[qs] !== ss && (this.alphaState.setAlphaBlend(0 !== ss, 0), Ms || this.setDepthWrite(0 === ss), this._alphaMode[qs] = ss)
      }
      bindBuffers(ss, Ms, qs) {}
      wipeCaches(ss) {
        this.preventCacheWipeBetweenFrames || (this.resetTextureCache(), this._currentEffect = null, ss && (this._currentProgram = null, this._stencilStateComposer.reset(), this.depthCullingState.reset(), this.alphaState.reset()), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null)
      }
      draw(ss, Ms, qs, Ps) {}
      drawElementsType(ss, Ms, qs, Ps) {}
      drawArraysType(ss, Ms, qs, Ps) {}
      _createTexture() {
        return {}
      }
      _releaseTexture(ss) {}
      createTexture(ss, Ms, qs, Ps) {
        let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          bs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          gs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
        const vs = new pM.e(this, 1),
          Fs = String(ss);
        return vs.url = Fs, vs.generateMipMaps = !Ms, vs.samplingMode = as, vs.invertY = qs, vs.baseWidth = this._options.textureSize, vs.baseHeight = this._options.textureSize, vs.width = this._options.textureSize, vs.height = this._options.textureSize, gs && (vs.format = gs), bs && (vs._buffer = bs), vs.isReady = !0, Ys && setTimeout((() => {
          Ys(vs)
        })), this._internalTexturesCache.push(vs), vs
      }
      _createHardwareRenderTargetWrapper(ss, Ms, qs) {
        const Ps = new Oq.b(ss, Ms, qs, this);
        return this._renderTargetWrapperCache.push(Ps), Ps
      }
      createRenderTargetTexture(ss, Ms) {
        const qs = this._createHardwareRenderTargetWrapper(!1, !1, ss),
          Ps = {};
        void 0 !== Ms && "object" === typeof Ms ? (Ps.generateMipMaps = Ms.generateMipMaps, Ps.generateDepthBuffer = void 0 === Ms.generateDepthBuffer || Ms.generateDepthBuffer, Ps.generateStencilBuffer = Ps.generateDepthBuffer && Ms.generateStencilBuffer, Ps.type = void 0 === Ms.type ? 0 : Ms.type, Ps.samplingMode = void 0 === Ms.samplingMode ? 3 : Ms.samplingMode) : (Ps.generateMipMaps = Ms, Ps.generateDepthBuffer = !0, Ps.generateStencilBuffer = !1, Ps.type = 0, Ps.samplingMode = 3);
        const as = new pM.e(this, 5);
        qs.setTexture(as);
        const Ys = ss.width || ss,
          bs = ss.height || ss;
        return qs._generateDepthBuffer = Ps.generateDepthBuffer, qs._generateStencilBuffer = !!Ps.generateStencilBuffer, as.baseWidth = Ys, as.baseHeight = bs, as.width = Ys, as.height = bs, as.isReady = !0, as.samples = 1, as.generateMipMaps = !!Ps.generateMipMaps, as.samplingMode = Ps.samplingMode, as.type = Ps.type, this._internalTexturesCache.push(as), qs
      }
      createMultiviewRenderTargetTexture(ss, Ms) {
        if (!this.getCaps().multiview) throw new Error("Multiview is not supported");
        const qs = this._createHardwareRenderTargetWrapper(!1, !1, {
            width: ss,
            height: Ms
          }),
          Ps = new pM.e(this, 5, !0);
        return Ps.baseWidth = ss, Ps.baseHeight = Ms, Ps.width = ss, Ps.height = Ms, Ps.isMultiview = !0, Ps.isReady = !0, Ps.format = 5, Ps.samples = 1, qs.setTextures(Ps), qs
      }
      bindMultiviewFramebuffer(ss) {
        this.bindFramebuffer(ss, void 0, void 0, void 0, !0)
      }
      createRenderTargetCubeTexture(ss, Ms) {
        const qs = this._createHardwareRenderTargetWrapper(!1, !0, ss),
          Ps = {
            generateMipMaps: !0,
            generateDepthBuffer: !0,
            generateStencilBuffer: !1,
            type: 0,
            samplingMode: 3,
            format: 5,
            ...Ms
          };
        Ps.generateStencilBuffer = Ps.generateDepthBuffer && Ps.generateStencilBuffer, (1 !== Ps.type || this._caps.textureFloatLinearFiltering) && (2 !== Ps.type || this._caps.textureHalfFloatLinearFiltering) || (Ps.samplingMode = 1), qs._generateDepthBuffer = Ps.generateDepthBuffer, qs._generateStencilBuffer = !!Ps.generateStencilBuffer;
        const as = new pM.e(this, 5);
        return as.baseWidth = ss, as.baseHeight = ss, as.width = ss, as.height = ss, as.isReady = !0, as.isCube = !0, as.samples = 1, as.generateMipMaps = !!Ps.generateMipMaps, as.samplingMode = Ps.samplingMode, as.type = Ps.type, this._internalTexturesCache.push(as), qs
      }
      updateTextureSamplingMode(ss, Ms) {
        Ms.samplingMode = ss
      }
      createRawTexture(ss, Ms, qs, Ps, as, Ys, bs) {
        let gs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          vs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          Fs = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const zs = new pM.e(this, 3);
        return zs.baseWidth = Ms, zs.baseHeight = qs, zs.width = Ms, zs.height = qs, zs.format = Ps, zs.generateMipMaps = as, zs.samplingMode = bs, zs.invertY = Ys, zs._compression = gs, zs.type = vs, zs._useSRGBBuffer = Fs, this._doNotHandleContextLost || (zs._bufferView = ss), zs
      }
      updateRawTexture(ss, Ms, qs, Ps) {
        let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          bs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        ss && (ss._bufferView = Ms, ss.format = qs, ss.invertY = Ps, ss._compression = as, ss.type = Ys, ss._useSRGBBuffer = bs)
      }
      bindFramebuffer(ss, Ms, qs, Ps, as) {
        this._currentRenderTarget && this.unBindFramebuffer(this._currentRenderTarget), this._currentRenderTarget = ss, this._currentFramebuffer = null, this._cachedViewport && !as && this.setViewport(this._cachedViewport, qs, Ps)
      }
      unBindFramebuffer(ss) {
        let Ms = arguments.length > 2 ? arguments[2] : void 0;
        this._currentRenderTarget = null, Ms && Ms(), this._currentFramebuffer = null
      }
      createDynamicVertexBuffer(ss) {
        const Ms = new oq.e;
        return Ms.references = 1, Ms.capacity = 1, Ms
      }
      updateDynamicTexture(ss, Ms, qs) {}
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
      updateDynamicIndexBuffer(ss, Ms) {}
      updateDynamicVertexBuffer(ss, Ms, qs, Ps) {}
      _bindTextureDirectly(ss, Ms) {
        return this._boundTexturesCache[this._activeChannel] !== Ms && (this._boundTexturesCache[this._activeChannel] = Ms, !0)
      }
      _bindTexture(ss, Ms) {
        ss < 0 || this._bindTextureDirectly(0, Ms)
      }
      _deleteBuffer(ss) {}
      releaseEffects() {}
      displayLoadingUI() {}
      hideLoadingUI() {}
      set loadingUIText(ss) {}
      flushFramebuffer() {}
      _uploadCompressedDataToTextureDirectly(ss, Ms, qs, Ps, as) {}
      _uploadDataToTextureDirectly(ss, Ms) {}
      _uploadArrayBufferViewToTexture(ss, Ms) {}
      _uploadImageToTexture(ss, Ms) {}
    }
    qs(43571), qs(43613), qs(43569);
    async function tq(ss) {
      const Ms = ss.getInternalTexture();
      if (!Ms || 1 !== Ms.source) return null;
      if (Ms.invertY) {
        const Ms = ss.kN()?.hB();
        if (!(Ms instanceof Dq)) return null
      }
      const qs = Ms._buffer;
      let Ps, Ys = ss.mimeType;
      try {
        qs ? ArrayBuffer.isView(qs) ? Ps = qs.buffer.slice(qs.byteOffset, qs.byteOffset + qs.byteLength) : qs instanceof ArrayBuffer ? Ps = qs : qs instanceof Blob ? (Ps = await qs.arrayBuffer(), Ys = qs.type || Ys) : "string" === typeof qs ? (Ps = await as.Tools.LoadFileAsync(qs), Ys = (0, vs.d)(qs) || Ys) : "undefined" !== typeof HTMLImageElement && qs instanceof HTMLImageElement && (Ps = await as.Tools.LoadFileAsync(qs.src), Ys = (0, vs.d)(qs.src) || Ys) : (Ps = await as.Tools.LoadFileAsync(Ms.url), Ys = (0, vs.d)(Ms.url) || Ys)
      } catch {
        return null
      }
      if (Ps && !Ys && Ms.url) {
        const ss = Ms.url.match(/^data:([^;,]+)/);
        Ys = ss ? ss[1] : (0, vs.d)(Ms.url)
      }
      return Ps && Ys ? {
        data: Ps,
        mimeType: Ys
      } : null
    }
    const Gq = 1e-6,
      Zq = new is.Color3(.04, .04, .04),
      Uq = 1024,
      Qq = is.Color3.White(),
      Wq = is.Color3.BlackReadOnly;

    function Eq(ss) {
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

    function cq(ss, Ms, qs) {
      if (Ms < Zq.r) return 0;
      const Ps = Zq.r,
        as = ss * qs / (1 - Zq.r) + Ms - 2 * Zq.r,
        Ys = as * as - 4 * Ps * (Zq.r - Ms);
      return Gs.Clamp((-as + Math.sqrt(Ys)) / (2 * Ps), 0, 1)
    }

    function Sq(ss) {
      const Ms = ss.diffuseColor.toLinearSpace(ss.kN().hB().useExactSrgbConversions).scale(.5),
        qs = ss.alpha,
        Ps = function(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new As.k(0, 1),
            qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new As.k(0, .1),
            Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new As.k(0, .1),
            as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new As.k(1300, .1);
          return function(ss, Ms, qs, Ps, as) {
            return (1 - ss) * (1 - ss) * (1 - ss) * Ms + 3 * (1 - ss) * (1 - ss) * ss * qs + 3 * (1 - ss) * ss * ss * Ps + ss * ss * ss * as
          }(Math.pow(ss / as.x, .333333), Ms.y, qs.y, Ps.y, as.y)
        }(Gs.Clamp(ss.specularPower, 0, Uq));
      return {
        baseColorFactor: [Ms.r, Ms.g, Ms.b, qs],
        metallicFactor: 0,
        roughnessFactor: Ps
      }
    }

    function pq(ss, Ms) {
      Ms.needAlphaBlending() ? ss.alphaMode = "BLEND" : Ms.needAlphaTesting() && (ss.alphaMode = "MASK", ss.alphaCutoff = Ms.alphaCutOff)
    }

    function Hq(ss, Ms, qs) {
      const Ps = new Uint8Array(ss * Ms * 4);
      for (let as = 0; as < Ps.length; as += 4) Ps[as] = Ps[as + 1] = Ps[as + 2] = Ps[as + 3] = 255;
      return Qs.c.CreateRGBATexture(Ps, ss, Ms, qs)
    }

    function Kq(ss) {
      if (ss instanceof Uint8Array) {
        const Ms = ss.length,
          qs = new Float32Array(ss.length);
        for (let Ps = 0; Ps < Ms; ++Ps) qs[Ps] = ss[Ps] / 255;
        return qs
      }
      if (ss instanceof Float32Array) return ss;
      throw new Error("Unsupported pixel format!")
    }
    class nq {
      constructor(ss) {
        this._exporter = ss, this._textureMap = new Map, this._internalTextureToImage = {}
      }
      getTextureInfo(ss) {
        return ss ? this._textureMap.get(ss.uniqueId) ?? null : null
      }
      async exportStandardMaterialAsync(ss, Ms) {
        const qs = Sq(ss),
          Ps = {
            name: ss.name
          };
        if (null == ss.backFaceCulling || ss.backFaceCulling || (ss.twoSidedLighting || as.Tools.Warn(ss.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), Ps.doubleSided = !0), Ms) {
          const Ms = [],
            as = ss.diffuseTexture;
          as && Ms.push(this.exportTextureAsync(as).then((ss => {
            ss && (qs.baseColorTexture = ss)
          })));
          const Ys = ss.bumpTexture;
          Ys && Ms.push(this.exportTextureAsync(Ys).then((ss => {
            ss && (Ps.normalTexture = ss, 1 !== Ys.level && (Ps.normalTexture.scale = Ys.level))
          })));
          const bs = ss.emissiveTexture;
          bs && (Ps.emissiveFactor = [1, 1, 1], Ms.push(this.exportTextureAsync(bs).then((ss => {
            ss && (Ps.emissiveTexture = ss)
          }))));
          const gs = ss.ambientTexture;
          gs && Ms.push(this.exportTextureAsync(gs).then((ss => {
            if (ss) {
              const Ms = {
                index: ss.index
              };
              Ps.occlusionTexture = Ms
            }
          }))), Ms.length > 0 && (this._exporter._materialNeedsUVsSet.add(ss), await Promise.all(Ms))
        }(ss.alpha < 1 || ss.opacityTexture) && (ss.alphaMode === Ws.b.ALPHA_COMBINE ? Ps.alphaMode = "BLEND" : as.Tools.Warn(ss.name + ": glTF 2.0 does not support alpha mode: " + ss.alphaMode.toString())), ss.emissiveColor && !ss.emissiveColor.equalsWithEpsilon(Wq, Gq) && (Ps.emissiveFactor = ss.emissiveColor.mbs()), Ps.pbrMetallicRoughness = qs, pq(Ps, ss), await this._finishMaterialAsync(Ps, ss);
        const Ys = this._exporter._materials;
        return Ys.push(Ps), Ys.length - 1
      }
      async _finishMaterialAsync(ss, Ms) {
        const qs = await this._exporter._extensionsPostExportMaterialAdditionalTexturesAsync("exportMaterial", ss, Ms),
          Ps = [];
        for (const as of qs) Ps.push(this.exportTextureAsync(as));
        await Promise.all(Ps), await this._exporter._extensionsPostExportMaterialAsync("exportMaterial", ss, Ms)
      }
      _resizeTexturesToSameDimensions(ss, Ms, qs) {
        const Ps = ss ? ss.getSize() : {
            width: 0,
            height: 0
          },
          as = Ms ? Ms.getSize() : {
            width: 0,
            height: 0
          };
        let Ys, bs;
        return Ps.width < as.width ? (Ys = ss && ss instanceof Us.e ? Zs.i.CreateResizedCopy(ss, as.width, as.height, !0) : Hq(as.width, as.height, qs), bs = Ms) : Ps.width > as.width ? (bs = Ms && Ms instanceof Us.e ? Zs.i.CreateResizedCopy(Ms, Ps.width, Ps.height, !0) : Hq(Ps.width, Ps.height, qs), Ys = ss) : (Ys = ss, bs = Ms), {
          texture1: Ys,
          texture2: bs
        }
      }
      async _convertSpecularGlossinessTexturesToMetallicRoughnessAsync(ss, Ms, qs) {
        const Ps = new Array;
        if (!ss && !Ms) return await Promise.reject("diffuse and specular glossiness textures are not defined!");
        const as = ss ? ss.kN() : Ms ? Ms.kN() : null;
        if (as) {
          const Ys = this._resizeTexturesToSameDimensions(ss, Ms, as),
            bs = Ys.texture1?.getSize();
          let gs, vs;
          const Fs = bs.width,
            zs = bs.height,
            Xs = await Ys.texture1.readPixels(),
            ds = await Ys.texture2.readPixels();
          if (!Xs) return await Promise.reject("Failed to retrieve pixels from diffuse texture!");
          if (gs = Kq(Xs), !ds) return await Promise.reject("Failed to retrieve pixels from specular glossiness texture!");
          vs = Kq(ds);
          const os = vs.byteLength,
            Bs = new Uint8Array(os),
            Os = new Uint8Array(os),
            Ds = 4,
            ts = new is.Color3(0, 0, 0);
          let Gs = 0,
            Zs = 0;
          for (let ss = 0; ss < zs; ++ss)
            for (let Ms = 0; Ms < Fs; ++Ms) {
              const Ps = (Fs * ss + Ms) * Ds,
                bs = {
                  diffuseColor: new is.Color3(gs[Ps], gs[Ps + 1], gs[Ps + 2]).toLinearSpace(as.hB().useExactSrgbConversions).multiply(qs.diffuseColor),
                  specularColor: new is.Color3(vs[Ps], vs[Ps + 1], vs[Ps + 2]).toLinearSpace(as.hB().useExactSrgbConversions).multiply(qs.specularColor),
                  glossiness: vs[Ps + 3] * qs.glossiness
                },
                zs = this._convertSpecularGlossinessToMetallicRoughness(bs);
              ts.r = Math.max(ts.r, zs.baseColor.r), ts.g = Math.max(ts.g, zs.baseColor.g), ts.b = Math.max(ts.b, zs.baseColor.b), Gs = Math.max(Gs, zs.metallic), Zs = Math.max(Zs, zs.roughness), Os[Ps] = 255 * zs.baseColor.r, Os[Ps + 1] = 255 * zs.baseColor.g, Os[Ps + 2] = 255 * zs.baseColor.b, Os[Ps + 3] = Ys.texture1.hasAlpha ? 255 * gs[Ps + 3] : 255, Bs[Ps] = 0, Bs[Ps + 1] = 255 * zs.roughness, Bs[Ps + 2] = 255 * zs.metallic, Bs[Ps + 3] = 255
            }
          const Us = {
            baseColor: ts,
            metallic: Gs,
            roughness: Zs
          };
          let Qs = !1,
            Ws = !1;
          for (let ss = 0; ss < zs; ++ss)
            for (let Ms = 0; Ms < Fs; ++Ms) {
              const qs = (Fs * ss + Ms) * Ds;
              Os[qs] /= Us.baseColor.r > Gq ? Us.baseColor.r : 1, Os[qs + 1] /= Us.baseColor.g > Gq ? Us.baseColor.g : 1, Os[qs + 2] /= Us.baseColor.b > Gq ? Us.baseColor.b : 1;
              const Ps = is.Color3.FromInts(Os[qs], Os[qs + 1], Os[qs + 2]).toGammaSpace(as.hB().useExactSrgbConversions);
              Os[qs] = 255 * Ps.r, Os[qs + 1] = 255 * Ps.g, Os[qs + 2] = 255 * Ps.b, Ps.equalsWithEpsilon(Qq, Gq) || (Ws = !0), Bs[qs + 1] /= Us.roughness > Gq ? Us.roughness : 1, Bs[qs + 2] /= Us.metallic > Gq ? Us.metallic : 1;
              is.Color3.FromInts(255, Bs[qs + 1], Bs[qs + 2]).equalsWithEpsilon(Qq, Gq) || (Qs = !0)
            }
          return Qs && Ps.push((0, Es.EncodeImageAsync)(Bs, Fs, zs).then((ss => {
            Us.metallicRoughnessTextureData = ss
          }))), Ws && Ps.push((0, Es.EncodeImageAsync)(Os, Fs, zs).then((ss => {
            Us.baseColorTextureData = ss
          }))), await Promise.all(Ps).then((() => Us))
        }
        return await Promise.reject("_ConvertSpecularGlossinessTexturesToMetallicRoughness: Scene from textures is missing!")
      }
      _convertSpecularGlossinessToMetallicRoughness(ss) {
        const Ms = this._getPerceivedBrightness(ss.diffuseColor),
          qs = this._getPerceivedBrightness(ss.specularColor),
          Ps = 1 - this._getMaxComponent(ss.specularColor),
          as = cq(Ms, qs, Ps),
          Ys = ss.diffuseColor.scale(Ps / (1 - Zq.r) / Math.max(1 - as, Gq)),
          bs = ss.specularColor.subtract(Zq.scale(1 - as)).scale(1 / Math.max(as, Gq));
        let gs = is.Color3.Lerp(Ys, bs, as * as);
        gs = gs.clampToRef(0, 1, gs);
        return {
          baseColor: gs,
          metallic: as,
          roughness: 1 - ss.glossiness
        }
      }
      _getPerceivedBrightness(ss) {
        return Math.sqrt(.299 * ss.r * ss.r + .587 * ss.g * ss.g + .114 * ss.b * ss.b)
      }
      _getMaxComponent(ss) {
        return Math.max(ss.r, Math.max(ss.g, ss.b))
      }
      async _convertMetalRoughFactorsToMetallicRoughnessAsync(ss, Ms, qs, Ps, as, Ys, bs, gs, vs) {
        const Fs = [],
          zs = {
            baseColor: ss,
            metallic: Ms,
            roughness: qs
          };
        if (vs)
          if (bs instanceof sq) {
            if (bs.geometryOpacityTexture) {
              const ss = Ps && Ps.getInternalTexture() ? Ps.getInternalTexture().uniqueId : 0,
                Ms = bs.geometryOpacityTexture && bs.geometryOpacityTexture.getInternalTexture() ? bs.geometryOpacityTexture.getInternalTexture().uniqueId : 0,
                qs = Number(`${ss}${Ms}`),
                as = this._textureMap.get(qs);
              as ? gs.baseColorTexture = as : Fs.push(vq("baseColorOpacityTexture", Xq(Ps ? Fq(Ps, 0) : zq(1), Ps ? Fq(Ps, 1) : zq(1), Ps ? Fq(Ps, 2) : zq(1), Fq(bs.geometryOpacityTexture, 0)), bs.kN()).then((async ss => {
                const Ms = await this.exportTextureAsync(ss, qs);
                Ms && (gs.baseColorTexture = Ms)
              })))
            } else Ps && Fs.push(this.exportTextureAsync(Ps).then((ss => {
              ss && (gs.baseColorTexture = ss)
            })));
            if (bs._useMetallicFromMetallicTextureBlue && as) Fs.push(this.exportTextureAsync(as).then((ss => {
              ss && (gs.metallicRoughnessTexture = ss)
            })));
            else if (Ys || as) {
              const ss = as && as.getInternalTexture() ? as.getInternalTexture().uniqueId : 0,
                Ms = Ys && Ys.getInternalTexture() ? Ys.getInternalTexture().uniqueId : 0,
                qs = Number(`${ss}${Ms}`),
                Ps = this._textureMap.get(qs);
              Ps ? gs.metallicRoughnessTexture = Ps : Fs.push(vq("MetalRoughTexture", Xq(bs.ambientOcclusionTexture ? Fq(bs.ambientOcclusionTexture, 0) : zq(1), Ys ? Fq(Ys, 0) : zq(1), as ? Fq(as, 0) : zq(1)), bs.kN()).then((async ss => {
                const Ms = await this.exportTextureAsync(ss, qs);
                Ms && (gs.metallicRoughnessTexture = Ms)
              })))
            }
          } else Ps && Fs.push(this.exportTextureAsync(Ps).then((ss => {
            ss && (gs.baseColorTexture = ss)
          }))), as && Fs.push(this.exportTextureAsync(as).then((ss => {
            ss && (gs.metallicRoughnessTexture = ss)
          })));
        return Fs.length > 0 && (this._exporter._materialNeedsUVsSet.add(bs), await Promise.all(Fs)), zs
      }
      _getTextureSampler(ss) {
        const Ms = {};
        if (!ss || !(ss instanceof Us.e)) return Ms;
        const qs = this._getGLTFTextureWrapMode(ss.wrapU);
        10497 !== qs && (Ms.wrapS = qs);
        const Ps = this._getGLTFTextureWrapMode(ss.wrapV);
        switch (10497 !== Ps && (Ms.wrapT = Ps), ss.samplingMode) {
          case Us.e.LINEAR_LINEAR:
            Ms.magFilter = 9729, Ms.minFilter = 9729;
            break;
          case Us.e.LINEAR_NEAREST:
            Ms.magFilter = 9729, Ms.minFilter = 9728;
            break;
          case Us.e.NEAREST_LINEAR:
            Ms.magFilter = 9728, Ms.minFilter = 9729;
            break;
          case Us.e.NEAREST_LINEAR_MIPLINEAR:
            Ms.magFilter = 9728, Ms.minFilter = 9987;
            break;
          case Us.e.NEAREST_NEAREST:
            Ms.magFilter = 9728, Ms.minFilter = 9728;
            break;
          case Us.e.NEAREST_LINEAR_MIPNEAREST:
            Ms.magFilter = 9728, Ms.minFilter = 9985;
            break;
          case Us.e.LINEAR_NEAREST_MIPNEAREST:
            Ms.magFilter = 9729, Ms.minFilter = 9984;
            break;
          case Us.e.LINEAR_NEAREST_MIPLINEAR:
            Ms.magFilter = 9729, Ms.minFilter = 9986;
            break;
          case Us.e.NEAREST_NEAREST_MIPLINEAR:
            Ms.magFilter = 9728, Ms.minFilter = 9986;
            break;
          case Us.e.LINEAR_LINEAR_MIPLINEAR:
            Ms.magFilter = 9729, Ms.minFilter = 9987;
            break;
          case Us.e.LINEAR_LINEAR_MIPNEAREST:
            Ms.magFilter = 9729, Ms.minFilter = 9985;
            break;
          case Us.e.NEAREST_NEAREST_MIPNEAREST:
            Ms.magFilter = 9728, Ms.minFilter = 9984
        }
        return Ms
      }
      _getGLTFTextureWrapMode(ss) {
        switch (ss) {
          case Us.e.WRAP_ADDRESSMODE:
            return 10497;
          case Us.e.CLAMP_ADDRESSMODE:
            return 33071;
          case Us.e.MIRROR_ADDRESSMODE:
            return 33648;
          default:
            return as.Tools.Error(`Unsupported Texture Wrap Mode ${ss}!`), 10497
        }
      }
      async _convertSpecGlossFactorsToMetallicRoughnessAsync(ss, Ms, qs) {
        const Ps = {
            diffuseColor: ss._albedoColor,
            specularColor: ss._reflectivityColor,
            glossiness: ss._microSurface
          },
          as = ss._albedoTexture,
          Ys = ss._reflectivityTexture,
          bs = ss._useMicroSurfaceFromReflectivityMapAlpha;
        if (Ys && !bs) return await Promise.reject("_ConvertPBRMaterial: Glossiness values not included in the reflectivity texture are currently not supported");
        if ((as || Ys) && qs) {
          this._exporter._materialNeedsUVsSet.add(ss);
          const qs = this._exportTextureSampler(as || Ys),
            bs = await this._convertSpecularGlossinessTexturesToMetallicRoughnessAsync(as, Ys, Ps),
            gs = this._exporter._textures;
          if (bs.baseColorTextureData) {
            const ss = await this._exportImageAsync(`baseColor${gs.length}`, bs.baseColorTextureData);
            Ms.baseColorTexture = this._exportTextureInfo(ss, qs, as?.coordinatesIndex)
          }
          if (bs.metallicRoughnessTextureData) {
            const ss = await this._exportImageAsync(`metallicRoughness${gs.length}`, bs.metallicRoughnessTextureData);
            Ms.metallicRoughnessTexture = this._exportTextureInfo(ss, qs, Ys?.coordinatesIndex)
          }
          return bs
        }
        return this._convertSpecularGlossinessToMetallicRoughness(Ps)
      }
      async exportPBRMaterialAsync(ss, Ms) {
        const qs = {},
          Ps = {
            name: ss.name
          },
          as = ss.isMetallicWorkflow();
        if (as) {
          const Ms = ss._albedoColor,
            Ps = ss.alpha;
          Ms && (qs.baseColorFactor = [Ms.r, Ms.g, Ms.b, Ps])
        }
        const Ys = as ? await this._convertMetalRoughFactorsToMetallicRoughnessAsync(ss._albedoColor, ss._metallic, ss._roughness, ss._albedoTexture, ss._metallicTexture, ss._metallicTexture, ss, qs, Ms) : await this._convertSpecGlossFactorsToMetallicRoughnessAsync(ss, qs, Ms);
        await this._setMetallicRoughnessPbrMaterialAsync(Ys, ss, Ps, qs, Ms), await this._finishMaterialAsync(Ps, ss);
        const bs = this._exporter._materials;
        return bs.push(Ps), bs.length - 1
      }
      async _setMetallicRoughnessPbrMaterialAsync(ss, Ms, qs, Ps, Ys) {
        if (pq(qs, Ms), ss.baseColor.equalsWithEpsilon(Qq, Gq) && Gs.WithinEpsilon(Ms.alpha, 1, Gq) || (Ps.baseColorFactor = [ss.baseColor.r, ss.baseColor.g, ss.baseColor.b, Ms.alpha]), null != ss.metallic && 1 !== ss.metallic && (Ps.metallicFactor = ss.metallic), null != ss.roughness && 1 !== ss.roughness && (Ps.roughnessFactor = ss.roughness), null == Ms.backFaceCulling || Ms.backFaceCulling || (Ms._twoSidedLighting || as.Tools.Warn(Ms.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), qs.doubleSided = !0), Ys) {
          const ss = [],
            as = Ms instanceof WM ? Ms._bumpTexture : Ms.geometryNormalTexture;
          as && ss.push(this.exportTextureAsync(as).then((ss => {
            ss && (qs.normalTexture = ss, 1 !== as.level && (qs.normalTexture.scale = as.level))
          })));
          const Ys = Ms instanceof WM ? Ms._ambientTexture : Ms.ambientOcclusionTexture;
          Ys && ss.push(new Promise((async ss => {
            if (Ms instanceof sq && Ps.metallicRoughnessTexture) {
              const Ms = this._exportTextureSampler(Ys),
                qs = this._exporter._textures[Ps.metallicRoughnessTexture.index].source,
                as = this._exportTextureInfo(qs, Ms, Ys.coordinatesIndex);
              return this._textureMap.set(Ys.uniqueId, as), this._exporter._extensionsPostExportTextures("exporter", as, Ys), ss(as)
            }
            return ss(await this.exportTextureAsync(Ys))
          })).then((async ss => {
            if (ss) {
              const Ps = {
                index: ss.index,
                texCoord: ss.texCoord,
                extensions: ss.extensions
              };
              qs.occlusionTexture = Ps, Ps.strength = Ms instanceof WM ? Ms._ambientTextureStrength : Ms.ambientOcclusionTexture.level
            }
          })));
          const bs = Ms instanceof WM ? Ms._emissiveTexture : Ms.emissionColorTexture;
          bs && ss.push(this.exportTextureAsync(bs).then((ss => {
            ss && (qs.emissiveTexture = ss)
          }))), ss.length > 0 && (this._exporter._materialNeedsUVsSet.add(Ms), await Promise.all(ss))
        }
        const bs = Ms instanceof WM ? Ms._emissiveColor : Ms.emissionColor;
        bs.equalsWithEpsilon(Wq, Gq) || (qs.emissiveFactor = bs.mbs()), qs.pbrMetallicRoughness = Ps
      }
      async exportOpenPBRMaterialAsync(ss, Ms) {
        const qs = {},
          Ps = {
            name: ss.name
          },
          as = ss.baseColor,
          Ys = ss.geometryOpacity;
        as && (qs.baseColorFactor = [as.r, as.g, as.b, Ys]);
        const bs = await this._convertMetalRoughFactorsToMetallicRoughnessAsync(ss.baseColor, ss.baseMetalness, ss.specularRoughness, ss.baseColorTexture, ss.baseMetalnessTexture, ss.specularRoughnessTexture, ss, qs, Ms);
        await this._setMetallicRoughnessPbrMaterialAsync(bs, ss, Ps, qs, Ms), await this._finishMaterialAsync(Ps, ss);
        const gs = this._exporter._materials;
        return gs.push(Ps), gs.length - 1
      }
      async exportTextureAsync(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          qs = this._textureMap.get(Ms ?? ss.uniqueId);
        if (qs) return qs;
        const Ps = this._exportTextureSampler(ss),
          as = await this._exportTextureImageAsync(ss);
        return qs = this._exportTextureInfo(as, Ps, ss.coordinatesIndex), this._textureMap.set(Ms ?? ss.uniqueId, qs), this._exporter._extensionsPostExportTextures("exporter", qs, ss), qs
      }
      async _exportTextureImageAsync(ss) {
        const Ms = ss.mimeType ?? "none",
          qs = this._internalTextureToImage,
          Ps = ss.getInternalTexture().uniqueId;
        qs[Ps] = qs[Ps] || {};
        let Ys = qs[Ps][Ms];
        return void 0 === Ys && (Ys = (async () => {
          const qs = await tq(ss);
          if (qs && Eq(qs.mimeType) && ("none" === Ms || qs.mimeType === Ms)) return await this._exportImageAsync(ss.name, new Blob([qs.data], {
            type: qs.mimeType
          }));
          let Ps = "image/png";
          "none" !== Ms && (Eq(Ms) ? Ps = Ms : (Ps = "image/png", as.Tools.Warn(`Unsupported media type: ${Ms}. Exporting texture as PNG.`)));
          const Ys = ss.getSize(),
            bs = await (0, Zs.h)(ss),
            gs = await (0, Es.EncodeImageAsync)(bs, Ys.width, Ys.height, Ps);
          return await this._exportImageAsync(ss.name, gs)
        })(), qs[Ps][Ms] = Ys), await Ys
      }
      async _exportImageAsync(ss, Ms) {
        const qs = this._exporter._images;
        let Ps;
        if (this._exporter._shouldUseGlb) {
          Ps = {
            name: ss,
            mimeType: Ms.type,
            bufferView: void 0
          };
          const qs = await Ms.arrayBuffer(),
            as = this._exporter._bufferManager.createBufferView(new Uint8Array(qs));
          this._exporter._bufferManager.setBufferView(Ps, as)
        } else {
          const Ys = ss.replace(/\.\/|\/|\.\\|\\/g, "_"),
            bs = function(ss) {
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
            }(Ms.type);
          let gs = Ys + bs;
          qs.some((ss => ss.uri === gs)) && (gs = `${Ys}_${as.Tools.RandomId()}${bs}`), Ps = {
            name: ss,
            uri: gs
          }, this._exporter._imageData[gs] = Ms
        }
        return qs.push(Ps), qs.length - 1
      }
      _exportTextureInfo(ss, Ms, qs) {
        const Ps = this._exporter._textures;
        let as = Ps.findIndex((qs => qs.sampler == Ms && qs.source === ss)); - 1 === as && (as = Ps.length, Ps.push({
          source: ss,
          sampler: Ms
        }));
        const Ys = {
          index: as
        };
        return qs && (Ys.texCoord = qs), Ys
      }
      _exportTextureSampler(ss) {
        const Ms = this._getTextureSampler(ss),
          qs = this._exporter._samplers,
          Ps = qs.findIndex((ss => ss.minFilter === Ms.minFilter && ss.magFilter === Ms.magFilter && ss.wrapS === Ms.wrapS && ss.wrapT === Ms.wrapT));
        return -1 !== Ps ? Ps : (qs.push(Ms), qs.length - 1)
      }
    }
    var Iq = qs(43604),
      kq = qs(43745);
    (0, kq.d)();
    var xq = qs(40076);
    const Lq = Ps.Matrix.Compose(new Ps.uB(-1, 1, 1), Ps.Quaternion.Identity(), Ps.uB.Zero());

    function Tq(ss, Ms) {
      if (!(ss instanceof Xs.d)) return !1;
      if (Ms) {
        if (!ss.getWorldMatrix().equalsWithEpsilon(Ps.Matrix.IdentityReadOnly, xq.c)) return !1
      } else {
        if (!ss.getWorldMatrix().multiplyToRef(Lq, Ps.TmpVectors.Matrix[0]).equalsWithEpsilon(Ps.Matrix.IdentityReadOnly, xq.c)) return !1
      }
      return !(ss instanceof ds.c && ss.geometry)
    }
    const lq = Ps.uB.ZeroReadOnly,
      Aq = Ps.Quaternion.Identity(),
      fq = Ps.uB.OneReadOnly,
      Rq = new Ps.uB(-1, 1, 1);

    function yq(ss, Ms) {
      const {
        byteOffset: qs,
        byteStride: Ps,
        type: as,
        normalized: Ys
      } = ss, bs = ss.getSize(), gs = Ms.reduce(((ss, Ms) => Ms.getTotalVertices() > ss ? Ms.getTotalVertices() : ss), -Number.MAX_VALUE);
      return {
        byteOffset: qs,
        byteStride: Ps,
        componentCount: bs,
        type: as,
        count: gs * bs,
        normalized: Ys,
        totalVertices: gs,
        kind: ss.getKind()
      }
    }

    function Cq(ss) {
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

    function eq(ss) {
      switch (ss) {
        case zs.i.PositionKind:
        case zs.i.NormalKind:
        case zs.i.TangentKind:
        case zs.i.ColorKind:
        case zs.i.MatricesIndicesKind:
        case zs.i.MatricesIndicesExtraKind:
        case zs.i.MatricesWeightsKind:
        case zs.i.MatricesWeightsExtraKind:
        case zs.i.UVKind:
        case zs.i.UV2Kind:
        case zs.i.UV3Kind:
        case zs.i.UV4Kind:
        case zs.i.UV5Kind:
        case zs.i.UV6Kind:
          return !0
      }
      return !1
    }

    function hq(ss) {
      const Ms = Math.sqrt(ss.x * ss.x + ss.y * ss.y + ss.z * ss.z);
      Ms > 0 && (ss.x /= Ms, ss.y /= Ms, ss.z /= Ms)
    }

    function Nq(ss) {
      return ss.x *= -1, ss
    }

    function uq(ss) {
      if (ss.x * ss.x + ss.y * ss.y > .5) {
        const Ms = Math.abs(ss.x),
          qs = Math.abs(ss.y);
        if (Ms > qs) {
          const qs = Math.sign(ss.x);
          ss.x = Ms, ss.y *= -qs, ss.z *= -qs, ss.w *= qs
        } else {
          const Ms = Math.sign(ss.y);
          ss.x *= -Ms, ss.y = qs, ss.z *= Ms, ss.w *= -Ms
        }
      } else {
        const Ms = Math.abs(ss.z),
          qs = Math.abs(ss.w);
        if (Ms > qs) {
          const qs = Math.sign(ss.z);
          ss.x *= -qs, ss.y *= qs, ss.z = Ms, ss.w *= -qs
        } else {
          const Ms = Math.sign(ss.w);
          ss.x *= Ms, ss.y *= -Ms, ss.z *= -Ms, ss.w = qs
        }
      }
      return ss
    }

    function Vq(ss) {
      ss.BPs(-ss.z, ss.w, ss.x, -ss.y)
    }

    function wq(ss, Ms) {
      const qs = Ps.uB.FromArrayToRef(Ms.translation || [0, 0, 0], 0, Ps.TmpVectors.uB[0]),
        as = Ps.Quaternion.FromArrayToRef(Ms.rotation || [0, 0, 0, 1], 0, Ps.TmpVectors.Quaternion[0]),
        Ys = Ps.Matrix.ComposeToRef(fq, as, qs, Ps.TmpVectors.Matrix[0]),
        bs = Ps.uB.FromArrayToRef(ss.translation || [0, 0, 0], 0, Ps.TmpVectors.uB[2]),
        gs = Ps.Quaternion.FromArrayToRef(ss.rotation || [0, 0, 0, 1], 0, Ps.TmpVectors.Quaternion[1]),
        vs = Ps.Matrix.ComposeToRef(fq, gs, bs, Ps.TmpVectors.Matrix[1]);
      Ys.multiplyToRef(vs, vs), vs.decompose(void 0, as, qs), qs.equalsWithEpsilon(lq, xq.c) ? delete Ms.translation : Ms.translation = qs.mbs(), as.equalsWithEpsilon(Aq, xq.c) ? delete Ms.rotation : Ms.rotation = as.mbs(), Ms.scale && delete Ms.scale
    }

    function rq(ss, Ms) {
      if (!(Ms instanceof Xs.d)) return !1;
      if (!(1 === Ms.getChildren().length && 0 === ss.getChildren().length && ss.parent === Ms)) return !1;
      const qs = ss.kN(),
        Ps = ss instanceof kq.e && !qs.useRightHandedSystem ? Rq : fq;
      return !!Ms.oX.equalsWithEpsilon(Ps, xq.c) || (ps.e.Warn(`Cannot collapse node ${ss.name} into parent node ${Ms.name} with modified scaling.`), !1)
    }

    function jq(ss) {
      if (ss instanceof Array) {
        const Ms = new Float32Array(ss);
        return new Uint8Array(Ms.buffer, Ms.byteOffset, Ms.byteLength)
      }
      return ArrayBuffer.isView(ss) ? new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength) : new Uint8Array(ss)
    }

    function mq(ss, Ms) {
      for (const [qs, Ps] of Object.entries(ss)) {
        const as = Ms[qs];
        (Array.isArray(Ps) && Array.isArray(as) && sP(Ps, as) || Ps === as) && delete ss[qs]
      }
      return ss
    }

    function sP(ss, Ms) {
      return ss.length === Ms.length && ss.every(((ss, qs) => ss === Ms[qs]))
    }
    const MP = new Map([
      [Int8Array, (ss, Ms, qs) => ss.setInt8(Ms, qs)],
      [Uint8Array, (ss, Ms, qs) => ss.setUint8(Ms, qs)],
      [Uint8ClampedArray, (ss, Ms, qs) => ss.setUint8(Ms, qs)],
      [Int16Array, (ss, Ms, qs) => ss.setInt16(Ms, qs, !0)],
      [Uint16Array, (ss, Ms, qs) => ss.setUint16(Ms, qs, !0)],
      [Int32Array, (ss, Ms, qs) => ss.setInt32(Ms, qs, !0)],
      [Uint32Array, (ss, Ms, qs) => ss.setUint32(Ms, qs, !0)],
      [Float32Array, (ss, Ms, qs) => ss.setFloat32(Ms, qs, !0)],
      [Float64Array, (ss, Ms, qs) => ss.setFloat64(Ms, qs, !0)]
    ]);
    class qP {
      writeTypedArray(ss) {
        this._checkGrowBuffer(ss.byteLength);
        const Ms = MP.get(ss.constructor);
        for (let qs = 0; qs < ss.length; qs++) Ms(this._dataView, this._byteOffset, ss[qs]), this._byteOffset += ss.BYTES_PER_ELEMENT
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
        const Ms = this.byteOffset + ss;
        if (Ms > this._data.byteLength) {
          const ss = new Uint8Array(2 * Ms);
          ss.set(this._data), this._data = ss, this._dataView = new DataView(this._data.buffer)
        }
      }
    }

    function PP(ss) {
      return ss % 4 === 0 ? 4 : ss % 2 === 0 ? 2 : 1
    }
    class aP {
      constructor() {
        this._bufferViewToData = new Map, this._bufferViewToProperties = new Map, this._accessorToBufferView = new Map
      }
      generateBinary(ss) {
        let Ms = 0;
        this._bufferViewToData.forEach((ss => {
          Ms += ss.byteLength
        }));
        const qs = new qP(Ms),
          Ps = Array.from(this._bufferViewToData.keys()).sort(((ss, Ms) => PP(Ms.byteLength) - PP(ss.byteLength)));
        for (const as of Ps) {
          as.byteOffset = qs.byteOffset, ss.push(as);
          const Ms = ss.length - 1,
            Ps = this.getPropertiesWithBufferView(as);
          for (const ss of Ps) ss.bufferView = Ms;
          qs.writeTypedArray(this._bufferViewToData.get(as)), this._bufferViewToData.delete(as)
        }
        return qs.getOutputData()
      }
      createBufferView(ss, Ms) {
        const qs = {
          buffer: 0,
          byteOffset: void 0,
          byteLength: ss.byteLength,
          byteStride: Ms
        };
        return this._bufferViewToData.set(qs, ss), qs
      }
      createAccessor(ss, Ms, qs, Ps, as, Ys, bs) {
        this._verifyBufferView(ss);
        const gs = {
          bufferView: void 0,
          componentType: qs,
          count: Ps,
          type: Ms,
          min: Ys?.min,
          max: Ys?.max,
          normalized: bs,
          byteOffset: as
        };
        return this.setBufferView(gs, ss), this._accessorToBufferView.set(gs, ss), gs
      }
      setBufferView(ss, Ms) {
        this._verifyBufferView(Ms);
        this.getPropertiesWithBufferView(Ms).push(ss)
      }
      removeBufferView(ss) {
        const Ms = this.getPropertiesWithBufferView(ss);
        for (const qs of Ms) void 0 !== qs.bufferView && delete qs.bufferView;
        this._bufferViewToData.delete(ss), this._bufferViewToProperties.delete(ss), this._accessorToBufferView.forEach(((Ms, qs) => {
          Ms === ss && (void 0 !== qs.byteOffset && delete qs.byteOffset, this._accessorToBufferView.delete(qs))
        }))
      }
      getBufferView(ss) {
        const Ms = this._accessorToBufferView.get(ss);
        return this._verifyBufferView(Ms), Ms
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
    var YP = qs(43751);
    (0, YP.e)();
    var bP = qs(43979);
    (0, bP.e)();
    var gP = qs(43793),
      vP = qs(44578);
    (0, vP.h)();
    let FP = (() => {
      var ss;
      let Ms, qs, Ps = [],
        as = [],
        Ys = [],
        bs = [];
      return ss = class {
        get influence() {
          return this._influence
        }
        set influence(ss) {
          if (this._influence === ss) return;
          const Ms = this._influence;
          this._influence = ss, this.onInfluenceChanged.hasObservers() && this.onInfluenceChanged.notifyObservers(0 === Ms || 0 === ss)
        }
        get animationPropertiesOverride() {
          return !this._animationPropertiesOverride && this._scene ? this._scene.animationPropertiesOverride : this._animationPropertiesOverride
        }
        set animationPropertiesOverride(ss) {
          this._animationPropertiesOverride = ss
        }
        constructor(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            gs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
          this.name = ss, this.animations = [], this._positions = null, this._normals = null, this._tangents = null, this._uvs = null, this._uv2s = null, this._colors = null, this._uniqueId = 0, this.onInfluenceChanged = new qq.d, this._onDataLayoutChanged = new qq.d, this.id = (0, cs.m)(this, Ps, void 0), this.morphTargetManager = ((0, cs.m)(this, as), (0, cs.m)(this, Ys, null)), this._animationPropertiesOverride = ((0, cs.m)(this, bs), null), this.id = ss, this.morphTargetManager = gs, this._scene = qs || Os.d.LastCreatedScene, this.influence = Ms, this._scene && (this._uniqueId = this._scene.getUniqueId())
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
        nzs(ss) {
          const Ms = this.hasPositions;
          this._positions = ss, Ms !== this.hasPositions && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getPositions() {
          return this._positions
        }
        setNormals(ss) {
          const Ms = this.hasNormals;
          this._normals = ss, Ms !== this.hasNormals && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getNormals() {
          return this._normals
        }
        setTangents(ss) {
          const Ms = this.hasTangents;
          this._tangents = ss, Ms !== this.hasTangents && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getTangents() {
          return this._tangents
        }
        setUVs(ss) {
          const Ms = this.hasUVs;
          this._uvs = ss, Ms !== this.hasUVs && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUVs() {
          return this._uvs
        }
        setUV2s(ss) {
          const Ms = this.hasUV2s;
          this._uv2s = ss, Ms !== this.hasUV2s && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUV2s() {
          return this._uv2s
        }
        setColors(ss) {
          const Ms = this.hasColors;
          this._colors = ss, Ms !== this.hasColors && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getColors() {
          return this._colors
        }
        clone() {
          const Ms = EM.e.Clone((() => new ss(this.name, this.influence, this._scene, this.morphTargetManager)), this);
          return Ms._positions = this._positions, Ms._normals = this._normals, Ms._tangents = this._tangents, Ms._uvs = this._uvs, Ms._uv2s = this._uv2s, Ms._colors = this._colors, Ms
        }
        serialize() {
          const ss = {};
          return ss.name = this.name, ss.influence = this.influence, null != this.id && (ss.id = this.id), ss.uniqueId = this.uniqueId, ss.positions = Array.prototype.slice.call(this.getPositions()), this.hasNormals && (ss.normals = Array.prototype.slice.call(this.getNormals())), this.hasTangents && (ss.tangents = Array.prototype.slice.call(this.getTangents())), this.hasUVs && (ss.uvs = Array.prototype.slice.call(this.getUVs())), this.hasUV2s && (ss.uv2s = Array.prototype.slice.call(this.getUV2s())), this.hasColors && (ss.colors = Array.prototype.slice.call(this.getColors())), EM.e.AppendSerializedAnimations(this, ss), ss
        }
        getClassName() {
          return "MorphTarget"
        }
        static Parse(Ms, qs) {
          let Ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
          const as = new ss(Ms.name, Ms.influence, qs, Ps);
          if (as.nzs(Ms.positions), null != Ms.id && (as.id = Ms.id), Ms.normals && as.setNormals(Ms.normals), Ms.tangents && as.setTangents(Ms.tangents), Ms.uvs && as.setUVs(Ms.uvs), Ms.uv2s && as.setUV2s(Ms.uv2s), Ms.colors && as.setColors(Ms.colors), Ms.animations) {
            for (let ss = 0; ss < Ms.animations.length; ss++) {
              const qs = Ms.animations[ss],
                Ps = (0, CM.b)("BABYLON.Animation");
              Ps && as.animations.push(Ps.Parse(qs))
            }
            Ms.autoAnimate && qs && qs.beginAnimation(as, Ms.autoAnimateFrom, Ms.autoAnimateTo, Ms.autoAnimateLoop, Ms.autoAnimateSpeed || 1)
          }
          return as
        }
        static FromMesh(Ms, qs, Ps) {
          qs || (qs = Ms.name);
          const as = new ss(qs, Ps, Ms.kN(), Ms.morphTargetManager);
          return as.nzs(Ms.getVerticesData(fs.g.PositionKind)), Ms.isVerticesDataPresent(fs.g.NormalKind) && as.setNormals(Ms.getVerticesData(fs.g.NormalKind)), Ms.isVerticesDataPresent(fs.g.TangentKind) && as.setTangents(Ms.getVerticesData(fs.g.TangentKind)), Ms.isVerticesDataPresent(fs.g.UVKind) && as.setUVs(Ms.getVerticesData(fs.g.UVKind)), Ms.isVerticesDataPresent(fs.g.UV2Kind) && as.setUV2s(Ms.getVerticesData(fs.g.UV2Kind)), Ms.isVerticesDataPresent(fs.g.ColorKind) && as.setColors(Ms.getVerticesData(fs.g.ColorKind)), as
        }
      }, (() => {
        const gs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Ms = [(0, Ss.M)()], qs = [(0, Ss.M)()], (0, cs.i)(null, null, Ms, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: ss => "id" in ss,
            get: ss => ss.id,
            set: (ss, Ms) => {
              ss.id = Ms
            }
          },
          metadata: gs
        }, Ps, as), (0, cs.i)(null, null, qs, {
          kind: "field",
          name: "morphTargetManager",
          static: !1,
          private: !1,
          access: {
            has: ss => "morphTargetManager" in ss,
            get: ss => ss.morphTargetManager,
            set: (ss, Ms) => {
              ss.morphTargetManager = Ms
            }
          },
          metadata: gs
        }, Ys, bs), gs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: gs
        })
      })(), ss
    })();
    var zP, XP = qs(44644),
      dP = qs(43785);
    ! function(ss) {
      ss[ss.INTANGENT = 0] = "INTANGENT", ss[ss.OUTTANGENT = 1] = "OUTTANGENT"
    }(zP || (zP = {}));
    class oP {
      static _IsTransformable(ss) {
        return ss && (ss instanceof Xs.d || ss instanceof YP.b || ss instanceof dP.e)
      }
      static _CreateNodeAnimation(ss, Ms, qs, Ps, Ys) {
        if (this._IsTransformable(ss)) {
          const bs = [],
            gs = [],
            vs = Ms.getKeys(),
            Fs = oP._CalculateMinMaxKeyFrames(vs),
            zs = oP._DeduceInterpolation(vs, qs, Ps),
            Xs = zs.interpolationType,
            ds = zs.shouldBakeAnimation;
          if (ds ? oP._CreateBakedAnimation(ss, Ms, qs, Fs.min, Fs.max, Ms.framePerSecond, Ys, bs, gs, Fs, Ps) : "LINEAR" === Xs || "STEP" === Xs ? oP._CreateLinearOrStepAnimation(ss, Ms, qs, bs, gs, Ps) : "CUBICSPLINE" === Xs ? oP._CreateCubicSplineAnimation(ss, Ms, qs, bs, gs, Ps) : oP._CreateBakedAnimation(ss, Ms, qs, Fs.min, Fs.max, Ms.framePerSecond, Ys, bs, gs, Fs, Ps), bs.length && gs.length) {
            return {
              inputs: bs,
              outputs: gs,
              samplerInterpolation: Xs,
              inputsMin: ds ? Fs.min : as.Tools.FloatRound(Fs.min / Ms.framePerSecond),
              inputsMax: ds ? Fs.max : as.Tools.FloatRound(Fs.max / Ms.framePerSecond)
            }
          }
        }
        return null
      }
      static _DeduceAnimationInfo(ss) {
        let Ms = null,
          qs = "VEC3",
          Ps = !1;
        const Ys = ss.targetProperty.split(".");
        switch (Ys[0]) {
          case "oX":
            Ms = "scale";
            break;
          case "position":
            Ms = "translation";
            break;
          case "rotation":
            qs = "VEC4", Ms = "rotation";
            break;
          case "rotationQuaternion":
            qs = "VEC4", Ps = !0, Ms = "rotation";
            break;
          case "influence":
            qs = "SCALAR", Ms = "weights";
            break;
          default:
            as.Tools.Error(`Unsupported animatable property ${Ys[0]}`)
        }
        return Ms ? {
          animationChannelTargetPath: Ms,
          dataAccessorType: qs,
          useQuaternion: Ps
        } : (as.Tools.Error("animation channel target path and data accessor type could be deduced"), null)
      }
      static _CreateNodeAnimationFromNodeAnimations(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs) {
        let Xs;
        if (oP._IsTransformable(ss) && ss.animations)
          for (const ds of ss.animations) {
            if (zs && !zs(ds)) continue;
            const as = oP._DeduceAnimationInfo(ds);
            as && (Xs = {
              name: ds.name,
              samplers: [],
              channels: []
            }, oP._AddAnimation(`${ds.name}`, ds.hasRunningRuntimeAnimations ? Ms : Xs, ss, ds, as.dataAccessorType, as.animationChannelTargetPath, Ps, Ys, bs, gs, as.useQuaternion, vs, Fs), Xs.samplers.length && Xs.channels.length && qs.push(Xs))
          }
      }
      static _CreateMorphTargetAnimationFromMorphTargetAnimations(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs) {
        let Xs;
        if (ss instanceof XP.e) {
          const as = ss.morphTargetManager;
          if (as)
            for (let ds = 0; ds < as.numTargets; ++ds) {
              const os = as.getTarget(ds);
              for (const Bs of os.animations) {
                if (zs && !zs(Bs)) continue;
                const os = new vP.e(`${Bs.name}`, "influence", Bs.framePerSecond, Bs.dataType, Bs.Fs, Bs.enableBlending),
                  Os = [],
                  is = Bs.getKeys();
                for (let ss = 0; ss < is.length; ++ss) {
                  const Ms = is[ss];
                  for (let ss = 0; ss < as.numTargets; ++ss) ss == ds ? Os.push(Ms) : Os.push({
                    frame: Ms.frame,
                    value: 0
                  })
                }
                os.setKeys(Os, !0);
                const Ds = oP._DeduceAnimationInfo(os);
                Ds && (Xs = {
                  name: os.name,
                  samplers: [],
                  channels: []
                }, oP._AddAnimation(Bs.name, Bs.hasRunningRuntimeAnimations ? Ms : Xs, ss, os, Ds.dataAccessorType, Ds.animationChannelTargetPath, Ps, Ys, bs, gs, Ds.useQuaternion, vs, Fs, as.numTargets), Xs.samplers.length && Xs.channels.length && qs.push(Xs))
              }
            }
        }
      }
      static _CreateNodeAndMorphAnimationFromAnimationGroups(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs) {
        let zs;
        if (ss.animationGroups) {
          const Xs = ss.animationGroups;
          for (const ds of Xs) {
            const Xs = new Map,
              os = new Map,
              Bs = new Set,
              Os = ds.to - ds.from;
            zs = {
              name: ds.name,
              channels: [],
              samplers: []
            };
            for (let Ms = 0; Ms < ds.targetedAnimations.length; ++Ms) {
              const Fs = ds.targetedAnimations[Ms],
                Os = Fs.target,
                is = Fs.animation;
              if (vs && !vs(is)) continue;
              const Ds = gs.has(Os);
              if (this._IsTransformable(Os) || 1 === Os.length && this._IsTransformable(Os[0])) {
                const ss = oP._DeduceAnimationInfo(Fs.animation);
                if (ss) {
                  const Ms = this._IsTransformable(Os) ? Os : this._IsTransformable(Os[0]) ? Os[0] : null;
                  Ms && oP._AddAnimation(`${is.name}`, zs, Ms, is, ss.dataAccessorType, ss.animationChannelTargetPath, qs, Ps, as, Ys, ss.useQuaternion, bs, Ds)
                }
              } else if (Os instanceof FP || 1 === Os.length && Os[0] instanceof FP) {
                if (oP._DeduceAnimationInfo(Fs.animation)) {
                  const Ms = Os instanceof FP ? Os : Os[0];
                  if (Ms) {
                    const qs = ss.morphTargetManagers.find((ss => {
                      for (let qs = 0; qs < ss.numTargets; ++qs)
                        if (ss.getTarget(qs) === Ms) return !0;
                      return !1
                    }));
                    if (qs) {
                      const Ps = ss.meshes.find((ss => ss.morphTargetManager === qs));
                      Ps && (Xs.has(Ps) || Xs.set(Ps, new Map), Xs.get(Ps)?.set(Ms, is), Bs.add(Ps), os.set(Ps, is))
                    }
                  }
                }
              }
            }
            Bs.forEach((ss => {
              const Ms = ss.morphTargetManager;
              let gs = null;
              const vs = [],
                Fs = os.get(ss).getKeys(),
                Bs = Fs.length;
              for (let qs = 0; qs < Bs; ++qs)
                for (let Ps = 0; Ps < Ms.numTargets; ++Ps) {
                  const as = Ms.getTarget(Ps),
                    Ys = Xs.get(ss);
                  if (Ys) {
                    const Ms = Ys.get(as);
                    Ms ? (gs || (gs = new vP.e(`${ds.name}_${ss.name}_MorphWeightAnimation`, "influence", Ms.framePerSecond, vP.e.ANIMATIONTYPE_FLOAT, Ms.Fs, Ms.enableBlending)), vs.push(Ms.getKeys()[qs])) : vs.push({
                      frame: ds.from + Os / Bs * qs,
                      value: as.influence,
                      inTangent: Fs[0].inTangent ? 0 : void 0,
                      outTangent: Fs[0].outTangent ? 0 : void 0
                    })
                  }
                }
              gs.setKeys(vs, !0);
              const is = oP._DeduceAnimationInfo(gs);
              is && oP._AddAnimation(`${ds.name}_${ss.name}_MorphWeightAnimation`, zs, ss, gs, is.dataAccessorType, is.animationChannelTargetPath, qs, Ps, as, Ys, is.useQuaternion, bs, !1, Ms?.numTargets)
            })), zs.channels.length && zs.samplers.length && (Fs?.set(ds, Ms.length), Ms.push(zs))
          }
        }
      }
      static _AddAnimation(ss, Ms, qs, as, Ys, bs, gs, vs, Fs, zs, Xs, ds, os, Bs) {
        const Os = oP._CreateNodeAnimation(qs, as, bs, Xs, ds);
        let is, Ds, ts, Gs, Zs, Us;
        if (Os) {
          if (Bs) {
            let ss, Ms = 0;
            const qs = [];
            for (; Os.inputs.length > 0;) ss = Os.inputs.shift(), Ms % Bs == 0 && qs.push(ss), Ms++;
            Os.inputs = qs
          }
          const ss = gs.get(qs),
            as = new Float32Array(Os.inputs);
          is = vs.createBufferView(as), Ds = vs.createAccessor(is, "SCALAR", 5126, Os.inputs.length, void 0, {
            min: [Os.inputsMin],
            max: [Os.inputsMax]
          }), zs.push(Ds), ts = zs.length - 1;
          const Fs = new Ps.Quaternion,
            Xs = new Ps.uB,
            ds = new Ps.uB,
            Qs = qs instanceof YP.b,
            Ws = Cq(Ys),
            Es = new Float32Array(Os.outputs.length * Ws);
          Os.outputs.forEach((function(ss, Ms) {
            let qs = ss;
            switch (bs) {
              case "translation":
                os && (Ps.uB.FromArrayToRef(ss, 0, ds), Nq(ds), ds.toArray(qs));
                break;
              case "rotation":
                4 === ss.length ? Ps.Quaternion.FromArrayToRef(ss, 0, Fs) : (qs = new Array(4), Ps.uB.FromArrayToRef(ss, 0, Xs), Ps.Quaternion.FromEulerVectorToRef(Xs, Fs)), os && (uq(Fs), Qs && Vq(Fs)), Fs.toArray(qs)
            }
            Es.set(qs, Ms * Ws)
          })), is = vs.createBufferView(Es), Ds = vs.createAccessor(is, Ys, 5126, Os.outputs.length), zs.push(Ds), Gs = zs.length - 1, Zs = {
            interpolation: Os.samplerInterpolation,
            input: ts,
            output: Gs
          }, Ms.samplers.push(Zs), Us = {
            sampler: Ms.samplers.length - 1,
            target: {
              node: ss,
              path: bs
            }
          }, Ms.channels.push(Us)
        }
      }
      static _CreateBakedAnimation(ss, Ms, qs, Ys, bs, gs, vs, Fs, zs, Xs, ds) {
        let os;
        const Bs = Ps.Quaternion.Identity();
        let Os, is, Ds, ts, Gs, Zs = null,
          Us = null;
        Xs.min = as.Tools.FloatRound(Ys / gs);
        const Qs = Ms.getKeys();
        for (let Ps = 0, Ws = Qs.length; Ps < Ws; ++Ps) {
          if (is = Qs[Ps], Ps + 1 < Ws)
            if (Ds = Qs[Ps + 1], is.value.equals && is.value.equals(Ds.value) || is.value === Ds.value) {
              if (0 !== Ps) continue;
              Gs = is.frame
            } else Gs = Ds.frame;
          else {
            if (ts = Qs[Ps - 1], is.value.equals && is.value.equals(ts.value) || is.value === ts.value) continue;
            Gs = bs
          }
          if (Gs)
            for (let Ps = is.frame; Ps <= Gs; Ps += vs) {
              if (Os = as.Tools.FloatRound(Ps / gs), Os === Zs) continue;
              Zs = Os, Us = Os;
              const Ys = {
                key: 0,
                repeatCount: 0,
                Fs: Ms.Fs
              };
              os = Ms._interpolate(Ps, Ys), oP._SetInterpolatedValue(ss, os, Os, Ms, qs, Bs, Fs, zs, ds)
            }
        }
        Us && (Xs.max = Us)
      }
      static _ConvertFactorToVector3OrQuaternion(ss, Ms, qs, Ys, bs) {
        const gs = oP._GetBasePositionRotationOrScale(Ms, Ys, bs),
          vs = qs.targetProperty.split("."),
          Fs = vs ? vs[1] : "",
          zs = bs ? Ps.Quaternion.FromArray(gs).normalize() : Ps.uB.FromArray(gs);
        switch (Fs) {
          case "x":
          case "y":
          case "z":
            zs[Fs] = ss;
            break;
          case "w":
            zs.w = ss;
            break;
          default:
            as.Tools.Error(`glTFAnimation: Unsupported component name "${Fs}"!`)
        }
        return zs
      }
      static _SetInterpolatedValue(ss, Ms, qs, as, Ys, bs, gs, vs, Fs) {
        let zs;
        gs.push(qs), "weights" !== Ys ? (as.dataType === vP.e.ANIMATIONTYPE_FLOAT && (Ms = this._ConvertFactorToVector3OrQuaternion(Ms, ss, as, Ys, Fs)), "rotation" === Ys ? (Fs ? bs = Ms : (zs = Ms, Ps.Quaternion.RotationYawPitchRollToRef(zs.y, zs.x, zs.z, bs)), vs.push(bs.mbs())) : (zs = Ms, vs.push(zs.mbs()))) : vs.push([Ms])
      }
      static _CreateLinearOrStepAnimation(ss, Ms, qs, Ps, as, Ys) {
        for (const bs of Ms.getKeys()) Ps.push(bs.frame / Ms.framePerSecond), oP._AddKeyframeValue(bs, Ms, as, qs, ss, Ys)
      }
      static _CreateCubicSplineAnimation(ss, Ms, qs, Ps, as, Ys) {
        Ms.getKeys().forEach((function(bs) {
          Ps.push(bs.frame / Ms.framePerSecond), oP._AddSplineTangent(zP.INTANGENT, as, qs, "CUBICSPLINE", bs, Ys), oP._AddKeyframeValue(bs, Ms, as, qs, ss, Ys), oP._AddSplineTangent(zP.OUTTANGENT, as, qs, "CUBICSPLINE", bs, Ys)
        }))
      }
      static _GetBasePositionRotationOrScale(ss, Ms, qs) {
        let as;
        if ("rotation" === Ms)
          if (qs) {
            as = (ss.rotationQuaternion ?? Ps.Quaternion.Identity()).mbs()
          } else {
            as = (ss.rotation ?? Ps.uB.Zero()).mbs()
          }
        else if ("translation" === Ms) {
          as = (ss.position ?? Ps.uB.Zero()).mbs()
        } else {
          as = (ss.oX ?? Ps.uB.One()).mbs()
        }
        return as
      }
      static _AddKeyframeValue(ss, Ms, qs, Ys, bs, gs) {
        let vs;
        const Fs = Ms.dataType;
        if (Fs === vP.e.ANIMATIONTYPE_VECTOR3) {
          let Ms = ss.value.mbs();
          if ("rotation" === Ys) {
            const ss = Ps.uB.FromArray(Ms);
            Ms = Ps.Quaternion.RotationYawPitchRoll(ss.y, ss.x, ss.z).mbs()
          }
          qs.push(Ms)
        } else if (Fs === vP.e.ANIMATIONTYPE_FLOAT) {
          if ("weights" === Ys) qs.push([ss.value]);
          else if (vs = this._ConvertFactorToVector3OrQuaternion(ss.value, bs, Ms, Ys, gs), vs) {
            if ("rotation" === Ys) {
              const ss = gs ? vs : Ps.Quaternion.RotationYawPitchRoll(vs.y, vs.x, vs.z).normalize();
              qs.push(ss.mbs())
            }
            qs.push(vs.mbs())
          }
        } else Fs === vP.e.ANIMATIONTYPE_QUATERNION ? qs.push(ss.value.normalize().mbs()) : as.Tools.Error("glTFAnimation: Unsupported key frame values for animation!")
      }
      static _DeduceInterpolation(ss, Ms, qs) {
        let Ps, as, Ys = !1;
        if ("rotation" === Ms && !qs) return {
          interpolationType: "LINEAR",
          shouldBakeAnimation: !0
        };
        for (let bs = 0, gs = ss.length; bs < gs; ++bs)
          if (as = ss[bs], as.inTangent || as.outTangent)
            if (Ps) {
              if ("CUBICSPLINE" !== Ps) {
                Ps = "LINEAR", Ys = !0;
                break
              }
            } else Ps = "CUBICSPLINE";
        else if (Ps) {
          if ("CUBICSPLINE" === Ps || as.interpolation && 1 === as.interpolation && "STEP" !== Ps) {
            Ps = "LINEAR", Ys = !0;
            break
          }
        } else Ps = as.interpolation && 1 === as.interpolation ? "STEP" : "LINEAR";
        return Ps || (Ps = "LINEAR"), {
          interpolationType: Ps,
          shouldBakeAnimation: Ys
        }
      }
      static _AddSplineTangent(ss, Ms, qs, as, Ys, bs) {
        let gs;
        const vs = ss === zP.INTANGENT ? Ys.inTangent : Ys.outTangent;
        if ("CUBICSPLINE" === as) {
          if ("rotation" === qs)
            if (vs)
              if (bs) gs = vs.mbs();
              else {
                const ss = vs;
                gs = Ps.Quaternion.RotationYawPitchRoll(ss.y, ss.x, ss.z).mbs()
              }
          else gs = [0, 0, 0, 0];
          else gs = "weights" === qs ? vs ? [vs] : [0] : vs ? vs.mbs() : [0, 0, 0];
          Ms.push(gs)
        }
      }
      static _CalculateMinMaxKeyFrames(ss) {
        let Ms = 1 / 0,
          qs = -1 / 0;
        return ss.forEach((function(ss) {
          Ms = Math.min(Ms, ss.frame), qs = Math.max(qs, ss.frame)
        })), {
          min: Ms,
          max: qs
        }
      }
    }

    function BP(ss, Ms, qs, Ys, bs, gs) {
      const vs = {
          attributes: {},
          influence: ss.influence,
          name: ss.name
        },
        Fs = Ms.geometry;
      if (!Fs) return as.Tools.Warn("Attempted to export morph target data from a mesh without geometry. This should not happen."), vs;
      const Xs = gs ? -1 : 1,
        ds = Ps.uB.Zero();
      let os, Bs;
      if (ss.hasPositions) {
        const Ys = ss.getPositions(),
          gs = Fs.getVerticesData(zs.i.PositionKind);
        if (gs) {
          const ss = new Float32Array(gs.length),
            Ms = [1 / 0, 1 / 0, 1 / 0],
            as = [-1 / 0, -1 / 0, -1 / 0];
          Bs = gs.length / 3, os = 0;
          for (let qs = os; qs < Bs; ++qs) {
            const bs = Ps.uB.FromArray(gs, 3 * qs);
            Ps.uB.FromArray(Ys, 3 * qs).subtractToRef(bs, ds), ds.x *= Xs, Ms[0] = Math.min(Ms[0], ds.x), as[0] = Math.max(as[0], ds.x), Ms[1] = Math.min(Ms[1], ds.y), as[1] = Math.max(as[1], ds.y), Ms[2] = Math.min(Ms[2], ds.z), as[2] = Math.max(as[2], ds.z), ss[3 * qs] = ds.x, ss[3 * qs + 1] = ds.y, ss[3 * qs + 2] = ds.z
          }
          const Fs = qs.createBufferView(ss, 12),
            zs = qs.createAccessor(Fs, "VEC3", 5126, Ys.length / 3, 0, {
              min: Ms,
              max: as
            });
          bs.push(zs), vs.attributes.POSITION = bs.length - 1
        } else as.Tools.Warn(`Morph target positions for mesh ${Ms.name} were not exported. Mesh does not have position vertex data`)
      }
      if (ss.hasNormals) {
        const Ys = ss.getNormals(),
          gs = Fs.getVerticesData(zs.i.NormalKind);
        if (gs) {
          const ss = new Float32Array(gs.length);
          Bs = gs.length / 3, os = 0;
          for (let qs = os; qs < Bs; ++qs) {
            const Ms = Ps.uB.FromArray(gs, 3 * qs).normalize();
            Ps.uB.FromArray(Ys, 3 * qs).normalize().subtractToRef(Ms, ds), ss[3 * qs] = ds.x * Xs, ss[3 * qs + 1] = ds.y, ss[3 * qs + 2] = ds.z
          }
          const Ms = qs.createBufferView(ss, 12),
            as = qs.createAccessor(Ms, "VEC3", 5126, Ys.length / 3, 0);
          bs.push(as), vs.attributes.NORMAL = bs.length - 1
        } else as.Tools.Warn(`Morph target normals for mesh ${Ms.name} were not exported. Mesh does not have normals vertex data`)
      }
      if (ss.hasTangents) {
        const Ys = ss.getTangents(),
          gs = Fs.getVerticesData(zs.i.TangentKind);
        if (gs) {
          Bs = gs.length / 4;
          const ss = new Float32Array(3 * Bs);
          os = 0;
          for (let qs = os; qs < Bs; ++qs) {
            const Ms = Ps.uB.FromArray(gs, 4 * qs);
            hq(Ms);
            const as = Ps.uB.FromArray(Ys, 3 * qs);
            hq(as), as.subtractToRef(Ms, ds), ss[3 * qs] = ds.x * Xs, ss[3 * qs + 1] = ds.y, ss[3 * qs + 2] = ds.z
          }
          const Ms = qs.createBufferView(ss, 12),
            as = qs.createAccessor(Ms, "VEC3", 5126, Bs, 0);
          bs.push(as), vs.attributes.TANGENT = bs.length - 1
        } else as.Tools.Warn(`Morph target tangents for mesh ${Ms.name} were not exported. Mesh does not have tangents vertex data`)
      }
      if (ss.hasColors) {
        const Ys = ss.getColors(),
          gs = Fs.getVerticesData(zs.i.ColorKind),
          Xs = Fs.getVertexBuffer(zs.i.ColorKind);
        if (gs && Xs) {
          const ss = Xs.getSize();
          Bs = gs.length / ss;
          const Ms = new Float32Array(Bs * ss);
          os = 0;
          for (let qs = os; qs < Bs; ++qs)
            if (3 === ss) {
              const as = Ps.uB.FromArray(gs, qs * ss);
              Ps.uB.FromArray(Ys, qs * ss).subtractToRef(as, ds), Ms[3 * qs] = ds.x, Ms[3 * qs + 1] = ds.y, Ms[3 * qs + 2] = ds.z
            } else if (4 === ss) {
            const as = new Ps.Vector4,
              bs = Ps.Vector4.FromArray(gs, qs * ss);
            Ps.Vector4.FromArray(Ys, qs * ss).subtractToRef(bs, as), Ms[4 * qs] = as.x, Ms[4 * qs + 1] = as.y, Ms[4 * qs + 2] = as.z, Ms[4 * qs + 3] = as.w
          } else as.Tools.Warn(`Unsupported number of components for color attribute: ${ss}`);
          const Fs = qs.createBufferView(Ms, 4 * ss),
            zs = qs.createAccessor(Fs, 3 === ss ? "VEC3" : "VEC4", 5126, Bs, 0);
          bs.push(zs), vs.attributes.COLOR_0 = bs.length - 1
        } else as.Tools.Warn(`Morph target colors for mesh ${Ms.name} were not exported. Mesh does not have colors vertex data`)
      }
      return vs
    }
    var OP = qs(56491);
    class JP {}
    JP.DEFAULT_COLOR = Ns.c.White(), JP.DEFAULT_WIDTH_ATTENUATED = 1, JP.DEFAULT_WIDTH = .1;
    var iP = qs(44570);
    class DP {
      constructor(ss) {
        this._paths = [], this._tempPaths = [], this._holes = [], this._resolution = ss
      }
      moveTo(ss, Ms) {
        this._currentPath = new iP.g(ss, Ms), this._tempPaths.push(this._currentPath)
      }
      lineTo(ss, Ms) {
        this._currentPath.addLineTo(ss, Ms)
      }
      quadraticCurveTo(ss, Ms, qs, Ps) {
        this._currentPath.addQuadraticCurveTo(ss, Ms, qs, Ps, this._resolution)
      }
      bezierCurveTo(ss, Ms, qs, Ps, as, Ys) {
        this._currentPath.addBezierCurveTo(ss, Ms, qs, Ps, as, Ys, this._resolution)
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

    function tP(ss, Ms, qs, Ps, as, Ys) {
      const bs = Ys.glyphs[ss] || Ys.glyphs["?"];
      if (!bs) return null;
      const gs = new DP(as);
      if (bs.o) {
        const ss = bs.o.split(" ");
        for (let as = 0, Ys = ss.length; as < Ys;) {
          switch (ss[as++]) {
            case "m": {
              const Ys = parseInt(ss[as++]) * Ms + qs,
                bs = parseInt(ss[as++]) * Ms + Ps;
              gs.moveTo(Ys, bs);
              break
            }
            case "l": {
              const Ys = parseInt(ss[as++]) * Ms + qs,
                bs = parseInt(ss[as++]) * Ms + Ps;
              gs.lineTo(Ys, bs);
              break
            }
            case "q": {
              const Ys = parseInt(ss[as++]) * Ms + qs,
                bs = parseInt(ss[as++]) * Ms + Ps,
                vs = parseInt(ss[as++]) * Ms + qs,
                Fs = parseInt(ss[as++]) * Ms + Ps;
              gs.quadraticCurveTo(vs, Fs, Ys, bs);
              break
            }
            case "b": {
              const Ys = parseInt(ss[as++]) * Ms + qs,
                bs = parseInt(ss[as++]) * Ms + Ps,
                vs = parseInt(ss[as++]) * Ms + qs,
                Fs = parseInt(ss[as++]) * Ms + Ps,
                zs = parseInt(ss[as++]) * Ms + qs,
                Xs = parseInt(ss[as++]) * Ms + Ps;
              gs.bezierCurveTo(vs, Fs, zs, Xs, Ys, bs);
              break
            }
          }
        }
      }
      return gs.extractHoles(), {
        offsetX: bs.ha * Ms,
        shapePath: gs
      }
    }

    function GP(ss, Ms, qs, Ps) {
      const as = Array.from(ss),
        Ys = Ms / Ps.resolution,
        bs = (Ps.boundingBox.yMax - Ps.boundingBox.yMin + Ps.underlineThickness) * Ys,
        gs = [];
      let vs = 0,
        Fs = 0;
      for (let zs = 0; zs < as.length; zs++) {
        const ss = as[zs];
        if ("\n" === ss) vs = 0, Fs -= bs;
        else {
          const Ms = tP(ss, Ys, vs, Fs, qs, Ps);
          Ms && (vs += Ms.offsetX, gs.push(Ms.shapePath))
        }
      }
      return gs
    }
    class ZP {
      static ConvertPoints(ss, Ms) {
        if (ss.length && Array.isArray(ss) && "number" === typeof ss[0]) return [ss];
        if (ss.length && Array.isArray(ss[0]) && "number" === typeof ss[0][0]) return ss;
        if (ss.length && !Array.isArray(ss[0]) && ss[0] instanceof As.l) {
          const Ms = [];
          for (let qs = 0; qs < ss.length; qs++) {
            const Ps = ss[qs];
            Ms.push(Ps.x, Ps.y, Ps.z)
          }
          return [Ms]
        }
        if (ss.length > 0 && Array.isArray(ss[0]) && ss[0].length > 0 && ss[0][0] instanceof As.l) {
          const Ms = [],
            qs = ss;
          for (const ss of qs) Ms.push(ss.flatMap((ss => [ss.x, ss.y, ss.z])));
          return Ms
        }
        if (ss instanceof Float32Array) {
          if (Ms?.floatArrayStride) {
            const qs = [],
              Ps = 3 * Ms.floatArrayStride;
            for (let Ms = 0; Ms < ss.length; Ms += Ps) {
              const as = new Array(Ps);
              for (let qs = 0; qs < Ps; qs++) as[qs] = ss[Ms + qs];
              qs.push(as)
            }
            return qs
          }
          return [Array.from(ss)]
        }
        if (ss.length && ss[0] instanceof Float32Array) {
          const Ms = [];
          for (const qs of ss) Ms.push(Array.from(qs));
          return Ms
        }
        return []
      }
      static OmitZeroLengthPredicate(ss, Ms, qs) {
        const Ps = [];
        return Ms.subtract(ss).lengthSquared() > 0 && Ps.push([ss, Ms]), qs.subtract(Ms).lengthSquared() > 0 && Ps.push([Ms, qs]), ss.subtract(qs).lengthSquared() > 0 && Ps.push([qs, ss]), 0 === Ps.length ? null : Ps
      }
      static OmitDuplicatesPredicate(ss, Ms, qs, Ps) {
        const as = [];
        return ZP._SearchInPoints(ss, Ms, Ps) || as.push([ss, Ms]), ZP._SearchInPoints(Ms, qs, Ps) || as.push([Ms, qs]), ZP._SearchInPoints(qs, ss, Ps) || as.push([qs, ss]), 0 === as.length ? null : as
      }
      static _SearchInPoints(ss, Ms, qs) {
        for (const Ps of qs)
          for (let qs = 0; qs < Ps.length; qs++)
            if (Ps[qs]?.equals(ss) && (Ps[qs + 1]?.equals(Ms) || Ps[qs - 1]?.equals(Ms))) return !0;
        return !1
      }
      static MeshesToLines(ss, Ms) {
        const qs = [];
        for (let Ps = 0; Ps < ss.length; Ps++) {
          const as = ss[Ps],
            Ys = as.getVerticesData(fs.g.PositionKind),
            bs = as.Mgs();
          if (Ys && bs)
            for (let ss = 0, gs = 0; ss < bs.length; ss++) {
              const vs = 3 * bs[gs++],
                Fs = 3 * bs[gs++],
                zs = 3 * bs[gs++],
                Xs = new As.l(Ys[vs], Ys[vs + 1], Ys[vs + 2]),
                ds = new As.l(Ys[Fs], Ys[Fs + 1], Ys[Fs + 2]),
                os = new As.l(Ys[zs], Ys[zs + 1], Ys[zs + 2]);
              if (Ms) {
                const gs = Ms(Xs, ds, os, qs, ss, vs, as, Ps, Ys, bs);
                if (gs)
                  for (const ss of gs) qs.push(ss)
              } else qs.push([Xs, ds], [ds, os], [os, Xs])
            }
        }
        return qs
      }
      static ToVector3Array(ss) {
        if (Array.isArray(ss[0])) {
          const Ms = [],
            qs = ss;
          for (const ss of qs) {
            const qs = [];
            for (let Ms = 0; Ms < ss.length; Ms += 3) qs.push(new As.l(ss[Ms], ss[Ms + 1], ss[Ms + 2]));
            Ms.push(qs)
          }
          return Ms
        }
        const Ms = ss,
          qs = [];
        for (let Ps = 0; Ps < Ms.length; Ps += 3) qs.push(new As.l(Ms[Ps], Ms[Ps + 1], Ms[Ps + 2]));
        return qs
      }
      static ToNumberArray(ss) {
        return ss.flatMap((ss => [ss.x, ss.y, ss.z]))
      }
      static GetPointsCountInfo(ss) {
        const Ms = new Array(ss.length);
        let qs = 0;
        for (let Ps = ss.length; Ps--;) Ms[Ps] = ss[Ps].length / 3, qs += Ms[Ps];
        return {
          total: qs,
          counts: Ms
        }
      }
      static GetLineLength(ss) {
        if (0 === ss.length) return 0;
        let Ms;
        Ms = "number" === typeof ss[0] ? ZP.ToVector3Array(ss) : ss;
        const qs = As.i.uB[0];
        let Ps = 0;
        for (let as = 0; as < Ms.length - 1; as++) {
          const ss = Ms[as];
          Ps += Ms[as + 1].subtractToRef(ss, qs).length()
        }
        return Ps
      }
      static GetLineLengthArray(ss, Ms) {
        const qs = Ms ? new Float32Array(Ms, 0, ss.length / 3) : new Float32Array(ss.length / 3);
        let Ps = 0;
        for (let as = 0, Ys = ss.length / 3 - 1; as < Ys; as++) {
          let Ms = ss[3 * as + 0],
            Ys = ss[3 * as + 1],
            bs = ss[3 * as + 2];
          Ms -= ss[3 * as + 3], Ys -= ss[3 * as + 4], bs -= ss[3 * as + 5];
          Ps += Math.sqrt(Ms * Ms + Ys * Ys + bs * bs), qs[as + 1] = Ps
        }
        return qs
      }
      static SegmentizeSegmentByCount(ss, Ms, qs) {
        const Ps = [],
          as = Ms.subtract(ss),
          Ys = As.i.uB[0];
        Ys.lqs(qs);
        const bs = As.i.uB[1];
        as.divideToRef(Ys, bs);
        let gs = ss.clone();
        Ps.push(gs);
        for (let vs = 0; vs < qs; vs++) gs = gs.clone(), Ps.push(gs.addInPlace(bs));
        return Ps
      }
      static SegmentizeLineBySegmentLength(ss, Ms) {
        const qs = ss[0] instanceof As.l ? ZP.GetLineSegments(ss) : "number" === typeof ss[0] ? ZP.GetLineSegments(ZP.ToVector3Array(ss)) : ss,
          Ps = [];
        for (const as of qs)
          if (as.length > Ms) {
            const ss = ZP.SegmentizeSegmentByCount(as.point1, as.point2, Math.ceil(as.length / Ms));
            for (const Ms of ss) Ps.push(Ms)
          } else Ps.push(as.point1), Ps.push(as.point2);
        return Ps
      }
      static SegmentizeLineBySegmentCount(ss, Ms) {
        const qs = "number" === typeof ss[0] ? ZP.ToVector3Array(ss) : ss,
          Ps = ZP.GetLineLength(qs) / Ms;
        return ZP.SegmentizeLineBySegmentLength(qs, Ps)
      }
      static GetLineSegments(ss) {
        const Ms = [];
        for (let qs = 0; qs < ss.length - 1; qs++) {
          const Ps = ss[qs],
            as = ss[qs + 1],
            Ys = as.subtract(Ps).length();
          Ms.push({
            point1: Ps,
            point2: as,
            length: Ys
          })
        }
        return Ms
      }
      static GetMinMaxSegmentLength(ss) {
        const Ms = ZP.GetLineSegments(ss).sort((ss => ss.length));
        return {
          min: Ms[0].length,
          max: Ms[Ms.length - 1].length
        }
      }
      static GetPositionOnLineByVisibility(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const as = Ms * qs;
        let Ys = 0,
          bs = 0;
        const gs = ss.length;
        for (let Fs = 0; Fs < gs; Fs++) {
          if (as <= Ys + ss[Fs].length) {
            bs = Fs;
            break
          }
          Ys += ss[Fs].length
        }
        const vs = (as - Ys) / ss[bs].length;
        return ss[bs].point2.subtractToRef(ss[bs].point1, As.i.uB[0]), As.i.uB[0].scaleToRef(vs, As.i.uB[1]), Ps || As.i.uB[1].addInPlace(ss[bs].point1), As.i.uB[1].clone()
      }
      static GetCircleLinePoints(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss,
          as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2 * Math.PI / Ms;
        const Ys = [];
        for (let bs = 0; bs <= Ms; bs++) Ys.push(new As.l(Math.cos(bs * as) * ss, Math.sin(bs * as) * Ps, qs));
        return Ys
      }
      static GetBezierLinePoints(ss, Ms, qs, Ps) {
        return iP.c.CreateQuadraticBezier(ss, Ms, qs, Ps).getPoints().flatMap((ss => [ss.x, ss.y, ss.z]))
      }
      static GetArrowCap(ss, Ms, qs, Ps, as) {
        let Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          bs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        return {
          points: [ss.clone(), ss.add(Ms.multiplyByFloats(qs, qs, qs))],
          widths: [Ps, as, Ys, bs]
        }
      }
      static GetPointsFromText(ss, Ms, qs, Ps) {
        let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          Ys = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        const bs = [],
          gs = GP(ss, Ms, qs, Ps);
        for (const vs of gs) {
          for (const ss of vs.paths) {
            const Ms = [],
              qs = ss.getPoints();
            for (const ss of qs) Ms.push(ss.x, ss.y, as);
            bs.push(Ms)
          }
          if (Ys)
            for (const ss of vs.holes) {
              const Ms = [],
                qs = ss.getPoints();
              for (const ss of qs) Ms.push(ss.x, ss.y, as);
              bs.push(Ms)
            }
        }
        return bs
      }
      static Color3toRGBAUint8(ss) {
        const Ms = new Uint8Array(4 * ss.length);
        for (let qs = 0, Ps = 0; qs < ss.length; qs++) Ms[Ps++] = 255 * ss[qs].r, Ms[Ps++] = 255 * ss[qs].g, Ms[Ps++] = 255 * ss[qs].b, Ms[Ps++] = 255;
        return Ms
      }
      static CreateColorsTexture(ss, Ms, qs, Ps) {
        const as = Ps.hB().getCaps().maxTextureSize ?? 1,
          Ys = Ms.length > as ? as : Ms.length,
          bs = Math.ceil(Ms.length / as);
        bs > 1 && (Ms = [...Ms, ...Array(Ys * bs - Ms.length).fill(Ms[0])]);
        const gs = ZP.Color3toRGBAUint8(Ms),
          vs = new Qs.c(gs, Ys, bs, dq.e.TEXTUREFORMAT_RGBA, Ps, !1, !0, qs);
        return vs.name = ss, vs
      }
      static PrepareEmptyColorsTexture(ss) {
        if (!JP.EmptyColorsTexture) {
          const Ms = new Uint8Array(4);
          JP.EmptyColorsTexture = new Qs.c(Ms, 1, 1, dq.e.TEXTUREFORMAT_RGBA, ss, !1, !1, Qs.c.NEAREST_NEAREST), JP.EmptyColorsTexture.name = "grlEmptyColorsTexture", JP.EmptyColorsTexture.lN.addOnce((() => {
            JP.EmptyColorsTexture = null
          }))
        }
        return JP.EmptyColorsTexture
      }
      static DisposeEmptyColorsTexture() {
        JP.EmptyColorsTexture?.dispose(), JP.EmptyColorsTexture = null
      }
      static BooleanToNumber(ss) {
        return ss ? 1 : 0
      }
    }
    class UP extends Rs.c {
      constructor() {
        super(...arguments), this.GREASED_LINE_HAS_COLOR = !1, this.GREASED_LINE_SIZE_ATTENUATION = !1, this.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = !1, this.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = !1, this.GREASED_LINE_CAMERA_FACING = !0, this.GREASED_LINE_USE_OFFSETS = !1
      }
    }
    class QP extends ys.e {
      isCompatible(ss) {
        return !0
      }
      constructor(ss, Ms, qs) {
        qs = qs || {
          color: JP.DEFAULT_COLOR
        };
        const Ps = new UP;
        Ps.GREASED_LINE_HAS_COLOR = !!qs.color && !qs.useColors, Ps.GREASED_LINE_SIZE_ATTENUATION = qs.sizeAttenuation ?? !1, Ps.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === qs.colorDistributionType, Ps.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = (Ms ?? ss.kN()).useRightHandedSystem, Ps.GREASED_LINE_CAMERA_FACING = qs.cameraFacing ?? !0, super(ss, QP.GREASED_LINE_MATERIAL_NAME, 200, Ps, !0, !0), this.colorsTexture = null, this._forceGLSL = !1, this._forceGLSL = qs?.forceGLSL || QP.ForceGLSL, this._scene = Ms ?? ss.kN(), this._engine = this._scene.hB(), this._cameraFacing = qs.cameraFacing ?? !0, this.visibility = qs.visibility ?? 1, this.useDash = qs.useDash ?? !1, this.dashRatio = qs.dashRatio ?? .5, this.dashOffset = qs.dashOffset ?? 0, this.width = qs.width ? qs.width : qs.sizeAttenuation ? JP.DEFAULT_WIDTH_ATTENUATED : JP.DEFAULT_WIDTH, this._sizeAttenuation = qs.sizeAttenuation ?? !1, this.colorMode = qs.colorMode ?? 0, this._color = qs.color ?? null, this.useColors = qs.useColors ?? !1, this._colorsDistributionType = qs.colorDistributionType ?? 0, this.colorsSampling = qs.colorsSampling ?? Qs.c.NEAREST_NEAREST, this._colors = qs.colors ?? null, this.dashCount = qs.dashCount ?? 1, this.resolution = qs.resolution ?? new As.k(this._engine.getRenderWidth(), this._engine.getRenderHeight()), qs.colorsTexture ? this.colorsTexture = qs.colorsTexture : this._colors ? this.colorsTexture = ZP.CreateColorsTexture(`${ss.name}-colors-texture`, this._colors, this.colorsSampling, this._scene) : (this._color = this._color ?? JP.DEFAULT_COLOR, ZP.PrepareEmptyColorsTexture(this._scene)), this._engine.lN.add((() => {
          ZP.DisposeEmptyColorsTexture()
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
        const Ms = [{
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
        return this._cameraFacing && Ms.push({
          name: "grl_projection",
          size: 16,
          type: "mat4"
        }, {
          name: "grl_aspect_resolution_lineWidth",
          size: 4,
          type: "vec4"
        }), 1 === ss && Ms.push({
          name: "viewProjection",
          size: 16,
          type: "mat4"
        }), {
          ubo: Ms,
          vertex: this._cameraFacing && this._isGLSL(ss) ? "\n                    uniform vec4 grl_aspect_resolution_lineWidth;\n                    uniform mat4 grl_projection;\n    " : "",
          fragment: this._isGLSL(ss) ? "\n                    uniform vec4 grl_dashOptions;\n                    uniform vec2 grl_textureSize;\n                    uniform vec4 grl_colorMode_visibility_colorsWidth_useColors;\n                    uniform vec3 grl_singleColor;\n    " : ""
        }
      }
      get isEnabled() {
        return !0
      }
      bindForSubMesh(ss) {
        if (this._cameraFacing) {
          ss.jqs("grl_projection", this._scene.getProjectionMatrix()), this._isGLSL(this._material.shaderLanguage) || ss.jqs("viewProjection", this._scene.getTransformMatrix());
          const Ms = As.i.Vector4[0];
          Ms.x = this._aspect, Ms.y = this._resolution.x, Ms.z = this._resolution.y, Ms.w = this.width, ss.updateVector4("grl_aspect_resolution_lineWidth", Ms)
        }
        const Ms = As.i.Vector4[0];
        Ms.x = ZP.BooleanToNumber(this.useDash), Ms.y = this._dashArray, Ms.z = this.dashOffset, Ms.w = this.dashRatio, ss.updateVector4("grl_dashOptions", Ms);
        const qs = As.i.Vector4[1];
        qs.x = this.colorMode, qs.y = this.visibility, qs.z = this.colorsTexture ? this.colorsTexture.getSize().width : 0, qs.w = ZP.BooleanToNumber(this.useColors), ss.updateVector4("grl_colorMode_visibility_colorsWidth_useColors", qs), this._color && ss.updateColor3("grl_singleColor", this._color);
        const Ps = this.colorsTexture ?? JP.EmptyColorsTexture;
        ss.setTexture("grl_colors", Ps), ss.updateFloat2("grl_textureSize", Ps?.getSize().width ?? 1, Ps?.getSize().height ?? 1)
      }
      prepareDefines(ss, Ms, qs) {
        ss.GREASED_LINE_HAS_COLOR = !!this.color && !this.useColors, ss.GREASED_LINE_SIZE_ATTENUATION = this._sizeAttenuation, ss.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === this._colorsDistributionType, ss.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = Ms.useRightHandedSystem, ss.GREASED_LINE_CAMERA_FACING = this._cameraFacing, ss.GREASED_LINE_USE_OFFSETS = !!qs.offsets
      }
      getClassName() {
        return QP.GREASED_LINE_MATERIAL_NAME
      }
      getCustomCode(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._isGLSL(Ms) ? function(ss, Ms) {
          if ("vertex" === ss) {
            const ss = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute float grl_widths;\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute vec3 grl_offsets;\n                #endif\n                attribute float grl_colorPointers;\n                varying float grlCounters;\n                varying float grlColorPointer;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute vec4 grl_previousAndSide;\n                    attribute vec4 grl_nextAndCounters;\n\n                    vec2 grlFix( vec4 i, float aspect ) {\n                        vec2 res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute vec3 grl_slopes;\n                    attribute float grl_counters;\n                #endif\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    vec3 grlPositionOffset = grl_offsets;\n                #else\n                    vec3 grlPositionOffset = vec3(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (grl_slopes * grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                grlColorPointer = grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    float grlAspect = grl_aspect_resolution_lineWidth.x;\n                    float grlBaseWidth = grl_aspect_resolution_lineWidth.w;\n\n                    vec3 grlPrevious = grl_previousAndSide.xyz;\n                    float grlSide = grl_previousAndSide.w;\n\n                    vec3 grlNext = grl_nextAndCounters.xyz;\n                    grlCounters = grl_nextAndCounters.w;\n                    float grlWidth = grlBaseWidth * grl_widths;\n                    \n                    vec3 worldDir = normalize(grlNext - grlPrevious);\n                    vec3 nearPosition = positionUpdated + (worldDir * 0.01);\n                    mat4 grlMatrix = viewProjection * finalWorld;\n                    vec4 grlFinalPosition = grlMatrix * vec4(positionUpdated , 1.0);\n                    vec4 screenNearPos = grlMatrix * vec4(nearPosition, 1.0);\n                    vec2 grlLinePosition = grlFix(grlFinalPosition, grlAspect);\n                    vec2 grlLineNearPosition = grlFix(screenNearPos, grlAspect);\n                    vec2 grlDir = normalize(grlLineNearPosition - grlLinePosition);\n\n                    vec4 grlNormal = vec4(-grlDir.y, grlDir.x, 0., 1.);\n\n                    #ifdef GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM\n                        grlNormal.xy *= -.5 * grlWidth;\n                    #else\n                        grlNormal.xy *= .5 * grlWidth;\n                    #endif\n\n                    grlNormal *= grl_projection;\n\n                    #ifdef GREASED_LINE_SIZE_ATTENUATION\n                        grlNormal.xy *= grlFinalPosition.w;\n                        grlNormal.xy /= (vec4(grl_aspect_resolution_lineWidth.yz, 0., 1.) * grl_projection).xy;\n                    #endif\n\n                    grlFinalPosition.xy += grlNormal.xy * grlSide;\n                    gl_Position = grlFinalPosition;\n\n                    vPositionW = vec3(grlFinalPosition);\n                #else\n                    grlCounters = grl_counters;\n                #endif\n                "
            };
            return Ms && (ss["!gl_Position\\=viewProjection\\*worldPos;"] = "//"), ss
          }
          return "fragment" === ss ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying float grlCounters;\n                    varying float grlColorPointer;\n                    uniform sampler2D grl_colors;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    float grlColorMode = grl_colorMode_visibility_colorsWidth_useColors.x;\n                    float grlVisibility = grl_colorMode_visibility_colorsWidth_useColors.y;\n                    float grlColorsWidth = grl_colorMode_visibility_colorsWidth_useColors.z;\n                    float grlUseColors = grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    float grlUseDash = grl_dashOptions.x;\n                    float grlDashArray = grl_dashOptions.y;\n                    float grlDashOffset = grl_dashOptions.z;\n                    float grlDashRatio = grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(grlCounters, grlVisibility);\n                    if(grlFinalColor.a == 0.) discard;\n\n                    if(grlUseDash == 1.){\n                        grlFinalColor.a *= ceil(mod(grlCounters + grlDashOffset, grlDashArray) - (grlDashArray * grlDashRatio));\n                        if (grlFinalColor.a == 0.) discard;\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor.rgb = grl_singleColor;\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor.rgb += grl_singleColor;\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor.rgb *= grl_singleColor;\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                vec4 grlColor = texture2D(grl_colors, vec2(grlCounters, 0.), 0.);\n                            #else\n                                vec2 lookup = vec2(fract(grlColorPointer / grl_textureSize.x), 1.0 - floor(grlColorPointer / grl_textureSize.x) / max(grl_textureSize.y - 1.0, 1.0));\n                                vec4 grlColor = texture2D(grl_colors, lookup, 0.0);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n                "
          } : null
        }(ss, this._cameraFacing) : function(ss, Ms) {
          if ("vertex" === ss) {
            const ss = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute grl_widths: f32;\n                attribute grl_colorPointers: f32;\n                varying grlCounters: f32;\n                varying grlColorPointer: f32;\n\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute grl_offsets: vec3f;   \n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute grl_previousAndSide : vec4f;\n                    attribute grl_nextAndCounters : vec4f;\n\n                    fn grlFix(i: vec4f, aspect: f32) -> vec2f {\n                        var res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute grl_slopes: f32;\n                    attribute grl_counters: f32;\n                #endif\n\n\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    var grlPositionOffset: vec3f = input.grl_offsets;\n                #else\n                    var grlPositionOffset = vec3f(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (input.grl_slopes * input.grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                vertexOutputs.grlColorPointer = input.grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    let grlAspect: f32 = uniforms.grl_aspect_resolution_lineWidth.x;\n                    let grlBaseWidth: f32 = uniforms.grl_aspect_resolution_lineWidth.w;\n\n                    let grlPrevious: vec3f = input.grl_previousAndSide.xyz;\n                    let grlSide: f32 = input.grl_previousAndSide.w;\n\n                    let grlNext: vec3f = input.grl_nextAndCounters.xyz;\n                    vertexOutputs.grlCounters = input.grl_nextAndCounters.w;\n\n                    let grlWidth: f32 = grlBaseWidth * input.grl_widths;\n\n                    let worldDir: vec3f = normalize(grlNext - grlPrevious);\n                    let nearPosition: vec3f = positionUpdated + (worldDir * 0.01);\n                    let grlMatrix: mat4x4f = uniforms.viewProjection * finalWorld;\n                    let grlFinalPosition: vec4f = grlMatrix * vec4f(positionUpdated, 1.0); \n                    let screenNearPos: vec4f = grlMatrix * vec4(nearPosition, 1.0);\n                    let grlLinePosition: vec2f = grlFix(grlFinalPosition, grlAspect);\n                    let grlLineNearPosition: vec2f = grlFix(screenNearPos, grlAspect);\n                    let grlDir: vec2f = normalize(grlLineNearPosition - grlLinePosition);\n\n                    var grlNormal: vec4f = vec4f(-grlDir.y, grlDir.x, 0.0, 1.0);\n\n                    let grlHalfWidth: f32 = 0.5 * grlWidth;\n                    #if defined(GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM)\n                        grlNormal.x *= -grlHalfWidth;\n                        grlNormal.y *= -grlHalfWidth;\n                    #else\n                        grlNormal.x *= grlHalfWidth;\n                        grlNormal.y *= grlHalfWidth;\n                    #endif\n\n                    grlNormal *= uniforms.grl_projection;\n\n                    #if defined(GREASED_LINE_SIZE_ATTENUATION)\n                        grlNormal.x *= grlFinalPosition.w;\n                        grlNormal.y *= grlFinalPosition.w;\n\n                        let pr = vec4f(uniforms.grl_aspect_resolution_lineWidth.yz, 0.0, 1.0) * uniforms.grl_projection;\n                        grlNormal.x /= pr.x;\n                        grlNormal.y /= pr.y;\n                    #endif\n\n                    vertexOutputs.position = vec4f(grlFinalPosition.xy + grlNormal.xy * grlSide, grlFinalPosition.z, grlFinalPosition.w);\n                    vertexOutputs.vPositionW = vertexOutputs.position.xyz;\n                \n                #else\n                    vertexOutputs.grlCounters = input.grl_counters;\n                #endif\n                "
            };
            return Ms && (ss["!vertexOutputs\\.position\\s=\\sscene\\.viewProjection\\s\\*\\sworldPos;"] = "//"), ss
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
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Ps = this._colors?.length ?? 0;
        if (this._colors = ss, null !== ss && 0 !== ss.length) {
          if (!Ms || qs)
            if (this.colorsTexture && Ps === ss.length && !qs) {
              const Ms = ZP.Color3toRGBAUint8(ss);
              this.colorsTexture.update(Ms)
            } else this.colorsTexture?.dispose(), this.colorsTexture = ZP.CreateColorsTexture(`${this._material.name}-colors-texture`, ss, this.colorsSampling, this._scene)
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
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        null === this._color && null !== ss || null !== this._color && null === ss ? (this._color = ss, Ms || this.markAllDefinesAsDirty()) : this._color = ss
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
          Ms = {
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
        return this._colors && (Ms.colors = this._colors), this._color && (Ms.color = this._color), ss.greasedLineMaterialOptions = Ms, ss
      }
      parse(ss, Ms, qs) {
        super.parse(ss, Ms, qs);
        const Ps = ss.greasedLineMaterialOptions;
        this.colorsTexture?.dispose(), Ps.color && this.setColor(Ps.color, !0), Ps.colorDistributionType && (this.colorsDistributionType = Ps.colorDistributionType), Ps.colors && (this.colors = Ps.colors), Ps.colorsSampling && (this.colorsSampling = Ps.colorsSampling), Ps.colorMode && (this.colorMode = Ps.colorMode), Ps.useColors && (this.useColors = Ps.useColors), Ps.visibility && (this.visibility = Ps.visibility), Ps.useDash && (this.useDash = Ps.useDash), Ps.dashCount && (this.dashCount = Ps.dashCount), Ps.dashRatio && (this.dashRatio = Ps.dashRatio), Ps.dashOffset && (this.dashOffset = Ps.dashOffset), Ps.width && (this.width = Ps.width), Ps.sizeAttenuation && (this.sizeAttenuation = Ps.sizeAttenuation), Ps.resolution && (this.resolution = Ps.resolution), this.colors ? this.colorsTexture = ZP.CreateColorsTexture(`${this._material.name}-colors-texture`, this.colors, this.colorsSampling, Ms) : ZP.PrepareEmptyColorsTexture(Ms), this.markAllDefinesAsDirty()
      }
      copyTo(ss) {
        const Ms = ss;
        Ms.colorsTexture?.dispose(), this._colors && (Ms.colorsTexture = ZP.CreateColorsTexture(`${Ms._material.name}-colors-texture`, this._colors, Ms.colorsSampling, this._scene)), Ms.setColor(this.color, !0), Ms.colorsDistributionType = this.colorsDistributionType, Ms.colorsSampling = this.colorsSampling, Ms.colorMode = this.colorMode, Ms.useColors = this.useColors, Ms.visibility = this.visibility, Ms.useDash = this.useDash, Ms.dashCount = this.dashCount, Ms.dashRatio = this.dashRatio, Ms.dashOffset = this.dashOffset, Ms.width = this.width, Ms.sizeAttenuation = this.sizeAttenuation, Ms.resolution = this.resolution, Ms.markAllDefinesAsDirty()
      }
      _isGLSL(ss) {
        return 0 === ss || this._forceGLSL
      }
    }
    QP.GREASED_LINE_MATERIAL_NAME = "GreasedLinePluginMaterial", QP.ForceGLSL = !1;
    var WP = qs(43943),
      EP = qs(43956),
      cP = qs(41785),
      SP = qs(44009),
      pP = qs(43360);
    class HP extends SP.q {
      constructor(ss, Ms, Ps) {
        const as = Ms.hB(),
          Ys = as.isWebGPU && !(Ps.forceGLSL || HP.ForceGLSL),
          bs = ["COLOR_DISTRIBUTION_TYPE_LINE 1.", "COLOR_DISTRIBUTION_TYPE_SEGMENT 0.", "COLOR_MODE_SET 0.", "COLOR_MODE_ADD 1.", "COLOR_MODE_MULTIPLY 2."];
        Ms.useRightHandedSystem && bs.push("GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM");
        const gs = ["position", "grl_widths", "grl_offsets", "grl_colorPointers"];
        Ps.cameraFacing ? (bs.push("GREASED_LINE_CAMERA_FACING"), gs.push("grl_previousAndSide", "grl_nextAndCounters")) : (gs.push("grl_slopes"), gs.push("grl_counters"));
        const vs = ["grlColorsWidth", "grlUseColors", "grlWidth", "grlColor", "grl_colorModeAndColorDistributionType", "grlResolution", "grlAspect", "grlAizeAttenuation", "grlDashArray", "grlDashOffset", "grlDashRatio", "grlUseDash", "grlVisibility", "grlColors"];
        if (Ys || vs.push("world", "viewProjection", "view", "projection"), super(ss, Ms, {
            vertex: "greasedLine",
            fragment: "greasedLine"
          }, {
            uniformBuffers: Ys ? ["Scene", "Mesh"] : void 0,
            attributes: gs,
            uniforms: vs,
            samplers: Ys ? [] : ["grlColors"],
            defines: bs,
            extraInitializationsAsync: async () => {
              Ys ? await Promise.all([qs.e(686).then((() => qs(67887))), qs.e(743).then((() => qs(67895)))]) : await Promise.all([qs.e(679).then((() => qs(67902))), qs.e(744).then((() => qs(67909)))])
            },
            shaderLanguage: Ys ? 1 : 0
          }), this._color = Ns.c.White(), this._colorsDistributionType = 0, this._colorsTexture = null, Ps = Ps || {
            color: JP.DEFAULT_COLOR
          }, this.visibility = Ps.visibility ?? 1, this.useDash = Ps.useDash ?? !1, this.dashRatio = Ps.dashRatio ?? .5, this.dashOffset = Ps.dashOffset ?? 0, this.dashCount = Ps.dashCount ?? 1, this.width = Ps.width ? Ps.width : Ps.sizeAttenuation && Ps.cameraFacing ? JP.DEFAULT_WIDTH_ATTENUATED : JP.DEFAULT_WIDTH, this.sizeAttenuation = Ps.sizeAttenuation ?? !1, this.color = Ps.color ?? Ns.c.White(), this.useColors = Ps.useColors ?? !1, this.colorsDistributionType = Ps.colorDistributionType ?? 0, this.colorsSampling = Ps.colorsSampling ?? Qs.c.NEAREST_NEAREST, this.colorMode = Ps.colorMode ?? 0, this._colors = Ps.colors ?? null, this._cameraFacing = Ps.cameraFacing ?? !0, this.resolution = Ps.resolution ?? new As.k(as.getRenderWidth(), as.getRenderHeight()), Ps.colorsTexture ? this.colorsTexture = Ps.colorsTexture : this._colors ? this.colorsTexture = ZP.CreateColorsTexture(`${this.name}-colors-texture`, this._colors, this.colorsSampling, Ms) : (this._color = this._color ?? JP.DEFAULT_COLOR, this.colorsTexture = ZP.PrepareEmptyColorsTexture(Ms)), Ys) {
          const ss = new pP.b;
          ss.setParameters(), ss.samplingMode = this.colorsSampling, this.setTextureSampler("grlColorsSampler", ss)
        }
        as.lN.add((() => {
          ZP.DisposeEmptyColorsTexture()
        }))
      }
      dispose() {
        this._colorsTexture && this._colorsTexture !== JP.EmptyColorsTexture && this._colorsTexture.dispose(), super.dispose()
      }
      _setColorModeAndColorDistributionType() {
        this.setVector2("grl_colorModeAndColorDistributionType", new As.k(this._colorMode, this._colorsDistributionType))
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
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Ps = this._colors?.length ?? 0;
        if (this._colors = ss, null !== ss && 0 !== ss.length) {
          if (!Ms || qs)
            if (this._colorsTexture && Ps === ss.length && !qs) {
              const Ms = ZP.Color3toRGBAUint8(ss);
              this._colorsTexture.update(Ms)
            } else this._colorsTexture && this._colorsTexture !== JP.EmptyColorsTexture && this._colorsTexture.dispose(), this.colorsTexture = ZP.CreateColorsTexture(`${this.name}-colors-texture`, ss, this.colorsSampling, this.kN())
        } else {
          this._colorsTexture && this._colorsTexture !== JP.EmptyColorsTexture && this._colorsTexture.dispose();
          const ss = this.kN();
          ss && (this.colorsTexture = ZP.PrepareEmptyColorsTexture(ss))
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
        this._useColors = ss, this.setFloat("grlUseColors", ZP.BooleanToNumber(ss))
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
        this._useDash = ss, this.setFloat("grlUseDash", ZP.BooleanToNumber(ss))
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
        this._sizeAttenuation = ss, this.setFloat("grlSizeAttenuation", ZP.BooleanToNumber(ss))
      }
      get color() {
        return this._color
      }
      set color(ss) {
        this.setColor(ss)
      }
      setColor(ss) {
        ss = ss ?? JP.DEFAULT_COLOR, this._color = ss, this.setColor3("grlColor", ss)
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
          Ms = {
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
        return this._colors && (Ms.colors = this._colors), ss.greasedLineMaterialOptions = Ms, ss
      }
      parse(ss, Ms, qs) {
        const Ps = ss.greasedLineMaterialOptions;
        this._colorsTexture?.dispose(), Ps.color && (this.color = Ps.color), Ps.colorDistributionType && (this.colorsDistributionType = Ps.colorDistributionType), Ps.colorsSampling && (this.colorsSampling = Ps.colorsSampling), Ps.colorMode && (this.colorMode = Ps.colorMode), Ps.useColors && (this.useColors = Ps.useColors), Ps.visibility && (this.visibility = Ps.visibility), Ps.useDash && (this.useDash = Ps.useDash), Ps.dashCount && (this.dashCount = Ps.dashCount), Ps.dashRatio && (this.dashRatio = Ps.dashRatio), Ps.dashOffset && (this.dashOffset = Ps.dashOffset), Ps.width && (this.width = Ps.width), Ps.sizeAttenuation && (this.sizeAttenuation = Ps.sizeAttenuation), Ps.resolution && (this.resolution = Ps.resolution), Ps.colors ? this.colorsTexture = ZP.CreateColorsTexture(`${this.name}-colors-texture`, Ps.colors, this.colorsSampling, this.kN()) : this.colorsTexture = ZP.PrepareEmptyColorsTexture(Ms), this._cameraFacing = Ps.cameraFacing ?? !0, this.setDefine("GREASED_LINE_CAMERA_FACING", this._cameraFacing)
      }
    }
    var KP, nP, IP;
    HP.ForceGLSL = !1,
      function(ss) {
        ss[ss.POINTS_MODE_POINTS = 0] = "POINTS_MODE_POINTS", ss[ss.POINTS_MODE_PATHS = 1] = "POINTS_MODE_PATHS"
      }(KP || (KP = {})),
      function(ss) {
        ss[ss.FACES_MODE_SINGLE_SIDED = 0] = "FACES_MODE_SINGLE_SIDED", ss[ss.FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING = 1] = "FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING", ss[ss.FACES_MODE_DOUBLE_SIDED = 2] = "FACES_MODE_DOUBLE_SIDED"
      }(nP || (nP = {})),
      function(ss) {
        ss[ss.AUTO_DIRECTIONS_FROM_FIRST_SEGMENT = 0] = "AUTO_DIRECTIONS_FROM_FIRST_SEGMENT", ss[ss.AUTO_DIRECTIONS_FROM_ALL_SEGMENTS = 1] = "AUTO_DIRECTIONS_FROM_ALL_SEGMENTS", ss[ss.AUTO_DIRECTIONS_ENHANCED = 2] = "AUTO_DIRECTIONS_ENHANCED", ss[ss.AUTO_DIRECTIONS_FACE_TO = 3] = "AUTO_DIRECTIONS_FACE_TO", ss[ss.AUTO_DIRECTIONS_NONE = 99] = "AUTO_DIRECTIONS_NONE"
      }(IP || (IP = {}));
    class kP extends WP.b {
      constructor(ss, Ms, qs) {
        super(ss, Ms, null, null, !1, !1), this.name = ss, this._options = qs, this._lazy = !1, this._updatable = !1, this._engine = Ms.hB(), this._lazy = qs.lazy ?? !1, this._updatable = qs.updatable ?? !1, this._vertexPositions = [], this._indices = [], this._uvs = [], this._points = [], this._colorPointers = qs.colorPointers ?? [], this._widths = qs.widths ?? new Array(qs.points.length).fill(1)
      }
      getClassName() {
        return "GreasedLineMesh"
      }
      _updateWidthsWithValue(ss) {
        let Ms = 0;
        for (const Ps of this._points) Ms += Ps.length;
        const qs = Ms / 3 * 2 - this._widths.length;
        for (let Ps = 0; Ps < qs; Ps++) this._widths.push(ss)
      }
      updateLazy() {
        this._setPoints(this._points), this._options.colorPointers || this._updateColorPointers(), this._createVertexBuffers(this._options.ribbonOptions?.smoothShading), !this.wB && this.refreshBoundingInfo(), this.greasedLineMaterial?.updateLazy()
      }
      addPoints(ss, Ms) {
        for (const qs of ss) this._points.push(qs);
        this._lazy || this.setPoints(this._points, Ms)
      }
      dispose(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super.dispose(ss, Ms)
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
        this.material instanceof HP && this.material.setDefine("GREASED_LINE_USE_OFFSETS", ss?.length > 0), this._offsets = ss, this._offsetsBuffer ? this._offsetsBuffer.update(ss) : this._createOffsetsBuffer(ss)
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
        if (this.material && this.material instanceof HP) return this.material;
        const ss = this.material?.pluginManager?.getPlugin(QP.GREASED_LINE_MATERIAL_NAME);
        return ss || void 0
      }
      get points() {
        const ss = [];
        return cP.d.DeepCopy(this._points, ss), ss
      }
      setPoints(ss, Ms) {
        this._points = ZP.ConvertPoints(ss, Ms?.pointsOptions ?? this._options.pointsOptions), this._updateWidths(), Ms?.colorPointers || this._updateColorPointers(), this._setPoints(this._points, Ms)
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
        const Ms = new EP.e;
        return Ms.positions = this._vertexPositions, Ms.indices = this._indices, Ms.uvs = this._uvs, ss && (Ms.normals = [], EP.e.ComputeNormals(this._vertexPositions, this._indices, Ms.normals)), Ms.applyToMesh(this, this._options.updatable), Ms
      }
      _createOffsetsBuffer(ss) {
        const Ms = this._scene.hB(),
          qs = new fs.d(Ms, ss, this._updatable, 3);
        this.setVerticesBuffer(qs.createVertexBuffer("grl_offsets", 0, 3)), this._offsetsBuffer = qs
      }
    }
    class xP {
      constructor(ss, Ms) {
        this._indicesAccessorMap = new Map, this._vertexBufferViewMap = new Map, this._vertexAccessorMap = new Map, this._remappedBufferView = new Map, this._meshMorphTargetMap = new Map, this._vertexMapColorAlpha = new Map, this._exportedNodes = new Set, this._meshMap = new Map, this.convertedToRightHandedBuffers = new Map, this.convertToRightHanded = ss, this.wasAddedByNoopNode = Ms
      }
      getIndicesAccessor(ss, Ms, qs, Ps, as) {
        return this._indicesAccessorMap.get(ss)?.get(Ms)?.get(qs)?.get(Ps)?.get(as)
      }
      setIndicesAccessor(ss, Ms, qs, Ps, as, Ys) {
        let bs = this._indicesAccessorMap.get(ss);
        bs || (bs = new Map, this._indicesAccessorMap.set(ss, bs));
        let gs = bs.get(Ms);
        gs || (gs = new Map, bs.set(Ms, gs));
        let vs = gs.get(qs);
        vs || (vs = new Map, gs.set(qs, vs));
        let Fs = vs.get(Ps);
        Fs || (Fs = new Map, vs.set(Ps, Fs)), Fs.set(as, Ys)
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
      setVertexBufferView(ss, Ms) {
        this._vertexBufferViewMap.set(ss, Ms)
      }
      setRemappedBufferView(ss, Ms, qs) {
        this._remappedBufferView.set(ss, new Map), this._remappedBufferView.get(ss).set(Ms, qs)
      }
      getRemappedBufferView(ss, Ms) {
        return this._remappedBufferView.get(ss)?.get(Ms)
      }
      getVertexAccessor(ss, Ms, qs) {
        return this._vertexAccessorMap.get(ss)?.get(Ms)?.get(qs)
      }
      setVertexAccessor(ss, Ms, qs, Ps) {
        let as = this._vertexAccessorMap.get(ss);
        as || (as = new Map, this._vertexAccessorMap.set(ss, as));
        let Ys = as.get(Ms);
        Ys || (Ys = new Map, as.set(Ms, Ys)), Ys.set(qs, Ps)
      }
      hasVertexColorAlpha(ss) {
        return this._vertexMapColorAlpha.get(ss) || !1
      }
      setHasVertexColorAlpha(ss, Ms) {
        return this._vertexMapColorAlpha.set(ss, Ms)
      }
      getMesh(ss) {
        return this._meshMap.get(ss)
      }
      setMesh(ss, Ms) {
        this._meshMap.set(ss, Ms)
      }
      bindMorphDataToMesh(ss, Ms) {
        const qs = this._meshMorphTargetMap.get(ss) || [];
        this._meshMorphTargetMap.set(ss, qs), -1 === qs.indexOf(Ms) && qs.push(Ms)
      }
      getMorphTargetsFromMesh(ss) {
        return this._meshMorphTargetMap.get(ss)
      }
    }
    class LP {
      _ApplyExtension(ss, Ms, qs, Ps) {
        if (qs >= Ms.length) return Promise.resolve(ss);
        const as = Ps(Ms[qs], ss);
        return as ? as.then((async ss => ss ? await this._ApplyExtension(ss, Ms, qs + 1, Ps) : null)) : this._ApplyExtension(ss, Ms, qs + 1, Ps)
      }
      _ApplyExtensions(ss, Ms) {
        const qs = [];
        for (const Ps of LP._ExtensionNames) qs.push(this._extensions[Ps]);
        return this._ApplyExtension(ss, qs, 0, Ms)
      }
      _extensionsPostExportNodeAsync(ss, Ms, qs, Ps, as) {
        return this._ApplyExtensions(Ms, ((Ms, Ys) => Ms.postExportNodeAsync && Ms.postExportNodeAsync(ss, Ys, qs, Ps, as, this._bufferManager)))
      }
      _extensionsPostExportMaterialAsync(ss, Ms, qs) {
        return this._ApplyExtensions(Ms, ((Ms, Ps) => Ms.postExportMaterialAsync && Ms.postExportMaterialAsync(ss, Ps, qs)))
      }
      async _extensionsPostExportMaterialAdditionalTexturesAsync(ss, Ms, qs) {
        const Ps = [];
        return await Promise.all(LP._ExtensionNames.map((async as => {
          const Ys = this._extensions[as];
          if (Ys.postExportMaterialAdditionalTexturesAsync) {
            const as = await Ys.postExportMaterialAdditionalTexturesAsync(ss, Ms, qs);
            Ps.push(...as)
          }
        }))), Ps
      }
      _extensionsPostExportTextures(ss, Ms, qs) {
        for (const Ps of LP._ExtensionNames) {
          const as = this._extensions[Ps];
          as.postExportTexture && as.postExportTexture(ss, Ms, qs)
        }
      }
      _extensionsPostExportMeshPrimitive(ss) {
        for (const Ms of LP._ExtensionNames) {
          const qs = this._extensions[Ms];
          qs.postExportMeshPrimitive && qs.postExportMeshPrimitive(ss, this._bufferManager, this._accessors)
        }
      }
      async _extensionsPreGenerateBinaryAsync() {
        for (const ss of LP._ExtensionNames) {
          const Ms = this._extensions[ss];
          Ms.preGenerateBinaryAsync && await Ms.preGenerateBinaryAsync(this._bufferManager)
        }
      }
      _forEachExtensions(ss) {
        for (const Ms of LP._ExtensionNames) {
          const qs = this._extensions[Ms];
          qs.enabled && ss(qs)
        }
      }
      _extensionsOnExporting() {
        this._forEachExtensions((ss => {
          var Ms, qs, Ps;
          ss.wasUsed && ((Ms = this._glTF).extensionsUsed || (Ms.extensionsUsed = []), -1 === this._glTF.extensionsUsed.indexOf(ss.name) && this._glTF.extensionsUsed.push(ss.name), ss.required && ((qs = this._glTF).extensionsRequired || (qs.extensionsRequired = []), -1 === this._glTF.extensionsRequired.indexOf(ss.name) && this._glTF.extensionsRequired.push(ss.name)), (Ps = this._glTF).extensions || (Ps.extensions = {}), ss.onExporting && ss.onExporting())
        }))
      }
      _loadExtensions() {
        for (const ss of LP._ExtensionNames) {
          const Ms = LP._ExtensionFactories[ss](this);
          this._extensions[ss] = Ms
        }
      }
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Os.d.LastCreatedScene,
          Ms = arguments.length > 1 ? arguments[1] : void 0;
        if (this._glTF = {
            asset: {
              generator: `Babylon.js v${Bs.b.Version}`,
              version: "2.0"
            }
          }, this._animations = [], this._accessors = [], this._bufferViews = [], this._cameras = [], this._images = [], this._materials = [], this._meshes = [], this._nodes = [], this._samplers = [], this._scenes = [], this._skins = [], this._textures = [], this._imageData = {}, this._shouldUseGlb = !1, this._materialExporter = new nq(this), this._extensions = {}, this._bufferManager = new aP, this._shouldExportNodeMap = new Map, this._nodeMap = new Map, this._animationGroupMap = new Map, this._materialMap = new Map, this._camerasMap = new Map, this._nodesCameraMap = new Map, this._skinMap = new Map, this._nodesSkinMap = new Map, this._materialNeedsUVsSet = new Set, !ss) throw new Error("No scene available to export");
        this._babylonScene = ss, this._options = {
          shouldExportNode: () => !0,
          shouldExportAnimation: () => !0,
          metadataSelector: ss => ss?.JC?.extras,
          animationSampleRate: 1 / 60,
          exportWithoutWaitingForScene: !1,
          exportUnusedUVs: !1,
          removeNoopRootNodes: !0,
          includeCoordinateSystemConversionNodes: !1,
          meshCompressionMethod: "None",
          khrInteractivity: void 0,
          ...Ms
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
      static RegisterExtension(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        LP.UnregisterExtension(ss) && as.Tools.Warn(`Extension with the name ${ss} already exists`), LP._ExtensionFactories[ss] = Ms;
        const Ps = qs ?? 0;
        LP._ExtensionOrders[ss] = Ps;
        let Ys = LP._ExtensionNames.length;
        for (let as = 0; as < LP._ExtensionNames.length; as++) {
          const ss = LP._ExtensionNames[as];
          if (Ps < LP._ExtensionOrders[ss]) {
            Ys = as;
            break
          }
        }
        LP._ExtensionNames.splice(Ys, 0, ss)
      }
      static UnregisterExtension(ss) {
        if (!LP._ExtensionFactories[ss]) return !1;
        delete LP._ExtensionFactories[ss], delete LP._ExtensionOrders[ss];
        const Ms = LP._ExtensionNames.indexOf(ss);
        return -1 !== Ms && LP._ExtensionNames.splice(Ms, 1), !0
      }
      _generateJSON(ss, Ms, qs) {
        const Ps = {
          byteLength: ss
        };
        return Ps.byteLength && (this._glTF.buffers = [Ps]), this._nodes && this._nodes.length && (this._glTF.nodes = this._nodes), this._meshes && this._meshes.length && (this._glTF.meshes = this._meshes), this._scenes && this._scenes.length && (this._glTF.scenes = this._scenes, this._glTF.mO = 0), this._cameras && this._cameras.length && (this._glTF.cameras = this._cameras), this._bufferViews && this._bufferViews.length && (this._glTF.bufferViews = this._bufferViews), this._accessors && this._accessors.length && (this._glTF.accessors = this._accessors), this._animations && this._animations.length && (this._glTF.animations = this._animations), this._materials && this._materials.length && (this._glTF.materials = this._materials), this._textures && this._textures.length && (this._glTF.textures = this._textures), this._samplers && this._samplers.length && (this._glTF.samplers = this._samplers), this._skins && this._skins.length && (this._glTF.skins = this._skins), this._images && this._images.length && (this._glTF.images = this._images), this._shouldUseGlb || (Ps.uri = Ms + ".bin"), qs ? JSON.stringify(this._glTF, null, 2) : JSON.stringify(this._glTF)
      }
      async generateGLTFAsync(ss) {
        const Ms = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const qs = this._generateJSON(Ms.byteLength, ss, !0),
          Ps = new Blob([Ms], {
            type: "application/octet-stream"
          }),
          as = ss + ".gltf",
          Ys = ss + ".bin",
          bs = new Fs;
        if (bs.files[as] = qs, bs.files[Ys] = Ps, this._imageData)
          for (const gs in this._imageData) bs.files[gs] = this._imageData[gs];
        return bs
      }
      async _generateBinaryAsync() {
        return await this._exportSceneAsync(), await this._extensionsPreGenerateBinaryAsync(), this._bufferManager.generateBinary(this._bufferViews)
      }
      _getPadding(ss) {
        const Ms = ss % 4;
        return 0 === Ms ? Ms : 4 - Ms
      }
      async generateGLBAsync(ss) {
        this._shouldUseGlb = !0;
        const Ms = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const qs = this._generateJSON(Ms.byteLength),
          Ps = ss + ".glb";
        let as, Ys = qs.length;
        if ("undefined" !== typeof TextEncoder) {
          as = (new TextEncoder).encode(qs), Ys = as.length
        }
        const bs = this._getPadding(Ys),
          gs = this._getPadding(Ms.byteLength),
          vs = 28 + Ys + bs + Ms.byteLength + gs,
          zs = new qP(vs);
        if (zs.writeUInt32(1179937895), zs.writeUInt32(2), zs.writeUInt32(vs), zs.writeUInt32(Ys + bs), zs.writeUInt32(1313821514), as) zs.writeTypedArray(as);
        else {
          const ss = "_".charCodeAt(0);
          for (let Ms = 0; Ms < Ys; ++Ms) {
            const Ps = qs.charCodeAt(Ms);
            Ps != qs.codePointAt(Ms) ? zs.writeUInt8(ss) : zs.writeUInt8(Ps)
          }
        }
        for (let Fs = 0; Fs < bs; ++Fs) zs.writeUInt8(32);
        zs.writeUInt32(Ms.byteLength + gs), zs.writeUInt32(5130562), zs.writeTypedArray(Ms);
        for (let Fs = 0; Fs < gs; ++Fs) zs.writeUInt8(0);
        const Xs = new Fs;
        return Xs.files[Ps] = new Blob([zs.getOutputData()], {
          type: "application/octet-stream"
        }), Xs
      }
      _setNodeTransformation(ss, Ms, qs) {
        if (Ms.getPivotPoint().equalsWithEpsilon(lq, xq.c) || as.Tools.Warn("Pivot points are not supported in the glTF serializer"), !Ms.position.equalsWithEpsilon(lq, xq.c)) {
          const as = Ps.TmpVectors.uB[0].uL(Ms.position);
          qs && Nq(as), ss.translation = as.mbs()
        }
        Ms.oX.equalsWithEpsilon(fq, xq.c) || (ss.scale = Ms.oX.mbs());
        const Ys = Ms.rotationQuaternion?.clone() || Ps.Quaternion.FromEulerAngles(Ms.rotation.x, Ms.rotation.y, Ms.rotation.z);
        Ys.equalsWithEpsilon(Aq, xq.c) || (qs && uq(Ys), ss.rotation = Ys.normalize().mbs())
      }
      _setCameraTransformation(ss, Ms, qs) {
        const as = Ps.TmpVectors.uB[0],
          Ys = Ps.TmpVectors.Quaternion[0],
          bs = Ms.getWorldMatrix();
        if (Ms.parent) {
          const ss = Ms.parent.getWorldMatrix().invertToRef(Ps.TmpVectors.Matrix[0]);
          bs.multiplyToRef(ss, Ps.TmpVectors.Matrix[1]).decompose(void 0, Ys, as)
        } else bs.decompose(void 0, Ys, as);
        as.equalsWithEpsilon(lq, xq.c) || (qs && Nq(as), ss.translation = as.mbs()), qs && uq(Ys), this._babylonScene.useRightHandedSystem || Vq(Ys), Ys.equalsWithEpsilon(Aq, xq.c) || (ss.rotation = Ys.mbs())
      }
      _listAvailableCameras() {
        for (const ss of this._babylonScene.cameras) {
          const Ms = {
            type: ss.mode === YP.b.PERSPECTIVE_CAMERA ? "perspective" : "orthographic"
          };
          if (ss.name && (Ms.name = ss.name), "perspective" === Ms.type) Ms.perspective = {
            aspectRatio: ss.hB().getAspectRatio(ss),
            yfov: ss.fovMode === YP.b.FOVMODE_VERTICAL_FIXED ? ss.fov : ss.fov * ss.hB().getAspectRatio(ss),
            znear: ss.minZ,
            zfar: ss.maxZ
          };
          else if ("orthographic" === Ms.type) {
            const qs = ss.orthoLeft && ss.orthoRight ? .5 * (ss.orthoRight - ss.orthoLeft) : .5 * ss.hB().getRenderWidth(),
              Ps = ss.orthoBottom && ss.orthoTop ? .5 * (ss.orthoTop - ss.orthoBottom) : .5 * ss.hB().getRenderHeight();
            Ms.orthographic = {
              xmag: qs,
              ymag: Ps,
              znear: ss.minZ,
              zfar: ss.maxZ
            }
          }
          this._camerasMap.set(ss, Ms)
        }
      }
      _exportAndAssignCameras() {
        const ss = Array.from(this._camerasMap.values());
        for (const Ms of ss) {
          const ss = this._nodesCameraMap.get(Ms);
          if (void 0 !== ss) {
            this._cameras.push(Ms);
            for (const Ms of ss) Ms.camera = this._cameras.length - 1
          }
        }
      }
      _listAvailableSkeletons() {
        for (const ss of this._babylonScene.skeletons) {
          if (ss.bones.length <= 0) continue;
          const Ms = {
            joints: []
          };
          this._skinMap.set(ss, Ms)
        }
      }
      _exportAndAssignSkeletons(ss) {
        for (const qs of this._babylonScene.skeletons) {
          if (qs.bones.length <= 0) continue;
          const Ys = this._skinMap.get(qs);
          if (void 0 == Ys) continue;
          const bs = {};
          let gs = -1;
          for (let ss = 0; ss < qs.bones.length; ++ss) {
            const Ms = qs.bones[ss],
              Ps = Ms.getIndex() ?? ss; - 1 !== Ps && (bs[Ps] = Ms, Ps > gs && (gs = Ps))
          }
          const vs = [];
          for (let qs = 0; qs <= gs; ++qs) {
            const gs = bs[qs],
              Fs = gs.getTransformNode(),
              zs = Fs ? this._nodeMap.get(Fs) : void 0;
            if (void 0 === zs) {
              as.Tools.Warn("Exporting a bone without a linked transform node is currently unsupported.");
              continue
            }
            Ys.joints.push(zs);
            const Xs = gs.getAbsoluteInverseBindMatrix().clone();
            ss.has(Fs) && (Ms = Xs, Lq.invertToRef(Ps.TmpVectors.Matrix[0]).multiplyToRef(Ms, Ms).multiplyToRef(Lq, Ms)), vs.push(Xs)
          }
          const Fs = this._nodesSkinMap.get(Ys);
          if (Ys.joints.length > 0 && void 0 !== Fs) {
            const ss = new Float32Array(16 * vs.length);
            vs.forEach(((Ms, qs) => {
              ss.set(Ms.m, 16 * qs)
            }));
            const Ms = this._bufferManager.createBufferView(ss);
            this._accessors.push(this._bufferManager.createAccessor(Ms, "MAT4", 5126, vs.length)), Ys.inverseBindMatrices = this._accessors.length - 1, this._skins.push(Ys);
            const qs = this._skins.length - 1;
            for (const Ps of Fs) Ps.skin = qs
          }
        }
        var Ms
      }
      async _exportSceneAsync() {
        const ss = {
          nodes: []
        };
        if (this._babylonScene.metadata) {
          const Ms = this._options.metadataSelector(this._babylonScene.metadata);
          Ms && (ss.extras = Ms)
        }
        const Ms = new Array,
          qs = new Array,
          Ps = new Array,
          as = this._options.removeNoopRootNodes && !this._options.khrInteractivity;
        let Ys;
        if (as && !this._options.includeCoordinateSystemConversionNodes)
          for (const Fs of this._babylonScene.animationGroups)
            for (const ss of Fs.targetedAnimations) {
              const Ms = ss.target;
              Ms instanceof Xs.d && !Ms.parent && (Ys ?? (Ys = new Set)).add(Ms)
            }
        for (const Fs of this._babylonScene.rootNodes) {
          const ss = Fs.animations,
            bs = !!ss && ss.length > 0 || Ys?.has(Fs);
          as && !this._options.includeCoordinateSystemConversionNodes && Tq(Fs, this._babylonScene.useRightHandedSystem) && !bs ? Ps.push(...Fs.getChildren()) : this._babylonScene.useRightHandedSystem ? Ms.push(Fs) : qs.push(Fs)
        }
        this._listAvailableCameras(), this._listAvailableSkeletons();
        const bs = new xP(!0, !1);
        ss.nodes.push(...await this._exportNodesAsync(qs, bs));
        const gs = new xP(!1, !1);
        ss.nodes.push(...await this._exportNodesAsync(Ms, gs));
        const vs = new xP(!1, !0);
        ss.nodes.push(...await this._exportNodesAsync(Ps, vs)), ss.nodes.length && this._scenes.push(ss), this._exportAndAssignCameras(), this._exportAndAssignSkeletons(bs.getNodesSet()), this._babylonScene.animationGroups.length && oP._CreateNodeAndMorphAnimationFromAnimationGroups(this._babylonScene, this._animations, this._nodeMap, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, bs.getNodesSet(), this._options.shouldExportAnimation, this._animationGroupMap)
      }
      _getNodeIndex(ss) {
        return this._nodeMap.get(ss)
      }
      _getAnimationIndex(ss) {
        return this._animationGroupMap.get(ss)
      }
      _getCameraIndex(ss) {
        const Ms = this._camerasMap.get(ss);
        if (!Ms) return;
        const qs = this._cameras.indexOf(Ms);
        return qs >= 0 ? qs : void 0
      }
      _getMaterialIndex(ss) {
        return this._materialMap.get(ss)
      }
      _getRootIndex(ss, Ms) {
        switch (ss) {
          case "nodes":
            return this._getNodeIndex(Ms);
          case "animations":
            return this._getAnimationIndex(Ms);
          case "cameras":
            return this._getCameraIndex(Ms);
          case "materials":
            return this._getMaterialIndex(Ms);
          case "meshes": {
            const ss = this._getNodeIndex(Ms);
            return void 0 === ss ? void 0 : this._nodes[ss]?.mesh
          }
          case "textures":
            return this._materialExporter.getTextureInfo(Ms)?.index;
          case "images": {
            const ss = this._materialExporter.getTextureInfo(Ms)?.index;
            if (void 0 === ss) return;
            const qs = this._textures[ss];
            for (const Ms of ["KHR_texture_basisu", "EXT_texture_webp", "EXT_texture_avif"]) {
              const ss = qs?.extensions?.[Ms]?.source;
              if ("number" === typeof ss) return ss
            }
            return qs?.source
          }
          case "samplers": {
            const ss = this._materialExporter.getTextureInfo(Ms)?.index;
            return void 0 === ss ? void 0 : this._textures[ss]?.sampler
          }
          case "skins": {
            const ss = this._skinMap.get(Ms),
              qs = ss ? this._skins.indexOf(ss) : -1;
            return qs >= 0 ? qs : void 0
          }
          case "scenes":
            return Ms === this._babylonScene && this._scenes.length > 0 ? 0 : void 0
        }
      }
      _setNodeExtension(ss, Ms, qs) {
        const Ps = this._nodes[ss];
        if (!Ps) throw new Error(`Cannot write ${Ms}: glTF node ${ss} does not exist.`);
        Ps.extensions || (Ps.extensions = {}), Ps.extensions[Ms] = qs
      }
      _shouldExportNode(ss) {
        let Ms = this._shouldExportNodeMap.get(ss);
        return void 0 === Ms && (Ms = this._options.shouldExportNode(ss), this._shouldExportNodeMap.set(ss, Ms)), Ms
      }
      async _exportNodesAsync(ss, Ms) {
        const qs = new Array;
        this._exportBuffers(ss, Ms);
        for (const Ps of ss) await this._exportNodeAsync(Ps, qs, Ms);
        return qs
      }
      _collectBuffers(ss, Ms, qs, Ps, as) {
        if (this._shouldExportNode(ss) && ss instanceof ds.c && ss.geometry) {
          const Ys = ss.geometry.getVertexBuffers();
          if (Ys)
            for (const Ps in Ys) {
              if (!eq(Ps)) continue;
              const bs = Ys[Ps];
              as.setHasVertexColorAlpha(bs, ss.hasVertexAlpha);
              const gs = bs._buffer,
                vs = Ms.get(gs) || [];
              Ms.set(gs, vs), -1 === vs.indexOf(bs) && vs.push(bs);
              const Fs = qs.get(bs) || [];
              qs.set(bs, Fs), -1 === Fs.indexOf(ss) && Fs.push(ss)
            }
          const bs = ss.morphTargetManager;
          if (bs)
            for (let Ms = 0; Ms < bs.numTargets; Ms++) {
              const qs = bs.getTarget(Ms),
                as = Ps.get(qs) || [];
              Ps.set(qs, as), -1 === as.indexOf(ss) && as.push(ss)
            }
        }
        for (const Ys of ss.getChildren()) this._collectBuffers(Ys, Ms, qs, Ps, as)
      }
      _exportBuffers(ss, Ms) {
        const qs = new Map,
          Ps = new Map,
          as = new Map;
        for (const gs of ss) this._collectBuffers(gs, qs, Ps, as, Ms);
        const Ys = Array.from(qs.keys());
        for (const gs of Ys) {
          const ss = gs.getData();
          if (!ss) throw new Error("Buffer data is not available");
          const as = qs.get(gs);
          if (!as) continue;
          const Ys = as[0].byteStride;
          if (as.some((ss => ss.byteStride !== Ys))) throw new Error("Vertex buffers pointing to the same buffer must have the same byte stride");
          const bs = jq(ss).slice();
          for (const Ms of as) {
            const ss = Ps.get(Ms),
              {
                byteOffset: qs,
                byteStride: as,
                componentCount: Ys,
                type: gs,
                count: vs,
                normalized: Fs,
                kind: Xs
              } = yq(Ms, ss);
            switch (Xs) {
              case zs.i.NormalKind:
              case zs.i.TangentKind:
                (0, Iq.g)(bs, qs, as, Ys, gs, vs, Fs, (ss => {
                  const Ms = Math.sqrt(ss[0] * ss[0] + ss[1] * ss[1] + ss[2] * ss[2]);
                  if (Ms > 0) {
                    const qs = 1 / Ms;
                    ss[0] *= qs, ss[1] *= qs, ss[2] *= qs
                  }
                }));
                break;
              case zs.i.ColorKind: {
                const Ms = ss.filter((ss => ss.material instanceof gP.StandardMaterial || null == ss.material)).length;
                if (0 == Ms) break;
                if (Ms != ss.length) {
                  ps.e.Warn("Not converting vertex color space, as buffer is shared by StandardMaterials and other material types. Results may look incorrect.");
                  break
                }
                gs == zs.i.UNSIGNED_BYTE && ps.e.Warn("Converting uint8 vertex colors to linear space. Results may look incorrect.");
                const Ps = new is.Color3,
                  Xs = new is.c,
                  ds = this._babylonScene.hB().useExactSrgbConversions;
                (0, Iq.g)(bs, qs, as, Ys, gs, vs, Fs, (ss => {
                  3 === ss.length ? (Ps.Nz(ss, 0), Ps.toLinearSpaceToRef(Ps, ds), Ps.toArray(ss, 0)) : (Xs.Nz(ss, 0), Xs.toLinearSpaceToRef(Xs, ds), Xs.toArray(ss, 0))
                }))
              }
            }
          }
          if (Ms.convertToRightHanded) {
            for (const ss of as) {
              const Ms = Ps.get(ss),
                {
                  byteOffset: qs,
                  byteStride: as,
                  componentCount: Ys,
                  type: gs,
                  count: vs,
                  normalized: Fs,
                  kind: Xs
                } = yq(ss, Ms);
              switch (Xs) {
                case zs.i.PositionKind:
                case zs.i.NormalKind:
                case zs.i.TangentKind:
                  (0, Iq.g)(bs, qs, as, Ys, gs, vs, Fs, (ss => {
                    ss[0] = -ss[0]
                  }))
              }
            }
            Ms.convertedToRightHandedBuffers.set(gs, bs)
          }
          const vs = this._bufferManager.createBufferView(bs, Ys);
          Ms.setVertexBufferView(gs, vs);
          const Fs = new Map;
          for (const Ms of as) {
            const ss = Ps.get(Ms),
              {
                kind: qs,
                totalVertices: as
              } = yq(Ms, ss);
            switch (qs) {
              case zs.i.MatricesIndicesKind:
              case zs.i.MatricesIndicesExtraKind:
                if (Ms.type == zs.i.FLOAT) {
                  const ss = Ms.getFloatData(as);
                  null !== ss && Fs.set(Ms, ss)
                }
            }
          }
          0 !== Fs.size && ps.e.Warn("Joint indices conversion needed: some joint indices are stored as floats in Babylon but GLTF requires UNSIGNED BYTES. We will perform the conversion but this might lead to unused data in the buffer.");
          const Xs = Array.from(Fs.keys());
          for (const qs of Xs) {
            const ss = Fs.get(qs);
            if (!ss) continue;
            const Ps = ss.some((ss => ss >= 256)),
              as = new(Ps ? Uint16Array : Uint8Array)(ss.length);
            for (let Ms = 0; Ms < ss.length; Ms++) as[Ms] = ss[Ms];
            const Ys = this._bufferManager.createBufferView(as, 4 * (Ps ? 2 : 1));
            Ms.setRemappedBufferView(gs, qs, Ys)
          }
        }
        const bs = Array.from(as.keys());
        for (const gs of bs) {
          const ss = as.get(gs);
          if (!ss) continue;
          const qs = BP(gs, ss[0], this._bufferManager, this._bufferViews, this._accessors, Ms.convertToRightHanded);
          for (const Ps of ss) Ms.bindMorphDataToMesh(Ps, qs)
        }
      }
      async _exportNodeAsync(ss, Ms, qs) {
        let Ps = this._nodeMap.get(ss);
        if (void 0 !== Ps) return void(Ms.includes(Ps) || Ms.push(Ps));
        const as = await this._createNodeAsync(ss, qs);
        if (as) {
          Ps = this._nodes.length, this._nodes.push(as), this._nodeMap.set(ss, Ps), qs.pushExportedNode(ss), Ms.push(Ps);
          const Ys = {
              name: "runtime animations",
              channels: [],
              samplers: []
            },
            bs = [];
          this._babylonScene.animationGroups.length || (oP._CreateMorphTargetAnimationFromMorphTargetAnimations(ss, Ys, bs, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, qs.convertToRightHanded, this._options.shouldExportAnimation), ss.animations.length && oP._CreateNodeAnimationFromNodeAnimations(ss, Ys, bs, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, qs.convertToRightHanded, this._options.shouldExportAnimation)), Ys.channels.length && Ys.samplers.length && this._animations.push(Ys), bs.forEach((ss => {
            ss.channels.length && ss.samplers.length && this._animations.push(ss)
          }))
        }
        const Ys = as ? [] : Ms;
        for (const bs of ss.getChildren()) await this._exportNodeAsync(bs, Ys, qs);
        as && Ys.length && (as.children = Ys)
      }
      async _createNodeAsync(ss, Ms) {
        if (!this._shouldExportNode(ss)) return null;
        const qs = {};
        if (ss.name && (qs.name = ss.name), ss.metadata) {
          const Ms = this._options.metadataSelector(ss.metadata);
          Ms && (qs.extras = Ms)
        }
        if (ss instanceof Xs.d && (this._setNodeTransformation(qs, ss, Ms.convertToRightHanded), ss instanceof ds.c)) {
          const Ps = ss instanceof os.d ? ss.Szs : ss;
          if (Ps.iH && Ps.iH.length > 0 && (qs.mesh = await this._exportMeshAsync(Ps, Ms)), ss.skeleton) {
            const Ms = this._skinMap.get(ss.skeleton);
            void 0 !== Ms && (void 0 === this._nodesSkinMap.get(Ms) && this._nodesSkinMap.set(Ms, []), this._nodesSkinMap.get(Ms)?.push(qs))
          }
        }
        if (ss instanceof kq.e) {
          const Ps = this._camerasMap.get(ss);
          if (Ps) {
            void 0 === this._nodesCameraMap.get(Ps) && this._nodesCameraMap.set(Ps, []), this._setCameraTransformation(qs, ss, Ms.convertToRightHanded);
            const as = ss.parent;
            if (null !== as && rq(ss, as)) {
              const ss = this._nodeMap.get(as);
              if (void 0 !== ss) {
                const Ms = this._nodes[ss];
                return wq(qs, Ms), this._nodesCameraMap.get(Ps)?.push(Ms), null
              }
            }
            this._nodesCameraMap.get(Ps)?.push(qs)
          }
        }
        return await this._extensionsPostExportNodeAsync("exportNodeAsync", qs, ss, this._nodeMap, Ms.convertToRightHanded) ? qs : (ps.e.Warn(`Not exporting node ${ss.name}`), null)
      }
      _exportIndices(ss, Ms, qs, Ps, as, bs, gs, vs, Fs) {
        let zs = null;
        Fs.mode = function(ss) {
          switch (ss) {
            case Ys.b.TriangleFillMode:
              return 4;
            case Ys.b.TriangleStripDrawMode:
              return 5;
            case Ys.b.TriangleFanDrawMode:
              return 6;
            case Ys.b.PointListDrawMode:
            case Ys.b.PointFillMode:
              return 0;
            case Ys.b.LineLoopDrawMode:
              return 2;
            case Ys.b.LineListDrawMode:
              return 1;
            case Ys.b.LineStripDrawMode:
              return 3
          }
          throw new Error(`Unknown fill mode: ${ss}`)
        }(bs);
        const Xs = gs !== Ys.b.CounterClockWiseSideOrientation && function(ss) {
          switch (ss) {
            case Ys.b.TriangleFillMode:
            case Ys.b.TriangleStripDrawMode:
            case Ys.b.TriangleFanDrawMode:
              return !0
          }
          return !1
        }(bs);
        if (Xs) {
          if (bs === Ys.b.TriangleStripDrawMode || bs === Ys.b.TriangleFanDrawMode) throw new Error("Triangle strip/fan fill mode is not implemented");
          const gs = Ms ? new Uint32Array(Ps) : new Uint16Array(Ps);
          if (ss)
            for (let Ms = 0; Ms + 2 < Ps; Ms += 3) gs[Ms] = ss[qs + Ms] + as, gs[Ms + 1] = ss[qs + Ms + 2] + as, gs[Ms + 2] = ss[qs + Ms + 1] + as;
          else
            for (let ss = 0; ss + 2 < Ps; ss += 3) gs[ss] = ss, gs[ss + 1] = ss + 2, gs[ss + 2] = ss + 1;
          zs = gs
        } else if (ss && 0 !== as) {
          const Ys = Ms ? new Uint32Array(Ps) : new Uint16Array(Ps);
          for (let Ms = 0; Ms < Ps; Ms++) Ys[Ms] = ss[qs + Ms] + as;
          zs = Ys
        } else ss && (zs = function(ss, Ms, qs, Ps) {
          let as = ss;
          return 0 === Ms && qs === ss.length || (as = Array.isArray(ss) ? ss.slice(Ms, Ms + qs) : ss.subarray(Ms, Ms + qs)), as instanceof Int32Array ? new Uint32Array(as.buffer, as.byteOffset, as.length) : Array.isArray(as) ? Ps ? new Uint32Array(as) : new Uint16Array(as) : as
        }(ss, qs, Ps, Ms));
        if (zs) {
          let Ys = vs.getIndicesAccessor(ss, qs, Ps, as, Xs);
          if (void 0 === Ys) {
            const bs = this._bufferManager.createBufferView(zs),
              gs = Ms ? 5125 : 5123;
            this._accessors.push(this._bufferManager.createAccessor(bs, "SCALAR", gs, Ps, 0)), Ys = this._accessors.length - 1, vs.setIndicesAccessor(ss, qs, Ps, as, Xs, Ys)
          }
          Fs.indices = Ys
        }
      }
      _exportVertexBuffer(ss, Ms, qs, Ps, as, Ys) {
        const bs = ss.getKind();
        if (!eq(bs)) return;
        if (bs.startsWith("uv") && !this._options.exportUnusedUVs && (!Ms || !this._materialNeedsUVsSet.has(Ms))) return;
        let gs = as.getVertexAccessor(ss, qs, Ps);
        if (void 0 === gs) {
          const Ms = as.convertedToRightHandedBuffers.get(ss._buffer) || ss._buffer.getData(),
            Ys = bs === zs.i.PositionKind ? function(ss, Ms, qs, Ps) {
              const {
                byteOffset: as,
                byteStride: Ys,
                type: bs,
                normalized: gs
              } = Ms, vs = Ms.getSize(), Fs = new Array(vs).fill(1 / 0), zs = new Array(vs).fill(-1 / 0);
              return (0, Iq.g)(ss, as + qs * Ys, Ys, vs, bs, Ps * vs, gs, (ss => {
                for (let Ms = 0; Ms < vs; Ms++) Fs[Ms] = Math.min(Fs[Ms], ss[Ms]), zs[Ms] = Math.max(zs[Ms], ss[Ms])
              })), {
                min: Fs,
                max: zs
              }
            }(Ms, ss, qs, Ps) : void 0,
            vs = (bs === zs.i.MatricesIndicesKind || bs === zs.i.MatricesIndicesExtraKind) && ss.type === zs.i.FLOAT,
            Fs = vs ? zs.i.UNSIGNED_BYTE : ss.type,
            Xs = vs ? void 0 : ss.normalized,
            ds = vs ? as.getRemappedBufferView(ss._buffer, ss) : as.getVertexBufferView(ss._buffer),
            os = ss.byteOffset + qs * ss.byteStride;
          this._accessors.push(this._bufferManager.createAccessor(ds, function(ss, Ms) {
            if (ss == zs.i.ColorKind) return Ms ? "VEC4" : "VEC3";
            switch (ss) {
              case zs.i.PositionKind:
              case zs.i.NormalKind:
                return "VEC3";
              case zs.i.TangentKind:
              case zs.i.MatricesIndicesKind:
              case zs.i.MatricesIndicesExtraKind:
              case zs.i.MatricesWeightsKind:
              case zs.i.MatricesWeightsExtraKind:
                return "VEC4";
              case zs.i.UVKind:
              case zs.i.UV2Kind:
              case zs.i.UV3Kind:
              case zs.i.UV4Kind:
              case zs.i.UV5Kind:
              case zs.i.UV6Kind:
                return "VEC2"
            }
            throw new Error(`Unknown kind ${ss}`)
          }(bs, as.hasVertexColorAlpha(ss)), Fs, Ps, os, Ys, Xs)), gs = this._accessors.length - 1, as.setVertexAccessor(ss, qs, Ps, gs)
        }
        Ys.attributes[function(ss) {
          switch (ss) {
            case zs.i.PositionKind:
              return "POSITION";
            case zs.i.NormalKind:
              return "NORMAL";
            case zs.i.TangentKind:
              return "TANGENT";
            case zs.i.ColorKind:
              return "COLOR_0";
            case zs.i.UVKind:
              return "TEXCOORD_0";
            case zs.i.UV2Kind:
              return "TEXCOORD_1";
            case zs.i.UV3Kind:
              return "TEXCOORD_2";
            case zs.i.UV4Kind:
              return "TEXCOORD_3";
            case zs.i.UV5Kind:
              return "TEXCOORD_4";
            case zs.i.UV6Kind:
              return "TEXCOORD_5";
            case zs.i.MatricesIndicesKind:
              return "JOINTS_0";
            case zs.i.MatricesIndicesExtraKind:
              return "JOINTS_1";
            case zs.i.MatricesWeightsKind:
              return "WEIGHTS_0";
            case zs.i.MatricesWeightsExtraKind:
              return "WEIGHTS_1"
          }
          throw new Error(`Unknown kind: ${ss}`)
        }(bs)] = gs
      }
      async _exportMaterialAsync(ss, Ms, qs, Ps) {
        let as = this._materialMap.get(ss);
        if (void 0 === as) {
          const Ps = Ms && Object.keys(Ms).some((ss => ss.startsWith("uv")));
          if ((ss = ss instanceof bP.b ? ss.zPs[qs.materialIndex] : ss) instanceof WM) as = await this._materialExporter.exportPBRMaterialAsync(ss, Ps);
          else if (ss instanceof gP.StandardMaterial) as = await this._materialExporter.exportStandardMaterialAsync(ss, Ps);
          else {
            if (!(ss instanceof sq)) return void ps.e.Warn(`Unsupported material '${ss.name}' with type ${ss.getClassName()}`);
            as = await this._materialExporter.exportOpenPBRMaterialAsync(ss, Ps)
          }
          this._materialMap.set(ss, as)
        }
        Ps.material = as
      }
      async _exportMeshAsync(ss, Ms) {
        let qs = Ms.getMesh(ss);
        if (void 0 !== qs) return qs;
        const Ps = {
          primitives: []
        };
        qs = this._meshes.length, this._meshes.push(Ps), Ms.setMesh(ss, qs);
        const as = ss.isUnIndexed ? null : ss.Mgs(),
          bs = ss.geometry?.getVertexBuffers(),
          gs = Ms.getMorphTargetsFromMesh(ss),
          vs = ss instanceof OP.c,
          Fs = ss instanceof kP,
          zs = ss.iH;
        if (bs && zs && zs.length > 0)
          for (const Xs of zs) {
            const qs = {
                attributes: {}
              },
              zs = Xs.rB() || this._babylonScene.defaultMaterial;
            if (Fs) {
              const Ms = {
                  name: zs.name
                },
                Ps = ss,
                as = is.Color3.White(),
                Ys = Ps.material?.alpha ?? 1,
                bs = Ps.greasedLineMaterial?.color ?? as;
              (!bs.equalsWithEpsilon(as, xq.c) || Ys < 1) && (Ms.pbrMetallicRoughness = {
                baseColorFactor: [...bs.mbs(), Ys]
              }), this._materials.push(Ms), qs.material = this._materials.length - 1
            } else if (vs) {
              const Ms = {
                  name: zs.name
                },
                Ps = ss;
              (!Ps.color.equalsWithEpsilon(is.Color3.White(), xq.c) || Ps.alpha < 1) && (Ms.pbrMetallicRoughness = {
                baseColorFactor: [...Ps.color.mbs(), Ps.alpha]
              }), this._materials.push(Ms), qs.material = this._materials.length - 1
            } else await this._exportMaterialAsync(zs, bs, Xs, qs);
            const ds = vs || Fs ? Ys.b.LineListDrawMode : ss.overrideRenderingFillMode ?? zs.fillMode;
            let os = zs._getEffectiveOrientation(ss);
            Ms.wasAddedByNoopNode && !ss.kN().useRightHandedSystem && (os = os === Ys.b.ClockWiseSideOrientation ? Ys.b.CounterClockWiseSideOrientation : Ys.b.ClockWiseSideOrientation), this._exportIndices(as, as ? (0, Iq.c)(as, Xs.indexCount, Xs.indexStart, Xs.verticesStart) : Xs.verticesCount > 65535, as ? Xs.indexStart : Xs.verticesStart, as ? Xs.indexCount : Xs.verticesCount, -Xs.verticesStart, ds, os, Ms, qs);
            for (const ss of Object.values(bs)) this._exportVertexBuffer(ss, zs, Xs.verticesStart, Xs.verticesCount, Ms, qs);
            if (gs) {
              qs.targets = [];
              for (const ss of gs) qs.targets.push(ss.attributes)
            }
            Ps.primitives.push(qs), this._extensionsPostExportMeshPrimitive(qs)
          }
        if (gs) {
          Ps.weights = [], Ps.extras || (Ps.extras = {}), Ps.extras.targetNames = [];
          for (const ss of gs) Ps.weights.push(ss.influence), Ps.extras.targetNames.push(ss.name)
        }
        return qs
      }
    }
    LP._ExtensionNames = new Array, LP._ExtensionFactories = {}, LP._ExtensionOrders = {};
    class TP {
      static async GLTFAsync(ss, Ms, qs) {
        qs && qs.exportWithoutWaitingForScene || await ss.whenReadyAsync();
        const Ps = new LP(ss, qs),
          as = await Ps.generateGLTFAsync(Ms.replace(/\.[^/.]+$/, ""));
        return Ps.dispose(), as
      }
      static async GLBAsync(ss, Ms, qs) {
        qs && qs.exportWithoutWaitingForScene || await ss.whenReadyAsync();
        const Ps = new LP(ss, qs),
          as = await Ps.generateGLBAsync(Ms.replace(/\.[^/.]+$/, ""));
        return Ps.dispose(), as
      }
    }
    const lP = "EXT_mesh_gpu_instancing";

    function AP(ss, Ms) {
      const qs = new Float32Array(3 * Ms);
      for (let Ps = 0; Ps < Ms; Ps++) qs[3 * Ps + 0] = ss[4 * Ps + 0], qs[3 * Ps + 1] = ss[4 * Ps + 1], qs[3 * Ps + 2] = ss[4 * Ps + 2];
      return qs
    }
    class fP {
      constructor(ss) {
        this.name = lP, this.enabled = !0, this.required = !1, this._instanceColorWarned = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportNodeAsync(ss, Ms, qs, Ps, as, Ys) {
        return await new Promise((ss => {
          if (Ms && qs instanceof WP.b && qs.hasThinInstances && this._exporter) {
            this._wasUsed = !0;
            const ss = As.l.Zero(),
              Ps = As.f.Identity(),
              bs = As.l.One(),
              gs = qs.thinInstanceGetWorldMatrices(),
              vs = As.i.uB[2],
              Fs = As.i.Quaternion[1],
              zs = As.i.uB[3];
            let Xs = !1,
              ds = !1,
              os = !1;
            const Bs = new Float32Array(3 * qs.eqs),
              Os = new Float32Array(4 * qs.eqs),
              is = new Float32Array(3 * qs.eqs);
            let Ds = 0;
            for (const Ms of gs) Ms.decompose(zs, Fs, vs), as && (Nq(vs), uq(Fs)), Bs.set(vs.mbs(), 3 * Ds), Os.set(Fs.normalize().mbs(), 4 * Ds), is.set(zs.mbs(), 3 * Ds), Xs = Xs || !vs.equalsWithEpsilon(ss), ds = ds || !Fs.equalsWithEpsilon(Ps), os = os || !zs.equalsWithEpsilon(bs), Ds++;
            const ts = {
              attributes: {}
            };
            Xs && (ts.attributes.TRANSLATION = this._buildAccessor(Bs, "VEC3", qs.eqs, Ys)), ds && (ts.attributes.ROTATION = this._buildAccessor(Os, "VEC4", qs.eqs, Ys)), os && (ts.attributes.SCALE = this._buildAccessor(is, "VEC3", qs.eqs, Ys));
            let Gs = qs._userThinInstanceBuffersStorage?.data?.instanceColor;
            if (Gs) {
              const ss = qs.eqs,
                Ms = "VEC3";
              qs.hasVertexAlpha && Gs.length === 4 * ss ? (this._instanceColorWarned || (ps.e.Warn("EXT_mesh_gpu_instancing: Exporting instance colors as RGB, alpha channel of instance color is not exported"), this._instanceColorWarned = !0), Gs = AP(Gs, ss)) : Gs.length === 4 * ss && (Gs = AP(Gs, ss)), Gs.length === 3 * ss && (ts.attributes._COLOR_0 = this._buildAccessor(Gs, Ms, ss, Ys))
            }
            Ms.extensions = Ms.extensions || {}, Ms.extensions[lP] = ts
          }
          ss(Ms)
        }))
      }
      _buildAccessor(ss, Ms, qs, Ps) {
        const as = Ps.createBufferView(ss),
          Ys = Ps.createAccessor(as, Ms, 5126, qs);
        return this._exporter._accessors.push(Ys), this._exporter._accessors.length - 1
      }
    }
    let RP = !1;

    function yP() {
      RP || (RP = !0, LP.RegisterExtension(lP, (ss => new fP(ss))))
    }
    qs(44018);
    yP();
    var CP = qs(56774);

    function eP(ss, Ms, qs, Ps) {
      const as = ss;
      let Ys = null,
        bs = null,
        gs = null,
        vs = null;
      const Fs = {},
        zs = Ms.find((ss => "POSITION" === ss.dracoName));
      if (!zs) throw new Error("Draco: Missing position attribute for encoding.");
      if (!qs) {
        const ss = zs.data.length / zs.size;
        qs = new(ss > 65535 ? Uint32Array : Uint16Array)(ss);
        for (let Ms = 0; Ms < ss; Ms++) qs[Ms] = Ms
      }
      try {
        Ys = new as.Encoder, bs = new as.MeshBuilder, gs = new as.Mesh, bs.AddFacesToMesh(gs, qs.length / 3, qs);
        const ss = new Map([
          [Float32Array, (ss, Ms, qs, Ps, as, Ys) => ss.AddFloatAttribute(Ms, qs, Ps, as, Ys)],
          [Uint32Array, (ss, Ms, qs, Ps, as, Ys) => ss.AddUInt32Attribute(Ms, qs, Ps, as, Ys)],
          [Uint16Array, (ss, Ms, qs, Ps, as, Ys) => ss.AddUInt16Attribute(Ms, qs, Ps, as, Ys)],
          [Uint8Array, (ss, Ms, qs, Ps, as, Ys) => ss.AddUInt8Attribute(Ms, qs, Ps, as, Ys)],
          [Int32Array, (ss, Ms, qs, Ps, as, Ys) => ss.AddInt32Attribute(Ms, qs, Ps, as, Ys)],
          [Int16Array, (ss, Ms, qs, Ps, as, Ys) => ss.AddInt16Attribute(Ms, qs, Ps, as, Ys)],
          [Int8Array, (ss, Ms, qs, Ps, as, Ys) => ss.AddInt8Attribute(Ms, qs, Ps, as, Ys)]
        ]);
        for (const qs of Ms) {
          qs.data instanceof Uint8ClampedArray && (qs.data = new Uint8Array(qs.data));
          const Ms = ss.get(qs.data.constructor),
            vs = qs.data.length / qs.size;
          Fs[qs.kind] = Ms(bs, gs, as[qs.dracoName], vs, qs.size, qs.data), Ps.quantizationBits && Ps.quantizationBits[qs.dracoName] && Ys.SetAttributeQuantization(as[qs.dracoName], Ps.quantizationBits[qs.dracoName])
        }
        Ps.method && Ys.SetEncodingMethod(as[Ps.method]), void 0 !== Ps.encodeSpeed && void 0 !== Ps.decodeSpeed && Ys.SetSpeedOptions(Ps.encodeSpeed, Ps.decodeSpeed), vs = new as.DracoInt8Array;
        const zs = Ys.EncodeMeshToDracoBuffer(gs, vs);
        if (zs <= 0) throw new Error("Draco: Failed to encode.");
        const Xs = new Int8Array(zs);
        for (let Ms = 0; Ms < zs; Ms++) Xs[Ms] = vs.GetValue(Ms);
        return {
          data: Xs,
          attributeIds: Fs
        }
      } finally {
        gs && as.destroy(gs), bs && as.destroy(bs), Ys && as.destroy(Ys), vs && as.destroy(vs)
      }
    }

    function hP() {
      let ss;
      onmessage = Ms => {
        const qs = Ms.data;
        switch (qs.id) {
          case "init": {
            qs.url && importScripts(qs.url);
            const Ms = qs.wasmBinary ? {
              wasmBinary: qs.wasmBinary
            } : {};
            ss = DracoEncoderModule(Ms), postMessage({
              id: "initDone"
            });
            break
          }
          case "encodeMesh":
            if (!ss) throw new Error("Draco: Encoder module is not available.");
            ss.then((ss => {
              const Ms = eP(ss, qs.attributes, qs.indices, qs.options);
              postMessage({
                id: "encodeMeshSuccess",
                encodedMeshData: Ms
              }, Ms ? [Ms.data.buffer] : void 0)
            })).catch((ss => {
              postMessage({
                id: "encodeMeshError",
                errorMessage: ss.message
              })
            }))
        }
      }
    }
    class NP {
      constructor(ss) {
        if (ss.workerPool) return void(this._workerPoolPromise = Promise.resolve(ss.workerPool));
        const Ms = ss.wasmBinary,
          qs = ss.numWorkers ?? ("object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1),
          Ps = qs && "function" === typeof Worker && "function" === typeof URL,
          as = Ps || !ss.jsModule,
          Ys = ss.wasmUrl && ss.wasmBinaryUrl && "object" === typeof WebAssembly ? {
            url: as ? cM.j.GetBabylonScriptURL(ss.wasmUrl, !0) : "",
            wasmBinaryPromise: Ms ? Promise.resolve(Ms) : cM.j.LoadFileAsync(cM.j.GetBabylonScriptURL(ss.wasmBinaryUrl, !0))
          } : {
            url: as ? cM.j.GetBabylonScriptURL(ss.fallbackUrl) : "",
            wasmBinaryPromise: Promise.resolve(void 0)
          };
        Ps ? this._workerPoolPromise = Ys.wasmBinaryPromise.then((ss => {
          const Ms = this._getWorkerContent(),
            Ps = URL.createObjectURL(new Blob([Ms], {
              type: "application/javascript"
            }));
          return new CP.d(qs, (() => async function(ss, Ms, qs) {
            return await new Promise(((Ps, as) => {
              const Ys = Ms => {
                  ss.removeEventListener("error", Ys), ss.removeEventListener("message", bs), as(Ms)
                },
                bs = Ms => {
                  "initDone" === Ms.data.id && (ss.removeEventListener("error", Ys), ss.removeEventListener("message", bs), Ps(ss))
                };
              if (ss.addEventListener("error", Ys), ss.addEventListener("message", bs), Ms) {
                const Ps = Ms.slice(0);
                ss.postMessage({
                  id: "init",
                  url: qs,
                  wasmBinary: Ps
                }, [Ps])
              } else ss.postMessage({
                id: "init",
                url: qs
              })
            }))
          }(new Worker(Ps), ss, Ys.url)))
        })) : this._modulePromise = Ys.wasmBinaryPromise.then((async Ms => {
          if (!this._isModuleAvailable() && !ss.jsModule) {
            if (!Ys.url) throw new Error("Draco codec module is not available");
            await cM.j.LoadBabylonScriptAsync(Ys.url)
          }
          return await this._createModuleAsync(Ms, ss.jsModule)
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

    function uP() {
      const ss = ss => !!ss && "object" === typeof ss;
      for (var Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
      return qs.reduce(((Ms, qs) => {
        const Ps = Object.keys(qs);
        for (const as of Ps) {
          const Ps = Ms[as],
            Ys = qs[as];
          Array.isArray(Ps) && Array.isArray(Ys) ? Ms[as] = Ps.concat(Ys) : ss(Ps) && ss(Ys) ? Ms[as] = uP(Ps, Ys) : Ms[as] = Ys
        }
        return Ms
      }), {})
    }

    function VP(ss) {
      return ss === fs.g.PositionKind ? "POSITION" : ss === fs.g.NormalKind ? "NORMAL" : ss === fs.g.ColorKind ? "COLOR" : ss.startsWith(fs.g.UVKind) ? "TEX_COORD" : "GENERIC"
    }
    const wP = {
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
    class rP extends NP {
      static get DefaultAvailable() {
        return !!((ss = rP.DefaultConfiguration).wasmUrl && (ss.wasmBinary || ss.wasmBinaryUrl) && "object" === typeof WebAssembly || ss.fallbackUrl);
        var ss
      }
      static get Default() {
        return rP._Default ?? (rP._Default = new rP), rP._Default
      }
      static ResetDefault(ss) {
        rP._Default && (ss || rP._Default.dispose(), rP._Default = null)
      }
      _isModuleAvailable() {
        return "undefined" !== typeof DracoEncoderModule
      }
      async _createModuleAsync(ss, Ms) {
        return {
          module: await (Ms || DracoEncoderModule)({
            wasmBinary: ss
          })
        }
      }
      _getWorkerContent() {
        return `${eP}(${hP})()`
      }
      constructor() {
        super(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rP.DefaultConfiguration)
      }
      async _encodeAsync(ss, Ms, qs) {
        const Ps = qs ? uP(wP, qs) : wP;
        if (this._workerPoolPromise) {
          const qs = await this._workerPoolPromise;
          return await new Promise(((as, Ys) => {
            qs.push(((qs, bs) => {
              const gs = ss => {
                  qs.removeEventListener("error", gs), qs.removeEventListener("message", vs), Ys(ss), bs()
                },
                vs = ss => {
                  "encodeMeshSuccess" === ss.data.id ? (qs.removeEventListener("error", gs), qs.removeEventListener("message", vs), as(ss.data.encodedMeshData), bs()) : "encodeMeshError" === ss.data.id && (qs.removeEventListener("error", gs), qs.removeEventListener("message", vs), Ys(new Error(ss.data.errorMessage)), bs())
                };
              qs.addEventListener("error", gs), qs.addEventListener("message", vs);
              const Fs = [];
              for (const Ms of ss) Fs.push(Ms.data.buffer);
              Ms && Fs.push(Ms.buffer), qs.postMessage({
                id: "encodeMesh",
                attributes: ss,
                indices: Ms,
                options: Ps
              }, Fs)
            }))
          }))
        }
        if (this._modulePromise) {
          return eP((await this._modulePromise).module, ss, Ms, Ps)
        }
        throw new Error("Draco: Encoder module is not available")
      }
      async encodeMeshAsync(ss, Ms) {
        if (0 == ss.getTotalVertices()) throw new Error("Draco: Cannot encode geometry with no vertices.");
        ss instanceof WP.b && ss.morphTargetManager && "MESH_EDGEBREAKER_ENCODING" === Ms?.method && (ps.e.Warn("Draco: Cannot use EDGEBREAKER encoding method with morph targets. Falling back to SEQUENTIAL method."), Ms.method = "MESH_SEQUENTIAL_ENCODING");
        const qs = function(ss) {
            let Ms = ss.Mgs(void 0, !0);
            return !Ms || Ms instanceof Uint32Array || Ms instanceof Uint16Array || (Ms = ((0, Iq.c)(Ms, Ms.length) ? Uint32Array : Uint16Array).from(Ms)), Ms
          }(ss),
          Ps = function(ss, Ms) {
            const qs = [];
            for (const Ps of ss.getVerticesDataKinds()) {
              if (Ms?.includes(Ps)) {
                if (Ps === fs.g.PositionKind) throw new Error("Draco: Cannot exclude position attribute from encoding.");
                continue
              }
              const as = ss.getVertexBuffer(Ps),
                Ys = as.getSize(),
                bs = (0, Iq.r)(as.getData(), Ys, as.type, as.byteOffset, as.byteStride, ss.getTotalVertices(), !0);
              qs.push({
                kind: Ps,
                dracoName: VP(Ps),
                size: Ys,
                data: bs
              })
            }
            return qs
          }(ss, Ms?.excludedAttributes);
        return await this._encodeAsync(Ps, qs, Ms)
      }
    }
    rP.DefaultConfiguration = {
      wasmUrl: `${cM.j._DefaultCdnUrl}/draco_encoder_wasm_wrapper.js`,
      wasmBinaryUrl: `${cM.j._DefaultCdnUrl}/draco_encoder.wasm`,
      fallbackUrl: `${cM.j._DefaultCdnUrl}/draco_encoder.js`
    }, rP._Default = null;
    const jP = "KHR_draco_mesh_compression";
    class mP {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(ss) {
        this.name = jP, this.required = !0, this._bufferViewsUsed = new Set, this._accessorsUsed = new Set, this._encodePromises = [], this._wasUsed = !1, this.enabled = "Draco" === ss.options.meshCompressionMethod && rP.DefaultAvailable
      }
      dispose() {}
      postExportMeshPrimitive(ss, Ms, qs) {
        if (!this.enabled) return;
        if (4 !== ss.mode && 5 !== ss.mode) return void ps.e.Warn("Cannot compress primitive with mode " + ss.mode + ".");
        const Ps = [],
          as = [];
        let Ys = null;
        if (void 0 !== ss.indices) {
          const bs = qs[ss.indices],
            gs = Ms.getBufferView(bs);
          Ys = Ms.getData(gs).slice(), Ps.push(gs), as.push(bs)
        }
        const bs = [];
        for (const [zs, Xs] of Object.entries(ss.attributes)) {
          const ss = qs[Xs],
            Ys = Ms.getBufferView(ss),
            vs = Cq(ss.type),
            Fs = (0, Iq.r)(Ms.getData(Ys), vs, ss.componentType, ss.byteOffset || 0, Ys.byteStride || (0, Iq.q)(ss.componentType) * vs, ss.count, !0);
          bs.push({
            kind: zs,
            dracoName: (gs = zs, "POSITION" === gs ? "POSITION" : "NORMAL" === gs ? "NORMAL" : gs.startsWith("COLOR") ? "COLOR" : gs.startsWith("TEXCOORD") ? "TEX_COORD" : "GENERIC"),
            size: Cq(ss.type),
            data: Fs
          }), Ps.push(Ys), as.push(ss)
        }
        var gs;
        const vs = {
            method: ss.targets ? "MESH_SEQUENTIAL_ENCODING" : "MESH_EDGEBREAKER_ENCODING"
          },
          Fs = rP.Default._encodeAsync(bs, Ys, vs).then((qs => {
            const Ys = {
                bufferView: -1,
                attributes: qs.attributeIds
              },
              bs = Ms.createBufferView(qs.data);
            Ms.setBufferView(Ys, bs);
            for (const ss of Ps) this._bufferViewsUsed.add(ss);
            for (const ss of as) this._accessorsUsed.add(ss);
            ss.extensions || (ss.extensions = {}), ss.extensions[jP] = Ys
          })).catch((ss => {
            ps.e.Error("KHR_draco_mesh_compression: Failed to export Draco-encoded primitive. Resulting glTF may be invalid. " + ss.message)
          }));
        this._encodePromises.push(Fs), this._wasUsed = !0
      }
      async preGenerateBinaryAsync(ss) {
        this.enabled && (await Promise.all(this._encodePromises), this._bufferViewsUsed.forEach((Ms => {
          ss.getPropertiesWithBufferView(Ms).every((ss => this._accessorsUsed.has(ss))) && ss.removeBufferView(Ms)
        })), this._bufferViewsUsed.clear(), this._accessorsUsed.clear())
      }
    }
    let sa = !1;

    function Ma() {
      sa || (sa = !0, LP.RegisterExtension(jP, (ss => new mP(ss))))
    }
    Ma();
    var qa = qs(56483);
    const Pa = "KHR_lights_punctual",
      aa = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        range: Number.MAX_VALUE
      },
      Ya = {
        innerConeAngle: 0,
        outerConeAngle: Math.PI / 4
      },
      ba = As.l.Backward();
    class ga {
      constructor(ss) {
        this.name = Pa, this.enabled = !0, this.required = !1, this._exporter = ss
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[Pa] = this._lights
      }
      async postExportNodeAsync(ss, Ms, qs, Ps, as) {
        return await new Promise((Ys => {
          if (!(qs instanceof dP.e)) return void Ys(Ms);
          const bs = qs.getTypeID() == dP.e.LIGHTTYPEID_POINTLIGHT ? "point" : qs.getTypeID() == dP.e.LIGHTTYPEID_DIRECTIONALLIGHT ? "directional" : qs.getTypeID() == dP.e.LIGHTTYPEID_SPOTLIGHT ? "spot" : null;
          if (!bs || !(qs instanceof qa.c)) return ps.e.Warn(`${ss}: Light ${qs.name} is not supported in ${Pa}`), void Ys(Ms);
          if (qs.falloffType !== dP.e.FALLOFF_GLTF && ps.e.Warn(`${ss}: Light falloff for ${qs.name} does not match the ${Pa} specification!`), !qs.position.Izs(0, 0, 0)) {
            const ss = As.i.uB[0].uL(qs.position);
            as && Nq(ss), Ms.translation = ss.mbs()
          }
          if ("point" !== bs) {
            const ss = qs.direction.normalizeToRef(As.i.uB[0]);
            as && Nq(ss);
            const Ps = As.f.FromUnitVectorsToRef(ba, ss, As.i.Quaternion[0]);
            As.f.IsIdentity(Ps) || (Ms.rotation = Ps.mbs())
          }
          const gs = {
            type: bs,
            name: qs.name,
            color: qs.diffuse.mbs(),
            intensity: qs.intensity,
            range: qs.range
          };
          if (mq(gs, aa), "spot" === bs) {
            const ss = qs;
            gs.spot = {
              innerConeAngle: ss.innerAngle / 2,
              outerConeAngle: ss.angle / 2
            }, mq(gs.spot, Ya)
          }
          this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(gs);
          const vs = {
              light: this._lights.lights.length - 1
            },
            Fs = qs.parent;
          if (Fs && rq(qs, Fs)) {
            const ss = Ps.get(Fs);
            if (ss) {
              const qs = this._exporter._nodes[ss];
              return wq(Ms, qs), qs.extensions || (qs.extensions = {}), qs.extensions[Pa] = vs, void Ys(null)
            }
          }
          Ms.extensions || (Ms.extensions = {}), Ms.extensions[Pa] = vs, Ys(Ms)
        }))
      }
    }
    let va = !1;

    function Fa() {
      va || (va = !0, LP.RegisterExtension(Pa, (ss => new ga(ss))))
    }
    Fa();
    const za = "KHR_interactivity";
    class Xa {
      constructor(ss) {
        this._exporter = ss, this.name = za, this.enabled = !!ss.options.khrInteractivity, this.required = ss.options.khrInteractivity?.required ?? !1
      }
      dispose() {
        this._exporter = null
      }
      get wasUsed() {
        return this.enabled
      }
      onExporting() {
        var ss, Ms, qs;
        const Ps = this._exporter.options.khrInteractivity;
        if (!Ps) return;
        const as = Ps.build({
          getNodeCount: () => this._exporter._nodes.length,
          getNodeIndex: ss => this._exporter._getNodeIndex(ss),
          getAnimationIndex: ss => this._exporter._getAnimationIndex(ss),
          getCameraIndex: ss => this._exporter._getCameraIndex(ss),
          getMaterialIndex: ss => this._exporter._getMaterialIndex(ss),
          getRootIndex: (ss, Ms) => this._exporter._getRootIndex(ss, Ms),
          setNodeExtension: (ss, Ms, qs) => this._exporter._setNodeExtension(ss, Ms, qs)
        });
        this._exporter._glTF.extensions[za] = as;
        for (const Ys of Ps.additionalExtensionsUsed)(ss = this._exporter._glTF).extensionsUsed || (ss.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(Ys) && this._exporter._glTF.extensionsUsed.push(Ys);
        for (const Ys of Ps.additionalExtensionsRequired)(Ms = this._exporter._glTF).extensionsUsed || (Ms.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(Ys) && this._exporter._glTF.extensionsUsed.push(Ys), (qs = this._exporter._glTF).extensionsRequired || (qs.extensionsRequired = []), -1 === this._exporter._glTF.extensionsRequired.indexOf(Ys) && this._exporter._glTF.extensionsRequired.push(Ys)
      }
    }
    let da = !1;

    function oa() {
      da || (da = !0, LP.RegisterExtension(za, (ss => new Xa(ss)), 200))
    }
    oa();
    const Ba = "EXT_lights_area",
      Oa = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        size: 1
      },
      Ja = {
        aspect: 1
      },
      ia = As.l.Backward();
    class Da {
      constructor(ss) {
        this.name = Ba, this.enabled = !0, this.required = !1, this._exporter = ss
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[Ba] = this._lights
      }
      async postExportNodeAsync(ss, Ms, qs, Ps, as) {
        return await new Promise((Ys => {
          if (!(qs instanceof dP.e)) return void Ys(Ms);
          const bs = qs.getTypeID() == dP.e.LIGHTTYPEID_RECT_AREALIGHT ? "rect" : null;
          if (!bs) return ps.e.Warn(`${ss}: Light ${qs.name} is not supported in ${Ba}`), void Ys(Ms);
          const gs = qs;
          if (gs.falloffType !== dP.e.FALLOFF_GLTF && ps.e.Warn(`${ss}: Light falloff for ${qs.name} does not match the ${Ba} specification!`), !gs.position.Izs(0, 0, 0)) {
            const ss = As.i.uB[0].uL(gs.position);
            as && Nq(ss), Ms.translation = ss.mbs()
          }
          const vs = As.l.Forward();
          as && Nq(vs);
          const Fs = As.f.FromUnitVectorsToRef(ia, vs, As.i.Quaternion[0]);
          As.f.IsIdentity(Fs) || (Ms.rotation = Fs.mbs());
          const zs = {
            type: bs,
            name: gs.name,
            color: gs.diffuse.mbs(),
            intensity: gs.intensity,
            size: gs.height,
            rect: {
              aspect: gs.width / gs.height
            }
          };
          mq(zs, Oa), zs.rect && mq(zs.rect, Ja), this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(zs);
          const Xs = {
              light: this._lights.lights.length - 1
            },
            ds = qs.parent;
          if (ds && rq(gs, ds)) {
            const ss = Ps.get(ds);
            if (ss) {
              const qs = this._exporter._nodes[ss];
              return wq(Ms, qs), qs.extensions || (qs.extensions = {}), qs.extensions[Ba] = Xs, void Ys(null)
            }
          }
          Ms.extensions || (Ms.extensions = {}), Ms.extensions[Ba] = Xs, Ys(Ms)
        }))
      }
    }
    let ta = !1;

    function Ga() {
      ta || (ta = !0, LP.RegisterExtension(Ba, (ss => new Da(ss))))
    }
    Ga();
    const Za = "KHR_materials_anisotropy";
    class Ua {
      constructor(ss) {
        this.name = Za, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._anisoTexturesMap = {}, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, Ms, qs) {
        const Ps = [];
        if (qs instanceof WM) {
          if (qs.anisotropy.isEnabled && !qs.anisotropy.legacy) return qs.anisotropy.texture && Ps.push(qs.anisotropy.texture), Ps
        } else if (qs instanceof sq && qs.specularRoughnessAnisotropy > 0) {
          const ss = function(ss) {
            const Ms = ss.specularRoughnessAnisotropyTexture,
              qs = ss.geometryTangentTexture;
            return `${Ms&&Ms.getInternalTexture()?Ms.getInternalTexture().uniqueId:"NoStrength"}_${qs&&qs.getInternalTexture()?qs.getInternalTexture().uniqueId:"NoTangent"}`
          }(qs);
          if (this._anisoTexturesMap[ss]) Ps.push(this._anisoTexturesMap[ss]);
          else {
            const Ms = await async function(ss) {
              const Ms = ss.kN(),
                qs = ss.specularRoughnessAnisotropyTexture,
                Ps = ss.geometryTangentTexture;
              return qs || Ps ? await vq("AnisotropyTexture", Xq(Ps ? Fq(Ps, 0) : zq(1), Ps ? Fq(Ps, 1) : zq(0), qs ? Fq(qs, 0) : zq(1)), Ms) : null
            }(qs);
            Ms && (Ps.push(Ms), this._anisoTexturesMap[ss] = Ms)
          }
          return Ps
        }
        return []
      }
      postExportMaterialAsync(ss, Ms, qs) {
        return new Promise((ss => {
          var Ps;
          if (qs instanceof WM) {
            if (!qs.anisotropy.isEnabled || qs.anisotropy.legacy) return void ss(Ms);
            this._wasUsed = !0, Ms.extensions = Ms.extensions || {};
            const Ps = this._exporter._materialExporter.getTextureInfo(qs.anisotropy.texture),
              as = {
                anisotropyStrength: qs.anisotropy.intensity,
                anisotropyRotation: qs.anisotropy.angle,
                anisotropyTexture: Ps ?? void 0
              };
            null !== as.anisotropyTexture && this._exporter._materialNeedsUVsSet.add(qs), Ms.extensions[Za] = as
          } else if (qs instanceof sq && qs.specularRoughnessAnisotropy > 0) {
            this._wasUsed = !0, Ms.extensions = Ms.extensions || {};
            let as = qs.specularRoughnessTexture;
            qs._useRoughnessFromMetallicTextureGreen && (as = qs.baseMetalnessTexture);
            const Ys = this._anisoTexturesMap[qs.id];
            if (!as && !Ys) {
              let Ps = qs.specularRoughness,
                as = qs.specularRoughnessAnisotropy;
              if (!qs._useGltfStyleAnisotropy) {
                const ss = function(ss, Ms) {
                  const qs = ss * ss,
                    Ps = qs * Math.sqrt(2 / (1 + (1 - Ms) * (1 - Ms))),
                    as = (1 - Ms) * Ps;
                  return {
                    newBaseRoughness: Math.sqrt(as),
                    newAnisotropyStrength: Math.min(Math.sqrt((Ps - qs) / Math.max(1 - qs, 1e-4)), 1)
                  }
                }(qs.specularRoughness, qs.specularRoughnessAnisotropy);
                Ps = ss.newBaseRoughness, as = ss.newAnisotropyStrength
              }
              Ms.pbrMetallicRoughness && (Ms.pbrMetallicRoughness.roughnessFactor = Ps);
              const Ys = {
                anisotropyStrength: as,
                anisotropyRotation: qs.geometryTangentAngle + .5 * Math.PI,
                anisotropyTexture: void 0
              };
              return Ms.extensions[Za] = Ys, ss(Ms)
            }
            const bs = Ys ? this._exporter._materialExporter.getTextureInfo(Ys) : null,
              gs = {
                anisotropyStrength: qs.specularRoughnessAnisotropy,
                anisotropyRotation: qs.geometryTangentAngle,
                anisotropyTexture: bs || void 0,
                extensions: {}
              };
            qs._useGltfStyleAnisotropy || (Ms.extensions.KHR_materials_openpbr = {}, (Ps = this._exporter._glTF).extensionsUsed || (Ps.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr")), this._exporter._materialNeedsUVsSet.add(qs), Ms.extensions[Za] = gs
          }
          ss(Ms)
        }))
      }
    }
    let Qa = !1;

    function Wa() {
      Qa || (Qa = !0, LP.RegisterExtension(Za, (ss => new Ua(ss))))
    }
    Wa();
    const Ea = "KHR_materials_clearcoat";

    function ca(ss, Ms) {
      const qs = new Ks.e(Ms.name, Ms.kN());
      return qs._texture = ss, qs.coordinatesIndex = Ms.coordinatesIndex, Ms instanceof Ks.e && (qs.uOffset = Ms.uOffset, qs.vOffset = Ms.vOffset, qs.uScale = Ms.uScale, qs.vScale = Ms.vScale, qs.wAng = Ms.wAng), qs.wrapU = Ms.wrapU, qs.wrapV = Ms.wrapV, qs
    }
    class Sa {
      constructor(ss) {
        this.name = Ea, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = ss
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
      async postExportMaterialAdditionalTexturesAsync(ss, Ms, qs) {
        const Ps = [];
        if (qs instanceof WM) {
          if (qs.clearCoat.isEnabled) return qs.clearCoat.texture && Ps.push(qs.clearCoat.texture), !qs.clearCoat.useRoughnessFromMainTexture && qs.clearCoat.textureRoughness && Ps.push(qs.clearCoat.textureRoughness), qs.clearCoat.bumpTexture && Ps.push(qs.clearCoat.bumpTexture), Ps
        } else if (qs instanceof sq && qs.coatWeight > 0) {
          let ss = !1;
          if (qs.coatWeightTexture ? qs.coatRoughnessTexture ? qs._useCoatRoughnessFromGreenChannel && qs.coatWeightTexture.getInternalTexture() === qs.coatRoughnessTexture.getInternalTexture() ? (Ps.push(qs.coatWeightTexture), Ps.push(qs.coatRoughnessTexture)) : ss = !0 : Ps.push(qs.coatWeightTexture) : qs.coatRoughnessTexture && (qs._useCoatRoughnessFromGreenChannel ? Ps.push(qs.coatRoughnessTexture) : ss = !0), ss) {
            const ss = function(ss) {
              const Ms = ss.coatWeightTexture,
                qs = Ms && Ms.getInternalTexture() ? Ms.getInternalTexture().uniqueId : "NoCoat",
                Ps = ss.coatRoughnessTexture;
              return `${qs}_${Ps&&Ps.getInternalTexture()?Ps.getInternalTexture().uniqueId:"NoRoughness"}`
            }(qs);
            if (!this._cachedInternalTexturesMap[ss]) {
              const Ms = await async function(ss) {
                const Ms = ss.kN(),
                  qs = ss.coatWeightTexture,
                  Ps = ss.coatRoughnessTexture;
                return qs || Ps ? (await vq("CoatTexture", Xq(qs ? Fq(qs, 0) : zq(1), Ps ? Fq(Ps, ss._useCoatRoughnessFromGreenChannel ? 1 : 0) : zq(1)), Ms)).getInternalTexture() : null
              }(qs);
              Ms && (this._cachedInternalTexturesMap[ss] = Ms)
            }
            this._cachedInternalTexturesMap[ss] && (qs.coatWeightTexture && (this._mergedTexturesMap[qs.coatWeightTexture.uniqueId] = ca(this._cachedInternalTexturesMap[ss], qs.coatWeightTexture), Ps.push(this._mergedTexturesMap[qs.coatWeightTexture.uniqueId])), qs.coatRoughnessTexture && (this._mergedTexturesMap[qs.coatRoughnessTexture.uniqueId] = ca(this._cachedInternalTexturesMap[ss], qs.coatRoughnessTexture), Ps.push(this._mergedTexturesMap[qs.coatRoughnessTexture.uniqueId])))
          }
          return qs.geometryCoatNormalTexture && Ps.push(qs.geometryCoatNormalTexture), Ps
        }
        return []
      }
      postExportMaterialAsync(ss, Ms, qs) {
        return new Promise((ss => {
          if (qs instanceof WM) {
            if (!qs.clearCoat.isEnabled) return void ss(Ms);
            this._wasUsed = !0, Ms.extensions = Ms.extensions || {};
            const Ps = this._exporter._materialExporter.getTextureInfo(qs.clearCoat.texture);
            let as;
            as = qs.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(qs.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(qs.clearCoat.textureRoughness), qs.clearCoat.isTintEnabled && cM.j.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${qs.name}`), qs.clearCoat.remapF0OnInterfaceChange && cM.j.Warn(`Clear Color F0 remapping is not supported for glTF export. Ignoring for: ${qs.name}`);
            const Ys = this._exporter._materialExporter.getTextureInfo(qs.clearCoat.bumpTexture),
              bs = {
                clearcoatFactor: qs.clearCoat.intensity,
                clearcoatTexture: Ps ?? void 0,
                clearcoatRoughnessFactor: qs.clearCoat.roughness,
                clearcoatRoughnessTexture: as ?? void 0,
                clearcoatNormalTexture: Ys ?? void 0
              };
            null === bs.clearcoatTexture && null === bs.clearcoatRoughnessTexture && null === bs.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(qs), Ms.extensions[Ea] = bs
          } else if (qs instanceof sq) {
            if (0 == qs.coatWeight) return void ss(Ms);
            let Ps, as, Ys, bs;
            this._wasUsed = !0, Ms.extensions = Ms.extensions || {}, qs.coatWeightTexture && (Ps = this._mergedTexturesMap[qs.coatWeightTexture.uniqueId], as = this._exporter._materialExporter.getTextureInfo(Ps)), qs.coatRoughnessTexture && (Ys = this._mergedTexturesMap[qs.coatRoughnessTexture.uniqueId], bs = this._exporter._materialExporter.getTextureInfo(Ys)), qs.coatColorTexture && cM.j.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${qs.name}`);
            const gs = this._exporter._materialExporter.getTextureInfo(qs.geometryCoatNormalTexture),
              vs = {
                clearcoatFactor: qs.coatWeight,
                clearcoatTexture: as ?? void 0,
                clearcoatRoughnessFactor: qs.coatRoughness,
                clearcoatRoughnessTexture: bs ?? void 0,
                clearcoatNormalTexture: gs ?? void 0
              };
            null === vs.clearcoatTexture && null === vs.clearcoatRoughnessTexture && null === vs.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(qs), Ms.extensions[Ea] = vs
          }
          ss(Ms)
        }))
      }
    }
    let pa = !1;

    function Ha() {
      pa || (pa = !0, LP.RegisterExtension(Ea, (ss => new Sa(ss))))
    }
    Ha();
    const Ka = "KHR_materials_coat";

    function na(ss) {
      const Ms = ss.coatRoughnessAnisotropyTexture,
        qs = ss.geometryCoatTangentTexture;
      return `${Ms&&Ms.getInternalTexture()?Ms.getInternalTexture().uniqueId:"NoStrength"}_${qs&&qs.getInternalTexture()?qs.getInternalTexture().uniqueId:"NoTangent"}`
    }

    function Ia(ss, Ms) {
      const qs = new Ks.e(Ms.name, Ms.kN());
      return qs._texture = ss, qs.coordinatesIndex = Ms.coordinatesIndex, Ms instanceof Ks.e && (qs.uOffset = Ms.uOffset, qs.vOffset = Ms.vOffset, qs.uScale = Ms.uScale, qs.vScale = Ms.vScale, qs.wAng = Ms.wAng), qs.wrapU = Ms.wrapU, qs.wrapV = Ms.wrapV, qs
    }
    class ka {
      constructor(ss) {
        this.name = Ka, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = ss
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
      async postExportMaterialAdditionalTexturesAsync(ss, Ms, qs) {
        const Ps = [];
        if (qs instanceof WM) {
          if (qs.clearCoat.isEnabled) return qs.clearCoat.texture && Ps.push(qs.clearCoat.texture), !qs.clearCoat.useRoughnessFromMainTexture && qs.clearCoat.textureRoughness && Ps.push(qs.clearCoat.textureRoughness), qs.clearCoat.bumpTexture && Ps.push(qs.clearCoat.bumpTexture), qs.clearCoat.tintTexture && Ps.push(qs.clearCoat.tintTexture), Ps
        } else if (qs instanceof sq && qs.coatWeight > 0) {
          let ss = !1;
          if (qs.coatWeightTexture ? qs.coatRoughnessTexture ? qs._useCoatRoughnessFromGreenChannel && qs.coatWeightTexture.getInternalTexture() === qs.coatRoughnessTexture.getInternalTexture() ? (Ps.push(qs.coatWeightTexture), Ps.push(qs.coatRoughnessTexture)) : ss = !0 : Ps.push(qs.coatWeightTexture) : qs.coatRoughnessTexture && (qs._useCoatRoughnessFromGreenChannel ? Ps.push(qs.coatRoughnessTexture) : ss = !0), ss) {
            const ss = function(ss) {
              const Ms = ss.coatWeightTexture,
                qs = Ms && Ms.getInternalTexture() ? Ms.getInternalTexture().uniqueId : "NoCoat",
                Ps = ss.coatRoughnessTexture;
              return `${qs}_${Ps&&Ps.getInternalTexture()?Ps.getInternalTexture().uniqueId:"NoRoughness"}`
            }(qs);
            if (!this._cachedInternalTexturesMap[ss]) {
              const Ms = await async function(ss) {
                const Ms = ss.kN(),
                  qs = ss.coatWeightTexture,
                  Ps = ss.coatRoughnessTexture;
                return qs || Ps ? (await vq("CoatTexture", Xq(qs ? Fq(qs, 0) : zq(1), Ps ? Fq(Ps, ss._useCoatRoughnessFromGreenChannel ? 1 : 0) : zq(1)), Ms)).getInternalTexture() : null
              }(qs);
              Ms && (this._cachedInternalTexturesMap[ss] = Ms)
            }
            this._cachedInternalTexturesMap[ss] && (qs.coatWeightTexture && (this._mergedTexturesMap[qs.coatWeightTexture.uniqueId] = Ia(this._cachedInternalTexturesMap[ss], qs.coatWeightTexture), Ps.push(this._mergedTexturesMap[qs.coatWeightTexture.uniqueId])), qs.coatRoughnessTexture && (this._mergedTexturesMap[qs.coatRoughnessTexture.uniqueId] = Ia(this._cachedInternalTexturesMap[ss], qs.coatRoughnessTexture), Ps.push(this._mergedTexturesMap[qs.coatRoughnessTexture.uniqueId])))
          }
          if (qs.geometryCoatNormalTexture && Ps.push(qs.geometryCoatNormalTexture), qs.coatColorTexture && Ps.push(qs.coatColorTexture), qs.coatRoughnessAnisotropy > 0) {
            const ss = na(qs);
            if (this._mergedTexturesMap[ss]) Ps.push(this._mergedTexturesMap[ss]);
            else {
              const Ms = await async function(ss) {
                const Ms = ss.kN(),
                  qs = ss.coatRoughnessAnisotropyTexture,
                  Ps = ss.geometryCoatTangentTexture;
                return qs || Ps ? await vq("AnisotropyTexture", Xq(Ps ? Fq(Ps, 0) : zq(1), Ps ? Fq(Ps, 1) : zq(0), qs ? Fq(qs, 0) : zq(1)), Ms) : null
              }(qs);
              Ms && (Ps.push(Ms), this._mergedTexturesMap[ss] = Ms)
            }
            return Ps
          }
          return Ps
        }
        return []
      }
      postExportMaterialAsync(ss, Ms, qs) {
        return new Promise((ss => {
          var Ps;
          if (qs instanceof WM) {
            if (!qs.clearCoat.isEnabled) return void ss(Ms);
            this._wasUsed = !0, Ms.extensions = Ms.extensions || {};
            const Ps = this._exporter._materialExporter.getTextureInfo(qs.clearCoat.texture);
            let as, Ys;
            as = qs.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(qs.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(qs.clearCoat.textureRoughness), qs.clearCoat.isTintEnabled && (Ys = this._exporter._materialExporter.getTextureInfo(qs.clearCoat.tintTexture));
            const bs = this._exporter._materialExporter.getTextureInfo(qs.clearCoat.bumpTexture),
              gs = qs.clearCoat.indexOfRefraction,
              vs = {
                coatFactor: qs.clearCoat.intensity,
                coatTexture: Ps ?? void 0,
                coatRoughnessFactor: qs.clearCoat.roughness,
                coatRoughnessTexture: as ?? void 0,
                coatNormalTexture: bs ?? void 0,
                coatColorFactor: qs.clearCoat.tintColor.mbs(),
                coatColorTexture: Ys ?? void 0,
                coatIor: 1.5 !== gs ? gs : void 0
              };
            null === vs.coatTexture && null === vs.coatRoughnessTexture && null === vs.coatRoughnessTexture && null === vs.coatColorTexture || this._exporter._materialNeedsUVsSet.add(qs), Ms.extensions[Ka] = vs
          } else if (qs instanceof sq) {
            if (0 == qs.coatWeight) return void ss(Ms);
            let as, Ys, bs, gs;
            this._wasUsed = !0, Ms.extensions = Ms.extensions || {}, qs.coatWeightTexture && (as = this._mergedTexturesMap[qs.coatWeightTexture.uniqueId] ? this._mergedTexturesMap[qs.coatWeightTexture.uniqueId] : qs.coatWeightTexture, Ys = this._exporter._materialExporter.getTextureInfo(as)), qs.coatRoughnessTexture && (bs = this._mergedTexturesMap[qs.coatRoughnessTexture.uniqueId] ? this._mergedTexturesMap[qs.coatRoughnessTexture.uniqueId] : qs.coatRoughnessTexture, gs = this._exporter._materialExporter.getTextureInfo(bs));
            const vs = this._exporter._materialExporter.getTextureInfo(qs.geometryCoatNormalTexture),
              Fs = this._exporter._materialExporter.getTextureInfo(qs.coatColorTexture),
              zs = qs.coatIor,
              Xs = qs.coatDarkening,
              ds = qs.coatRoughnessTexture,
              os = na(qs),
              Bs = this._mergedTexturesMap[os];
            let Os, is = 0,
              Ds = 0;
            if (qs.coatRoughnessAnisotropy > 0) {
              if (ds || Bs) {
                const ss = Bs ? this._exporter._materialExporter.getTextureInfo(Bs) : null;
                is = qs.coatRoughnessAnisotropy, Ds = qs.geometryCoatTangentAngle, Os = ss || void 0
              } else {
                let ss = qs.coatRoughness,
                  Ps = qs.coatRoughnessAnisotropy;
                if (!qs._useGltfStyleAnisotropy) {
                  const Ms = function(ss, Ms) {
                    const qs = ss * ss,
                      Ps = qs * Math.sqrt(2 / (1 + (1 - Ms) * (1 - Ms))),
                      as = (1 - Ms) * Ps;
                    return {
                      newBaseRoughness: Math.sqrt(as),
                      newAnisotropyStrength: Math.min(Math.sqrt((Ps - qs) / Math.max(1 - qs, 1e-4)), 1)
                    }
                  }(qs.coatRoughness, qs.coatRoughnessAnisotropy);
                  ss = Ms.newBaseRoughness, Ps = Ms.newAnisotropyStrength
                }
                Ms.pbrMetallicRoughness && (Ms.pbrMetallicRoughness.roughnessFactor = ss), is = Ps, Ds = qs.geometryCoatTangentAngle + .5 * Math.PI, Os = void 0
              }
              qs._useGltfStyleAnisotropy || (Ms.extensions.KHR_materials_openpbr = {}, (Ps = this._exporter._glTF).extensionsUsed || (Ps.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr"))
            }
            const ts = {
              coatFactor: qs.coatWeight,
              coatTexture: Ys ?? void 0,
              coatRoughnessFactor: qs.coatRoughness,
              coatRoughnessTexture: gs ?? void 0,
              coatNormalTexture: vs ?? void 0,
              coatColorFactor: qs.coatColor.mbs(),
              coatColorTexture: Fs ?? void 0,
              coatIor: 1.5 !== zs ? zs : void 0,
              coatDarkeningFactor: 1 !== Xs ? Xs : void 0,
              coatAnisotropyRotation: Ds,
              coatAnisotropyStrength: is,
              coatAnisotropyTexture: Os
            };
            null === ts.coatTexture && null === ts.coatRoughnessTexture && null === ts.coatRoughnessTexture && null === ts.coatAnisotropyTexture && null === ts.coatColorTexture || this._exporter._materialNeedsUVsSet.add(qs), Ms.extensions[Ka] = ts
          }
          ss(Ms)
        }))
      }
    }
    let xa = !1;

    function La() {
      xa || (xa = !0, LP.RegisterExtension(Ka, (ss => new ka(ss))))
    }
    La();
    let Ta = (() => {
      var ss, Ms, qs, Ps, as, bs, gs, vs, Fs, zs, Xs, ds, os, Bs, Os, is, Ds, ts, Gs, Zs, Us, Qs, Ws, Es, ps, Hs, Ks, ns, Is, ks, Ls, Ts, ls, As, fs, Rs, ys, Cs, es, hs, us, Vs, ws, rs, ms, sM, MM, qM, PM, aM, YM, bM, gM, vM, FM, zM, XM, dM, oM, BM, OM, JM, iM, DM, tM, GM, ZM;
      let UM, QM, cM, SM, pM, HM, KM, nM, IM, kM, xM, LM, TM, lM, AM, fM, RM, yM, CM, eM, hM, NM, uM, VM, wM, rM, jM, mM, sq, Mq, qq, Pq, aq, Yq, bq, gq, vq, Fq, zq, Xq, dq, oq, Bq, Oq, Jq, iq, Dq, tq, Gq, Zq, Uq, Qq, Wq, Eq, cq, Sq, pq, Hq, Kq, nq, Iq, kq, xq, Lq, Tq, lq, Aq, fq, Rq = WM,
        yq = [],
        Cq = [],
        eq = [],
        hq = [],
        Nq = [],
        uq = [],
        Vq = [],
        wq = [],
        rq = [],
        jq = [],
        mq = [],
        sP = [],
        MP = [],
        qP = [],
        PP = [],
        aP = [],
        YP = [],
        bP = [],
        gP = [],
        vP = [],
        FP = [],
        zP = [],
        XP = [],
        dP = [],
        oP = [],
        BP = [],
        OP = [],
        JP = [],
        iP = [],
        DP = [],
        tP = [],
        GP = [],
        ZP = [],
        UP = [],
        QP = [],
        WP = [],
        EP = [],
        cP = [],
        SP = [],
        pP = [],
        HP = [],
        KP = [],
        nP = [],
        IP = [],
        kP = [],
        xP = [],
        LP = [],
        TP = [],
        lP = [],
        AP = [],
        fP = [],
        RP = [],
        yP = [],
        CP = [],
        eP = [],
        hP = [],
        NP = [],
        uP = [],
        VP = [],
        wP = [],
        rP = [],
        jP = [],
        mP = [],
        sa = [],
        Ma = [],
        qa = [],
        Pa = [],
        aa = [],
        Ya = [],
        ba = [],
        ga = [],
        va = [],
        Fa = [],
        za = [],
        Xa = [],
        da = [],
        oa = [],
        Ba = [],
        Oa = [],
        Ja = [],
        ia = [],
        Da = [],
        ta = [],
        Ga = [],
        Za = [],
        Ua = [],
        Qa = [],
        Wa = [],
        Ea = [],
        ca = [],
        Sa = [],
        pa = [],
        Ha = [],
        Ka = [],
        na = [],
        Ia = [],
        ka = [],
        xa = [],
        La = [],
        Ta = [],
        la = [],
        Aa = [],
        fa = [],
        Ra = [],
        ya = [],
        Ca = [],
        ea = [],
        ha = [],
        Na = [],
        ua = [],
        Va = [],
        wa = [],
        ra = [],
        ja = [],
        ma = [],
        sY = [],
        MY = [],
        qY = [],
        PY = [],
        aY = [],
        YY = [],
        bY = [],
        gY = [],
        vY = [],
        FY = [],
        zY = [],
        XY = [],
        dY = [],
        oY = [],
        BY = [],
        OY = [],
        JY = [],
        iY = [];
      return ss = class extends Rq {
        get directIntensity() {
          return (0, cs.d)(this, Ms, "f")
        }
        set directIntensity(ss) {
          (0, cs.f)(this, Ms, ss, "f")
        }
        get emissiveIntensity() {
          return (0, cs.d)(this, qs, "f")
        }
        set emissiveIntensity(ss) {
          (0, cs.f)(this, qs, ss, "f")
        }
        get environmentIntensity() {
          return (0, cs.d)(this, Ps, "f")
        }
        set environmentIntensity(ss) {
          (0, cs.f)(this, Ps, ss, "f")
        }
        get specularIntensity() {
          return (0, cs.d)(this, as, "f")
        }
        set specularIntensity(ss) {
          (0, cs.f)(this, as, ss, "f")
        }
        get disableBumpMap() {
          return (0, cs.d)(this, bs, "f")
        }
        set disableBumpMap(ss) {
          (0, cs.f)(this, bs, ss, "f")
        }
        get albedoTexture() {
          return (0, cs.d)(this, gs, "f")
        }
        set albedoTexture(ss) {
          (0, cs.f)(this, gs, ss, "f")
        }
        get baseWeightTexture() {
          return (0, cs.d)(this, vs, "f")
        }
        set baseWeightTexture(ss) {
          (0, cs.f)(this, vs, ss, "f")
        }
        get baseDiffuseRoughnessTexture() {
          return (0, cs.d)(this, Fs, "f")
        }
        set baseDiffuseRoughnessTexture(ss) {
          (0, cs.f)(this, Fs, ss, "f")
        }
        get ambientTexture() {
          return (0, cs.d)(this, zs, "f")
        }
        set ambientTexture(ss) {
          (0, cs.f)(this, zs, ss, "f")
        }
        get ambientTextureStrength() {
          return (0, cs.d)(this, Xs, "f")
        }
        set ambientTextureStrength(ss) {
          (0, cs.f)(this, Xs, ss, "f")
        }
        get ambientTextureImpactOnAnalyticalLights() {
          return (0, cs.d)(this, ds, "f")
        }
        set ambientTextureImpactOnAnalyticalLights(ss) {
          (0, cs.f)(this, ds, ss, "f")
        }
        get opacityTexture() {
          return (0, cs.d)(this, os, "f")
        }
        set opacityTexture(ss) {
          (0, cs.f)(this, os, ss, "f")
        }
        get reflectionTexture() {
          return (0, cs.d)(this, Bs, "f")
        }
        set reflectionTexture(ss) {
          (0, cs.f)(this, Bs, ss, "f")
        }
        get emissiveTexture() {
          return (0, cs.d)(this, Os, "f")
        }
        set emissiveTexture(ss) {
          (0, cs.f)(this, Os, ss, "f")
        }
        get reflectivityTexture() {
          return (0, cs.d)(this, is, "f")
        }
        set reflectivityTexture(ss) {
          (0, cs.f)(this, is, ss, "f")
        }
        get metallicTexture() {
          return (0, cs.d)(this, Ds, "f")
        }
        set metallicTexture(ss) {
          (0, cs.f)(this, Ds, ss, "f")
        }
        get metallic() {
          return (0, cs.d)(this, ts, "f")
        }
        set metallic(ss) {
          (0, cs.f)(this, ts, ss, "f")
        }
        get roughness() {
          return (0, cs.d)(this, Gs, "f")
        }
        set roughness(ss) {
          (0, cs.f)(this, Gs, ss, "f")
        }
        get metallicF0Factor() {
          return (0, cs.d)(this, Zs, "f")
        }
        set metallicF0Factor(ss) {
          (0, cs.f)(this, Zs, ss, "f")
        }
        get metallicReflectanceColor() {
          return (0, cs.d)(this, Us, "f")
        }
        set metallicReflectanceColor(ss) {
          (0, cs.f)(this, Us, ss, "f")
        }
        get useOnlyMetallicFromMetallicReflectanceTexture() {
          return (0, cs.d)(this, Qs, "f")
        }
        set useOnlyMetallicFromMetallicReflectanceTexture(ss) {
          (0, cs.f)(this, Qs, ss, "f")
        }
        get metallicReflectanceTexture() {
          return (0, cs.d)(this, Ws, "f")
        }
        set metallicReflectanceTexture(ss) {
          (0, cs.f)(this, Ws, ss, "f")
        }
        get reflectanceTexture() {
          return (0, cs.d)(this, Es, "f")
        }
        set reflectanceTexture(ss) {
          (0, cs.f)(this, Es, ss, "f")
        }
        get microSurfaceTexture() {
          return (0, cs.d)(this, ps, "f")
        }
        set microSurfaceTexture(ss) {
          (0, cs.f)(this, ps, ss, "f")
        }
        get bumpTexture() {
          return (0, cs.d)(this, Hs, "f")
        }
        set bumpTexture(ss) {
          (0, cs.f)(this, Hs, ss, "f")
        }
        get lightmapTexture() {
          return (0, cs.d)(this, Ks, "f")
        }
        set lightmapTexture(ss) {
          (0, cs.f)(this, Ks, ss, "f")
        }
        get refractionTexture() {
          return this.subSurface.refractionTexture
        }
        set refractionTexture(ss) {
          this.subSurface.refractionTexture = ss, ss ? this.subSurface.isRefractionEnabled = !0 : this.subSurface.linkRefractionWithTransparency || (this.subSurface.isRefractionEnabled = !1)
        }
        get ambientColor() {
          return (0, cs.d)(this, ns, "f")
        }
        set ambientColor(ss) {
          (0, cs.f)(this, ns, ss, "f")
        }
        get albedoColor() {
          return (0, cs.d)(this, Is, "f")
        }
        set albedoColor(ss) {
          (0, cs.f)(this, Is, ss, "f")
        }
        get baseWeight() {
          return (0, cs.d)(this, ks, "f")
        }
        set baseWeight(ss) {
          (0, cs.f)(this, ks, ss, "f")
        }
        get baseDiffuseRoughness() {
          return (0, cs.d)(this, Ls, "f")
        }
        set baseDiffuseRoughness(ss) {
          (0, cs.f)(this, Ls, ss, "f")
        }
        get reflectivityColor() {
          return (0, cs.d)(this, Ts, "f")
        }
        set reflectivityColor(ss) {
          (0, cs.f)(this, Ts, ss, "f")
        }
        get reflectionColor() {
          return (0, cs.d)(this, ls, "f")
        }
        set reflectionColor(ss) {
          (0, cs.f)(this, ls, ss, "f")
        }
        get emissiveColor() {
          return (0, cs.d)(this, As, "f")
        }
        set emissiveColor(ss) {
          (0, cs.f)(this, As, ss, "f")
        }
        get microSurface() {
          return (0, cs.d)(this, fs, "f")
        }
        set microSurface(ss) {
          (0, cs.f)(this, fs, ss, "f")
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
          return (0, cs.d)(this, Rs, "f")
        }
        set useLightmapAsShadowmap(ss) {
          (0, cs.f)(this, Rs, ss, "f")
        }
        get useAlphaFromAlbedoTexture() {
          return (0, cs.d)(this, ys, "f")
        }
        set useAlphaFromAlbedoTexture(ss) {
          (0, cs.f)(this, ys, ss, "f")
        }
        get forceAlphaTest() {
          return (0, cs.d)(this, Cs, "f")
        }
        set forceAlphaTest(ss) {
          (0, cs.f)(this, Cs, ss, "f")
        }
        get alphaCutOff() {
          return (0, cs.d)(this, es, "f")
        }
        set alphaCutOff(ss) {
          (0, cs.f)(this, es, ss, "f")
        }
        get useSpecularOverAlpha() {
          return (0, cs.d)(this, hs, "f")
        }
        set useSpecularOverAlpha(ss) {
          (0, cs.f)(this, hs, ss, "f")
        }
        get useMicroSurfaceFromReflectivityMapAlpha() {
          return (0, cs.d)(this, us, "f")
        }
        set useMicroSurfaceFromReflectivityMapAlpha(ss) {
          (0, cs.f)(this, us, ss, "f")
        }
        get useRoughnessFromMetallicTextureAlpha() {
          return (0, cs.d)(this, Vs, "f")
        }
        set useRoughnessFromMetallicTextureAlpha(ss) {
          (0, cs.f)(this, Vs, ss, "f")
        }
        get useRoughnessFromMetallicTextureGreen() {
          return (0, cs.d)(this, ws, "f")
        }
        set useRoughnessFromMetallicTextureGreen(ss) {
          (0, cs.f)(this, ws, ss, "f")
        }
        get useMetallnessFromMetallicTextureBlue() {
          return (0, cs.d)(this, rs, "f")
        }
        set useMetallnessFromMetallicTextureBlue(ss) {
          (0, cs.f)(this, rs, ss, "f")
        }
        get useAmbientOcclusionFromMetallicTextureRed() {
          return (0, cs.d)(this, ms, "f")
        }
        set useAmbientOcclusionFromMetallicTextureRed(ss) {
          (0, cs.f)(this, ms, ss, "f")
        }
        get useAmbientInGrayScale() {
          return (0, cs.d)(this, sM, "f")
        }
        set useAmbientInGrayScale(ss) {
          (0, cs.f)(this, sM, ss, "f")
        }
        get useAutoMicroSurfaceFromReflectivityMap() {
          return (0, cs.d)(this, MM, "f")
        }
        set useAutoMicroSurfaceFromReflectivityMap(ss) {
          (0, cs.f)(this, MM, ss, "f")
        }
        get usePhysicalLightFalloff() {
          return this._lightFalloff === WM.LIGHTFALLOFF_PHYSICAL
        }
        set usePhysicalLightFalloff(ss) {
          ss !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = ss ? WM.LIGHTFALLOFF_PHYSICAL : WM.LIGHTFALLOFF_STANDARD)
        }
        get useGLTFLightFalloff() {
          return this._lightFalloff === WM.LIGHTFALLOFF_GLTF
        }
        set useGLTFLightFalloff(ss) {
          ss !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = ss ? WM.LIGHTFALLOFF_GLTF : WM.LIGHTFALLOFF_STANDARD)
        }
        get useRadianceOverAlpha() {
          return (0, cs.d)(this, qM, "f")
        }
        set useRadianceOverAlpha(ss) {
          (0, cs.f)(this, qM, ss, "f")
        }
        get useObjectSpaceNormalMap() {
          return (0, cs.d)(this, PM, "f")
        }
        set useObjectSpaceNormalMap(ss) {
          (0, cs.f)(this, PM, ss, "f")
        }
        get useParallax() {
          return (0, cs.d)(this, aM, "f")
        }
        set useParallax(ss) {
          (0, cs.f)(this, aM, ss, "f")
        }
        get useParallaxOcclusion() {
          return (0, cs.d)(this, YM, "f")
        }
        set useParallaxOcclusion(ss) {
          (0, cs.f)(this, YM, ss, "f")
        }
        get parallaxScaleBias() {
          return (0, cs.d)(this, bM, "f")
        }
        set parallaxScaleBias(ss) {
          (0, cs.f)(this, bM, ss, "f")
        }
        get disableLighting() {
          return (0, cs.d)(this, gM, "f")
        }
        set disableLighting(ss) {
          (0, cs.f)(this, gM, ss, "f")
        }
        get forceIrradianceInFragment() {
          return (0, cs.d)(this, vM, "f")
        }
        set forceIrradianceInFragment(ss) {
          (0, cs.f)(this, vM, ss, "f")
        }
        get maxSimultaneousLights() {
          return (0, cs.d)(this, FM, "f")
        }
        set maxSimultaneousLights(ss) {
          (0, cs.f)(this, FM, ss, "f")
        }
        get invertNormalMapX() {
          return (0, cs.d)(this, zM, "f")
        }
        set invertNormalMapX(ss) {
          (0, cs.f)(this, zM, ss, "f")
        }
        get invertNormalMapY() {
          return (0, cs.d)(this, XM, "f")
        }
        set invertNormalMapY(ss) {
          (0, cs.f)(this, XM, ss, "f")
        }
        get twoSidedLighting() {
          return (0, cs.d)(this, dM, "f")
        }
        set twoSidedLighting(ss) {
          (0, cs.f)(this, dM, ss, "f")
        }
        get useAlphaFresnel() {
          return (0, cs.d)(this, oM, "f")
        }
        set useAlphaFresnel(ss) {
          (0, cs.f)(this, oM, ss, "f")
        }
        get useLinearAlphaFresnel() {
          return (0, cs.d)(this, BM, "f")
        }
        set useLinearAlphaFresnel(ss) {
          (0, cs.f)(this, BM, ss, "f")
        }
        get environmentBRDFTexture() {
          return (0, cs.d)(this, OM, "f")
        }
        set environmentBRDFTexture(ss) {
          (0, cs.f)(this, OM, ss, "f")
        }
        get forceNormalForward() {
          return (0, cs.d)(this, JM, "f")
        }
        set forceNormalForward(ss) {
          (0, cs.f)(this, JM, ss, "f")
        }
        get enableSpecularAntiAliasing() {
          return (0, cs.d)(this, iM, "f")
        }
        set enableSpecularAntiAliasing(ss) {
          (0, cs.f)(this, iM, ss, "f")
        }
        get useHorizonOcclusion() {
          return (0, cs.d)(this, DM, "f")
        }
        set useHorizonOcclusion(ss) {
          (0, cs.f)(this, DM, ss, "f")
        }
        get useRadianceOcclusion() {
          return (0, cs.d)(this, tM, "f")
        }
        set useRadianceOcclusion(ss) {
          (0, cs.f)(this, tM, ss, "f")
        }
        get unlit() {
          return (0, cs.d)(this, GM, "f")
        }
        set unlit(ss) {
          (0, cs.f)(this, GM, ss, "f")
        }
        get applyDecalMapAfterDetailMap() {
          return (0, cs.d)(this, ZM, "f")
        }
        set applyDecalMapAfterDetailMap(ss) {
          (0, cs.f)(this, ZM, ss, "f")
        }
        constructor(Ys, Ss) {
          super(Ys, Ss, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), Ms.set(this, ((0, cs.m)(this, yq), (0, cs.m)(this, Cq, 1))), qs.set(this, ((0, cs.m)(this, eq), (0, cs.m)(this, hq, 1))), Ps.set(this, ((0, cs.m)(this, Nq), (0, cs.m)(this, uq, 1))), as.set(this, ((0, cs.m)(this, Vq), (0, cs.m)(this, wq, 1))), bs.set(this, ((0, cs.m)(this, rq), (0, cs.m)(this, jq, !1))), gs.set(this, ((0, cs.m)(this, mq), (0, cs.m)(this, sP, void 0))), vs.set(this, ((0, cs.m)(this, MP), (0, cs.m)(this, qP, void 0))), Fs.set(this, ((0, cs.m)(this, PP), (0, cs.m)(this, aP, void 0))), zs.set(this, ((0, cs.m)(this, YP), (0, cs.m)(this, bP, void 0))), Xs.set(this, ((0, cs.m)(this, gP), (0, cs.m)(this, vP, 1))), ds.set(this, ((0, cs.m)(this, FP), (0, cs.m)(this, zP, ss.DEFAULT_AO_ON_ANALYTICAL_LIGHTS))), os.set(this, ((0, cs.m)(this, XP), (0, cs.m)(this, dP, void 0))), Bs.set(this, ((0, cs.m)(this, oP), (0, cs.m)(this, BP, void 0))), Os.set(this, ((0, cs.m)(this, OP), (0, cs.m)(this, JP, void 0))), is.set(this, ((0, cs.m)(this, iP), (0, cs.m)(this, DP, void 0))), Ds.set(this, ((0, cs.m)(this, tP), (0, cs.m)(this, GP, void 0))), ts.set(this, ((0, cs.m)(this, ZP), (0, cs.m)(this, UP, void 0))), Gs.set(this, ((0, cs.m)(this, QP), (0, cs.m)(this, WP, void 0))), Zs.set(this, ((0, cs.m)(this, EP), (0, cs.m)(this, cP, 1))), Us.set(this, ((0, cs.m)(this, SP), (0, cs.m)(this, pP, Ns.c.White()))), Qs.set(this, ((0, cs.m)(this, HP), (0, cs.m)(this, KP, !1))), Ws.set(this, ((0, cs.m)(this, nP), (0, cs.m)(this, IP, void 0))), Es.set(this, ((0, cs.m)(this, kP), (0, cs.m)(this, xP, void 0))), ps.set(this, ((0, cs.m)(this, LP), (0, cs.m)(this, TP, void 0))), Hs.set(this, ((0, cs.m)(this, lP), (0, cs.m)(this, AP, void 0))), Ks.set(this, ((0, cs.m)(this, fP), (0, cs.m)(this, RP, void 0))), ns.set(this, ((0, cs.m)(this, yP), (0, cs.m)(this, CP, new Ns.c(0, 0, 0)))), Is.set(this, ((0, cs.m)(this, eP), (0, cs.m)(this, hP, new Ns.c(1, 1, 1)))), ks.set(this, ((0, cs.m)(this, NP), (0, cs.m)(this, uP, 1))), Ls.set(this, ((0, cs.m)(this, VP), (0, cs.m)(this, wP, void 0))), Ts.set(this, ((0, cs.m)(this, rP), (0, cs.m)(this, jP, new Ns.c(1, 1, 1)))), ls.set(this, ((0, cs.m)(this, mP), (0, cs.m)(this, sa, new Ns.c(1, 1, 1)))), As.set(this, ((0, cs.m)(this, Ma), (0, cs.m)(this, qa, new Ns.c(0, 0, 0)))), fs.set(this, ((0, cs.m)(this, Pa), (0, cs.m)(this, aa, 1))), Rs.set(this, ((0, cs.m)(this, Ya), (0, cs.m)(this, ba, !1))), ys.set(this, ((0, cs.m)(this, ga), (0, cs.m)(this, va, !1))), Cs.set(this, ((0, cs.m)(this, Fa), (0, cs.m)(this, za, !1))), es.set(this, ((0, cs.m)(this, Xa), (0, cs.m)(this, da, .4))), hs.set(this, ((0, cs.m)(this, oa), (0, cs.m)(this, Ba, !0))), us.set(this, ((0, cs.m)(this, Oa), (0, cs.m)(this, Ja, !1))), Vs.set(this, ((0, cs.m)(this, ia), (0, cs.m)(this, Da, !0))), ws.set(this, ((0, cs.m)(this, ta), (0, cs.m)(this, Ga, !1))), rs.set(this, ((0, cs.m)(this, Za), (0, cs.m)(this, Ua, !1))), ms.set(this, ((0, cs.m)(this, Qa), (0, cs.m)(this, Wa, !1))), sM.set(this, ((0, cs.m)(this, Ea), (0, cs.m)(this, ca, !1))), MM.set(this, ((0, cs.m)(this, Sa), (0, cs.m)(this, pa, !1))), qM.set(this, ((0, cs.m)(this, Ha), (0, cs.m)(this, Ka, !0))), PM.set(this, ((0, cs.m)(this, na), (0, cs.m)(this, Ia, !1))), aM.set(this, ((0, cs.m)(this, ka), (0, cs.m)(this, xa, !1))), YM.set(this, ((0, cs.m)(this, La), (0, cs.m)(this, Ta, !1))), bM.set(this, ((0, cs.m)(this, la), (0, cs.m)(this, Aa, .05))), gM.set(this, ((0, cs.m)(this, fa), (0, cs.m)(this, Ra, !1))), vM.set(this, ((0, cs.m)(this, ya), (0, cs.m)(this, Ca, !1))), FM.set(this, ((0, cs.m)(this, ea), (0, cs.m)(this, ha, 4))), zM.set(this, ((0, cs.m)(this, Na), (0, cs.m)(this, ua, !1))), XM.set(this, ((0, cs.m)(this, Va), (0, cs.m)(this, wa, !1))), dM.set(this, ((0, cs.m)(this, ra), (0, cs.m)(this, ja, !1))), oM.set(this, ((0, cs.m)(this, ma), (0, cs.m)(this, sY, !1))), BM.set(this, ((0, cs.m)(this, MY), (0, cs.m)(this, qY, !1))), OM.set(this, ((0, cs.m)(this, PY), (0, cs.m)(this, aY, null))), JM.set(this, ((0, cs.m)(this, YY), (0, cs.m)(this, bY, !1))), iM.set(this, ((0, cs.m)(this, gY), (0, cs.m)(this, vY, !1))), DM.set(this, ((0, cs.m)(this, FY), (0, cs.m)(this, zY, !0))), tM.set(this, ((0, cs.m)(this, XY), (0, cs.m)(this, dY, !0))), GM.set(this, ((0, cs.m)(this, oY), (0, cs.m)(this, BY, !1))), ZM.set(this, ((0, cs.m)(this, OY), (0, cs.m)(this, JY, !1))), (0, cs.m)(this, iY), this._environmentBRDFTexture = xs(this.kN())
        }
        getClassName() {
          return "PBRMaterial"
        }
        clone(Ms) {
          let qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const as = EM.e.Clone((() => new ss(Ms, this.kN())), this, {
            cloneTexturesOnlyOnce: qs
          });
          return as.id = Ms, as.name = Ms, this.stencil.copyTo(as.stencil), this._clonePlugins(as, Ps), as
        }
        serialize() {
          const ss = super.serialize();
          return ss.customType = "BABYLON.PBRMaterial", ss
        }
        static Parse(Ms, qs, Ps) {
          const as = EM.e.Parse((() => new ss(Ms.name, qs)), Ms, qs, Ps);
          return Ms.stencil && as.stencil.parse(Ms.stencil, qs, Ps), Ys.b._ParsePlugins(Ms, as, qs, Ps), Ms.clearCoat && as.clearCoat.parse(Ms.clearCoat, qs, Ps), Ms.anisotropy && as.anisotropy.parse(Ms.anisotropy, qs, Ps), Ms.brdf && as.brdf.parse(Ms.brdf, qs, Ps), Ms.sheen && as.sheen.parse(Ms.sheen, qs, Ps), Ms.subSurface && as.subSurface.parse(Ms.subSurface, qs, Ps), Ms.iridescence && as.iridescence.parse(Ms.iridescence, qs, Ps), as
        }
      }, Ms = new WeakMap, qs = new WeakMap, Ps = new WeakMap, as = new WeakMap, bs = new WeakMap, gs = new WeakMap, vs = new WeakMap, Fs = new WeakMap, zs = new WeakMap, Xs = new WeakMap, ds = new WeakMap, os = new WeakMap, Bs = new WeakMap, Os = new WeakMap, is = new WeakMap, Ds = new WeakMap, ts = new WeakMap, Gs = new WeakMap, Zs = new WeakMap, Us = new WeakMap, Qs = new WeakMap, Ws = new WeakMap, Es = new WeakMap, ps = new WeakMap, Hs = new WeakMap, Ks = new WeakMap, ns = new WeakMap, Is = new WeakMap, ks = new WeakMap, Ls = new WeakMap, Ts = new WeakMap, ls = new WeakMap, As = new WeakMap, fs = new WeakMap, Rs = new WeakMap, ys = new WeakMap, Cs = new WeakMap, es = new WeakMap, hs = new WeakMap, us = new WeakMap, Vs = new WeakMap, ws = new WeakMap, rs = new WeakMap, ms = new WeakMap, sM = new WeakMap, MM = new WeakMap, qM = new WeakMap, PM = new WeakMap, aM = new WeakMap, YM = new WeakMap, bM = new WeakMap, gM = new WeakMap, vM = new WeakMap, FM = new WeakMap, zM = new WeakMap, XM = new WeakMap, dM = new WeakMap, oM = new WeakMap, BM = new WeakMap, OM = new WeakMap, JM = new WeakMap, iM = new WeakMap, DM = new WeakMap, tM = new WeakMap, GM = new WeakMap, ZM = new WeakMap, (() => {
        const Ms = "function" === typeof Symbol && Symbol.metadata ? Object.create(Rq[Symbol.metadata] ?? null) : void 0;
        UM = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], QM = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], cM = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], SM = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], pM = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], HM = [(0, Ss.G)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], KM = [(0, Ss.G)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], nM = [(0, Ss.G)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], IM = [(0, Ss.G)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], kM = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], xM = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], LM = [(0, Ss.G)(), (0, Ss.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], TM = [(0, Ss.G)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], lM = [(0, Ss.G)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], AM = [(0, Ss.G)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], fM = [(0, Ss.G)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], RM = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], yM = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], CM = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], eM = [(0, Ss.o)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], hM = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], NM = [(0, Ss.G)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], uM = [(0, Ss.G)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], VM = [(0, Ss.G)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], wM = [(0, Ss.G)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], rM = [(0, Ss.G)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty", null)], jM = [(0, Ss.o)("ambient"), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], mM = [(0, Ss.o)("albedo"), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], sq = [(0, Ss.M)("baseWeight"), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Mq = [(0, Ss.M)("baseDiffuseRoughness"), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], qq = [(0, Ss.o)("reflectivity"), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Pq = [(0, Ss.o)("reflection"), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], aq = [(0, Ss.o)("emissive"), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Yq = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], bq = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], gq = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], vq = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], Fq = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], zq = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Xq = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], dq = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], oq = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Bq = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Oq = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Jq = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], iq = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Dq = [(0, Ss.M)()], tq = [(0, Ss.M)()], Gq = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Zq = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Uq = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Qq = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Wq = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Eq = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsLightsDirty")], cq = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Sq = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsLightsDirty")], pq = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Hq = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Kq = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], nq = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Iq = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], kq = [(0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], xq = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Lq = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Tq = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], lq = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsTexturesDirty")], Aq = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsMiscDirty")], fq = [(0, Ss.M)(), (0, Ss.g)("_markAllSubMeshesAsMiscDirty")], (0, cs.i)(ss, null, UM, {
          kind: "accessor",
          name: "directIntensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "directIntensity" in ss,
            get: ss => ss.directIntensity,
            set: (ss, Ms) => {
              ss.directIntensity = Ms
            }
          },
          metadata: Ms
        }, Cq, eq), (0, cs.i)(ss, null, QM, {
          kind: "accessor",
          name: "emissiveIntensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "emissiveIntensity" in ss,
            get: ss => ss.emissiveIntensity,
            set: (ss, Ms) => {
              ss.emissiveIntensity = Ms
            }
          },
          metadata: Ms
        }, hq, Nq), (0, cs.i)(ss, null, cM, {
          kind: "accessor",
          name: "environmentIntensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "environmentIntensity" in ss,
            get: ss => ss.environmentIntensity,
            set: (ss, Ms) => {
              ss.environmentIntensity = Ms
            }
          },
          metadata: Ms
        }, uq, Vq), (0, cs.i)(ss, null, SM, {
          kind: "accessor",
          name: "specularIntensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "specularIntensity" in ss,
            get: ss => ss.specularIntensity,
            set: (ss, Ms) => {
              ss.specularIntensity = Ms
            }
          },
          metadata: Ms
        }, wq, rq), (0, cs.i)(ss, null, pM, {
          kind: "accessor",
          name: "disableBumpMap",
          static: !1,
          private: !1,
          access: {
            has: ss => "disableBumpMap" in ss,
            get: ss => ss.disableBumpMap,
            set: (ss, Ms) => {
              ss.disableBumpMap = Ms
            }
          },
          metadata: Ms
        }, jq, mq), (0, cs.i)(ss, null, HM, {
          kind: "accessor",
          name: "albedoTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "albedoTexture" in ss,
            get: ss => ss.albedoTexture,
            set: (ss, Ms) => {
              ss.albedoTexture = Ms
            }
          },
          metadata: Ms
        }, sP, MP), (0, cs.i)(ss, null, KM, {
          kind: "accessor",
          name: "baseWeightTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "baseWeightTexture" in ss,
            get: ss => ss.baseWeightTexture,
            set: (ss, Ms) => {
              ss.baseWeightTexture = Ms
            }
          },
          metadata: Ms
        }, qP, PP), (0, cs.i)(ss, null, nM, {
          kind: "accessor",
          name: "baseDiffuseRoughnessTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "baseDiffuseRoughnessTexture" in ss,
            get: ss => ss.baseDiffuseRoughnessTexture,
            set: (ss, Ms) => {
              ss.baseDiffuseRoughnessTexture = Ms
            }
          },
          metadata: Ms
        }, aP, YP), (0, cs.i)(ss, null, IM, {
          kind: "accessor",
          name: "ambientTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "ambientTexture" in ss,
            get: ss => ss.ambientTexture,
            set: (ss, Ms) => {
              ss.ambientTexture = Ms
            }
          },
          metadata: Ms
        }, bP, gP), (0, cs.i)(ss, null, kM, {
          kind: "accessor",
          name: "ambientTextureStrength",
          static: !1,
          private: !1,
          access: {
            has: ss => "ambientTextureStrength" in ss,
            get: ss => ss.ambientTextureStrength,
            set: (ss, Ms) => {
              ss.ambientTextureStrength = Ms
            }
          },
          metadata: Ms
        }, vP, FP), (0, cs.i)(ss, null, xM, {
          kind: "accessor",
          name: "ambientTextureImpactOnAnalyticalLights",
          static: !1,
          private: !1,
          access: {
            has: ss => "ambientTextureImpactOnAnalyticalLights" in ss,
            get: ss => ss.ambientTextureImpactOnAnalyticalLights,
            set: (ss, Ms) => {
              ss.ambientTextureImpactOnAnalyticalLights = Ms
            }
          },
          metadata: Ms
        }, zP, XP), (0, cs.i)(ss, null, LM, {
          kind: "accessor",
          name: "opacityTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "opacityTexture" in ss,
            get: ss => ss.opacityTexture,
            set: (ss, Ms) => {
              ss.opacityTexture = Ms
            }
          },
          metadata: Ms
        }, dP, oP), (0, cs.i)(ss, null, TM, {
          kind: "accessor",
          name: "reflectionTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "reflectionTexture" in ss,
            get: ss => ss.reflectionTexture,
            set: (ss, Ms) => {
              ss.reflectionTexture = Ms
            }
          },
          metadata: Ms
        }, BP, OP), (0, cs.i)(ss, null, lM, {
          kind: "accessor",
          name: "emissiveTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "emissiveTexture" in ss,
            get: ss => ss.emissiveTexture,
            set: (ss, Ms) => {
              ss.emissiveTexture = Ms
            }
          },
          metadata: Ms
        }, JP, iP), (0, cs.i)(ss, null, AM, {
          kind: "accessor",
          name: "reflectivityTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "reflectivityTexture" in ss,
            get: ss => ss.reflectivityTexture,
            set: (ss, Ms) => {
              ss.reflectivityTexture = Ms
            }
          },
          metadata: Ms
        }, DP, tP), (0, cs.i)(ss, null, fM, {
          kind: "accessor",
          name: "metallicTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "metallicTexture" in ss,
            get: ss => ss.metallicTexture,
            set: (ss, Ms) => {
              ss.metallicTexture = Ms
            }
          },
          metadata: Ms
        }, GP, ZP), (0, cs.i)(ss, null, RM, {
          kind: "accessor",
          name: "metallic",
          static: !1,
          private: !1,
          access: {
            has: ss => "metallic" in ss,
            get: ss => ss.metallic,
            set: (ss, Ms) => {
              ss.metallic = Ms
            }
          },
          metadata: Ms
        }, UP, QP), (0, cs.i)(ss, null, yM, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: ss => "roughness" in ss,
            get: ss => ss.roughness,
            set: (ss, Ms) => {
              ss.roughness = Ms
            }
          },
          metadata: Ms
        }, WP, EP), (0, cs.i)(ss, null, CM, {
          kind: "accessor",
          name: "metallicF0Factor",
          static: !1,
          private: !1,
          access: {
            has: ss => "metallicF0Factor" in ss,
            get: ss => ss.metallicF0Factor,
            set: (ss, Ms) => {
              ss.metallicF0Factor = Ms
            }
          },
          metadata: Ms
        }, cP, SP), (0, cs.i)(ss, null, eM, {
          kind: "accessor",
          name: "metallicReflectanceColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "metallicReflectanceColor" in ss,
            get: ss => ss.metallicReflectanceColor,
            set: (ss, Ms) => {
              ss.metallicReflectanceColor = Ms
            }
          },
          metadata: Ms
        }, pP, HP), (0, cs.i)(ss, null, hM, {
          kind: "accessor",
          name: "useOnlyMetallicFromMetallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "useOnlyMetallicFromMetallicReflectanceTexture" in ss,
            get: ss => ss.useOnlyMetallicFromMetallicReflectanceTexture,
            set: (ss, Ms) => {
              ss.useOnlyMetallicFromMetallicReflectanceTexture = Ms
            }
          },
          metadata: Ms
        }, KP, nP), (0, cs.i)(ss, null, NM, {
          kind: "accessor",
          name: "metallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "metallicReflectanceTexture" in ss,
            get: ss => ss.metallicReflectanceTexture,
            set: (ss, Ms) => {
              ss.metallicReflectanceTexture = Ms
            }
          },
          metadata: Ms
        }, IP, kP), (0, cs.i)(ss, null, uM, {
          kind: "accessor",
          name: "reflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "reflectanceTexture" in ss,
            get: ss => ss.reflectanceTexture,
            set: (ss, Ms) => {
              ss.reflectanceTexture = Ms
            }
          },
          metadata: Ms
        }, xP, LP), (0, cs.i)(ss, null, VM, {
          kind: "accessor",
          name: "microSurfaceTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "microSurfaceTexture" in ss,
            get: ss => ss.microSurfaceTexture,
            set: (ss, Ms) => {
              ss.microSurfaceTexture = Ms
            }
          },
          metadata: Ms
        }, TP, lP), (0, cs.i)(ss, null, wM, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "bumpTexture" in ss,
            get: ss => ss.bumpTexture,
            set: (ss, Ms) => {
              ss.bumpTexture = Ms
            }
          },
          metadata: Ms
        }, AP, fP), (0, cs.i)(ss, null, rM, {
          kind: "accessor",
          name: "lightmapTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "lightmapTexture" in ss,
            get: ss => ss.lightmapTexture,
            set: (ss, Ms) => {
              ss.lightmapTexture = Ms
            }
          },
          metadata: Ms
        }, RP, yP), (0, cs.i)(ss, null, jM, {
          kind: "accessor",
          name: "ambientColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "ambientColor" in ss,
            get: ss => ss.ambientColor,
            set: (ss, Ms) => {
              ss.ambientColor = Ms
            }
          },
          metadata: Ms
        }, CP, eP), (0, cs.i)(ss, null, mM, {
          kind: "accessor",
          name: "albedoColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "albedoColor" in ss,
            get: ss => ss.albedoColor,
            set: (ss, Ms) => {
              ss.albedoColor = Ms
            }
          },
          metadata: Ms
        }, hP, NP), (0, cs.i)(ss, null, sq, {
          kind: "accessor",
          name: "baseWeight",
          static: !1,
          private: !1,
          access: {
            has: ss => "baseWeight" in ss,
            get: ss => ss.baseWeight,
            set: (ss, Ms) => {
              ss.baseWeight = Ms
            }
          },
          metadata: Ms
        }, uP, VP), (0, cs.i)(ss, null, Mq, {
          kind: "accessor",
          name: "baseDiffuseRoughness",
          static: !1,
          private: !1,
          access: {
            has: ss => "baseDiffuseRoughness" in ss,
            get: ss => ss.baseDiffuseRoughness,
            set: (ss, Ms) => {
              ss.baseDiffuseRoughness = Ms
            }
          },
          metadata: Ms
        }, wP, rP), (0, cs.i)(ss, null, qq, {
          kind: "accessor",
          name: "reflectivityColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "reflectivityColor" in ss,
            get: ss => ss.reflectivityColor,
            set: (ss, Ms) => {
              ss.reflectivityColor = Ms
            }
          },
          metadata: Ms
        }, jP, mP), (0, cs.i)(ss, null, Pq, {
          kind: "accessor",
          name: "reflectionColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "reflectionColor" in ss,
            get: ss => ss.reflectionColor,
            set: (ss, Ms) => {
              ss.reflectionColor = Ms
            }
          },
          metadata: Ms
        }, sa, Ma), (0, cs.i)(ss, null, aq, {
          kind: "accessor",
          name: "emissiveColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "emissiveColor" in ss,
            get: ss => ss.emissiveColor,
            set: (ss, Ms) => {
              ss.emissiveColor = Ms
            }
          },
          metadata: Ms
        }, qa, Pa), (0, cs.i)(ss, null, Yq, {
          kind: "accessor",
          name: "microSurface",
          static: !1,
          private: !1,
          access: {
            has: ss => "microSurface" in ss,
            get: ss => ss.microSurface,
            set: (ss, Ms) => {
              ss.microSurface = Ms
            }
          },
          metadata: Ms
        }, aa, Ya), (0, cs.i)(ss, null, bq, {
          kind: "accessor",
          name: "useLightmapAsShadowmap",
          static: !1,
          private: !1,
          access: {
            has: ss => "useLightmapAsShadowmap" in ss,
            get: ss => ss.useLightmapAsShadowmap,
            set: (ss, Ms) => {
              ss.useLightmapAsShadowmap = Ms
            }
          },
          metadata: Ms
        }, ba, ga), (0, cs.i)(ss, null, gq, {
          kind: "accessor",
          name: "useAlphaFromAlbedoTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAlphaFromAlbedoTexture" in ss,
            get: ss => ss.useAlphaFromAlbedoTexture,
            set: (ss, Ms) => {
              ss.useAlphaFromAlbedoTexture = Ms
            }
          },
          metadata: Ms
        }, va, Fa), (0, cs.i)(ss, null, vq, {
          kind: "accessor",
          name: "forceAlphaTest",
          static: !1,
          private: !1,
          access: {
            has: ss => "forceAlphaTest" in ss,
            get: ss => ss.forceAlphaTest,
            set: (ss, Ms) => {
              ss.forceAlphaTest = Ms
            }
          },
          metadata: Ms
        }, za, Xa), (0, cs.i)(ss, null, Fq, {
          kind: "accessor",
          name: "alphaCutOff",
          static: !1,
          private: !1,
          access: {
            has: ss => "alphaCutOff" in ss,
            get: ss => ss.alphaCutOff,
            set: (ss, Ms) => {
              ss.alphaCutOff = Ms
            }
          },
          metadata: Ms
        }, da, oa), (0, cs.i)(ss, null, zq, {
          kind: "accessor",
          name: "useSpecularOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "useSpecularOverAlpha" in ss,
            get: ss => ss.useSpecularOverAlpha,
            set: (ss, Ms) => {
              ss.useSpecularOverAlpha = Ms
            }
          },
          metadata: Ms
        }, Ba, Oa), (0, cs.i)(ss, null, Xq, {
          kind: "accessor",
          name: "useMicroSurfaceFromReflectivityMapAlpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "useMicroSurfaceFromReflectivityMapAlpha" in ss,
            get: ss => ss.useMicroSurfaceFromReflectivityMapAlpha,
            set: (ss, Ms) => {
              ss.useMicroSurfaceFromReflectivityMapAlpha = Ms
            }
          },
          metadata: Ms
        }, Ja, ia), (0, cs.i)(ss, null, dq, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureAlpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "useRoughnessFromMetallicTextureAlpha" in ss,
            get: ss => ss.useRoughnessFromMetallicTextureAlpha,
            set: (ss, Ms) => {
              ss.useRoughnessFromMetallicTextureAlpha = Ms
            }
          },
          metadata: Ms
        }, Da, ta), (0, cs.i)(ss, null, oq, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureGreen",
          static: !1,
          private: !1,
          access: {
            has: ss => "useRoughnessFromMetallicTextureGreen" in ss,
            get: ss => ss.useRoughnessFromMetallicTextureGreen,
            set: (ss, Ms) => {
              ss.useRoughnessFromMetallicTextureGreen = Ms
            }
          },
          metadata: Ms
        }, Ga, Za), (0, cs.i)(ss, null, Bq, {
          kind: "accessor",
          name: "useMetallnessFromMetallicTextureBlue",
          static: !1,
          private: !1,
          access: {
            has: ss => "useMetallnessFromMetallicTextureBlue" in ss,
            get: ss => ss.useMetallnessFromMetallicTextureBlue,
            set: (ss, Ms) => {
              ss.useMetallnessFromMetallicTextureBlue = Ms
            }
          },
          metadata: Ms
        }, Ua, Qa), (0, cs.i)(ss, null, Oq, {
          kind: "accessor",
          name: "useAmbientOcclusionFromMetallicTextureRed",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAmbientOcclusionFromMetallicTextureRed" in ss,
            get: ss => ss.useAmbientOcclusionFromMetallicTextureRed,
            set: (ss, Ms) => {
              ss.useAmbientOcclusionFromMetallicTextureRed = Ms
            }
          },
          metadata: Ms
        }, Wa, Ea), (0, cs.i)(ss, null, Jq, {
          kind: "accessor",
          name: "useAmbientInGrayScale",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAmbientInGrayScale" in ss,
            get: ss => ss.useAmbientInGrayScale,
            set: (ss, Ms) => {
              ss.useAmbientInGrayScale = Ms
            }
          },
          metadata: Ms
        }, ca, Sa), (0, cs.i)(ss, null, iq, {
          kind: "accessor",
          name: "useAutoMicroSurfaceFromReflectivityMap",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAutoMicroSurfaceFromReflectivityMap" in ss,
            get: ss => ss.useAutoMicroSurfaceFromReflectivityMap,
            set: (ss, Ms) => {
              ss.useAutoMicroSurfaceFromReflectivityMap = Ms
            }
          },
          metadata: Ms
        }, pa, Ha), (0, cs.i)(ss, null, Dq, {
          kind: "getter",
          name: "usePhysicalLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: ss => "usePhysicalLightFalloff" in ss,
            get: ss => ss.usePhysicalLightFalloff
          },
          metadata: Ms
        }, null, yq), (0, cs.i)(ss, null, tq, {
          kind: "getter",
          name: "useGLTFLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: ss => "useGLTFLightFalloff" in ss,
            get: ss => ss.useGLTFLightFalloff
          },
          metadata: Ms
        }, null, yq), (0, cs.i)(ss, null, Gq, {
          kind: "accessor",
          name: "useRadianceOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "useRadianceOverAlpha" in ss,
            get: ss => ss.useRadianceOverAlpha,
            set: (ss, Ms) => {
              ss.useRadianceOverAlpha = Ms
            }
          },
          metadata: Ms
        }, Ka, na), (0, cs.i)(ss, null, Zq, {
          kind: "accessor",
          name: "useObjectSpaceNormalMap",
          static: !1,
          private: !1,
          access: {
            has: ss => "useObjectSpaceNormalMap" in ss,
            get: ss => ss.useObjectSpaceNormalMap,
            set: (ss, Ms) => {
              ss.useObjectSpaceNormalMap = Ms
            }
          },
          metadata: Ms
        }, Ia, ka), (0, cs.i)(ss, null, Uq, {
          kind: "accessor",
          name: "useParallax",
          static: !1,
          private: !1,
          access: {
            has: ss => "useParallax" in ss,
            get: ss => ss.useParallax,
            set: (ss, Ms) => {
              ss.useParallax = Ms
            }
          },
          metadata: Ms
        }, xa, La), (0, cs.i)(ss, null, Qq, {
          kind: "accessor",
          name: "useParallaxOcclusion",
          static: !1,
          private: !1,
          access: {
            has: ss => "useParallaxOcclusion" in ss,
            get: ss => ss.useParallaxOcclusion,
            set: (ss, Ms) => {
              ss.useParallaxOcclusion = Ms
            }
          },
          metadata: Ms
        }, Ta, la), (0, cs.i)(ss, null, Wq, {
          kind: "accessor",
          name: "parallaxScaleBias",
          static: !1,
          private: !1,
          access: {
            has: ss => "parallaxScaleBias" in ss,
            get: ss => ss.parallaxScaleBias,
            set: (ss, Ms) => {
              ss.parallaxScaleBias = Ms
            }
          },
          metadata: Ms
        }, Aa, fa), (0, cs.i)(ss, null, Eq, {
          kind: "accessor",
          name: "disableLighting",
          static: !1,
          private: !1,
          access: {
            has: ss => "disableLighting" in ss,
            get: ss => ss.disableLighting,
            set: (ss, Ms) => {
              ss.disableLighting = Ms
            }
          },
          metadata: Ms
        }, Ra, ya), (0, cs.i)(ss, null, cq, {
          kind: "accessor",
          name: "forceIrradianceInFragment",
          static: !1,
          private: !1,
          access: {
            has: ss => "forceIrradianceInFragment" in ss,
            get: ss => ss.forceIrradianceInFragment,
            set: (ss, Ms) => {
              ss.forceIrradianceInFragment = Ms
            }
          },
          metadata: Ms
        }, Ca, ea), (0, cs.i)(ss, null, Sq, {
          kind: "accessor",
          name: "maxSimultaneousLights",
          static: !1,
          private: !1,
          access: {
            has: ss => "maxSimultaneousLights" in ss,
            get: ss => ss.maxSimultaneousLights,
            set: (ss, Ms) => {
              ss.maxSimultaneousLights = Ms
            }
          },
          metadata: Ms
        }, ha, Na), (0, cs.i)(ss, null, pq, {
          kind: "accessor",
          name: "invertNormalMapX",
          static: !1,
          private: !1,
          access: {
            has: ss => "invertNormalMapX" in ss,
            get: ss => ss.invertNormalMapX,
            set: (ss, Ms) => {
              ss.invertNormalMapX = Ms
            }
          },
          metadata: Ms
        }, ua, Va), (0, cs.i)(ss, null, Hq, {
          kind: "accessor",
          name: "invertNormalMapY",
          static: !1,
          private: !1,
          access: {
            has: ss => "invertNormalMapY" in ss,
            get: ss => ss.invertNormalMapY,
            set: (ss, Ms) => {
              ss.invertNormalMapY = Ms
            }
          },
          metadata: Ms
        }, wa, ra), (0, cs.i)(ss, null, Kq, {
          kind: "accessor",
          name: "twoSidedLighting",
          static: !1,
          private: !1,
          access: {
            has: ss => "twoSidedLighting" in ss,
            get: ss => ss.twoSidedLighting,
            set: (ss, Ms) => {
              ss.twoSidedLighting = Ms
            }
          },
          metadata: Ms
        }, ja, ma), (0, cs.i)(ss, null, nq, {
          kind: "accessor",
          name: "useAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAlphaFresnel" in ss,
            get: ss => ss.useAlphaFresnel,
            set: (ss, Ms) => {
              ss.useAlphaFresnel = Ms
            }
          },
          metadata: Ms
        }, sY, MY), (0, cs.i)(ss, null, Iq, {
          kind: "accessor",
          name: "useLinearAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: ss => "useLinearAlphaFresnel" in ss,
            get: ss => ss.useLinearAlphaFresnel,
            set: (ss, Ms) => {
              ss.useLinearAlphaFresnel = Ms
            }
          },
          metadata: Ms
        }, qY, PY), (0, cs.i)(ss, null, kq, {
          kind: "accessor",
          name: "environmentBRDFTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "environmentBRDFTexture" in ss,
            get: ss => ss.environmentBRDFTexture,
            set: (ss, Ms) => {
              ss.environmentBRDFTexture = Ms
            }
          },
          metadata: Ms
        }, aY, YY), (0, cs.i)(ss, null, xq, {
          kind: "accessor",
          name: "forceNormalForward",
          static: !1,
          private: !1,
          access: {
            has: ss => "forceNormalForward" in ss,
            get: ss => ss.forceNormalForward,
            set: (ss, Ms) => {
              ss.forceNormalForward = Ms
            }
          },
          metadata: Ms
        }, bY, gY), (0, cs.i)(ss, null, Lq, {
          kind: "accessor",
          name: "enableSpecularAntiAliasing",
          static: !1,
          private: !1,
          access: {
            has: ss => "enableSpecularAntiAliasing" in ss,
            get: ss => ss.enableSpecularAntiAliasing,
            set: (ss, Ms) => {
              ss.enableSpecularAntiAliasing = Ms
            }
          },
          metadata: Ms
        }, vY, FY), (0, cs.i)(ss, null, Tq, {
          kind: "accessor",
          name: "useHorizonOcclusion",
          static: !1,
          private: !1,
          access: {
            has: ss => "useHorizonOcclusion" in ss,
            get: ss => ss.useHorizonOcclusion,
            set: (ss, Ms) => {
              ss.useHorizonOcclusion = Ms
            }
          },
          metadata: Ms
        }, zY, XY), (0, cs.i)(ss, null, lq, {
          kind: "accessor",
          name: "useRadianceOcclusion",
          static: !1,
          private: !1,
          access: {
            has: ss => "useRadianceOcclusion" in ss,
            get: ss => ss.useRadianceOcclusion,
            set: (ss, Ms) => {
              ss.useRadianceOcclusion = Ms
            }
          },
          metadata: Ms
        }, dY, oY), (0, cs.i)(ss, null, Aq, {
          kind: "accessor",
          name: "unlit",
          static: !1,
          private: !1,
          access: {
            has: ss => "unlit" in ss,
            get: ss => ss.unlit,
            set: (ss, Ms) => {
              ss.unlit = Ms
            }
          },
          metadata: Ms
        }, BY, OY), (0, cs.i)(ss, null, fq, {
          kind: "accessor",
          name: "applyDecalMapAfterDetailMap",
          static: !1,
          private: !1,
          access: {
            has: ss => "applyDecalMapAfterDetailMap" in ss,
            get: ss => ss.applyDecalMapAfterDetailMap,
            set: (ss, Ms) => {
              ss.applyDecalMapAfterDetailMap = Ms
            }
          },
          metadata: Ms
        }, JY, iY), Ms && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ms
        })
      })(), ss.PBRMATERIAL_OPAQUE = WM.PBRMATERIAL_OPAQUE, ss.PBRMATERIAL_ALPHATEST = WM.PBRMATERIAL_ALPHATEST, ss.PBRMATERIAL_ALPHABLEND = WM.PBRMATERIAL_ALPHABLEND, ss.PBRMATERIAL_ALPHATESTANDBLEND = WM.PBRMATERIAL_ALPHATESTANDBLEND, ss.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = WM.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, ss
    })();
    const la = "KHR_materials_diffuse_transmission";

    function Aa(ss, Ms) {
      const qs = Ms.subSurface;
      let Ps = null;
      return qs.translucencyIntensityTexture ? Ps = qs.translucencyIntensityTexture : qs.thicknessTexture && qs.useMaskFromThicknessTexture && (Ps = qs.thicknessTexture), Ps && !qs.useGltfStyleTextures ? (ps.e.Warn(`${ss}: Translucency intensity texture is not supported when useGltfStyleTextures = false. Ignoring for: ${Ms.name}`, 1), null) : Ps
    }
    class fa {
      constructor(ss) {
        this.name = la, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, Ms, qs) {
        const Ps = [];
        if (qs instanceof Ta && this._isExtensionEnabled(qs)) {
          const Ms = Aa(ss, qs);
          return Ms && Ps.push(Ms), qs.subSurface.translucencyColorTexture && Ps.push(qs.subSurface.translucencyColorTexture), Ps
        }
        return Ps
      }
      _isExtensionEnabled(ss) {
        if (ss.unlit) return !1;
        const Ms = ss.subSurface;
        return !!Ms.isTranslucencyEnabled && (!ss.unlit && !Ms.useAlbedoToTintTranslucency && Ms.useGltfStyleTextures && 1 === Ms.volumeIndexOfRefraction && 0 === Ms.minimumThickness && 0 === Ms.maximumThickness)
      }
      postExportMaterialAsync(ss, Ms, qs) {
        return new Promise((Ps => {
          if (qs instanceof Ta && this._isExtensionEnabled(qs)) {
            this._wasUsed = !0;
            const Ps = qs.subSurface,
              as = Aa(ss, qs),
              Ys = 0 == Ps.translucencyIntensity ? void 0 : Ps.translucencyIntensity,
              bs = this._exporter._materialExporter.getTextureInfo(as) ?? void 0,
              gs = !Ps.translucencyColor || Ps.translucencyColor.equalsFloats(1, 1, 1) ? void 0 : Ps.translucencyColor.mbs(),
              vs = this._exporter._materialExporter.getTextureInfo(Ps.translucencyColorTexture) ?? void 0,
              Fs = {
                diffuseTransmissionFactor: Ys,
                diffuseTransmissionTexture: bs,
                diffuseTransmissionColorFactor: gs,
                diffuseTransmissionColorTexture: vs
              };
            (bs || vs) && this._exporter._materialNeedsUVsSet.add(qs), Ms.extensions = Ms.extensions || {}, Ms.extensions[la] = Fs
          }
          Ps(Ms)
        }))
      }
    }
    let Ra = !1;

    function ya() {
      Ra || (Ra = !0, LP.RegisterExtension(la, (ss => new fa(ss))))
    }
    ya();
    const Ca = "KHR_materials_dispersion";
    class ea {
      constructor() {
        this.name = Ca, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(ss) {
        if (ss.unlit) return !1;
        const Ms = ss.subSurface;
        return !(!Ms.isRefractionEnabled && !Ms.isDispersionEnabled)
      }
      postExportMaterialAsync(ss, Ms, qs) {
        return new Promise((ss => {
          if (qs instanceof Ta && this._isExtensionEnabled(qs)) {
            this._wasUsed = !0;
            const ss = {
              dispersion: qs.subSurface.dispersion
            };
            Ms.extensions = Ms.extensions || {}, Ms.extensions[Ca] = ss
          }
          ss(Ms)
        }))
      }
    }
    let ha = !1;

    function Na() {
      ha || (ha = !0, LP.RegisterExtension(Ca, (() => new ea)))
    }
    Na();
    const ua = "KHR_materials_emissive_strength";
    class Va {
      constructor() {
        this.name = ua, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAsync(ss, Ms, qs) {
        return await new Promise((ss => {
          if (!(qs instanceof Ta)) return ss(Ms);
          const Ps = qs.emissiveColor.scale(qs.emissiveIntensity),
            as = Math.max(...Ps.mbs());
          if (as > 1) {
            Ms.emissiveFactor = Ps.scale(1 / as).mbs(), this._wasUsed = !0;
            const ss = {
              emissiveStrength: as
            };
            Ms.extensions || (Ms.extensions = {}), Ms.extensions[ua] = ss
          } else Ms.emissiveFactor = Ps.mbs();
          return ss(Ms)
        }))
      }
    }
    let wa = !1;

    function ra() {
      wa || (wa = !0, LP.RegisterExtension(ua, (() => new Va)))
    }
    ra();
    const ja = "KHR_materials_ior";
    class ma {
      constructor() {
        this.name = ja, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(ss) {
        return !ss.unlit && (ss instanceof sq ? 1.5 != ss.specularIor : ss instanceof Ta && (void 0 != ss.indexOfRefraction && 1.5 != ss.indexOfRefraction))
      }
      postExportMaterialAsync(ss, Ms, qs) {
        return new Promise((ss => {
          if (qs instanceof Ta && this._isExtensionEnabled(qs)) {
            this._wasUsed = !0;
            const ss = {
              ior: qs.indexOfRefraction
            };
            Ms.extensions = Ms.extensions || {}, Ms.extensions[ja] = ss
          } else if (qs instanceof sq && this._isExtensionEnabled(qs)) {
            this._wasUsed = !0;
            const ss = {
              ior: qs.specularIor
            };
            Ms.extensions = Ms.extensions || {}, Ms.extensions[ja] = ss
          }
          ss(Ms)
        }))
      }
    }
    let sY = !1;

    function MY() {
      sY || (sY = !0, LP.RegisterExtension(ja, (() => new ma)))
    }
    MY();
    const qY = "KHR_materials_iridescence";
    class PY {
      constructor(ss) {
        this.name = qY, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, Ms, qs) {
        const Ps = [];
        if (qs instanceof WM) {
          if (qs.iridescence.isEnabled) return qs.iridescence.texture && Ps.push(qs.iridescence.texture), qs.iridescence.thicknessTexture && qs.iridescence.thicknessTexture !== qs.iridescence.texture && Ps.push(qs.iridescence.thicknessTexture), Ps
        } else if (qs instanceof sq && qs.thinFilmWeight > 0) return qs.thinFilmWeightTexture && Ps.push(qs.thinFilmWeightTexture), qs.thinFilmThicknessTexture && qs.thinFilmThicknessTexture !== qs.thinFilmWeightTexture && Ps.push(qs.thinFilmThicknessTexture), Ps;
        return []
      }
      postExportMaterialAsync(ss, Ms, qs) {
        return new Promise((ss => {
          if (qs instanceof WM) {
            if (!qs.iridescence.isEnabled) return void ss(Ms);
            this._wasUsed = !0, Ms.extensions = Ms.extensions || {};
            const Ps = this._exporter._materialExporter.getTextureInfo(qs.iridescence.texture),
              as = this._exporter._materialExporter.getTextureInfo(qs.iridescence.thicknessTexture),
              Ys = {
                iridescenceFactor: qs.iridescence.intensity,
                iridescenceIor: qs.iridescence.indexOfRefraction,
                iridescenceThicknessMinimum: qs.iridescence.minimumThickness,
                iridescenceThicknessMaximum: qs.iridescence.maximumThickness,
                iridescenceTexture: Ps ?? void 0,
                iridescenceThicknessTexture: as ?? void 0
              };
            null === Ys.iridescenceTexture && null === Ys.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(qs), Ms.extensions[qY] = Ys
          } else if (qs instanceof sq) {
            if (qs.thinFilmWeight <= 0) return void ss(Ms);
            this._wasUsed = !0, Ms.extensions = Ms.extensions || {};
            const Ps = this._exporter._materialExporter.getTextureInfo(qs.thinFilmWeightTexture),
              as = this._exporter._materialExporter.getTextureInfo(qs.thinFilmThicknessTexture),
              Ys = {
                iridescenceFactor: qs.thinFilmWeight,
                iridescenceIor: qs.thinFilmIor,
                iridescenceThicknessMinimum: 1e3 * qs.thinFilmThicknessMin,
                iridescenceThicknessMaximum: 1e3 * qs.thinFilmThickness,
                iridescenceTexture: Ps ?? void 0,
                iridescenceThicknessTexture: as ?? void 0
              };
            null === Ys.iridescenceTexture && null === Ys.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(qs), Ms.extensions[qY] = Ys
          }
          ss(Ms)
        }))
      }
    }
    let aY = !1;

    function YY() {
      aY || (aY = !0, LP.RegisterExtension(qY, (ss => new PY(ss))))
    }
    YY();
    const bY = "KHR_materials_sheen";
    class gY {
      constructor(ss) {
        this.name = bY, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, Ms, qs) {
        return qs instanceof Ta && qs.sheen.isEnabled && qs.sheen.texture ? [qs.sheen.texture] : []
      }
      async postExportMaterialAsync(ss, Ms, qs) {
        return await new Promise((ss => {
          if (qs instanceof Ta) {
            if (!qs.sheen.isEnabled) return void ss(Ms);
            this._wasUsed = !0, null == Ms.extensions && (Ms.extensions = {});
            const Ps = {
              sheenColorFactor: qs.sheen.color.mbs(),
              sheenRoughnessFactor: qs.sheen.roughness ?? 0
            };
            null === Ps.sheenColorTexture && null === Ps.sheenRoughnessTexture || this._exporter._materialNeedsUVsSet.add(qs), qs.sheen.texture && (Ps.sheenColorTexture = this._exporter._materialExporter.getTextureInfo(qs.sheen.texture) ?? void 0), qs.sheen.textureRoughness && !qs.sheen.useRoughnessFromMainTexture ? Ps.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(qs.sheen.textureRoughness) ?? void 0 : qs.sheen.texture && qs.sheen.useRoughnessFromMainTexture && (Ps.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(qs.sheen.texture) ?? void 0), Ms.extensions[bY] = Ps
          }
          ss(Ms)
        }))
      }
    }
    let vY = !1;

    function FY() {
      vY || (vY = !0, LP.RegisterExtension(bY, (ss => new gY(ss))))
    }
    FY();
    const zY = "KHR_materials_fuzz";

    function XY(ss, Ms) {
      const qs = new Ks.e(Ms.name, Ms.kN());
      return qs._texture = ss, qs.coordinatesIndex = Ms.coordinatesIndex, Ms instanceof Ks.e && (qs.uOffset = Ms.uOffset, qs.vOffset = Ms.vOffset, qs.uScale = Ms.uScale, qs.vScale = Ms.vScale, qs.wAng = Ms.wAng), qs.wrapU = Ms.wrapU, qs.wrapV = Ms.wrapV, qs
    }
    class dY {
      constructor(ss) {
        this.name = zY, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = ss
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
      async postExportMaterialAdditionalTexturesAsync(ss, Ms, qs) {
        if (qs instanceof sq) {
          const ss = [];
          if (qs.fuzzWeight > 0) {
            qs.fuzzWeightTexture && ss.push(qs.fuzzWeightTexture);
            let Ms = !1;
            if (qs.fuzzRoughnessTexture && (qs._useFuzzRoughnessFromTextureAlpha ? ss.push(qs.fuzzRoughnessTexture) : Ms = !0), qs.fuzzColorTexture && !Ms && ss.push(qs.fuzzColorTexture), Ms) {
              const Ms = function(ss) {
                const Ms = ss.fuzzColorTexture,
                  qs = Ms && Ms.getInternalTexture() ? Ms.getInternalTexture().uniqueId : "NoFuzzColor",
                  Ps = ss.fuzzRoughnessTexture;
                return `FuzzColor_${qs}_FuzzRoughness_${Ps&&Ps.getInternalTexture()?Ps.getInternalTexture().uniqueId:"NoFuzzRoughness"}`
              }(qs);
              if (!this._cachedInternalTexturesMap[Ms]) {
                const ss = await async function(ss) {
                  const Ms = ss.kN(),
                    qs = ss.fuzzColorTexture,
                    Ps = ss.fuzzRoughnessTexture;
                  return qs || Ps ? (await vq("FuzzTexture", Xq(qs ? Fq(qs, 0) : zq(1), qs ? Fq(qs, 1) : zq(1), qs ? Fq(qs, 2) : zq(1), Ps ? Fq(Ps, ss._useFuzzRoughnessFromTextureAlpha ? 3 : 0) : zq(1)), Ms)).getInternalTexture() : null
                }(qs);
                ss && (this._cachedInternalTexturesMap[Ms] = ss)
              }
              this._cachedInternalTexturesMap[Ms] && (qs.fuzzColorTexture && (this._mergedTexturesMap[qs.fuzzColorTexture.uniqueId] = XY(this._cachedInternalTexturesMap[Ms], qs.fuzzColorTexture), ss.push(this._mergedTexturesMap[qs.fuzzColorTexture.uniqueId])), qs.fuzzRoughnessTexture && (this._mergedTexturesMap[qs.fuzzRoughnessTexture.uniqueId] = XY(this._cachedInternalTexturesMap[Ms], qs.fuzzRoughnessTexture), ss.push(this._mergedTexturesMap[qs.fuzzRoughnessTexture.uniqueId])))
            }
          }
          return ss
        }
        return []
      }
      async postExportMaterialAsync(ss, Ms, qs) {
        return await new Promise((ss => {
          if (qs instanceof sq) {
            if (0 == qs.fuzzWeight) return void ss(Ms);
            this._wasUsed = !0, null == Ms.extensions && (Ms.extensions = {});
            const Ps = {
              fuzzFactor: qs.fuzzWeight,
              fuzzColorFactor: qs.fuzzColor.mbs(),
              fuzzRoughnessFactor: qs.fuzzRoughness
            };
            let as, Ys;
            qs.fuzzWeightTexture && (Ps.fuzzTexture = this._exporter._materialExporter.getTextureInfo(qs.fuzzWeightTexture) ?? void 0), qs.fuzzColorTexture && (as = this._mergedTexturesMap[qs.fuzzColorTexture.uniqueId] ? this._mergedTexturesMap[qs.fuzzColorTexture.uniqueId] : qs.fuzzColorTexture, Ps.fuzzColorTexture = this._exporter._materialExporter.getTextureInfo(as) ?? void 0), qs.fuzzRoughnessTexture && (Ys = this._mergedTexturesMap[qs.fuzzRoughnessTexture.uniqueId] ? this._mergedTexturesMap[qs.fuzzRoughnessTexture.uniqueId] : qs.fuzzRoughnessTexture, Ps.fuzzRoughnessTexture = this._exporter._materialExporter.getTextureInfo(Ys) ?? void 0), null === Ps.fuzzColorTexture && null === Ps.fuzzRoughnessTexture || this._exporter._materialNeedsUVsSet.add(qs), Ms.extensions[zY] = Ps
          }
          ss(Ms)
        }))
      }
    }
    let oY = !1;

    function BY() {
      oY || (oY = !0, LP.RegisterExtension(zY, (ss => new dY(ss))))
    }
    BY();
    const OY = "KHR_materials_specular";
    class JY {
      constructor(ss) {
        this.name = OY, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, Ms, qs) {
        const Ps = [];
        return qs instanceof Ta && this._isExtensionEnabled(qs) ? (qs.metallicReflectanceTexture && Ps.push(qs.metallicReflectanceTexture), qs.reflectanceTexture && Ps.push(qs.reflectanceTexture), Ps) : Ps
      }
      _isExtensionEnabled(ss) {
        return !ss.unlit && (void 0 != ss.metallicF0Factor && 1 != ss.metallicF0Factor || void 0 != ss.metallicReflectanceColor && !ss.metallicReflectanceColor.equalsFloats(1, 1, 1) || this._hasTexturesExtension(ss))
      }
      _hasTexturesExtension(ss) {
        return null != ss.metallicReflectanceTexture || null != ss.reflectanceTexture
      }
      postExportMaterialAsync(ss, Ms, qs) {
        return new Promise((ss => {
          var Ps;
          if (qs instanceof Ta && this._isExtensionEnabled(qs)) {
            this._wasUsed = !0, Ms.extensions = Ms.extensions || {};
            const ss = this._exporter._materialExporter.getTextureInfo(qs.metallicReflectanceTexture) ?? void 0,
              Ps = this._exporter._materialExporter.getTextureInfo(qs.reflectanceTexture) ?? void 0,
              as = {
                specularFactor: 1 == qs.metallicF0Factor ? void 0 : qs.metallicF0Factor,
                specularTexture: ss,
                specularColorFactor: qs.metallicReflectanceColor.equalsFloats(1, 1, 1) ? void 0 : qs.metallicReflectanceColor.mbs(),
                specularColorTexture: Ps
              };
            this._hasTexturesExtension(qs) && this._exporter._materialNeedsUVsSet.add(qs), Ms.extensions[OY] = as
          } else if (qs instanceof sq) {
            Ms.extensions = Ms.extensions || {};
            const as = this._exporter._materialExporter.getTextureInfo(qs.specularWeightTexture) ?? void 0,
              Ys = this._exporter._materialExporter.getTextureInfo(qs.specularColorTexture) ?? void 0,
              bs = 1 == qs.specularWeight ? void 0 : qs.specularWeight,
              gs = qs.specularColor.equalsFloats(1, 1, 1) ? void 0 : qs.specularColor.mbs();
            if (!Ys && !as && void 0 === bs && void 0 === gs) return ss(Ms);
            this._wasUsed = !0;
            const vs = {
                specularEdgeColorEnabled: !0
              },
              Fs = {
                specularFactor: bs,
                specularTexture: as,
                specularColorFactor: gs,
                specularColorTexture: Ys,
                extensions: {}
              };
            Fs.extensions.EXT_materials_specular_edge_color = vs, (Ps = this._exporter._glTF).extensionsUsed || (Ps.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("EXT_materials_specular_edge_color") && this._exporter._glTF.extensionsUsed.push("EXT_materials_specular_edge_color"), (as || Ys) && this._exporter._materialNeedsUVsSet.add(qs), Ms.extensions[OY] = Fs
          }
          ss(Ms)
        }))
      }
    }
    let iY = !1;

    function DY() {
      iY || (iY = !0, LP.RegisterExtension(OY, (ss => new JY(ss))))
    }
    DY();
    const tY = "KHR_materials_transmission";
    class GY {
      constructor(ss) {
        this.name = tY, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, Ms, qs) {
        const Ps = [];
        if (qs instanceof Ta) {
          if (this._isExtensionEnabled(qs)) return qs.subSurface.refractionIntensityTexture && qs.subSurface.useGltfStyleTextures && Ps.push(qs.subSurface.refractionIntensityTexture), Ps
        } else qs instanceof sq && (qs.transmissionWeight > 0 && qs.transmissionWeightTexture && (Ps.push(qs.transmissionWeightTexture), qs.transmissionColorTexture && Ps.push(qs.transmissionColorTexture)), qs.subsurfaceWeight > 0 && qs.subsurfaceWeightTexture && Ps.push(qs.subsurfaceWeightTexture));
        return Ps
      }
      _isExtensionEnabled(ss) {
        if (ss instanceof sq && !ss.unlit) return ss.transmissionWeight > 0 || ss.subsurfaceWeight > 0;
        if (ss instanceof Ta && !ss.unlit) {
          const Ms = ss.subSurface;
          return Ms.isRefractionEnabled && void 0 != Ms.refractionIntensity && 0 != Ms.refractionIntensity || null != Ms.refractionIntensityTexture && Ms.useGltfStyleTextures
        }
        return !1
      }
      async postExportMaterialAsync(ss, Ms, qs) {
        if (!this._isExtensionEnabled(qs)) return Ms;
        if (qs instanceof Ta) {
          this._wasUsed = !0;
          const Ps = qs.subSurface,
            as = {
              transmissionFactor: 0 === Ps.refractionIntensity ? void 0 : Ps.refractionIntensity
            };
          if (Ps.refractionIntensityTexture)
            if (Ps.useGltfStyleTextures) {
              this._exporter._materialNeedsUVsSet.add(qs);
              const ss = this._exporter._materialExporter.getTextureInfo(Ps.refractionIntensityTexture);
              ss && (as.transmissionTexture = ss)
            } else ps.e.Warn(`${ss}: Exporting a subsurface refraction intensity texture without \`useGltfStyleTextures\` is not supported`);
          Ms.extensions || (Ms.extensions = {}), Ms.extensions[tY] = as
        } else if (qs instanceof sq) {
          this._wasUsed = !0;
          const ss = {
            transmissionFactor: (1 - qs.transmissionWeight) * qs.subsurfaceWeight + qs.transmissionWeight
          };
          if (qs.transmissionWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(qs);
            const Ms = this._exporter._materialExporter.getTextureInfo(qs.transmissionWeightTexture);
            Ms && (ss.transmissionTexture = Ms)
          } else if (qs.subsurfaceWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(qs);
            const Ms = this._exporter._materialExporter.getTextureInfo(qs.subsurfaceWeightTexture);
            Ms && (ss.transmissionTexture = Ms)
          }
          if (0 == qs.transmissionDepth && (!qs.transmissionColor.equals(Ns.c.White()) || qs.transmissionColorTexture) && Ms.pbrMetallicRoughness && (Ms.pbrMetallicRoughness.baseColorFactor || (Ms.pbrMetallicRoughness.baseColorFactor = [1, 1, 1, 1]), Ms.pbrMetallicRoughness.baseColorFactor[0] *= qs.transmissionColor.r, Ms.pbrMetallicRoughness.baseColorFactor[1] *= qs.transmissionColor.g, Ms.pbrMetallicRoughness.baseColorFactor[2] *= qs.transmissionColor.b, qs.transmissionColorTexture && !Ms.pbrMetallicRoughness.baseColorTexture)) {
            const ss = this._exporter._materialExporter.getTextureInfo(qs.transmissionColorTexture);
            ss && (Ms.pbrMetallicRoughness.baseColorTexture = ss, this._exporter._materialNeedsUVsSet.add(qs))
          }
          Ms.extensions || (Ms.extensions = {}), Ms.extensions[tY] = ss
        }
        return Ms
      }
    }
    let ZY = !1;

    function UY() {
      ZY || (ZY = !0, LP.RegisterExtension(tY, (ss => new GY(ss))))
    }
    UY();
    var QY = qs(43802);
    const WY = "KHR_materials_unlit";
    class EY {
      constructor() {
        this.name = WY, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      get wasUsed() {
        return this._wasUsed
      }
      dispose() {}
      postExportMaterialAsync(ss, Ms, qs) {
        return new Promise((ss => {
          let Ps = !1;
          qs instanceof Ta ? Ps = qs.unlit : qs instanceof QY.f && (Ps = qs.disableLighting), Ps && (this._wasUsed = !0, null == Ms.extensions && (Ms.extensions = {}), Ms.extensions[WY] = {}), ss(Ms)
        }))
      }
    }
    let cY = !1;

    function SY() {
      cY || (cY = !0, LP.RegisterExtension(WY, (() => new EY)))
    }
    SY();
    const pY = "KHR_materials_volume";
    class HY {
      constructor(ss) {
        this.name = pY, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, Ms, qs) {
        const Ps = [];
        if (qs instanceof Ta) {
          if (this._isExtensionEnabled(qs)) return qs.subSurface.thicknessTexture && Ps.push(qs.subSurface.thicknessTexture), Ps
        } else qs instanceof sq && (qs.transmissionWeight > 0 || qs.subsurfaceWeight > 0) && qs.geometryThicknessTexture && Ps.push(qs.geometryThicknessTexture);
        return Ps
      }
      _isExtensionEnabled(ss) {
        if (ss.unlit) return !1;
        const Ms = ss.subSurface;
        return !(!Ms.isRefractionEnabled && !Ms.isTranslucencyEnabled) && (void 0 != Ms.maximumThickness && 0 != Ms.maximumThickness || void 0 != Ms.tintColorAtDistance && Ms.tintColorAtDistance != Number.POSITIVE_INFINITY || void 0 != Ms.tintColor && Ms.tintColor != Ns.c.White() || this._hasTexturesExtension(ss))
      }
      _hasTexturesExtension(ss) {
        return null != ss.subSurface.thicknessTexture
      }
      postExportMaterialAsync(ss, Ms, qs) {
        return new Promise((ss => {
          if (qs instanceof Ta && this._isExtensionEnabled(qs)) {
            this._wasUsed = !0;
            const ss = qs.subSurface,
              Ps = {
                thicknessFactor: 0 == ss.maximumThickness ? void 0 : ss.maximumThickness,
                thicknessTexture: this._exporter._materialExporter.getTextureInfo(ss.thicknessTexture) ?? void 0,
                attenuationDistance: ss.tintColorAtDistance == Number.POSITIVE_INFINITY ? void 0 : ss.tintColorAtDistance,
                attenuationColor: ss.tintColor.equalsFloats(1, 1, 1) ? void 0 : ss.tintColor.mbs()
              };
            this._hasTexturesExtension(qs) && this._exporter._materialNeedsUVsSet.add(qs), Ms.extensions = Ms.extensions || {}, Ms.extensions[pY] = Ps
          } else if (qs instanceof sq) {
            const ss = qs.transmissionWeight > 0 && !qs.geometryThinWalled,
              Ps = qs.subsurfaceWeight > 0 && !qs.geometryThinWalled;
            if (ss || Ps) {
              this._wasUsed = !0;
              const as = qs.geometryThickness,
                Ys = this._exporter._materialExporter.getTextureInfo(qs.geometryThicknessTexture) ?? void 0;
              let bs;
              Ys && this._exporter._materialNeedsUVsSet.add(qs);
              const gs = Ns.c.White().mbs();
              if (ss && qs.transmissionDepth > 0) {
                const ss = 1 / qs.transmissionDepth;
                let Ms = new As.l(-Math.log(qs.transmissionColor.r) * ss, -Math.log(qs.transmissionColor.g) * ss, -Math.log(qs.transmissionColor.b) * ss);
                const Ps = new As.l(qs.transmissionScatter.r * ss, qs.transmissionScatter.g * ss, qs.transmissionScatter.b * ss),
                  as = Ms.subtract(Ps),
                  Ys = Math.min(as.x, as.y, as.z);
                Ys < 0 && (as.x = as.x - Ys, as.y = as.y - Ys, as.z = as.z - Ys), Ms = as.add(Ps);
                bs = 1 / Math.max(Ms.x, Ms.y, Ms.z), gs[0] = Math.exp(-Ms.x * bs), gs[1] = Math.exp(-Ms.y * bs), gs[2] = Math.exp(-Ms.z * bs)
              } else bs = Number.MAX_VALUE, gs[0] = 1, gs[1] = 1, gs[2] = 1;
              let vs = 1;
              const Fs = Ns.c.White().mbs();
              if (Ps) {
                const ss = qs.subsurfaceRadius,
                  Ms = qs.subsurfaceRadiusScale,
                  Ps = new As.l(Ms.r, Ms.g, Ms.b).multiplyByFloats(ss, ss, ss),
                  as = new As.l(1 / Math.max(Ps.x, 1e-6), 1 / Math.max(Ps.y, 1e-6), 1 / Math.max(Ps.z, 1e-6));
                vs = 1 / Math.max(as.x, as.y, as.z), Fs[0] = Math.exp(-as.x * vs), Fs[1] = Math.exp(-as.y * vs), Fs[2] = Math.exp(-as.z * vs)
              }
              const zs = (1 - qs.transmissionWeight) * qs.subsurfaceWeight,
                Xs = zs + qs.transmissionWeight,
                ds = 1 / Math.max(Xs, 1e-6),
                os = qs.transmissionWeight * ds,
                Bs = zs * ds,
                Os = gs.map(((ss, Ms) => ss * os + Fs[Ms] * Bs)),
                is = {
                  thicknessFactor: as,
                  thicknessTexture: Ys,
                  attenuationDistance: bs * os + vs * Bs,
                  attenuationColor: Os
                };
              Ms.extensions = Ms.extensions || {}, Ms.extensions[pY] = is
            }
          }
          ss(Ms)
        }))
      }
    }
    let KY = !1;

    function nY() {
      KY || (KY = !0, LP.RegisterExtension(pY, (ss => new HY(ss))))
    }
    nY();
    const IY = "KHR_materials_volume_scatter";
    class kY {
      constructor(ss) {
        this.name = IY, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, Ms, qs) {
        const Ps = [];
        return qs instanceof sq && (qs.transmissionWeight > 0 && qs.transmissionScatterTexture && Ps.push(qs.transmissionScatterTexture), qs.subsurfaceWeight > 0 && qs.subsurfaceColorTexture && Ps.push(qs.subsurfaceColorTexture)), Ps
      }
      _isExtensionEnabled(ss) {
        if (ss.unlit) return !1;
        const Ms = ss.transmissionWeight > 0 && !ss.geometryThinWalled && ss.transmissionDepth > 0 && !ss.transmissionScatter.equals(Ns.c.Black()),
          qs = ss.subsurfaceWeight > 0 && !ss.geometryThinWalled;
        return !(!Ms && !qs)
      }
      postExportMaterialAsync(ss, Ms, qs) {
        return new Promise((ss => {
          if (qs instanceof sq && this._isExtensionEnabled(qs)) {
            this._wasUsed = !0;
            let ss = As.l.Zero(),
              Ps = 0;
            if (qs.transmissionWeight > 0) {
              ss = function(ss) {
                const Ms = new As.l(Math.sqrt(1 - ss.x), Math.sqrt(1 - ss.y), Math.sqrt(1 - ss.z)),
                  qs = new As.l(1, 1, 1),
                  Ps = qs.subtract(Ms),
                  as = qs.subtract(new As.l(.139, .139, .139).multiplyInPlace(Ms)),
                  Ys = qs.add(new As.l(1.17, 1.17, 1.17).multiplyInPlace(Ms));
                return Ps.multiplyInPlace(as).divideInPlace(Ys)
              }(new As.l(qs.transmissionScatter.r, qs.transmissionScatter.g, qs.transmissionScatter.b)), Ps = qs.transmissionScatterAnisotropy
            }
            const as = As.l.Zero();
            let Ys = 0;
            qs.subsurfaceWeight > 0 && (as.set(qs.subsurfaceColor.r, qs.subsurfaceColor.g, qs.subsurfaceColor.b), Ys = qs.subsurfaceScatterAnisotropy);
            const bs = (1 - qs.transmissionWeight) * qs.subsurfaceWeight,
              gs = bs + qs.transmissionWeight,
              vs = 1 / Math.max(gs, 1e-6),
              Fs = qs.transmissionWeight * vs,
              zs = bs * vs,
              Xs = {
                multiscatterColorFactor: ss.multiplyByFloats(Fs, Fs, Fs).addInPlace(as.multiplyByFloats(zs, zs, zs)).mbs(),
                scatterAnisotropy: Ps * Fs + Ys * zs
              };
            if (qs.subsurfaceWeight > 0 && qs.subsurfaceColorTexture) {
              this._exporter._materialNeedsUVsSet.add(qs);
              const ss = this._exporter._materialExporter.getTextureInfo(qs.subsurfaceColorTexture);
              ss && (Xs.multiscatterColorTexture = ss)
            } else if (qs.transmissionWeight > 0 && qs.transmissionScatterTexture) {
              this._exporter._materialNeedsUVsSet.add(qs);
              const ss = this._exporter._materialExporter.getTextureInfo(qs.transmissionScatterTexture);
              ss && (Xs.multiscatterColorTexture = ss)
            }
            Ms.extensions = Ms.extensions || {}, Ms.extensions[IY] = Xs
          }
          ss(Ms)
        }))
      }
    }
    let xY = !1;

    function LY() {
      xY || (xY = !0, LP.RegisterExtension(IY, (ss => new kY(ss)), 101))
    }
    LY();
    const TY = "KHR_materials_diffuse_roughness";
    class lY {
      constructor(ss) {
        this.name = TY, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, Ms, qs) {
        const Ps = [];
        if (qs instanceof WM) {
          if (qs._baseDiffuseRoughness) return qs._baseDiffuseRoughnessTexture && Ps.push(qs._baseDiffuseRoughnessTexture), Ps
        } else if (qs instanceof sq && qs.baseDiffuseRoughness) return qs.baseDiffuseRoughnessTexture && Ps.push(qs.baseDiffuseRoughnessTexture), Ps;
        return []
      }
      postExportMaterialAsync(ss, Ms, qs) {
        return new Promise((ss => {
          let Ps = null,
            as = null;
          if (qs instanceof WM ? (Ps = qs._baseDiffuseRoughness, as = qs._baseDiffuseRoughnessTexture) : qs instanceof sq && (Ps = qs.baseDiffuseRoughness, as = qs.baseDiffuseRoughnessTexture), !Ps) return void ss(Ms);
          this._wasUsed = !0, Ms.extensions = Ms.extensions || {};
          const Ys = {
            diffuseRoughnessFactor: Ps,
            diffuseRoughnessTexture: this._exporter._materialExporter.getTextureInfo(as) ?? void 0
          };
          null !== Ys.diffuseRoughnessTexture && this._exporter._materialNeedsUVsSet.add(qs), Ms.extensions[TY] = Ys, ss(Ms)
        }))
      }
    }
    let AY = !1;

    function fY() {
      AY || (AY = !0, LP.RegisterExtension(TY, (ss => new lY(ss))))
    }
    fY();
    const RY = "KHR_materials_openpbr";
    class yY {
      constructor() {
        this.name = RY, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportMaterialAsync(ss, Ms, qs) {
        return new Promise((ss => {
          qs instanceof sq && (this._wasUsed = !0, Ms.extensions = Ms.extensions || {}, Ms.extensions[RY] = {}), ss(Ms)
        }))
      }
    }
    let CY = !1;

    function eY() {
      CY || (CY = !0, LP.RegisterExtension(RY, (() => new yY)))
    }
    eY();
    const hY = "KHR_texture_transform";
    class NY {
      constructor() {
        this.name = hY, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportTexture(ss, Ms, qs) {
        if (qs.kN() || cM.j.Warn(`${ss}: "scene" is not defined for Babylon texture ${qs.name}!`), (0 !== qs.uAng || 0 !== qs.vAng) && (cM.j.Warn(`${ss}: Texture ${qs.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== qs.uRotationCenter || 0 !== qs.vRotationCenter)) return;
        const Ps = {};
        let as = !1;
        if (0 === qs.uOffset && 0 === qs.vOffset || (Ps.offset = [qs.uOffset, qs.vOffset], as = !0), 1 === qs.uScale && 1 === qs.vScale || (Ps.scale = [qs.uScale, qs.vScale], as = !0), 0 !== qs.wAng) {
          if (0 !== qs.uRotationCenter || 0 !== qs.vRotationCenter) {
            if (qs.homogeneousRotationInUVTransform && qs.uScale !== qs.vScale) return void cM.j.Warn(`${ss}: Texture ${qs.name} with homogenousRotationInUVTransform, non-uniform scaling, and non-zero rotation cannot be exported with ${hY}.`);
            cM.j.Warn(`${ss}: Texture ${qs.name} with non-origin rotation center will be exported using an adjusted offset with ${hY}.`), Ps.offset = function(ss) {
              const {
                uOffset: Ms,
                vOffset: qs,
                uRotationCenter: Ps,
                vRotationCenter: as,
                uScale: Ys,
                vScale: bs,
                wAng: gs
              } = ss, vs = Math.cos(gs), Fs = Math.sin(gs), zs = Ps * Ys, Xs = as * bs;
              return [Ms + (zs * (1 - vs) + Xs * Fs), qs + (Xs * (1 - vs) - zs * Fs)]
            }(qs)
          }
          Ps.rotation = -qs.wAng, as = !0
        }
        0 !== qs.coordinatesIndex && (Ps.texCoord = qs.coordinatesIndex, as = !0), as && (this._wasUsed = !0, Ms.extensions || (Ms.extensions = {}), Ms.extensions[hY] = Ps)
      }
    }
    let uY = !1;

    function VY() {
      uY || (uY = !0, LP.RegisterExtension(hY, (() => new NY)))
    }
    VY();
    var wY = qs(43580);
    const rY = "KHR_texture_basisu";
    class jY {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(ss) {
        this.name = rY, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      postExportTexture(ss, Ms) {
        const qs = this._exporter._textures[Ms.index],
          Ps = qs.source;
        if (void 0 === Ps) return;
        const as = this._exporter._images[Ps];
        "image/ktx2" === (as.mimeType || (0, wY.i)(as.uri)) && (qs.source = void 0, qs.extensions || (qs.extensions = {}), qs.extensions[rY] = {
          source: Ps
        }, this._wasUsed = !0)
      }
    }
    let mY = !1;

    function sb() {
      mY || (mY = !0, LP.RegisterExtension(rY, (ss => new jY(ss))))
    }
    sb();
    const Mb = "EXT_texture_webp";
    class qb {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(ss) {
        this.name = Mb, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      postExportTexture(ss, Ms) {
        const qs = this._exporter._textures[Ms.index],
          Ps = qs.source;
        if (void 0 === Ps) return;
        const as = this._exporter._images[Ps];
        "image/webp" === (as.mimeType || (0, wY.i)(as.uri)) && (qs.source = void 0, qs.extensions || (qs.extensions = {}), qs.extensions[Mb] = {
          source: Ps
        }, this._wasUsed = !0)
      }
    }
    let Pb = !1;

    function ab() {
      Pb || (Pb = !0, LP.RegisterExtension(Mb, (ss => new qb(ss))))
    }
    ab();
    const Yb = "EXT_texture_avif";
    class bb {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(ss) {
        this.name = Yb, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      postExportTexture(ss, Ms) {
        const qs = this._exporter._textures[Ms.index],
          Ps = qs.source;
        if (void 0 === Ps) return;
        const as = this._exporter._images[Ps];
        "image/avif" === (as.mimeType || (0, wY.i)(as.uri)) && (qs.source = void 0, qs.extensions || (qs.extensions = {}), qs.extensions[Yb] = {
          source: Ps
        }, this._wasUsed = !0)
      }
    }
    let gb = !1;

    function vb() {
      gb || (gb = !0, LP.RegisterExtension(Yb, (ss => new bb(ss))))
    }
    vb();
    class Fb {
      static CreateSTL(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
          as = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Ys = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          bs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          gs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          vs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        const Fs = function(ss, Ms, qs) {
            const as = [3 * ss[qs], 3 * ss[qs + 1], 3 * ss[qs + 2]],
              Ys = [new Ps.uB(Ms[as[0]], Ms[as[0] + 2], Ms[as[0] + 1]), new Ps.uB(Ms[as[1]], Ms[as[1] + 2], Ms[as[1] + 1]), new Ps.uB(Ms[as[2]], Ms[as[2] + 2], Ms[as[2] + 1])],
              bs = Ys[0].subtract(Ys[1]),
              gs = Ys[2].subtract(Ys[1]);
            return {
              v: Ys,
              n: Ps.uB.Cross(gs, bs).normalize()
            }
          },
          Xs = function(ss, Ms, qs, Ps) {
            return Ms = ds(ss, Ms, qs.x, Ps), Ms = ds(ss, Ms, qs.y, Ps), ds(ss, Ms, qs.z, Ps)
          },
          ds = function(ss, Ms, qs, Ps) {
            return ss.setFloat32(Ms, qs, Ps), Ms + 4
          },
          Bs = function(ss) {
            if (gs) {
              let Ms = ss;
              ss instanceof os.d && (Ms = ss.Szs);
              const qs = Ms.getVerticesData(zs.i.PositionKind, !0, !0);
              if (!qs) return [];
              const as = Ps.uB.Zero();
              let Ys;
              for (Ys = 0; Ys < qs.length; Ys += 3) Ps.uB.TransformCoordinatesFromFloatsToRef(qs[Ys], qs[Ys + 1], qs[Ys + 2], ss.computeWorldMatrix(!0), as).toArray(qs, Ys);
              return qs
            }
            return ss.getVerticesData(zs.i.PositionKind) || []
          };
        gs && (bs = !0);
        let Os = "",
          is = 0,
          Ds = 0;
        if (as) {
          for (let qs = 0; qs < ss.length; qs++) {
            const Ms = ss[qs].Mgs();
            is += Ms ? Ms.length / 3 : 0
          }
          const Ms = new ArrayBuffer(84 + 50 * is);
          Os = new DataView(Ms), Ds += 80, Os.setUint32(Ds, is, Ys), Ds += 4
        } else vs || (Os = "solid stlmesh\r\n");
        for (let Ps = 0; Ps < ss.length; Ps++) {
          const Ms = ss[Ps];
          !as && vs && (Os += "solid " + Ms.name + "\r\n"), !bs && Ms instanceof XP.e && Ms.bakeCurrentTransformIntoVertices();
          const qs = Bs(Ms),
            gs = Ms.Mgs() || [];
          for (let ss = 0; ss < gs.length; ss += 3) {
            const Ms = Fs(gs, qs, ss);
            as ? (Ds = Xs(Os, Ds, Ms.n, Ys), Ds = Xs(Os, Ds, Ms.v[0], Ys), Ds = Xs(Os, Ds, Ms.v[1], Ys), Ds = Xs(Os, Ds, Ms.v[2], Ys), Ds += 2) : (Os += "\tfacet normal " + Ms.n.x + " " + Ms.n.y + " " + Ms.n.z + "\r\n", Os += "\t\touter loop\r\n", Os += "\t\t\tvertex " + Ms.v[0].x + " " + Ms.v[0].y + " " + Ms.v[0].z + "\r\n", Os += "\t\t\tvertex " + Ms.v[1].x + " " + Ms.v[1].y + " " + Ms.v[1].z + "\r\n", Os += "\t\t\tvertex " + Ms.v[2].x + " " + Ms.v[2].y + " " + Ms.v[2].z + "\r\n", Os += "\t\tendloop\r\n", Os += "\tendfacet\r\n")
          }!as && vs && (Os += "endsolid " + name + "\r\n")
        }
        if (as || vs || (Os += "endsolid stlmesh"), Ms) {
          const ss = document.createElement("a"),
            Ms = new Blob([Os], {
              type: "application/octet-stream"
            });
          ss.href = window.URL.createObjectURL(Ms), ss.download = qs + ".stl", ss.click()
        }
        return Os
      }
    }

    function zb(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
        Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const as = [];
      for (let Ys = 0; Ys < ss.length / qs; Ys++) {
        const bs = ss[Ys * qs] * (Ps ? -1 : 1),
          gs = ss[Ys * qs + 1],
          vs = ss[Ys * qs + 2];
        as.push(`(${bs.toPrecision(Ms.precision)}, ${gs.toPrecision(Ms.precision)}, ${vs.toPrecision(Ms.precision)})`)
      }
      return as.join(", ")
    }

    function Xb(ss, Ms) {
      const qs = [];
      for (let Ps = 0; Ps < ss.length / 2; Ps++) {
        const as = ss[2 * Ps],
          Ys = ss[2 * Ps + 1];
        qs.push(`(${as.toPrecision(Ms.precision)}, ${(1-Ys).toPrecision(Ms.precision)})`)
      }
      return qs.join(", ")
    }

    function db(ss, Ms, qs, Ps) {
      const as = ss.getVerticesData(zs.i.PositionKind),
        Ys = ss.getVerticesData(zs.i.NormalKind);
      if (as && Ys) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${qs}"\n\t\tint[] faceVertexCounts = [${function(ss){const Ms=ss.Mgs()?.length?ss.getTotalIndices():ss.getTotalVertices();return Array(Ms/3).fill(3).join(", ")}(ss)}]\n\t\tint[] faceVertexIndices = [${function(ss){const Ms=ss.Mgs(),qs=Ms?.length??ss.getTotalVertices(),Ps=[];if(null!==Ms)for(let as=0;as<qs;as++)Ps.push(Ms[as]);else for(let as=0;as<qs;as++)Ps.push(as);return Ps.join(", ")}(ss)}]\n\t\tnormal3f[] normals = [${zb(Ys,Ms,void 0,Ps)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)\n\t\tpoint3f[] points = [${zb(as,Ms,void 0,Ps)}]\n        ${function(ss,Ms){let qs="";for(let as=0;as<4;as++){const Ps=as>0?as:"",Ys=ss.getVerticesData(zs.i.UVKind+(Ps?Ps+1:""));Ys&&(qs+=`\n\t\ttexCoord2f[] primvars:st${Ps} = [${Xb(Ys,Ms)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)`)}const Ps=ss.getVerticesData(zs.i.ColorKind);return Ps&&(qs+=`\
      n\ tcolor3f[] primvars: displayColor = [$ {
        zb(Ps, Ms, Ps.length / ss.getTotalVertices())
      }](\n\ t\ tinterpolation = "vertex"\
        n\ t\ t)`),qs}(ss,Ms)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
    }

    function ob(ss, Ms, qs, Ps) {
      return `\n        def "Geometry"\n        {\n        ${db(ss,Ms,qs,Ps)}\n        }\n        `
    }

    function Bb(ss) {
      let Ms = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      return Ms += ss, fflate.strToU8(Ms)
    }

    function Ob(ss) {
      const Ms = ss.m;
      return `( ${Jb(Ms,0)}, ${Jb(Ms,4)}, ${Jb(Ms,8)}, ${Jb(Ms,12)} )`
    }

    function Jb(ss, Ms) {
      return `(${ss[Ms+0]}, ${ss[Ms+1]}, ${ss[Ms+2]}, ${ss[Ms+3]})`
    }

    function ib(ss, Ms) {
      const qs = "Object_" + ss.uniqueId,
        Ps = Ob(Ms);
      return `def Xform "${qs}" (\n\tprepend references = @./geometries/Geometry_${ss.geometry.uniqueId}.usda@</Geometry>\n\tprepend apiSchemas = ["MaterialBindingAPI"]\n)\n{\n\tmatrix4d xformOp:transform = ${Ps}\n\tuniform token[] xformOpOrder = ["xformOp:transform"]\t\n\n    rel material:binding = </Root/Materials/Material_${ss.material.uniqueId}>\n}\n\n`
    }

    function Db(ss) {
      switch (ss) {
        case Ws.b.TEXTURE_CLAMP_ADDRESSMODE:
          return "clamp";
        case Ws.b.TEXTURE_MIRROR_ADDRESSMODE:
          return "mirror";
        case Ws.b.TEXTURE_WRAP_ADDRESSMODE:
        default:
          return "repeat"
      }
    }

    function tb(ss) {
      return `(${ss.x}, ${ss.y})`
    }

    function Gb(ss) {
      return `(${ss.r}, ${ss.g}, ${ss.b})`
    }

    function Zb(ss) {
      return "image/jpeg" === ss || "image/png" === ss
    }

    function Ub(ss, Ms, qs, as, Ys, bs) {
      const gs = ss.getInternalTexture().uniqueId + "_" + ss.invertY,
        Fs = ss.mimeType || (0, vs.d)(ss.getInternalTexture()?.url ?? ""),
        zs = Zb(Fs) ? Fs : "image/png",
        Xs = "image/jpeg" === zs ? "jpg" : "png";
      Ys[gs] = {
        texture: ss,
        mimeType: zs,
        ext: Xs
      };
      const ds = ss.coordinatesIndex > 0 ? "st" + ss.coordinatesIndex : "st",
        os = new Ps.Vector2(ss.uScale, ss.vScale),
        Bs = new Ps.Vector2(ss.uOffset, ss.vOffset),
        Os = ss.wAng,
        is = Math.sin(Os),
        Ds = Math.cos(Os);
      return Bs.y = 1 - Bs.y - os.y, Bs.x += is * os.x, Bs.y += (1 - Ds) * os.y, `\n    def Shader "PrimvarReader_${qs}"\n    {\n        uniform token info:id = "UsdPrimvarReader_float2"\n        float2 inputs:fallback = (0.0, 0.0)\n        token inputs:varname = "${ds}"\n        float2 outputs:result\n    }\n\n    def Shader "Transform2d_${qs}"\n    {\n        uniform token info:id = "UsdTransform2d"\n        token inputs:in.connect = </Root/Materials/Material_${Ms.uniqueId}/PrimvarReader_${qs}.outputs:result>\n        float inputs:rotation = ${(Os*(180/Math.PI)).toFixed(bs.precision)}\n        float2 inputs:scale = ${tb(os)}\n        float2 inputs:translation = ${tb(Bs)}\n        float2 outputs:result\n    }\n\n    def Shader "Texture_${ss.uniqueId}_${qs}"\n    {\n        uniform token info:id = "UsdUVTexture"\n        asset inputs:file = @textures/Texture_${gs}.${Xs}@\n        float2 inputs:st.connect = </Root/Materials/Material_${Ms.uniqueId}/Transform2d_${qs}.outputs:result>\n        ${as?"float4 inputs:scale = "+function(ss){return`(${ss.r}, ${ss.g}, ${ss.b}, 1.0)`}(as):""}\n        token inputs:sourceColorSpace = "${ss.gammaSpace?"sRGB":"raw"}"\n        token inputs:wrapS = "${Db(ss.wrapU)}"\n        token inputs:wrapT = "${Db(ss.wrapV)}"\n        float outputs:r\n        float outputs:g\n        float outputs:b\n        float3 outputs:rgb\n        ${Ms.needAlphaBlending()||Ms.needAlphaTesting()?"float outputs:a":""}\n    }`
    }

    function Qb(ss, Ms, qs) {
      const Ps = "\t\t\t",
        as = [],
        Ys = [],
        {
          diffuseMap: bs,
          diffuse: gs,
          alphaCutOff: vs,
          emissiveMap: Fs,
          emissive: zs,
          normalMap: Xs,
          roughnessMap: ds,
          roughnessChannel: os,
          roughness: Bs,
          metalnessMap: Os,
          metalnessChannel: Ds,
          metalness: ts,
          aoMap: Gs,
          aoMapChannel: Zs,
          aoMapIntensity: Us,
          alphaMap: Qs,
          ior: Ws,
          clearCoatEnabled: Es,
          clearCoat: cs,
          clearCoatMap: Ss,
          clearCoatRoughness: ps,
          clearCoatRoughnessMap: Hs
        } = function(ss) {
          const Ms = {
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
          return ss instanceof gP.StandardMaterial ? {
            ...Ms,
            diffuseMap: ss.diffuseTexture,
            diffuse: ss.diffuseColor,
            alphaCutOff: ss.alphaCutOff,
            emissiveMap: ss.emissiveTexture,
            emissive: ss.emissiveColor,
            roughness: 1,
            alphaMap: ss.opacityTexture
          } : ss instanceof WM ? {
            ...Ms,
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
          } : Ms
        }(ss);
      return null !== bs ? (as.push(`${Ps}color3f inputs:diffuseColor.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${bs.uniqueId}_diffuse.outputs:rgb>`), ss.needAlphaBlending() ? as.push(`${Ps}float inputs:opacity.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${bs.uniqueId}_diffuse.outputs:a>`) : ss.needAlphaTesting() && (as.push(`${Ps}float inputs:opacity.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${bs.uniqueId}_diffuse.outputs:a>`), as.push(`${Ps}float inputs:opacityThreshold = ${vs}`)), Ys.push(Ub(bs, ss, "diffuse", gs, Ms, qs))) : as.push(`${Ps}color3f inputs:diffuseColor = ${Gb(gs||is.Color3.White())}`), null !== Fs ? (as.push(`${Ps}color3f inputs:emissiveColor.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Fs.uniqueId}_emissive.outputs:rgb>`), Ys.push(Ub(Fs, ss, "emissive", zs, Ms, qs))) : zs && zs.toLuminance() > 0 && as.push(`${Ps}color3f inputs:emissiveColor = ${Gb(zs)}`), null !== Xs && (as.push(`${Ps}normal3f inputs:normal.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Xs.uniqueId}_normal.outputs:rgb>`), Ys.push(Ub(Xs, ss, "normal", null, Ms, qs))), null !== Gs && (as.push(`${Ps}float inputs:occlusion.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Gs.uniqueId}_occlusion.outputs:${Zs}>`), Ys.push(Ub(Gs, ss, "occlusion", new is.Color3(Us, Us, Us), Ms, qs))), null !== ds ? (as.push(`${Ps}float inputs:roughness.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${ds.uniqueId}_roughness.outputs:${os}>`), Ys.push(Ub(ds, ss, "roughness", new is.Color3(Bs, Bs, Bs), Ms, qs))) : as.push(`${Ps}float inputs:roughness = ${Bs}`), null !== Os ? (as.push(`${Ps}float inputs:metallic.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Os.uniqueId}_metallic.outputs:${Ds}>`), Ys.push(Ub(Os, ss, "metallic", new is.Color3(ts, ts, ts), Ms, qs))) : as.push(`${Ps}float inputs:metallic = ${ts}`), null !== Qs ? (as.push(`${Ps}float inputs:opacity.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Qs.uniqueId}_opacity.outputs:r>`), as.push(`${Ps}float inputs:opacityThreshold = 0.0001`), Ys.push(Ub(Qs, ss, "opacity", null, Ms, qs))) : as.push(`${Ps}float inputs:opacity = ${ss.alpha}`), Es && (null !== Ss ? (as.push(`${Ps}float inputs:clearcoat.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Ss.uniqueId}_clearcoat.outputs:r>`), Ys.push(Ub(Ss, ss, "clearcoat", new is.Color3(cs, cs, cs), Ms, qs))) : as.push(`${Ps}float inputs:clearcoat = ${cs}`), null !== Hs ? (as.push(`${Ps}float inputs:clearcoatRoughness.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Hs.uniqueId}_clearcoatRoughness.outputs:g>`), Ys.push(Ub(Hs, ss, "clearcoatRoughness", new is.Color3(ps, ps, ps), Ms, qs))) : as.push(`${Ps}float inputs:clearcoatRoughness = ${ps}`)), as.push(`${Ps}float inputs:ior = ${Ws}`), `\n\tdef Material "Material_${ss.uniqueId}"\n\t{\n\t\tdef Shader "PreviewSurface"\n\t\t{\n\t\t\tuniform token info:id = "UsdPreviewSurface"\n${as.join("\n")}\n\t\t\tint inputs:useSpecularWorkflow = 0\n\t\t\ttoken outputs:surface\n\t\t}\n\n\t\ttoken outputs:surface.connect = </Root/Materials/Material_${ss.uniqueId}/PreviewSurface.outputs:surface>\n\n${Ys.join("\n")}\n\n\t}\n`
    }

    function Wb(ss) {
      ss.computeWorldMatrix(!0);
      const Ms = ss.getWorldMatrix().clone(),
        qs = ss.kN().useRightHandedSystem;
      let Ps = ss.material?._getEffectiveOrientation(ss) ?? ss.sideOrientation,
        bs = !qs,
        gs = ss.parent;
      for (; gs;) {
        if (Tq(gs, qs) && null === gs.parent) {
          qs || (Ms.multiplyToRef(gs.getWorldMatrix().invert(), Ms), Ps = Ps === Ys.b.ClockWiseSideOrientation ? Ys.b.CounterClockWiseSideOrientation : Ys.b.ClockWiseSideOrientation), bs = !1;
          break
        }
        gs = gs.parent
      }
      return Ms.determinant() < 0 && as.Tools.Warn(`Mesh ${ss.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
        matrix: Ms,
        windingOrder: Ps === Ys.b.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
        convertToRightHanded: bs
      }
    }
    async function Eb(ss, Ms, qs) {
      const Ys = {
        fflateUrl: "https://unpkg.com/fflate@0.8.2",
        includeAnchoringProperties: !0,
        anchoringType: "plane",
        planeAnchoringAlignment: "horizontal",
        modelFileName: "model.usda",
        precision: 5,
        exportCamera: !1,
        cameraSensorWidth: 35,
        ...Ms
      };
      "undefined" === typeof fflate && await as.Tools.LoadScriptAsync(Ys.fflateUrl);
      const bs = {};
      bs[Ys.modelFileName] = null;
      let gs = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      gs += function(ss) {
        return `def Xform "Root"\n    {\n        def Scope "Scenes" (\n            kind = "sceneLibrary"\n        )\n        {\n            def Xform "Scene" (\n                customData = {\n                    bool preliminary_collidesWithEnvironment = 0\n                    string sceneName = "Scene"\n                }\n                sceneName = "Scene"\n            )\n            {${!0===ss.includeAnchoringProperties?`\n\t\ttoken preliminary:anchoring:type = "${ss.anchoringType}"\n\t\ttoken preliminary:planeAnchoring:alignment = "${ss.planeAnchoringAlignment}"`:""}\n            `
      }(Ys);
      const vs = {};
      for (const Ps of ss.meshes) {
        if (0 === Ps.getTotalVertices()) continue;
        const ss = Ps,
          Ms = ss.geometry,
          Fs = ss.material;
        if (!Fs || !Ms || qs && !qs(ss)) continue;
        if (-1 !== ["StandardMaterial", "PBRMaterial", "PBRMetallicRoughnessMaterial"].indexOf(Fs.getClassName())) {
          const qs = "geometries/Geometry_" + Ms.uniqueId + ".usda",
            {
              matrix: Ps,
              windingOrder: as,
              convertToRightHanded: zs
            } = Wb(ss);
          if (!(qs in bs)) {
            const ss = ob(Ms, Ys, as, zs);
            bs[qs] = Bb(ss)
          }
          Fs.uniqueId in vs || (vs[Fs.uniqueId] = Fs), gs += ib(ss, Ps)
        } else as.Tools.Warn("USDZExportAsync does not support this material type: " + Fs.getClassName())
      }
      ss.activeCamera && Ys.exportCamera && (gs += function(ss, Ms) {
        const qs = "Camera_" + ss.uniqueId,
          as = Ob(Ps.Matrix.RotationY(Math.PI).multiply(ss.getWorldMatrix()));
        if (ss.mode === Ws.b.ORTHOGRAPHIC_CAMERA) return `def Camera "${qs}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${as}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${ss.minZ.toPrecision(Ms.precision)}, ${ss.maxZ.toPrecision(Ms.precision)})\n\t\t\tfloat horizontalAperture = ${(10*(Math.abs(ss.orthoLeft||1)+Math.abs(ss.orthoRight||1))).toPrecision(Ms.precision)}\n\t\t\tfloat verticalAperture = ${(10*(Math.abs(ss.orthoTop||1)+Math.abs(ss.orthoBottom||1))).toPrecision(Ms.precision)}\n\t\t\ttoken projection = "orthographic"\n\t\t}\n\t\n\t`;
        {
          const Ps = ss.hB().getAspectRatio(ss),
            Ys = Ms.cameraSensorWidth || 35;
          return `def Camera "${qs}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${as}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${ss.minZ.toPrecision(Ms.precision)}, ${ss.maxZ.toPrecision(Ms.precision)})\n\t\t\tfloat focalLength = ${(Ys/(2*Math.tan(.5*ss.fov))).toPrecision(Ms.precision)}\n            token projection = "perspective"\n\t\t\tfloat horizontalAperture = ${(Ys*Ps).toPrecision(Ms.precision)}\n\t\t\tfloat verticalAperture = ${(Ys/Ps).toPrecision(Ms.precision)}            \n\t\t}\n\t\n\t`
        }
      }(ss.activeCamera, Ys)), gs += "\n            }\n        }";
      const Fs = {};
      gs += function(ss, Ms, qs) {
        const Ps = [];
        for (const as in ss) {
          const Ys = ss[as];
          Ps.push(Qb(Ys, Ms, qs))
        }
        return `\n    def "Materials"\n{\n${Ps.join("")}\n}\n\n`
      }(vs, Fs, Ys), gs += "\n    }", bs[Ys.modelFileName] = fflate.strToU8(gs);
      for (const Ps in Fs) {
        const {
          texture: ss,
          ext: Ms,
          mimeType: qs
        } = Fs[Ps], as = await tq(ss);
        if (as && Zb(as.mimeType) && as.mimeType === qs) bs[`textures/Texture_${Ps}.${Ms}`] = new Uint8Array(as.data);
        else {
          const as = ss.getSize(),
            Ys = await (0, Zs.h)(ss),
            gs = await Es.DumpTools.DumpDataAsync(as.width, as.height, Ys, qs, void 0, !1, !0);
          bs[`textures/Texture_${Ps}.${Ms}`] = new Uint8Array(gs).slice()
        }
      }
      let zs = 0;
      for (const Ps in bs) {
        const ss = bs[Ps];
        if (!ss) continue;
        zs += 34 + Ps.length;
        const Ms = 63 & zs;
        if (4 !== Ms) {
          const qs = new Uint8Array(64 - Ms);
          bs[Ps] = [ss, {
            extra: {
              12345: qs
            }
          }]
        }
        zs = ss.length
      }
      return fflate.zipSync(bs, {
        level: 0
      })
    }
    var cb = qs(44583);
    class Sb {
      static Export(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          qs = arguments.length > 2 ? arguments[2] : void 0;
        if (!ss || 0 === ss.bones.length) throw new Error("Invalid or empty skeleton provided");
        let Ps = Ms;
        Ms && 0 !== Ms.length || (Ps = ss.animations.map((ss => ss.name)));
        let as = null;
        for (const Fs of Ps) {
          const Ms = ss.getAnimationRange(Fs);
          Ms && (as = as ? new cb.c("animation-range", Math.min(as.from, Ms.from), Math.max(as.to, Ms.to)) : Ms)
        }
        if (!as && (ss.animations.length > 0 && (as = ss.getAnimationRange(ss.animations[0].name)), !as)) throw new Error("No animation range found in skeleton");
        const Ys = qs || 1 / (ss.animations[0]?.framePerSecond || 30),
          bs = this._BuildBoneHierarchy(ss, Ps);
        let gs = 0;
        for (const Fs of bs) Fs.positionKeys.length > 0 && (gs = Math.max(gs, Fs.positionKeys.length)), Fs.rotationKeys.length > 0 && (gs = Math.max(gs, Fs.rotationKeys.length));
        0 === gs && (gs = Math.floor((as.to - as.from) / Ys) + 1);
        let vs = "";
        return vs += "HIERARCHY\n", vs += this._ExportHierarchy(bs, 0), vs += "MOTION\n", vs += `Frames: ${gs}\n`, vs += `Frame Time: ${Ys.toFixed(6)}\n`, vs += this._ExportMotionData(bs, gs, 0, Ps), vs
      }
      static _BuildBoneHierarchy(ss, Ms) {
        const qs = new Map,
          Ps = [];
        for (const as of ss.bones) {
          const ss = {
            bone: as,
            children: [],
            hasPositionChannels: !1,
            hasRotationChannels: !1,
            positionKeys: [],
            rotationKeys: []
          };
          qs.set(as, ss)
        }
        for (const as of ss.bones) {
          const ss = qs.get(as);
          if (as.animations.length > 0)
            for (const qs of as.animations) Ms.includes(qs.name) && ("position" === qs.targetProperty ? (ss.hasPositionChannels = !0, ss.positionKeys.push(...qs.getKeys())) : "rotationQuaternion" === qs.targetProperty && (ss.hasRotationChannels = !0, ss.rotationKeys.push(...qs.getKeys())));
          if (as.getParent()) {
            const Ms = qs.get(as.getParent());
            Ms && Ms.children.push(ss)
          } else Ps.push(ss)
        }
        return Ps
      }
      static _ExportHierarchy(ss, Ms) {
        let qs = "";
        const Ps = "    ".repeat(Ms);
        for (const as of ss) {
          const ss = as.bone;
          if (this._IsEndSite(as)) {
            qs += `${Ps}End Site\n`, qs += `${Ps}{\n`;
            const Ms = this._GetBoneOffset(ss);
            qs += `${Ps}    OFFSET ${Ms.x.toFixed(6)} ${Ms.y.toFixed(6)} ${Ms.z.toFixed(6)}\n`, qs += `${Ps}}\n`
          } else {
            qs += `${0===Ms?"ROOT":`${Ps}JOINT`} ${ss.name}\n`, qs += `${Ps}{\n`;
            const Ys = this._GetBoneOffset(ss);
            qs += `${Ps}    OFFSET ${Ys.x.toFixed(6)} ${Ys.y.toFixed(6)} ${Ys.z.toFixed(6)}\n`;
            const bs = [];
            as.hasPositionChannels && bs.push("Xposition", "Yposition", "Zposition"), as.hasRotationChannels && bs.push("Zrotation", "Xrotation", "Yrotation"), bs.length > 0 && (qs += `${Ps}    CHANNELS ${bs.length} ${bs.join(" ")}\n`), as.children.length > 0 && (qs += this._ExportHierarchy(as.children, Ms + 1)), qs += `${Ps}}\n`
          }
        }
        return qs
      }
      static _IsEndSite(ss) {
        return 0 === ss.children.length
      }
      static _GetBoneOffset(ss) {
        try {
          if (!ss.getParent()) return ss.getRestMatrix().getTranslation();
          return ss.getLocalMatrix().getTranslation()
        } catch (Ms) {
          return Ps.uB.Zero()
        }
      }
      static _ExportMotionData(ss, Ms, qs, Ps) {
        let as = "";
        for (let Ys = 0; Ys < Ms; Ys++) {
          const Ms = [];
          this._CollectFrameValues(ss, Ys + qs, Ms, Ps), as += Ms.map((ss => ss.toFixed(6))).join(" ") + "\n"
        }
        return as
      }
      static _CollectFrameValues(ss, Ms, qs, Ps) {
        for (const as of ss)
          if (!this._IsEndSite(as)) {
            if (as.hasPositionChannels) {
              const ss = this._GetPositionAtFrameIndex(as.positionKeys, Ms);
              qs.push(ss.x, ss.y, ss.z)
            }
            if (as.hasRotationChannels) {
              const ss = this._GetRotationAtFrameIndex(as.rotationKeys, Ms),
                Ps = this._QuaternionToEuler(ss);
              qs.push(Ps.z, Ps.x, Ps.y)
            }
            as.children.length > 0 && this._CollectFrameValues(as.children, Ms, qs, Ps)
          }
      }
      static _GetPositionAtFrameIndex(ss, Ms) {
        if (0 === ss.length) return Ps.uB.Zero();
        return ss[Math.max(0, Math.min(Ms, ss.length - 1))].value.clone()
      }
      static _GetRotationAtFrameIndex(ss, Ms) {
        if (0 === ss.length) return Ps.Quaternion.Identity();
        return ss[Math.max(0, Math.min(Ms, ss.length - 1))].value.clone()
      }
      static _QuaternionToEuler(ss) {
        const Ms = new Ps.Matrix;
        ss.toRotationMatrix(Ms);
        const qs = Ms.m;
        let Ys, bs, gs;
        const vs = Math.sqrt(qs[0] * qs[0] + qs[1] * qs[1]);
        return vs > xq.c ? (Ys = Math.atan2(qs[6], qs[10]), bs = Math.atan2(-qs[2], vs), gs = Math.atan2(qs[1], qs[0])) : (Ys = Math.atan2(-qs[9], qs[5]), bs = Math.atan2(-qs[2], vs), gs = 0), new Ps.uB(as.Tools.ToDegrees(Ys), as.Tools.ToDegrees(bs), as.Tools.ToDegrees(gs))
      }
    }

    function pb(ss) {
      return "string" === typeof ss?.name
    }
    const Hb = Symbol("__xml:meta$__"),
      Kb = Symbol("__xml:name$__");

    function nb(ss, Ms) {
      Object.prototype.hasOwnProperty.call(ss.metadata, Hb) || (ss.metadata[Hb] = []), ss.metadata[Hb].push(Ms)
    }

    function Ib(ss) {
      return (Ms, qs) => {
        Ms[Kb] = ss
      }
    }

    function kb() {
      return (ss, Ms) => nb(Ms, {
        kind: "none",
        prop: String(Ms.name),
        ignore: !0
      })
    }

    function xb(ss) {
      return (Ms, qs) => nb(qs, {
        kind: "attr",
        prop: String(qs.name),
        ...ss
      })
    }

    function Lb(ss) {
      return (Ms, qs) => nb(qs, {
        kind: "elem",
        prop: String(qs.name),
        ...ss
      })
    }

    function Tb(ss) {
      const Ms = "function" === typeof ss ? ss : ss?.constructor,
        qs = Ms?.[Symbol.metadata];
      if (!qs) return [];
      const Ps = [];
      let as = qs;
      for (; as;) Object.prototype.hasOwnProperty.call(as, Hb) && Ps.push(...as[Hb]), as = Object.getPrototypeOf(as);
      return Ps
    }

    function lb(ss) {
      const Ms = ss?.constructor?.[Kb];
      return Ms || void 0
    }

    function Ab(ss) {
      return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(ss)
    }

    function fb(ss) {
      if (pb(ss)) return ss;
      const Ms = (ss ?? "").trim();
      if (!Ms) return {
        name: ""
      };
      const qs = Ms.indexOf(":");
      if (-1 === qs) return {
        name: Ms
      };
      if (-1 !== Ms.indexOf(":", qs + 1)) return {
        name: Ms
      };
      const Ps = Ms.slice(0, qs),
        as = Ms.slice(qs + 1);
      return Ab(Ps) && Ab(as) ? {
        ns: Ps,
        name: as
      } : {
        name: Ms
      }
    }

    function Rb(ss, Ms) {
      return Ms ? `${Ms}:${ss}` : ss
    }
    const yb = Object.freeze({
        eps: 1e-6,
        maxDecimalsCap: 15,
        trimTrailingZeros: !0,
        allowScientific: !1,
        snapNearZero: !0
      }),
      Cb = Object.freeze({
        number: yb
      });

    function eb(ss) {
      const Ms = ss?.eps ?? yb.eps;
      return {
        eps: Ms,
        maxDecimalsCap: ss?.maxDecimalsCap ?? yb.maxDecimalsCap,
        trimTrailingZeros: ss?.trimTrailingZeros ?? yb.trimTrailingZeros,
        fixedDecimals: ss?.fixedDecimals,
        allowScientific: ss?.allowScientific ?? yb.allowScientific,
        snapNearZero: ss?.snapNearZero ?? yb.snapNearZero,
        zeroThreshold: ss?.zeroThreshold ?? Ms,
        perAttributeEps: ss?.perAttributeEps
      }
    }

    function hb(ss) {
      return {
        number: eb(ss?.number)
      }
    }
    class Nb {
      constructor(ss) {
        if (this.o = ss, this._o = ss.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
      }
      toString(ss) {
        if (!Number.isFinite(ss)) throw new Error(`Cannot format non-finite number: ${ss}`);
        const Ms = this._o,
          qs = this._clampInt(Ms.maxDecimalsCap ?? 15, 0, 20),
          Ps = Ms.trimTrailingZeros ?? !0,
          as = Ms.snapNearZero ?? !0,
          Ys = Ms.zeroThreshold ?? Ms.eps,
          bs = 1 / Ms.eps;
        let gs, vs = Math.round(ss * bs) / bs;
        if (Object.is(vs, -0) && (vs = 0), as && Math.abs(vs) <= Ys && (vs = 0), gs = void 0 !== Ms.fixedDecimals ? this._clampInt(Ms.fixedDecimals, 0, qs) : this._clampInt(Math.ceil(-Math.log10(Ms.eps)), 0, qs), Ms.allowScientific, 0 === gs) return String(Math.trunc(vs));
        let Fs = vs.toFixed(gs);
        if (Ps && void 0 === Ms.fixedDecimals && (Fs = Fs.replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "").replace(/\.$/, "")), /[eE]/.test(Fs)) throw new Error(`Scientific notation not allowed in XML output: ${Fs}`);
        return Fs
      }
      _clampInt(ss, Ms, qs) {
        return Number.isFinite(ss) ? (ss = Math.trunc(ss), Math.max(Ms, Math.min(qs, ss))) : Ms
      }
    }

    function ub(ss) {
      return ss instanceof Date
    }

    function Vb(ss) {
      return "string" === typeof ss
    }

    function wb(ss) {
      return "string" === typeof ss || "number" === typeof ss || "boolean" === typeof ss || "bigint" === typeof ss || ub(ss)
    }

    function rb(ss) {
      return "number" === typeof ss || "boolean" === typeof ss || "bigint" === typeof ss || ub(ss)
    }
    class jb {
      constructor(ss, Ms) {
        this._ns = new Map, this._prefixCount = 0, this._builder = ss, this._format = hb(Ms), this._nFmt = new Nb(this._format)
      }
      withNamespace() {
        for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
        for (const Ps of Ms) this._assignNamespace(Ps);
        return this
      }
      serialize(ss, Ms) {
        if (!(Ms = Ms ?? lb(ss))) throw new Error("can not find name for given object");
        const qs = fb(Ms);
        qs.ns && this._assignNamespace(qs.ns, "xmlns"), this._gatherNamespaces(ss, new WeakSet);
        const Ps = this._builder.ele(null, qs.name);
        for (const [as, Ys] of Array.from(this._ns.entries())) Ps.att("xmlns", Ys, as);
        this._writeObjectContent(Ps, ss, (new WeakSet).add(ss)), this._builder.end()
      }
      _writeObject(ss, Ms, qs) {
        if (qs.has(Ms)) return;
        if (qs.add(Ms), Array.isArray(Ms)) {
          for (const Ps of Ms) rb(Ps) || (Vb(Ps) ? this._builder.text(Ps) : this._writeObject(ss, Ps, qs));
          return
        }
        const Ps = lb(Ms);
        if (!Ps) return;
        const as = fb(Ps),
          Ys = this._getPrefix(as),
          bs = Rb(as.name, Ys);
        ss.ele(null, bs), this._writeObjectContent(ss, Ms, qs), this._builder.end()
      }
      _getPrefix(ss) {
        if (ss.ns) {
          const Ms = this._ns.get(ss.ns.toLowerCase());
          if ("xmlns" !== Ms) return Ms
        }
      }
      _writeObjectContent(ss, Ms, qs) {
        const Ps = Tb(Ms) ?? [],
          as = new Map;
        for (const bs of Ps) {
          const ss = as.get(bs.prop) ?? [];
          ss.push(bs), as.set(bs.prop, ss)
        }
        const Ys = Object.keys(Ms).sort(((ss, Ms) => {
          const qs = (as.get(ss) ?? []).some((ss => "attr" === ss.kind));
          return qs === (as.get(Ms) ?? []).some((ss => "attr" === ss.kind)) ? 0 : qs ? -1 : 1
        }));
        for (const bs of Ys) {
          const Ps = Ms[bs];
          if (null === Ps || void 0 === Ps) continue;
          const Ys = as.get(bs);
          if (Ys) {
            if (Ys.some((ss => !0 === ss.ignore || "none" === ss.kind))) continue;
            for (const Ms of Ys) {
              const qs = Ms.name ?? Ms.prop.toLowerCase();
              if (qs) switch (Ms.kind) {
                case "attr": {
                  let as = null;
                  if ("number" === typeof Ps && this._nFmt && (as = this._nFmt.toString(Ps)), Ms.formatter) {
                    as = new Ms.formatter(this._format).toString(Ps)
                  }
                  if (as = as ?? Ps.toString(), as) {
                    const Ms = fb(qs),
                      Ps = this._getPrefix(Ms),
                      Ys = Rb(Ms.name, Ps);
                    ss.att(null, Ys, as)
                  }
                  break
                }
              }
            }
          } else rb(Ps) || (Vb(Ps) ? this._builder.text(Ps) : this._writeObject(ss, Ps, qs))
        }
      }
      _gatherNamespaces(ss, Ms) {
        if (Ms.has(ss)) return;
        if (Ms.add(ss), Array.isArray(ss)) {
          for (const qs of ss) wb(qs) || this._gatherNamespaces(qs, Ms);
          return
        }
        const qs = lb(ss);
        qs && this._assignNamespace(qs);
        const Ps = Tb(ss) ?? [],
          as = new Map;
        for (const bs of Ps) {
          const ss = as.get(bs.prop) ?? [];
          ss.push(bs), as.set(bs.prop, ss)
        }
        const Ys = [];
        for (const bs of Object.keys(ss)) {
          const Ms = ss[bs];
          if (null === Ms || void 0 === Ms) continue;
          const qs = as.get(bs);
          if (qs) {
            if (qs.some((ss => !0 === ss.ignore || "none" === ss.kind))) continue;
            for (const ss of qs) ss.name && this._assignNamespace(ss.name)
          }
          Ys.push(Ms)
        }
        for (const bs of Ys) wb(bs) || this._gatherNamespaces(bs, Ms)
      }
      _assignNamespace(ss, Ms) {
        const qs = fb(ss);
        if (qs?.ns) {
          const ss = qs.ns.toLowerCase();
          this._ns.get(ss) || this._ns.set(ss, Ms ?? this._buildNsPrefix(ss))
        } else if ("xmlns" === Ms) {
          const ss = qs.name.toLowerCase();
          this._ns.get(ss) || this._ns.set(ss, Ms ?? this._buildNsPrefix(ss))
        }
      }
      _buildNsPrefix(ss) {
        let Ms, qs = !1;
        do {
          Ms = "ns" + this._prefixCount++;
          for (const ss of Array.from(this._ns.values()))
            if (ss === Ms) {
              qs = !0;
              break
            }
        } while (qs);
        return Ms
      }
    }
    class mb {}
    var sg;
    mb.OpenTag = "<", mb.CloseTag = ">", mb.Slash = "/", mb.Question = "?", mb.Quote = '"', mb.Equal = "=", mb.Space = " ", mb.Semicolon = ":", mb.Dec = "<?xml", mb.Xml = "xml", mb.Xmlns = "xmlns", mb.Xsi = "xsi", mb.VersionKeyword = "version", mb.EncodingKeyword = "encoding", mb.StandaloneKeyword = "standalone",
      function(ss) {
        ss[ss.Declaration = 0] = "Declaration", ss[ss.Tag = 1] = "Tag", ss[ss.Attribute = 2] = "Attribute", ss[ss.Text = 3] = "Text"
      }(sg || (sg = {}));
    class Mg {
      constructor(ss) {
        this._ctxStack = [], this._d = 0, this._w = ss
      }
      dec(ss, Ms, qs) {
        return this._w.write(mb.Dec), this._writeAttStr(mb.VersionKeyword, ss), Ms && this._writeAttStr(mb.EncodingKeyword, Ms), void 0 !== qs && this._writeAttStr(mb.StandaloneKeyword, qs ? "yes" : "no"), this._w.write(mb.Question, mb.CloseTag), this
      }
      att(ss, Ms, qs) {
        const Ps = this._peekContext();
        if (!Ps) throw new Error("att() without open element");
        if (Ps.closed) throw new Error(`att() after start tag closed for <${Ps.name}>`);
        if (this._isXmlnsDecl(ss, Ms)) {
          if (Ms === mb.Xmlns) Ps.defaultNs = qs, this._registerNamespace(Ps, "", qs), this._writeAttStr(mb.Xmlns, qs);
          else if (ss) this._registerNamespace(Ps, Ms, qs), this._writeAttStr(`${ss}:${Ms}`, qs);
          else {
            const ss = Ms.slice(6);
            this._registerNamespace(Ps, ss, qs), this._writeAttStr(Ms, qs)
          }
          return Ps.lastToken = sg.Attribute, this
        }
        let as = Ms;
        if (ss) {
          as = `${this._ensurePrefixDeclared(Ps,ss)}:${Ms}`
        }
        return Ps.lastToken = sg.Attribute, this._writeAttStr(as, qs), this
      }
      ele(ss, Ms) {
        const qs = this._peekContext();
        qs && this._closeOpenTagIfNeeded(qs);
        let Ps = Ms;
        if (ss) {
          Ps = `${this._lookupPrefix(ss)??ss}:${Ms}`
        }
        return this._pushContext(Ps, ++this._d), this._w.write(mb.OpenTag, Ps), this
      }
      text(ss) {
        const Ms = this._peekContext();
        if (!Ms) throw new Error("text() without open element");
        return this._closeOpenTagIfNeeded(Ms), Ms.lastToken = sg.Text, this._w.write(this._escText(ss)), this
      }
      end() {
        const ss = this._popContext();
        return ss && (this._d--, ss.closed ? this._w.write(mb.OpenTag, mb.Slash, ss.name, mb.CloseTag) : this._w.write(mb.Slash, mb.CloseTag)), this
      }
      _pushContext(ss, Ms) {
        const qs = new Mg.Context(ss, Ms);
        return this._ctxStack.push(qs), qs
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
      _writeAttStr(ss, Ms) {
        this._w.write(mb.Space, ss, mb.Equal, mb.Quote, this._escAttr(Ms), mb.Quote)
      }
      _lookupPrefix(ss) {
        let Ms = this._ctxStack.length - 1;
        if (Ms >= 0)
          do {
            const qs = this._ctxStack[Ms--],
              Ps = qs.ns2prefix?.get(ss);
            if (Ps) return Ps
          } while (Ms >= 0)
      }
      _escText(ss) {
        return ss.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      }
      _escAttr(ss) {
        return this._escText(ss).replace(/"/g, "&quot;").replace(/'/g, "&apos;")
      }
      _isXmlnsDecl(ss, Ms) {
        if (ss) return ss === mb.Xmlns;
        const qs = Ms.length,
          Ps = mb.Xmlns.length;
        return qs >= Ps && (Ms.startsWith(mb.Xmlns) && (Ms.length == Ps || Ms[Ps] == mb.Semicolon))
      }
      _registerNamespace(ss, Ms, qs) {
        if (Ms === mb.Xml || Ms === mb.Xmlns) throw new Error(`reserved prefix '${Ms}'`);
        const Ps = ss.prefix2ns.get(Ms);
        if (Ps && Ps !== qs) throw new Error(`prefix '${Ms}' already bound to a different namespace`);
        ss.ns2prefix.get(qs) || ss.ns2prefix.set(qs, Ms), ss.prefix2ns.set(Ms, qs)
      }
      _allocPrefix(ss) {
        let Ms = 1;
        for (;;) {
          const qs = "ns" + Ms++;
          if (!ss.prefix2ns.has(qs)) return qs
        }
      }
      _ensurePrefixDeclared(ss, Ms) {
        const qs = this._lookupPrefix(Ms);
        if (qs) return qs;
        if (ss.closed) throw new Error(`can not declare namespace after start tag closed for <${ss.name}>`);
        const Ps = this._allocPrefix(ss);
        return this._writeAttStr(`${mb.Xmlns}:${Ps}`, Ms), this._registerNamespace(ss, Ps, Ms), Ps
      }
      _closeOpenTagIfNeeded(ss) {
        ss.closed || (this._w.write(mb.CloseTag), ss.closed = !0)
      }
    }
    Mg.Context = class {
      constructor(ss, Ms) {
        this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = ss, this.depth = Ms
      }
    };
    class qg {
      constructor() {
        this.count = 0, this._chunks = []
      }
      write() {
        for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
        if (0 === Ms.length) return this;
        const Ps = Ms.join("");
        return this._chunks.push(Ps), this.count += Ps.length, this
      }
      toString() {
        return this._chunks.join("")
      }
      clear() {
        this._chunks = [], this.count = 0
      }
    }
    class Pg {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._sink = ss, this._opts = Ms, this.count = 0, this._encoder = new TextEncoder, this._pending = "", this._pendingChars = 0
      }
      write() {
        for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
        if (0 === Ms.length) return this;
        const Ps = Ms.join("");
        if (0 === Ps.length) return this;
        this._pending += Ps, this._pendingChars += Ps.length;
        const as = this._opts.flushChars ?? 65536;
        return this._pendingChars >= as && this.flush(), this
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
    const ag = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02",
      Yg = "http://schemas.microsoft.com/3dmanufacturing/trianglesets/2021/07";
    var bg, gg;
    ! function(ss) {
      ss.micron = "micron", ss.millimeter = "millimeter", ss.centimeter = "centimeter", ss.inch = "inch", ss.foot = "foot", ss.meter = "meter"
    }(bg || (bg = {})),
    function(ss) {
      ss.model = "model", ss.solidsupport = "solidsupport", ss.support = "support", ss.surface = "surface", ss.other = "other"
    }(gg || (gg = {}));
    const vg = "http://schemas.openxmlformats.org/package/2006/content-types",
      Fg = "http://schemas.openxmlformats.org/package/2006/relationships";
    var zg;
    ! function(ss) {
      ss.Relationships = "application/vnd.openxmlformats-package.relationships+xml", ss.Model = "application/vnd.ms-package.3dmanufacturing-3dmodel+xml", ss.Materials = "application/vnd.ms-package.3dmanufacturing-material+xml", ss.Colors = "application/vnd.ms-package.3dmanufacturing-colors+xml", ss.Texture = "application/vnd.ms-package.3dmanufacturing-texture+xml", ss.Texture2D = "application/vnd.ms-package.3dmanufacturing-texture2d+xml", ss.Production = "application/vnd.ms-package.3dmanufacturing-production+xml", ss.Slice = "application/vnd.ms-package.3dmanufacturing-slice+xml", ss.BeamLattice = "application/vnd.ms-package.3dmanufacturing-beamlattice+xml", ss.SecureContent = "application/vnd.ms-package.3dmanufacturing-securecontent+xml", ss.Png = "image/png", ss.Jpeg = "image/jpeg", ss.Tiff = "image/tiff", ss.Xml = "application/xml"
    }(zg || (zg = {}));
    const Xg = "_rels/",
      dg = "3D/",
      og = "3dmodel.model",
      Bg = ".rels",
      Og = "[Content_Types].xml";
    class Jg {
      static IsKnown(ss) {
        return Jg.Known.has(ss)
      }
      static IsThreeDimModel(ss) {
        return ss === Jg.ThreeDimModel
      }
    }
    Jg.ThreeDimModel = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel", Jg.Thumbnail = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail", Jg.PrintTicket = "http://schemas.microsoft.com/3dmanufacturing/2013/01/printticket", Jg.MustPreserve = "http://schemas.openxmlformats.org/package/2006/relationships/mustpreserve", Jg.Known = new Set([Jg.ThreeDimModel, Jg.Thumbnail, Jg.PrintTicket, Jg.MustPreserve]);
    let ig = (() => {
        let ss, Ms, qs = [Ib({
            ns: vg,
            name: "Types"
          })],
          Ps = [];
        Ms = class {
          constructor() {
            this.items = []
          }
        };
        return (0, cs.q)(Ms, "ThreeMfContentTypes"), (() => {
          const as = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, cs.i)(null, ss = {
            value: Ms
          }, qs, {
            kind: "class",
            name: Ms.name,
            metadata: as
          }, null, Ps), Ms = ss.value, as && Object.defineProperty(Ms, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: as
          }), (0, cs.m)(Ms, Ps)
        })(), Ms
      })(),
      Dg = (() => {
        let ss, Ms, qs, Ps, as = [Ib({
            ns: vg,
            name: "Default"
          })],
          Ys = [],
          bs = [],
          gs = [],
          vs = [],
          Fs = [];
        Ms = class {
          constructor(ss, Ms) {
            this.ext = (0, cs.m)(this, bs, void 0), this.ct = ((0, cs.m)(this, gs), (0, cs.m)(this, vs, void 0)), (0, cs.m)(this, Fs), this.ext = ss, this.ct = Ms
          }
        };
        return (0, cs.q)(Ms, "ThreeMfContentType"), (() => {
          const zs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          qs = [xb({
            name: {
              ns: vg,
              name: "Extension"
            }
          })], Ps = [xb({
            name: {
              ns: vg,
              name: "ContentType"
            }
          })], (0, cs.i)(null, null, qs, {
            kind: "field",
            name: "ext",
            static: !1,
            private: !1,
            access: {
              has: ss => "ext" in ss,
              get: ss => ss.ext,
              set: (ss, Ms) => {
                ss.ext = Ms
              }
            },
            metadata: zs
          }, bs, gs), (0, cs.i)(null, null, Ps, {
            kind: "field",
            name: "ct",
            static: !1,
            private: !1,
            access: {
              has: ss => "ct" in ss,
              get: ss => ss.ct,
              set: (ss, Ms) => {
                ss.ct = Ms
              }
            },
            metadata: zs
          }, vs, Fs), (0, cs.i)(null, ss = {
            value: Ms
          }, as, {
            kind: "class",
            name: Ms.name,
            metadata: zs
          }, null, Ys), Ms = ss.value, zs && Object.defineProperty(Ms, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: zs
          }), (0, cs.m)(Ms, Ys)
        })(), Ms
      })(),
      tg = (() => {
        let ss, Ms, qs = [Ib({
            ns: Fg,
            name: "Relationships"
          })],
          Ps = [];
        Ms = class {
          constructor() {
            this.items = []
          }
        };
        return (0, cs.q)(Ms, "ThreeMfRelationships"), (() => {
          const as = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, cs.i)(null, ss = {
            value: Ms
          }, qs, {
            kind: "class",
            name: Ms.name,
            metadata: as
          }, null, Ps), Ms = ss.value, as && Object.defineProperty(Ms, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: as
          }), (0, cs.m)(Ms, Ps)
        })(), Ms
      })(),
      Gg = (() => {
        let ss, Ms, qs, Ps, as, Ys = [Ib({
            ns: Fg,
            name: "Relationship"
          })],
          bs = [],
          gs = [],
          vs = [],
          Fs = [],
          zs = [],
          Xs = [],
          ds = [];
        Ms = class {
          constructor(ss, Ms, qs) {
            this.id = (0, cs.m)(this, gs, void 0), this.type = ((0, cs.m)(this, vs), (0, cs.m)(this, Fs, void 0)), this.target = ((0, cs.m)(this, zs), (0, cs.m)(this, Xs, void 0)), (0, cs.m)(this, ds), this.id = ss, this.type = Ms, this.target = qs
          }
        };
        return (0, cs.q)(Ms, "ThreeMfRelationship"), (() => {
          const os = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          qs = [xb({
            name: "Id"
          })], Ps = [xb({
            name: "Type"
          })], as = [xb({
            name: "Target"
          })], (0, cs.i)(null, null, qs, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: ss => "id" in ss,
              get: ss => ss.id,
              set: (ss, Ms) => {
                ss.id = Ms
              }
            },
            metadata: os
          }, gs, vs), (0, cs.i)(null, null, Ps, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: ss => "type" in ss,
              get: ss => ss.type,
              set: (ss, Ms) => {
                ss.type = Ms
              }
            },
            metadata: os
          }, Fs, zs), (0, cs.i)(null, null, as, {
            kind: "field",
            name: "target",
            static: !1,
            private: !1,
            access: {
              has: ss => "target" in ss,
              get: ss => ss.target,
              set: (ss, Ms) => {
                ss.target = Ms
              }
            },
            metadata: os
          }, Xs, ds), (0, cs.i)(null, ss = {
            value: Ms
          }, Ys, {
            kind: "class",
            name: Ms.name,
            metadata: os
          }, null, bs), Ms = ss.value, os && Object.defineProperty(Ms, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: os
          }), (0, cs.m)(Ms, bs)
        })(), Ms
      })();
    class Zg {
      constructor(ss, Ms, qs) {
        this.contentTypes = ss, this.relationships = Ms, this.model = qs
      }
    }
    class Ug {
      static Zero() {
        return new Ug([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
      }
      constructor(ss) {
        this.values = ss
      }
      toString() {
        return this.values.join(" ")
      }
    }
    class Qg {
      constructor(ss) {
        this.o = ss, this._f = new Nb(ss)
      }
      toString(ss) {
        return ss.values.map((ss => this._f.toString(ss))).join(" ")
      }
    }
    let Wg = (() => {
        let ss, Ms, qs, Ps, as, Ys = [Ib({
            ns: ag,
            name: "model"
          })],
          bs = [],
          gs = [],
          vs = [],
          Fs = [],
          zs = [],
          Xs = [],
          ds = [];
        Ms = class {
          constructor() {
            this.unit = (0, cs.m)(this, gs, bg.millimeter), this.requiredextensions = ((0, cs.m)(this, vs), (0, cs.m)(this, Fs, void 0)), this.recommendedextensions = ((0, cs.m)(this, zs), (0, cs.m)(this, Xs, void 0)), this.metadata = (0, cs.m)(this, ds)
          }
        };
        return (0, cs.q)(Ms, "ThreeMfModel"), (() => {
          const os = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          qs = [xb({
            name: "unit"
          })], Ps = [xb({
            name: "requiredextensions"
          })], as = [xb({
            name: "recommendedextensions"
          })], (0, cs.i)(null, null, qs, {
            kind: "field",
            name: "unit",
            static: !1,
            private: !1,
            access: {
              has: ss => "unit" in ss,
              get: ss => ss.unit,
              set: (ss, Ms) => {
                ss.unit = Ms
              }
            },
            metadata: os
          }, gs, vs), (0, cs.i)(null, null, Ps, {
            kind: "field",
            name: "requiredextensions",
            static: !1,
            private: !1,
            access: {
              has: ss => "requiredextensions" in ss,
              get: ss => ss.requiredextensions,
              set: (ss, Ms) => {
                ss.requiredextensions = Ms
              }
            },
            metadata: os
          }, Fs, zs), (0, cs.i)(null, null, as, {
            kind: "field",
            name: "recommendedextensions",
            static: !1,
            private: !1,
            access: {
              has: ss => "recommendedextensions" in ss,
              get: ss => ss.recommendedextensions,
              set: (ss, Ms) => {
                ss.recommendedextensions = Ms
              }
            },
            metadata: os
          }, Xs, ds), (0, cs.i)(null, ss = {
            value: Ms
          }, Ys, {
            kind: "class",
            name: Ms.name,
            metadata: os
          }, null, bs), Ms = ss.value, os && Object.defineProperty(Ms, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: os
          })
        })(), Ms.KnownMeta = ["Title", "Designer", "Description", "Copyright", "LicenseTerms", "Rating", "CreationDate", "ModificationDate", "Application"], (0, cs.m)(Ms, bs), Ms
      })(),
      Eg = (() => {
        let ss, Ms, qs, Ps, as, Ys = [Ib({
            ns: ag,
            name: "meta"
          })],
          bs = [],
          gs = [],
          vs = [],
          Fs = [],
          zs = [],
          Xs = [],
          ds = [];
        Ms = class {
          constructor(ss, Ms, qs, Ps) {
            this.name = (0, cs.m)(this, gs, void 0), this.preserve = ((0, cs.m)(this, vs), (0, cs.m)(this, Fs, void 0)), this.type = ((0, cs.m)(this, zs), (0, cs.m)(this, Xs, void 0)), this.value = (0, cs.m)(this, ds), this.name = ss, this.value = Ms, this.preserve = qs, this.type = Ps
          }
        };
        return (0, cs.q)(Ms, "ThreeMfMeta"), (() => {
          const os = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          qs = [xb({
            name: "name"
          })], Ps = [xb({
            name: "preserve"
          })], as = [xb({
            name: "type"
          })], (0, cs.i)(null, null, qs, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ss => "name" in ss,
              get: ss => ss.name,
              set: (ss, Ms) => {
                ss.name = Ms
              }
            },
            metadata: os
          }, gs, vs), (0, cs.i)(null, null, Ps, {
            kind: "field",
            name: "preserve",
            static: !1,
            private: !1,
            access: {
              has: ss => "preserve" in ss,
              get: ss => ss.preserve,
              set: (ss, Ms) => {
                ss.preserve = Ms
              }
            },
            metadata: os
          }, Fs, zs), (0, cs.i)(null, null, as, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: ss => "type" in ss,
              get: ss => ss.type,
              set: (ss, Ms) => {
                ss.type = Ms
              }
            },
            metadata: os
          }, Xs, ds), (0, cs.i)(null, ss = {
            value: Ms
          }, Ys, {
            kind: "class",
            name: Ms.name,
            metadata: os
          }, null, bs), Ms = ss.value, os && Object.defineProperty(Ms, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: os
          }), (0, cs.m)(Ms, bs)
        })(), Ms
      })(),
      cg = (() => {
        let ss, Ms, qs = [Ib({
            ns: ag,
            name: "metadatagroup"
          })],
          Ps = [];
        Ms = class {
          constructor() {
            this.metadata = []
          }
        };
        return (0, cs.q)(Ms, "ThreeMfMetadataGroup"), (() => {
          const as = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, cs.i)(null, ss = {
            value: Ms
          }, qs, {
            kind: "class",
            name: Ms.name,
            metadata: as
          }, null, Ps), Ms = ss.value, as && Object.defineProperty(Ms, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: as
          }), (0, cs.m)(Ms, Ps)
        })(), Ms
      })(),
      Sg = (() => {
        let ss, Ms, qs = [Ib({
            ns: ag,
            name: "resources"
          })],
          Ps = [];
        Ms = class {
          constructor() {
            this.object = []
          }
        };
        return (0, cs.q)(Ms, "ThreeMfResources"), (() => {
          const as = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, cs.i)(null, ss = {
            value: Ms
          }, qs, {
            kind: "class",
            name: Ms.name,
            metadata: as
          }, null, Ps), Ms = ss.value, as && Object.defineProperty(Ms, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: as
          }), (0, cs.m)(Ms, Ps)
        })(), Ms
      })(),
      pg = (() => {
        let ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs = [Ib({
            ns: ag,
            name: "object"
          })],
          zs = [],
          Xs = [],
          ds = [],
          os = [],
          Bs = [],
          Os = [],
          is = [],
          Ds = [],
          ts = [],
          Gs = [],
          Zs = [],
          Us = [],
          Qs = [],
          Ws = [],
          Es = [];
        Ms = class {
          constructor(ss) {
            let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gg.model;
            this.id = (0, cs.m)(this, Xs, void 0), this.type = ((0, cs.m)(this, ds), (0, cs.m)(this, os, void 0)), this.thumbnail = ((0, cs.m)(this, Bs), (0, cs.m)(this, Os, void 0)), this.partnumber = ((0, cs.m)(this, is), (0, cs.m)(this, Ds, void 0)), this.name = ((0, cs.m)(this, ts), (0, cs.m)(this, Gs, void 0)), this.pid = ((0, cs.m)(this, Zs), (0, cs.m)(this, Us, void 0)), this.pindex = ((0, cs.m)(this, Qs), (0, cs.m)(this, Ws, void 0)), this.metadatagroup = (0, cs.m)(this, Es), this.id = ss, this.type = Ms
          }
        };
        return (0, cs.q)(Ms, "ThreeMfObject"), (() => {
          const Ss = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          qs = [xb({
            name: "id"
          })], Ps = [xb({
            name: "type"
          })], as = [xb({
            name: "thumbnail"
          })], Ys = [xb({
            name: "partnumber"
          })], bs = [xb({
            name: "name"
          })], gs = [xb({
            name: "pid"
          })], vs = [xb({
            name: "pindex"
          })], (0, cs.i)(null, null, qs, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: ss => "id" in ss,
              get: ss => ss.id,
              set: (ss, Ms) => {
                ss.id = Ms
              }
            },
            metadata: Ss
          }, Xs, ds), (0, cs.i)(null, null, Ps, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: ss => "type" in ss,
              get: ss => ss.type,
              set: (ss, Ms) => {
                ss.type = Ms
              }
            },
            metadata: Ss
          }, os, Bs), (0, cs.i)(null, null, as, {
            kind: "field",
            name: "thumbnail",
            static: !1,
            private: !1,
            access: {
              has: ss => "thumbnail" in ss,
              get: ss => ss.thumbnail,
              set: (ss, Ms) => {
                ss.thumbnail = Ms
              }
            },
            metadata: Ss
          }, Os, is), (0, cs.i)(null, null, Ys, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: ss => "partnumber" in ss,
              get: ss => ss.partnumber,
              set: (ss, Ms) => {
                ss.partnumber = Ms
              }
            },
            metadata: Ss
          }, Ds, ts), (0, cs.i)(null, null, bs, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ss => "name" in ss,
              get: ss => ss.name,
              set: (ss, Ms) => {
                ss.name = Ms
              }
            },
            metadata: Ss
          }, Gs, Zs), (0, cs.i)(null, null, gs, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: ss => "pid" in ss,
              get: ss => ss.pid,
              set: (ss, Ms) => {
                ss.pid = Ms
              }
            },
            metadata: Ss
          }, Us, Qs), (0, cs.i)(null, null, vs, {
            kind: "field",
            name: "pindex",
            static: !1,
            private: !1,
            access: {
              has: ss => "pindex" in ss,
              get: ss => ss.pindex,
              set: (ss, Ms) => {
                ss.pindex = Ms
              }
            },
            metadata: Ss
          }, Ws, Es), (0, cs.i)(null, ss = {
            value: Ms
          }, Fs, {
            kind: "class",
            name: Ms.name,
            metadata: Ss
          }, null, zs), Ms = ss.value, Ss && Object.defineProperty(Ms, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ss
          }), (0, cs.m)(Ms, zs)
        })(), Ms
      })(),
      Hg = (() => {
        let ss, Ms, qs = [Ib({
            ns: ag,
            name: "mesh"
          })],
          Ps = [];
        Ms = class {
          constructor(ss, Ms) {
            this.vertices = ss ?? new Kg, this.triangles = Ms ?? new Ig
          }
        };
        return (0, cs.q)(Ms, "ThreeMfMesh"), (() => {
          const as = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, cs.i)(null, ss = {
            value: Ms
          }, qs, {
            kind: "class",
            name: Ms.name,
            metadata: as
          }, null, Ps), Ms = ss.value, as && Object.defineProperty(Ms, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: as
          }), (0, cs.m)(Ms, Ps)
        })(), Ms
      })(),
      Kg = (() => {
        let ss, Ms, qs = [Ib({
            ns: ag,
            name: "vertices"
          })],
          Ps = [];
        Ms = class {
          constructor() {
            this.vertex = []
          }
        };
        return (0, cs.q)(Ms, "ThreeMfVertices"), (() => {
          const as = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, cs.i)(null, ss = {
            value: Ms
          }, qs, {
            kind: "class",
            name: Ms.name,
            metadata: as
          }, null, Ps), Ms = ss.value, as && Object.defineProperty(Ms, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: as
          }), (0, cs.m)(Ms, Ps)
        })(), Ms
      })(),
      ng = (() => {
        let ss, Ms, qs, Ps, as, Ys = [Ib({
            ns: ag,
            name: "vertex"
          })],
          bs = [],
          gs = [],
          vs = [],
          Fs = [],
          zs = [],
          Xs = [],
          ds = [];
        Ms = class {
          constructor() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
              Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
              qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.x = (0, cs.m)(this, gs, void 0), this.y = ((0, cs.m)(this, vs), (0, cs.m)(this, Fs, void 0)), this.z = ((0, cs.m)(this, zs), (0, cs.m)(this, Xs, void 0)), (0, cs.m)(this, ds), this.x = ss, this.y = Ms, this.z = qs
          }
        };
        return (0, cs.q)(Ms, "ThreeMfVertex"), (() => {
          const os = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          qs = [xb({
            name: "x"
          })], Ps = [xb({
            name: "y"
          })], as = [xb({
            name: "z"
          })], (0, cs.i)(null, null, qs, {
            kind: "field",
            name: "x",
            static: !1,
            private: !1,
            access: {
              has: ss => "x" in ss,
              get: ss => ss.x,
              set: (ss, Ms) => {
                ss.x = Ms
              }
            },
            metadata: os
          }, gs, vs), (0, cs.i)(null, null, Ps, {
            kind: "field",
            name: "y",
            static: !1,
            private: !1,
            access: {
              has: ss => "y" in ss,
              get: ss => ss.y,
              set: (ss, Ms) => {
                ss.y = Ms
              }
            },
            metadata: os
          }, Fs, zs), (0, cs.i)(null, null, as, {
            kind: "field",
            name: "z",
            static: !1,
            private: !1,
            access: {
              has: ss => "z" in ss,
              get: ss => ss.z,
              set: (ss, Ms) => {
                ss.z = Ms
              }
            },
            metadata: os
          }, Xs, ds), (0, cs.i)(null, ss = {
            value: Ms
          }, Ys, {
            kind: "class",
            name: Ms.name,
            metadata: os
          }, null, bs), Ms = ss.value, os && Object.defineProperty(Ms, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: os
          }), (0, cs.m)(Ms, bs)
        })(), Ms
      })(),
      Ig = (() => {
        let ss, Ms, qs = [Ib({
            ns: ag,
            name: "triangles"
          })],
          Ps = [];
        Ms = class {
          constructor() {
            this.triangle = []
          }
        };
        return (0, cs.q)(Ms, "ThreeMfTriangles"), (() => {
          const as = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, cs.i)(null, ss = {
            value: Ms
          }, qs, {
            kind: "class",
            name: Ms.name,
            metadata: as
          }, null, Ps), Ms = ss.value, as && Object.defineProperty(Ms, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: as
          }), (0, cs.m)(Ms, Ps)
        })(), Ms
      })(),
      kg = (() => {
        let ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs = [Ib({
            ns: ag,
            name: "triangle"
          })],
          zs = [],
          Xs = [],
          ds = [],
          os = [],
          Bs = [],
          Os = [],
          is = [],
          Ds = [],
          ts = [],
          Gs = [],
          Zs = [],
          Us = [],
          Qs = [],
          Ws = [],
          Es = [];
        Ms = class {
          constructor(ss, Ms, qs) {
            this.v1 = (0, cs.m)(this, Xs, void 0), this.v2 = ((0, cs.m)(this, ds), (0, cs.m)(this, os, void 0)), this.v3 = ((0, cs.m)(this, Bs), (0, cs.m)(this, Os, void 0)), this.p1 = ((0, cs.m)(this, is), (0, cs.m)(this, Ds, void 0)), this.p2 = ((0, cs.m)(this, ts), (0, cs.m)(this, Gs, void 0)), this.p3 = ((0, cs.m)(this, Zs), (0, cs.m)(this, Us, void 0)), this.pid = ((0, cs.m)(this, Qs), (0, cs.m)(this, Ws, void 0)), (0, cs.m)(this, Es), this.v1 = ss, this.v2 = Ms, this.v3 = qs
          }
        };
        return (0, cs.q)(Ms, "ThreeMfTriangle"), (() => {
          const Ss = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          qs = [xb({
            name: "v1"
          })], Ps = [xb({
            name: "v2"
          })], as = [xb({
            name: "v3"
          })], Ys = [xb({
            name: "p1"
          })], bs = [xb({
            name: "p2"
          })], gs = [xb({
            name: "p3"
          })], vs = [xb({
            name: "pid"
          })], (0, cs.i)(null, null, qs, {
            kind: "field",
            name: "v1",
            static: !1,
            private: !1,
            access: {
              has: ss => "v1" in ss,
              get: ss => ss.v1,
              set: (ss, Ms) => {
                ss.v1 = Ms
              }
            },
            metadata: Ss
          }, Xs, ds), (0, cs.i)(null, null, Ps, {
            kind: "field",
            name: "v2",
            static: !1,
            private: !1,
            access: {
              has: ss => "v2" in ss,
              get: ss => ss.v2,
              set: (ss, Ms) => {
                ss.v2 = Ms
              }
            },
            metadata: Ss
          }, os, Bs), (0, cs.i)(null, null, as, {
            kind: "field",
            name: "v3",
            static: !1,
            private: !1,
            access: {
              has: ss => "v3" in ss,
              get: ss => ss.v3,
              set: (ss, Ms) => {
                ss.v3 = Ms
              }
            },
            metadata: Ss
          }, Os, is), (0, cs.i)(null, null, Ys, {
            kind: "field",
            name: "p1",
            static: !1,
            private: !1,
            access: {
              has: ss => "p1" in ss,
              get: ss => ss.p1,
              set: (ss, Ms) => {
                ss.p1 = Ms
              }
            },
            metadata: Ss
          }, Ds, ts), (0, cs.i)(null, null, bs, {
            kind: "field",
            name: "p2",
            static: !1,
            private: !1,
            access: {
              has: ss => "p2" in ss,
              get: ss => ss.p2,
              set: (ss, Ms) => {
                ss.p2 = Ms
              }
            },
            metadata: Ss
          }, Gs, Zs), (0, cs.i)(null, null, gs, {
            kind: "field",
            name: "p3",
            static: !1,
            private: !1,
            access: {
              has: ss => "p3" in ss,
              get: ss => ss.p3,
              set: (ss, Ms) => {
                ss.p3 = Ms
              }
            },
            metadata: Ss
          }, Us, Qs), (0, cs.i)(null, null, vs, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: ss => "pid" in ss,
              get: ss => ss.pid,
              set: (ss, Ms) => {
                ss.pid = Ms
              }
            },
            metadata: Ss
          }, Ws, Es), (0, cs.i)(null, ss = {
            value: Ms
          }, Fs, {
            kind: "class",
            name: Ms.name,
            metadata: Ss
          }, null, zs), Ms = ss.value, Ss && Object.defineProperty(Ms, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ss
          }), (0, cs.m)(Ms, zs)
        })(), Ms
      })(),
      xg = (() => {
        let ss, Ms, qs = [Ib({
            ns: ag,
            name: "components"
          })],
          Ps = [];
        Ms = class {
          constructor() {
            this.component = []
          }
        };
        return (0, cs.q)(Ms, "ThreeMfComponents"), (() => {
          const as = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, cs.i)(null, ss = {
            value: Ms
          }, qs, {
            kind: "class",
            name: Ms.name,
            metadata: as
          }, null, Ps), Ms = ss.value, as && Object.defineProperty(Ms, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: as
          }), (0, cs.m)(Ms, Ps)
        })(), Ms
      })(),
      Lg = (() => {
        let ss, Ms, qs, Ps, as = [Ib({
            ns: ag,
            name: "component"
          })],
          Ys = [],
          bs = [],
          gs = [],
          vs = [],
          Fs = [];
        Ms = class {
          constructor(ss, Ms) {
            this.objectid = (0, cs.m)(this, bs, void 0), this.transform = ((0, cs.m)(this, gs), (0, cs.m)(this, vs, void 0)), (0, cs.m)(this, Fs), this.objectid = ss, this.transform = Ms
          }
        };
        return (0, cs.q)(Ms, "ThreeMfComponent"), (() => {
          const zs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          qs = [xb({
            name: "objectid"
          })], Ps = [xb({
            name: "transform",
            formatter: Qg
          })], (0, cs.i)(null, null, qs, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: ss => "objectid" in ss,
              get: ss => ss.objectid,
              set: (ss, Ms) => {
                ss.objectid = Ms
              }
            },
            metadata: zs
          }, bs, gs), (0, cs.i)(null, null, Ps, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: ss => "transform" in ss,
              get: ss => ss.transform,
              set: (ss, Ms) => {
                ss.transform = Ms
              }
            },
            metadata: zs
          }, vs, Fs), (0, cs.i)(null, ss = {
            value: Ms
          }, as, {
            kind: "class",
            name: Ms.name,
            metadata: zs
          }, null, Ys), Ms = ss.value, zs && Object.defineProperty(Ms, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: zs
          }), (0, cs.m)(Ms, Ys)
        })(), Ms
      })(),
      Tg = (() => {
        let ss, Ms, qs, Ps = [Ib({
            ns: ag,
            name: "basematerials"
          })],
          as = [],
          Ys = [],
          bs = [];
        Ms = class {
          constructor(ss) {
            this.id = (0, cs.m)(this, Ys, void 0), this.base = ((0, cs.m)(this, bs), []), this.id = ss
          }
        };
        return (0, cs.q)(Ms, "ThreeMfBaseMaterials"), (() => {
          const gs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          qs = [xb({
            name: "id"
          })], (0, cs.i)(null, null, qs, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: ss => "id" in ss,
              get: ss => ss.id,
              set: (ss, Ms) => {
                ss.id = Ms
              }
            },
            metadata: gs
          }, Ys, bs), (0, cs.i)(null, ss = {
            value: Ms
          }, Ps, {
            kind: "class",
            name: Ms.name,
            metadata: gs
          }, null, as), Ms = ss.value, gs && Object.defineProperty(Ms, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: gs
          }), (0, cs.m)(Ms, as)
        })(), Ms
      })(),
      lg = (() => {
        let ss, Ms, qs, Ps, as = [Ib({
            ns: ag,
            name: "base"
          })],
          Ys = [],
          bs = [],
          gs = [],
          vs = [],
          Fs = [];
        Ms = class {
          constructor(ss, Ms) {
            this.name = (0, cs.m)(this, bs, void 0), this.displaycolor = ((0, cs.m)(this, gs), (0, cs.m)(this, vs, void 0)), (0, cs.m)(this, Fs), this.name = ss, this.displaycolor = Ms
          }
        };
        return (0, cs.q)(Ms, "ThreeMfBase"), (() => {
          const zs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          qs = [xb({
            name: "name"
          })], Ps = [xb({
            name: "displaycolor"
          })], (0, cs.i)(null, null, qs, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ss => "name" in ss,
              get: ss => ss.name,
              set: (ss, Ms) => {
                ss.name = Ms
              }
            },
            metadata: zs
          }, bs, gs), (0, cs.i)(null, null, Ps, {
            kind: "field",
            name: "displaycolor",
            static: !1,
            private: !1,
            access: {
              has: ss => "displaycolor" in ss,
              get: ss => ss.displaycolor,
              set: (ss, Ms) => {
                ss.displaycolor = Ms
              }
            },
            metadata: zs
          }, vs, Fs), (0, cs.i)(null, ss = {
            value: Ms
          }, as, {
            kind: "class",
            name: Ms.name,
            metadata: zs
          }, null, Ys), Ms = ss.value, zs && Object.defineProperty(Ms, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: zs
          }), (0, cs.m)(Ms, Ys)
        })(), Ms
      })(),
      Ag = (() => {
        let ss, Ms, qs = [Ib({
            ns: ag,
            name: "build"
          })],
          Ps = [];
        Ms = class {
          constructor() {
            this.item = []
          }
        };
        return (0, cs.q)(Ms, "ThreeMfBuild"), (() => {
          const as = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, cs.i)(null, ss = {
            value: Ms
          }, qs, {
            kind: "class",
            name: Ms.name,
            metadata: as
          }, null, Ps), Ms = ss.value, as && Object.defineProperty(Ms, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: as
          }), (0, cs.m)(Ms, Ps)
        })(), Ms
      })(),
      fg = (() => {
        let ss, Ms, qs, Ps, as, Ys = [Ib({
            ns: ag,
            name: "item"
          })],
          bs = [],
          gs = [],
          vs = [],
          Fs = [],
          zs = [],
          Xs = [],
          ds = [];
        Ms = class {
          constructor(ss, Ms, qs) {
            this.objectid = (0, cs.m)(this, gs, void 0), this.transform = ((0, cs.m)(this, vs), (0, cs.m)(this, Fs, void 0)), this.partnumber = ((0, cs.m)(this, zs), (0, cs.m)(this, Xs, void 0)), this.metadatagroup = (0, cs.m)(this, ds), this.objectid = ss, this.transform = Ms, this.partnumber = qs
          }
        };
        return (0, cs.q)(Ms, "ThreeMfItem"), (() => {
          const os = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          qs = [xb({
            name: "objectid"
          })], Ps = [xb({
            name: "transform",
            formatter: Qg
          })], as = [xb({
            name: "partnumber"
          })], (0, cs.i)(null, null, qs, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: ss => "objectid" in ss,
              get: ss => ss.objectid,
              set: (ss, Ms) => {
                ss.objectid = Ms
              }
            },
            metadata: os
          }, gs, vs), (0, cs.i)(null, null, Ps, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: ss => "transform" in ss,
              get: ss => ss.transform,
              set: (ss, Ms) => {
                ss.transform = Ms
              }
            },
            metadata: os
          }, Fs, zs), (0, cs.i)(null, null, as, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: ss => "partnumber" in ss,
              get: ss => ss.partnumber,
              set: (ss, Ms) => {
                ss.partnumber = Ms
              }
            },
            metadata: os
          }, Xs, ds), (0, cs.i)(null, ss = {
            value: Ms
          }, Ys, {
            kind: "class",
            name: Ms.name,
            metadata: os
          }, null, bs), Ms = ss.value, os && Object.defineProperty(Ms, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: os
          }), (0, cs.m)(Ms, bs)
        })(), Ms
      })();
    class Rg {
      constructor(ss, Ms) {
        this._object = new pg(ss, Ms)
      }
      withName(ss) {
        return this._object.name = ss, this
      }
      withThumbnail(ss) {
        return this._object.thumbnail = ss, this
      }
      withProperty(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._object.pid = ss, this._object.id = Ms, this
      }
      build() {
        return this._object
      }
      reset(ss, Ms) {
        this._object = new pg(ss, Ms)
      }
    }
    class yg extends Rg {
      constructor(ss) {
        super(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gg.model), this._object.content = new xg
      }
      withComponent(ss, Ms) {
        return this._object.content.component.push(new Lg(ss, Ms)), this
      }
    }
    class Cg extends Rg {
      constructor(ss) {
        super(ss, gg.model)
      }
      withPostProcessHandlers(ss, Ms) {
        return this._vh = ss, this._th = Ms, this
      }
      withData(ss) {
        return this._object.content = this._buildMesh(ss), this
      }
      withMaterial(ss, Ms) {
        return this._object.pid = ss, this._object.pindex = Ms, this
      }
      _buildMesh(ss) {
        const Ms = this._buildVertices(ss.positions),
          qs = this._buildTriangle(ss.indices);
        return new Hg(Ms, qs)
      }
      _buildVertices(ss) {
        const Ms = new Kg;
        if (ss)
          for (let qs = 0; qs < ss.length;) {
            const Ps = ss[qs++],
              as = ss[qs++],
              Ys = ss[qs++];
            let bs = new ng(Ps, as, Ys);
            this._vh && (bs = this._vh(bs)), Ms.vertex.push(bs)
          }
        return Ms
      }
      _buildTriangle(ss) {
        const Ms = new Ig;
        if (ss)
          for (let qs = 0; qs < ss.length;) {
            const Ps = ss[qs++],
              as = ss[qs++],
              Ys = ss[qs++];
            let bs = new kg(Ps, as, Ys);
            this._th && (bs = this._th(bs)), Ms.triangle.push(bs)
          }
        return Ms
      }
    }
    class eg {
      constructor(ss) {
        this._m = new Tg(ss)
      }
      withColor(ss, Ms) {
        this._m.base = this._m.base ?? [];
        let qs = this._m.base.find((Ms => Ms.name.toLowerCase() === ss.toLowerCase()));
        return qs ? (qs.displaycolor = this._rgbaToHex(Ms), this) : (qs = new lg(ss, this._rgbaToHex(Ms)), this._m.base.push(qs), this)
      }
      build() {
        return this._m
      }
      _rgbaToHex(ss) {
        const Ms = ss => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(ss, 1 / 2.2)))),
          qs = Ms(ss.r).toString(16).padStart(2, "0").toUpperCase(),
          Ps = Ms(ss.g).toString(16).padStart(2, "0").toUpperCase(),
          as = Ms(ss.b).toString(16).padStart(2, "0").toUpperCase();
        if ("number" === typeof ss.a) {
          return `#${qs}${Ps}${as}${Math.round(Math.min(255,Math.max(0,255*ss.a))).toString(16).padStart(2,"0").toUpperCase()}`
        }
        return `#${qs}${Ps}${as}`
      }
    }
    class hg {
      constructor() {
        this._model = new Wg, this._objects = new Map
      }
      withMetaData(ss, Ms, qs, Ps) {
        return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new Eg(ss, Ms, qs, Ps)), this
      }
      withMaterial(ss) {
        return ss instanceof eg && (ss = ss.build()), ss && (this._model.resources = this._model.resources ?? new Sg, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(ss)), this
      }
      withMesh(ss) {
        return ss instanceof Cg && (ss = ss.build()), this._model.resources = this._model.resources ?? new Sg, this._model.resources.object.push(ss), this
      }
      withComponents(ss) {
        return ss instanceof yg && (ss = ss.build()), this._model.resources = this._model.resources ?? new Sg, this._model.resources.object.push(ss), this
      }
      withBuild(ss, Ms, qs) {
        return this._model.build = this._model.build ?? new Ag, this._model.build.item?.push(new fg(ss, Ms, qs)), this
      }
      withUnit(ss) {
        return this._model.unit = ss, this
      }
      reset() {
        return this._model = new Wg, this._objects = new Map, this
      }
      build() {
        if (!this._model.resources?.object?.length) throw new Error("Invalid state: resources MUST be defined ");
        if (!this._model.build?.item?.length) throw new Error("Invalid state: Build MUST be defined ");
        return this._model
      }
    }
    hg.KnownMetaSet = new Set(Wg.KnownMeta.map((ss => ss.toLowerCase())));
    class Ng {
      withContentType(ss) {
        this._cts || (this._cts = new ig);
        const Ms = this._cts.items;
        return Ms.some((Ms => Ms.ext === ss.ext && Ms.ct === ss.ct)) || Ms.push(ss), this
      }
      withRelationship(ss) {
        this._rs || (this._rs = new tg);
        const Ms = this._rs.items;
        return Ms.some((Ms => Ms.id === ss.id)) || Ms.push(ss), this.withContentType(new Dg("rels", zg.Relationships)), this
      }
      withModel(ss) {
        return ss instanceof hg && (ss = ss.build()), this._m = ss, this.withContentType(new Dg("model", zg.Model)), this
      }
      build() {
        if (!this._m) throw new Error("Invalid state: you Must provide at least a model.");
        const ss = `${dg}${og}`;
        if (!this._rs) {
          const Ms = `/${ss}`;
          this.withRelationship(new Gg("rel0", Jg.ThreeDimModel, Ms))
        }
        return new Zg(this._cts, this._rs, this._m)
      }
    }
    class ug {
      constructor(ss) {
        this._o = ss
      }
      get options() {
        return this._o
      }
      async serializeAsync(ss) {
        const Ms = await this.ensureZipLibReadyAsync();
        if (!Ms) return;
        const qs = Ms.Zip,
          Ps = Ms.ZipDeflate;
        if (!qs || !Ps) throw new Error("fflate Zip / ZipDeflate not available");
        const as = function(ss, Ms, qs) {
          const as = new Ps(Ms, {
            level: 6
          });
          ss.add(as);
          const Ys = function(ss) {
              return {
                push: (Ms, qs) => ss.push(Ms, qs)
              }
            }(as),
            bs = new Pg(Ys),
            gs = new Mg(bs).dec("1.0", "UTF-8");
          new jb(gs).serialize(qs), bs.finish()
        };
        for (var Ys = arguments.length, bs = new Array(Ys > 1 ? Ys - 1 : 0), gs = 1; gs < Ys; gs++) bs[gs - 1] = arguments[gs];
        const vs = this.toDocument(...bs);
        if (!vs) return;
        const Fs = new qs(ss);
        as(Fs, Og, vs.contentTypes), as(Fs, `${Xg}${Bg}`, vs.relationships), as(Fs, `${dg}${og}`, vs.model), Fs.end()
      }
      toDocument() {
        const ss = (new hg).withUnit(this._o?.unit ?? bg.millimeter);
        if (this.options.metadata)
          for (const as in this.options.metadata) ss.withMetaData(as, this.options.metadata[as]);
        for (var Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
        return (new Ng).withModel(this.toModel(ss, ...qs)).build()
      }
    }
    class Vg {
      static async SerializeToMemoryAsync(ss) {
        const Ms = new Array;
        let qs = 0;
        for (var Ps = arguments.length, as = new Array(Ps > 1 ? Ps - 1 : 0), Ys = 1; Ys < Ps; Ys++) as[Ys - 1] = arguments[Ys];
        if (await ss.serializeAsync((function(ss, Ps, as) {
            Ms.push(Ps), qs += Ps.length
          }), ...as), !qs) return;
        const bs = new Uint8Array(qs);
        let gs = 0;
        for (const vs of Ms) bs.set(vs, gs), gs += vs.length;
        return bs
      }
    }
    class wg {}
    wg.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class rg {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._from = ss, this._to = Ms, this._step = qs, this._i = ss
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
    class jg extends ug {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super({
          ...jg.DefaultOptions,
          ...ss
        })
      }
      toModel(ss) {
        for (var Ms = arguments.length, qs = new Array(Ms > 1 ? Ms - 1 : 0), Ps = 1; Ps < Ms; Ps++) qs[Ps - 1] = arguments[Ps];
        qs = qs.filter((ss => ss instanceof XP.e || ss instanceof os.d));
        const as = new rg,
          Ys = ss,
          bs = new Map,
          gs = this.options.exportInstances ? [] : null;
        for (let vs = 0; vs < qs.length; vs++) {
          const ss = qs[vs];
          if (ss instanceof os.d) {
            gs?.push(ss);
            continue
          }
          const Ms = ss.name || `mesh${vs}`,
            Ps = ss.getWorldMatrix(),
            Fs = this._handleBabylonTo3mfMatrixTransformToRef(Ps, Ug.Zero()),
            zs = ss.iH;
          if (void 0 === zs) continue;
          const Xs = 1 == zs.length;
          for (let qs = 0; qs < zs.length; qs++) {
            const Ps = zs[qs],
              gs = this._extractSubMesh(ss, Ps);
            if (gs) {
              const ss = Xs ? `${Ms}` : `${Ms}_${qs}`,
                vs = new Cg(as.next()).withData(gs).withName(ss).build();
              Ys.withMesh(vs), Ys.withBuild(vs.id, Fs), bs.set(Ps, vs)
            }
          }
        }
        if (gs && gs.length) {
          const ss = this._groupBy(gs, (ss => ss.Szs));
          for (const [Ms, qs] of Array.from(ss.entries()))
            if (qs && qs.length)
              for (let ss = 0; ss < qs.length; ss++) {
                const Ps = qs[ss].getWorldMatrix(),
                  as = Ms.iH;
                for (let ss = 0; ss < as.length; ss++) {
                  const Ms = as[ss],
                    qs = bs.get(Ms);
                  qs && Ys.withBuild(qs.id, this._handleBabylonTo3mfMatrixTransformToRef(Ps, Ug.Zero()))
                }
              }
        }
        return Ys.build()
      }
      async ensureZipLibReadyAsync() {
        return this._fflateReadyPromise || (this._fflateReadyPromise = (async () => {
          const ss = globalThis;
          return ss.fflate || await as.Tools.LoadScriptAsync(wg.FFLATEUrl), ss.fflate
        })()), await this._fflateReadyPromise
      }
      _extractSubMesh(ss, Ms) {
        const qs = ss.Mgs();
        if (!qs) return;
        const Ps = ss.getVerticesData(jg._PositionKind);
        if (!Ps) return;
        if (0 == Ms.indexStart && Ms.indexCount == qs.length) return {
          positions: Ps,
          indices: qs
        };
        const as = Ms.indexStart,
          Ys = new Map,
          bs = [],
          gs = new Uint32Array(Ms.indexCount);
        for (let vs = 0; vs < Ms.indexCount; vs++) {
          const ss = qs[as + vs];
          let Ms = Ys.get(ss);
          if (void 0 === Ms) {
            Ms = Ys.size, Ys.set(ss, Ms);
            const qs = 3 * ss;
            bs.push(Ps[qs], Ps[qs + 1], Ps[qs + 2])
          }
          gs[vs] = Ms
        }
        return {
          positions: new Float32Array(bs),
          indices: gs
        }
      }
      _groupBy(ss, Ms) {
        const qs = new Map;
        for (const Ps of ss) {
          const ss = Ms(Ps),
            as = qs.get(ss);
          as ? as.push(Ps) : qs.set(ss, [Ps])
        }
        return qs
      }
      _handleBabylonTo3mfMatrixTransformToRef(ss, Ms) {
        const qs = ss.multiplyToRef(jg._R_BJS_TO_3MF, As.c.Zero()).m;
        return Ms.values = [qs[0], qs[1], qs[2], qs[4], qs[5], qs[6], qs[8], qs[9], qs[10], qs[12], qs[13], qs[14]], Ms
      }
    }
    jg.DefaultOptions = {
      unit: bg.meter,
      exportInstances: !1
    }, jg._PositionKind = "position", jg._R_BJS_TO_3MF = As.c.RotationX(Math.PI / 2).multiply(As.c.Scaling(1, -1, 1))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);