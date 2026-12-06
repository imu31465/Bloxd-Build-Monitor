export const id = 289;
export const ids = [289, 294];
export const modules = {
  56722: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ps
    });
    var ks = ts(56654),
      os = ts(43579);
    let Es = !1;

    function Ps() {
      Es || (Es = !0, os.c.prototype._sphericalPolynomialTargetSize = 0, os.c.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(os.c.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = ks.c.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((ss => {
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
  40275: (ss, Cs, ts) => {
    ts.d(Cs, {
      Color3: () => ks.c,
      d: () => ks.f
    });
    var ks = ts(40282);
    (0, ks.g)()
  },
  40833: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os
    });
    var ks = ts(40841);
    class os {
      static GetPlanes(ss) {
        const Cs = [];
        for (let ts = 0; ts < 6; ts++) Cs.push(new ks.c(0, 0, 0, 0));
        return os.GetPlanesToRef(ss, Cs), Cs
      }
      static GetNearPlaneToRef(ss, Cs) {
        const ts = ss.m;
        Cs.normal.x = ts[3] + ts[2], Cs.normal.y = ts[7] + ts[6], Cs.normal.z = ts[11] + ts[10], Cs.d = ts[15] + ts[14], Cs.normalize()
      }
      static GetFarPlaneToRef(ss, Cs) {
        const ts = ss.m;
        Cs.normal.x = ts[3] - ts[2], Cs.normal.y = ts[7] - ts[6], Cs.normal.z = ts[11] - ts[10], Cs.d = ts[15] - ts[14], Cs.normalize()
      }
      static GetLeftPlaneToRef(ss, Cs) {
        const ts = ss.m;
        Cs.normal.x = ts[3] + ts[0], Cs.normal.y = ts[7] + ts[4], Cs.normal.z = ts[11] + ts[8], Cs.d = ts[15] + ts[12], Cs.normalize()
      }
      static GetRightPlaneToRef(ss, Cs) {
        const ts = ss.m;
        Cs.normal.x = ts[3] - ts[0], Cs.normal.y = ts[7] - ts[4], Cs.normal.z = ts[11] - ts[8], Cs.d = ts[15] - ts[12], Cs.normalize()
      }
      static GetTopPlaneToRef(ss, Cs) {
        const ts = ss.m;
        Cs.normal.x = ts[3] - ts[1], Cs.normal.y = ts[7] - ts[5], Cs.normal.z = ts[11] - ts[9], Cs.d = ts[15] - ts[13], Cs.normalize()
      }
      static GetBottomPlaneToRef(ss, Cs) {
        const ts = ss.m;
        Cs.normal.x = ts[3] + ts[1], Cs.normal.y = ts[7] + ts[5], Cs.normal.z = ts[11] + ts[9], Cs.d = ts[15] + ts[13], Cs.normalize()
      }
      static GetPlanesToRef(ss, Cs) {
        os.GetNearPlaneToRef(ss, Cs[0]), os.GetFarPlaneToRef(ss, Cs[1]), os.GetLeftPlaneToRef(ss, Cs[2]), os.GetRightPlaneToRef(ss, Cs[3]), os.GetTopPlaneToRef(ss, Cs[4]), os.GetBottomPlaneToRef(ss, Cs[5])
      }
      static IsPointInFrustum(ss, Cs) {
        for (let ts = 0; ts < 6; ts++)
          if (Cs[ts].dotCoordinate(ss) < 0) return !1;
        return !0
      }
    }
  },
  40841: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => os
    });
    var ks = ts(40170);
    class os {
      constructor(ss, Cs, ts, os) {
        this.normal = new ks.r(ss, Cs, ts), this.d = os
      }
      xOs() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new os(this.normal.x, this.normal.y, this.normal.z, this.d)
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
        let Cs = 0;
        return 0 !== ss && (Cs = 1 / ss), this.normal.x *= Cs, this.normal.y *= Cs, this.normal.z *= Cs, this.d *= Cs, this
      }
      transform(ss) {
        const Cs = os._TmpMatrix;
        ss.invertToRef(Cs);
        const ts = Cs.m,
          ks = this.normal.x,
          Es = this.normal.y,
          Ps = this.normal.z,
          Os = this.d,
          zs = ks * ts[0] + Es * ts[1] + Ps * ts[2] + Os * ts[3],
          hs = ks * ts[4] + Es * ts[5] + Ps * ts[6] + Os * ts[7],
          ps = ks * ts[8] + Es * ts[9] + Ps * ts[10] + Os * ts[11],
          xs = ks * ts[12] + Es * ts[13] + Ps * ts[14] + Os * ts[15];
        return new os(zs, hs, ps, xs)
      }
      dotCoordinate(ss) {
        return this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z + this.d
      }
      copyFromPoints(ss, Cs, ts) {
        const ks = Cs.x - ss.x,
          os = Cs.y - ss.y,
          Es = Cs.z - ss.z,
          Ps = ts.x - ss.x,
          Os = ts.y - ss.y,
          zs = ts.z - ss.z,
          hs = os * zs - Es * Os,
          ps = Es * Ps - ks * zs,
          xs = ks * Os - os * Ps,
          Ds = Math.sqrt(hs * hs + ps * ps + xs * xs);
        let qs;
        return qs = 0 !== Ds ? 1 / Ds : 0, this.normal.x = hs * qs, this.normal.y = ps * qs, this.normal.z = xs * qs, this.d = -(this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z), this
      }
      isFrontFacingTo(ss, Cs) {
        return ks.r.Dot(this.normal, ss) <= Cs
      }
      signedDistanceTo(ss) {
        return ks.r.Dot(ss, this.normal) + this.d
      }
      static FromArray(ss) {
        return new os(ss[0], ss[1], ss[2], ss[3])
      }
      static FromPoints(ss, Cs, ts) {
        const ks = new os(0, 0, 0, 0);
        return ks.copyFromPoints(ss, Cs, ts), ks
      }
      static FromPositionAndNormal(ss, Cs) {
        const ts = new os(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(ss, Cs, ts)
      }
      static FromPositionAndNormalToRef(ss, Cs, ts) {
        return ts.normal.UW(Cs), ts.normal.normalize(), ts.d = -ss.dot(ts.normal), ts
      }
      static SignedDistanceToPlaneFromPositionAndNormal(ss, Cs, ts) {
        const os = -(Cs.x * ss.x + Cs.y * ss.y + Cs.z * ss.z);
        return ks.r.Dot(ts, Cs) + os
      }
    }
    os._TmpMatrix = ks.b.Identity()
  },
  40163: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      Matrix: () => ks.b,
      Quaternion: () => ks.d,
      RegisterMathVector: () => ks.g,
      TmpVectors: () => ks.j,
      Vector2: () => ks.n,
      pH: () => ks.r,
      Vector4: () => ks.u
    });
    var ks = ts(40170);
    (0, ks.g)()
  },
  41185: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ks
    });
    class ks {
      constructor(ss, Cs, ts, ks) {
        this.x = ss, this.y = Cs, this.width = ts, this.height = ks
      }
      toGlobal(ss, Cs) {
        return new ks(this.x * ss, this.y * Cs, this.width * ss, this.height * Cs)
      }
      toGlobalToRef(ss, Cs, ts) {
        return ts.x = this.x * ss, ts.y = this.y * Cs, ts.width = this.width * ss, ts.height = this.height * Cs, this
      }
      clone() {
        return new ks(this.x, this.y, this.width, this.height)
      }
    }
  },
  56654: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => hs
    });
    var ks = ts(40170),
      os = ts(40206),
      Es = ts(43572),
      Ps = ts(40179),
      Os = ts(40282);
    class zs {
      constructor(ss, Cs, ts, ks) {
        this.name = ss, this.worldAxisForNormal = Cs, this.worldAxisForFileX = ts, this.worldAxisForFileY = ks
      }
    }
    class hs {
      static _NearestPow2Floor(ss) {
        return ss <= 1 ? 1 : 1 << Math.floor(Math.log2(ss))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(ss) {
        if (!ss.isCube) return null;
        ss.JY()?.zH().flushFramebuffer();
        const Cs = ss.getSize().width,
          ts = ss._sphericalPolynomialTargetSize,
          ks = ts > 0 ? this._NearestPow2Floor(ts) : 0,
          os = !ss.noMipmap && !0 === ss._texture?.generateMipMaps,
          Es = ks > 0 && ks < Cs && os,
          Ps = Es ? Math.max(0, Math.round(Math.log2(Cs / ks))) : 0,
          Os = Es ? Math.max(1, Math.floor(Cs / Math.pow(2, Ps))) : Cs,
          zs = ss.readPixels(0, Ps, void 0, !1),
          hs = ss.readPixels(1, Ps, void 0, !1);
        let ps, xs;
        ss.isRenderTarget ? (ps = ss.readPixels(3, Ps, void 0, !1), xs = ss.readPixels(2, Ps, void 0, !1)) : (ps = ss.readPixels(2, Ps, void 0, !1), xs = ss.readPixels(3, Ps, void 0, !1));
        const Ds = ss.readPixels(4, Ps, void 0, !1),
          qs = ss.readPixels(5, Ps, void 0, !1),
          fs = ss.gammaSpace,
          Hs = ks > 0 && ks < Cs && !Es;
        return new Promise((ss => {
          Promise.all([hs, zs, ps, xs, Ds, qs]).then((ts => {
            let [os, Es, Ps, zs, hs, ps] = ts, xs = Os;
            if (Hs) {
              const ss = 4;
              os = this._DownsampleFace(os, Cs, ks, ss), Es = this._DownsampleFace(Es, Cs, ks, ss), Ps = this._DownsampleFace(Ps, Cs, ks, ss), zs = this._DownsampleFace(zs, Cs, ks, ss), hs = this._DownsampleFace(hs, Cs, ks, ss), ps = this._DownsampleFace(ps, Cs, ks, ss), xs = ks
            }
            const Ds = {
              size: xs,
              right: Es,
              left: os,
              up: Ps,
              down: zs,
              front: hs,
              back: ps,
              format: 5,
              type: os instanceof Float32Array ? 1 : 0,
              gammaSpace: fs
            };
            ss(this.ConvertCubeMapToSphericalPolynomial(Ds))
          }))
        }))
      }
      static _AreaElement(ss, Cs) {
        return Math.atan2(ss * Cs, Math.sqrt(ss * ss + Cs * Cs + 1))
      }
      static _DownsampleFace(ss, Cs, ts, ks) {
        const os = ss instanceof Float32Array ? ss : Float32Array.from(ss),
          Es = ts * ts * ks,
          Ps = new Float32Array(Es),
          Os = Cs / ts,
          zs = 1 / (Os * Os);
        for (let ps = 0; ps < ts; ps++) {
          const ss = Math.floor(ps * Os),
            Es = Math.floor((ps + 1) * Os);
          for (let hs = 0; hs < ts; hs++) {
            const xs = Math.floor(hs * Os),
              Ds = Math.floor((hs + 1) * Os),
              qs = (ps * ts + hs) * ks;
            for (let ts = 0; ts < ks; ts++) {
              let Os = 0;
              for (let Ps = ss; Ps < Es; Ps++)
                for (let ss = xs; ss < Ds; ss++) Os += os[(Ps * Cs + ss) * ks + ts];
              Ps[qs + ts] = Os * zs
            }
          }
        }
        if (ss instanceof Float32Array) return Ps;
        const hs = new(0, ss.constructor)(Es);
        for (let ps = 0; ps < Es; ps++) hs[ps] = Ps[ps] + .5 | 0;
        return hs
      }
      static ConvertCubeMapToSphericalPolynomial(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const ts = Cs > 0 ? this._NearestPow2Floor(Cs) : 0;
        if (ts > 0 && ss.size > ts) {
          const Cs = 5 === ss.format ? 4 : 3,
            ks = ["right", "left", "up", "down", "front", "back"],
            os = {};
          for (const Es of ks) os[Es] = this._DownsampleFace(ss[Es], ss.size, ts, Cs);
          ss = {
            ...ss,
            ...os,
            size: ts
          }
        }
        const ks = new Es.d;
        let zs = 0;
        const hs = 2 / ss.size,
          ps = hs,
          xs = .5 * hs,
          Ds = xs - 1;
        for (let Es = 0; Es < 6; Es++) {
          const Cs = this._FileFaces[Es],
            ts = ss[Cs.name];
          let qs = Ds;
          const fs = 5 === ss.format ? 4 : 3;
          for (let Es = 0; Es < ss.size; Es++) {
            let Hs = Ds;
            for (let ps = 0; ps < ss.size; ps++) {
              const Ds = Cs.worldAxisForFileX.scale(Hs).add(Cs.worldAxisForFileY.scale(qs)).add(Cs.worldAxisForNormal);
              Ds.normalize();
              const Ts = this._AreaElement(Hs - xs, qs - xs) - this._AreaElement(Hs - xs, qs + xs) - this._AreaElement(Hs + xs, qs - xs) + this._AreaElement(Hs + xs, qs + xs);
              let Ms = ts[Es * ss.size * fs + ps * fs + 0],
                ws = ts[Es * ss.size * fs + ps * fs + 1],
                Xs = ts[Es * ss.size * fs + ps * fs + 2];
              isNaN(Ms) && (Ms = 0), isNaN(ws) && (ws = 0), isNaN(Xs) && (Xs = 0), 0 === ss.type && (Ms /= 255, ws /= 255, Xs /= 255), ss.gammaSpace && (Ms = Math.pow((0, os.Clamp)(Ms), Ps.h), ws = Math.pow((0, os.Clamp)(ws), Ps.h), Xs = Math.pow((0, os.Clamp)(Xs), Ps.h));
              const As = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const ss = Math.max(Ms, ws, Xs);
                if (ss > As) {
                  const Cs = As / ss;
                  Ms *= Cs, ws *= Cs, Xs *= Cs
                }
              } else Ms = (0, os.Clamp)(Ms, 0, As), ws = (0, os.Clamp)(ws, 0, As), Xs = (0, os.Clamp)(Xs, 0, As);
              const Ss = new Os.c(Ms, ws, Xs);
              ks.addLight(Ds, Ss, Ts), zs += Ts, Hs += hs
            }
            qs += ps
          }
        }
        const qs = 6 * (4 * Math.PI) / 6 / zs;
        return ks.scaleInPlace(qs), ks.convertIncidentRadianceToIrradiance(), ks.convertIrradianceToLambertianRadiance(), Es.e.FromHarmonics(ks)
      }
    }
    hs._FileFaces = [new zs("right", new ks.r(1, 0, 0), new ks.r(0, 0, -1), new ks.r(0, -1, 0)), new zs("left", new ks.r(-1, 0, 0), new ks.r(0, 0, 1), new ks.r(0, -1, 0)), new zs("up", new ks.r(0, 1, 0), new ks.r(1, 0, 0), new ks.r(0, 0, 1)), new zs("down", new ks.r(0, -1, 0), new ks.r(1, 0, 0), new ks.r(0, 0, -1)), new zs("front", new ks.r(0, 0, 1), new ks.r(1, 0, 0), new ks.r(0, -1, 0)), new zs("back", new ks.r(0, 0, -1), new ks.r(-1, 0, 0), new ks.r(0, -1, 0))], hs.MAX_HDRI_VALUE = 4096, hs.PRESERVE_CLAMPED_COLORS = !1
  },
  56536: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ks.j,
      c: () => ks.q
    });
    var ks = ts(43632);
    (0, ks.u)()
  },
  40984: (ss, Cs, ts) => {
    function ks() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
        const Cs = 16 * Math.random() | 0;
        return ("x" === ss ? Cs : 3 & Cs | 8).toString(16)
      }))
    }
    ts.d(Cs, {
      d: () => ks
    })
  },
  56687: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es
    });
    var ks = ts(56679),
      os = ts(56694);
    class Es {
      static ExpandRGBDTexture(ss) {
        const Cs = ss._texture;
        if (!Cs || !ss.isRGBD) return;
        const os = Cs.zH(),
          Es = os.getCaps(),
          Ps = Cs.isReady;
        let Os = !1;
        Es.textureHalfFloatRender && Es.textureHalfFloatLinearFiltering ? (Os = !0, Cs.type = 2) : Es.textureFloatRender && Es.textureFloatLinearFiltering && (Os = !0, Cs.type = 1), Os && (Cs.isReady = !1, Cs._isRGBD = !1, Cs.invertY = !1);
        const zs = async () => {
          const Es = os.isWebGPU,
            Ps = Es ? 1 : 0;
          Cs.isReady = !1, Es ? await ts.e(694).then((() => ts(67302))) : await ts.e(676).then((() => ts(67309)));
          const Os = new ks.d("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, os, !1, void 0, Cs.type, void 0, null, !1, void 0, Ps);
          Os.externalTextureSamplerBinding = !0;
          const zs = os.createRenderTargetTexture(Cs.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: Cs.samplingMode,
            type: Cs.type,
            format: 5
          });
          Os.onEffectCreatedObservable.addOnce((ts => {
            ts.executeWhenCompiled((() => {
              Os.onApply = ss => {
                ss._bindTexture("textureSampler", Cs), ss.setFloat2("scale", 1, 1)
              }, ss.JY()?.postProcessManager.directRender([Os], zs, !0), os.restoreDefaultFramebuffer(), os._releaseTexture(Cs), Os && Os.dispose(), zs._swapAndDie(Cs), Cs.isReady = !0
            }))
          }))
        };
        Os && (Ps ? zs() : ss.onLoadObservable.addOnce(zs))
      }
      static async EncodeTextureToRGBD(ss, Cs) {
        let ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return Cs.zH().isWebGPU ? await ts.e(695).then((() => ts(67319))) : await ts.e(677).then((() => ts(67317))), await (0, os.d)("rgbdEncode", ss, Cs, ks, 1, 5)
      }
    }
  },
  67141: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      AsyncLoop: () => ks.e,
      RegisterTools: () => ks.g,
      Tools: () => ks.h,
      className: () => ks.i
    });
    var ks = ts(43686);
    (0, ks.g)()
  },
  56737: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os
    });
    class ks {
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
        for (const Cs of this._workerInfos)
          if (Cs.idle) return this._execute(Cs, ss), !0;
        return !1
      }
      _execute(ss, Cs) {
        ss.idle = !1, ss.workerPromise.then((ts => {
          Cs(ts, (() => {
            const Cs = this._pendingActions.shift();
            Cs ? this._execute(ss, Cs) : ss.idle = !0
          }))
        }))
      }
    }
    class os extends ks {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : os.DefaultOptions;
        super([]), this._maxWorkers = ss, this._createWorkerAsync = Cs, this._options = ts
      }
      push(ss) {
        if (!this._executeOnIdleWorker(ss))
          if (this._workerInfos.length < this._maxWorkers) {
            const Cs = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(Cs), this._execute(Cs, ss)
          } else this._pendingActions.push(ss)
      }
      _execute(ss, Cs) {
        ss.timeoutId && (clearTimeout(ss.timeoutId), delete ss.timeoutId), super._execute(ss, ((ts, ks) => {
          Cs(ts, (() => {
            ks(), ss.idle && (ss.timeoutId = setTimeout((() => {
              ss.workerPromise.then((ss => {
                ss.terminate()
              }));
              const Cs = this._workerInfos.indexOf(ss); - 1 !== Cs && this._workerInfos.splice(Cs, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    os.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  },
  67174: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      AbstractThreeMfSerializer: () => mO,
      BVHExporter: () => bP,
      ContentTypeFileName: () => XO,
      DefaultXmlSerializerFormatOptions: () => YP,
      DefaultXmlSerializerNumberOptions: () => IP,
      EXT_lights_area: () => Ao,
      EXT_mesh_gpu_instancing: () => rk,
      EXT_texture_avif: () => pP,
      EXT_texture_webp: () => PP,
      GLTF2Export: () => yk,
      GLTFData: () => hs,
      GetXmlFieldMeta: () => iP,
      GetXmlName: () => rP,
      IsQualifiedName: () => cP,
      KHR_draco_mesh_compression: () => Co,
      KHR_interactivity: () => qo,
      KHR_lights_punctual: () => ho,
      KHR_materials_anisotropy: () => vo,
      KHR_materials_clearcoat: () => Bo,
      KHR_materials_coat: () => go,
      KHR_materials_diffuse_roughness: () => rE,
      KHR_materials_diffuse_transmission: () => Zo,
      KHR_materials_dispersion: () => Yo,
      KHR_materials_emissive_strength: () => jo,
      KHR_materials_fuzz: () => TE,
      KHR_materials_ior: () => kE,
      KHR_materials_iridescence: () => OE,
      KHR_materials_openpbr: () => IE,
      KHR_materials_sheen: () => xE,
      KHR_materials_specular: () => AE,
      KHR_materials_transmission: () => vE,
      KHR_materials_unlit: () => FE,
      KHR_materials_volume: () => KE,
      KHR_materials_volume_scatter: () => UE,
      KHR_texture_basisu: () => tP,
      KHR_texture_transform: () => NE,
      Known3mfRelationshipTypes: () => AO,
      KnownI3mfContentType: () => fO,
      Matrix3d: () => VO,
      MatrixFormatter: () => GO,
      ModelFileName: () => MO,
      NumberFormatter: () => NP,
      OBJExport: () => Ps,
      Object3dDirName: () => TO,
      OpenXmlContentTypesNamespace: () => DO,
      OpenXmlRelationshipsNamespace: () => qO,
      RegisterEXT_lights_area: () => uo,
      RegisterEXT_mesh_gpu_instancing: () => Qk,
      RegisterEXT_texture_avif: () => DP,
      RegisterEXT_texture_webp: () => zP,
      RegisterKHR_draco_mesh_compression: () => ko,
      RegisterKHR_interactivity: () => Ho,
      RegisterKHR_lights_punctual: () => xo,
      RegisterKHR_materials_anisotropy: () => Go,
      RegisterKHR_materials_clearcoat: () => co,
      RegisterKHR_materials_coat: () => yo,
      RegisterKHR_materials_diffuse_roughness: () => QE,
      RegisterKHR_materials_diffuse_transmission: () => Jo,
      RegisterKHR_materials_dispersion: () => No,
      RegisterKHR_materials_emissive_strength: () => CE,
      RegisterKHR_materials_fuzz: () => wE,
      RegisterKHR_materials_ior: () => EE,
      RegisterKHR_materials_iridescence: () => hE,
      RegisterKHR_materials_openpbr: () => dE,
      RegisterKHR_materials_sheen: () => qE,
      RegisterKHR_materials_specular: () => uE,
      RegisterKHR_materials_transmission: () => VE,
      RegisterKHR_materials_unlit: () => bE,
      RegisterKHR_materials_volume: () => LE,
      RegisterKHR_materials_volume_scatter: () => WE,
      RegisterKHR_texture_basisu: () => oP,
      RegisterKHR_texture_transform: () => jE,
      RelationshipDirName: () => HO,
      RelationshipFileName: () => wO,
      ResolveFormatOptions: () => eP,
      ResolveNumberOptions: () => dP,
      STLExport: () => qP,
      ST_ObjectType: () => xO,
      ST_Unit: () => pO,
      StringXmlWriter: () => PO,
      ThreeDimModelNamespace: () => zO,
      ThreeMf: () => jO,
      ThreeMfBase: () => rO,
      ThreeMfBaseMaterials: () => iO,
      ThreeMfBuild: () => ZO,
      ThreeMfComponent: () => WO,
      ThreeMfComponents: () => yO,
      ThreeMfComponentsBuilder: () => IO,
      ThreeMfContentType: () => uO,
      ThreeMfContentTypes: () => SO,
      ThreeMfDocument: () => lO,
      ThreeMfDocumentBuilder: () => NO,
      ThreeMfItem: () => QO,
      ThreeMfMaterialBuilder: () => dO,
      ThreeMfMesh: () => KO,
      ThreeMfMeshBuilder: () => YO,
      ThreeMfMeta: () => FO,
      ThreeMfMetadataGroup: () => BO,
      ThreeMfModel: () => aO,
      ThreeMfModelBuilder: () => eO,
      ThreeMfObject: () => cO,
      ThreeMfObjectBuilder: () => JO,
      ThreeMfRelationship: () => vO,
      ThreeMfRelationships: () => nO,
      ThreeMfResources: () => bO,
      ThreeMfSerializer: () => tz,
      ThreeMfSerializerGlobalConfiguration: () => sz,
      ThreeMfTriangle: () => UO,
      ThreeMfTriangles: () => gO,
      ThreeMfVertex: () => LO,
      ThreeMfVertices: () => RO,
      ToQualifiedString: () => JP,
      TokenType: () => oO,
      TriangleSetsNamespace: () => hO,
      USDZExportAsync: () => FP,
      Utf8XmlWriterToBytes: () => OO,
      XmlAttr: () => yP,
      XmlBuilder: () => EO,
      XmlElem: () => WP,
      XmlIgnore: () => UP,
      XmlName: () => gP,
      XmlNameToParts: () => QP,
      XmlSerializer: () => tO,
      _ConvertToGLTFPBRMetallicRoughness: () => Gt,
      _SolveMetallic: () => Vt,
      __IGLTFExporterExtension: () => Os
    });
    var ks = ts(40163),
      os = ts(67141),
      Es = ts(43845);
    class Ps {
      static OBJ(ss, Cs, ts, Ps) {
        const Os = [];
        let zs = 1,
          hs = 1;
        Cs && (ts || (ts = "mat"), Os.push("mtllib " + ts + ".mtl"));
        for (let ps = 0; ps < ss.length; ps++) {
          const ts = ss[ps],
            xs = ts.name || `mesh${ps}}`;
          Os.push(`o ${xs}`);
          let Ds = null;
          if (Ps) {
            const ss = ts.computeWorldMatrix(!0);
            Ds = new ks.Matrix, ss.invertToRef(Ds), ts.bakeTransformIntoVertices(ss)
          }
          if (Cs) {
            const ss = ts.material;
            ss && Os.push("usemtl " + ss.id)
          }
          const qs = ts.geometry;
          if (!qs) {
            os.Tools.Warn("No geometry is present on the mesh");
            continue
          }
          const fs = qs.getVerticesData("position"),
            Hs = qs.getVerticesData("normal"),
            Ts = qs.getVerticesData("uv"),
            Ms = qs.DOs();
          let ws = 0,
            Xs = 0;
          if (!fs || !Ms) {
            os.Tools.Warn("There are no position vertices or indices on the mesh!");
            continue
          }
          const As = ss[0].JY().useRightHandedSystem ? 1 : -1;
          for (let ss = 0; ss < fs.length; ss += 3) Os.push("v " + fs[ss] * As + " " + fs[ss + 1] + " " + fs[ss + 2]), ws++;
          if (null != Hs)
            for (let ss = 0; ss < Hs.length; ss += 3) Os.push("vn " + Hs[ss] * As + " " + Hs[ss + 1] + " " + Hs[ss + 2]);
          if (null != Ts)
            for (let ss = 0; ss < Ts.length; ss += 2) Os.push("vt " + Ts[ss] + " " + Ts[ss + 1]), Xs++;
          const Ss = ["", "", ""],
            us = (ts.material || ts.JY().defaultMaterial)._getEffectiveOrientation(ts),
            [ns, vs] = us === Es.e.ClockWiseSideOrientation ? [2, 1] : [1, 2];
          for (let ss = 0; ss < Ms.length; ss += 3) {
            const Cs = [String(Ms[ss] + zs), String(Ms[ss + ns] + zs), String(Ms[ss + vs] + zs)],
              ts = [String(Ms[ss] + hs), String(Ms[ss + ns] + hs), String(Ms[ss + vs] + hs)],
              ks = Cs,
              os = null != Ts ? ts : Ss,
              Es = null != Hs ? Cs : Ss;
            Os.push("f " + ks[0] + "/" + os[0] + "/" + Es[0] + " " + ks[1] + "/" + os[1] + "/" + Es[1] + " " + ks[2] + "/" + os[2] + "/" + Es[2])
          }
          Ps && Ds && ts.bakeTransformIntoVertices(Ds), zs += ws, hs += Xs
        }
        return Os.join("\n")
      }
      static MTL(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mat1";
        const ts = [],
          ks = ss.material;
        ts.push("newmtl " + Cs), ts.push("  Ns " + ks.specularPower.toFixed(4)), ts.push("  Ni 1.5000"), ts.push("  d " + ks.alpha.toFixed(4)), ts.push("  Tr 0.0000"), ts.push("  Tf 1.0000 1.0000 1.0000"), ts.push("  illum 2"), ts.push("  Ka " + ks.ambientColor.r.toFixed(4) + " " + ks.ambientColor.g.toFixed(4) + " " + ks.ambientColor.b.toFixed(4)), ts.push("  Kd " + ks.diffuseColor.r.toFixed(4) + " " + ks.diffuseColor.g.toFixed(4) + " " + ks.diffuseColor.b.toFixed(4)), ts.push("  Ks " + ks.specularColor.r.toFixed(4) + " " + ks.specularColor.g.toFixed(4) + " " + ks.specularColor.b.toFixed(4)), ts.push("  Ke " + ks.emissiveColor.r.toFixed(4) + " " + ks.emissiveColor.g.toFixed(4) + " " + ks.emissiveColor.b.toFixed(4));
        ks.ambientTexture && ts.push("  map_Ka " + ks.ambientTexture.name), ks.diffuseTexture && ts.push("  map_Kd " + ks.diffuseTexture.name), ks.specularTexture && ts.push("  map_Ks " + ks.specularTexture.name), ks.bumpTexture && ts.push("  map_bump -imfchan z " + ks.bumpTexture.name), ks.opacityTexture && ts.push("  map_d " + ks.opacityTexture.name);
        return ts.join("\n")
      }
    }
    var Os = 0,
      zs = ts(56536);
    class hs {
      constructor() {
        this.files = {}
      }
      get glTFFiles() {
        return this.files
      }
      downloadFiles() {
        for (const ss in this.files) {
          const Cs = this.files[ss],
            ts = new Blob([Cs], {
              type: (0, zs.b)(ss)
            });
          os.Tools.Download(ts, ss)
        }
      }
    }
    var ps = ts(44690),
      xs = ts(44637),
      Ds = ts(56526),
      qs = ts(44649),
      fs = ts(43406),
      Hs = ts(40194),
      Ts = ts(40275),
      Ms = ts(40206);
    const ws = Ms.HighestCommonFactor,
      Xs = {
        ...Ms,
        TwoPi: 2 * Math.PI,
        Sign: Math.sign,
        Log2: Math.log2,
        HCF: ws
      };
    var As = ts(56694),
      Ss = ts(44674),
      us = ts(56491),
      ns = ts(56497),
      vs = ts(56713);
    (0, vs.RegisterDumpTools)();
    var ls = ts(43585),
      Vs = ts(43588),
      Gs = ts(41872),
      as = ts(43692),
      Fs = ts(44036),
      Bs = ts(56687);
    let bs = 0;
    const cs = (ss, Cs, ts, ks) => {
        if (!ss[ts]) {
          const os = ss.useDelayedTextureLoading;
          ss.useDelayedTextureLoading = !1;
          const Es = ss._blockEntityCollection;
          ss._blockEntityCollection = !1;
          const Ps = Fs.f.CreateFromBase64String(Cs, ks + bs++, ss, !0, !1, Fs.f.BILINEAR_SAMPLINGMODE);
          ss._blockEntityCollection = Es;
          const Os = ss.zH().getLoadedTexturesCache(),
            zs = Os.indexOf(Ps.getInternalTexture()); - 1 !== zs && Os.splice(zs, 1), Ps.isRGBD = !0, Ps.wrapU = Fs.f.CLAMP_ADDRESSMODE, Ps.wrapV = Fs.f.CLAMP_ADDRESSMODE, ss[ts] = Ps, ss.useDelayedTextureLoading = os, Bs.c.ExpandRGBDTexture(Ps);
          const hs = ss.zH().OH.add((() => {
            Ps.isRGBD = !0;
            const Cs = ss.onBeforeRenderObservable.add((() => {
              Ps.isReady() && (ss.onBeforeRenderObservable.remove(Cs), Bs.c.ExpandRGBDTexture(Ps))
            }))
          }));
          ss.mY.add((() => {
            ss.zH().OH.remove(hs)
          }))
        }
        return ss[ts]
      },
      Ks = ss => cs(ss, "data:image/png;base64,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", "environmentBRDFTexture", "EnvironmentBRDFTexture"),
      Rs = ss => cs(ss, "data:image/png;base64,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", "environmentFuzzBRDFTexture", "EnvironmentFuzzBRDFTexture"),
      Ls = ss => cs(ss, "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAABGSklEQVR42u3cx4tb6brvcf0DmmpUoxrUoAY1KCgwFAZjME1jjGmMTWNs2tjY2MY2DjjinHPOOeec3dXOOeecU2VlaSksSc/9aq1X0pJKqmD3Dn3upvnCSe197v38nlfS2fscW1x+kbCMloAsFY/skEY5KbVySb7JXfkoT+WtvJGX8ol/67s8lDr+o065KW65Jl7+q/zyF3/nWTpJx+gQ/7H94pPd/Oe38yduEZds4E9dK/Wykj95GX/OYvkq8/kz58h7mcmfP41/hMnyTCbIIxkn9/nv5raMlOsyTK7IELkgg6RKBshp6ScnpI8ckd5yQHrJHvmd/3578I/QjX+E32SNdOEfobMskV9lAf+vmiOdZIZ0lKnSQSZKe/7kSv7kdjKchkoFf2q59Ke+UsafWCY9pZQ/rZQ/rUS6Umcp5k8q5k8p5k8p4k8p4k8o4u928Hc7+Dsd/F1mpWLn7zArVhWpHOlsRvYC/Yf++t8A/j8fQCxrADvTA/j6vwH8/zGAaOzX/w3g/+cBaJEuEkqMMQbg/t8A2jiA8n/+AHzB7qLFx8K2zBhAA5Q16QE8+98A/q8PwOXvLYHYePEllsO666cGcPR/A/jnDaDRN0C80Ynija8QV2K3GsBlywDe5h3AVYAvAv0X4IUH4P7fAP7bB9DgGyau0BRx6yvFGd8j9YlTUp24LF+g/gDKGwbwAqwnwD1o5QD2/VcPYMT/BmD9q94/Thq0GeKMrpbG2B6pi5+S78kBJAoNoDFrAFU/PICP/+UD6PL/xwDqAlOlNjBH6sMQ6XulJnZavsWvyGcG8D7BABJvsgZwxxiAK2sAZ9ID8P/gAF78QwbQ/v/eAGqDc6Tav1BqtA1SE90v1fpp+Rq7Ip/id+UdA3jNAJ4nPsnjRGYAN0C9whe8C+kB+BmAP2sAu/jPNx1AjRrAlzwDeNqKARz/3wD+7r+qtSXy1QdLcJN8Dx+Qb9Ez8kW/Ih9id+Vt/Jm8sgzgfqL5ARwxBuBjAN70ADbznSE5gDWMJzWARekBvGsygLFy738D+Hf+9T20Sj77VsuXwFb5oh2SL5Gz8lG/Ku8ZwJvYM3kZfyPP4h/lUeIbA6iV24lGuZ5IDcALjQ8aP4+zOYCD/Pt70wNwqQE0WAbwLWcAr/MM4FbOAP78Bw+g6L97AN/CG+Sjb6N89O+Qj9oR+Rg+J++jV+Wtfk9eMYAXsTfyhAE8jH+TuwzgVqLBGMDlhFvOJ7zyZyI5AB8D8EHjyxrAtjYN4EnWAEYYA7j8XzCAXwoMoOJvHsB/aARfwtvkvS/ZHnkfOCbvtCp5G74mb6L35KX+TJ4xgMexj/IgOYB4rdyMN8i1hFMuGQPwyDlGcJoRHE+YAzgA/l7jn1VwqwE0WgZQLUuNAXxmAB+MAcyQVxClBvCQAdxtxQD25x1A1x8ewB9tGEAljO3+7wzgU2SPvPPvlje+A/LGf0LeBP+S16Fr8jJyT55Hn8kT/Y080j/K/dhXuROvYQD1cjWeHIBL/lIDOEXH6TAdoD0JcwBbGcAmBrCeL4Br+AWQO4DZ/MQ0B/C8mQGczxnA4YIDaM0LUNmqAfz2LxmA/b9xAB8iB+VN4IC88h2Rl/5T8jJwXl5o1+V56L48jTyTx9HX8kD/IHf1r3IrViPXY/VyJd4oF+IuqYq75SzYJ0E/ZgzAI/tpD6/DDgaylZdiE9efHMBqYwDfGcBXBvBJ5uUMYJIxgAeWAVyzDODcv2gAA35oAEV5BpAZwT9sAO+iR+VV4Ii88B2X576z8tx/QZ4Fb8gT7b48Dj+Vh5HXcj/6Qe7oX+SmXi3XYnVyOdbAAJwMwCVnGMHJuEeOAn/IGICbAbiMAWzhC+NGvjOs49fD6kSNrFADWGgM4L0awEs1gMeWAdxUA7jUxgGs+Le8AP+nBvAmelJeBE/IM99peeqrkif+S/I4cFMeMYAHoadyP/xK7kTey63oF7muf5creq1c4hU4H2uUczGXnGYEJxjBETpE+4DfbQzAqQZQzwBqZVWiWlbwS2JJ4ossTHxUA3ijBvDMGMB4YwB3ZFTeAZz6FwzA+gL0+jcN4L/sl8BL/Yw8004Df04e+87LI98Veei/JQ+CD+Se9lTuhF7JrfB7uRH5JNei3+SyXiMX9Hqp0hvkbMwppxjBcTrCEA7SXtrF67Ad/C1c/wauf60awHJjAJ8ZwAeZm3gnsxJvZHrihUxNpAZwvxUDOKQGsJsBbP+bB/A7df/JAfzD/mcBz3WuXvtTHvmr5IHvotz3XZN7DOBu4IHcCT6VW9oruRF6J9fCn+RK5KtcjFbL+Wid/MkITuuNcpIRHKPDjGA/8HtoJ98RtvFrYTNfGDeAv5bnf2XiOwP4KosTn2SBMYC3DOCVMYApiacyKfFIxifuy5hEcgA3YLrKAC7KYPlLBjKA/nKSARzLM4DNagCr/4UD6PRvGsB/YARPda5eOy8PAhfknu+y3PVdlzu+O3LL/0BuBp7Kde2lXNPeyZXQR7kU/irnI9+lKlojZxnBKV6B44zgCB3iI2E/7aEd4G8Ff1O8Tjbw03FNvFpW8jNyGc//Yp7/BYn3lgE8ZwBPZKIxgHsM4LaMSlyXEYkrMjTBABJVDOCsMYC+lgH0VAPo/hMDqGhxAJ1bOYCyf+4AHuuX+Ky/yMVfAv6q3PLdlJsM4Ib/oVxnANeCL+WK9lYuaR/kQuiLVIW/yblItZyO1spJRnCMl+AwQzhAe2kXXxB38B1hC18WN4K/HvzV8e8M4KssjX+WRfGPMp/nfw7P/8zES5mWHsADGZe4ywBuGQMYbgzggjmAxBnpn2AAiaPSJ5EcwD4GsAuubWoA6/83gB/964F+Re6Grsjt4FW56b8uN3y35LrvrlzzPZQr/qdyOfBSLgbfyHntvVRpn+Rc6KucCX+Xk5EaOR6plSOM4FC0XvYzhD20U6+TbeBvidXKBn42rot9l1Vc/4r4FwbwiQF8kHnxtzI7/lpmxl8wgGcyOfE4awAjE9cYwGXLAE4zgBMM4AgDOCi9E3ulZ4IBJBhAYpN0S6QGsByyxX/bAEqyBtDxJwbwX/xL4J5+TW6Hr8nN4HW57r8B/G254rsnl32P5BIDuOB/IecDb6Qq+F7OaR/ljPZFToW+yXFGcJQRHGYEB3gN9tJufiHsoK18UdzET8YN4K+JfZOVsa+yPPZJlsQ+yML4OwbwhgG8khnx5zI1/lQmxx/JhPh9BnBHRiduqgFcYgDnGcCfWQP4Iz2AndkDSKySLgkGkGAAifnyS2K2GsCUv2UAxQUH8A//HwbdiV2Xm2HwtRtyNXAL/DtyyXdfLjCA876n8hcDqAq8lnOBd3Im+EFO8QqcYATHGMFhRnAwXC37GcIe2sl3g+18SdwC/kZ+Mq7Xv8lq/SsD+CzLYh9lcey9LIi9lbmx1zIr/lKmx58xgCcyKf6QAdyTsfHbMjp+Q0bGrxoDGMIABiXOqQEcVwM4wAD2qAFsVQNYl38ACQaQYAAJBpBgAIm2DKDrDwzg7/gp+G8ewc3YTbkevilXtZs897flov8u+PfBfyRVDOCc74Wc9b+S04G3cpJX4ETwoxzTPssR7ascYgT7+U6whyHs4svhDtoa/S6b+Lm4Afi1+hdZpX+WFfpHWap/kEWxdzI/9kbmxF7JzNgLmR57KlPijxnAAxkfv8sAbjEAvgDGr8iw+EUZEv9LBsX5CZjgJ6AxgMMMgF8AxgB2SA9jABuNAXRt7QASDCDBABIMIMEAEgwgwQAShQbQ+n9VUNP/WcA/4HvA9RhXH7nFl7xbciFwR84zgCrfA/mTAZzzPZEzvudy2v9STvrfyHFegaO8AkcYwSFGsJ+XYC/fCXbTDoawLfJNtvBTcSOtj36RNdFPshL85eAv0d/JQv2tzNNfyWzwZ8aeybTYE5kceyQTY/dlfOyOjInflFHxawzgMgO4wACqGMBZGRDnJ2D8mPSNH8oZwBY1gLUMYCUDWMYAFlkGML1tA0gwgAQDSDCARKEBFP7nA/6RA7jCAC5FbssFDfwg+P57wD8A/pGcZgAnGcAJ30s57n8tR/1v5XDgvRxiBPsZwV4+DvYwhJ38OthOW8JfZBNtiHyWtZFPsir6UVZEP8jS6DtZBP4C/bXM1V/KLP25zNCfylT9MQN4IBNid2Vc7LaMid2QUTGe/xif/3E+/+N/MoDTagD8AkgOIM4A4rulZ5wBxJMD2JBnAPPyDGAs+KPyDKBf4QEkGECCASQYQIIBJP5d/7OAf+MILvH/8Rcid+Sv0B35kwGcC9zn4h/IKQZwkgEc9z2TY3wMHPG9kkO8AgcZwX5GsJcR7GEEO/liuJ0hbAl9ks20IfxR1tHqyAdZGXkvyyPvZEn0rSyMvpZ50ZcyR+f69WcyHfwp+kOZpN+XCfodGcsQR/N9ZGTsCgO4KENjf8ngGJ//DKB//DgD4BdAnC+A8X0MgF8A8e3mAOIb5Lf4GukaTw5gqWUAsywDmNDGAXQrPIAEA0gwgAQDSDCABANIMIBEqZE9UaIqVhVZcqSzJf5LBnCep7cqeoefd3flrHaPz/r7PPcPuPpH4D+RowzgMK/AIV6BA3wX2M8I9vJ9YDcfBzv5TrCdIWzVPshm2hj6IOtpTei9rAy/kxW0NPJWFkVeywLw50ZfyOzoM5kRfSLT9EcyWX8gE/W7Ml6/LWP1GzKaXyQjYjz/sQsMoIoBnJWBsZPSP8bnf+wwA+ALYHwvA+ALYHwbA9icPYA4A4gvlF/jc+WXeGoAk/+GAfzSigGUtXEAagS5/bsHUMUAzkXv8tv+Lt/w78lJBnCcARxlAEd8j4F/KgcZwH5egX2MYA8j2M0IdjCC7bQ1+E4200btnayntbQq9FZW0rLwG1kSfiULIy9lXuSFzIk8k1ngT48+lqnRBzI5es+4/nH6TRmjX5dR+hUZoV+SYfp5GRLj+Y/x/BsD4PM/xvMf2y+9Y3z+x3YwgK0MgF8AcX4CxlczgBUMYEn2AOLTpGOcAcStAxje4gBK/5MDSGfL9K/86xwDOM0ATjGAEwzgePC+HAk8kMP+R+A/lgO8Avt5BfYygj2MYBcj2MEItvOdYEvgjWymjcE3sp7Wam9kNa2k5aFXsoQWhV/K/PBzmRt+JrMjT2RG5LFMizyUKdH7Mol/3PHRWzI2al7/SP2yDNe5fr1KhujnZJDOAHSe/9gRywB2mwOI8fzH+AIY4ydgfBUDWK4GsEANYGb2AOIMIM4A4gwgzgDihb4E9rAMoMvfMIDiHxxAzghy+7v+Os0ATgJxnAEcYwBHGMAhBnDQ/xD4R1z9Y+CfyG5GsJMR7GAE22gLvww2M4SNgVeyntYGX8lqWqm9kuXaS1lKi7UXsiD0XOaFnsmc8BOZGX4s08MPZWrkvkyO3JWJfPkcF+X6o9dkVJTrj15kAOcZwJ8yWD8jA/WT5gB0nn/9gPyh8/zHdjGA7WoAfAGMrZXfYiula4wBxBYbA/glPqd1A4gzgDgDiDOAOAOIM4A4A4gzgDgDiDOAeGoAnZoZQL7vAcXNvgI/PYC21NxfJ+N35Difw0cZwJHQPb7h35cDDGA/HwN7eQX2MIBdDGAHbWcEW2kLQ9jECDb4X8h6Wht4IatpZfCFLKelwefgP5eF2jOZrz2VOaHHMiv0SGaEHsi08H2Zwj/WJPAnRG7KuMh1GRO5ygAuMYALMizK9UfN6x+on5D++lHpqx9iAFy/vkd66Tulp87nf2yzGsAaYwBdYvwCiPEFMMZPwNgc6RSbwQCmMoBJDGA8AxhjGcCQtg0gzgDiDCDOAOK5A/iZL4L/xhEU6hgDOMIADnORB/kiuF+7L/sYwR5GsJtXYCevwA5GsI22MILNfCfYxAg20Hpa638uq2ll4LksDzyTpbQ4+EwWBp+A/0Tmao9ltvZIZoI/PQQ+/xiTwuCHwQ9fl7Hgj45clpGRCzI8wvVHuf7oGRkU5fqjxxkAz79+kOvfxwB2MwCef53Pf32TdNfXSzedz39jAEvVAPgFEJttDKBjjAHEGECMAcSSAxj59wwgzgDiDCBeYfZPHsARBnCIL2IHGcB+cPbyMbCHAeziy+AOXoHtvgdc/SPwH4H/WDbSBoawjtbQKlrpfyLLaWngiSymhYHHMj/4WOYGH4H/QGYyqun8uVO1uzI5dFsmhm7K+BD44WsyOnxFRoUvygjwh0W4/shZGRzh+qMnGMBR6Rfl+qP7jee/t87zr/P861sYAJ//Op//Op//Ol8AdT7/db4A6skB8AUwxi+AGD8BYxNpnDmA2EhpFxtGDCDGAGL9pTzGAGIMINaaAXTMGUBqBAwgXqZiAPF/0AAOxW/LAQawL3JH9jCA3SDtDN7jW/592ea/L1sZwRZGsMn3EPhHXP0jWUtrGMIqWknLaan/sSzmI2MhzQ88lLm8ILMZ0kyaEbwr07Q7MkW7JZO0mzJBuy7jQtdkTAj80CUZGT4vw8NVMjR8jgGclkERrj/C9Ue4/uhBcwBRnv/oDukZ3coAeP51nn+dz3+dz3+dz3+dz3+dL4A6XwB1BqAzAJ0B6AxAZwD6aKnUrQMY2HQAMQYQYwCx/AMoNgaQ7xXIMwCjYktFmbIG4PjPDmA/A9jH7/A9DGBX+I7sAGo7I9gWuMu3/Ht80bvP1d8H/z5X/wD8B7KaVjKIFbSMlvLvL6aFjGU+zeXvmc3fO4s/Y0bwjkwL3pYpwQz+eO2qjNWuyOgkfuiCjAhVybAQ+OEzMjh8UgaGjzOAI9Ivckj6RsCPcP2RXQyA649y/dGN0j3K8x9drQawjAEsYgDzGQBfAHW+AOp8AdT5AqjzBTA9gBHSTmcA+mCp0AeC38wAYgwgxgBi/BSMtXUApc0PIO5IZzOym/0nRrAnfkv26LdkV/S27OCzeXvojmxlBFuA2wTgBv9dvujdBf8eV3+fq78vK733ZQUt499eQotoIc3nv2Yu/7WzaZb/jswI3JZpgVsyJXBTJgevy8TgNRkfTOJfljHaRRmlga/9JcNDf8rQ0BkZEjolg0I8/eGj0j98WPqFuf7wPgawhwFw/ZFt8ntkMwPYwADWMgCe/yjPf5TP/yjPf5TnPzqb+AKo8/mvT1IDGEujmg5AZwA6A9AZgJ4aQPecAfxqDiDGAGIMIMYAYgwg1poBlLRtAAWzFe5nB7ArflN2MoAd/B7fFr4lW/iM3qzd5rf9HdkQuAP+Hb7o3eHq73L1Zsu9d2UpLaFF/PsLaL7vjsyl2b7b4N+SGTTNfxP8GzI5AH4giX9FxgUvyZhgEv+8jNSqZLj2pwzTzsoQ7bQMDnH9oWMyIMT1h7j+8H4GAH6Y6w9vZwBbGABf/iJcf4Rv/xGuP8LzH+H5j/L8R3n+ozz/0enEAKIMIDo+ZwBDCw9AZwA6A9AZgN6KAcQYQIwBxMpVDCBWavT3DqCFEfzMQHYwgO36TdnK7/EtDGBT6JZs4LN6A0/2Oq53DVe8yn8b+Ns8+be5+js8+Xdksfe2LKQFNM93C/xb4N+Smb6bMoOm+a/LFJrsvyYT/VdkQuCyjAuAH7ggo4PgB6tkRPCcgT80ia+dlEEaT792RPqD3y8Efmiv/BHazQC4/jCf/WGuP8z1h9dJtzDPf2QFA1jKAHj+Izz/EZ7/yExjAB2jU2iiOYAoXwCjDCA63DIAfgHo/ahP4QHoDEBnADoD0Ns4gFiJqlhVZCl3AI5/3QBaalv8hmzRb8jm6A3ZyO/yDXxDX89n9VpaHbwpq3i+V3LNy2kZwEtoMS303pT5NI/m0GzvDfCvy3Sa5rsmU2iy74qJ778k4/wXZWwSPwB+APzAORkePCNDg6dlSNDEH5jE18DXDkhfbZ/00bj+0E7pFeL6Q1x/aKP0CK1nAFx/mOsPc/3hJbRQOofnMQCe/wjPf4TP/wif/5EJDIDP/yif/9GR5gCifAGM8gsgah1A79YNQGcAOgPQGYDOAHQGoLd2AHlGoLIZ2bP7dw1gS/y6bNKvy4YoRa7LOn6br9FuyGpaGbwhK3jCl/tv8C3/BvA3ePJv8OTfAP+6zKU5NItmeq/JdJrmuwr+FfAvy0TfJZnguwj+BRnrPy+j/VUyyv+niR8AP3BKhgROyOAg+MEjMiB4iAFk8P/QdklvbYf00rh+jevXuP4Q1x/i+kMMIMSXvxDPf5jnP8zzH55FPP9hnv/IJHMAEZ7/CAOIjGAAw7IHEGUAUQYQZQDRnj8+AL1cxQD0UiO7/pMDyJvN7O8cwMb4NdmgX5P10WuyNnJN1vDbfBW/0VfybX0FX9yW8fm9hBbznC/kqhfQPJpLswGf5b0qM7xXwL8iU2mK95JMoonAj/ddkHG+8zLW95eM9iXxz8kI/1kZ7j8tw/wnTfzAMRkUAD8AfvCg9Avul75B8IMZ/J4a169x/RrXr62RbtpK+U1bzgC4/hDXH+L6Qzz/YZ7/8DTi+Q/z/Id5/iNjaJQxgHYRBhBhABF+Akb6Nx1AlAFEGUCUAUQZQJQBRFszgArLAMoyAzAqtlRklncAjtYPoFA/MoAN8auyLnZV1uhXZXXkqqwMX5UVoauynJ9qS/nGvoQWBa7yE+8qP/Gugn9F5tBsmgn4DO9lmQb4VJrivQj+BZlI473nZZz3L/CrwP9TRvnA952R4T6F7z8ug/3g+4/IwCR+4ID0C4Af2CN9ArsYAPjBbdIzCH4Q/CDXr/HNX1sFPp/9Gp/9Gtevcf2hucTzH+L5D3H9ockMgOsP8/yH+fwP8/yHef7DfP5HBmcGEOlLfP5HGECEAUR6GAMoif6WPYAoA4gygCgDiLZ1ACVNB2DkSGfT/6YBtKXUANbGr8ia2BVZpV+RlZErsiJ8RZaFrshSfqcvpkV8c18QuAL+ZX7iXQb/ksyimTQd9GmgTwV8Mk0CfQKN91aBXyVjvH/KaO85GeU9A/5p8E/KMN8JGeoD33fUxPcfkgF+8P3g+8H3gx/YIb0D26RXYIv0DGyS3wMbGMBa6R5cLd2CyetfxgC4fo3r17h+jevXZhLPf4jrD/H8h8YTz39otGUAQ4jnP8zzH2YAYQYQTg6gV2YAEQYQYQARBhApMIAoA4gygCgDiFaYNRlAaQsDyDMC3d60f+UIkq2OX5KVMdIvyfLoJVkaviRLQpdkkXZJFtJ8frbN49v7XJrNF7lZPO0zeNqn0zTQpwA+mSZy7RNAHw/6ONDH0GjgR3lPywjvKRnuBd97HPxj4B+RQb7DMtAHvu+A9Pftk74+he8H3w++H3y/wg+sk+4B8APgB3n6g1x/kG/+wQUMgOvXuH6N69f48qdx/RrPv8bzr/H8h3j+Q3z+h3j+Qzz/IQYQSg6A5z/M858cQJgBhHn+wwwg3M0ygM5SHGEAEQYQYQARBhApMIAoA4iWqcCP/k0DaJItu58dwMr4RVkRuyjL9IuyNHpRFkcuyqLQRVmgXZD5NDd4Qebw7X02zeSL3Ayaxuf6VD7Xp4A+CfSJNAH48aCP9Z4F/wz4p2Uk8COAH+49YeJ7j8pgL/jeQzLQe1AGePcb+P3A7+sD3we+D3wf+D7w/eD7wfevMfEDK2ipdA0sli4B8INcf5DrD3L9Qa5f4/o1rl/j+dd4/rXRxPVrXL/G86/x/Id4/kNcf4gBhBhAiOc/xC8A6wDCDCDchRhAOM8AIgwgwgAiDCDSzACiJapiS3/zAFpboQEsj1+QZbELskS/IIujF2Rh5IIsCJ+XeaHzMlc7L7P5zT6LZgb+kun+v/h9XwV+Fd/y/5RJNBH0JPw44MeCPoZGeU7JSM9JGeE5IcM9x2WY55gM8RwB/7DCP2Die/dKPy/43l3Sx7tD/vBuk97eLQxgEwPYIL/71ksP3xoGsEq6+cH38/T7efoDPP2B+TRHfg3wzT/A9QenEtcf5PqDPP9Bnn+N69e4fo3r14aYA9AYgMYANJ7/0B9qADz/IQYQ4gtgiAGEcgYQZgBhBhBmAOE8AzBiAJEyVakaQYEBpHOks/07RpCvpfHzsjh2Xhbp52VB9LzMj/wl88J/yZzQXzJbq5KZNCNYJdP57T6Vn3BT+CY/mS90k2iC7yz4Z8A/beCP5tpHAT8S+BHADwd+GPBDPIdlsOeQDPIclIGe/TLAs0/6e/ZIP89u6evZKX08Fnwv+F7wvQrfB76P6/cpfP8iAt/P0++fbeD/EuCbf4DrD0wirj/I9Qd5/oMMIMgAguYAKjSef43nX+tnDkBjABrPv8YAtB6WAfD8hxhAiAGEGEAoZwBhBhBmAGEGEC4wALJHSlTFZs0NIJ29af/KASyOV8nCWJUs0KtkXrRK5kaqZE64SmaF/gT/T5mhnZNpwXMyld/uUwJnZZL/DD/xzoB/mp95SfhTXP1J8E+Afxz84+Cb8EMN/EPgHwT/gMLfq/B3gb8D/O3yh2er9PaA7wHfo/C94HvB9ybxl9MS6eoD38fT75tn4P/q5+n38/T7uX4/1+/n+gPjCPwA+AGe/wDPf5DnP8j1B7n+INcfTA6A51/rrQbwuzkAjQFoXL/GALScAYQ6SVGIAYQYQChnAEYMIFymKjAAoyJLjjwjsLciW3Y/M4CF8T9lfuxPmaefkznRczI7ck5mhc/JjNA5ma6dlWk0JXhGJgdOyySayG/48f5T/L4/yU+8k+CfAP84X/aOAX+Uqz+i8A8p/AMyyL1fBrr3yQD3Hunv3i393Dulrxt8N/hu8N0WfM866eEB32Pid/OC7+Vz3wu+18Tv7OPp9/H0+7h+H9fvM/E7+nn6/Tz9fj77/Ul8rj/A9Qd4/gNcf2CAGgDXH2QAQQYQtA6A67cOQGMAGvga15/GVwMIMYAQAwhVmOUOgOzhElWxWZMBqBGobEb27FozgNZUaADz4udkbuyszNHPyqzoWZkZOSMzwmdkeui0TNVOyxSaHDwlEwOnZELgJPgnZZz/BPjHZYzPhB/Jl7sRfLkbzlM/DHQT/4AMBn4Q8AOBN/F3gb9D4W8Dfwv4m6WXe6P0dIPvBt9t4nf3gO8B3wO+hy99ngUMAHwv+F7wveB7k/g8/T6efh9Pv4/r93H9fq7fD76f6/dz/X6uPzDQGEB5gOsPMIDAH2oAPP9BBhDk+oMMIJgaQBL/18wANAagga+1V+UMIMQAQmWqUqMmAzAqyslhlh5AnhHkzWYW/cnmxk/L7NhpmaWflpnR0zI9clqmhU/J1NAp8E/KJJoYPCkTgidkfOA4+MD7j8lofseP4ufcSOBH8OVuOOjDeOqHAj+Ep34w8IPcexX+bvB3Sj8X+K7t0se1Vf5wge/aJL1cG8BfD/5aA7+HG3w3+G7w3SZ+V89CBsDnvofPfQ9Pv4en38vT7+Xp93L9Xp5+L9fv4/p9XL+P6/cNJ67fz/X7uX4/A/Bz/f4kPtcfAD/A9QcYQKCHZQDgB7n+IAMIMoBgMwPQGIBWoWIAWs4AQiWqYksFBkC2dPbsmhtAS7U0gNnxUzIzdkpm6KdkevSkTIuclCnhkzI5dEIm0UTtuIwPAh88JmMDx8A/KqP9R0x8fseP4Fv9MK8F3pMfvh/wfV3bwN8C/mbwN5r4LvBd4LtW00rp7loB/jLw+cx3g+8G3w2+ey4pfM90At8DvoenP4nvHUtcv5fr944w8X1cv4/r94Hv4/n39zMH4Of6/QzA35N+NwcQYAABrj/AAAI5AwgygCADCDKAYAq/wACMSo3sWolZ1giKcnKks4UKDCBvNrPITzYzflJmxIDXT8jU6AmZEjkuk8PHZSJNCB2T8doxGacdlbHBIzImALz/sIz0Aw/+cN9B8A/w+34/+PvA38uXvT3g7wZ/F/g71NVvM67exN9kwV8H/ppsfBf4riW0SLq6ePZdFnw3+G7w3eC7JzMAnn4PT7+Hp98DvmcUA+D6vVy/F3wv1+8dpAbA9fsYgK8PMQBfL2MApckB+MH3c/1+BuBXAwgwgAADCDCAAAMIWAYQrFQxgGCFWXMDMCpWFWWXOwAje/7yDaClWhrA9PhxmRY7LlN14PVjMil6TCZGjsqE8FEZHzoiYzXgtcMyOnhIRgUOgX9QRvgPgL9fhtFQ7z4Zwu/5wcAP4mfdQOAHAG/ibwN/a/rq/wC+N/C9uPqeXL2Jv0rhL8+DP4/Ad4Hvmkngu5L4Uwh89wQC383T7+Hp94Dv4fo9XL8HfA/X7wXfy/V7wfdy/d4kfm9zAD7wfVy/jwH4UgMA3w++H3w/+H4T3xhAgAEEGEAA/EA7I3MA5aoyVamRPZhvALkjcKSzpbMXHkE6W3bhH2xq/JhMiR0F/6hM0o/IxOgRGR85IuPCh2Vs6BD4h2Q0jQoelJGBA+Dvl+H+JP4+GerbA/4eGezdDf4ufubtUPjbwd8K/hbwN6ur36Dw10lPJ/hOrt650qi7M4m/FPjFOfhzmuK7wHeB7wLfNd7A7+AG3831u8F3D6OhBn47D9fvAd/D9XuS+H3MAXjB9/L8exmAt4eBX+oD38f1+xiAjwH4LAPwg+/voMoZQIABBMpVZWbWAaQrttSKARSquRE0V6EBTIkfkUkx4MGfoB+W8dFDMi5ySMaGwQ8dBP+AjNT2y4gg8IF9Msy/V4b6gQd/sA94r4I38LeDv5Vv+lsU/qb01fd2rpdewPd0rgF/lcJfAf4y6eYE3wm+c6F0dYLvBN8JvhN8Zwb/l1x8F/gunn4X+C7wXcNNfDfX7wbfzfW7+zOAfuYAPOB7uH4PA/AofC/X7+X6vQzAywC8DMCrBuBjAD4G4GMAPvB97c0B+BmAH3wjBuAvN0sNIFBqZA+UWMoZQDpHOluwFQPIyta0UBubFD8kE2OHwD8k42ls9KCMiRyQ0eH9Miq038TX9snw4F4ZFthj4vt3g79TBvl2yEBvEh94zzYD3sTfDP5G8JNXn4RfR2vAXw3+SoW/XOHz5DsXKfz5FvxZJr4TfCf4TvCd4Dsn5sEfaeK7ePpd4Lu4flcSf4AxgHI3+G6u380A3En8nuYAPAzAwwA84HvA9yh8L/he8L2dVJYB+CpV4PsqzFID8JepwDcqMUsNIF2RJUfTERjZm9aaAbQm6wAmxA/K+NhBGacfkLH6fhkT3S+jI+CH98nI0F7w98hwGhbcLUMDu8DfKYP9OxT+dhng3QY+8NSX3/R9+U3fB3gTf526+tW0SuGbV9+dq+/WyNU3gt+4QLo2gt84l8BvBL9xBmXjd0riO8F3gu8E3wm+cyQDMPErXUMVPtfvAt/F9bu4fhf4riR+b3MAbvDd4LvBd3P9bssAPAzAwwA8DMCj8I0YgJcBeCtVDMCrBuArV5WpwPdZBmBUbKnILDUAS7Z0drNgc9my+5ExjI/vl3Gx/Sa+vk9GR/fKqAjwYeBDwGvAa8AHd8qQwA4T379dBvq2gb9F+nuT+En4TdLHvUHhrwd/bfrqewL/u+XquzcuUfgLFf48hT87G78R/EbwG8FvBL9xPPGlr3EMAxht4jt5+p3gO8F3gu9M4g+04PdVAwDfBb6L63cxABcDcCUHAL4bfDf47s5GxW4G4FYD8IDv6aBiAB7wPe0yAzAqV5Wp1AB8Jari7FIDMHJkZUuVGkCz2ZqOoLnyDWBcfJ+Mie2V0Trw+h4ZGd0jIyK7ZXh4twwL7QIfeA34IPAB4P1bZYB/iwzwJfE3Sz/vJunr2Wjg/+FeD/468NfwZS9z9b9z9T0M+KUKf5HCn6/w5yj8mQp/msKfrPAnZOM3gt8IfiP4jeA3JvGHGPjtnOA7uX4n+E7wneA7uX5nHnwX1+9iAC4G4GIALvBdCt/dScUA3OC726vMATiMwPeUq8pUpeYAjEpUxZl8RTk5skoPwG8vnHUALdXSKMbE98jo2B4TX98tI6K7ZHhkpwwL75ChoR3gb5fB2jYZFNwqAwNbDPz+/s3S37cJ/I3gc/Ue4N3rjKvvDXwvftr1VPC/c/U9LFffTV29ic/VN4DfMEs6N4DfMJ3AbwC/AfwG8BvAbwC/gWe/AfwGK/5wE78R/EauvxH8RvAbuf5G8BtT+L3NATgZgJMBOMF38s3facW3DMDFAFzguzoaFbkYgEvhG4HvrlCVqywDILtRicoyAG9RTg6z1ADS2ZuWdxC2pgXa0Oj4bhkV2wX+Lhmh75Th0R0yLAJ+eLsMCW0Df6sM0rbIwCD4AeD9wPuA922Qvt714K+TPzzAu9cY8L34Td/Tlbn6Hs7k1S82rr6b5eq7NiTxZyv8GRb8KQp/Yn78BvAbwG8Av2Eogd8AfgP4DeA3JPG5fmMAfxD4jeA3gt8IfiPX32gOoCQ5ACcDcILvBN8JvvMXMzWANL5RpYoBuCpU5WbJARiVGtndJZmSA0hXlJMjMwKypbNn8jWXLZO/DaUGMDK+U0bEdshwHXgaGgU+Anx4qwwObTHxtc0yILhJ+gc2Sj//BgO/j2+d9PGuBX8N+Fy9e6XC5+pdyw34HnzD7+40r76b5eq7GlefxJ9pwZ+ajV8Pfj349eDXg18Pfj349SMYQC7+oAx+A/gN4Ddw/Q3gN4DfAH6DBb+R628EvxH8RvAbOxsVN6YGAL6zo1GRkwE426vAd7bLPwBXmarUyO6yDMBdbKkou+QALNnS2c28LWXLHkFL5Q5hRBz82Hbwt8lQGhIFPgJ8GPjQZvA3yQBto/QPbpB+AfD9wPuA966h1dLbs8rAT8L3BP531zKFvxj8RQp/PvjzFL559Sa+efW/1oNfD349T359Cn+cBX9UBr8e/Hrw68GvB7+ez/168OvBrwe/Hvx68Ot5+uutAwDfiAE0cP0NDKCBATQwgAaF3/iLigE0gt/YQQV+Y6UZA3AYge8sV5VlDcCeGkC6YktFZukROLKypbNnRtBcyQG0pkKDGB7fJsNiW8HfIkNocBT8CPBh4EPAaxtM/OB66RtYK338wPtWg78KfK6eerqXg78MfOBdSwz47vyu7+Y0r/63JDxf9LpannwDvz6Jn4SfbMEf3zJ+Hfh14Ncl8Qem8Sss+OVJ/Hrw68Gv5/rrwa8Hv57rrwe/Hvx6E98YQAMDaAC/AfyGjkZFDeA3tDczBtDOyNFYoSo3Sw7AqNTIblSSKd8A0jmysqVKDqCljBHYWq65YQyLb5GhsST+ZhlMg6KbZGBkowwIAx8CXlsP/joTPwC8H3jfSuntTeKvMPB/dy8Ffwn4XL0rib8AfPPqM/iz0k++iT/Vgm9evYFfB34d+HWjCfw68OvAr+Pbfl0Ofh34deDXgV8Hfh34deDXgV8Hfh34deDXgV8Hfp0VXw2gHvx68Ot/UTGAevDrO5gZA6hUtTNyNFSo1AAay1SlRnajkkzOYktFORUYgMvefOkh2JqvpXEMjW+WIbFN4G+SQfpGGRjdIAMi4IeBDwGvrZW+wTXgrwIfeOrlWyG9vFy9Z5nCXww+8K6FGXznXPCB5+ediW/Cd1ZP/q/qyU/j14034DvWjcnBH94Uvxb8WvBrwa8Fvxb8WvBrwa8FvzaDX2bFp5I6BlAHfh34dVx/HfhG4NeBX9fRqKguOYD2qkoV+PUVqnJzAA1llkqN7A0lmRqLcyrKLjkAS7Z09kzNjsFWOHcrGhLfKINjG8HfIANpQHS99I+sk35h4EPAa6ulTxD8QBIfeN9yWiY9vcB7uHp3Eh94F/Cu+eDPU/jANwLPb/sMvgn/q3ryDfy6JP64PPhcfS34teDXgl8Lfm0r8WvBrwW/FnwjBlDLAGrBrwW/FvzazkbFteDXgl/bySyFbwR+XaWqnZGjzjIAozJVqZHdqMTMGEFxTkXZNTrS2bKyZ3I2l83M9YMNjm+QQbEk/noZoK+T/tG14K8BH3htFa2UP4LgB8D3A+9bCv4S8IH3LGIAKfx5BLxzDqXwZ4BvXn02/kQyrz4bf5R0qOXqa5viV6bwa/jCVwN+Dfg14NeAXwN+TW8Cv6aniqe/Bvwa8GvArwG/BvyaLioGUAN+zS9mxgA6GhXVgl/bXlWpAr9WDcCoXFWmKjWyG5WYGUMotlTUtAZHOltW9kyNzWUzc7ay3AEMiq+XgbF14K+V/voa6RdZLX3DwIeAT+JrK6R3kKsPgO8H37dYfvcC71kI/gLw51vwgXfOAn9mDr4J/6u6+mz8McTV1xbArwG/Bvyaga3A79UCftcc/NQAOqnAr+mgAr+mUtXOyFFboSpXlVkqNbIblWRGUFdsqahp9Y50tqzsmRqay2bW2MpyBzEwvlYGxNaAv1r6RVdJ38hK6RMGPrQC/OXSW1smvYLAB5YwAPB94HsXMID50t1twndzcfUuhe8EvnE6mVffFN+E76SuvmNtHvyaYWn4yppB2fjV4Ff3JfCrwa/ubVRWDX41+NU8/dXgV4NfDX71b0Yl1eBXg1/d2ai4Gvxq8Ks7qbj+auCN2qsqzZL4RhWqclWZqtTIblRilhxBbXFORU2rc6SzZWXPVN9ctkwNrcw6iAHx1dI/tkr66SulbxT8CPDh5QxgGfhLpZcGfHAxA1gkv/u5eh9X7wXfA77bhP/NlYSfmQcf+IZJ4JtX3zy+Cd++ZmhT/Grwq1vA/w7+d/C/g/8d/O/dVOB/B/87+N87q8D//osK/O8djYq+d1BZ8KvbGTmqK1TllspUpUZ2o5LMCGqKcyrKCfjaTLas7NnVFcqWXX0rS42hfxz8GPgMoE8U/AhXHwY/lMH/PbAQfK7eB7x3HvhzTXy3wnfNAB945zTwgW/k6hX+L03wzSe/o4LvYLn6LPxq8KtN/HZW/O/gfwf/e2+jsu/N4H8D/xv437qowP8G/rdfVJ1UOfhGlSrwjSpU5aoyS6VG9u8lZtWpii0V5clhjkBlS2dvWm2hbE2ra2XJIfSLgx9bIX10rj4KfGQpA1givUJcvcbVB8EPgO8H3we+d4508wDvngX+TBPfZeJ3dqbwufoG4BsUfL159Xnxa3Lwq/Pgfwf/ewH8b+B/A/8b+N/A/9ZNVQj/1yb4xd+AN2qvqlS1M3J8q1CVWypTlRrZjUrMjCEU51SUJ4c5ApUtnT1/+YZRY8tfbSvrG18ufWLL5A8d+OgSBrBYeoUXSc8Q8NoCBjBfegSA989lAOB7wfeA755pwHd1cfVJeOcU8Ln6xjz49T+I/z0P/jfwvyXh8+HTV/C/gv+1qwr8r+B/Bd4I/K+dVB2Nir52UIH/tVLVzsjxtcJSuarMUqmR3agkM4JvxTkV5clhxhBsWdmbL2sYtsLVtKI+cfBj4OvgR8GPgB8GPwS+Bn4Q/MAcBjBbuvmA985kAFy9W+G7FL5T4Tcq/AYFX6/g+YnXUcF3sDz57S3wlQY8fc/B/wb+tzz4X8H/Cv7X7ioTvzSF/wX8L51V4H/5RQX+l45GRV86qNqrKlXtjBxfKlTllspUpUZ2oxJzAOmKcyrKyZGV7Zs1e8ulB2FrueZG8kcc+NhiBrBIekUXSs8I8OH5DGCe9NC4+iD4AfD9VnwTvosLeNdk8E34XxuT8OPz49e1Al/Bp/G/5cH/miwP/hfwv4D/JQnfEr4awGfgjdqrKlXtjByfKyyVq8oslRrZjUrMERgV51SUJ0dWtmRfU9lb3zdb68s3jj/i4MfA18GPgh8BP6zwNfCDs8AH3jeDAXD1HvDdOfhOhd+Yg1//I/hJ+Bz8r+Cn4RX+F/C/dFdZ8D8nA/9zZxX4n4H/lKyTqqNR0SfwP7VXVaraGTmMKlTlqjJLpUZ2o5KcinMqyu5zMkdWNmtf7G3IZva1jaVG0Tu+UHrFFkhPHfjoPAYwV3qEgddmE/gB8P3g+8D3gu8B353En0TAOycQ8I3jwAe+YQz4wNeb8B3rTPgOtcNaid83g/81g1+ewv9i4pel8D+D/xn8JPynZOB/6qwC36gA/sdk7VWVqnZGjo8VqnJLZZZKjexGJZaK81TUtE+OrGzp7K3rcypb0760oV5x8GPzGQD4UfAj4IcUfhD8wHQGME26+oD3TgGfq3crfJcFv7EAfp3CrzXh2xs/8fLgW66+Cf6XJHwO/meF/wn8T3nwPwJvBP7HTqqORia8Bf9DpaqdkeNDhaVyVZmlUiO7UUlOxTkV5cmR6SPoWdnbGIiffrDkWHrGwY+Br4MfBT4yiwHMlG4aVx8EPwC+H3wf+J48+E4LfoPCr28O34QviG/A5+L/bvYZ/CT8p2Q5+B+7qEz8kjS+GsCHjirgjdqrcvDfJ6tQlVsqs1RqZDcqyak4p6I8ObKypfqQzN7GbE372IZ6xufK77E50kMHPwp+GPwQ+Br4QfAD4PvB94LvmcgAgHeNJ+CdY8EHvnE0+MA3jGwVfuonXrP4Xyz4nxX+pxz8j0n4HPwPvxoVf/hFlYP/Pll7VaWldkZp/HfllsoslRrZjUpyKs6pqECOrGxZ2TO9b022lvvQTL/HwY/NZgDgR8EPgx8CXwM/OIUBTOb6uXov+B7w3QrfBb5T4Tem8EcQ8HXDaKiJX6vwa3Lx++XB750f/1MKv5vZxxz8D8ny4L/vpAL/fQ7+u2SVqnZGjncVlhT+2zJLpensRiWWivNUlCdHVrYm2Qv3Ll+2Hys1jh5x8GPg6+BHpzOAaQxgqnTVwA+C7wffB743D77Tgt+Qiw987eBm8NWXva8W/C8WfAM+B/9jBr/0Q1cFb8F/D/77X1QW/Hd87r/roLLgv03WzsjxtsJSuSXg36QqNbIbleRUnFNRgRxZ2bKy/0A2s7c/WI/4TOkemyHddPAj4IfBD4GvgR8A3w++D3wP+G6F77LgN1rw63PxB6XxK1vE75WD3yOD/9GC/yEH/31nAz4L/10nVUcV8G+TtVdl4xe9YQBvKlTllpriO16Db1Riqbhpr4oK5MjKlpW9cK8LZWu5N83UPT6DAYCvgx8BPwx+CHxtEgMA3w++F3wP8O4x4APvGsUARmbwGyz4dQq/NolvwjfF75Mf/3MO/kcL/gcL/vsuKgv+u19UCv9tR5UF/02ySlW7dAb861TlZq/Kcio1shuV5FSc3ctkRXlyZGVrkr2N2bJ79QN1j4MfA1+fygDADyv8IPgB4P3jGAD4HvDdFnwn8I3DwR9m4tfnwa9J4vc3/gkdA/975vO+IufLnoH/KQ/+Bwv++xz8d78apfHfdlJZ8N90UPAK/3WqdkaOVxWWyi0p+JfJSo3sRiU5FWf3IllRgRxZ2bKy/0C2H8s6mm5x8GPg6+BHwA+Dr02QzsHxDAB8H/heC77Lgt8IfMPQDH5dK/C/tYD/sRX473Lw31rw33RUWfBftzfRX6VqZ5SGf5ms3FKZJfBfmNmNSnIqzu55sqI8OZpky8r+A9l+vm5x8GPg65MZAPgh8DXwg+AHxjIA8L2jGYCJ38kFvtOKD3z94Ax+rcKvSeL3y4Pfuxn87k3x31vw31nw3/6q4BX+mxz81x1M+FftLfD0sp2RiW7Bf5GqzJIF/3mykpyKm/asqECOrGxNsv9Atp/vtzj4MfCjE6VLBPwQ+Br4QfD94PvA94DvVvgu8J3gN4LfkMIfZNQEv7pvC/i/N8VPX70FPw3f2YA3U/hvLPivkwH/qoOCV72sVJn4RS8YwIsKlQX/eVlOpUYG/rOSPBVn97SoQKA/yc6Wlf0Hs/18v8XB17n86AQGAH4IfA38IPh+8L3ge8B358FvAL/egl+bB//7D+C/z4P/Ngf/jQU/Cf8qmQX/ZSqF/6JdujT+82TllkB/lqo0nf2ZGsBTa4A/ya0of48dWdmaZG97j5LZfr6u8UkMAPwo+JFxDAB8DfwA+H7wveB7FL4LfCf4jUMYgMKvB77Ogl+Twu+Tg9+rbfjvCuC/seC/7qTgTfzilx0s8PSiUqXwn7dT6Kpn5ZYs+E9L09mfJCvJSYE/tlaUv0eOJtmaZM/fw+aytb0Heeoa5+nXwY+CHwE/NIYBgB8A3w++F3y3wneB7wS/EfyGHPxaC361Bf/bT+C/teC/seAb8Bb8lxb8F6kU/vN26Uz0VBb8p2VmT5KVpjPwH5fkSaE/slaUv4eOrGzJHlizt637qWx/T13iE9QAwA+DHwJfG8UAwPeNYADgu4cxgBz8BuDrga+z4NdY8L9b8L/+BP4bC/7rXxS8wn9pwX9hwX9eqVL4z9pZ4OlpudmTcoVu6XFpOvtjNYBH1izoD1MVmT3IzdEk2/3c7M13r1C27O7+YF3i4OtcfxT8MPgh8IPgB8D3ge8B3w2+C3wn+I0mfvsUfh34tRb86gx+hRX/S/Zv/Dbhv87Bf2nBf5HEVwN4bsF/VmnAmyXR6UmFQrfgP7YG/CMzu5FCf5gK7Ae5WcDv5+bI7h7gWQF5t43dSWX7e+oSB1/n+o0BgK+BHwTfD74PfI/Cd4HvBL8R/IYB6vot+DU5+N9y8D9n45dZ8d8p/LcK/00O/qs8+C8s+M8t+M8s+E+TpeAV/mNrCv5RWRrewH9YaoI/yA3w+7lZwO9Zuutoks3aHYcFs4Vu58tmdusn6xwHXwc/yvUbAwA/CL4ffC/4HhO/gwt8J/iNwBsD6M8AwK818c3rB/+7Bf+riV+ehd8tD34XKW0J/6XCf2HBf67wn7XPwD+tNOGfJFPwj1Mp+EflCl0FuNED4I0U+H1rFvR7qZLQBQI4N1uq26ksoLda2c1kth/vRk6d4+Dr4EfBD3P9xgDA9w9lAOC7W8Cv7aOu34L/LQ/+pzz47wvgv6ZXzeA/z4P/VPWkXboMfIVCt+A/VD0oM+CN7oNvZIG/V2Ji381XEjpfgN+2dAvsJllBW9ENawrv+k90TfVrfDQDAD8Kfhh8jetXA+igBtBeDaDSGAD49eDX5eBXg/89B//LT+K/VPgv8uA/U/hpeAv+Ywv+Iwv+w3ILuup+aToD/55Cv5vKAn7HmsK+rbplzZHpJth5y0Wl663omj2D15quttCvcfD1kQwA/PBwBgB+AHwf+F7w3eC7uH4n+I3gN4BfD35dH2MAFTU5+N/A/6rwP1vwP7YevyQf/nMTv/hZDv4TC/5jhf+oItNDBf+g3IKeSuHfA/5uqQWd7qSyoN9W3Spq2s1UjuxugJ3qeqpCsM10NZUF70obulwgcwDgR8APga/x9AfA9/H0exS+C3yniV+ZD7+6lxpAHvxP/wL8p+0t8JVp+KJHyVLwFRb48hz4MgPdcdcsjX8npzR4blZw1Y0iA9voeiabtWupCuGqrjRXHsRLbehiTr/ER6YH0DEEvgZ+AHwf+B4LfiP4DX0t1w9+TR78rz3Mf+Wugd89g/8h81Ov9F0L+C8U/vOOaXgD/2kO/uNKC7zCT8I/qMjA3y+3oKvuZvAdd0ot4KpbJdngN61Zwem6NQV/LVMa/WqqFoAvW7qUr2YwL7Sh86pf4uDrXH9kmGUAgxgA+J4BDAB8Zz9jAO2MAYBfB34t+DW9jAGUfwf/2++W6+9uefpbif8yH37HbPwn7S3wOfhp+AoLvMpAT2Wip7LfLrWgW/Bv5nSjOA84XUtlgb9qZruSpxaBVRctXbDWDGZz/ZWnKmMA4OvgR8APgR/k+v1cv5cBuLl+NYB2jbn4vbPxv6Wuv7vl6c/+Z/XMp/9n8Ntn8NPw9MCCnwVfboEvy4J3JOFvlWbQb1pLgdP1VLngqqsqcHOzXVZdStVaZEvnrbWAWtWK/sypkzEA8CNDGAD4QfD94HvBd4Pv4vqd4DeAXw9+XW/L9YP/PQf/cw7+hxz8t23Af9rBAq/wHxXAv1+RA2/Bv6O6bcI7blnwrfA3SnLQ6VqqXHBrgF9WXTKzWbuYqjXIlv6yVGVvPeq5FjprqVN8WHoAHYwBgO/n6feC7wbfBX4j+A1/WAYAfg346QGA/7W7un6F/zEXv0vr8J+1At+AV/j3LaXhyzPoBnyZgZ7KfrM0B52ul+RBVzUBp8uqS47sLlrAL1hrBXRVgf5M1QbYZGdyOp2nTnHwda4/An6I61cDqPRYrl8NoKI+P37m+rsZA8jCf9/F8rmf/YWvJI3fqQl+cSvwi9LwFRl4K74Bb8G/aZaGv24pC1x1pbgp+iVrJrjRhUwG+HlrhS66APS5fP0AbqpTOZ20ZA4A/Ahf/DTwg1y/D3yPun4n+I3J6we/rpcxgHJjAOB/72G5/m6W6++qBtCl6Ze+tuI/UvgPKxU83W9n4hvwFvw75TnwZVnwjhvgJ8uCT2VFV13Og35RdaEoC91+3iyN/pelghddAPus6oyl1uCebKYTOR1XdYwPSQ+gfXIAAfB94HvAd4HvBL+ht3n9xgDAr8mDb1x/U/yCn/vN4T9uI/4dVRZ8WRa843oSvjQHna6WZMNfVl0qLoBuwT9v6S8zW1VOzWGfzYN9Ok+tQc6Hm69jOXWMg69z/WHwtQF5B1BhDAD8OoWvrr/sW3fL9Vs+9z90UQNoBf7zVuLfV6XhKzLwufg3y7Lg0/i58FdKsuEvWcqHfj5VNrq9yswEV51L1VZs1UlrbUC24h7N6UiesgcAfgB8H/hu8F1cfyP4DeDX98xcfzXX/727GkDy+n+zXH8e/Dd5vvQ1we/QFP9BK/Bv061yC3xZFryBf63Ucu0p+JKca0/BFxdAp79UVY7sssBVZx0/iK06oTpubz3ykQIdtnQop45x8HXwwwMyA/BmBlCRGkDy+mvBr+lhuX7wv/xmDCD99BsDsPwrePN97reE/7AZ/DsVGfi8+GUZ/GtmTeFLsuEvpuCLm0FPZYIbncuURj+j+mHsnFoL3RxyqoOWDqg6pAfQnwGAH+jLAMB3c/1O8BvN6y+v+90cQPr6u6UHkPzf0W96/Zl/Tj/7S19T/OKW8IEvysW/pcqCL8uCd1wtbQp/qSTn2i2dL86Gr7L0Z1ETdPtZswy6pULgzWKrjqqO2NsOnQ852f4CdYgPZAADjAFUJgfg5/q94LvAd4Lf2DMzgOT1V4OfGoBx/V3VALpYrj/zr+BN47/M81v/ieVzPx/+vVbgp+HLMvAp/CbwqrzwxXmuXcGfS5VBtwNuP52LrmoNeF7snA7b2wZdCHmfpb2W9qgBtI9y/WHwNa7f3yd7AA3g1yevv4cxgLLq1PX/Zrn+LvmffuP6O2U//Xnx27eMf7vCAt8MPvCOK0n80jzwJU3RDfjiZtDpbFEWujUTPKd86C2BH1YdspaD3dJFF0LO125Vh/gAYwCVagDt/OB7wHeB7+T6G35Xz39yAMnr75YeQPL/KldmAJ0LX39z3/gftbd84au04LdrHf61six4A/9yDr4BX1IAvrh5+DNFTeFBt2eBq447mqK3CZwOqg7YC2Pnu+jmkJPtsrTTUodYcgDgh7n+YJ/sAfD8lxsDAL+2u3n9xgCS19/V+L/MVfDpV9ef/fRn8ItbgV+UDz/r6pviO5L4TeBLCsAXq8/23GtX8KeLmqCnykZXNXflrQKn/al+EDsf9I4Cbaf2sf7mAEJqAL7eDAB8F9ffCH59D3MAyeuvBv/7b5br75K+fuN/T/+d+b+2ZV5/HvxnzXzps+LfycG/mcIvz8a/WpYF77hU2hTeip8Fr2py7Sl4OlXUBN7eBF111NE69ILgqn2qtmDvbAF7u6Vtqq2qzADAD/5hDKDCbQ6gPDWA5PXXdDMHkLz+r10tA8jz9L9Ofe7n/LN7hb70tQX/Whvwz6vywhdnw5/OgT9ZlIVuP54pG52OOLLRm7vyguCqPfafu+xcaCv2ljy1j4Ef7WsZAPhurt8JfmOP7AEkr/+bwv+s8Ft7/blP/8NWPPst4St4Az8vfEkB+OIW4IvywtuboKsKoee78rzglnbb8193a7C3toC9WbXJUmYA4Ae5fusAGpLPP/i13SzPf3IAXTLX/yEH/3Whpz/P5376d34ufkUG/3oO/pV8+KUt46fhi5uHP1GUDX9M1QRddcjxc+i7VbtUhcCbe8Zbi71RtcFS+xj4Ua4/OYAAA/AmBwC+s0fOANT1pwfQ2RhA9vV3Utdv+RdzNvnWn/Ol767l6W8rPvCOC6V54EsKwNPp4mbg6XhRBv6o6ohZNrqqNeh7WkKnHal+4Lpbi51qvaXKrAGA7+X6XakBgF8Hfs1vlgF0ST//qf/TbCXvLNf/Kv/T3+LnfnP4V/9m/ILwRRn4I5aaoKvaim4Fz0JXWdHbct2twV5naa1qjU3+HwuefjlXE4+yAAAAAElFTkSuQmCC", "openPBREnvironmentBRDFTexture", "OpenPBREnvironmentBRDFTexture");
    var gs = ts(43680),
      Us = ts(40170),
      ys = ts(43716),
      Ws = ts(43838),
      is = ts(43908);
    class rs extends Ws.e {
      constructor() {
        super(...arguments), this.BRDF_V_HEIGHT_CORRELATED = !1, this.MS_BRDF_ENERGY_CONSERVATION = !1, this.SPHERICAL_HARMONICS = !1, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !1, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 0, this.CONDUCTOR_SPECULAR_MODEL = 0
      }
    }
    let Zs = (() => {
      var ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs;
      let ps, xs, Ds, qs, fs, Hs, Ts, Ms, ws, Xs = is.b,
        As = [],
        Ss = [],
        us = [],
        ns = [],
        vs = [],
        Gs = [],
        as = [],
        Fs = [],
        Bs = [],
        bs = [],
        cs = [],
        Ks = [],
        Rs = [],
        Ls = [],
        gs = [],
        Us = [],
        ys = [],
        Ws = [];
      return ss = class extends Xs {
        get useEnergyConservation() {
          return (0, ls.d)(this, Cs, "f")
        }
        set useEnergyConservation(ss) {
          (0, ls.e)(this, Cs, ss, "f")
        }
        get useSmithVisibilityHeightCorrelated() {
          return (0, ls.d)(this, ts, "f")
        }
        set useSmithVisibilityHeightCorrelated(ss) {
          (0, ls.e)(this, ts, ss, "f")
        }
        get useSphericalHarmonics() {
          return (0, ls.d)(this, ks, "f")
        }
        set useSphericalHarmonics(ss) {
          (0, ls.e)(this, ks, ss, "f")
        }
        get useSpecularGlossinessInputEnergyConservation() {
          return (0, ls.d)(this, os, "f")
        }
        set useSpecularGlossinessInputEnergyConservation(ss) {
          (0, ls.e)(this, os, ss, "f")
        }
        get mixIblRadianceWithIrradiance() {
          return (0, ls.d)(this, Es, "f")
        }
        set mixIblRadianceWithIrradiance(ss) {
          (0, ls.e)(this, Es, ss, "f")
        }
        get useLegacySpecularEnergyConservation() {
          return (0, ls.d)(this, Ps, "f")
        }
        set useLegacySpecularEnergyConservation(ss) {
          (0, ls.e)(this, Ps, ss, "f")
        }
        get baseDiffuseModel() {
          return (0, ls.d)(this, Os, "f")
        }
        set baseDiffuseModel(ss) {
          (0, ls.e)(this, Os, ss, "f")
        }
        get dielectricSpecularModel() {
          return (0, ls.d)(this, zs, "f")
        }
        set dielectricSpecularModel(ss) {
          (0, ls.e)(this, zs, ss, "f")
        }
        get conductorSpecularModel() {
          return (0, ls.d)(this, hs, "f")
        }
        set conductorSpecularModel(ss) {
          (0, ls.e)(this, hs, ss, "f")
        }
        _markAllSubMeshesAsMiscDirty() {
          this._internalMarkAllSubMeshesAsMiscDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(ps) {
          let xs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(ps, "PBRBRDF", 90, new rs, xs), this._useEnergyConservation = ss.DEFAULT_USE_ENERGY_CONSERVATION, Cs.set(this, (0, ls.k)(this, As, ss.DEFAULT_USE_ENERGY_CONSERVATION)), this._useSmithVisibilityHeightCorrelated = ((0, ls.k)(this, Ss), ss.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED), ts.set(this, (0, ls.k)(this, us, ss.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED)), this._useSphericalHarmonics = ((0, ls.k)(this, ns), ss.DEFAULT_USE_SPHERICAL_HARMONICS), ks.set(this, (0, ls.k)(this, vs, ss.DEFAULT_USE_SPHERICAL_HARMONICS)), this._useSpecularGlossinessInputEnergyConservation = ((0, ls.k)(this, Gs), ss.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION), os.set(this, (0, ls.k)(this, as, ss.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION)), this._mixIblRadianceWithIrradiance = ((0, ls.k)(this, Fs), ss.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE), Es.set(this, (0, ls.k)(this, Bs, ss.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE)), this._useLegacySpecularEnergyConservation = ((0, ls.k)(this, bs), ss.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION), Ps.set(this, (0, ls.k)(this, cs, ss.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION)), this._baseDiffuseModel = ((0, ls.k)(this, Ks), ss.DEFAULT_DIFFUSE_MODEL), Os.set(this, (0, ls.k)(this, Rs, ss.DEFAULT_DIFFUSE_MODEL)), this._dielectricSpecularModel = ((0, ls.k)(this, Ls), ss.DEFAULT_DIELECTRIC_SPECULAR_MODEL), zs.set(this, (0, ls.k)(this, gs, ss.DEFAULT_DIELECTRIC_SPECULAR_MODEL)), this._conductorSpecularModel = ((0, ls.k)(this, Us), ss.DEFAULT_CONDUCTOR_SPECULAR_MODEL), hs.set(this, (0, ls.k)(this, ys, ss.DEFAULT_CONDUCTOR_SPECULAR_MODEL)), this._internalMarkAllSubMeshesAsMiscDirty = (0, ls.k)(this, Ws), this._internalMarkAllSubMeshesAsMiscDirty = ps._dirtyCallbacks[16], this._enable(!0)
        }
        prepareDefines(ss) {
          ss.BRDF_V_HEIGHT_CORRELATED = this._useSmithVisibilityHeightCorrelated, ss.MS_BRDF_ENERGY_CONSERVATION = this._useEnergyConservation && this._useSmithVisibilityHeightCorrelated, ss.SPHERICAL_HARMONICS = this._useSphericalHarmonics, ss.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = this._useSpecularGlossinessInputEnergyConservation, ss.MIX_IBL_RADIANCE_WITH_IRRADIANCE = this._mixIblRadianceWithIrradiance && !this._material._disableLighting, ss.LEGACY_SPECULAR_ENERGY_CONSERVATION = this._useLegacySpecularEnergyConservation, ss.BASE_DIFFUSE_MODEL = this._baseDiffuseModel, ss.DIELECTRIC_SPECULAR_MODEL = this._dielectricSpecularModel, ss.CONDUCTOR_SPECULAR_MODEL = this._conductorSpecularModel
        }
        getClassName() {
          return "PBRBRDFConfiguration"
        }
      }, Cs = new WeakMap, ts = new WeakMap, ks = new WeakMap, os = new WeakMap, Es = new WeakMap, Ps = new WeakMap, Os = new WeakMap, zs = new WeakMap, hs = new WeakMap, (() => {
        const Cs = "function" === typeof Symbol && Symbol.metadata ? Object.create(Xs[Symbol.metadata] ?? null) : void 0;
        ps = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsMiscDirty")], xs = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsMiscDirty")], Ds = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsMiscDirty")], qs = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsMiscDirty")], fs = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsMiscDirty")], Hs = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsMiscDirty")], Ts = [(0, Vs.C)("baseDiffuseModel"), (0, Vs.c)("_markAllSubMeshesAsMiscDirty")], Ms = [(0, Vs.C)("dielectricSpecularModel"), (0, Vs.c)("_markAllSubMeshesAsMiscDirty")], ws = [(0, Vs.C)("conductorSpecularModel"), (0, Vs.c)("_markAllSubMeshesAsMiscDirty")], (0, ls.h)(ss, null, ps, {
          kind: "accessor",
          name: "useEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: ss => "useEnergyConservation" in ss,
            get: ss => ss.useEnergyConservation,
            set: (ss, Cs) => {
              ss.useEnergyConservation = Cs
            }
          },
          metadata: Cs
        }, As, Ss), (0, ls.h)(ss, null, xs, {
          kind: "accessor",
          name: "useSmithVisibilityHeightCorrelated",
          static: !1,
          private: !1,
          access: {
            has: ss => "useSmithVisibilityHeightCorrelated" in ss,
            get: ss => ss.useSmithVisibilityHeightCorrelated,
            set: (ss, Cs) => {
              ss.useSmithVisibilityHeightCorrelated = Cs
            }
          },
          metadata: Cs
        }, us, ns), (0, ls.h)(ss, null, Ds, {
          kind: "accessor",
          name: "useSphericalHarmonics",
          static: !1,
          private: !1,
          access: {
            has: ss => "useSphericalHarmonics" in ss,
            get: ss => ss.useSphericalHarmonics,
            set: (ss, Cs) => {
              ss.useSphericalHarmonics = Cs
            }
          },
          metadata: Cs
        }, vs, Gs), (0, ls.h)(ss, null, qs, {
          kind: "accessor",
          name: "useSpecularGlossinessInputEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: ss => "useSpecularGlossinessInputEnergyConservation" in ss,
            get: ss => ss.useSpecularGlossinessInputEnergyConservation,
            set: (ss, Cs) => {
              ss.useSpecularGlossinessInputEnergyConservation = Cs
            }
          },
          metadata: Cs
        }, as, Fs), (0, ls.h)(ss, null, fs, {
          kind: "accessor",
          name: "mixIblRadianceWithIrradiance",
          static: !1,
          private: !1,
          access: {
            has: ss => "mixIblRadianceWithIrradiance" in ss,
            get: ss => ss.mixIblRadianceWithIrradiance,
            set: (ss, Cs) => {
              ss.mixIblRadianceWithIrradiance = Cs
            }
          },
          metadata: Cs
        }, Bs, bs), (0, ls.h)(ss, null, Hs, {
          kind: "accessor",
          name: "useLegacySpecularEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: ss => "useLegacySpecularEnergyConservation" in ss,
            get: ss => ss.useLegacySpecularEnergyConservation,
            set: (ss, Cs) => {
              ss.useLegacySpecularEnergyConservation = Cs
            }
          },
          metadata: Cs
        }, cs, Ks), (0, ls.h)(ss, null, Ts, {
          kind: "accessor",
          name: "baseDiffuseModel",
          static: !1,
          private: !1,
          access: {
            has: ss => "baseDiffuseModel" in ss,
            get: ss => ss.baseDiffuseModel,
            set: (ss, Cs) => {
              ss.baseDiffuseModel = Cs
            }
          },
          metadata: Cs
        }, Rs, Ls), (0, ls.h)(ss, null, Ms, {
          kind: "accessor",
          name: "dielectricSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: ss => "dielectricSpecularModel" in ss,
            get: ss => ss.dielectricSpecularModel,
            set: (ss, Cs) => {
              ss.dielectricSpecularModel = Cs
            }
          },
          metadata: Cs
        }, gs, Us), (0, ls.h)(ss, null, ws, {
          kind: "accessor",
          name: "conductorSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: ss => "conductorSpecularModel" in ss,
            get: ss => ss.conductorSpecularModel,
            set: (ss, Cs) => {
              ss.conductorSpecularModel = Cs
            }
          },
          metadata: Cs
        }, ys, Ws), Cs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Cs
        })
      })(), ss.DEFAULT_USE_ENERGY_CONSERVATION = !0, ss.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED = !0, ss.DEFAULT_USE_SPHERICAL_HARMONICS = !0, ss.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION = !0, ss.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, ss.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION = !0, ss.DEFAULT_DIFFUSE_MODEL = 0, ss.DEFAULT_DIELECTRIC_SPECULAR_MODEL = 0, ss.DEFAULT_CONDUCTOR_SPECULAR_MODEL = 0, ss
    })();
    var Qs = ts(43830),
      Is = ts(40282),
      Ys = ts(43834),
      ds = ts(43697),
      es = ts(43895),
      Ns = ts(43886),
      ms = ts(43900),
      sC = ts(43881);
    class CC extends Ws.e {
      constructor() {
        super(...arguments), this.CLEARCOAT = !1, this.CLEARCOAT_DEFAULTIOR = !1, this.CLEARCOAT_TEXTURE = !1, this.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this.CLEARCOAT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, this.CLEARCOAT_BUMP = !1, this.CLEARCOAT_BUMPDIRECTUV = 0, this.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, this.CLEARCOAT_REMAP_F0 = !1, this.CLEARCOAT_TINT = !1, this.CLEARCOAT_TINT_TEXTURE = !1, this.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TINT_GAMMATEXTURE = !1
      }
    }
    let tC = (() => {
      var ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs;
      let ps, xs, Ds, qs, fs, Hs, Ts, Ms, ws, Xs, As, Ss, us, ns, vs = is.b,
        Gs = [],
        as = [],
        Fs = [],
        Bs = [],
        bs = [],
        cs = [],
        Ks = [],
        Rs = [],
        Ls = [],
        gs = [],
        Us = [],
        ys = [],
        Ws = [],
        rs = [],
        Zs = [],
        Qs = [],
        Ys = [],
        ds = [],
        es = [],
        ms = [],
        tC = [],
        kC = [],
        oC = [],
        EC = [],
        PC = [],
        OC = [],
        zC = [],
        hC = [];
      return ss = class extends vs {
        get isEnabled() {
          return (0, ls.d)(this, Cs, "f")
        }
        set isEnabled(ss) {
          (0, ls.e)(this, Cs, ss, "f")
        }
        get indexOfRefraction() {
          return (0, ls.d)(this, ts, "f")
        }
        set indexOfRefraction(ss) {
          (0, ls.e)(this, ts, ss, "f")
        }
        get texture() {
          return (0, ls.d)(this, ks, "f")
        }
        set texture(ss) {
          (0, ls.e)(this, ks, ss, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, ls.d)(this, os, "f")
        }
        set useRoughnessFromMainTexture(ss) {
          (0, ls.e)(this, os, ss, "f")
        }
        get textureRoughness() {
          return (0, ls.d)(this, Es, "f")
        }
        set textureRoughness(ss) {
          (0, ls.e)(this, Es, ss, "f")
        }
        get remapF0OnInterfaceChange() {
          return (0, ls.d)(this, Ps, "f")
        }
        set remapF0OnInterfaceChange(ss) {
          (0, ls.e)(this, Ps, ss, "f")
        }
        get bumpTexture() {
          return (0, ls.d)(this, Os, "f")
        }
        set bumpTexture(ss) {
          (0, ls.e)(this, Os, ss, "f")
        }
        get isTintEnabled() {
          return (0, ls.d)(this, zs, "f")
        }
        set isTintEnabled(ss) {
          (0, ls.e)(this, zs, ss, "f")
        }
        get tintTexture() {
          return (0, ls.d)(this, hs, "f")
        }
        set tintTexture(ss) {
          (0, ls.e)(this, hs, ss, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(ps) {
          let xs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(ps, "PBRClearCoat", 100, new CC, xs), this._isEnabled = !1, Cs.set(this, (0, ls.k)(this, Gs, !1)), this.intensity = ((0, ls.k)(this, as), (0, ls.k)(this, Fs, 1)), this.roughness = ((0, ls.k)(this, Bs), (0, ls.k)(this, bs, 0)), this._indexOfRefraction = ((0, ls.k)(this, cs), ss._DefaultIndexOfRefraction), ts.set(this, (0, ls.k)(this, Ks, ss._DefaultIndexOfRefraction)), this._texture = ((0, ls.k)(this, Rs), null), ks.set(this, (0, ls.k)(this, Ls, null)), this._useRoughnessFromMainTexture = ((0, ls.k)(this, gs), !0), os.set(this, (0, ls.k)(this, Us, !0)), this._textureRoughness = ((0, ls.k)(this, ys), null), Es.set(this, (0, ls.k)(this, Ws, null)), this._remapF0OnInterfaceChange = ((0, ls.k)(this, rs), !0), Ps.set(this, (0, ls.k)(this, Zs, !0)), this._bumpTexture = ((0, ls.k)(this, Qs), null), Os.set(this, (0, ls.k)(this, Ys, null)), this._isTintEnabled = ((0, ls.k)(this, ds), !1), zs.set(this, (0, ls.k)(this, es, !1)), this.tintColor = ((0, ls.k)(this, ms), (0, ls.k)(this, tC, Is.c.White())), this.tintColorAtDistance = ((0, ls.k)(this, kC), (0, ls.k)(this, oC, 1)), this.tintThickness = ((0, ls.k)(this, EC), (0, ls.k)(this, PC, 1)), this._tintTexture = ((0, ls.k)(this, OC), null), hs.set(this, (0, ls.k)(this, zC, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, ls.k)(this, hC), this._internalMarkAllSubMeshesAsTexturesDirty = ps._dirtyCallbacks[1]
        }
        isReadyForSubMesh(ss, Cs, ts) {
          if (!this._isEnabled) return !0;
          const ks = this._material._disableBumpMap;
          if (ss._areTexturesDirty && Cs.texturesEnabled) {
            if (this._texture && Ns.e.ClearCoatTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && Ns.e.ClearCoatTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1;
            if (ts.getCaps().standardDerivatives && this._bumpTexture && Ns.e.ClearCoatBumpTextureEnabled && !ks && !this._bumpTexture.isReady()) return !1;
            if (this._isTintEnabled && this._tintTexture && Ns.e.ClearCoatTintTextureEnabled && !this._tintTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(Cs, ts) {
          this._isEnabled ? (Cs.CLEARCOAT = !0, Cs.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, Cs.CLEARCOAT_REMAP_F0 = this._remapF0OnInterfaceChange, Cs._areTexturesDirty && ts.texturesEnabled && (this._texture && Ns.e.ClearCoatTextureEnabled ? (0, sC.T)(this._texture, Cs, "CLEARCOAT_TEXTURE") : Cs.CLEARCOAT_TEXTURE = !1, this._textureRoughness && Ns.e.ClearCoatTextureEnabled ? (0, sC.T)(this._textureRoughness, Cs, "CLEARCOAT_TEXTURE_ROUGHNESS") : Cs.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this._bumpTexture && Ns.e.ClearCoatBumpTextureEnabled ? (0, sC.T)(this._bumpTexture, Cs, "CLEARCOAT_BUMP") : Cs.CLEARCOAT_BUMP = !1, Cs.CLEARCOAT_DEFAULTIOR = this._indexOfRefraction === ss._DefaultIndexOfRefraction, this._isTintEnabled ? (Cs.CLEARCOAT_TINT = !0, this._tintTexture && Ns.e.ClearCoatTintTextureEnabled ? ((0, sC.T)(this._tintTexture, Cs, "CLEARCOAT_TINT_TEXTURE"), Cs.CLEARCOAT_TINT_GAMMATEXTURE = this._tintTexture.gammaSpace) : Cs.CLEARCOAT_TINT_TEXTURE = !1) : (Cs.CLEARCOAT_TINT = !1, Cs.CLEARCOAT_TINT_TEXTURE = !1))) : (Cs.CLEARCOAT = !1, Cs.CLEARCOAT_TEXTURE = !1, Cs.CLEARCOAT_TEXTURE_ROUGHNESS = !1, Cs.CLEARCOAT_BUMP = !1, Cs.CLEARCOAT_TINT = !1, Cs.CLEARCOAT_TINT_TEXTURE = !1, Cs.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, Cs.CLEARCOAT_DEFAULTIOR = !1, Cs.CLEARCOAT_TEXTUREDIRECTUV = 0, Cs.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, Cs.CLEARCOAT_BUMPDIRECTUV = 0, Cs.CLEARCOAT_REMAP_F0 = !1, Cs.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, Cs.CLEARCOAT_TINT_GAMMATEXTURE = !1)
        }
        bindForSubMesh(ss, Cs, ts, ks) {
          if (!this._isEnabled) return;
          const os = ks.materialDefines,
            Es = this._material.isFrozen,
            Ps = this._material._disableBumpMap,
            Os = this._material._invertNormalMapX,
            zs = this._material._invertNormalMapY;
          if (!ss.useUbo || !Es || !ss.isSync) {
            (this._texture || this._textureRoughness) && Ns.e.ClearCoatTextureEnabled && (ss.updateFloat4("vClearCoatInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, sC.s)(this._texture, ss, "clearCoat"), this._textureRoughness && !os.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, sC.s)(this._textureRoughness, ss, "clearCoatRoughness")), this._bumpTexture && ts.getCaps().standardDerivatives && Ns.e.ClearCoatTextureEnabled && !Ps && (ss.updateFloat2("vClearCoatBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level), (0, sC.s)(this._bumpTexture, ss, "clearCoatBump"), Cs._mirroredCameraPosition ? ss.updateFloat2("vClearCoatTangentSpaceParams", Os ? 1 : -1, zs ? 1 : -1) : ss.updateFloat2("vClearCoatTangentSpaceParams", Os ? -1 : 1, zs ? -1 : 1)), this._tintTexture && Ns.e.ClearCoatTintTextureEnabled && (ss.updateFloat2("vClearCoatTintInfos", this._tintTexture.coordinatesIndex, this._tintTexture.level), (0, sC.s)(this._tintTexture, ss, "clearCoatTint")), ss.updateFloat2("vClearCoatParams", this.intensity, this.roughness);
            const ks = 1 - this._indexOfRefraction,
              Es = 1 + this._indexOfRefraction,
              hs = Math.pow(-ks / Es, 2),
              ps = 1 / this._indexOfRefraction;
            ss.updateFloat4("vClearCoatRefractionParams", hs, ps, ks, Es), this._isTintEnabled && (ss.updateFloat4("vClearCoatTintParams", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintThickness)), ss.updateFloat("clearCoatColorAtDistance", Math.max(1e-5, this.tintColorAtDistance)))
          }
          Cs.texturesEnabled && (this._texture && Ns.e.ClearCoatTextureEnabled && ss.setTexture("clearCoatSampler", this._texture), this._textureRoughness && !os.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && Ns.e.ClearCoatTextureEnabled && ss.setTexture("clearCoatRoughnessSampler", this._textureRoughness), this._bumpTexture && ts.getCaps().standardDerivatives && Ns.e.ClearCoatBumpTextureEnabled && !Ps && ss.setTexture("clearCoatBumpSampler", this._bumpTexture), this._isTintEnabled && this._tintTexture && Ns.e.ClearCoatTintTextureEnabled && ss.setTexture("clearCoatTintSampler", this._tintTexture))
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
        addFallbacks(ss, Cs, ts) {
          return ss.CLEARCOAT_BUMP && Cs.addFallback(ts++, "CLEARCOAT_BUMP"), ss.CLEARCOAT_TINT && Cs.addFallback(ts++, "CLEARCOAT_TINT"), ss.CLEARCOAT && Cs.addFallback(ts++, "CLEARCOAT"), ts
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
      }, Cs = new WeakMap, ts = new WeakMap, ks = new WeakMap, os = new WeakMap, Es = new WeakMap, Ps = new WeakMap, Os = new WeakMap, zs = new WeakMap, hs = new WeakMap, (() => {
        const Cs = "function" === typeof Symbol && Symbol.metadata ? Object.create(vs[Symbol.metadata] ?? null) : void 0;
        ps = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], xs = [(0, Vs.C)()], Ds = [(0, Vs.C)()], qs = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], fs = [(0, Vs.t)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Hs = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Ts = [(0, Vs.t)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Ms = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], ws = [(0, Vs.t)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Xs = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], As = [(0, Vs.f)()], Ss = [(0, Vs.C)()], us = [(0, Vs.C)()], ns = [(0, Vs.t)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], (0, ls.h)(ss, null, ps, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isEnabled" in ss,
            get: ss => ss.isEnabled,
            set: (ss, Cs) => {
              ss.isEnabled = Cs
            }
          },
          metadata: Cs
        }, Gs, as), (0, ls.h)(ss, null, qs, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: ss => "indexOfRefraction" in ss,
            get: ss => ss.indexOfRefraction,
            set: (ss, Cs) => {
              ss.indexOfRefraction = Cs
            }
          },
          metadata: Cs
        }, Ks, Rs), (0, ls.h)(ss, null, fs, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ss => "texture" in ss,
            get: ss => ss.texture,
            set: (ss, Cs) => {
              ss.texture = Cs
            }
          },
          metadata: Cs
        }, Ls, gs), (0, ls.h)(ss, null, Hs, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "useRoughnessFromMainTexture" in ss,
            get: ss => ss.useRoughnessFromMainTexture,
            set: (ss, Cs) => {
              ss.useRoughnessFromMainTexture = Cs
            }
          },
          metadata: Cs
        }, Us, ys), (0, ls.h)(ss, null, Ts, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: ss => "textureRoughness" in ss,
            get: ss => ss.textureRoughness,
            set: (ss, Cs) => {
              ss.textureRoughness = Cs
            }
          },
          metadata: Cs
        }, Ws, rs), (0, ls.h)(ss, null, Ms, {
          kind: "accessor",
          name: "remapF0OnInterfaceChange",
          static: !1,
          private: !1,
          access: {
            has: ss => "remapF0OnInterfaceChange" in ss,
            get: ss => ss.remapF0OnInterfaceChange,
            set: (ss, Cs) => {
              ss.remapF0OnInterfaceChange = Cs
            }
          },
          metadata: Cs
        }, Zs, Qs), (0, ls.h)(ss, null, ws, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "bumpTexture" in ss,
            get: ss => ss.bumpTexture,
            set: (ss, Cs) => {
              ss.bumpTexture = Cs
            }
          },
          metadata: Cs
        }, Ys, ds), (0, ls.h)(ss, null, Xs, {
          kind: "accessor",
          name: "isTintEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isTintEnabled" in ss,
            get: ss => ss.isTintEnabled,
            set: (ss, Cs) => {
              ss.isTintEnabled = Cs
            }
          },
          metadata: Cs
        }, es, ms), (0, ls.h)(ss, null, ns, {
          kind: "accessor",
          name: "tintTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "tintTexture" in ss,
            get: ss => ss.tintTexture,
            set: (ss, Cs) => {
              ss.tintTexture = Cs
            }
          },
          metadata: Cs
        }, zC, hC), (0, ls.h)(null, null, xs, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "intensity" in ss,
            get: ss => ss.intensity,
            set: (ss, Cs) => {
              ss.intensity = Cs
            }
          },
          metadata: Cs
        }, Fs, Bs), (0, ls.h)(null, null, Ds, {
          kind: "field",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: ss => "roughness" in ss,
            get: ss => ss.roughness,
            set: (ss, Cs) => {
              ss.roughness = Cs
            }
          },
          metadata: Cs
        }, bs, cs), (0, ls.h)(null, null, As, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "tintColor" in ss,
            get: ss => ss.tintColor,
            set: (ss, Cs) => {
              ss.tintColor = Cs
            }
          },
          metadata: Cs
        }, tC, kC), (0, ls.h)(null, null, Ss, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: ss => "tintColorAtDistance" in ss,
            get: ss => ss.tintColorAtDistance,
            set: (ss, Cs) => {
              ss.tintColorAtDistance = Cs
            }
          },
          metadata: Cs
        }, oC, EC), (0, ls.h)(null, null, us, {
          kind: "field",
          name: "tintThickness",
          static: !1,
          private: !1,
          access: {
            has: ss => "tintThickness" in ss,
            get: ss => ss.tintThickness,
            set: (ss, Cs) => {
              ss.tintThickness = Cs
            }
          },
          metadata: Cs
        }, PC, OC), Cs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Cs
        })
      })(), ss._DefaultIndexOfRefraction = 1.5, ss
    })();
    class kC extends Ws.e {
      constructor() {
        super(...arguments), this.IRIDESCENCE = !1, this.IRIDESCENCE_TEXTURE = !1, this.IRIDESCENCE_TEXTUREDIRECTUV = 0, this.IRIDESCENCE_THICKNESS_TEXTURE = !1, this.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0
      }
    }
    let oC = (() => {
      var ss, Cs, ts, ks;
      let os, Es, Ps, Os, zs, hs, ps, xs = is.b,
        Ds = [],
        qs = [],
        fs = [],
        Hs = [],
        Ts = [],
        Ms = [],
        ws = [],
        Xs = [],
        As = [],
        Ss = [],
        us = [],
        ns = [],
        vs = [],
        Gs = [];
      return ss = class extends xs {
        get isEnabled() {
          return (0, ls.d)(this, Cs, "f")
        }
        set isEnabled(ss) {
          (0, ls.e)(this, Cs, ss, "f")
        }
        get texture() {
          return (0, ls.d)(this, ts, "f")
        }
        set texture(ss) {
          (0, ls.e)(this, ts, ss, "f")
        }
        get thicknessTexture() {
          return (0, ls.d)(this, ks, "f")
        }
        set thicknessTexture(ss) {
          (0, ls.e)(this, ks, ss, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(os) {
          let Es = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(os, "PBRIridescence", 110, new kC, Es), this._isEnabled = !1, Cs.set(this, (0, ls.k)(this, Ds, !1)), this.intensity = ((0, ls.k)(this, qs), (0, ls.k)(this, fs, 1)), this.minimumThickness = ((0, ls.k)(this, Hs), (0, ls.k)(this, Ts, ss._DefaultMinimumThickness)), this.maximumThickness = ((0, ls.k)(this, Ms), (0, ls.k)(this, ws, ss._DefaultMaximumThickness)), this.indexOfRefraction = ((0, ls.k)(this, Xs), (0, ls.k)(this, As, ss._DefaultIndexOfRefraction)), this._texture = ((0, ls.k)(this, Ss), null), ts.set(this, (0, ls.k)(this, us, null)), this._thicknessTexture = ((0, ls.k)(this, ns), null), ks.set(this, (0, ls.k)(this, vs, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, ls.k)(this, Gs), this._internalMarkAllSubMeshesAsTexturesDirty = os._dirtyCallbacks[1]
        }
        isReadyForSubMesh(ss, Cs) {
          if (!this._isEnabled) return !0;
          if (ss._areTexturesDirty && Cs.texturesEnabled) {
            if (this._texture && Ns.e.IridescenceTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._thicknessTexture && Ns.e.IridescenceTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(ss, Cs) {
          this._isEnabled ? (ss.IRIDESCENCE = !0, ss._areTexturesDirty && Cs.texturesEnabled && (this._texture && Ns.e.IridescenceTextureEnabled ? (0, sC.T)(this._texture, ss, "IRIDESCENCE_TEXTURE") : ss.IRIDESCENCE_TEXTURE = !1, this._thicknessTexture && Ns.e.IridescenceTextureEnabled ? (0, sC.T)(this._thicknessTexture, ss, "IRIDESCENCE_THICKNESS_TEXTURE") : ss.IRIDESCENCE_THICKNESS_TEXTURE = !1)) : (ss.IRIDESCENCE = !1, ss.IRIDESCENCE_TEXTURE = !1, ss.IRIDESCENCE_THICKNESS_TEXTURE = !1, ss.IRIDESCENCE_TEXTUREDIRECTUV = 0, ss.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0)
        }
        bindForSubMesh(ss, Cs) {
          if (!this._isEnabled) return;
          const ts = this._material.isFrozen;
          ss.useUbo && ts && ss.isSync || ((this._texture || this._thicknessTexture) && Ns.e.IridescenceTextureEnabled && (ss.updateFloat4("vIridescenceInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._thicknessTexture?.coordinatesIndex ?? 0, this._thicknessTexture?.level ?? 0), this._texture && (0, sC.s)(this._texture, ss, "iridescence"), this._thicknessTexture && (0, sC.s)(this._thicknessTexture, ss, "iridescenceThickness")), ss.updateFloat4("vIridescenceParams", this.intensity, this.indexOfRefraction, this.minimumThickness, this.maximumThickness)), Cs.texturesEnabled && (this._texture && Ns.e.IridescenceTextureEnabled && ss.setTexture("iridescenceSampler", this._texture), this._thicknessTexture && Ns.e.IridescenceTextureEnabled && ss.setTexture("iridescenceThicknessSampler", this._thicknessTexture))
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
        addFallbacks(ss, Cs, ts) {
          return ss.IRIDESCENCE && Cs.addFallback(ts++, "IRIDESCENCE"), ts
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
      }, Cs = new WeakMap, ts = new WeakMap, ks = new WeakMap, (() => {
        const Cs = "function" === typeof Symbol && Symbol.metadata ? Object.create(xs[Symbol.metadata] ?? null) : void 0;
        os = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Es = [(0, Vs.C)()], Ps = [(0, Vs.C)()], Os = [(0, Vs.C)()], zs = [(0, Vs.C)()], hs = [(0, Vs.t)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], ps = [(0, Vs.t)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], (0, ls.h)(ss, null, os, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isEnabled" in ss,
            get: ss => ss.isEnabled,
            set: (ss, Cs) => {
              ss.isEnabled = Cs
            }
          },
          metadata: Cs
        }, Ds, qs), (0, ls.h)(ss, null, hs, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ss => "texture" in ss,
            get: ss => ss.texture,
            set: (ss, Cs) => {
              ss.texture = Cs
            }
          },
          metadata: Cs
        }, us, ns), (0, ls.h)(ss, null, ps, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "thicknessTexture" in ss,
            get: ss => ss.thicknessTexture,
            set: (ss, Cs) => {
              ss.thicknessTexture = Cs
            }
          },
          metadata: Cs
        }, vs, Gs), (0, ls.h)(null, null, Es, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "intensity" in ss,
            get: ss => ss.intensity,
            set: (ss, Cs) => {
              ss.intensity = Cs
            }
          },
          metadata: Cs
        }, fs, Hs), (0, ls.h)(null, null, Ps, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: ss => "minimumThickness" in ss,
            get: ss => ss.minimumThickness,
            set: (ss, Cs) => {
              ss.minimumThickness = Cs
            }
          },
          metadata: Cs
        }, Ts, Ms), (0, ls.h)(null, null, Os, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: ss => "maximumThickness" in ss,
            get: ss => ss.maximumThickness,
            set: (ss, Cs) => {
              ss.maximumThickness = Cs
            }
          },
          metadata: Cs
        }, ws, Xs), (0, ls.h)(null, null, zs, {
          kind: "field",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: ss => "indexOfRefraction" in ss,
            get: ss => ss.indexOfRefraction,
            set: (ss, Cs) => {
              ss.indexOfRefraction = Cs
            }
          },
          metadata: Cs
        }, As, Ss), Cs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Cs
        })
      })(), ss._DefaultMinimumThickness = 100, ss._DefaultMaximumThickness = 400, ss._DefaultIndexOfRefraction = 1.3, ss
    })();
    class EC extends Ws.e {
      constructor() {
        super(...arguments), this.ANISOTROPIC = !1, this.ANISOTROPIC_TEXTURE = !1, this.ANISOTROPIC_TEXTUREDIRECTUV = 0, this.ANISOTROPIC_LEGACY = !1, this.MAINUV1 = !1
      }
    }
    let PC = (() => {
      var ss, Cs, ts, ks;
      let os, Es, Ps, Os, zs, hs = is.b,
        ps = [],
        xs = [],
        Ds = [],
        qs = [],
        fs = [],
        Hs = [],
        Ts = [],
        Ms = [],
        ws = [],
        Xs = [];
      return ss = class extends hs {
        get isEnabled() {
          return (0, ls.d)(this, Cs, "f")
        }
        set isEnabled(ss) {
          (0, ls.e)(this, Cs, ss, "f")
        }
        set angle(ss) {
          this.direction.x = Math.cos(ss), this.direction.y = Math.sin(ss)
        }
        get angle() {
          return Math.atan2(this.direction.y, this.direction.x)
        }
        get texture() {
          return (0, ls.d)(this, ts, "f")
        }
        set texture(ss) {
          (0, ls.e)(this, ts, ss, "f")
        }
        get legacy() {
          return (0, ls.d)(this, ks, "f")
        }
        set legacy(ss) {
          (0, ls.e)(this, ks, ss, "f")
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
          let os = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(ss, "PBRAnisotropic", 110, new EC, os), this._isEnabled = !1, Cs.set(this, (0, ls.k)(this, ps, !1)), this.intensity = ((0, ls.k)(this, xs), (0, ls.k)(this, Ds, 1)), this.direction = ((0, ls.k)(this, qs), (0, ls.k)(this, fs, new Us.n(1, 0))), this._texture = ((0, ls.k)(this, Hs), null), ts.set(this, (0, ls.k)(this, Ts, null)), this._legacy = ((0, ls.k)(this, Ms), !1), ks.set(this, (0, ls.k)(this, ws, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, ls.k)(this, Xs), this._internalMarkAllSubMeshesAsTexturesDirty = ss._dirtyCallbacks[1], this._internalMarkAllSubMeshesAsMiscDirty = ss._dirtyCallbacks[16]
        }
        isReadyForSubMesh(ss, Cs) {
          return !this._isEnabled || !(ss._areTexturesDirty && Cs.texturesEnabled && this._texture && Ns.e.AnisotropicTextureEnabled && !this._texture.isReadyOrNotBlocking())
        }
        prepareDefinesBeforeAttributes(ss, Cs, ts) {
          this._isEnabled ? (ss.ANISOTROPIC = this._isEnabled, this._isEnabled && !ts.isVerticesDataPresent(ys.m.TangentKind) && (ss._needUVs = !0, ss.MAINUV1 = !0), ss._areTexturesDirty && Cs.texturesEnabled && (this._texture && Ns.e.AnisotropicTextureEnabled ? (0, sC.T)(this._texture, ss, "ANISOTROPIC_TEXTURE") : ss.ANISOTROPIC_TEXTURE = !1), ss._areMiscDirty && (ss.ANISOTROPIC_LEGACY = this._legacy)) : (ss.ANISOTROPIC = !1, ss.ANISOTROPIC_TEXTURE = !1, ss.ANISOTROPIC_TEXTUREDIRECTUV = 0, ss.ANISOTROPIC_LEGACY = !1)
        }
        bindForSubMesh(ss, Cs) {
          if (!this._isEnabled) return;
          const ts = this._material.isFrozen;
          ss.useUbo && ts && ss.isSync || (this._texture && Ns.e.AnisotropicTextureEnabled && (ss.updateFloat2("vAnisotropyInfos", this._texture.coordinatesIndex, this._texture.level), (0, sC.s)(this._texture, ss, "anisotropy")), ss.updateFloat3("vAnisotropy", this.direction.x, this.direction.y, this.intensity)), Cs.texturesEnabled && this._texture && Ns.e.AnisotropicTextureEnabled && ss.setTexture("anisotropySampler", this._texture)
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
        addFallbacks(ss, Cs, ts) {
          return ss.ANISOTROPIC && Cs.addFallback(ts++, "ANISOTROPIC"), ts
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
        parse(ss, Cs, ts) {
          super.parse(ss, Cs, ts), void 0 === ss.legacy && (this.legacy = !0)
        }
      }, Cs = new WeakMap, ts = new WeakMap, ks = new WeakMap, (() => {
        const Cs = "function" === typeof Symbol && Symbol.metadata ? Object.create(hs[Symbol.metadata] ?? null) : void 0;
        os = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Es = [(0, Vs.C)()], Ps = [(0, Vs.x)()], Os = [(0, Vs.t)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], zs = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsMiscDirty")], (0, ls.h)(ss, null, os, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isEnabled" in ss,
            get: ss => ss.isEnabled,
            set: (ss, Cs) => {
              ss.isEnabled = Cs
            }
          },
          metadata: Cs
        }, ps, xs), (0, ls.h)(ss, null, Os, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ss => "texture" in ss,
            get: ss => ss.texture,
            set: (ss, Cs) => {
              ss.texture = Cs
            }
          },
          metadata: Cs
        }, Ts, Ms), (0, ls.h)(ss, null, zs, {
          kind: "accessor",
          name: "legacy",
          static: !1,
          private: !1,
          access: {
            has: ss => "legacy" in ss,
            get: ss => ss.legacy,
            set: (ss, Cs) => {
              ss.legacy = Cs
            }
          },
          metadata: Cs
        }, ws, Xs), (0, ls.h)(null, null, Es, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "intensity" in ss,
            get: ss => ss.intensity,
            set: (ss, Cs) => {
              ss.intensity = Cs
            }
          },
          metadata: Cs
        }, Ds, qs), (0, ls.h)(null, null, Ps, {
          kind: "field",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: ss => "direction" in ss,
            get: ss => ss.direction,
            set: (ss, Cs) => {
              ss.direction = Cs
            }
          },
          metadata: Cs
        }, fs, Hs), Cs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Cs
        })
      })(), ss
    })();
    class OC extends Ws.e {
      constructor() {
        super(...arguments), this.SHEEN = !1, this.SHEEN_TEXTURE = !1, this.SHEEN_GAMMATEXTURE = !1, this.SHEEN_TEXTURE_ROUGHNESS = !1, this.SHEEN_TEXTUREDIRECTUV = 0, this.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0, this.SHEEN_LINKWITHALBEDO = !1, this.SHEEN_ROUGHNESS = !1, this.SHEEN_ALBEDOSCALING = !1, this.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1
      }
    }
    let zC = (() => {
      var ss, Cs, ts, ks, os, Es, Ps, Os;
      let zs, hs, ps, xs, Ds, qs, fs, Hs, Ts, Ms = is.b,
        ws = [],
        Xs = [],
        As = [],
        Ss = [],
        us = [],
        ns = [],
        vs = [],
        Gs = [],
        as = [],
        Fs = [],
        Bs = [],
        bs = [],
        cs = [],
        Ks = [],
        Rs = [],
        Ls = [],
        gs = [],
        Us = [];
      return ss = class extends Ms {
        get isEnabled() {
          return (0, ls.d)(this, Cs, "f")
        }
        set isEnabled(ss) {
          (0, ls.e)(this, Cs, ss, "f")
        }
        get linkSheenWithAlbedo() {
          return (0, ls.d)(this, ts, "f")
        }
        set linkSheenWithAlbedo(ss) {
          (0, ls.e)(this, ts, ss, "f")
        }
        get texture() {
          return (0, ls.d)(this, ks, "f")
        }
        set texture(ss) {
          (0, ls.e)(this, ks, ss, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, ls.d)(this, os, "f")
        }
        set useRoughnessFromMainTexture(ss) {
          (0, ls.e)(this, os, ss, "f")
        }
        get roughness() {
          return (0, ls.d)(this, Es, "f")
        }
        set roughness(ss) {
          (0, ls.e)(this, Es, ss, "f")
        }
        get textureRoughness() {
          return (0, ls.d)(this, Ps, "f")
        }
        set textureRoughness(ss) {
          (0, ls.e)(this, Ps, ss, "f")
        }
        get albedoScaling() {
          return (0, ls.d)(this, Os, "f")
        }
        set albedoScaling(ss) {
          (0, ls.e)(this, Os, ss, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(ss) {
          let zs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(ss, "Sheen", 120, new OC, zs), this._isEnabled = !1, Cs.set(this, (0, ls.k)(this, ws, !1)), this._linkSheenWithAlbedo = ((0, ls.k)(this, Xs), !1), ts.set(this, (0, ls.k)(this, As, !1)), this.intensity = ((0, ls.k)(this, Ss), (0, ls.k)(this, us, 1)), this.color = ((0, ls.k)(this, ns), (0, ls.k)(this, vs, Is.c.White())), this._texture = ((0, ls.k)(this, Gs), null), ks.set(this, (0, ls.k)(this, as, null)), this._useRoughnessFromMainTexture = ((0, ls.k)(this, Fs), !0), os.set(this, (0, ls.k)(this, Bs, !0)), this._roughness = ((0, ls.k)(this, bs), null), Es.set(this, (0, ls.k)(this, cs, null)), this._textureRoughness = ((0, ls.k)(this, Ks), null), Ps.set(this, (0, ls.k)(this, Rs, null)), this._albedoScaling = ((0, ls.k)(this, Ls), !1), Os.set(this, (0, ls.k)(this, gs, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, ls.k)(this, Us), this._internalMarkAllSubMeshesAsTexturesDirty = ss._dirtyCallbacks[1]
        }
        isReadyForSubMesh(ss, Cs) {
          if (!this._isEnabled) return !0;
          if (ss._areTexturesDirty && Cs.texturesEnabled) {
            if (this._texture && Ns.e.SheenTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && Ns.e.SheenTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(ss, Cs) {
          this._isEnabled ? (ss.SHEEN = !0, ss.SHEEN_LINKWITHALBEDO = this._linkSheenWithAlbedo, ss.SHEEN_ROUGHNESS = null !== this._roughness, ss.SHEEN_ALBEDOSCALING = this._albedoScaling, ss.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, ss._areTexturesDirty && Cs.texturesEnabled && (this._texture && Ns.e.SheenTextureEnabled ? ((0, sC.T)(this._texture, ss, "SHEEN_TEXTURE"), ss.SHEEN_GAMMATEXTURE = this._texture.gammaSpace) : ss.SHEEN_TEXTURE = !1, this._textureRoughness && Ns.e.SheenTextureEnabled ? (0, sC.T)(this._textureRoughness, ss, "SHEEN_TEXTURE_ROUGHNESS") : ss.SHEEN_TEXTURE_ROUGHNESS = !1)) : (ss.SHEEN = !1, ss.SHEEN_TEXTURE = !1, ss.SHEEN_TEXTURE_ROUGHNESS = !1, ss.SHEEN_LINKWITHALBEDO = !1, ss.SHEEN_ROUGHNESS = !1, ss.SHEEN_ALBEDOSCALING = !1, ss.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, ss.SHEEN_GAMMATEXTURE = !1, ss.SHEEN_TEXTUREDIRECTUV = 0, ss.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0)
        }
        bindForSubMesh(ss, Cs, ts, ks) {
          if (!this._isEnabled) return;
          const os = ks.materialDefines,
            Es = this._material.isFrozen;
          ss.useUbo && Es && ss.isSync || ((this._texture || this._textureRoughness) && Ns.e.SheenTextureEnabled && (ss.updateFloat4("vSheenInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, sC.s)(this._texture, ss, "sheen"), this._textureRoughness && !os.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, sC.s)(this._textureRoughness, ss, "sheenRoughness")), ss.updateFloat4("vSheenColor", this.color.r, this.color.g, this.color.b, this.intensity), null !== this._roughness && ss.updateFloat("vSheenRoughness", this._roughness)), Cs.texturesEnabled && (this._texture && Ns.e.SheenTextureEnabled && ss.setTexture("sheenSampler", this._texture), this._textureRoughness && !os.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && Ns.e.SheenTextureEnabled && ss.setTexture("sheenRoughnessSampler", this._textureRoughness))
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
        addFallbacks(ss, Cs, ts) {
          return ss.SHEEN && Cs.addFallback(ts++, "SHEEN"), ts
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
      }, Cs = new WeakMap, ts = new WeakMap, ks = new WeakMap, os = new WeakMap, Es = new WeakMap, Ps = new WeakMap, Os = new WeakMap, (() => {
        const Cs = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ms[Symbol.metadata] ?? null) : void 0;
        zs = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], hs = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], ps = [(0, Vs.C)()], xs = [(0, Vs.f)()], Ds = [(0, Vs.t)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], qs = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], fs = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Hs = [(0, Vs.t)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Ts = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], (0, ls.h)(ss, null, zs, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isEnabled" in ss,
            get: ss => ss.isEnabled,
            set: (ss, Cs) => {
              ss.isEnabled = Cs
            }
          },
          metadata: Cs
        }, ws, Xs), (0, ls.h)(ss, null, hs, {
          kind: "accessor",
          name: "linkSheenWithAlbedo",
          static: !1,
          private: !1,
          access: {
            has: ss => "linkSheenWithAlbedo" in ss,
            get: ss => ss.linkSheenWithAlbedo,
            set: (ss, Cs) => {
              ss.linkSheenWithAlbedo = Cs
            }
          },
          metadata: Cs
        }, As, Ss), (0, ls.h)(ss, null, Ds, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ss => "texture" in ss,
            get: ss => ss.texture,
            set: (ss, Cs) => {
              ss.texture = Cs
            }
          },
          metadata: Cs
        }, as, Fs), (0, ls.h)(ss, null, qs, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "useRoughnessFromMainTexture" in ss,
            get: ss => ss.useRoughnessFromMainTexture,
            set: (ss, Cs) => {
              ss.useRoughnessFromMainTexture = Cs
            }
          },
          metadata: Cs
        }, Bs, bs), (0, ls.h)(ss, null, fs, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: ss => "roughness" in ss,
            get: ss => ss.roughness,
            set: (ss, Cs) => {
              ss.roughness = Cs
            }
          },
          metadata: Cs
        }, cs, Ks), (0, ls.h)(ss, null, Hs, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: ss => "textureRoughness" in ss,
            get: ss => ss.textureRoughness,
            set: (ss, Cs) => {
              ss.textureRoughness = Cs
            }
          },
          metadata: Cs
        }, Rs, Ls), (0, ls.h)(ss, null, Ts, {
          kind: "accessor",
          name: "albedoScaling",
          static: !1,
          private: !1,
          access: {
            has: ss => "albedoScaling" in ss,
            get: ss => ss.albedoScaling,
            set: (ss, Cs) => {
              ss.albedoScaling = Cs
            }
          },
          metadata: Cs
        }, gs, Us), (0, ls.h)(null, null, ps, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "intensity" in ss,
            get: ss => ss.intensity,
            set: (ss, Cs) => {
              ss.intensity = Cs
            }
          },
          metadata: Cs
        }, us, ns), (0, ls.h)(null, null, xs, {
          kind: "field",
          name: "color",
          static: !1,
          private: !1,
          access: {
            has: ss => "color" in ss,
            get: ss => ss.color,
            set: (ss, Cs) => {
              ss.color = Cs
            }
          },
          metadata: Cs
        }, vs, Gs), Cs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Cs
        })
      })(), ss
    })();
    class hC extends Ws.e {
      constructor() {
        super(...arguments), this.SUBSURFACE = !1, this.SS_REFRACTION = !1, this.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_TRANSLUCENCY = !1, this.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_SCATTERING = !1, this.SS_DISPERSION = !1, this.SS_THICKNESSANDMASK_TEXTURE = !1, this.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, this.SS_HAS_THICKNESS = !1, this.SS_REFRACTIONINTENSITY_TEXTURE = !1, this.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, this.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, this.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, this.SS_REFRACTIONMAP_3D = !1, this.SS_REFRACTIONMAP_OPPOSITEZ = !1, this.SS_LODINREFRACTIONALPHA = !1, this.SS_GAMMAREFRACTION = !1, this.SS_RGBDREFRACTION = !1, this.SS_LINEARSPECULARREFRACTION = !1, this.SS_LINKREFRACTIONTOTRANSPARENCY = !1, this.SS_ALBEDOFORREFRACTIONTINT = !1, this.SS_ALBEDOFORTRANSLUCENCYTINT = !1, this.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.SS_USE_THICKNESS_AS_DEPTH = !1, this.SS_USE_GLTF_TEXTURES = !1, this.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1, this.SS_TRANSLUCENCY_LEGACY = !1
      }
    }
    let pC = (() => {
      var ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs, ps, xs, Ds, qs, fs, Hs, Ts;
      let Ms, ws, Xs, As, Ss, us, ns, vs, Gs, as, Fs, Bs, bs, cs, Ks, Rs, Ls, gs, ys, Ws, rs, Zs, Qs, Ys, ds, es, ms, CC, tC, kC, oC = is.b,
        EC = [],
        PC = [],
        OC = [],
        zC = [],
        pC = [],
        xC = [],
        DC = [],
        qC = [],
        fC = [],
        HC = [],
        TC = [],
        MC = [],
        wC = [],
        XC = [],
        AC = [],
        SC = [],
        uC = [],
        nC = [],
        vC = [],
        lC = [],
        VC = [],
        GC = [],
        aC = [],
        FC = [],
        BC = [],
        bC = [],
        cC = [],
        KC = [],
        RC = [],
        LC = [],
        gC = [],
        UC = [],
        yC = [],
        WC = [],
        iC = [],
        rC = [],
        ZC = [],
        QC = [],
        JC = [],
        IC = [],
        YC = [],
        dC = [],
        eC = [],
        NC = [],
        mC = [],
        jC = [],
        st = [],
        Ct = [],
        tt = [],
        kt = [],
        ot = [],
        Et = [],
        Pt = [],
        Ot = [],
        zt = [],
        ht = [],
        pt = [],
        xt = [],
        Dt = [],
        qt = [];
      return ss = class extends oC {
        get isRefractionEnabled() {
          return (0, ls.d)(this, Cs, "f")
        }
        set isRefractionEnabled(ss) {
          (0, ls.e)(this, Cs, ss, "f")
        }
        get isTranslucencyEnabled() {
          return (0, ls.d)(this, ts, "f")
        }
        set isTranslucencyEnabled(ss) {
          (0, ls.e)(this, ts, ss, "f")
        }
        get isDispersionEnabled() {
          return (0, ls.d)(this, ks, "f")
        }
        set isDispersionEnabled(ss) {
          (0, ls.e)(this, ks, ss, "f")
        }
        get isScatteringEnabled() {
          return (0, ls.d)(this, os, "f")
        }
        set isScatteringEnabled(ss) {
          (0, ls.e)(this, os, ss, "f")
        }
        get scatteringDiffusionProfile() {
          return this._scene.subSurfaceConfiguration ? this._scene.subSurfaceConfiguration.ssDiffusionProfileColors[this._scatteringDiffusionProfileIndex] : null
        }
        set scatteringDiffusionProfile(ss) {
          this._scene.enableSubSurfaceForPrePass() && ss && (this._scatteringDiffusionProfileIndex = this._scene.subSurfaceConfiguration.addDiffusionProfile(ss))
        }
        get useAlbedoToTintRefraction() {
          return (0, ls.d)(this, Es, "f")
        }
        set useAlbedoToTintRefraction(ss) {
          (0, ls.e)(this, Es, ss, "f")
        }
        get useAlbedoToTintTranslucency() {
          return (0, ls.d)(this, Ps, "f")
        }
        set useAlbedoToTintTranslucency(ss) {
          (0, ls.e)(this, Ps, ss, "f")
        }
        get thicknessTexture() {
          return (0, ls.d)(this, Os, "f")
        }
        set thicknessTexture(ss) {
          (0, ls.e)(this, Os, ss, "f")
        }
        get refractionTexture() {
          return (0, ls.d)(this, zs, "f")
        }
        set refractionTexture(ss) {
          (0, ls.e)(this, zs, ss, "f")
        }
        get indexOfRefraction() {
          return (0, ls.d)(this, hs, "f")
        }
        set indexOfRefraction(ss) {
          (0, ls.e)(this, hs, ss, "f")
        }
        get volumeIndexOfRefraction() {
          return this._volumeIndexOfRefraction >= 1 ? this._volumeIndexOfRefraction : this._indexOfRefraction
        }
        set volumeIndexOfRefraction(ss) {
          const Cs = ss >= 1 ? ss : -1;
          this._volumeIndexOfRefraction !== Cs && (this._volumeIndexOfRefraction = Cs, this._markAllSubMeshesAsTexturesDirty())
        }
        get invertRefractionY() {
          return (0, ls.d)(this, ps, "f")
        }
        set invertRefractionY(ss) {
          (0, ls.e)(this, ps, ss, "f")
        }
        get linkRefractionWithTransparency() {
          return (0, ls.d)(this, xs, "f")
        }
        set linkRefractionWithTransparency(ss) {
          (0, ls.e)(this, xs, ss, "f")
        }
        get useMaskFromThicknessTexture() {
          return (0, ls.d)(this, Ds, "f")
        }
        set useMaskFromThicknessTexture(ss) {
          (0, ls.e)(this, Ds, ss, "f")
        }
        get refractionIntensityTexture() {
          return (0, ls.d)(this, qs, "f")
        }
        set refractionIntensityTexture(ss) {
          (0, ls.e)(this, qs, ss, "f")
        }
        get translucencyIntensityTexture() {
          return (0, ls.d)(this, fs, "f")
        }
        set translucencyIntensityTexture(ss) {
          (0, ls.e)(this, fs, ss, "f")
        }
        get translucencyColorTexture() {
          return (0, ls.d)(this, Hs, "f")
        }
        set translucencyColorTexture(ss) {
          (0, ls.e)(this, Hs, ss, "f")
        }
        get useGltfStyleTextures() {
          return (0, ls.d)(this, Ts, "f")
        }
        set useGltfStyleTextures(ss) {
          (0, ls.e)(this, Ts, ss, "f")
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
        constructor(Ms) {
          let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(Ms, "PBRSubSurface", 130, new hC, ws), this._isRefractionEnabled = !1, Cs.set(this, (0, ls.k)(this, EC, !1)), this._isTranslucencyEnabled = ((0, ls.k)(this, PC), !1), ts.set(this, (0, ls.k)(this, OC, !1)), this._isDispersionEnabled = ((0, ls.k)(this, zC), !1), ks.set(this, (0, ls.k)(this, pC, !1)), this._isScatteringEnabled = ((0, ls.k)(this, xC), !1), os.set(this, (0, ls.k)(this, DC, !1)), this._scatteringDiffusionProfileIndex = ((0, ls.k)(this, qC), (0, ls.k)(this, fC, 0)), this.refractionIntensity = ((0, ls.k)(this, HC), (0, ls.k)(this, TC, 1)), this.translucencyIntensity = ((0, ls.k)(this, MC), (0, ls.k)(this, wC, 1)), this._useAlbedoToTintRefraction = ((0, ls.k)(this, XC), !1), Es.set(this, (0, ls.k)(this, AC, !1)), this._useAlbedoToTintTranslucency = ((0, ls.k)(this, SC), !1), Ps.set(this, (0, ls.k)(this, uC, !1)), this._thicknessTexture = ((0, ls.k)(this, nC), null), Os.set(this, (0, ls.k)(this, vC, null)), this._refractionTexture = ((0, ls.k)(this, lC), null), zs.set(this, (0, ls.k)(this, VC, null)), this._indexOfRefraction = ((0, ls.k)(this, GC), 1.5), hs.set(this, (0, ls.k)(this, aC, 1.5)), this._volumeIndexOfRefraction = ((0, ls.k)(this, FC), (0, ls.k)(this, BC, -1)), this._invertRefractionY = ((0, ls.k)(this, bC), !1), ps.set(this, (0, ls.k)(this, cC, !1)), this._linkRefractionWithTransparency = ((0, ls.k)(this, KC), !1), xs.set(this, (0, ls.k)(this, RC, !1)), this.minimumThickness = ((0, ls.k)(this, LC), (0, ls.k)(this, gC, 0)), this.maximumThickness = ((0, ls.k)(this, UC), (0, ls.k)(this, yC, 1)), this.useThicknessAsDepth = ((0, ls.k)(this, WC), (0, ls.k)(this, iC, !1)), this.tintColor = ((0, ls.k)(this, rC), (0, ls.k)(this, ZC, Is.c.White())), this.tintColorAtDistance = ((0, ls.k)(this, QC), (0, ls.k)(this, JC, 1)), this.dispersion = ((0, ls.k)(this, IC), (0, ls.k)(this, YC, 0)), this.diffusionDistance = ((0, ls.k)(this, dC), (0, ls.k)(this, eC, Is.c.White())), this._useMaskFromThicknessTexture = ((0, ls.k)(this, NC), !1), Ds.set(this, (0, ls.k)(this, mC, !1)), this._refractionIntensityTexture = ((0, ls.k)(this, jC), null), qs.set(this, (0, ls.k)(this, st, null)), this._translucencyIntensityTexture = ((0, ls.k)(this, Ct), null), fs.set(this, (0, ls.k)(this, tt, null)), this.translucencyColor = ((0, ls.k)(this, kt), (0, ls.k)(this, ot, null)), this._translucencyColorTexture = ((0, ls.k)(this, Et), null), Hs.set(this, (0, ls.k)(this, Pt, null)), this._useGltfStyleTextures = ((0, ls.k)(this, Ot), !0), Ts.set(this, (0, ls.k)(this, zt, !0)), this.applyAlbedoAfterSubSurface = ((0, ls.k)(this, ht), (0, ls.k)(this, pt, ss.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE)), this.legacyTranslucency = ((0, ls.k)(this, xt), (0, ls.k)(this, Dt, ss.DEFAULT_LEGACY_TRANSLUCENCY)), this._scene = (0, ls.k)(this, qt), this._scene = Ms.JY(), this.registerForExtraEvents = !0, this._internalMarkAllSubMeshesAsTexturesDirty = Ms._dirtyCallbacks[1], this._internalMarkScenePrePassDirty = Ms._dirtyCallbacks[32]
        }
        isReadyForSubMesh(ss, Cs) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return !0;
          if (ss._areTexturesDirty && Cs.texturesEnabled) {
            if (this._thicknessTexture && Ns.e.ThicknessTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1;
            if (this._refractionIntensityTexture && Ns.e.RefractionIntensityTextureEnabled && !this._refractionIntensityTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyColorTexture && Ns.e.TranslucencyColorTextureEnabled && !this._translucencyColorTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyIntensityTexture && Ns.e.TranslucencyIntensityTextureEnabled && !this._translucencyIntensityTexture.isReadyOrNotBlocking()) return !1;
            const ss = this._getRefractionTexture(Cs);
            if (ss && Ns.e.RefractionTextureEnabled && !ss.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(ss, Cs) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return ss.SUBSURFACE = !1, ss.SS_DISPERSION = !1, ss.SS_TRANSLUCENCY = !1, ss.SS_SCATTERING = !1, ss.SS_REFRACTION = !1, ss.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, ss.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, ss.SS_THICKNESSANDMASK_TEXTURE = !1, ss.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, ss.SS_HAS_THICKNESS = !1, ss.SS_REFRACTIONINTENSITY_TEXTURE = !1, ss.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, ss.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, ss.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, ss.SS_REFRACTIONMAP_3D = !1, ss.SS_REFRACTIONMAP_OPPOSITEZ = !1, ss.SS_LODINREFRACTIONALPHA = !1, ss.SS_GAMMAREFRACTION = !1, ss.SS_RGBDREFRACTION = !1, ss.SS_LINEARSPECULARREFRACTION = !1, ss.SS_LINKREFRACTIONTOTRANSPARENCY = !1, ss.SS_ALBEDOFORREFRACTIONTINT = !1, ss.SS_ALBEDOFORTRANSLUCENCYTINT = !1, ss.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, ss.SS_USE_THICKNESS_AS_DEPTH = !1, ss.SS_USE_GLTF_TEXTURES = !1, ss.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, ss.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, ss.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, void(ss.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1);
          if (ss._areTexturesDirty) {
            if (ss.SUBSURFACE = !0, ss.SS_DISPERSION = this._isDispersionEnabled, ss.SS_TRANSLUCENCY = this._isTranslucencyEnabled, ss.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, ss.SS_TRANSLUCENCY_LEGACY = this.legacyTranslucency, ss.SS_SCATTERING = this._isScatteringEnabled, ss.SS_THICKNESSANDMASK_TEXTURE = !1, ss.SS_REFRACTIONINTENSITY_TEXTURE = !1, ss.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, ss.SS_HAS_THICKNESS = !1, ss.SS_USE_GLTF_TEXTURES = !1, ss.SS_REFRACTION = !1, ss.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, ss.SS_REFRACTIONMAP_3D = !1, ss.SS_GAMMAREFRACTION = !1, ss.SS_RGBDREFRACTION = !1, ss.SS_LINEARSPECULARREFRACTION = !1, ss.SS_REFRACTIONMAP_OPPOSITEZ = !1, ss.SS_LODINREFRACTIONALPHA = !1, ss.SS_LINKREFRACTIONTOTRANSPARENCY = !1, ss.SS_ALBEDOFORREFRACTIONTINT = !1, ss.SS_ALBEDOFORTRANSLUCENCYTINT = !1, ss.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, ss.SS_USE_THICKNESS_AS_DEPTH = !1, ss.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, ss.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = this.applyAlbedoAfterSubSurface, ss._areTexturesDirty && Cs.texturesEnabled && (this._thicknessTexture && Ns.e.ThicknessTextureEnabled && (0, sC.T)(this._thicknessTexture, ss, "SS_THICKNESSANDMASK_TEXTURE"), this._refractionIntensityTexture && Ns.e.RefractionIntensityTextureEnabled && (0, sC.T)(this._refractionIntensityTexture, ss, "SS_REFRACTIONINTENSITY_TEXTURE"), this._translucencyIntensityTexture && Ns.e.TranslucencyIntensityTextureEnabled && (0, sC.T)(this._translucencyIntensityTexture, ss, "SS_TRANSLUCENCYINTENSITY_TEXTURE"), this._translucencyColorTexture && Ns.e.TranslucencyColorTextureEnabled && ((0, sC.T)(this._translucencyColorTexture, ss, "SS_TRANSLUCENCYCOLOR_TEXTURE"), ss.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = this._translucencyColorTexture.gammaSpace)), ss.SS_HAS_THICKNESS = this.maximumThickness - this.minimumThickness !== 0, ss.SS_USE_GLTF_TEXTURES = this._useGltfStyleTextures, ss.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._refractionIntensityTexture, ss.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._translucencyIntensityTexture, this._isRefractionEnabled && Cs.texturesEnabled) {
              const ts = this._getRefractionTexture(Cs);
              ts && Ns.e.RefractionTextureEnabled && (ss.SS_REFRACTION = !0, ss.SS_REFRACTIONMAP_3D = ts.isCube, ss.SS_GAMMAREFRACTION = ts.gammaSpace, ss.SS_RGBDREFRACTION = ts.isRGBD, ss.SS_LINEARSPECULARREFRACTION = ts.linearSpecularLOD, ss.SS_REFRACTIONMAP_OPPOSITEZ = this._scene.useRightHandedSystem && ts.isCube ? !ts.invertZ : ts.invertZ, ss.SS_LODINREFRACTIONALPHA = ts.lodLevelInAlpha, ss.SS_LINKREFRACTIONTOTRANSPARENCY = this._linkRefractionWithTransparency, ss.SS_ALBEDOFORREFRACTIONTINT = this._useAlbedoToTintRefraction, ss.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = ts.isCube && ts.boundingBoxSize, ss.SS_USE_THICKNESS_AS_DEPTH = this.useThicknessAsDepth)
            }
            this._isTranslucencyEnabled && (ss.SS_ALBEDOFORTRANSLUCENCYTINT = this._useAlbedoToTintTranslucency)
          }
        }
        hardBindForSubMesh(ss, Cs, ts, ks) {
          if (this._isRefractionEnabled || this._isTranslucencyEnabled || this._isScatteringEnabled)
            if (0 === this.maximumThickness && 0 === this.minimumThickness) ss.updateFloat2("vThicknessParam", 0, 0);
            else {
              ks.getRenderingMesh().getWorldMatrix().decompose(Us.j.pH[0]);
              const Cs = Math.max(Math.abs(Us.j.pH[0].x), Math.abs(Us.j.pH[0].y), Math.abs(Us.j.pH[0].z));
              ss.updateFloat2("vThicknessParam", this.minimumThickness * Cs, (this.maximumThickness - this.minimumThickness) * Cs)
            }
        }
        bindForSubMesh(ss, Cs, ts, ks) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return;
          const os = ks.materialDefines,
            Es = this._material.isFrozen,
            Ps = this._material.realTimeFiltering,
            Os = os.LODBASEDMICROSFURACE,
            zs = this._getRefractionTexture(Cs);
          if (!ss.useUbo || !Es || !ss.isSync) {
            if (this._thicknessTexture && Ns.e.ThicknessTextureEnabled && (ss.updateFloat2("vThicknessInfos", this._thicknessTexture.coordinatesIndex, this._thicknessTexture.level), (0, sC.s)(this._thicknessTexture, ss, "thickness")), this._refractionIntensityTexture && Ns.e.RefractionIntensityTextureEnabled && os.SS_REFRACTIONINTENSITY_TEXTURE && (ss.updateFloat2("vRefractionIntensityInfos", this._refractionIntensityTexture.coordinatesIndex, this._refractionIntensityTexture.level), (0, sC.s)(this._refractionIntensityTexture, ss, "refractionIntensity")), this._translucencyColorTexture && Ns.e.TranslucencyColorTextureEnabled && os.SS_TRANSLUCENCYCOLOR_TEXTURE && (ss.updateFloat2("vTranslucencyColorInfos", this._translucencyColorTexture.coordinatesIndex, this._translucencyColorTexture.level), (0, sC.s)(this._translucencyColorTexture, ss, "translucencyColor")), this._translucencyIntensityTexture && Ns.e.TranslucencyIntensityTextureEnabled && os.SS_TRANSLUCENCYINTENSITY_TEXTURE && (ss.updateFloat2("vTranslucencyIntensityInfos", this._translucencyIntensityTexture.coordinatesIndex, this._translucencyIntensityTexture.level), (0, sC.s)(this._translucencyIntensityTexture, ss, "translucencyIntensity")), zs && Ns.e.RefractionTextureEnabled) {
              ss.Hks("refractionMatrix", zs.getRefractionTextureMatrix());
              let Cs = 1;
              zs.isCube || zs.depth && (Cs = zs.depth);
              const ts = zs.getSize().width,
                ks = this.volumeIndexOfRefraction;
              if (ss.updateFloat4("vRefractionInfos", zs.level, 1 / ks, Cs, this._invertRefractionY ? -1 : 1), ss.updateFloat4("vRefractionMicrosurfaceInfos", ts, zs.lodGenerationScale, zs.lodGenerationOffset, 1 / this.indexOfRefraction), Ps && ss.updateFloat2("vRefractionFilteringInfo", ts, Math.log2(ts)), zs.boundingBoxSize) {
                const Cs = zs;
                ss.updateVector3("vRefractionPosition", Cs.boundingBoxPosition), ss.updateVector3("vRefractionSize", Cs.boundingBoxSize)
              }
            }
            this._isScatteringEnabled && ss.updateFloat("scatteringDiffusionProfile", this._scatteringDiffusionProfileIndex), ss.updateColor3("vDiffusionDistance", this.diffusionDistance), ss.updateFloat4("vTintColor", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintColorAtDistance)), ss.updateColor4("vTranslucencyColor", this.translucencyColor ?? this.tintColor, 0), ss.updateFloat3("vSubSurfaceIntensity", this.refractionIntensity, this.translucencyIntensity, 0), ss.updateFloat("dispersion", this.dispersion)
          }
          Cs.texturesEnabled && (this._thicknessTexture && Ns.e.ThicknessTextureEnabled && ss.setTexture("thicknessSampler", this._thicknessTexture), this._refractionIntensityTexture && Ns.e.RefractionIntensityTextureEnabled && os.SS_REFRACTIONINTENSITY_TEXTURE && ss.setTexture("refractionIntensitySampler", this._refractionIntensityTexture), this._translucencyIntensityTexture && Ns.e.TranslucencyIntensityTextureEnabled && os.SS_TRANSLUCENCYINTENSITY_TEXTURE && ss.setTexture("translucencyIntensitySampler", this._translucencyIntensityTexture), this._translucencyColorTexture && Ns.e.TranslucencyColorTextureEnabled && os.SS_TRANSLUCENCYCOLOR_TEXTURE && ss.setTexture("translucencyColorSampler", this._translucencyColorTexture), zs && Ns.e.RefractionTextureEnabled && (Os ? ss.setTexture("refractionSampler", zs) : (ss.setTexture("refractionSampler", zs._lodTextureMid || zs), ss.setTexture("refractionSamplerLow", zs._lodTextureLow || zs), ss.setTexture("refractionSamplerHigh", zs._lodTextureHigh || zs))))
        }
        _getRefractionTexture(ss) {
          return this._refractionTexture ? this._refractionTexture : this._isRefractionEnabled ? ss.environmentTexture : null
        }
        get disableAlphaBlending() {
          return this._isRefractionEnabled && this._linkRefractionWithTransparency
        }
        fillRenderTargetTextures(ss) {
          Ns.e.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && ss.push(this._refractionTexture)
        }
        hasTexture(ss) {
          return this._thicknessTexture === ss || (this._refractionTexture === ss || (this._refractionIntensityTexture === ss || (this._translucencyIntensityTexture === ss || this._translucencyColorTexture === ss)))
        }
        hasRenderTargetTextures() {
          return !!(Ns.e.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget)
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
        addFallbacks(ss, Cs, ts) {
          return ss.SS_SCATTERING && Cs.addFallback(ts++, "SS_SCATTERING"), ss.SS_TRANSLUCENCY && Cs.addFallback(ts++, "SS_TRANSLUCENCY"), ts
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
      }, Cs = new WeakMap, ts = new WeakMap, ks = new WeakMap, os = new WeakMap, Es = new WeakMap, Ps = new WeakMap, Os = new WeakMap, zs = new WeakMap, hs = new WeakMap, ps = new WeakMap, xs = new WeakMap, Ds = new WeakMap, qs = new WeakMap, fs = new WeakMap, Hs = new WeakMap, Ts = new WeakMap, (() => {
        const Cs = "function" === typeof Symbol && Symbol.metadata ? Object.create(oC[Symbol.metadata] ?? null) : void 0;
        Ms = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], ws = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Xs = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], As = [(0, Vs.C)(), (0, Vs.c)("_markScenePrePassDirty")], Ss = [(0, Vs.C)()], us = [(0, Vs.C)()], ns = [(0, Vs.C)()], vs = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Gs = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], as = [(0, Vs.t)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Fs = [(0, Vs.t)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Bs = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], bs = [(0, Vs.C)()], cs = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Ks = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Rs = [(0, Vs.C)()], Ls = [(0, Vs.C)()], gs = [(0, Vs.C)()], ys = [(0, Vs.f)()], Ws = [(0, Vs.C)()], rs = [(0, Vs.C)()], Zs = [(0, Vs.f)()], Qs = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Ys = [(0, Vs.t)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], ds = [(0, Vs.t)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], es = [(0, Vs.f)()], ms = [(0, Vs.t)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], CC = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], tC = [(0, Vs.C)()], kC = [(0, Vs.C)()], (0, ls.h)(ss, null, Ms, {
          kind: "accessor",
          name: "isRefractionEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isRefractionEnabled" in ss,
            get: ss => ss.isRefractionEnabled,
            set: (ss, Cs) => {
              ss.isRefractionEnabled = Cs
            }
          },
          metadata: Cs
        }, EC, PC), (0, ls.h)(ss, null, ws, {
          kind: "accessor",
          name: "isTranslucencyEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isTranslucencyEnabled" in ss,
            get: ss => ss.isTranslucencyEnabled,
            set: (ss, Cs) => {
              ss.isTranslucencyEnabled = Cs
            }
          },
          metadata: Cs
        }, OC, zC), (0, ls.h)(ss, null, Xs, {
          kind: "accessor",
          name: "isDispersionEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isDispersionEnabled" in ss,
            get: ss => ss.isDispersionEnabled,
            set: (ss, Cs) => {
              ss.isDispersionEnabled = Cs
            }
          },
          metadata: Cs
        }, pC, xC), (0, ls.h)(ss, null, As, {
          kind: "accessor",
          name: "isScatteringEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isScatteringEnabled" in ss,
            get: ss => ss.isScatteringEnabled,
            set: (ss, Cs) => {
              ss.isScatteringEnabled = Cs
            }
          },
          metadata: Cs
        }, DC, qC), (0, ls.h)(ss, null, vs, {
          kind: "accessor",
          name: "useAlbedoToTintRefraction",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAlbedoToTintRefraction" in ss,
            get: ss => ss.useAlbedoToTintRefraction,
            set: (ss, Cs) => {
              ss.useAlbedoToTintRefraction = Cs
            }
          },
          metadata: Cs
        }, AC, SC), (0, ls.h)(ss, null, Gs, {
          kind: "accessor",
          name: "useAlbedoToTintTranslucency",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAlbedoToTintTranslucency" in ss,
            get: ss => ss.useAlbedoToTintTranslucency,
            set: (ss, Cs) => {
              ss.useAlbedoToTintTranslucency = Cs
            }
          },
          metadata: Cs
        }, uC, nC), (0, ls.h)(ss, null, as, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "thicknessTexture" in ss,
            get: ss => ss.thicknessTexture,
            set: (ss, Cs) => {
              ss.thicknessTexture = Cs
            }
          },
          metadata: Cs
        }, vC, lC), (0, ls.h)(ss, null, Fs, {
          kind: "accessor",
          name: "refractionTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "refractionTexture" in ss,
            get: ss => ss.refractionTexture,
            set: (ss, Cs) => {
              ss.refractionTexture = Cs
            }
          },
          metadata: Cs
        }, VC, GC), (0, ls.h)(ss, null, Bs, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: ss => "indexOfRefraction" in ss,
            get: ss => ss.indexOfRefraction,
            set: (ss, Cs) => {
              ss.indexOfRefraction = Cs
            }
          },
          metadata: Cs
        }, aC, FC), (0, ls.h)(ss, null, cs, {
          kind: "accessor",
          name: "invertRefractionY",
          static: !1,
          private: !1,
          access: {
            has: ss => "invertRefractionY" in ss,
            get: ss => ss.invertRefractionY,
            set: (ss, Cs) => {
              ss.invertRefractionY = Cs
            }
          },
          metadata: Cs
        }, cC, KC), (0, ls.h)(ss, null, Ks, {
          kind: "accessor",
          name: "linkRefractionWithTransparency",
          static: !1,
          private: !1,
          access: {
            has: ss => "linkRefractionWithTransparency" in ss,
            get: ss => ss.linkRefractionWithTransparency,
            set: (ss, Cs) => {
              ss.linkRefractionWithTransparency = Cs
            }
          },
          metadata: Cs
        }, RC, LC), (0, ls.h)(ss, null, Qs, {
          kind: "accessor",
          name: "useMaskFromThicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "useMaskFromThicknessTexture" in ss,
            get: ss => ss.useMaskFromThicknessTexture,
            set: (ss, Cs) => {
              ss.useMaskFromThicknessTexture = Cs
            }
          },
          metadata: Cs
        }, mC, jC), (0, ls.h)(ss, null, Ys, {
          kind: "accessor",
          name: "refractionIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "refractionIntensityTexture" in ss,
            get: ss => ss.refractionIntensityTexture,
            set: (ss, Cs) => {
              ss.refractionIntensityTexture = Cs
            }
          },
          metadata: Cs
        }, st, Ct), (0, ls.h)(ss, null, ds, {
          kind: "accessor",
          name: "translucencyIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "translucencyIntensityTexture" in ss,
            get: ss => ss.translucencyIntensityTexture,
            set: (ss, Cs) => {
              ss.translucencyIntensityTexture = Cs
            }
          },
          metadata: Cs
        }, tt, kt), (0, ls.h)(ss, null, ms, {
          kind: "accessor",
          name: "translucencyColorTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "translucencyColorTexture" in ss,
            get: ss => ss.translucencyColorTexture,
            set: (ss, Cs) => {
              ss.translucencyColorTexture = Cs
            }
          },
          metadata: Cs
        }, Pt, Ot), (0, ls.h)(ss, null, CC, {
          kind: "accessor",
          name: "useGltfStyleTextures",
          static: !1,
          private: !1,
          access: {
            has: ss => "useGltfStyleTextures" in ss,
            get: ss => ss.useGltfStyleTextures,
            set: (ss, Cs) => {
              ss.useGltfStyleTextures = Cs
            }
          },
          metadata: Cs
        }, zt, ht), (0, ls.h)(null, null, Ss, {
          kind: "field",
          name: "_scatteringDiffusionProfileIndex",
          static: !1,
          private: !1,
          access: {
            has: ss => "_scatteringDiffusionProfileIndex" in ss,
            get: ss => ss._scatteringDiffusionProfileIndex,
            set: (ss, Cs) => {
              ss._scatteringDiffusionProfileIndex = Cs
            }
          },
          metadata: Cs
        }, fC, HC), (0, ls.h)(null, null, us, {
          kind: "field",
          name: "refractionIntensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "refractionIntensity" in ss,
            get: ss => ss.refractionIntensity,
            set: (ss, Cs) => {
              ss.refractionIntensity = Cs
            }
          },
          metadata: Cs
        }, TC, MC), (0, ls.h)(null, null, ns, {
          kind: "field",
          name: "translucencyIntensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "translucencyIntensity" in ss,
            get: ss => ss.translucencyIntensity,
            set: (ss, Cs) => {
              ss.translucencyIntensity = Cs
            }
          },
          metadata: Cs
        }, wC, XC), (0, ls.h)(null, null, bs, {
          kind: "field",
          name: "_volumeIndexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: ss => "_volumeIndexOfRefraction" in ss,
            get: ss => ss._volumeIndexOfRefraction,
            set: (ss, Cs) => {
              ss._volumeIndexOfRefraction = Cs
            }
          },
          metadata: Cs
        }, BC, bC), (0, ls.h)(null, null, Rs, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: ss => "minimumThickness" in ss,
            get: ss => ss.minimumThickness,
            set: (ss, Cs) => {
              ss.minimumThickness = Cs
            }
          },
          metadata: Cs
        }, gC, UC), (0, ls.h)(null, null, Ls, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: ss => "maximumThickness" in ss,
            get: ss => ss.maximumThickness,
            set: (ss, Cs) => {
              ss.maximumThickness = Cs
            }
          },
          metadata: Cs
        }, yC, WC), (0, ls.h)(null, null, gs, {
          kind: "field",
          name: "useThicknessAsDepth",
          static: !1,
          private: !1,
          access: {
            has: ss => "useThicknessAsDepth" in ss,
            get: ss => ss.useThicknessAsDepth,
            set: (ss, Cs) => {
              ss.useThicknessAsDepth = Cs
            }
          },
          metadata: Cs
        }, iC, rC), (0, ls.h)(null, null, ys, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "tintColor" in ss,
            get: ss => ss.tintColor,
            set: (ss, Cs) => {
              ss.tintColor = Cs
            }
          },
          metadata: Cs
        }, ZC, QC), (0, ls.h)(null, null, Ws, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: ss => "tintColorAtDistance" in ss,
            get: ss => ss.tintColorAtDistance,
            set: (ss, Cs) => {
              ss.tintColorAtDistance = Cs
            }
          },
          metadata: Cs
        }, JC, IC), (0, ls.h)(null, null, rs, {
          kind: "field",
          name: "dispersion",
          static: !1,
          private: !1,
          access: {
            has: ss => "dispersion" in ss,
            get: ss => ss.dispersion,
            set: (ss, Cs) => {
              ss.dispersion = Cs
            }
          },
          metadata: Cs
        }, YC, dC), (0, ls.h)(null, null, Zs, {
          kind: "field",
          name: "diffusionDistance",
          static: !1,
          private: !1,
          access: {
            has: ss => "diffusionDistance" in ss,
            get: ss => ss.diffusionDistance,
            set: (ss, Cs) => {
              ss.diffusionDistance = Cs
            }
          },
          metadata: Cs
        }, eC, NC), (0, ls.h)(null, null, es, {
          kind: "field",
          name: "translucencyColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "translucencyColor" in ss,
            get: ss => ss.translucencyColor,
            set: (ss, Cs) => {
              ss.translucencyColor = Cs
            }
          },
          metadata: Cs
        }, ot, Et), (0, ls.h)(null, null, tC, {
          kind: "field",
          name: "applyAlbedoAfterSubSurface",
          static: !1,
          private: !1,
          access: {
            has: ss => "applyAlbedoAfterSubSurface" in ss,
            get: ss => ss.applyAlbedoAfterSubSurface,
            set: (ss, Cs) => {
              ss.applyAlbedoAfterSubSurface = Cs
            }
          },
          metadata: Cs
        }, pt, xt), (0, ls.h)(null, null, kC, {
          kind: "field",
          name: "legacyTranslucency",
          static: !1,
          private: !1,
          access: {
            has: ss => "legacyTranslucency" in ss,
            get: ss => ss.legacyTranslucency,
            set: (ss, Cs) => {
              ss.legacyTranslucency = Cs
            }
          },
          metadata: Cs
        }, Dt, qt), Cs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Cs
        })
      })(), ss.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE = !1, ss.DEFAULT_LEGACY_TRANSLUCENCY = !1, ss
    })();
    var xC = ts(43905),
      DC = ts(43883),
      qC = ts(43913),
      fC = ts(43921),
      HC = ts(43929),
      TC = ts(43934),
      MC = ts(43938),
      wC = ts(43940),
      XC = ts(43468);
    const AC = {
      effect: null,
      subMesh: null
    };
    class SC extends((0, MC.d)((0, TC.b)(Ws.e))) {}
    class uC extends((0, Ys.d)(SC)) {
      constructor(ss) {
        super(ss), this.PBR = !0, this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.ALBEDO = !1, this.GAMMAALBEDO = !1, this.ALBEDODIRECTUV = 0, this.VERTEXCOLOR = !1, this.BASE_WEIGHT = !1, this.BASE_WEIGHTDIRECTUV = 0, this.BASE_DIFFUSE_ROUGHNESS = !1, this.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.AMBIENTINGRAYSCALE = !1, this.OPACITY = !1, this.VERTEXALPHA = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHAFROMALBEDO = !1, this.ALPHATESTVALUE = "0.5", this.SPECULAROVERALPHA = !1, this.RADIANCEOVERALPHA = !1, this.ALPHAFRESNEL = !1, this.LINEARALPHAFRESNEL = !1, this.PREMULTIPLYALPHA = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.GAMMAEMISSIVE = !1, this.REFLECTIVITY = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.MICROSURFACEFROMREFLECTIVITYMAP = !1, this.MICROSURFACEAUTOMATIC = !1, this.LODBASEDMICROSFURACE = !1, this.MICROSURFACEMAP = !1, this.MICROSURFACEMAPDIRECTUV = 0, this.METALLICWORKFLOW = !1, this.ROUGHNESSSTOREINMETALMAPALPHA = !1, this.ROUGHNESSSTOREINMETALMAPGREEN = !1, this.METALLNESSSTOREINMETALMAPBLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.METALLIC_REFLECTANCE = !1, this.METALLIC_REFLECTANCE_GAMMA = !1, this.METALLIC_REFLECTANCEDIRECTUV = 0, this.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = !1, this.REFLECTANCE = !1, this.REFLECTANCE_GAMMA = !1, this.REFLECTANCEDIRECTUV = 0, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.NORMAL = !1, this.TANGENT = !1, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.USELIGHTMAPASSHADOWMAP = !1, this.GAMMALIGHTMAP = !1, this.RGBDLIGHTMAP = !1, this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1, this.LINEARSPECULARREFLECTION = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.PBR = !0, this.NORMALXYSCALE = !0
      }
    }
    class nC extends((0, wC.c)(es.b)) {}
    let vC = (() => {
      var ss, Cs;
      let ks, os = nC,
        Ps = [],
        Os = [];
      return ss = class extends os {
        get realTimeFiltering() {
          return this._realTimeFiltering
        }
        set realTimeFiltering(ss) {
          this._realTimeFiltering = ss, this.FEs(1)
        }
        get realTimeFilteringQuality() {
          return this._realTimeFilteringQuality
        }
        set realTimeFilteringQuality(ss) {
          this._realTimeFilteringQuality = ss, this.FEs(1)
        }
        get canRenderToMRT() {
          return !0
        }
        get debugMode() {
          return (0, ls.d)(this, Cs, "f")
        }
        set debugMode(ss) {
          (0, ls.e)(this, Cs, ss, "f")
        }
        constructor(ts, ks) {
          super(ts, ks, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || ss.ForceGLSL), this._directIntensity = 1, this._emissiveIntensity = 1, this._environmentIntensity = 1, this._specularIntensity = 1, this._lightingInfos = new Us.u(this._directIntensity, this._emissiveIntensity, this._environmentIntensity, this._specularIntensity), this._disableBumpMap = !1, this._albedoTexture = null, this._baseWeightTexture = null, this._baseDiffuseRoughnessTexture = null, this._ambientTexture = null, this._ambientTextureStrength = 1, this._ambientTextureImpactOnAnalyticalLights = ss.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, this._opacityTexture = null, this._reflectionTexture = null, this._emissiveTexture = null, this._reflectivityTexture = null, this._metallicTexture = null, this._metallic = null, this._roughness = null, this._metallicF0Factor = 1, this._metallicReflectanceColor = Is.c.White(), this._useOnlyMetallicFromMetallicReflectanceTexture = !1, this._metallicReflectanceTexture = null, this._reflectanceTexture = null, this._microSurfaceTexture = null, this._bumpTexture = null, this._lightmapTexture = null, this._ambientColor = new Is.c(0, 0, 0), this._albedoColor = new Is.c(1, 1, 1), this._baseWeight = 1, this._baseDiffuseRoughness = null, this._reflectivityColor = new Is.c(1, 1, 1), this._reflectionColor = new Is.c(1, 1, 1), this._emissiveColor = new Is.c(0, 0, 0), this._microSurface = .9, this._useLightmapAsShadowmap = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromAlbedoTexture = !1, this._useSpecularOverAlpha = !0, this._useMicroSurfaceFromReflectivityMapAlpha = !1, this._useRoughnessFromMetallicTextureAlpha = !0, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallnessFromMetallicTextureBlue = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useAmbientInGrayScale = !1, this._useAutoMicroSurfaceFromReflectivityMap = !1, this._lightFalloff = ss.LIGHTFALLOFF_PHYSICAL, this._useRadianceOverAlpha = !0, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new as.d(16), this._globalAmbientColor = new Is.c(0, 0, 0), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, Cs.set(this, (0, ls.k)(this, Ps, 0)), this.debugLimit = ((0, ls.k)(this, Os), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this.brdf = new Zs(this), this.clearCoat = new tC(this), this.iridescence = new oC(this), this.anisotropy = new PC(this), this.sheen = new zC(this), this.subSurface = new pC(this), this.detailMap = new xC.b(this), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), Ns.e.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = Ks(this.JY()), this.prePassConfiguration = new Qs.b
        }
        get hasRenderTargetTextures() {
          return !!(Ns.e.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures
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
        isReadyForSubMesh(ss, Cs, ts) {
          this._uniformBufferLayoutBuilt || this.buildUniformLayout();
          const ks = Cs._drawWrapper;
          if (ks.effect && this.isFrozen && ks._wasPreviouslyReady && ks._wasPreviouslyUsingInstances === ts) return !0;
          Cs.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), Cs.materialDefines = new uC(this._eventInfo.defineNames));
          const os = Cs.materialDefines;
          if (this._isReadyForSubMesh(Cs)) return !0;
          const Es = this.JY(),
            Ps = Es.zH();
          if (os._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, Es.texturesEnabled)) {
            if (this._albedoTexture && Ns.e.DiffuseTextureEnabled && !this._albedoTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseWeightTexture && Ns.e.BaseWeightTextureEnabled && !this._baseWeightTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseDiffuseRoughnessTexture && Ns.e.BaseDiffuseRoughnessTextureEnabled && !this._baseDiffuseRoughnessTexture.isReadyOrNotBlocking()) return !1;
            if (this._ambientTexture && Ns.e.AmbientTextureEnabled && !this._ambientTexture.isReadyOrNotBlocking()) return !1;
            if (this._opacityTexture && Ns.e.OpacityTextureEnabled && !this._opacityTexture.isReadyOrNotBlocking()) return !1;
            const ss = this._getReflectionTexture();
            if (ss && Ns.e.ReflectionTextureEnabled) {
              if (!ss.isReadyOrNotBlocking()) return !1;
              if (ss.irradianceTexture) {
                if (!ss.irradianceTexture.isReadyOrNotBlocking()) return !1
              } else if (!ss.sphericalPolynomial && ss.getInternalTexture()?._sphericalPolynomialPromise) return !1
            }
            if (this._lightmapTexture && Ns.e.LightmapTextureEnabled && !this._lightmapTexture.isReadyOrNotBlocking()) return !1;
            if (this._emissiveTexture && Ns.e.EmissiveTextureEnabled && !this._emissiveTexture.isReadyOrNotBlocking()) return !1;
            if (Ns.e.SpecularTextureEnabled) {
              if (this._metallicTexture) {
                if (!this._metallicTexture.isReadyOrNotBlocking()) return !1
              } else if (this._reflectivityTexture && !this._reflectivityTexture.isReadyOrNotBlocking()) return !1;
              if (this._metallicReflectanceTexture && !this._metallicReflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._reflectanceTexture && !this._reflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._microSurfaceTexture && !this._microSurfaceTexture.isReadyOrNotBlocking()) return !1
            }
            if (Ps.getCaps().standardDerivatives && this._bumpTexture && Ns.e.BumpTextureEnabled && !this._disableBumpMap && !this._bumpTexture.isReady()) return !1;
            if (this._environmentBRDFTexture && Ns.e.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1
          }
          if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = os, this._eventInfo.subMesh = Cs, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
          if (os._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
          if (os.AREALIGHTUSED || os.CLUSTLIGHT_BATCH)
            for (let xs = 0; xs < ss.lightSources.length; xs++)
              if (!ss.lightSources[xs]._isReady()) return !1;
          if (Ps.getCaps().standardDerivatives || ss.isVerticesDataPresent(ys.m.NormalKind) || (ss.createNormals(!0), Gs.e.Warn("PBRMaterial: Normals have been created for the mesh: " + ss.name)), !(0, sC.c)(Es, ss, this._maxSimultaneousLights, this._disableLighting)) return !1;
          const Os = Cs.effect,
            zs = os._areLightsDisposed,
            hs = this._prepareEffect(ss, Cs.getRenderingMesh(), os, this.onCompiled, this.onError, ts, null);
          let ps = !1;
          if (hs)
            if (this._onEffectCreatedObservable && (AC.effect = hs, AC.subMesh = Cs, this._onEffectCreatedObservable.notifyObservers(AC)), this.allowShaderHotSwapping && Os && !hs.isReady()) {
              if (os.markAsUnprocessed(), ps = this.isFrozen, zs) return os._areLightsDisposed = !0, !1
            } else Es.resetCachedMaterial(), Cs.setEffect(hs, os, this._materialContext);
          return !(!Cs.effect || !Cs.effect.isReady()) && (os._renderId = Es.getRenderId(), ks._wasPreviouslyReady = !ps, ks._wasPreviouslyUsingInstances = !!ts, this._checkScenePerformancePriority(), !0)
        }
        isMetallicWorkflow() {
          return !(null == this._metallic && null == this._roughness && !this._metallicTexture)
        }
        _prepareEffect(Cs, ts, ks) {
          let os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            Ps = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            Os = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
          if (this._prepareDefines(Cs, ts, ks, Ps, Os), !ks.isDirty) return null;
          ks.markAsProcessed();
          const zs = this.JY().zH(),
            hs = new ms.b;
          let ps = 0;
          ks.USESPHERICALINVERTEX && hs.addFallback(ps++, "USESPHERICALINVERTEX"), ks.FOG && hs.addFallback(ps, "FOG"), ks.SPECULARAA && hs.addFallback(ps, "SPECULARAA"), ks.POINTSIZE && hs.addFallback(ps, "POINTSIZE"), ks.LOGARITHMICDEPTH && hs.addFallback(ps, "LOGARITHMICDEPTH"), ks.PARALLAX && hs.addFallback(ps, "PARALLAX"), ks.PARALLAX_RHS && hs.addFallback(ps, "PARALLAX_RHS"), ks.PARALLAXOCCLUSION && hs.addFallback(ps++, "PARALLAXOCCLUSION"), ks.ENVIRONMENTBRDF && hs.addFallback(ps++, "ENVIRONMENTBRDF"), ks.TANGENT && hs.addFallback(ps++, "TANGENT"), ks.BUMP && hs.addFallback(ps++, "BUMP"), ps = (0, sC.t)(ks, hs, this._maxSimultaneousLights, ps), ks.SPECULARTERM && hs.addFallback(ps++, "SPECULARTERM"), ks.USESPHERICALFROMREFLECTIONMAP && hs.addFallback(ps++, "USESPHERICALFROMREFLECTIONMAP"), ks.USEIRRADIANCEMAP && hs.addFallback(ps++, "USEIRRADIANCEMAP"), ks.LIGHTMAP && hs.addFallback(ps++, "LIGHTMAP"), ks.NORMAL && hs.addFallback(ps++, "NORMAL"), ks.AMBIENT && hs.addFallback(ps++, "AMBIENT"), ks.EMISSIVE && hs.addFallback(ps++, "EMISSIVE"), ks.VERTEXCOLOR && hs.addFallback(ps++, "VERTEXCOLOR"), ks.MORPHTARGETS && hs.addFallback(ps++, "MORPHTARGETS"), ks.MULTIVIEW && hs.addFallback(0, "MULTIVIEW");
          const xs = [ys.m.PositionKind];
          ks.NORMAL && xs.push(ys.m.NormalKind), ks.TANGENT && xs.push(ys.m.TangentKind);
          for (let ss = 1; ss <= 6; ++ss) ks["UV" + ss] && xs.push(`uv${1===ss?"":ss}`);
          ks.VERTEXCOLOR && xs.push(ys.m.ColorKind), (0, sC.z)(xs, Cs, ks, hs), (0, sC.B)(xs, ks), (0, sC.E)(xs, Cs, ks), (0, sC.v)(xs, Cs, ks);
          let Ds = "pbr";
          const qs = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vAlbedoColor", "baseWeight", "baseDiffuseRoughness", "vReflectivityColor", "vMetallicReflectanceFactors", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vAlbedoInfos", "vBaseWeightInfos", "vBaseDiffuseRoughnessInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vReflectivityInfos", "vMetallicReflectanceInfos", "vReflectanceInfos", "vMicroSurfaceSamplerInfos", "vBumpInfos", "vLightmapInfos", "mBones", "albedoMatrix", "baseWeightMatrix", "baseDiffuseRoughnessMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "reflectivityMatrix", "normalMatrix", "microSurfaceSamplerMatrix", "bumpMatrix", "lightmapMatrix", "metallicReflectanceMatrix", "reflectanceMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
            fs = ["albedoSampler", "baseWeightSampler", "baseDiffuseRoughnessSampler", "reflectivitySampler", "ambientSampler", "emissiveSampler", "bumpSampler", "lightmapSampler", "opacitySampler", "microSurfaceSampler", "environmentBrdfSampler", "boneSampler", "metallicReflectanceSampler", "reflectanceSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
          (0, sC.hb)(qs, fs, !0);
          const Hs = ["Material", "Scene", "Mesh"],
            Ts = {
              maxSimultaneousLights: this._maxSimultaneousLights,
              maxSimultaneousMorphTargets: ks.NUM_MORPH_INFLUENCERS
            };
          if (this._eventInfo.fallbacks = hs, this._eventInfo.fallbackRank = ps, this._eventInfo.defines = ks, this._eventInfo.uniforms = qs, this._eventInfo.attributes = xs, this._eventInfo.samplers = fs, this._eventInfo.uniformBuffersNames = Hs, this._eventInfo.customCode = void 0, this._eventInfo.mesh = Cs, this._eventInfo.indexParameters = Ts, this._callbackPluginEventGeneric(128, this._eventInfo), HC.e.AddUniformsAndSamplers(qs, fs), Qs.b.AddUniforms(qs), Qs.b.AddSamplers(fs), (0, DC.d)(qs), this._useVertexPulling) {
            const ss = ts?.geometry;
            ss && (this._vertexPullingMetadata = (0, qC.g)(ss), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ss, Cs) => {
              qs.push(`vp_${Cs}_info`)
            })))
          } else this._vertexPullingMetadata = null;
          ds.e && (ds.e.PrepareUniforms(qs, ks), ds.e.PrepareSamplers(fs, ks)), (0, sC.ib)({
            uniformsNames: qs,
            uniformBuffersNames: Hs,
            samplers: fs,
            defines: ks,
            maxSimultaneousLights: this._maxSimultaneousLights,
            shaderLanguage: this._shaderLanguage
          });
          const Ms = {};
          this.customShaderNameResolve && (Ds = this.customShaderNameResolve(Ds, qs, Hs, fs, ks, xs, Ms));
          const ws = ks.toString(),
            Xs = zs.createEffect(Ds, {
              attributes: xs,
              uniformsNames: qs,
              uniformBuffersNames: Hs,
              samplers: fs,
              defines: ws,
              fallbacks: hs,
              onCompiled: os,
              onError: Es,
              indexParameters: Ts,
              processFinalCode: Ms.processFinalCode,
              processCodeAfterIncludes: this._eventInfo.customCode,
              multiTarget: ks.PREPASS,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: ss._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, zs);
          return this._eventInfo.customCode = void 0, Xs
        }
        _prepareDefines(Cs, ts, ks) {
          let os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
          const Ps = ts.hasThinInstances,
            Os = this.JY(),
            zs = Os.zH();
          (0, sC.R)(Os, Cs, ks, !0, this._maxSimultaneousLights, this._disableLighting), ks._needNormals = !0, (0, sC._)(Os, ks);
          const hs = this.needAlphaBlendingForMesh(Cs) && this.JY().useOrderIndependentTransparency;
          if ((0, sC.cb)(Os, ks, this.canRenderToMRT && !hs), (0, sC.$)(Os, ks, hs), HC.e.PrepareDefines(zs.currentRenderPassId, Cs, ks), ks.METALLICWORKFLOW = this.isMetallicWorkflow(), ks._areTexturesDirty) {
            ks._needUVs = !1;
            for (let ss = 1; ss <= 6; ++ss) ks["MAINUV" + ss] = !1;
            if (Os.texturesEnabled) {
              ks.ALBEDODIRECTUV = 0, ks.BASE_WEIGHTDIRECTUV = 0, ks.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, ks.AMBIENTDIRECTUV = 0, ks.OPACITYDIRECTUV = 0, ks.EMISSIVEDIRECTUV = 0, ks.REFLECTIVITYDIRECTUV = 0, ks.MICROSURFACEMAPDIRECTUV = 0, ks.METALLIC_REFLECTANCEDIRECTUV = 0, ks.REFLECTANCEDIRECTUV = 0, ks.BUMPDIRECTUV = 0, ks.LIGHTMAPDIRECTUV = 0, zs.getCaps().textureLOD && (ks.LODBASEDMICROSFURACE = !0), this._albedoTexture && Ns.e.DiffuseTextureEnabled ? ((0, sC.T)(this._albedoTexture, ks, "ALBEDO"), ks.GAMMAALBEDO = this._albedoTexture.gammaSpace) : ks.ALBEDO = !1, this._baseWeightTexture && Ns.e.BaseWeightTextureEnabled ? (0, sC.T)(this._baseWeightTexture, ks, "BASE_WEIGHT") : ks.BASE_WEIGHT = !1, this._baseDiffuseRoughnessTexture && Ns.e.BaseDiffuseRoughnessTextureEnabled ? (0, sC.T)(this._baseDiffuseRoughnessTexture, ks, "BASE_DIFFUSE_ROUGHNESS") : ks.BASE_DIFFUSE_ROUGHNESS = !1, this._ambientTexture && Ns.e.AmbientTextureEnabled ? ((0, sC.T)(this._ambientTexture, ks, "AMBIENT"), ks.AMBIENTINGRAYSCALE = this._useAmbientInGrayScale) : ks.AMBIENT = !1, this._opacityTexture && Ns.e.OpacityTextureEnabled ? ((0, sC.T)(this._opacityTexture, ks, "OPACITY"), ks.OPACITYRGB = this._opacityTexture.getAlphaFromRGB) : ks.OPACITY = !1;
              const ss = this._getReflectionTexture(),
                Cs = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || zs.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
              (0, sC.O)(Os, ss, ks, this.realTimeFiltering, this.realTimeFilteringQuality, !Cs), this._lightmapTexture && Ns.e.LightmapTextureEnabled ? ((0, sC.T)(this._lightmapTexture, ks, "LIGHTMAP"), ks.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, ks.GAMMALIGHTMAP = this._lightmapTexture.gammaSpace, ks.RGBDLIGHTMAP = this._lightmapTexture.isRGBD) : ks.LIGHTMAP = !1, this._emissiveTexture && Ns.e.EmissiveTextureEnabled ? ((0, sC.T)(this._emissiveTexture, ks, "EMISSIVE"), ks.GAMMAEMISSIVE = this._emissiveTexture.gammaSpace) : ks.EMISSIVE = !1, Ns.e.SpecularTextureEnabled ? (this._metallicTexture ? ((0, sC.T)(this._metallicTexture, ks, "REFLECTIVITY"), ks.ROUGHNESSSTOREINMETALMAPALPHA = this._useRoughnessFromMetallicTextureAlpha, ks.ROUGHNESSSTOREINMETALMAPGREEN = !this._useRoughnessFromMetallicTextureAlpha && this._useRoughnessFromMetallicTextureGreen, ks.METALLNESSSTOREINMETALMAPBLUE = this._useMetallnessFromMetallicTextureBlue, ks.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed, ks.REFLECTIVITY_GAMMA = !1) : this._reflectivityTexture ? ((0, sC.T)(this._reflectivityTexture, ks, "REFLECTIVITY"), ks.MICROSURFACEFROMREFLECTIVITYMAP = this._useMicroSurfaceFromReflectivityMapAlpha, ks.MICROSURFACEAUTOMATIC = this._useAutoMicroSurfaceFromReflectivityMap, ks.REFLECTIVITY_GAMMA = this._reflectivityTexture.gammaSpace) : ks.REFLECTIVITY = !1, this._metallicReflectanceTexture || this._reflectanceTexture ? (ks.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = this._useOnlyMetallicFromMetallicReflectanceTexture, this._metallicReflectanceTexture ? ((0, sC.T)(this._metallicReflectanceTexture, ks, "METALLIC_REFLECTANCE"), ks.METALLIC_REFLECTANCE_GAMMA = this._metallicReflectanceTexture.gammaSpace) : ks.METALLIC_REFLECTANCE = !1, this._reflectanceTexture && (!this._metallicReflectanceTexture || this._metallicReflectanceTexture && this._useOnlyMetallicFromMetallicReflectanceTexture) ? ((0, sC.T)(this._reflectanceTexture, ks, "REFLECTANCE"), ks.REFLECTANCE_GAMMA = this._reflectanceTexture.gammaSpace) : ks.REFLECTANCE = !1) : (ks.METALLIC_REFLECTANCE = !1, ks.REFLECTANCE = !1), this._microSurfaceTexture ? (0, sC.T)(this._microSurfaceTexture, ks, "MICROSURFACEMAP") : ks.MICROSURFACEMAP = !1) : (ks.REFLECTIVITY = !1, ks.MICROSURFACEMAP = !1), zs.getCaps().standardDerivatives && this._bumpTexture && Ns.e.BumpTextureEnabled && !this._disableBumpMap ? ((0, sC.T)(this._bumpTexture, ks, "BUMP"), this._useParallax && this._albedoTexture && Ns.e.DiffuseTextureEnabled ? (ks.PARALLAX = !0, ks.PARALLAX_RHS = Os.useRightHandedSystem, ks.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : ks.PARALLAX = !1, ks.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (ks.BUMP = !1, ks.PARALLAX = !1, ks.PARALLAX_RHS = !1, ks.PARALLAXOCCLUSION = !1, ks.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && Ns.e.ReflectionTextureEnabled ? (ks.ENVIRONMENTBRDF = !0, ks.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (ks.ENVIRONMENTBRDF = !1, ks.ENVIRONMENTBRDF_RGBD = !1), this._shouldUseAlphaFromAlbedoTexture() ? ks.ALPHAFROMALBEDO = !0 : ks.ALPHAFROMALBEDO = !1
            }
            ks.SPECULAROVERALPHA = this._useSpecularOverAlpha, this._lightFalloff === ss.LIGHTFALLOFF_STANDARD ? (ks.USEPHYSICALLIGHTFALLOFF = !1, ks.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === ss.LIGHTFALLOFF_GLTF ? (ks.USEPHYSICALLIGHTFALLOFF = !1, ks.USEGLTFLIGHTFALLOFF = !0) : (ks.USEPHYSICALLIGHTFALLOFF = !0, ks.USEGLTFLIGHTFALLOFF = !1), ks.RADIANCEOVERALPHA = this._useRadianceOverAlpha, !this.backFaceCulling && this._twoSidedLighting ? ks.TWOSIDEDLIGHTING = !0 : ks.TWOSIDEDLIGHTING = !1, ks.MIRRORED = !!Os._mirroredCameraPosition, ks.SPECULARAA = zs.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
          }(ks._areTexturesDirty || ks._areMiscDirty) && (ks.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, ks.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, ks.ALPHABLEND = this.needAlphaBlendingForMesh(Cs), ks.ALPHAFRESNEL = this._useAlphaFresnel || this._useLinearAlphaFresnel, ks.LINEARALPHAFRESNEL = this._useLinearAlphaFresnel), ks._areTexturesDirty && (ks.TEXTURE_REPETITION_MODE = zs.version > 1 || zs.isWebGPU ? this.textureRepetitionMode : 0), ks._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(ks), ks.FORCENORMALFORWARD = this._forceNormalForward, ks.RADIANCEOCCLUSION = this._useRadianceOcclusion, ks.HORIZONOCCLUSION = this._useHorizonOcclusion, ks._areMiscDirty && ((0, sC.W)(Cs, Os, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(Cs), ks, this._applyDecalMapAfterDetailMap, this._useVertexPulling, ts, this._isVertexOutputInvariant), ks.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !Cs.isVerticesDataPresent(ys.m.NormalKind), ks.DEBUGMODE = this._debugMode), (0, sC.M)(Os, zs, this, ks, !!os, Es, Ps), this._eventInfo.defines = ks, this._eventInfo.mesh = Cs, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, sC.J)(Cs, ks, !0, !0, !0, this._transparencyMode !== ss.PBRMATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
        }
        forceCompilation(ss, Cs, ts) {
          const ks = {
            clipPlane: !1,
            useInstances: !1,
            ...ts
          };
          this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
          (() => {
            if (this._breakShaderLoadedCheck) return;
            const ts = new uC(this._eventInfo.defineNames),
              os = this._prepareEffect(ss, ss, ts, void 0, void 0, ks.useInstances, ks.clipPlane);
            this._onEffectCreatedObservable && (AC.effect = os, AC.subMesh = null, this._onEffectCreatedObservable.notifyObservers(AC)), os.isReady() ? Cs && Cs(this) : os.onCompileObservable.add((() => {
              Cs && Cs(this)
            }))
          })()
        }
        buildUniformLayout() {
          const ss = this._uniformBuffer;
          ss.addUniform("vAlbedoInfos", 2), ss.addUniform("vBaseWeightInfos", 2), ss.addUniform("vBaseDiffuseRoughnessInfos", 2), ss.addUniform("vAmbientInfos", 4), ss.addUniform("vOpacityInfos", 2), ss.addUniform("vEmissiveInfos", 2), ss.addUniform("vLightmapInfos", 2), ss.addUniform("vReflectivityInfos", 3), ss.addUniform("vMicroSurfaceSamplerInfos", 2), ss.addUniform("vBumpInfos", 3), ss.addUniform("albedoMatrix", 16), ss.addUniform("baseWeightMatrix", 16), ss.addUniform("baseDiffuseRoughnessMatrix", 16), ss.addUniform("ambientMatrix", 16), ss.addUniform("opacityMatrix", 16), ss.addUniform("emissiveMatrix", 16), ss.addUniform("lightmapMatrix", 16), ss.addUniform("reflectivityMatrix", 16), ss.addUniform("microSurfaceSamplerMatrix", 16), ss.addUniform("bumpMatrix", 16), ss.addUniform("vTangentSpaceParams", 2), ss.addUniform("vAlbedoColor", 4), ss.addUniform("baseWeight", 1), ss.addUniform("baseDiffuseRoughness", 1), ss.addUniform("vLightingIntensity", 4), ss.addUniform("pointSize", 1), ss.addUniform("vReflectivityColor", 4), ss.addUniform("vEmissiveColor", 3), ss.addUniform("vAmbientColor", 3), ss.addUniform("vDebugMode", 2), ss.addUniform("vMetallicReflectanceFactors", 4), ss.addUniform("vMetallicReflectanceInfos", 2), ss.addUniform("metallicReflectanceMatrix", 16), ss.addUniform("vReflectanceInfos", 2), ss.addUniform("reflectanceMatrix", 16), ss.addUniform("cameraInfo", 4), ss.addUniform("vTextureRepetitionHexTilingParams", 4), (0, sC.fb)(ss, !0, !0, !0, !0, !0), super.buildUniformLayout()
        }
        bindForSubMesh(ss, Cs, ts) {
          const ks = this.JY(),
            os = ts.materialDefines;
          if (!os) return;
          const Es = ts.effect;
          if (!Es) return;
          this._activeEffect = Es, Cs.getMeshUniformBuffer().bindToEffect(Es, "Mesh"), Cs.transferToEffect(ss);
          const Ps = ks.zH();
          this._uniformBuffer.bindToEffect(Es, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, ks, Cs, ss, this.isFrozen), HC.e.Bind(Ps.currentRenderPassId, this._activeEffect, Cs, ss, this);
          const Os = ks.activeCamera;
          Os ? this._uniformBuffer.updateFloat4("cameraInfo", Os.minZ, Os.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
          const zs = this.textureRepetitionHexTilingParams;
          this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", zs[0], zs[1], zs[2], zs[3]), this._eventInfo.subMesh = ts, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), os.OBJECTSPACE_NORMALMAP && (ss.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
          const hs = this._mustRebind(ks, Es, ts, Cs.visibility),
            ps = Ps._features.needToAlwaysBindUniformBuffers;
          (0, sC.d)(Cs, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, qC.d)(this._activeEffect, this._vertexPullingMetadata);
          let xs = null;
          const Ds = this._uniformBuffer;
          if (hs) {
            if (this.bindViewProjection(Es), xs = this._getReflectionTexture(), !Ds.useUbo || !this.isFrozen || !Ds.isSync || ts._drawWrapper._forceRebindOnNextCall) {
              if (ks.texturesEnabled && (this._albedoTexture && Ns.e.DiffuseTextureEnabled && (Ds.updateFloat2("vAlbedoInfos", this._albedoTexture.coordinatesIndex, this._albedoTexture.level), (0, sC.s)(this._albedoTexture, Ds, "albedo")), this._baseWeightTexture && Ns.e.BaseWeightTextureEnabled && (Ds.updateFloat2("vBaseWeightInfos", this._baseWeightTexture.coordinatesIndex, this._baseWeightTexture.level), (0, sC.s)(this._baseWeightTexture, Ds, "baseWeight")), this._baseDiffuseRoughnessTexture && Ns.e.BaseDiffuseRoughnessTextureEnabled && (Ds.updateFloat2("vBaseDiffuseRoughnessInfos", this._baseDiffuseRoughnessTexture.coordinatesIndex, this._baseDiffuseRoughnessTexture.level), (0, sC.s)(this._baseDiffuseRoughnessTexture, Ds, "baseDiffuseRoughness")), this._ambientTexture && Ns.e.AmbientTextureEnabled && (Ds.updateFloat4("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level, this._ambientTextureStrength, this._ambientTextureImpactOnAnalyticalLights), (0, sC.s)(this._ambientTexture, Ds, "ambient")), this._opacityTexture && Ns.e.OpacityTextureEnabled && (Ds.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, sC.s)(this._opacityTexture, Ds, "opacity")), this._emissiveTexture && Ns.e.EmissiveTextureEnabled && (Ds.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, sC.s)(this._emissiveTexture, Ds, "emissive")), this._lightmapTexture && Ns.e.LightmapTextureEnabled && (Ds.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, sC.s)(this._lightmapTexture, Ds, "lightmap")), Ns.e.SpecularTextureEnabled && (this._metallicTexture ? (Ds.updateFloat3("vReflectivityInfos", this._metallicTexture.coordinatesIndex, this._metallicTexture.level, this._ambientTextureStrength), (0, sC.s)(this._metallicTexture, Ds, "reflectivity")) : this._reflectivityTexture && (Ds.updateFloat3("vReflectivityInfos", this._reflectivityTexture.coordinatesIndex, this._reflectivityTexture.level, 1), (0, sC.s)(this._reflectivityTexture, Ds, "reflectivity")), this._metallicReflectanceTexture && (Ds.updateFloat2("vMetallicReflectanceInfos", this._metallicReflectanceTexture.coordinatesIndex, this._metallicReflectanceTexture.level), (0, sC.s)(this._metallicReflectanceTexture, Ds, "metallicReflectance")), this._reflectanceTexture && os.REFLECTANCE && (Ds.updateFloat2("vReflectanceInfos", this._reflectanceTexture.coordinatesIndex, this._reflectanceTexture.level), (0, sC.s)(this._reflectanceTexture, Ds, "reflectance")), this._microSurfaceTexture && (Ds.updateFloat2("vMicroSurfaceSamplerInfos", this._microSurfaceTexture.coordinatesIndex, this._microSurfaceTexture.level), (0, sC.s)(this._microSurfaceTexture, Ds, "microSurfaceSampler"))), this._bumpTexture && Ps.getCaps().standardDerivatives && Ns.e.BumpTextureEnabled && !this._disableBumpMap && (Ds.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level, this._parallaxScaleBias), (0, sC.s)(this._bumpTexture, Ds, "bump"), ks._mirroredCameraPosition ? Ds.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : Ds.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, sC.h)(ks, os, Ds, this._reflectionColor, xs, this.realTimeFiltering, !0, !0, !0, !0, !0)), this.pointsCloud && Ds.updateFloat("pointSize", this.pointSize), os.METALLICWORKFLOW) {
                Is.h.Color4[0].r = void 0 === this._metallic || null === this._metallic ? 1 : this._metallic, Is.h.Color4[0].g = void 0 === this._roughness || null === this._roughness ? 1 : this._roughness;
                const ss = this.subSurface?._indexOfRefraction ?? 1.5,
                  Cs = 1;
                Is.h.Color4[0].b = ss;
                const ts = Math.pow((ss - Cs) / (ss + Cs), 2);
                Is.h.Color4[0].a = ts, Ds.updateDirectColor4("vReflectivityColor", Is.h.Color4[0]), Ds.updateColor4("vMetallicReflectanceFactors", this._metallicReflectanceColor, this._metallicF0Factor)
              } else Ds.updateColor4("vReflectivityColor", this._reflectivityColor, this._microSurface);
              Ds.updateColor3("vEmissiveColor", Ns.e.EmissiveTextureEnabled ? this._emissiveColor : Is.c.BlackReadOnly), !os.SS_REFRACTION && this.subSurface?._linkRefractionWithTransparency ? Ds.updateColor4("vAlbedoColor", this._albedoColor, 1) : Ds.updateColor4("vAlbedoColor", this._albedoColor, this.alpha), Ds.updateFloat("baseWeight", this._baseWeight), Ds.updateFloat("baseDiffuseRoughness", this._baseDiffuseRoughness || 0), this._lightingInfos.x = this._directIntensity, this._lightingInfos.y = this._emissiveIntensity, this._lightingInfos.z = this._environmentIntensity * ks.environmentIntensity, this._lightingInfos.w = this._specularIntensity, Ds.updateVector4("vLightingIntensity", this._lightingInfos), ks.ambientColor.multiplyToRef(this._ambientColor, this._globalAmbientColor), Ds.updateColor3("vAmbientColor", this._globalAmbientColor), Ds.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
            }
            ks.texturesEnabled && (this._albedoTexture && Ns.e.DiffuseTextureEnabled && Ds.setTexture("albedoSampler", this._albedoTexture), this._baseWeightTexture && Ns.e.BaseWeightTextureEnabled && Ds.setTexture("baseWeightSampler", this._baseWeightTexture), this._baseDiffuseRoughnessTexture && Ns.e.BaseDiffuseRoughnessTextureEnabled && Ds.setTexture("baseDiffuseRoughnessSampler", this._baseDiffuseRoughnessTexture), this._ambientTexture && Ns.e.AmbientTextureEnabled && Ds.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && Ns.e.OpacityTextureEnabled && Ds.setTexture("opacitySampler", this._opacityTexture), (0, sC.l)(ks, os, Ds, xs, this.realTimeFiltering), os.ENVIRONMENTBRDF && Ds.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), this._emissiveTexture && Ns.e.EmissiveTextureEnabled && Ds.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && Ns.e.LightmapTextureEnabled && Ds.setTexture("lightmapSampler", this._lightmapTexture), Ns.e.SpecularTextureEnabled && (this._metallicTexture ? Ds.setTexture("reflectivitySampler", this._metallicTexture) : this._reflectivityTexture && Ds.setTexture("reflectivitySampler", this._reflectivityTexture), this._metallicReflectanceTexture && Ds.setTexture("metallicReflectanceSampler", this._metallicReflectanceTexture), this._reflectanceTexture && os.REFLECTANCE && Ds.setTexture("reflectanceSampler", this._reflectanceTexture), this._microSurfaceTexture && Ds.setTexture("microSurfaceSampler", this._microSurfaceTexture)), this._bumpTexture && Ps.getCaps().standardDerivatives && Ns.e.BumpTextureEnabled && !this._disableBumpMap && Ds.setTexture("bumpSampler", this._bumpTexture)), this.JY().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(Cs) && this.JY().depthPeelingRenderer.bind(Es), this._eventInfo.subMesh = ts, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, DC.e)(this._activeEffect, this, ks), this.bindEyePosition(Es)
          } else ps && (this._needToBindSceneUbo = !0);
          !hs && this.isFrozen && !ps || !ks.lightsEnabled || this._disableLighting || (0, sC.m)(ks, Cs, this._activeEffect, os, this._maxSimultaneousLights), !hs && this.isFrozen || ((ks.fogEnabled && Cs.applyFog && ks.fogMode !== gs.h.FOGMODE_NONE || xs || this.subSurface.refractionTexture || Cs.receiveShadows || os.PREPASS || os.CLUSTLIGHT_BATCH) && this.bindView(Es), (0, sC.e)(ks, Cs, this._activeEffect, !0), os.NUM_MORPH_INFLUENCERS && (0, sC.p)(Cs, this._activeEffect), os.BAKED_VERTEX_ANIMATION_TEXTURE && Cs.bakedVertexAnimationManager?.bind(Es, os.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, sC.n)(os, this._activeEffect, ks)), this._afterBind(Cs, this._activeEffect, ts), Ds.update()
        }
        getAnimatables() {
          const ss = super.getAnimatables();
          return this._albedoTexture && this._albedoTexture.animations && this._albedoTexture.animations.length > 0 && ss.push(this._albedoTexture), this._baseWeightTexture && this._baseWeightTexture.animations && this._baseWeightTexture.animations.length > 0 && ss.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && this._baseDiffuseRoughnessTexture.animations && this._baseDiffuseRoughnessTexture.animations.length > 0 && ss.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && ss.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && ss.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && ss.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && ss.push(this._emissiveTexture), this._metallicTexture && this._metallicTexture.animations && this._metallicTexture.animations.length > 0 ? ss.push(this._metallicTexture) : this._reflectivityTexture && this._reflectivityTexture.animations && this._reflectivityTexture.animations.length > 0 && ss.push(this._reflectivityTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && ss.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && ss.push(this._lightmapTexture), this._metallicReflectanceTexture && this._metallicReflectanceTexture.animations && this._metallicReflectanceTexture.animations.length > 0 && ss.push(this._metallicReflectanceTexture), this._reflectanceTexture && this._reflectanceTexture.animations && this._reflectanceTexture.animations.length > 0 && ss.push(this._reflectanceTexture), this._microSurfaceTexture && this._microSurfaceTexture.animations && this._microSurfaceTexture.animations.length > 0 && ss.push(this._microSurfaceTexture), ss
        }
        _getReflectionTexture() {
          return this._reflectionTexture ? this._reflectionTexture : this.JY().environmentTexture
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
          const ss = this.JY().enableSubSurfaceForPrePass();
          return ss && (ss.enabled = !0), !0
        }
        dispose(ss, Cs) {
          this._breakShaderLoadedCheck = !0, Cs && (this._environmentBRDFTexture && this.JY().environmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._albedoTexture?.dispose(), this._baseWeightTexture?.dispose(), this._baseDiffuseRoughnessTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._metallicTexture?.dispose(), this._reflectivityTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._metallicReflectanceTexture?.dispose(), this._reflectanceTexture?.dispose(), this._microSurfaceTexture?.dispose()), this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(ss, Cs)
        }
      }, Cs = new WeakMap, (() => {
        const Cs = "function" === typeof Symbol && Symbol.metadata ? Object.create(os[Symbol.metadata] ?? null) : void 0;
        ks = [(0, Vs.c)("_markAllSubMeshesAsMiscDirty")], (0, ls.h)(ss, null, ks, {
          kind: "accessor",
          name: "debugMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "debugMode" in ss,
            get: ss => ss.debugMode,
            set: (ss, Cs) => {
              ss.debugMode = Cs
            }
          },
          metadata: Cs
        }, Ps, Os), Cs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Cs
        })
      })(), ss.PBRMATERIAL_OPAQUE = Es.e.MATERIAL_OPAQUE, ss.PBRMATERIAL_ALPHATEST = Es.e.MATERIAL_ALPHATEST, ss.PBRMATERIAL_ALPHABLEND = Es.e.MATERIAL_ALPHABLEND, ss.PBRMATERIAL_ALPHATESTANDBLEND = Es.e.MATERIAL_ALPHATESTANDBLEND, ss.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = 0, ss.LIGHTFALLOFF_PHYSICAL = 0, ss.LIGHTFALLOFF_GLTF = 1, ss.LIGHTFALLOFF_STANDARD = 2, ss.ForceGLSL = !1, ss._ShaderLoader = new fC.d((() => [Promise.all([ts.e(669), ts.e(680)]).then((() => ts(67404))), Promise.all([ts.e(674), ts.e(670), ts.e(732), ts.e(683), ts.e(731)]).then((() => ts(67423)))]), (() => [Promise.all([ts.e(688), ts.e(690), ts.e(697)]).then((() => ts(67506))), Promise.all([ts.e(688), ts.e(691), ts.e(735), ts.e(701), ts.e(734)]).then((() => ts(67530)))])), ss
    })();
    Object.getOwnPropertyDescriptor(vC.prototype, "decalMap") || Object.defineProperty(vC.prototype, "decalMap", (0, XC.g)("PBRBaseMaterial", "decalMap")), (0, ts(56722).d)();
    var lC = ts(43608);
    var VC = ts(43686),
      GC = ts(56701),
      aC = ts(43417),
      FC = ts(43433),
      BC = ts(43531);
    let bC = !1;
    const cC = new Is.f,
      KC = new Is.f;
    class RC extends GC.b {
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
          for (let Cs = 0; Cs < this._textures.length; Cs++) this._textures[Cs].wrapU = ss
      }
      set wrapV(ss) {
        if (this._textures)
          for (let Cs = 0; Cs < this._textures.length; Cs++) this._textures[Cs].wrapV = ss
      }
      constructor(ss, Cs, ts, ks, os, Es) {
        const Ps = !(!os || !os.generateMipMaps) && os.generateMipMaps,
          Os = !(!os || !os.generateDepthTexture) && os.generateDepthTexture,
          zs = os && os.depthTextureFormat ? os.depthTextureFormat : 15,
          hs = !os || void 0 === os.doNotChangeAspectRatio || os.doNotChangeAspectRatio,
          ps = !(!os || !os.drawOnlyOnFirstAttachmentByDefault) && os.drawOnlyOnFirstAttachmentByDefault;
        if (super(ss, Cs, ks, Ps, hs, void 0, void 0, void 0, void 0, void 0, void 0, void 0, !0), bC || (bC = !0, FC.ThinEngine.prototype.restoreSingleAttachment = function() {
            const ss = this._gl;
            this.bindAttachments([ss.BACK])
          }, FC.ThinEngine.prototype.restoreSingleAttachmentForRenderTarget = function() {
            const ss = this._gl;
            this.bindAttachments([ss.COLOR_ATTACHMENT0])
          }, FC.ThinEngine.prototype.buildTextureLayout = function(ss) {
            let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const ts = this._gl,
              ks = [];
            if (Cs) ks.push(ts.BACK);
            else
              for (let os = 0; os < ss.length; os++) ss[os] ? ks.push(ts["COLOR_ATTACHMENT" + os]) : ks.push(ts.NONE);
            return ks
          }, FC.ThinEngine.prototype.bindAttachments = function(ss) {
            const Cs = this._gl,
              ts = this._currentRenderTarget?.textures;
            if (this._integerMRTAttachmentsMask = 0, ts)
              for (let ks = 0; ks < ss.length; ks++) ss[ks] !== Cs.NONE && ts[ks] && (0, BC.l)(ts[ks].format) && (this._integerMRTAttachmentsMask |= 1 << ks);
            Cs.drawBuffers(ss)
          }, FC.ThinEngine.prototype.clearAttachments = function(ss, Cs, ts, ks) {
            let os = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
            const Ps = this._currentRenderTarget?.textures;
            let Os = !1;
            if (ts && ss && Ps)
              for (let zs = 0; zs < Cs.length; zs++) {
                const ss = Ps[zs];
                if (Cs[zs] !== this._gl.NONE && ss && (0, BC.l)(ss.format)) {
                  if (this._webGLVersion < 2) throw new Error("ThinEngine.clearAttachments: integer MRT attachments require WebGL2");
                  Os = !0;
                  break
                }
              }
            if (!Os || !ss || !Ps) return this.bindAttachments(Cs), void this.clear(ss, ts, ks, os, Es);
            this.bindAttachments(Cs), this._applyColorWriteState();
            for (let zs = 0; zs < Cs.length; zs++) {
              const ts = Ps[zs];
              if (Cs[zs] !== this._gl.NONE && ts) {
                let Cs = ss;
                if ((0, BC.l)(ts.format)) {
                  const ks = (0, BC.n)(ts.type);
                  Cs = ks ? cC : KC;
                  const os = ks ? 255 : 1;
                  Cs.r = Math.round(ss.r * os), Cs.g = Math.round(ss.g * os), Cs.b = Math.round(ss.b * os), Cs.a = Math.round(ss.a * os)
                }
                this._clearColorAttachment(zs, Cs, ts.format, ts.type)
              }
            }
            if (ks || os) {
              const ss = this._integerMRTAttachmentsMask;
              this._integerMRTAttachmentsMask = 0;
              try {
                this.clear(null, !1, ks, os, Es)
              } finally {
                this._integerMRTAttachmentsMask = ss
              }
            }
          }, FC.ThinEngine.prototype.unBindMultiColorAttachmentFramebuffer = function(ss) {
            let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              ts = arguments.length > 2 ? arguments[2] : void 0;
            this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, ss.disableAutomaticMSAAResolve || this.resolveMultiFramebuffer(ss), Cs || this.generateMipMapsMultiFramebuffer(ss), ts && (ss._MSAAFramebuffer && this._bindUnboundFramebuffer(ss._framebuffer), ts()), this._bindUnboundFramebuffer(null)
          }, FC.ThinEngine.prototype.createMultipleRenderTarget = function(ss, Cs) {
            let ts, ks = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              os = !1,
              Es = !0,
              Ps = !1,
              Os = !1,
              zs = 1,
              hs = 1,
              ps = [],
              xs = [],
              Ds = [],
              qs = [],
              fs = [],
              Hs = [],
              Ts = [],
              Ms = [],
              ws = [],
              Xs = !1;
            const As = this._createHardwareRenderTargetWrapper(!0, !1, ss);
            void 0 !== Cs && (os = void 0 !== Cs.generateMipMaps && Cs.generateMipMaps, Es = void 0 === Cs.generateDepthBuffer || Cs.generateDepthBuffer, Ps = void 0 !== Cs.generateStencilBuffer && Cs.generateStencilBuffer, Os = void 0 !== Cs.generateDepthTexture && Cs.generateDepthTexture, zs = Cs.txs ?? 1, hs = Cs.samples ?? hs, ps = Cs.types || ps, xs = Cs.samplingModes || xs, Ds = Cs.useSRGBBuffers || Ds, qs = Cs.formats || qs, fs = Cs.targetTypes || fs, Hs = Cs.faceIndex || Hs, Ts = Cs.layerIndex || Ts, Ms = Cs.layerCounts || Ms, ws = Cs.labels || ws, Xs = Cs.dontCreateTextures ?? !1, this.LH > 1 && (13 === Cs.depthTextureFormat || 17 === Cs.depthTextureFormat || 16 === Cs.depthTextureFormat || 14 === Cs.depthTextureFormat || 18 === Cs.depthTextureFormat) && (ts = Cs.depthTextureFormat)), void 0 === ts && (ts = Ps ? 13 : 14);
            const Ss = this._gl,
              us = this._currentFramebuffer,
              ns = Ss.createFramebuffer();
            this._bindUnboundFramebuffer(ns);
            const vs = ss.width ?? ss,
              ls = ss.height ?? ss,
              Vs = [],
              as = [],
              Fs = this.LH > 1 && (13 === ts || 17 === ts || 18 === ts);
            As.label = Cs?.label ?? "MultiRenderTargetWrapper", As._framebuffer = ns, As._generateDepthBuffer = Os || Es, As._generateStencilBuffer = Os ? Fs : Ps, As._depthStencilBuffer = this._setupFramebufferDepthAttachments(As._generateStencilBuffer, As._generateDepthBuffer, vs, ls, 1, ts), As._attachments = as;
            for (let Bs = 0; Bs < zs; Bs++) {
              let ss = xs[Bs] || 3,
                Cs = ps[Bs] || 0,
                ts = Ds[Bs] || !1;
              const ks = qs[Bs] || 5,
                Es = fs[Bs] || 3553,
                Ps = Ms[Bs] ?? 1;
              (1 !== Cs || this._caps.textureFloatLinearFiltering) && (2 !== Cs || this._caps.textureHalfFloatLinearFiltering) || (ss = 1);
              const Os = this._getSamplingParameters(ss, os);
              1 !== Cs || this._caps.textureFloat || (Cs = 0, Gs.e.Warn("Float textures are not supported. Render target forced to TEXTURETYPE_UNSIGNED_BYTE type")), ts = ts && this._caps.supportSRGBBuffers && (this.LH > 1 || this.isWebGPU);
              const zs = this.LH > 1,
                hs = Ss[zs ? "COLOR_ATTACHMENT" + Bs : "COLOR_ATTACHMENT" + Bs + "_WEBGL"];
              if (as.push(hs), -1 === Es || Xs) continue;
              const Hs = new aC.e(this, 6);
              Vs[Bs] = Hs, Ss.activeTexture(Ss["TEXTURE" + Bs]), Ss.bindTexture(Es, Hs._hardwareTexture.underlyingResource), Ss.texParameteri(Es, Ss.TEXTURE_MAG_FILTER, Os.mag), Ss.texParameteri(Es, Ss.TEXTURE_MIN_FILTER, Os.min), Ss.texParameteri(Es, Ss.TEXTURE_WRAP_S, Ss.CLAMP_TO_EDGE), Ss.texParameteri(Es, Ss.TEXTURE_WRAP_T, Ss.CLAMP_TO_EDGE);
              const Ts = this._getRGBABufferInternalSizedFormat(Cs, ks, ts),
                us = this._getInternalFormat(ks),
                ns = this._getWebGLTextureType(Cs);
              if (!zs || 35866 !== Es && 32879 !== Es)
                if (34067 === Es) {
                  for (let ss = 0; ss < 6; ss++) Ss.texImage2D(Ss.TEXTURE_CUBE_MAP_POSITIVE_X + ss, 0, Ts, vs, ls, 0, us, ns, null);
                  Hs.isCube = !0
                } else Ss.texImage2D(Ss.TEXTURE_2D, 0, Ts, vs, ls, 0, us, ns, null);
              else 35866 === Es ? Hs.is2DArray = !0 : Hs.is3D = !0, Hs.baseDepth = Hs.depth = Ps, Ss.texImage3D(Es, 0, Ts, vs, ls, Ps, 0, us, ns, null);
              os && Ss.generateMipmap(Es), this._bindTextureDirectly(Es, null), Hs.baseWidth = vs, Hs.baseHeight = ls, Hs.width = vs, Hs.height = ls, Hs.isReady = !0, Hs.samples = 1, Hs.generateMipMaps = os, Hs.samplingMode = ss, Hs.type = Cs, Hs._useSRGBBuffer = ts, Hs.format = ks, Hs.label = ws[Bs] ?? As.label + "-Texture" + Bs, this._internalTexturesCache.push(Hs)
            }
            if (Os && this._caps.depthTextureExtension && !Xs) {
              const ss = new aC.e(this, 14);
              let Cs = 5,
                ks = Ss.DEPTH_COMPONENT16,
                Es = Ss.DEPTH_COMPONENT,
                Ps = Ss.UNSIGNED_SHORT,
                Os = Ss.DEPTH_ATTACHMENT;
              this.LH < 2 ? ks = Ss.DEPTH_COMPONENT : 14 === ts ? (Cs = 1, Ps = Ss.FLOAT, ks = Ss.DEPTH_COMPONENT32F) : 18 === ts ? (Cs = 0, Ps = Ss.FLOAT_32_UNSIGNED_INT_24_8_REV, ks = Ss.DEPTH32F_STENCIL8, Es = Ss.DEPTH_STENCIL, Os = Ss.DEPTH_STENCIL_ATTACHMENT) : 16 === ts ? (Cs = 0, Ps = Ss.UNSIGNED_INT, ks = Ss.DEPTH_COMPONENT24, Os = Ss.DEPTH_ATTACHMENT) : 13 !== ts && 17 !== ts || (Cs = 12, Ps = Ss.UNSIGNED_INT_24_8, ks = Ss.DEPTH24_STENCIL8, Es = Ss.DEPTH_STENCIL, Os = Ss.DEPTH_STENCIL_ATTACHMENT), this._bindTextureDirectly(Ss.TEXTURE_2D, ss, !0), Ss.texParameteri(Ss.TEXTURE_2D, Ss.TEXTURE_MAG_FILTER, Ss.NEAREST), Ss.texParameteri(Ss.TEXTURE_2D, Ss.TEXTURE_MIN_FILTER, Ss.NEAREST), Ss.texParameteri(Ss.TEXTURE_2D, Ss.TEXTURE_WRAP_S, Ss.CLAMP_TO_EDGE), Ss.texParameteri(Ss.TEXTURE_2D, Ss.TEXTURE_WRAP_T, Ss.CLAMP_TO_EDGE), Ss.texImage2D(Ss.TEXTURE_2D, 0, ks, vs, ls, 0, Es, Ps, null), Ss.framebufferTexture2D(Ss.FRAMEBUFFER, Os, Ss.TEXTURE_2D, ss._hardwareTexture.underlyingResource, 0), this._bindTextureDirectly(Ss.TEXTURE_2D, null), As._depthStencilTexture = ss, As._depthStencilTextureWithStencil = Fs, ss.baseWidth = vs, ss.baseHeight = ls, ss.width = vs, ss.height = ls, ss.isReady = !0, ss.samples = 1, ss.generateMipMaps = os, ss.samplingMode = 1, ss.format = ts, ss.type = Cs, ss.label = As.label + "-DepthStencil", Vs[zs] = ss, this._internalTexturesCache.push(ss)
            }
            if (As.setTextures(Vs), ks && Ss.drawBuffers(as), this._bindUnboundFramebuffer(us), As.setLayerAndFaceIndices(Ts, Hs), this.resetTextureCache(), Xs) {
              if (hs > 1) {
                const ss = Ss.createFramebuffer();
                if (!ss) throw new Error("Unable to create multi sampled framebuffer");
                As._samples = hs, As._MSAAFramebuffer = ss, zs > 0 && ks && (this._bindUnboundFramebuffer(ss), Ss.drawBuffers(as), this._bindUnboundFramebuffer(us))
              }
            } else this.updateMultipleRenderTargetTextureSampleCount(As, hs, ks);
            return As
          }, FC.ThinEngine.prototype.updateMultipleRenderTargetTextureSampleCount = function(ss, Cs) {
            let ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (this.LH < 2 || !ss) return 1;
            if (ss.samples === Cs) return Cs;
            const ks = this._gl;
            Cs = Math.min(Cs, this.getCaps().maxMSAASamples), ss._depthStencilBuffer && (ks.deleteRenderbuffer(ss._depthStencilBuffer), ss._depthStencilBuffer = null), ss._MSAAFramebuffer && (ks.deleteFramebuffer(ss._MSAAFramebuffer), ss._MSAAFramebuffer = null);
            const os = ss._attachments.length;
            for (let Ps = 0; Ps < os; Ps++) {
              const Cs = ss.textures[Ps]._hardwareTexture;
              Cs?.releaseMSAARenderBuffers()
            }
            if (Cs > 1 && "function" === typeof ks.renderbufferStorageMultisample) {
              const Es = ks.createFramebuffer();
              if (!Es) throw new Error("Unable to create multi sampled framebuffer");
              ss._MSAAFramebuffer = Es, this._bindUnboundFramebuffer(Es);
              const Ps = [];
              for (let ts = 0; ts < os; ts++) {
                const os = ss.textures[ts],
                  Es = os._hardwareTexture,
                  Os = ks[this.LH > 1 ? "COLOR_ATTACHMENT" + ts : "COLOR_ATTACHMENT" + ts + "_WEBGL"],
                  zs = this._createRenderBuffer(os.width, os.height, Cs, -1, this._getRGBABufferInternalSizedFormat(os.type, os.format, os._useSRGBBuffer), Os);
                if (!zs) throw new Error("Unable to create multi sampled framebuffer");
                Es.addMSAARenderBuffer(zs), os.samples = Cs, Ps.push(Os)
              }
              ts && ks.drawBuffers(Ps)
            } else this._bindUnboundFramebuffer(ss._framebuffer);
            const Es = ss._depthStencilTexture ? ss._depthStencilTexture.format : void 0;
            return ss._depthStencilBuffer = this._setupFramebufferDepthAttachments(ss._generateStencilBuffer, ss._generateDepthBuffer, ss.width, ss.height, Cs, Es), this._bindUnboundFramebuffer(null), ss._samples = Cs, Cs
          }, FC.ThinEngine.prototype.generateMipMapsMultiFramebuffer = function(ss) {
            const Cs = ss,
              ts = this._gl;
            if (Cs.isMulti)
              for (let ks = 0; ks < Cs._attachments.length; ks++) {
                const ss = Cs.textures[ks];
                !ss?.generateMipMaps || ss?.isCube || ss?.is3D || (this._bindTextureDirectly(ts.TEXTURE_2D, ss, !0), ts.generateMipmap(ts.TEXTURE_2D), this._bindTextureDirectly(ts.TEXTURE_2D, null))
              }
          }, FC.ThinEngine.prototype.resolveMultiFramebuffer = function(ss) {
            const Cs = ss,
              ts = this._gl;
            if (!Cs._MSAAFramebuffer || !Cs.isMulti) return;
            let ks = Cs.resolveMSAAColors ? ts.COLOR_BUFFER_BIT : 0;
            ks |= Cs._generateDepthBuffer && Cs.resolveMSAADepth ? ts.DEPTH_BUFFER_BIT : 0, ks |= Cs._generateStencilBuffer && Cs.resolveMSAAStencil ? ts.STENCIL_BUFFER_BIT : 0;
            const os = Cs._attachments,
              Es = os.length;
            ts.bindFramebuffer(ts.READ_FRAMEBUFFER, Cs._MSAAFramebuffer), ts.bindFramebuffer(ts.DRAW_FRAMEBUFFER, Cs._framebuffer);
            for (let Ps = 0; Ps < Es; Ps++) {
              const ss = Cs.textures[Ps];
              for (let Cs = 0; Cs < Es; Cs++) os[Cs] = ts.NONE;
              os[Ps] = ts[this.LH > 1 ? "COLOR_ATTACHMENT" + Ps : "COLOR_ATTACHMENT" + Ps + "_WEBGL"], ts.readBuffer(os[Ps]), ts.drawBuffers(os), ts.blitFramebuffer(0, 0, ss.width, ss.height, 0, 0, ss.width, ss.height, ks, ts.NEAREST)
            }
            for (let Ps = 0; Ps < Es; Ps++) os[Ps] = ts[this.LH > 1 ? "COLOR_ATTACHMENT" + Ps : "COLOR_ATTACHMENT" + Ps + "_WEBGL"];
            ts.drawBuffers(os), ts.bindFramebuffer(this._gl.FRAMEBUFFER, Cs._MSAAFramebuffer)
          }), !this.isSupported) return void this.dispose();
        this._textureNames = Es;
        const xs = [],
          Ds = [],
          qs = [],
          fs = [],
          Hs = [],
          Ts = [],
          Ms = [],
          ws = [];
        this._initTypes(ts, xs, Ds, qs, fs, Hs, Ts, Ms, ws, os);
        const Xs = !os || void 0 === os.generateDepthBuffer || os.generateDepthBuffer,
          As = !(!os || void 0 === os.generateStencilBuffer) && os.generateStencilBuffer,
          Ss = os && os.samples ? os.samples : 1;
        this._multiRenderTargetOptions = {
          samplingModes: Ds,
          generateMipMaps: Ps,
          generateDepthBuffer: Xs,
          generateStencilBuffer: As,
          generateDepthTexture: Os,
          depthTextureFormat: zs,
          types: xs,
          txs: ts,
          useSRGBBuffers: qs,
          samples: Ss,
          formats: fs,
          targetTypes: Hs,
          faceIndex: Ts,
          layerIndex: Ms,
          layerCounts: ws,
          labels: Es,
          label: ss
        }, this._count = ts, this._drawOnlyOnFirstAttachmentByDefault = ps, ts > 0 && (this._createInternalTextures(), this._createTextures(Es))
      }
      _initTypes(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs) {
        for (let ps = 0; ps < ss; ps++) hs && hs.types && void 0 !== hs.types[ps] ? Cs.push(hs.types[ps]) : Cs.push(hs && hs.defaultType ? hs.defaultType : 0), hs && hs.samplingModes && void 0 !== hs.samplingModes[ps] ? ts.push(hs.samplingModes[ps]) : ts.push(Fs.f.BILINEAR_SAMPLINGMODE), hs && hs.useSRGBBuffers && void 0 !== hs.useSRGBBuffers[ps] ? ks.push(hs.useSRGBBuffers[ps]) : ks.push(!1), hs && hs.formats && void 0 !== hs.formats[ps] ? os.push(hs.formats[ps]) : os.push(5), hs && hs.targetTypes && void 0 !== hs.targetTypes[ps] ? Es.push(hs.targetTypes[ps]) : Es.push(3553), hs && hs.faceIndex && void 0 !== hs.faceIndex[ps] ? Ps.push(hs.faceIndex[ps]) : Ps.push(0), hs && hs.layerIndex && void 0 !== hs.layerIndex[ps] ? Os.push(hs.layerIndex[ps]) : Os.push(0), hs && hs.layerCounts && void 0 !== hs.layerCounts[ps] ? zs.push(hs.layerCounts[ps]) : zs.push(1)
      }
      _createInternaTextureIndexMapping() {
        const ss = {},
          Cs = [];
        if (!this._renderTarget) return Cs;
        const ts = this._renderTarget.textures;
        for (let ks = 0; ks < ts.length; ks++) {
          const os = ts[ks];
          if (!os) continue;
          const Es = ss[os.uniqueId];
          void 0 !== Es ? Cs[ks] = Es : ss[os.uniqueId] = ks
        }
        return Cs
      }
      _rebuild() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ts = arguments.length > 2 ? arguments[2] : void 0;
        if (this._count < 1 || ss) return;
        const ks = this._createInternaTextureIndexMapping();
        this.releaseInternalTextures(), this._createInternalTextures(), Cs && (this._releaseTextures(), this._createTextures(ts));
        const os = this._renderTarget.textures;
        for (let Es = 0; Es < os.length; Es++) {
          const ss = this._textures[Es];
          void 0 !== ks[Es] && this._renderTarget.setTexture(os[ks[Es]], Es), ss._texture = os[Es], ss._texture && (ss._noMipmap = !ss._texture.useMipMaps, ss._useSRGBBuffer = ss._texture._useSRGBBuffer)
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
        const Cs = this._renderTarget.textures;
        this._textures = [];
        for (let ts = 0; ts < Cs.length; ts++) {
          const ks = new Fs.f(null, this.JY());
          ss?.[ts] && (ks.name = ss[ts]), ks._texture = Cs[ts], ks._texture && (ks._noMipmap = !ks._texture.useMipMaps, ks._useSRGBBuffer = ks._texture._useSRGBBuffer), this._textures.push(ks)
        }
      }
      setInternalTexture(ss, Cs) {
        let ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this.renderTarget && (0 === Cs && (this._texture = ss), this.renderTarget.setTexture(ss, Cs, ts), this.textures[Cs] || (this.textures[Cs] = new Fs.f(null, this.JY()), this.textures[Cs].name = this._textureNames?.[Cs] ?? this.textures[Cs].name), this.textures[Cs]._texture = ss, this.textures[Cs]._noMipmap = !ss.useMipMaps, this.textures[Cs]._useSRGBBuffer = ss._useSRGBBuffer, this._count = this.renderTarget.textures ? this.renderTarget.textures.length : 0, this._multiRenderTargetOptions.types && (this._multiRenderTargetOptions.types[Cs] = ss.type), this._multiRenderTargetOptions.samplingModes && (this._multiRenderTargetOptions.samplingModes[Cs] = ss.samplingMode), this._multiRenderTargetOptions.useSRGBBuffers && (this._multiRenderTargetOptions.useSRGBBuffers[Cs] = ss._useSRGBBuffer), this._multiRenderTargetOptions.targetTypes && -1 !== this._multiRenderTargetOptions.targetTypes[Cs])) {
          let ts;
          ts = ss.is2DArray ? 35866 : ss.isCube ? 34067 : ss.is3D ? 32879 : 3553, this._multiRenderTargetOptions.targetTypes[Cs] = ts
        }
      }
      setLayerAndFaceIndex(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        this.textures[ss] && this.renderTarget && (this._multiRenderTargetOptions.layerIndex && (this._multiRenderTargetOptions.layerIndex[ss] = Cs), this._multiRenderTargetOptions.faceIndex && (this._multiRenderTargetOptions.faceIndex[ss] = ts), this.renderTarget.setLayerAndFaceIndex(ss, Cs, ts))
      }
      setLayerAndFaceIndices(ss, Cs) {
        this.renderTarget && (this._multiRenderTargetOptions.layerIndex = ss, this._multiRenderTargetOptions.faceIndex = Cs, this.renderTarget.setLayerAndFaceIndices(ss, Cs))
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
      updateCount(ss, Cs, ts) {
        this._multiRenderTargetOptions.txs = ss, this._count = ss;
        const ks = [],
          os = [],
          Es = [],
          Ps = [],
          Os = [],
          zs = [],
          hs = [],
          ps = [];
        this._textureNames = ts, this._initTypes(ss, ks, os, Es, Ps, Os, zs, hs, ps, Cs), this._multiRenderTargetOptions.types = ks, this._multiRenderTargetOptions.samplingModes = os, this._multiRenderTargetOptions.useSRGBBuffers = Es, this._multiRenderTargetOptions.formats = Ps, this._multiRenderTargetOptions.targetTypes = Os, this._multiRenderTargetOptions.faceIndex = zs, this._multiRenderTargetOptions.layerIndex = hs, this._multiRenderTargetOptions.layerCounts = ps, this._multiRenderTargetOptions.labels = ts, this._rebuild(!1, !0, ts)
      }
      _unbindFrameBuffer(ss, Cs) {
        this._renderTarget && ss.unBindMultiColorAttachmentFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(Cs)
        }))
      }
      dispose() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._releaseTextures(), ss ? this._texture = null : this.releaseInternalTextures(), super.dispose()
      }
      releaseInternalTextures() {
        const ss = this._renderTarget?.textures;
        if (ss) {
          for (let Cs = ss.length - 1; Cs >= 0; Cs--) this._textures[Cs]._texture = null;
          this._renderTarget?.dispose(), this._renderTarget = null
        }
      }
    }
    var LC = ts(43738);
    class gC {
      constructor(ss) {
        this.name = LC.c.NAME_GEOMETRYBUFFERRENDERER, this.fT = ss
      }
      register() {
        this.fT._gatherRenderTargetsStage.registerStep(LC.c.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER, this, this._gatherRenderTargets)
      }
      rebuild() {}
      dispose() {}
      _gatherRenderTargets(ss) {
        this.fT._geometryBufferRenderer && ss.push(this.fT._geometryBufferRenderer.getGBuffer())
      }
    }
    let UC = !1;
    var yC;
    ! function(ss) {
      ss[ss.Small = 0] = "Small", ss[ss.Medium = 1] = "Medium", ss[ss.Large = 2] = "Large", ss[ss.ExtraLarge = 3] = "ExtraLarge"
    }(yC || (yC = {}));
    const WC = ["diffuseSampler", "bumpSampler", "reflectivitySampler", "albedoSampler", "morphTargets", "boneSampler", "transmissionWeightSampler", "subsurfaceWeightSampler", "iblShadowSampler"],
      iC = ["world", "mBones", "viewProjection", "diffuseMatrix", "alphaCutOff", "view", "previousWorld", "previousViewProjection", "mPreviousBones", "bumpMatrix", "reflectivityMatrix", "albedoMatrix", "reflectivityColor", "albedoColor", "reflectionMatrix", "vTransmissionWeight", "vSubsurfaceWeight", "vEyePosition", "vTransmissionScatterAnisotropy", "vSubsurfaceScatterAnisotropy", "shadowTextureSize", "metallic", "glossiness", "vTangentSpaceParams", "vBumpInfos", "morphTargetInfluences", "morphTargetCount", "morphTargetTextureInfo", "morphTargetTextureIndices", "boneTextureInfo", "objectId", "meshBlendTag"];
    class rC {
      get renderTransparentMeshes() {
        return this._renderTransparentMeshes
      }
      set renderTransparentMeshes(ss) {
        if (ss && this._enableMeshBlendTag && !this._scene.zH().getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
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
      _forceTextureType(ss, Cs) {
        ss === rC.POSITION_TEXTURE_TYPE ? (this._positionIndex = Cs, this._enablePosition = !0) : ss === rC.VELOCITY_TEXTURE_TYPE ? (this._velocityIndex = Cs, this._enableVelocity = !0) : ss === rC.VELOCITY_LINEAR_TEXTURE_TYPE ? (this._velocityLinearIndex = Cs, this._enableVelocityLinear = !0) : ss === rC.REFLECTIVITY_TEXTURE_TYPE ? (this._reflectivityIndex = Cs, this._enableReflectivity = !0) : ss === rC.DEPTH_TEXTURE_TYPE ? (this._depthIndex = Cs, this._enableDepth = !0) : ss === rC.NORMAL_TEXTURE_TYPE ? (this._normalIndex = Cs, this._enableNormal = !0) : ss === rC.SCREENSPACE_DEPTH_TEXTURE_TYPE ? (this._screenspaceDepthIndex = Cs, this._enableScreenspaceDepth = !0) : ss === rC.IRRADIANCE_TEXTURE_TYPE ? (this._irradianceIndex = Cs, this._enableIrradiance = !0) : ss === rC.OBJECT_ID_TEXTURE_TYPE ? (this._objectIdIndex = Cs, this._enableObjectId = !0) : ss === rC.MESH_BLEND_TAG_TEXTURE_TYPE && (this._meshBlendTagIndex = Cs, this._enableMeshBlendTag = !0)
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
          case rC.POSITION_TEXTURE_TYPE:
            return this._positionIndex;
          case rC.VELOCITY_TEXTURE_TYPE:
            return this._velocityIndex;
          case rC.VELOCITY_LINEAR_TEXTURE_TYPE:
            return this._velocityLinearIndex;
          case rC.REFLECTIVITY_TEXTURE_TYPE:
            return this._reflectivityIndex;
          case rC.DEPTH_TEXTURE_TYPE:
            return this._depthIndex;
          case rC.NORMAL_TEXTURE_TYPE:
            return this._normalIndex;
          case rC.SCREENSPACE_DEPTH_TEXTURE_TYPE:
            return this._screenspaceDepthIndex;
          case rC.IRRADIANCE_TEXTURE_TYPE:
            return this._irradianceIndex;
          case rC.OBJECT_ID_TEXTURE_TYPE:
            return this._objectIdIndex;
          case rC.MESH_BLEND_TAG_TEXTURE_TYPE:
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
          const ss = this._scene.zH(),
            Cs = Math.min(ss.getCaps().maxDrawBuffers ?? 1, 8),
            ts = this._assignRenderTargetIndices()[0] + 1;
          if (ss.getCaps().drawBuffersExtension && ts > Cs) throw new Error(`GeometryBufferRenderer: ${ts} color attachments were requested, but this engine supports at most ${Cs}`)
        }
        this._enableObjectId = ss, ss || (this._objectIdIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableMeshBlendingTag() {
        return this._enableMeshBlendTag
      }
      set enableMeshBlendingTag(ss) {
        if (this._enableMeshBlendTag !== ss) {
          if (ss) {
            const ss = this._scene.zH();
            if (! function(ss) {
                return "NATIVE" !== ss.shaderPlatformName && (ss.isWebGPU || 2 === ss.LH)
              }(ss)) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require WebGL2 or WebGPU");
            if (this.renderTransparentMeshes && !ss.isWebGPU && !ss.getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
            if (this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: mesh-blending tag textures are not supported when linked to the PrePassRenderer");
            if (1 !== this.samples) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
            if (!this._enableMeshBlendTag) {
              const Cs = Math.min(ss.getCaps().maxDrawBuffers ?? 1, 8),
                ts = this._assignRenderTargetIndices()[0] + 1;
              if (ss.getCaps().drawBuffersExtension && ts > Cs) throw new Error(`GeometryBufferRenderer: ${ts} color attachments were requested, but this engine supports at most ${Cs}`)
            }
          }
          this._enableMeshBlendTag = ss, ss || (this._meshBlendTagIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
        }
      }
      get fT() {
        return this._scene
      }
      get ratio() {
        return "object" === typeof this._ratioOrDimensions ? 1 : this._ratioOrDimensions
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 15,
          ks = arguments.length > 3 ? arguments[3] : void 0;
        var os;
        this._previousTransformationMatrices = {}, this._previousBonesTransformationMatrices = {}, this.excludedSkinnedMeshesFromVelocity = [], this._renderTransparentMeshes = !0, this.generateNormalsInWorldSpace = !1, this._normalsAreUnsigned = !1, this._resizeObserver = null, this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableReflectivity = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._clearColor = new Is.f(0, 0, 0, 0), this._clearDepthColor = new Is.f(0, 0, 0, 1), this._positionIndex = -1, this._velocityIndex = -1, this._velocityLinearIndex = -1, this._reflectivityIndex = -1, this._depthIndex = -1, this._normalIndex = -1, this._screenspaceDepthIndex = -1, this._irradianceIndex = -1, this._objectIdIndex = -1, this._meshBlendTagIndex = -1, this._linkedWithPrePass = !1, this.generateIrradianceWithScatterMask = !1, this.useSpecificClearForDepthTexture = !1, this._shaderLanguage = 0, this._shadersLoaded = !1, this._scene = ss, this._ratioOrDimensions = Cs, this._useUbo = ss.zH().supportsUniformBuffers, this._depthFormat = ts, this._textureTypesAndFormats = ks || {}, this._initShaderSourceAsync(), os = rC, UC || (UC = !0, Object.defineProperty(gs.h.prototype, "geometryBufferRenderer", {
          get: function() {
            return this._geometryBufferRenderer
          },
          set: function(ss) {
            ss && ss.isSupported && (this._geometryBufferRenderer = ss)
          },
          enumerable: !0,
          configurable: !0
        }), gs.h.prototype.enableGeometryBufferRenderer = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 15,
            ts = arguments.length > 2 ? arguments[2] : void 0;
          return this._geometryBufferRenderer || (this._geometryBufferRenderer = new os(this, ss, Cs, ts), this._geometryBufferRenderer.isSupported || (this._geometryBufferRenderer = null)), this._geometryBufferRenderer
        }, gs.h.prototype.disableGeometryBufferRenderer = function() {
          this._geometryBufferRenderer && (this._geometryBufferRenderer.dispose(), this._geometryBufferRenderer = null)
        }, os._SceneComponentInitialization = ss => {
          let Cs = ss._getComponent(LC.c.NAME_GEOMETRYBUFFERRENDERER);
          Cs || (Cs = new gC(ss), ss.WPs(Cs))
        }), rC._SceneComponentInitialization(this._scene), this._createRenderTargets()
      }
      async _initShaderSourceAsync() {
        this._scene.zH().isWebGPU && !rC.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([ts.e(689).then((() => ts(67707))), Promise.all([ts.e(688), ts.e(700)]).then((() => ts(67710)))])) : await Promise.all([ts.e(672).then((() => ts(67715))), ts.e(671).then((() => ts(67723)))]), this._shadersLoaded = !0
      }
      isReady(ss, Cs) {
        if (!this._shadersLoaded) return !1;
        const ts = ss.qH();
        if (ts && ts.disableDepthWrite) return !1;
        if (function(ss) {
            return ss._isGaussianSplatting || "GaussianSplattingMesh" === (Cs = ss.getClassName()) || "GaussianSplattingStream" === Cs;
            var Cs
          }(ss.getMesh())) return !1;
        const ks = [],
          os = [ys.m.PositionKind],
          Es = ss.getMesh();
        Es.isVerticesDataPresent(ys.m.NormalKind) && (ks.push("#define HAS_NORMAL_ATTRIBUTE"), os.push(ys.m.NormalKind));
        let Ps = !1,
          Os = !1;
        if (ts) {
          let ss = !1;
          if (ts.needAlphaTestingForMesh(Es) && ts.getAlphaTestTexture() && (ks.push("#define ALPHATEST"), ks.push(`#define ALPHATEST_UV${ts.getAlphaTestTexture().coordinatesIndex+1}`), ss = !0), (ts.bumpTexture || ts.normalTexture || ts.geometryNormalTexture) && Ns.e.BumpTextureEnabled) {
            const Cs = ts.bumpTexture || ts.normalTexture || ts.geometryNormalTexture;
            ks.push("#define BUMP"), ks.push(`#define BUMP_UV${Cs.coordinatesIndex+1}`), ss = !0
          }
          if (this._enableReflectivity) {
            let Cs = !1;
            if ("PBRMetallicRoughnessMaterial" === ts.getClassName()) ts.metallicRoughnessTexture && (ks.push("#define ORMTEXTURE"), ks.push(`#define REFLECTIVITY_UV${ts.metallicRoughnessTexture.coordinatesIndex+1}`), ks.push("#define METALLICWORKFLOW"), ss = !0, Cs = !0), null != ts.metallic && (ks.push("#define METALLIC"), ks.push("#define METALLICWORKFLOW"), Cs = !0), null != ts.roughness && (ks.push("#define ROUGHNESS"), ks.push("#define METALLICWORKFLOW"), Cs = !0), Cs && (ts.baseTexture && (ks.push("#define ALBEDOTEXTURE"), ks.push(`#define ALBEDO_UV${ts.baseTexture.coordinatesIndex+1}`), ts.baseTexture.gammaSpace && ks.push("#define GAMMAALBEDO"), ss = !0), ts.baseColor && ks.push("#define ALBEDOCOLOR"));
            else if ("PBRSpecularGlossinessMaterial" === ts.getClassName()) ts.specularGlossinessTexture ? (ks.push("#define SPECULARGLOSSINESSTEXTURE"), ks.push(`#define REFLECTIVITY_UV${ts.specularGlossinessTexture.coordinatesIndex+1}`), ss = !0, ts.specularGlossinessTexture.gammaSpace && ks.push("#define GAMMAREFLECTIVITYTEXTURE")) : ts.specularColor && ks.push("#define REFLECTIVITYCOLOR"), null != ts.glossiness && ks.push("#define GLOSSINESS");
            else if ("PBRMaterial" === ts.getClassName()) ts.metallicTexture && (ks.push("#define ORMTEXTURE"), ks.push(`#define REFLECTIVITY_UV${ts.metallicTexture.coordinatesIndex+1}`), ks.push("#define METALLICWORKFLOW"), ss = !0, Cs = !0), null != ts.metallic && (ks.push("#define METALLIC"), ks.push("#define METALLICWORKFLOW"), Cs = !0), null != ts.roughness && (ks.push("#define ROUGHNESS"), ks.push("#define METALLICWORKFLOW"), Cs = !0), Cs ? (ts.albedoTexture && (ks.push("#define ALBEDOTEXTURE"), ks.push(`#define ALBEDO_UV${ts.albedoTexture.coordinatesIndex+1}`), ts.albedoTexture.gammaSpace && ks.push("#define GAMMAALBEDO"), ss = !0), ts.albedoColor && ks.push("#define ALBEDOCOLOR")) : (ts.reflectivityTexture ? (ks.push("#define SPECULARGLOSSINESSTEXTURE"), ks.push(`#define REFLECTIVITY_UV${ts.reflectivityTexture.coordinatesIndex+1}`), ts.reflectivityTexture.gammaSpace && ks.push("#define GAMMAREFLECTIVITYTEXTURE"), ss = !0) : ts.reflectivityColor && ks.push("#define REFLECTIVITYCOLOR"), null != ts.microSurface && ks.push("#define GLOSSINESS"));
            else if ("StandardMaterial" === ts.getClassName()) ts.specularTexture && (ks.push("#define REFLECTIVITYTEXTURE"), ks.push(`#define REFLECTIVITY_UV${ts.specularTexture.coordinatesIndex+1}`), ts.specularTexture.gammaSpace && ks.push("#define GAMMAREFLECTIVITYTEXTURE"), ss = !0), ts.specularColor && ks.push("#define REFLECTIVITYCOLOR");
            else if ("OpenPBRMaterial" === ts.getClassName()) {
              const Cs = ts;
              ks.push("#define METALLIC"), ks.push("#define ROUGHNESS"), Cs._useRoughnessFromMetallicTextureGreen && Cs.baseMetalnessTexture ? (ks.push("#define ORMTEXTURE"), ks.push(`#define REFLECTIVITY_UV${Cs.baseMetalnessTexture.coordinatesIndex+1}`), ss = !0) : Cs.baseMetalnessTexture ? (ks.push("#define METALLIC_TEXTURE"), ks.push(`#define METALLIC_UV${Cs.baseMetalnessTexture.coordinatesIndex+1}`), ss = !0) : Cs.specularRoughnessTexture && (ks.push("#define ROUGHNESS_TEXTURE"), ks.push(`#define ROUGHNESS_UV${Cs.specularRoughnessTexture.coordinatesIndex+1}`), ss = !0), Cs.baseColorTexture && (ks.push("#define ALBEDOTEXTURE"), ks.push(`#define ALBEDO_UV${Cs.baseColorTexture.coordinatesIndex+1}`), Cs.baseColorTexture.gammaSpace && ks.push("#define GAMMAALBEDO"), ss = !0), Cs.baseColor && ks.push("#define ALBEDOCOLOR")
            }
          }
          if (this._enableIrradiance && this.generateIrradianceWithScatterMask && (ks.push("#define IRRADIANCE_SCATTER_MASK"), "OpenPBRMaterial" === ts.getClassName())) {
            const Cs = ts;
            Cs.subsurfaceWeight > 0 && Cs.subsurfaceWeightTexture && (ks.push("#define SUBSURFACE_WEIGHT"), ks.push(`#define SUBSURFACEWEIGHT_UV${Cs.subsurfaceWeightTexture.coordinatesIndex+1}`), ss = !0), Cs.transmissionWeight > 0 && Cs.transmissionWeightTexture && (ks.push("#define TRANSMISSION_WEIGHT"), ks.push(`#define TRANSMISSIONWEIGHT_UV${Cs.transmissionWeightTexture.coordinatesIndex+1}`), ss = !0)
          }
          ss && (ks.push("#define NEED_UV"), Es.isVerticesDataPresent(ys.m.UVKind) && (os.push(ys.m.UVKind), ks.push("#define UV1"), Ps = !0), Es.isVerticesDataPresent(ys.m.UV2Kind) && (os.push(ys.m.UV2Kind), ks.push("#define UV2"), Os = !0))
        }
        if (this._enableDepth && (ks.push("#define DEPTH"), ks.push("#define DEPTH_INDEX " + this._depthIndex)), this._enableNormal && (ks.push("#define NORMAL"), ks.push("#define NORMAL_INDEX " + this._normalIndex)), this._enablePosition && (ks.push("#define POSITION"), ks.push("#define POSITION_INDEX " + this._positionIndex)), this._enableVelocity && (ks.push("#define VELOCITY"), ks.push("#define VELOCITY_INDEX " + this._velocityIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(Es) && ks.push("#define BONES_VELOCITY_ENABLED")), this._enableVelocityLinear && (ks.push("#define VELOCITY_LINEAR"), ks.push("#define VELOCITY_LINEAR_INDEX " + this._velocityLinearIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(Es) && ks.push("#define BONES_VELOCITY_ENABLED")), this._enableReflectivity && (ks.push("#define REFLECTIVITY"), ks.push("#define REFLECTIVITY_INDEX " + this._reflectivityIndex)), this._enableScreenspaceDepth && -1 !== this._screenspaceDepthIndex && (ks.push("#define SCREENSPACE_DEPTH_INDEX " + this._screenspaceDepthIndex), ks.push("#define SCREENSPACE_DEPTH")), this._enableIrradiance && -1 !== this._irradianceIndex) {
          ks.push("#define IRRADIANCE_INDEX " + this._irradianceIndex), ks.push("#define IRRADIANCE");
          const ss = this._scene;
          if (ss.environmentTexture) {
            const Cs = {};
            let os = !1,
              Es = 0;
            "OpenPBRMaterial" !== ts.getClassName() && "StandardMaterial" !== ts.getClassName() && "PBRMetallicRoughnessMaterial" !== ts.getClassName() && "PBRSpecularGlossinessMaterial" !== ts.getClassName() && "PBRMaterial" !== ts.getClassName() || (os = !!ts.realtimeFiltering, Es = ts.realtimeFilteringQuality || 0), (0, sC.O)(ss, ss.environmentTexture, Cs, os, Es, !0);
            for (const ss in Cs) Cs[ss] && ks.push("#define " + ss);
            Cs.USEIRRADIANCEMAP || ks.push("#define SPHERICAL_HARMONICS");
            const Ps = ss.postProcessRenderPipelineManager.supportedPipelines.find((ss => "IBLShadowsRenderPipeline" === ss.getClassName()));
            if (Ps) {
              const ss = Ps;
              ss._getAccumulatedTexture() && (ks.push("#define IBL_SHADOW_TEXTURE"), ss.coloredShadows && ks.push("#define COLORED_IBL_SHADOWS"))
            }
          }
        }
        this._enableObjectId && (ks.push("#define OBJECT_ID"), ks.push("#define OBJECT_ID_INDEX " + this._objectIdIndex)), this._enableMeshBlendTag && (ks.push("#define MESH_BLEND_TAG"), ks.push("#define MESH_BLEND_TAG_INDEX " + this._meshBlendTagIndex)), this.generateNormalsInWorldSpace && ks.push("#define NORMAL_WORLDSPACE"), this._normalsAreUnsigned && ks.push("#define ENCODE_NORMAL"), Es.useBones && Es.computeBonesUsingShaders && Es.skeleton ? (os.push(ys.m.MatricesIndicesKind), os.push(ys.m.MatricesWeightsKind), Es.numBoneInfluencers > 4 && (os.push(ys.m.MatricesIndicesExtraKind), os.push(ys.m.MatricesWeightsExtraKind)), ks.push("#define NUM_BONE_INFLUENCERS " + Es.numBoneInfluencers), ks.push("#define BONETEXTURE " + Es.skeleton.isUsingTextureForMatrices), ks.push("#define BonesPerMesh " + (Es.skeleton.bones.length + 1))) : (ks.push("#define NUM_BONE_INFLUENCERS 0"), ks.push("#define BONETEXTURE false"), ks.push("#define BonesPerMesh 0"));
        const zs = Es.morphTargetManager ? (0, sC.G)(Es.morphTargetManager, ks, os, Es, !0, !0, !1, Ps, Os, !1) : 0;
        Cs && (ks.push("#define INSTANCES"), (0, sC.jb)(os, this._enableVelocity || this._enableVelocityLinear), ss.getRenderingMesh().hasThinInstances && ks.push("#define THIN_INSTANCES")), this._linkedWithPrePass ? ks.push("#define SCENE_MRT_COUNT " + this._attachmentsFromPrePass.length) : ks.push("#define SCENE_MRT_COUNT " + this._multiRenderTarget.textures.length), (0, DC.j)(ts, this._scene, ks);
        const hs = this._scene.zH(),
          ps = ss._getDrawWrapper(void 0, !0),
          xs = ps.defines,
          Ds = ks.join("\n");
        return xs !== Ds && ps.setEffect(hs.createEffect("geometry", {
          attributes: os,
          uniformsNames: iC,
          samplers: WC,
          defines: Ds,
          onCompiled: null,
          fallbacks: null,
          onError: null,
          uniformBuffersNames: ["Scene"],
          indexParameters: {
            buffersCount: this._multiRenderTarget.textures.length - 1,
            maxSimultaneousMorphTargets: zs
          },
          shaderLanguage: this.shaderLanguage
        }, hs), Ds), ps.effect.isReady()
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
          this._scene.zH().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null
        }
        this._multiRenderTarget?.renderTarget && this.fT.zH()._currentRenderTarget === this._multiRenderTarget.renderTarget && this.fT.zH().unBindFramebuffer(this._multiRenderTarget?.renderTarget), this.getGBuffer().dispose()
      }
      _assignRenderTargetIndices() {
        const ss = [],
          Cs = [];
        let ts = 0;
        return this._enableDepth && (this._depthIndex = ts, ts++, ss.push("gBuffer_Depth"), Cs.push(this._textureTypesAndFormats[rC.DEPTH_TEXTURE_TYPE])), this._enableNormal && (this._normalIndex = ts, ts++, ss.push("gBuffer_Normal"), Cs.push(this._textureTypesAndFormats[rC.NORMAL_TEXTURE_TYPE])), this._enablePosition && (this._positionIndex = ts, ts++, ss.push("gBuffer_Position"), Cs.push(this._textureTypesAndFormats[rC.POSITION_TEXTURE_TYPE])), this._enableVelocity && (this._velocityIndex = ts, ts++, ss.push("gBuffer_Velocity"), Cs.push(this._textureTypesAndFormats[rC.VELOCITY_TEXTURE_TYPE])), this._enableVelocityLinear && (this._velocityLinearIndex = ts, ts++, ss.push("gBuffer_VelocityLinear"), Cs.push(this._textureTypesAndFormats[rC.VELOCITY_LINEAR_TEXTURE_TYPE])), this._enableReflectivity && (this._reflectivityIndex = ts, ts++, ss.push("gBuffer_Reflectivity"), Cs.push(this._textureTypesAndFormats[rC.REFLECTIVITY_TEXTURE_TYPE])), this._enableScreenspaceDepth && (this._screenspaceDepthIndex = ts, ts++, ss.push("gBuffer_ScreenspaceDepth"), Cs.push(this._textureTypesAndFormats[rC.SCREENSPACE_DEPTH_TEXTURE_TYPE])), this._enableIrradiance && (this._irradianceIndex = ts, ts++, ss.push("gBuffer_Irradiance"), Cs.push(this._textureTypesAndFormats[rC.IRRADIANCE_TEXTURE_TYPE])), this._enableObjectId && (this._objectIdIndex = ts, ts++, ss.push("gBuffer_ObjectId"), Cs.push({
          textureType: 0,
          textureFormat: 5,
          samplingMode: 1
        })), this._enableMeshBlendTag && (this._meshBlendTagIndex = ts, ts++, ss.push("gBuffer_MeshBlendTag"), Cs.push({
          textureType: 0,
          textureFormat: 8,
          samplingMode: 1
        })), [ts, ss, Cs]
      }
      _createRenderTargets() {
        const ss = this._scene.zH(),
          [Cs, ts, ks] = this._assignRenderTargetIndices(),
          os = Math.min(ss.getCaps().maxDrawBuffers ?? 1, 8);
        if (ss.getCaps().drawBuffersExtension && Cs > os) throw new Error(`GeometryBufferRenderer: ${Cs} color attachments were requested, but this engine supports at most ${os}`);
        let Ps = 0;
        ss._caps.textureFloat && ss._caps.textureFloatLinearFiltering ? Ps = 1 : ss._caps.textureHalfFloat && ss._caps.textureHalfFloatLinearFiltering && (Ps = 2);
        const Os = this._getRenderTargetDimensions(),
          zs = [],
          hs = [],
          ps = [];
        for (const Es of ks) Es ? (zs.push(Es.textureType), hs.push(Es.textureFormat), ps.push(Es.samplingMode ?? 2)) : (zs.push(Ps), hs.push(5), ps.push(2));
        if (this._normalsAreUnsigned = 11 === zs[rC.NORMAL_TEXTURE_TYPE] || 13 === zs[rC.NORMAL_TEXTURE_TYPE], this._multiRenderTarget = new RC("gBuffer", Os, Cs, this._scene, {
            generateMipMaps: !1,
            generateDepthTexture: !0,
            types: zs,
            formats: hs,
            samplingModes: ps,
            depthTextureFormat: this._depthFormat
          }, ts.concat("gBuffer_DepthBuffer")), !this.isSupported) return;
        this._multiRenderTarget.wrapU = Fs.f.CLAMP_ADDRESSMODE, this._multiRenderTarget.wrapV = Fs.f.CLAMP_ADDRESSMODE, this._multiRenderTarget.refreshRate = 1, this._multiRenderTarget.renderParticles = !1, this._multiRenderTarget.renderList = null;
        const xs = [!0],
          Ds = [!1],
          qs = [!0];
        for (let Es = 1; Es < Cs; ++Es) xs.push(!0), qs.push(!1), Ds.push(!0);
        const fs = ss.buildTextureLayout(xs),
          Hs = ss.buildTextureLayout(Ds),
          Ts = ss.buildTextureLayout(qs);
        this._multiRenderTarget.onClearObservable.add((ss => {
          const Cs = this.useSpecificClearForDepthTexture ? Hs : fs;
          ss.clearAttachments(this._clearColor, Cs, !0, !0, !0), this.useSpecificClearForDepthTexture && ss.clearAttachments(this._clearDepthColor, Ts, !0, !1, !1), ss.bindAttachments(fs)
        })), this._resizeObserver = ss.onResizeObservable.add((() => {
          this._multiRenderTarget && this._multiRenderTarget.resize(this._getRenderTargetDimensions())
        }));
        const Ms = ss => {
          const Cs = ss.getRenderingMesh(),
            ts = ss.getEffectiveMesh(),
            ks = this._scene,
            os = ks.zH(),
            Ps = ss.qH();
          if (!Ps) return;
          if (ts._internalAbstractMeshDataInfo._isActiveIntermediate = !1, (this._enableVelocity || this._enableVelocityLinear) && !this._previousTransformationMatrices[ts.uniqueId] && (this._previousTransformationMatrices[ts.uniqueId] = {
              OD: Us.b.Identity(),
              viewProjection: ks.getTransformMatrix()
            }, Cs.skeleton)) {
            const ss = Cs.skeleton.getTransformMatrices(Cs);
            this._previousBonesTransformationMatrices[Cs.uniqueId] = this._copyBonesTransformationMatrices(ss, new Float32Array(ss.length))
          }
          const Os = Cs._getInstancesRenderList(ss._id, !!ss.getReplacementMesh());
          if (Os.mustReturn) return;
          const zs = os.getCaps().instancedArrays && (null !== Os.visibleInstances[ss._id] || Cs.hasThinInstances),
            hs = ts.getWorldMatrix();
          if (this.isReady(ss, zs)) {
            const ps = ss._getDrawWrapper();
            if (!ps) return;
            const xs = ps.effect;
            let Ds;
            os.enableEffect(ps), zs || Cs._bind(ss, xs, Ps.fillMode), this._useUbo ? ((0, sC.q)(xs, this._scene.getSceneUniformBuffer()), this._scene.finalizeSceneUbo()) : (xs.setMatrix("viewProjection", ks.getTransformMatrix()), xs.setMatrix("view", ks.getViewMatrix()), this._scene.bindEyePosition(xs, "vEyePosition"));
            if (Cs._instanceDataStorage.isFrozen || !Ps.backFaceCulling && null === Ps.sideOrientation) Ds = Cs._effectiveSideOrientation;
            else {
              const ss = ts._getWorldMatrixDeterminant();
              Ds = Ps._getEffectiveOrientation(Cs), ss < 0 && (Ds = Ds === Es.e.ClockWiseSideOrientation ? Es.e.CounterClockWiseSideOrientation : Es.e.ClockWiseSideOrientation)
            }
            if (Ps._preBind(ps, Ds), Ps.needAlphaTestingForMesh(ts)) {
              const ss = Ps.getAlphaTestTexture();
              ss && (xs.setTexture("diffuseSampler", ss), xs.setMatrix("diffuseMatrix", ss.getTextureMatrix()), xs.setFloat("alphaCutOff", Ps.alphaCutOff ?? .4))
            }
            if ((Ps.bumpTexture || Ps.normalTexture || Ps.geometryNormalTexture) && ks.zH().getCaps().standardDerivatives && Ns.e.BumpTextureEnabled) {
              const ss = Ps.bumpTexture || Ps.normalTexture || Ps.geometryNormalTexture;
              xs.setFloat3("vBumpInfos", ss.coordinatesIndex, 1 / ss.level, Ps.parallaxScaleBias), xs.setMatrix("bumpMatrix", ss.getTextureMatrix()), xs.setTexture("bumpSampler", ss), xs.setFloat2("vTangentSpaceParams", Ps.invertNormalMapX ? -1 : 1, Ps.invertNormalMapY ? -1 : 1)
            }
            if (this._enableReflectivity)
              if ("PBRMetallicRoughnessMaterial" === Ps.getClassName()) null !== Ps.metallicRoughnessTexture && (xs.setTexture("reflectivitySampler", Ps.metallicRoughnessTexture), xs.setMatrix("reflectivityMatrix", Ps.metallicRoughnessTexture.getTextureMatrix())), null !== Ps.metallic && xs.setFloat("metallic", Ps.metallic), null !== Ps.roughness && xs.setFloat("glossiness", 1 - Ps.roughness), null !== Ps.baseTexture && (xs.setTexture("albedoSampler", Ps.baseTexture), xs.setMatrix("albedoMatrix", Ps.baseTexture.getTextureMatrix())), null !== Ps.baseColor && xs.setColor3("albedoColor", Ps.baseColor);
              else if ("PBRSpecularGlossinessMaterial" === Ps.getClassName()) null !== Ps.specularGlossinessTexture ? (xs.setTexture("reflectivitySampler", Ps.specularGlossinessTexture), xs.setMatrix("reflectivityMatrix", Ps.specularGlossinessTexture.getTextureMatrix())) : null !== Ps.specularColor && xs.setColor3("reflectivityColor", Ps.specularColor), null !== Ps.glossiness && xs.setFloat("glossiness", Ps.glossiness);
            else if ("PBRMaterial" === Ps.getClassName()) null !== Ps.metallicTexture && (xs.setTexture("reflectivitySampler", Ps.metallicTexture), xs.setMatrix("reflectivityMatrix", Ps.metallicTexture.getTextureMatrix())), null !== Ps.metallic && xs.setFloat("metallic", Ps.metallic), null !== Ps.roughness && xs.setFloat("glossiness", 1 - Ps.roughness), null !== Ps.roughness || null !== Ps.metallic || null !== Ps.metallicTexture ? (null !== Ps.albedoTexture && (xs.setTexture("albedoSampler", Ps.albedoTexture), xs.setMatrix("albedoMatrix", Ps.albedoTexture.getTextureMatrix())), null !== Ps.albedoColor && xs.setColor3("albedoColor", Ps.albedoColor)) : (null !== Ps.reflectivityTexture ? (xs.setTexture("reflectivitySampler", Ps.reflectivityTexture), xs.setMatrix("reflectivityMatrix", Ps.reflectivityTexture.getTextureMatrix())) : null !== Ps.reflectivityColor && xs.setColor3("reflectivityColor", Ps.reflectivityColor), null !== Ps.microSurface && xs.setFloat("glossiness", Ps.microSurface));
            else if ("StandardMaterial" === Ps.getClassName()) null !== Ps.specularTexture && (xs.setTexture("reflectivitySampler", Ps.specularTexture), xs.setMatrix("reflectivityMatrix", Ps.specularTexture.getTextureMatrix())), null !== Ps.specularColor && xs.setColor3("reflectivityColor", Ps.specularColor);
            else if ("OpenPBRMaterial" === Ps.getClassName()) {
              const ss = Ps;
              ss._useRoughnessFromMetallicTextureGreen && ss.baseMetalnessTexture ? (xs.setTexture("reflectivitySampler", ss.baseMetalnessTexture), xs.setMatrix("reflectivityMatrix", ss.baseMetalnessTexture.getTextureMatrix())) : ss.baseMetalnessTexture ? (xs.setTexture("metallicSampler", ss.baseMetalnessTexture), xs.setMatrix("metallicMatrix", ss.baseMetalnessTexture.getTextureMatrix())) : ss.specularRoughnessTexture && (xs.setTexture("roughnessSampler", ss.specularRoughnessTexture), xs.setMatrix("roughnessMatrix", ss.specularRoughnessTexture.getTextureMatrix())), xs.setFloat("metallic", ss.baseMetalness), xs.setFloat("glossiness", 1 - ss.specularRoughness), null !== ss.baseColorTexture && (xs.setTexture("albedoSampler", ss.baseColorTexture), xs.setMatrix("albedoMatrix", ss.baseColorTexture.getTextureMatrix())), null !== ss.baseColor && xs.setColor3("albedoColor", ss.baseColor)
            }
            if (this._enableIrradiance && ks.environmentTexture) {
              const ss = ks.environmentTexture,
                Cs = ks.postProcessRenderPipelineManager.supportedPipelines.find((ss => "IBLShadowsRenderPipeline" === ss.getClassName()));
              if (Cs) {
                const ss = Cs._getAccumulatedTexture();
                ss && (xs.setTexture("iblShadowSampler", ss), xs.setFloat2("shadowTextureSize", ss.getSize().width, ss.getSize().height))
              }
              if (xs.setMatrix("reflectionMatrix", ss.getReflectionTextureMatrix()), xs.setFloat2("vReflectionInfos", ss.level * ks.iblIntensity, 0), xs.setTexture("reflectionSampler", ss), ss.irradianceTexture && (xs.setTexture("irradianceSampler", ss.irradianceTexture), ss.irradianceTexture._dominantDirection && xs.setVector3("vReflectionDominantDirection", ss.irradianceTexture._dominantDirection)), ss.sphericalPolynomial) {
                const Cs = ss.sphericalPolynomial;
                if (Cs.preScaledHarmonics) {
                  const ss = Cs.preScaledHarmonics;
                  xs.setVector3("vSphericalL00", ss.l00), xs.setVector3("vSphericalL1_1", ss.l1_1), xs.setVector3("vSphericalL10", ss.l10), xs.setVector3("vSphericalL11", ss.l11), xs.setVector3("vSphericalL2_2", ss.l2_2), xs.setVector3("vSphericalL2_1", ss.l2_1), xs.setVector3("vSphericalL20", ss.l20), xs.setVector3("vSphericalL21", ss.l21), xs.setVector3("vSphericalL22", ss.l22)
                } else xs.setFloat3("vSphericalX", Cs.x.x, Cs.x.y, Cs.x.z), xs.setFloat3("vSphericalY", Cs.y.x, Cs.y.y, Cs.y.z), xs.setFloat3("vSphericalZ", Cs.z.x, Cs.z.y, Cs.z.z), xs.setFloat3("vSphericalXX_ZZ", Cs.xx.x - Cs.zz.x, Cs.xx.y - Cs.zz.y, Cs.xx.z - Cs.zz.z), xs.setFloat3("vSphericalYY_ZZ", Cs.yy.x - Cs.zz.x, Cs.yy.y - Cs.zz.y, Cs.yy.z - Cs.zz.z), xs.setFloat3("vSphericalZZ", Cs.zz.x, Cs.zz.y, Cs.zz.z), xs.setFloat3("vSphericalXY", Cs.xy.x, Cs.xy.y, Cs.xy.z), xs.setFloat3("vSphericalYZ", Cs.yz.x, Cs.yz.y, Cs.yz.z), xs.setFloat3("vSphericalZX", Cs.zx.x, Cs.zx.y, Cs.zx.z)
              }
              if (this.generateIrradianceWithScatterMask && "OpenPBRMaterial" === Ps.getClassName()) {
                const ss = Ps;
                xs.setFloat("vSubsurfaceWeight", ss.subsurfaceWeight), ss.subsurfaceWeightTexture && (xs.setTexture("subsurfaceWeightSampler", ss.subsurfaceWeightTexture), xs.setMatrix("subsurfaceWeightMatrix", ss.subsurfaceWeightTexture.getTextureMatrix())), xs.setFloat("vTransmissionWeight", ss.transmissionWeight), ss.transmissionWeightTexture && (xs.setTexture("transmissionWeightSampler", ss.transmissionWeightTexture), xs.setMatrix("transmissionWeightMatrix", ss.transmissionWeightTexture.getTextureMatrix())), xs.setFloat("vTransmissionScatterAnisotropy", ss.transmissionScatterAnisotropy), xs.setFloat("vSubsurfaceScatterAnisotropy", ss.subsurfaceScatterAnisotropy)
              }
            }
            if ((0, DC.e)(xs, Ps, this._scene), Cs.useBones && Cs.computeBonesUsingShaders && Cs.skeleton) {
              const ss = Cs.skeleton;
              if (ss.isUsingTextureForMatrices && xs.getUniformIndex("boneTextureInfo") > -1) {
                const ts = ss.getTransformMatrixTexture(Cs);
                xs.setTexture("boneSampler", ts), xs.setFloat2("boneTextureInfo", ss._textureWidth, ss._textureHeight)
              } else xs.setMatrices("mBones", Cs.skeleton.getTransformMatrices(Cs));
              (this._enableVelocity || this._enableVelocityLinear) && xs.setMatrices("mPreviousBones", this._previousBonesTransformationMatrices[Cs.uniqueId])
            }
            if ((0, sC.p)(Cs, xs), Cs.morphTargetManager && Cs.morphTargetManager.isUsingTextureForTargets && Cs.morphTargetManager._bind(xs), (this._enableVelocity || this._enableVelocityLinear) && (xs.setMatrix("previousWorld", this._previousTransformationMatrices[ts.uniqueId].OD), xs.setMatrix("previousViewProjection", this._previousTransformationMatrices[ts.uniqueId].viewProjection)), this._enableObjectId) {
              let ss = Cs.uniqueId;
              if (this.objectIdProvider) ss = (0, HC.l)(Cs, this.objectIdProvider);
              else if (ss > 16777215) throw new Error(`Invalid geometry object ID ${ss} for mesh "${Cs.name}". Object IDs must be integers between 0 and 0xFFFFFF.`);
              xs.setFloat("objectId", ss)
            }
            if (this._enableMeshBlendTag) {
              const ss = this.meshBlendTagProvider ? (0, HC.h)(Cs, this.meshBlendTagProvider) : Cs.meshBlendingTag;
              xs.setInt("meshBlendTag", ss)
            }
            zs && Cs.hasThinInstances && xs.setMatrix("world", hs), Cs._processRendering(ts, ss, xs, Ps.fillMode, Os, zs, ((ss, Cs) => {
              ss || xs.setMatrix("world", Cs)
            }))
          }(this._enableVelocity || this._enableVelocityLinear) && (this._previousTransformationMatrices[ts.uniqueId].OD = hs.clone(), this._previousTransformationMatrices[ts.uniqueId].viewProjection = this._scene.getTransformMatrix().clone(), Cs.skeleton && this._copyBonesTransformationMatrices(Cs.skeleton.getTransformMatrices(Cs), this._previousBonesTransformationMatrices[ts.uniqueId]))
        };
        this._multiRenderTarget.customIsReadyFunction = (Cs, ts, ks) => {
          if ((ks || 0 === ts) && Cs.sK)
            for (let os = 0; os < Cs.sK.length; ++os) {
              const ts = Cs.sK[os],
                ks = ts.qH(),
                Es = ts.getRenderingMesh();
              if (!ks) continue;
              const Ps = Es._getInstancesRenderList(ts._id, !!ts.getReplacementMesh()),
                Os = ss.getCaps().instancedArrays && (null !== Ps.visibleInstances[ts._id] || Es.hasThinInstances);
              if (!this.isReady(ts, Os)) return !1
            }
          return !0
        }, this._multiRenderTarget.customRenderFunction = (Cs, ts, ks, os) => {
          let Es;
          if (this._linkedWithPrePass) {
            if (!this._prePassRenderer.enabled) return;
            this._scene.zH().bindAttachments(this._attachmentsFromPrePass)
          }
          if (os.length) {
            for (ss.setColorWrite(!1), Es = 0; Es < os.length; Es++) Ms(os.data[Es]);
            ss.setColorWrite(!0)
          }
          for (Es = 0; Es < Cs.length; Es++) Ms(Cs.data[Es]);
          for (ss.setDepthWrite(!1), Es = 0; Es < ts.length; Es++) Ms(ts.data[Es]);
          if (this.renderTransparentMeshes)
            for (Es = 0; Es < ks.length; Es++) Ms(ks.data[Es]);
          ss.setDepthWrite(!0)
        }
      }
      _getRenderTargetDimensions() {
        if ("object" === typeof this._ratioOrDimensions) return {
          width: Math.max(1, Math.floor(this._ratioOrDimensions.width)),
          height: Math.max(1, Math.floor(this._ratioOrDimensions.height))
        };
        const ss = this._scene.zH();
        return {
          width: Math.max(1, Math.floor(ss.getRenderWidth() * this._ratioOrDimensions)),
          height: Math.max(1, Math.floor(ss.getRenderHeight() * this._ratioOrDimensions))
        }
      }
      _copyBonesTransformationMatrices(ss, Cs) {
        for (let ts = 0; ts < ss.length; ts++) Cs[ts] = ss[ts];
        return Cs
      }
    }
    rC.ForceGLSL = !1, rC.DEPTH_TEXTURE_TYPE = 0, rC.NORMAL_TEXTURE_TYPE = 1, rC.POSITION_TEXTURE_TYPE = 2, rC.VELOCITY_TEXTURE_TYPE = 3, rC.REFLECTIVITY_TEXTURE_TYPE = 4, rC.SCREENSPACE_DEPTH_TEXTURE_TYPE = 5, rC.VELOCITY_LINEAR_TEXTURE_TYPE = 6, rC.IRRADIANCE_TEXTURE_TYPE = 7, rC.OBJECT_ID_TEXTURE_TYPE = 8, rC.MESH_BLEND_TAG_TEXTURE_TYPE = 9, rC._SceneComponentInitialization = ss => {
      throw (0, XC.j)("GeometryBufferRendererSceneComponent")
    };
    var ZC = ts(40220);
    const QC = {
      effect: null,
      subMesh: null
    };

    function JC(ss) {
      if ("number" === typeof ss) return 1;
      if (ss instanceof Us.n) return 2;
      if (ss instanceof Us.r || ss instanceof Is.c) return 3;
      if (ss instanceof Us.u || ss instanceof Is.f) return 4;
      throw new Error("Unsupported OpenPBR property type.")
    }
    class IC {
      populateVectorFromLinkedProperties(ss) {
        const Cs = JC(ss);
        for (const ts in this.linkedProperties) {
          const ss = this.linkedProperties[ts],
            ks = ss.numComponents;
          if (Cs < ks || ss.targetUniformComponentOffset > Cs - ks) return void(1 == ks ? Gs.e.Error(`Float property ${ss.name} has an offset that is too large.`) : Gs.e.Error(`Vector${ks} property ${ss.name} won't fit in Vector${Cs} or has an offset that is too large.`));
          "number" === typeof ss.value ? IC._tmpArray[ss.targetUniformComponentOffset] = ss.value : ss.value.toArray(IC._tmpArray, ss.targetUniformComponentOffset)
        }
        ss.Vx(IC._tmpArray)
      }
      constructor(ss, Cs) {
        this.linkedProperties = {}, this.firstLinkedKey = "", this.name = ss, this.numComponents = Cs
      }
    }
    IC._tmpArray = [0, 0, 0, 0];
    class YC {
      constructor(ss, Cs, ts, ks) {
        let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          Es = arguments.length > 5 ? arguments[5] : void 0;
        this.targetUniformComponentNum = 4, this.targetUniformComponentOffset = 0, this.name = ss, this.targetUniformName = ts, this.defaultValue = Cs, this.value = Cs, this.targetUniformComponentNum = ks, this.targetUniformComponentOffset = os, this.requiredDefine = Es
      }
      get numComponents() {
        return "number" === typeof this.defaultValue ? 1 : JC(this.defaultValue)
      }
    }
    class dC {
      get samplerName() {
        return this.samplerPrefix + "Sampler"
      }
      get samplerInfoName() {
        return "v" + this.samplerPrefix.charAt(0).toUpperCase() + this.samplerPrefix.slice(1) + "Infos"
      }
      get samplerMatrixName() {
        return this.samplerPrefix + "Matrix"
      }
      constructor(ss, Cs, ts) {
        this.value = null, this.samplerPrefix = "", this.textureDefine = "", this.name = ss, this.samplerPrefix = Cs, this.textureDefine = ts
      }
    }
    class eC extends((0, MC.d)((0, TC.b)(Ws.e))) {}
    class NC extends(function(ss) {
      return class extends ss {
        constructor() {
          super(...arguments), this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1
        }
      }
    }(eC)) {}
    class mC extends((0, Ys.d)(NC)) {
      constructor(ss) {
        super(ss), this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.LIGHTCOUNT = 0, this.VERTEXCOLOR = !1, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.VERTEXALPHA = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHA_FROM_BASE_COLOR_TEXTURE = !1, this.ALPHATESTVALUE = "0.5", this.PREMULTIPLYALPHA = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.LODBASEDMICROSFURACE = !0, this.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = !1, this.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.SPECULAR_WEIGHT_IN_ALPHA = !1, this.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = !1, this.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = !1, this.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.USE_GLTF_STYLE_ANISOTROPY = !1, this.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = !1, this.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = !1, this.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = !1, this.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = !1, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.FUZZENVIRONMENTBRDF = !1, this.NORMAL = !1, this.TANGENT = !1, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.ANISOTROPIC = !1, this.ANISOTROPIC_OPENPBR = !0, this.ANISOTROPIC_BASE = !1, this.ANISOTROPIC_COAT = !1, this.FUZZ_IBL_SAMPLES = 6, this.REFRACTION_HIGH_QUALITY_BLUR = !1, this.FUZZ = !1, this.THIN_FILM = !1, this.IRIDESCENCE = !1, this.DISPERSION = !1, this.SCATTERING = !1, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !1, this.SSS_SAMPLE_COUNT = 16, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !1, this.TRANSMISSION_SLAB = !1, this.TRANSMISSION_SLAB_VOLUME = !1, this.SUBSURFACE_SLAB = !1, this.GEOMETRY_THIN_WALLED = !1, this.REFRACTED_BACKGROUND = !1, this.REFRACTED_LIGHTS = !1, this.REFRACTED_ENVIRONMENT = !1, this.REFRACTED_ENVIRONMENT_OPPOSITEZ = !1, this.REFRACTED_ENVIRONMENT_LOCAL_CUBE = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.BRDF_V_HEIGHT_CORRELATED = !0, this.MS_BRDF_ENERGY_CONSERVATION = !0, this.SPHERICAL_HARMONICS = !0, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !0, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 1, this.CONDUCTOR_SPECULAR_MODEL = 1, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.NORMALXYSCALE = !0
      }
    }
    class jC extends((0, wC.c)(es.b)) {}
    let st = (() => {
        var ss, Cs, ks, os, Ps, Os, zs, hs, ps, xs, Ds, qs, fs, Hs, Ts, Ms, ws, Xs, As, Ss, us, ns, vs, Bs, bs, cs, Ks, gs, Ws, is, rs, Zs, Ys, es, CC, tC, kC, oC, EC, PC, OC, zC, hC, pC, xC, TC, MC, wC, XC, AC, SC, uC, nC, vC, GC, aC, FC, BC, bC, cC, KC, RC, LC, gC, UC, yC, WC, iC, ZC, JC, eC, NC, st, Ct, tt, kt, ot, Et, Pt, Ot, zt, ht, pt, xt, Dt, qt, ft, Ht, Tt, Mt, wt, Xt, At, St, ut, nt, vt, lt, Vt, Gt, Ft, Bt, bt;
        let ct, Kt, Rt, Lt, gt, Ut, yt, Wt, it, rt, Zt, Qt, Jt, It, Yt, dt, et, Nt, mt, jt, sk, Ck, tk, kk, Ek, Pk, Ok, zk, hk, pk, xk, Dk, qk, fk, Hk, Tk, Mk, wk, Xk, Ak, Sk, uk, nk, vk, lk, Vk, Gk, ak, Fk, Bk, bk, ck, Kk, Rk, Lk, gk, Uk, yk, Wk, ik, rk, Zk, Qk, Jk, Ik, Yk, dk, ek, Nk, mk, jk, so, Co, to, ko, oo, Eo, Po, Oo, zo, ho, po, xo, Do, qo, fo, Ho, To, Mo, wo, Xo, Ao, So, uo, no, vo, Vo, Go, ao, Fo, Bo, bo, co, Ko, Ro, Lo = jC,
          go = [],
          Uo = [],
          yo = [],
          Wo = [],
          io = [],
          ro = [],
          Zo = [],
          Qo = [],
          Jo = [],
          Io = [],
          Yo = [],
          eo = [],
          No = [],
          mo = [],
          jo = [],
          sE = [],
          CE = [],
          tE = [],
          kE = [],
          oE = [],
          EE = [],
          PE = [],
          OE = [],
          zE = [],
          hE = [],
          pE = [],
          xE = [],
          DE = [],
          qE = [],
          fE = [],
          HE = [],
          TE = [],
          ME = [],
          wE = [],
          XE = [],
          AE = [],
          SE = [],
          uE = [],
          nE = [],
          vE = [],
          lE = [],
          VE = [],
          GE = [],
          aE = [],
          FE = [],
          BE = [],
          bE = [],
          cE = [],
          KE = [],
          RE = [],
          LE = [],
          gE = [],
          UE = [],
          yE = [],
          WE = [],
          iE = [],
          rE = [],
          ZE = [],
          QE = [],
          JE = [],
          IE = [],
          YE = [],
          dE = [],
          eE = [],
          NE = [],
          mE = [],
          jE = [],
          sP = [],
          CP = [],
          tP = [],
          kP = [],
          oP = [],
          EP = [],
          PP = [],
          OP = [],
          zP = [],
          hP = [],
          pP = [],
          xP = [],
          DP = [],
          qP = [],
          fP = [],
          HP = [],
          TP = [],
          MP = [],
          wP = [],
          XP = [],
          AP = [],
          SP = [],
          uP = [],
          nP = [],
          vP = [],
          lP = [],
          VP = [],
          GP = [],
          aP = [],
          FP = [],
          BP = [],
          bP = [],
          cP = [],
          KP = [],
          RP = [],
          LP = [],
          gP = [],
          UP = [],
          yP = [],
          WP = [],
          iP = [],
          rP = [],
          ZP = [],
          QP = [],
          JP = [],
          IP = [],
          YP = [],
          dP = [],
          eP = [],
          NP = [],
          mP = [],
          jP = [],
          sO = [],
          CO = [],
          tO = [],
          kO = [],
          oO = [],
          EO = [],
          PO = [],
          OO = [],
          zO = [],
          hO = [],
          pO = [],
          xO = [],
          DO = [],
          qO = [],
          fO = [],
          HO = [],
          TO = [],
          MO = [],
          wO = [],
          XO = [],
          AO = [],
          SO = [],
          uO = [],
          nO = [],
          vO = [],
          lO = [],
          VO = [],
          GO = [],
          aO = [],
          FO = [],
          BO = [],
          bO = [],
          cO = [],
          KO = [],
          RO = [],
          LO = [],
          gO = [],
          UO = [],
          yO = [],
          WO = [],
          iO = [],
          rO = [],
          ZO = [],
          QO = [],
          JO = [],
          IO = [],
          YO = [],
          dO = [],
          eO = [],
          NO = [],
          mO = [],
          jO = [],
          sz = [],
          Cz = [],
          tz = [],
          kz = [],
          oz = [],
          Ez = [],
          Pz = [],
          Oz = [],
          zz = [],
          hz = [],
          pz = [],
          xz = [],
          Dz = [],
          qz = [],
          fz = [],
          Hz = [],
          Tz = [],
          Mz = [],
          wz = [],
          Xz = [],
          Az = [],
          Sz = [],
          uz = [],
          nz = [],
          vz = [],
          lz = [],
          Vz = [],
          Gz = [],
          az = [],
          Fz = [],
          Bz = [],
          bz = [],
          cz = [],
          Kz = [];
        return ss = class extends Lo {
          get baseWeight() {
            return (0, ls.d)(this, Cs, "f")
          }
          set baseWeight(ss) {
            (0, ls.e)(this, Cs, ss, "f")
          }
          get baseWeightTexture() {
            return (0, ls.d)(this, ks, "f")
          }
          set baseWeightTexture(ss) {
            (0, ls.e)(this, ks, ss, "f")
          }
          get baseColor() {
            return (0, ls.d)(this, os, "f")
          }
          set baseColor(ss) {
            (0, ls.e)(this, os, ss, "f")
          }
          get baseColorTexture() {
            return (0, ls.d)(this, Ps, "f")
          }
          set baseColorTexture(ss) {
            (0, ls.e)(this, Ps, ss, "f")
          }
          get baseDiffuseRoughness() {
            return (0, ls.d)(this, Os, "f")
          }
          set baseDiffuseRoughness(ss) {
            (0, ls.e)(this, Os, ss, "f")
          }
          get baseDiffuseRoughnessTexture() {
            return (0, ls.d)(this, zs, "f")
          }
          set baseDiffuseRoughnessTexture(ss) {
            (0, ls.e)(this, zs, ss, "f")
          }
          get baseMetalness() {
            return (0, ls.d)(this, hs, "f")
          }
          set baseMetalness(ss) {
            (0, ls.e)(this, hs, ss, "f")
          }
          get baseMetalnessTexture() {
            return (0, ls.d)(this, ps, "f")
          }
          set baseMetalnessTexture(ss) {
            (0, ls.e)(this, ps, ss, "f")
          }
          get specularWeight() {
            return (0, ls.d)(this, xs, "f")
          }
          set specularWeight(ss) {
            (0, ls.e)(this, xs, ss, "f")
          }
          get specularWeightTexture() {
            return (0, ls.d)(this, Ds, "f")
          }
          set specularWeightTexture(ss) {
            (0, ls.e)(this, Ds, ss, "f")
          }
          get specularColor() {
            return (0, ls.d)(this, qs, "f")
          }
          set specularColor(ss) {
            (0, ls.e)(this, qs, ss, "f")
          }
          get specularColorTexture() {
            return (0, ls.d)(this, fs, "f")
          }
          set specularColorTexture(ss) {
            (0, ls.e)(this, fs, ss, "f")
          }
          get specularRoughness() {
            return (0, ls.d)(this, Hs, "f")
          }
          set specularRoughness(ss) {
            (0, ls.e)(this, Hs, ss, "f")
          }
          get specularRoughnessTexture() {
            return (0, ls.d)(this, Ts, "f")
          }
          set specularRoughnessTexture(ss) {
            (0, ls.e)(this, Ts, ss, "f")
          }
          get specularRoughnessAnisotropy() {
            return (0, ls.d)(this, Ms, "f")
          }
          set specularRoughnessAnisotropy(ss) {
            (0, ls.e)(this, Ms, ss, "f")
          }
          get specularRoughnessAnisotropyTexture() {
            return (0, ls.d)(this, ws, "f")
          }
          set specularRoughnessAnisotropyTexture(ss) {
            (0, ls.e)(this, ws, ss, "f")
          }
          get specularIor() {
            return (0, ls.d)(this, Xs, "f")
          }
          set specularIor(ss) {
            (0, ls.e)(this, Xs, ss, "f")
          }
          get transmissionWeight() {
            return (0, ls.d)(this, As, "f")
          }
          set transmissionWeight(ss) {
            (0, ls.e)(this, As, ss, "f")
          }
          get transmissionWeightTexture() {
            return (0, ls.d)(this, Ss, "f")
          }
          set transmissionWeightTexture(ss) {
            (0, ls.e)(this, Ss, ss, "f")
          }
          get transmissionColor() {
            return (0, ls.d)(this, us, "f")
          }
          set transmissionColor(ss) {
            (0, ls.e)(this, us, ss, "f")
          }
          get transmissionColorTexture() {
            return (0, ls.d)(this, ns, "f")
          }
          set transmissionColorTexture(ss) {
            (0, ls.e)(this, ns, ss, "f")
          }
          get transmissionDepth() {
            return (0, ls.d)(this, vs, "f")
          }
          set transmissionDepth(ss) {
            (0, ls.e)(this, vs, ss, "f")
          }
          get transmissionDepthTexture() {
            return (0, ls.d)(this, Bs, "f")
          }
          set transmissionDepthTexture(ss) {
            (0, ls.e)(this, Bs, ss, "f")
          }
          get transmissionScatter() {
            return (0, ls.d)(this, bs, "f")
          }
          set transmissionScatter(ss) {
            (0, ls.e)(this, bs, ss, "f")
          }
          get transmissionScatterTexture() {
            return (0, ls.d)(this, cs, "f")
          }
          set transmissionScatterTexture(ss) {
            (0, ls.e)(this, cs, ss, "f")
          }
          get transmissionScatterAnisotropy() {
            return (0, ls.d)(this, Ks, "f")
          }
          set transmissionScatterAnisotropy(ss) {
            (0, ls.e)(this, Ks, ss, "f")
          }
          get transmissionDispersionScale() {
            return (0, ls.d)(this, gs, "f")
          }
          set transmissionDispersionScale(ss) {
            (0, ls.e)(this, gs, ss, "f")
          }
          get transmissionDispersionScaleTexture() {
            return (0, ls.d)(this, Ws, "f")
          }
          set transmissionDispersionScaleTexture(ss) {
            (0, ls.e)(this, Ws, ss, "f")
          }
          get transmissionDispersionAbbeNumber() {
            return (0, ls.d)(this, is, "f")
          }
          set transmissionDispersionAbbeNumber(ss) {
            (0, ls.e)(this, is, ss, "f")
          }
          get subsurfaceWeight() {
            return (0, ls.d)(this, rs, "f")
          }
          set subsurfaceWeight(ss) {
            (0, ls.e)(this, rs, ss, "f")
          }
          get subsurfaceWeightTexture() {
            return (0, ls.d)(this, Zs, "f")
          }
          set subsurfaceWeightTexture(ss) {
            (0, ls.e)(this, Zs, ss, "f")
          }
          get subsurfaceColor() {
            return (0, ls.d)(this, Ys, "f")
          }
          set subsurfaceColor(ss) {
            (0, ls.e)(this, Ys, ss, "f")
          }
          get subsurfaceColorTexture() {
            return (0, ls.d)(this, es, "f")
          }
          set subsurfaceColorTexture(ss) {
            (0, ls.e)(this, es, ss, "f")
          }
          get subsurfaceRadius() {
            return (0, ls.d)(this, CC, "f")
          }
          set subsurfaceRadius(ss) {
            (0, ls.e)(this, CC, ss, "f")
          }
          get subsurfaceRadiusScale() {
            return (0, ls.d)(this, tC, "f")
          }
          set subsurfaceRadiusScale(ss) {
            (0, ls.e)(this, tC, ss, "f")
          }
          get subsurfaceRadiusScaleTexture() {
            return (0, ls.d)(this, kC, "f")
          }
          set subsurfaceRadiusScaleTexture(ss) {
            (0, ls.e)(this, kC, ss, "f")
          }
          get subsurfaceScatterAnisotropy() {
            return (0, ls.d)(this, oC, "f")
          }
          set subsurfaceScatterAnisotropy(ss) {
            (0, ls.e)(this, oC, ss, "f")
          }
          get coatWeight() {
            return (0, ls.d)(this, EC, "f")
          }
          set coatWeight(ss) {
            (0, ls.e)(this, EC, ss, "f")
          }
          get coatWeightTexture() {
            return (0, ls.d)(this, PC, "f")
          }
          set coatWeightTexture(ss) {
            (0, ls.e)(this, PC, ss, "f")
          }
          get coatColor() {
            return (0, ls.d)(this, OC, "f")
          }
          set coatColor(ss) {
            (0, ls.e)(this, OC, ss, "f")
          }
          get coatColorTexture() {
            return (0, ls.d)(this, zC, "f")
          }
          set coatColorTexture(ss) {
            (0, ls.e)(this, zC, ss, "f")
          }
          get coatRoughness() {
            return (0, ls.d)(this, hC, "f")
          }
          set coatRoughness(ss) {
            (0, ls.e)(this, hC, ss, "f")
          }
          get coatRoughnessTexture() {
            return (0, ls.d)(this, pC, "f")
          }
          set coatRoughnessTexture(ss) {
            (0, ls.e)(this, pC, ss, "f")
          }
          get coatRoughnessAnisotropy() {
            return (0, ls.d)(this, xC, "f")
          }
          set coatRoughnessAnisotropy(ss) {
            (0, ls.e)(this, xC, ss, "f")
          }
          get coatRoughnessAnisotropyTexture() {
            return (0, ls.d)(this, TC, "f")
          }
          set coatRoughnessAnisotropyTexture(ss) {
            (0, ls.e)(this, TC, ss, "f")
          }
          get coatIor() {
            return (0, ls.d)(this, MC, "f")
          }
          set coatIor(ss) {
            (0, ls.e)(this, MC, ss, "f")
          }
          get coatDarkening() {
            return (0, ls.d)(this, wC, "f")
          }
          set coatDarkening(ss) {
            (0, ls.e)(this, wC, ss, "f")
          }
          get coatDarkeningTexture() {
            return (0, ls.d)(this, XC, "f")
          }
          set coatDarkeningTexture(ss) {
            (0, ls.e)(this, XC, ss, "f")
          }
          get fuzzWeight() {
            return (0, ls.d)(this, AC, "f")
          }
          set fuzzWeight(ss) {
            (0, ls.e)(this, AC, ss, "f")
          }
          get fuzzWeightTexture() {
            return (0, ls.d)(this, SC, "f")
          }
          set fuzzWeightTexture(ss) {
            (0, ls.e)(this, SC, ss, "f")
          }
          get fuzzColor() {
            return (0, ls.d)(this, uC, "f")
          }
          set fuzzColor(ss) {
            (0, ls.e)(this, uC, ss, "f")
          }
          get fuzzColorTexture() {
            return (0, ls.d)(this, nC, "f")
          }
          set fuzzColorTexture(ss) {
            (0, ls.e)(this, nC, ss, "f")
          }
          get fuzzRoughness() {
            return (0, ls.d)(this, vC, "f")
          }
          set fuzzRoughness(ss) {
            (0, ls.e)(this, vC, ss, "f")
          }
          get fuzzRoughnessTexture() {
            return (0, ls.d)(this, GC, "f")
          }
          set fuzzRoughnessTexture(ss) {
            (0, ls.e)(this, GC, ss, "f")
          }
          get geometryThinWalled() {
            return (0, ls.d)(this, aC, "f")
          }
          set geometryThinWalled(ss) {
            (0, ls.e)(this, aC, ss, "f")
          }
          get geometryNormalTexture() {
            return (0, ls.d)(this, FC, "f")
          }
          set geometryNormalTexture(ss) {
            (0, ls.e)(this, FC, ss, "f")
          }
          get geometryTangent() {
            return (0, ls.d)(this, BC, "f")
          }
          set geometryTangent(ss) {
            (0, ls.e)(this, BC, ss, "f")
          }
          get geometryTangentAngle() {
            return Math.atan2(this.geometryTangent.y, this.geometryTangent.x)
          }
          set geometryTangentAngle(ss) {
            this.geometryTangent = new Us.n(Math.cos(ss), Math.sin(ss))
          }
          get geometryTangentTexture() {
            return (0, ls.d)(this, bC, "f")
          }
          set geometryTangentTexture(ss) {
            (0, ls.e)(this, bC, ss, "f")
          }
          get geometryCoatNormalTexture() {
            return (0, ls.d)(this, cC, "f")
          }
          set geometryCoatNormalTexture(ss) {
            (0, ls.e)(this, cC, ss, "f")
          }
          get geometryCoatTangent() {
            return (0, ls.d)(this, KC, "f")
          }
          set geometryCoatTangent(ss) {
            (0, ls.e)(this, KC, ss, "f")
          }
          get geometryCoatTangentAngle() {
            return Math.atan2(this.geometryCoatTangent.y, this.geometryCoatTangent.x)
          }
          set geometryCoatTangentAngle(ss) {
            this.geometryCoatTangent = new Us.n(Math.cos(ss), Math.sin(ss))
          }
          get geometryCoatTangentTexture() {
            return (0, ls.d)(this, RC, "f")
          }
          set geometryCoatTangentTexture(ss) {
            (0, ls.e)(this, RC, ss, "f")
          }
          get geometryOpacity() {
            return (0, ls.d)(this, LC, "f")
          }
          set geometryOpacity(ss) {
            (0, ls.e)(this, LC, ss, "f")
          }
          get geometryOpacityTexture() {
            return (0, ls.d)(this, gC, "f")
          }
          set geometryOpacityTexture(ss) {
            (0, ls.e)(this, gC, ss, "f")
          }
          get geometryThickness() {
            return (0, ls.d)(this, UC, "f")
          }
          set geometryThickness(ss) {
            (0, ls.e)(this, UC, ss, "f")
          }
          get geometryThicknessTexture() {
            return (0, ls.d)(this, yC, "f")
          }
          set geometryThicknessTexture(ss) {
            (0, ls.e)(this, yC, ss, "f")
          }
          get emissionLuminance() {
            return (0, ls.d)(this, WC, "f")
          }
          set emissionLuminance(ss) {
            (0, ls.e)(this, WC, ss, "f")
          }
          get emissionColor() {
            return (0, ls.d)(this, iC, "f")
          }
          set emissionColor(ss) {
            (0, ls.e)(this, iC, ss, "f")
          }
          get emissionColorTexture() {
            return (0, ls.d)(this, ZC, "f")
          }
          set emissionColorTexture(ss) {
            (0, ls.e)(this, ZC, ss, "f")
          }
          get thinFilmWeight() {
            return (0, ls.d)(this, JC, "f")
          }
          set thinFilmWeight(ss) {
            (0, ls.e)(this, JC, ss, "f")
          }
          get thinFilmWeightTexture() {
            return (0, ls.d)(this, eC, "f")
          }
          set thinFilmWeightTexture(ss) {
            (0, ls.e)(this, eC, ss, "f")
          }
          get thinFilmThickness() {
            return (0, ls.d)(this, NC, "f")
          }
          set thinFilmThickness(ss) {
            (0, ls.e)(this, NC, ss, "f")
          }
          get thinFilmThicknessMin() {
            return (0, ls.d)(this, st, "f")
          }
          set thinFilmThicknessMin(ss) {
            (0, ls.e)(this, st, ss, "f")
          }
          get thinFilmThicknessTexture() {
            return (0, ls.d)(this, Ct, "f")
          }
          set thinFilmThicknessTexture(ss) {
            (0, ls.e)(this, Ct, ss, "f")
          }
          get thinFilmIor() {
            return (0, ls.d)(this, tt, "f")
          }
          set thinFilmIor(ss) {
            (0, ls.e)(this, tt, ss, "f")
          }
          get ambientOcclusionTexture() {
            return (0, ls.d)(this, kt, "f")
          }
          set ambientOcclusionTexture(ss) {
            (0, ls.e)(this, kt, ss, "f")
          }
          get sssQuality() {
            return this._sssQuality
          }
          set sssQuality(ss) {
            this._sssQuality !== ss && (this._sssQuality = ss, this.FEs(1))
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
            return (0, ls.d)(this, ot, "f")
          }
          set directIntensity(ss) {
            (0, ls.e)(this, ot, ss, "f")
          }
          get environmentIntensity() {
            return (0, ls.d)(this, Et, "f")
          }
          set environmentIntensity(ss) {
            (0, ls.e)(this, Et, ss, "f")
          }
          get useSpecularWeightFromTextureAlpha() {
            return (0, ls.d)(this, Pt, "f")
          }
          set useSpecularWeightFromTextureAlpha(ss) {
            (0, ls.e)(this, Pt, ss, "f")
          }
          get forceAlphaTest() {
            return (0, ls.d)(this, Ot, "f")
          }
          set forceAlphaTest(ss) {
            (0, ls.e)(this, Ot, ss, "f")
          }
          get alphaCutOff() {
            return (0, ls.d)(this, zt, "f")
          }
          set alphaCutOff(ss) {
            (0, ls.e)(this, zt, ss, "f")
          }
          get useAmbientOcclusionFromMetallicTextureRed() {
            return (0, ls.d)(this, ht, "f")
          }
          set useAmbientOcclusionFromMetallicTextureRed(ss) {
            (0, ls.e)(this, ht, ss, "f")
          }
          get useAmbientInGrayScale() {
            return (0, ls.d)(this, pt, "f")
          }
          set useAmbientInGrayScale(ss) {
            (0, ls.e)(this, pt, ss, "f")
          }
          get hasTransparency() {
            return this.subsurfaceWeight > 0 || this.transmissionWeight > 0
          }
          get hasScattering() {
            return this.transmissionWeight > 0 && this.transmissionDepth > 0 && !this.transmissionScatter.equals(Is.c.BlackReadOnly) || this.subsurfaceWeight > 0
          }
          get usePhysicalLightFalloff() {
            return this._lightFalloff === Es.e.LIGHTFALLOFF_PHYSICAL
          }
          set usePhysicalLightFalloff(ss) {
            ss !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = ss ? Es.e.LIGHTFALLOFF_PHYSICAL : Es.e.LIGHTFALLOFF_STANDARD)
          }
          get useGLTFLightFalloff() {
            return this._lightFalloff === Es.e.LIGHTFALLOFF_GLTF
          }
          set useGLTFLightFalloff(ss) {
            ss !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = ss ? Es.e.LIGHTFALLOFF_GLTF : Es.e.LIGHTFALLOFF_STANDARD)
          }
          get useObjectSpaceNormalMap() {
            return (0, ls.d)(this, xt, "f")
          }
          set useObjectSpaceNormalMap(ss) {
            (0, ls.e)(this, xt, ss, "f")
          }
          get useParallax() {
            return (0, ls.d)(this, Dt, "f")
          }
          set useParallax(ss) {
            (0, ls.e)(this, Dt, ss, "f")
          }
          get useParallaxOcclusion() {
            return (0, ls.d)(this, qt, "f")
          }
          set useParallaxOcclusion(ss) {
            (0, ls.e)(this, qt, ss, "f")
          }
          get parallaxScaleBias() {
            return (0, ls.d)(this, ft, "f")
          }
          set parallaxScaleBias(ss) {
            (0, ls.e)(this, ft, ss, "f")
          }
          get disableLighting() {
            return (0, ls.d)(this, Ht, "f")
          }
          set disableLighting(ss) {
            (0, ls.e)(this, Ht, ss, "f")
          }
          get forceIrradianceInFragment() {
            return (0, ls.d)(this, Tt, "f")
          }
          set forceIrradianceInFragment(ss) {
            (0, ls.e)(this, Tt, ss, "f")
          }
          get maxSimultaneousLights() {
            return (0, ls.d)(this, Mt, "f")
          }
          set maxSimultaneousLights(ss) {
            (0, ls.e)(this, Mt, ss, "f")
          }
          get invertNormalMapX() {
            return (0, ls.d)(this, wt, "f")
          }
          set invertNormalMapX(ss) {
            (0, ls.e)(this, wt, ss, "f")
          }
          get invertNormalMapY() {
            return (0, ls.d)(this, Xt, "f")
          }
          set invertNormalMapY(ss) {
            (0, ls.e)(this, Xt, ss, "f")
          }
          get twoSidedLighting() {
            return (0, ls.d)(this, At, "f")
          }
          set twoSidedLighting(ss) {
            (0, ls.e)(this, At, ss, "f")
          }
          get useAlphaFresnel() {
            return (0, ls.d)(this, St, "f")
          }
          set useAlphaFresnel(ss) {
            (0, ls.e)(this, St, ss, "f")
          }
          get useLinearAlphaFresnel() {
            return (0, ls.d)(this, ut, "f")
          }
          set useLinearAlphaFresnel(ss) {
            (0, ls.e)(this, ut, ss, "f")
          }
          get environmentBRDFTexture() {
            return (0, ls.d)(this, nt, "f")
          }
          set environmentBRDFTexture(ss) {
            (0, ls.e)(this, nt, ss, "f")
          }
          get forceNormalForward() {
            return (0, ls.d)(this, vt, "f")
          }
          set forceNormalForward(ss) {
            (0, ls.e)(this, vt, ss, "f")
          }
          get enableSpecularAntiAliasing() {
            return (0, ls.d)(this, lt, "f")
          }
          set enableSpecularAntiAliasing(ss) {
            (0, ls.e)(this, lt, ss, "f")
          }
          get useHorizonOcclusion() {
            return (0, ls.d)(this, Vt, "f")
          }
          set useHorizonOcclusion(ss) {
            (0, ls.e)(this, Vt, ss, "f")
          }
          get useRadianceOcclusion() {
            return (0, ls.d)(this, Gt, "f")
          }
          set useRadianceOcclusion(ss) {
            (0, ls.e)(this, Gt, ss, "f")
          }
          get unlit() {
            return (0, ls.d)(this, Ft, "f")
          }
          set unlit(ss) {
            (0, ls.e)(this, Ft, ss, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, ls.d)(this, Bt, "f")
          }
          set applyDecalMapAfterDetailMap(ss) {
            (0, ls.e)(this, Bt, ss, "f")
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
            this._refractionHighQualityBlur !== ss && (this._refractionHighQualityBlur = ss, this.FEs(1))
          }
          get realTimeFiltering() {
            return this._realTimeFiltering
          }
          set realTimeFiltering(ss) {
            this._realTimeFiltering = ss, this.FEs(1)
          }
          get realTimeFilteringQuality() {
            return this._realTimeFilteringQuality
          }
          set realTimeFilteringQuality(ss) {
            this._realTimeFilteringQuality = ss, this.FEs(1)
          }
          get fuzzSampleNumber() {
            return this._fuzzSampleNumber
          }
          set fuzzSampleNumber(ss) {
            this._fuzzSampleNumber = ss, this.FEs(1)
          }
          get canRenderToMRT() {
            return !0
          }
          get debugMode() {
            return (0, ls.d)(this, bt, "f")
          }
          set debugMode(ss) {
            (0, ls.e)(this, bt, ss, "f")
          }
          constructor(ts, Vs) {
            super(ts, Vs, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || ss.ForceGLSL), Cs.set(this, ((0, ls.k)(this, go), (0, ls.k)(this, Uo, void 0))), this._baseWeight = ((0, ls.k)(this, yo), new YC("base_weight", 1, "vBaseWeight", 1)), ks.set(this, (0, ls.k)(this, Wo, void 0)), this._baseWeightTexture = ((0, ls.k)(this, io), new dC("base_weight", "baseWeight", "BASE_WEIGHT")), os.set(this, (0, ls.k)(this, ro, void 0)), this._baseColor = ((0, ls.k)(this, Zo), new YC("base_color", Is.c.White(), "vBaseColor", 4)), Ps.set(this, (0, ls.k)(this, Qo, void 0)), this._baseColorTexture = ((0, ls.k)(this, Jo), new dC("base_color", "baseColor", "BASE_COLOR")), Os.set(this, (0, ls.k)(this, Io, void 0)), this._baseDiffuseRoughness = ((0, ls.k)(this, Yo), new YC("base_diffuse_roughness", 0, "vBaseDiffuseRoughness", 1)), zs.set(this, (0, ls.k)(this, eo, void 0)), this._baseDiffuseRoughnessTexture = ((0, ls.k)(this, No), new dC("base_diffuse_roughness", "baseDiffuseRoughness", "BASE_DIFFUSE_ROUGHNESS")), hs.set(this, (0, ls.k)(this, mo, void 0)), this._baseMetalness = ((0, ls.k)(this, jo), new YC("base_metalness", 0, "vReflectanceInfo", 4, 0)), ps.set(this, (0, ls.k)(this, sE, void 0)), this._baseMetalnessTexture = ((0, ls.k)(this, CE), new dC("base_metalness", "baseMetalness", "BASE_METALNESS")), xs.set(this, (0, ls.k)(this, tE, void 0)), this._specularWeight = ((0, ls.k)(this, kE), new YC("specular_weight", 1, "vReflectanceInfo", 4, 3)), Ds.set(this, (0, ls.k)(this, oE, void 0)), this._specularWeightTexture = ((0, ls.k)(this, EE), new dC("specular_weight", "specularWeight", "SPECULAR_WEIGHT")), qs.set(this, (0, ls.k)(this, PE, void 0)), this._specularColor = ((0, ls.k)(this, OE), new YC("specular_color", Is.c.White(), "vSpecularColor", 4)), fs.set(this, (0, ls.k)(this, zE, void 0)), this._specularColorTexture = ((0, ls.k)(this, hE), new dC("specular_color", "specularColor", "SPECULAR_COLOR")), Hs.set(this, (0, ls.k)(this, pE, void 0)), this._specularRoughness = ((0, ls.k)(this, xE), new YC("specular_roughness", .3, "vReflectanceInfo", 4, 1)), Ts.set(this, (0, ls.k)(this, DE, void 0)), this._specularRoughnessTexture = ((0, ls.k)(this, qE), new dC("specular_roughness", "specularRoughness", "SPECULAR_ROUGHNESS")), Ms.set(this, (0, ls.k)(this, fE, void 0)), this._specularRoughnessAnisotropy = ((0, ls.k)(this, HE), new YC("specular_roughness_anisotropy", 0, "vSpecularAnisotropy", 3, 2)), ws.set(this, (0, ls.k)(this, TE, void 0)), this._specularRoughnessAnisotropyTexture = ((0, ls.k)(this, ME), new dC("specular_roughness_anisotropy", "specularRoughnessAnisotropy", "SPECULAR_ROUGHNESS_ANISOTROPY")), Xs.set(this, (0, ls.k)(this, wE, void 0)), this._specularIor = ((0, ls.k)(this, XE), new YC("specular_ior", 1.5, "vReflectanceInfo", 4, 2)), As.set(this, (0, ls.k)(this, AE, void 0)), this._transmissionWeight = ((0, ls.k)(this, SE), new YC("transmission_weight", 0, "vTransmissionWeight", 1)), Ss.set(this, (0, ls.k)(this, uE, void 0)), this._transmissionWeightTexture = ((0, ls.k)(this, nE), new dC("transmission_weight", "transmissionWeight", "TRANSMISSION_WEIGHT")), us.set(this, (0, ls.k)(this, vE, void 0)), this._transmissionColor = ((0, ls.k)(this, lE), new YC("transmission_color", Is.c.White(), "vTransmissionColor", 3, 0)), ns.set(this, (0, ls.k)(this, VE, void 0)), this._transmissionColorTexture = ((0, ls.k)(this, GE), new dC("transmission_color", "transmissionColor", "TRANSMISSION_COLOR")), vs.set(this, (0, ls.k)(this, aE, void 0)), this._transmissionDepth = ((0, ls.k)(this, FE), new YC("transmission_depth", 0, "vTransmissionDepth", 1, 0)), Bs.set(this, (0, ls.k)(this, BE, void 0)), this._transmissionDepthTexture = ((0, ls.k)(this, bE), new dC("transmission_depth", "transmissionDepth", "TRANSMISSION_DEPTH")), bs.set(this, (0, ls.k)(this, cE, void 0)), this._transmissionScatter = ((0, ls.k)(this, KE), new YC("transmission_scatter", Is.c.Black(), "vTransmissionScatter", 3, 0)), cs.set(this, (0, ls.k)(this, RE, void 0)), this._transmissionScatterTexture = ((0, ls.k)(this, LE), new dC("transmission_scatter", "transmissionScatter", "TRANSMISSION_SCATTER")), Ks.set(this, (0, ls.k)(this, gE, void 0)), this._transmissionScatterAnisotropy = ((0, ls.k)(this, UE), new YC("transmission_scatter_anisotropy", 0, "vTransmissionScatterAnisotropy", 1, 0)), gs.set(this, (0, ls.k)(this, yE, void 0)), this._transmissionDispersionScale = ((0, ls.k)(this, WE), new YC("transmission_dispersion_scale", 0, "vTransmissionDispersionScale", 1, 0)), Ws.set(this, (0, ls.k)(this, iE, void 0)), this._transmissionDispersionScaleTexture = ((0, ls.k)(this, rE), new dC("transmission_dispersion_scale", "transmissionDispersionScale", "TRANSMISSION_DISPERSION_SCALE")), is.set(this, (0, ls.k)(this, ZE, void 0)), this._transmissionDispersionAbbeNumber = ((0, ls.k)(this, QE), new YC("transmission_dispersion_abbe_number", 20, "vTransmissionDispersionAbbeNumber", 1, 0)), rs.set(this, (0, ls.k)(this, JE, void 0)), this._subsurfaceWeight = ((0, ls.k)(this, IE), new YC("subsurface_weight", 0, "vSubsurfaceWeight", 1, 0, "SUBSURFACE_SLAB")), Zs.set(this, (0, ls.k)(this, YE, void 0)), this._subsurfaceWeightTexture = ((0, ls.k)(this, dE), new dC("subsurface_weight", "subsurfaceWeight", "SUBSURFACE_WEIGHT")), Ys.set(this, (0, ls.k)(this, eE, void 0)), this._subsurfaceColor = ((0, ls.k)(this, NE), new YC("subsurface_color", new Is.c(.8, .8, .8), "vSubsurfaceColor", 3, 0, "SUBSURFACE_SLAB")), es.set(this, (0, ls.k)(this, mE, void 0)), this._subsurfaceColorTexture = ((0, ls.k)(this, jE), new dC("subsurface_color", "subsurfaceColor", "SUBSURFACE_COLOR")), CC.set(this, (0, ls.k)(this, sP, void 0)), this._subsurfaceRadius = ((0, ls.k)(this, CP), new YC("subsurface_radius", .1, "vSubsurfaceRadius", 1, 0, "SUBSURFACE_SLAB")), tC.set(this, (0, ls.k)(this, tP, void 0)), this._subsurfaceRadiusScale = ((0, ls.k)(this, kP), new YC("subsurface_radius_scale", new Is.c(1, .5, .25), "vSubsurfaceRadiusScale", 3, 0, "SUBSURFACE_SLAB")), kC.set(this, (0, ls.k)(this, oP, void 0)), this._subsurfaceRadiusScaleTexture = ((0, ls.k)(this, EP), new dC("subsurface_radius_scale", "subsurfaceRadiusScale", "SUBSURFACE_RADIUS_SCALE")), oC.set(this, (0, ls.k)(this, PP, void 0)), this._subsurfaceScatterAnisotropy = ((0, ls.k)(this, OP), new YC("subsurface_scatter_anisotropy", 0, "vSubsurfaceScatterAnisotropy", 1, 0, "SUBSURFACE_SLAB")), EC.set(this, (0, ls.k)(this, zP, void 0)), this._coatWeight = ((0, ls.k)(this, hP), new YC("coat_weight", 0, "vCoatWeight", 1, 0)), PC.set(this, (0, ls.k)(this, pP, void 0)), this._coatWeightTexture = ((0, ls.k)(this, xP), new dC("coat_weight", "coatWeight", "COAT_WEIGHT")), OC.set(this, (0, ls.k)(this, DP, void 0)), this._coatColor = ((0, ls.k)(this, qP), new YC("coat_color", Is.c.White(), "vCoatColor", 3, 0)), zC.set(this, (0, ls.k)(this, fP, void 0)), this._coatColorTexture = ((0, ls.k)(this, HP), new dC("coat_color", "coatColor", "COAT_COLOR")), hC.set(this, (0, ls.k)(this, TP, void 0)), this._coatRoughness = ((0, ls.k)(this, MP), new YC("coat_roughness", 0, "vCoatRoughness", 1, 0)), pC.set(this, (0, ls.k)(this, wP, void 0)), this._coatRoughnessTexture = ((0, ls.k)(this, XP), new dC("coat_roughness", "coatRoughness", "COAT_ROUGHNESS")), xC.set(this, (0, ls.k)(this, AP, void 0)), this._coatRoughnessAnisotropy = ((0, ls.k)(this, SP), new YC("coat_roughness_anisotropy", 0, "vCoatRoughnessAnisotropy", 1)), TC.set(this, (0, ls.k)(this, uP, void 0)), this._coatRoughnessAnisotropyTexture = ((0, ls.k)(this, nP), new dC("coat_roughness_anisotropy", "coatRoughnessAnisotropy", "COAT_ROUGHNESS_ANISOTROPY")), MC.set(this, (0, ls.k)(this, vP, void 0)), this._coatIor = ((0, ls.k)(this, lP), new YC("coat_ior", 1.5, "vCoatIor", 1, 0)), wC.set(this, (0, ls.k)(this, VP, void 0)), this._coatDarkening = ((0, ls.k)(this, GP), new YC("coat_darkening", 1, "vCoatDarkening", 1, 0)), XC.set(this, (0, ls.k)(this, aP, void 0)), this._coatDarkeningTexture = ((0, ls.k)(this, FP), new dC("coat_darkening", "coatDarkening", "COAT_DARKENING")), this.useCoatRoughnessFromWeightTexture = !1, AC.set(this, (0, ls.k)(this, BP, void 0)), this._fuzzWeight = ((0, ls.k)(this, bP), new YC("fuzz_weight", 0, "vFuzzWeight", 1, 0)), SC.set(this, (0, ls.k)(this, cP, void 0)), this._fuzzWeightTexture = ((0, ls.k)(this, KP), new dC("fuzz_weight", "fuzzWeight", "FUZZ_WEIGHT")), uC.set(this, (0, ls.k)(this, RP, void 0)), this._fuzzColor = ((0, ls.k)(this, LP), new YC("fuzz_color", Is.c.White(), "vFuzzColor", 3, 0)), nC.set(this, (0, ls.k)(this, gP, void 0)), this._fuzzColorTexture = ((0, ls.k)(this, UP), new dC("fuzz_color", "fuzzColor", "FUZZ_COLOR")), vC.set(this, (0, ls.k)(this, yP, void 0)), this._fuzzRoughness = ((0, ls.k)(this, WP), new YC("fuzz_roughness", .5, "vFuzzRoughness", 1, 0)), GC.set(this, (0, ls.k)(this, iP, void 0)), this._fuzzRoughnessTexture = ((0, ls.k)(this, rP), new dC("fuzz_roughness", "fuzzRoughness", "FUZZ_ROUGHNESS")), aC.set(this, (0, ls.k)(this, ZP, void 0)), this._geometryThinWalled = ((0, ls.k)(this, QP), new YC("geometry_thin_walled", 0, "vGeometryThinWalled", 1, 0)), FC.set(this, (0, ls.k)(this, JP, void 0)), this._geometryNormalTexture = ((0, ls.k)(this, IP), new dC("geometry_normal", "geometryNormal", "GEOMETRY_NORMAL")), BC.set(this, (0, ls.k)(this, YP, void 0)), this._geometryTangent = ((0, ls.k)(this, dP), new YC("geometry_tangent", new Us.n(1, 0), "vSpecularAnisotropy", 3, 0)), bC.set(this, (0, ls.k)(this, eP, void 0)), this._geometryTangentTexture = ((0, ls.k)(this, NP), new dC("geometry_tangent", "geometryTangent", "GEOMETRY_TANGENT")), cC.set(this, (0, ls.k)(this, mP, void 0)), this._geometryCoatNormalTexture = ((0, ls.k)(this, jP), new dC("geometry_coat_normal", "geometryCoatNormal", "GEOMETRY_COAT_NORMAL")), KC.set(this, (0, ls.k)(this, sO, void 0)), this._geometryCoatTangent = ((0, ls.k)(this, CO), new YC("geometry_coat_tangent", new Us.n(1, 0), "vGeometryCoatTangent", 2, 0)), RC.set(this, (0, ls.k)(this, tO, void 0)), this._geometryCoatTangentTexture = ((0, ls.k)(this, kO), new dC("geometry_coat_tangent", "geometryCoatTangent", "GEOMETRY_COAT_TANGENT")), LC.set(this, (0, ls.k)(this, oO, void 0)), this._geometryOpacity = ((0, ls.k)(this, EO), new YC("geometry_opacity", 1, "vBaseColor", 4, 3)), gC.set(this, (0, ls.k)(this, PO, void 0)), this._geometryOpacityTexture = ((0, ls.k)(this, OO), new dC("geometry_opacity", "geometryOpacity", "GEOMETRY_OPACITY")), UC.set(this, (0, ls.k)(this, zO, void 0)), this._geometryThickness = ((0, ls.k)(this, hO), new YC("geometry_thickness", 0, "vGeometryThickness", 1, 0)), yC.set(this, (0, ls.k)(this, pO, void 0)), this._geometryThicknessTexture = ((0, ls.k)(this, xO), new dC("geometry_thickness", "geometryThickness", "GEOMETRY_THICKNESS")), WC.set(this, (0, ls.k)(this, DO, void 0)), this._emissionLuminance = ((0, ls.k)(this, qO), new YC("emission_luminance", 1, "vLightingIntensity", 4, 1)), iC.set(this, (0, ls.k)(this, fO, void 0)), this._emissionColor = ((0, ls.k)(this, HO), new YC("emission_color", Is.c.Black(), "vEmissionColor", 3)), ZC.set(this, (0, ls.k)(this, TO, void 0)), this._emissionColorTexture = ((0, ls.k)(this, MO), new dC("emission_color", "emissionColor", "EMISSION_COLOR")), JC.set(this, (0, ls.k)(this, wO, void 0)), this._thinFilmWeight = ((0, ls.k)(this, XO), new YC("thin_film_weight", 0, "vThinFilmWeight", 1, 0)), eC.set(this, (0, ls.k)(this, AO, void 0)), this._thinFilmWeightTexture = ((0, ls.k)(this, SO), new dC("thin_film_weight", "thinFilmWeight", "THIN_FILM_WEIGHT")), NC.set(this, (0, ls.k)(this, uO, void 0)), this._thinFilmThickness = ((0, ls.k)(this, nO), new YC("thin_film_thickness", .5, "vThinFilmThickness", 2, 0)), st.set(this, (0, ls.k)(this, vO, void 0)), this._thinFilmThicknessMin = ((0, ls.k)(this, lO), new YC("thin_film_thickness_min", 0, "vThinFilmThickness", 2, 1)), Ct.set(this, (0, ls.k)(this, VO, void 0)), this._thinFilmThicknessTexture = ((0, ls.k)(this, GO), new dC("thin_film_thickness", "thinFilmThickness", "THIN_FILM_THICKNESS")), tt.set(this, (0, ls.k)(this, aO, void 0)), this._thinFilmIor = ((0, ls.k)(this, FO), new YC("thin_film_ior", 1.4, "vThinFilmIor", 1, 0)), kt.set(this, (0, ls.k)(this, BO, void 0)), this._ambientOcclusionTexture = ((0, ls.k)(this, bO), new dC("ambient_occlusion", "ambientOcclusion", "AMBIENT_OCCLUSION")), this._sssQuality = ss.SSS_QUALITY_MEDIUM, this._sssIrradianceTexture = null, this._sssDepthTexture = null, this._uniformsList = {}, this._uniformsArray = [], this._samplersList = {}, this._samplerDefines = {}, ot.set(this, (0, ls.k)(this, cO, 1)), Et.set(this, ((0, ls.k)(this, KO), (0, ls.k)(this, RO, 1))), Pt.set(this, ((0, ls.k)(this, LO), (0, ls.k)(this, gO, !1))), Ot.set(this, ((0, ls.k)(this, UO), (0, ls.k)(this, yO, !1))), zt.set(this, ((0, ls.k)(this, WO), (0, ls.k)(this, iO, .4))), ht.set(this, ((0, ls.k)(this, rO), (0, ls.k)(this, ZO, !1))), pt.set(this, ((0, ls.k)(this, QO), (0, ls.k)(this, JO, !1))), xt.set(this, ((0, ls.k)(this, IO), (0, ls.k)(this, YO, !1))), Dt.set(this, ((0, ls.k)(this, dO), (0, ls.k)(this, eO, !1))), qt.set(this, ((0, ls.k)(this, NO), (0, ls.k)(this, mO, !1))), ft.set(this, ((0, ls.k)(this, jO), (0, ls.k)(this, sz, .05))), Ht.set(this, ((0, ls.k)(this, Cz), (0, ls.k)(this, tz, !1))), Tt.set(this, ((0, ls.k)(this, kz), (0, ls.k)(this, oz, !1))), Mt.set(this, ((0, ls.k)(this, Ez), (0, ls.k)(this, Pz, 4))), wt.set(this, ((0, ls.k)(this, Oz), (0, ls.k)(this, zz, !1))), Xt.set(this, ((0, ls.k)(this, hz), (0, ls.k)(this, pz, !1))), At.set(this, ((0, ls.k)(this, xz), (0, ls.k)(this, Dz, !1))), St.set(this, ((0, ls.k)(this, qz), (0, ls.k)(this, fz, !1))), ut.set(this, ((0, ls.k)(this, Hz), (0, ls.k)(this, Tz, !1))), nt.set(this, ((0, ls.k)(this, Mz), (0, ls.k)(this, wz, null))), vt.set(this, ((0, ls.k)(this, Xz), (0, ls.k)(this, Az, !1))), lt.set(this, ((0, ls.k)(this, Sz), (0, ls.k)(this, uz, !1))), Vt.set(this, ((0, ls.k)(this, nz), (0, ls.k)(this, vz, !0))), Gt.set(this, ((0, ls.k)(this, lz), (0, ls.k)(this, Vz, !0))), Ft.set(this, ((0, ls.k)(this, Gz), (0, ls.k)(this, az, !1))), Bt.set(this, ((0, ls.k)(this, Fz), (0, ls.k)(this, Bz, !1))), this._lightingInfos = ((0, ls.k)(this, bz), new Us.u(this.directIntensity, 1, this.environmentIntensity, 1)), this._radianceTexture = null, this._useSpecularWeightFromAlpha = !1, this._useSpecularWeightFromSpecularColorTexture = !1, this._useSpecularRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessFromGreenChannel = !1, this._useGltfStyleAnisotropy = !1, this._useFuzzRoughnessFromTextureAlpha = !1, this._useSubsurfaceWeightFromTextureAlpha = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromBaseColorTexture = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallicFromMetallicTextureBlue = !1, this._useThinFilmThicknessFromTextureGreen = !1, this._useGeometryThicknessFromGreenChannel = !1, this._lightFalloff = Es.e.LIGHTFALLOFF_PHYSICAL, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._environmentFuzzBRDFTexture = null, this._backgroundRefractionTexture = null, this._refractionHighQualityBlur = !0, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._fuzzSampleNumber = 4, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new as.d(16), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, bt.set(this, (0, ls.k)(this, cz, 0)), this.debugLimit = ((0, ls.k)(this, Kz), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this._transparencyMode = Es.e.MATERIAL_OPAQUE, this.JY() && !this.JY()?.zH().isWebGPU && this.JY().zH().LH < 2 && Gs.e.Error("OpenPBRMaterial: WebGL 2.0 or above is required for this material."), ss._noiseTextures[this.JY().uniqueId] || (ss._noiseTextures[this.JY().uniqueId] = new Fs.f(VC.h.GetAssetUrl("https://assets.babylonjs.com/core/blue_noise/blue_noise_rgb.png"), this.JY(), !1, !0, 1), this.JY().mY.addOnce((() => {
              ss._noiseTextures[this.JY().uniqueId]?.dispose(), delete ss._noiseTextures[this.JY().uniqueId]
            }))), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), Ns.e.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget && this._renderTargets.push(this._radianceTexture), Ns.e.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget && this._renderTargets.push(this._backgroundRefractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = Ls(this.JY()), this._environmentFuzzBRDFTexture = Rs(this.JY()), this.prePassConfiguration = new Qs.b, this._propertyList = {};
            for (const ss of Object.getOwnPropertyNames(this)) {
              const Cs = this[ss];
              Cs instanceof YC && (this._propertyList[ss] = Cs)
            }
            Object.keys(this._propertyList).forEach((ss => {
              const Cs = this._propertyList[ss];
              let ts = this._uniformsList[Cs.targetUniformName];
              ts ? ts.numComponents !== Cs.targetUniformComponentNum ? Gs.e.Error(`Uniform ${Cs.targetUniformName} already exists of size ${ts.numComponents}, but trying to set it to ${Cs.targetUniformComponentNum}.`) : ts.requiredDefine !== Cs.requiredDefine && (ts.requiredDefine = void 0) : (ts = new IC(Cs.targetUniformName, Cs.targetUniformComponentNum), ts.requiredDefine = Cs.requiredDefine, this._uniformsList[Cs.targetUniformName] = ts), "" === ts.firstLinkedKey && (ts.firstLinkedKey = Cs.name), ts.linkedProperties[Cs.name] = Cs
            })), this._uniformsArray = Object.values(this._uniformsList), this._samplersList = {};
            for (const ss of Object.getOwnPropertyNames(this)) {
              const Cs = this[ss];
              Cs instanceof dC && (this._samplersList[ss] = Cs)
            }
            for (const ss in this._samplersList) {
              const Cs = this._samplersList[ss].textureDefine;
              this._samplerDefines[Cs] = {
                type: "boolean",
                default: !1
              }, this._samplerDefines[Cs + "DIRECTUV"] = {
                type: "number",
                default: 0
              }, this._samplerDefines[Cs + "_GAMMA"] = {
                type: "boolean",
                default: !1
              }
            }
            this._baseWeight, this._baseWeightTexture, this._baseColor, this._baseColorTexture, this._baseDiffuseRoughness, this._baseDiffuseRoughnessTexture, this._baseMetalness, this._baseMetalnessTexture, this._specularWeight, this._specularWeightTexture, this._specularColor, this._specularColorTexture, this._specularRoughness, this._specularIor, this._specularRoughnessTexture, this._specularRoughnessAnisotropy, this._specularRoughnessAnisotropyTexture, this._transmissionWeight, this._transmissionWeightTexture, this._transmissionColor, this._transmissionColorTexture, this._transmissionDepth, this._transmissionDepthTexture, this._transmissionScatter, this._transmissionScatterTexture, this._transmissionScatterAnisotropy, this._transmissionDispersionScale, this._transmissionDispersionScaleTexture, this._transmissionDispersionAbbeNumber, this._subsurfaceWeight, this._subsurfaceWeightTexture, this._subsurfaceColor, this._subsurfaceColorTexture, this._subsurfaceRadius, this._subsurfaceRadiusScale, this._subsurfaceRadiusScaleTexture, this._subsurfaceScatterAnisotropy, this._coatWeight, this._coatWeightTexture, this._coatColor, this._coatColorTexture, this._coatRoughness, this._coatRoughnessTexture, this._coatRoughnessAnisotropy, this._coatRoughnessAnisotropyTexture, this._coatIor, this._coatDarkening, this._coatDarkeningTexture, this._fuzzWeight, this._fuzzWeightTexture, this._fuzzColor, this._fuzzColorTexture, this._fuzzRoughness, this._fuzzRoughnessTexture, this._geometryThinWalled, this._geometryNormalTexture, this._geometryTangent, this._geometryTangentTexture, this._geometryCoatNormalTexture, this._geometryCoatTangent, this._geometryCoatTangentTexture, this._geometryOpacity, this._geometryOpacityTexture, this._geometryThickness, this._geometryThicknessTexture, this._thinFilmWeight, this._thinFilmWeightTexture, this._thinFilmThickness, this._thinFilmThicknessMin, this._thinFilmThicknessTexture, this._thinFilmIor, this._emissionLuminance, this._emissionColor, this._emissionColorTexture, this._ambientOcclusionTexture
          }
          get hasRenderTargetTextures() {
            return !!(Ns.e.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget) || (!!(Ns.e.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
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
            return this._hasAlphaChannel() && this._transparencyMode !== Es.e.MATERIAL_OPAQUE && !this.geometryOpacityTexture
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
          clone(Cs) {
            let ts = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const os = lC.c.Clone((() => new ss(Cs, this.JY())), this, {
              cloneTexturesOnlyOnce: ts
            });
            return os.id = Cs, os.name = Cs, this.stencil.copyTo(os.stencil), this._clonePlugins(os, ks), os
          }
          serialize() {
            const ss = super.serialize();
            return ss.customType = "BABYLON.OpenPBRMaterial", ss
          }
          static Parse(Cs, ts, ks) {
            const os = lC.c.Parse((() => new ss(Cs.name, ts)), Cs, ts, ks);
            return Cs.stencil && os.stencil.parse(Cs.stencil, ts, ks), Es.e._ParsePlugins(Cs, os, ts, ks), os
          }
          forceCompilation(ss, Cs, ts) {
            const ks = {
              clipPlane: !1,
              useInstances: !1,
              ...ts
            };
            this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
            (() => {
              if (this._breakShaderLoadedCheck) return;
              const ts = new mC({
                  ...this._eventInfo.defineNames || {},
                  ...this._samplerDefines || {}
                }),
                os = this._prepareEffect(ss, ss, ts, void 0, void 0, ks.useInstances, ks.clipPlane);
              this._onEffectCreatedObservable && (QC.effect = os, QC.subMesh = null, this._onEffectCreatedObservable.notifyObservers(QC)), os.isReady() ? Cs && Cs(this) : os.onCompileObservable.add((() => {
                Cs && Cs(this)
              }))
            })()
          }
          isReadyForSubMesh(Cs, ts, ks) {
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const os = ts._drawWrapper;
            if (os.effect && this.isFrozen && os._wasPreviouslyReady && os._wasPreviouslyUsingInstances === ks) return !0;
            ts.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), ts.materialDefines = new mC({
              ...this._eventInfo.defineNames || {},
              ...this._samplerDefines || {}
            }));
            const Es = ts.materialDefines;
            if (this._isReadyForSubMesh(ts)) return !0;
            const Ps = this.JY(),
              Os = Ps.zH();
            if (Es._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, Ps.texturesEnabled)) {
              for (const ss in this._samplersList) {
                const Cs = this._samplersList[ss];
                if (Cs.value && !Cs.value.isReadyOrNotBlocking()) return !1
              }
              const Cs = this._getRadianceTexture();
              if (Cs && Ns.e.ReflectionTextureEnabled) {
                if (!Cs.isReadyOrNotBlocking()) return !1;
                if (Cs.irradianceTexture) {
                  if (!Cs.irradianceTexture.isReadyOrNotBlocking()) return !1
                } else if (!Cs.sphericalPolynomial && Cs.getInternalTexture()?._sphericalPolynomialPromise) return !1
              }
              if (this._environmentBRDFTexture && Ns.e.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1;
              if (this._environmentFuzzBRDFTexture && Ns.e.ReflectionTextureEnabled && !this._environmentFuzzBRDFTexture.isReady()) return !1;
              if (this._backgroundRefractionTexture && Ns.e.RefractionTextureEnabled && !this._backgroundRefractionTexture.isReadyOrNotBlocking()) return !1;
              if (ss._noiseTextures[Ps.uniqueId] && !ss._noiseTextures[Ps.uniqueId].isReady()) return !1;
              if (this._sssIrradianceTexture && this._sssDepthTexture) {
                if (!this._sssIrradianceTexture.isReady()) return !1;
                if (!this._sssDepthTexture.isReady()) return !1
              }
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = Es, this._eventInfo.subMesh = ts, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (Es._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
            if (Es.AREALIGHTUSED)
              for (let ss = 0; ss < Cs.lightSources.length; ss++)
                if (!Cs.lightSources[ss]._isReady()) return !1;
            if (Os.getCaps().standardDerivatives || Cs.isVerticesDataPresent(ys.m.NormalKind) || (Cs.createNormals(!0), Gs.e.Warn("OpenPBRMaterial: Normals have been created for the mesh: " + Cs.name)), !(0, sC.c)(Ps, Cs, this._maxSimultaneousLights, this._disableLighting)) return !1;
            const zs = ts.effect,
              hs = Es._areLightsDisposed,
              ps = this._prepareEffect(Cs, ts.getRenderingMesh(), Es, this.onCompiled, this.onError, ks, null);
            let xs = !1;
            if (ps)
              if (this._onEffectCreatedObservable && (QC.effect = ps, QC.subMesh = ts, this._onEffectCreatedObservable.notifyObservers(QC)), this.allowShaderHotSwapping && zs && !ps.isReady()) {
                if (Es.markAsUnprocessed(), xs = this.isFrozen, hs) return Es._areLightsDisposed = !0, !1
              } else Ps.resetCachedMaterial(), ts.setEffect(ps, Es, this._materialContext);
            return !(!ts.effect || !ts.effect.isReady()) && (Es._renderId = Ps.getRenderId(), os._wasPreviouslyReady = !xs, os._wasPreviouslyUsingInstances = !!ks, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const ss = this._uniformBuffer;
            ss.addUniform("vTangentSpaceParams", 2), ss.addUniform("vLightingIntensity", 4), ss.addUniform("pointSize", 1), ss.addUniform("vDebugMode", 2), ss.addUniform("renderTargetSize", 2), ss.addUniform("cameraInfo", 4), ss.addUniform("vTextureRepetitionHexTilingParams", 4), ss.addUniform("backgroundRefractionMatrix", 16), ss.addUniform("vBackgroundRefractionInfos", 3), (0, sC.fb)(ss, !0, !0, !0, !0, !0), Object.values(this._uniformsList).forEach((Cs => {
              ss.addUniform(Cs.name, Cs.numComponents)
            })), Object.values(this._samplersList).forEach((Cs => {
              ss.addUniform(Cs.samplerInfoName, 2), ss.addUniform(Cs.samplerMatrixName, 16)
            })), super.buildUniformLayout()
          }
          bindPropertiesForSubMesh(ss, Cs, ts, ks) {
            if (0 === this.geometryThickness) ss.updateFloat("vGeometryThickness", 0);
            else {
              ks.getRenderingMesh().getWorldMatrix().decompose(Us.j.pH[0]);
              const Cs = Math.max(Math.abs(Us.j.pH[0].x), Math.abs(Us.j.pH[0].y), Math.abs(Us.j.pH[0].z));
              ss.updateFloat("vGeometryThickness", this.geometryThickness * Cs)
            }
          }
          bindForSubMesh(Cs, ts, ks) {
            const os = this.JY(),
              Es = ks.materialDefines;
            if (!Es) return;
            const Ps = ks.effect;
            if (!Ps) return;
            this._activeEffect = Ps, ts.getMeshUniformBuffer().bindToEffect(Ps, "Mesh"), ts.transferToEffect(Cs);
            const Os = os.zH();
            this._uniformBuffer.bindToEffect(Ps, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, os, ts, Cs, this.isFrozen), HC.e.Bind(Os.currentRenderPassId, this._activeEffect, ts, Cs, this);
            const zs = os.activeCamera;
            zs ? this._uniformBuffer.updateFloat4("cameraInfo", zs.minZ, zs.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const hs = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", hs[0], hs[1], hs[2], hs[3]), this._eventInfo.subMesh = ks, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), Es.OBJECTSPACE_NORMALMAP && (Cs.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const ps = this._mustRebind(os, Ps, ks, ts.visibility),
              xs = Os._features.needToAlwaysBindUniformBuffers;
            (0, sC.d)(ts, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, qC.d)(this._activeEffect, this._vertexPullingMetadata);
            const Ds = this._uniformBuffer;
            if (ps) {
              this.bindViewProjection(Ps);
              const Cs = this._getRadianceTexture();
              if (!Ds.useUbo || !this.isFrozen || !Ds.isSync || ks._drawWrapper._forceRebindOnNextCall) {
                if (os.texturesEnabled) {
                  for (const ss in this._samplersList) {
                    const Cs = this._samplersList[ss];
                    Cs.value && (Ds.updateFloat2(Cs.samplerInfoName, Cs.value.coordinatesIndex, Cs.value.level), (0, sC.s)(Cs.value, Ds, Cs.samplerPrefix))
                  }(this.geometryNormalTexture || this.geometryCoatNormalTexture) && (os._mirroredCameraPosition ? Ds.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : Ds.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, sC.h)(os, Es, Ds, Is.c.White(), Cs, this.realTimeFiltering, !0, !0, !0, !0, !0)
                }
                this.pointsCloud && Ds.updateFloat("pointSize", this.pointSize);
                const ss = this._uniformsArray;
                for (let Cs = 0, ts = ss.length; Cs < ts; Cs++) {
                  const ts = ss[Cs];
                  (void 0 === ts.requiredDefine || Es[ts.requiredDefine]) && (4 === ts.numComponents ? (ts.populateVectorFromLinkedProperties(Us.j.Vector4[0]), Ds.updateVector4(ts.name, Us.j.Vector4[0])) : 3 === ts.numComponents ? (ts.populateVectorFromLinkedProperties(Us.j.pH[0]), Ds.updateVector3(ts.name, Us.j.pH[0])) : 2 === ts.numComponents ? (ts.populateVectorFromLinkedProperties(Us.j.Vector2[0]), Ds.updateFloat2(ts.name, Us.j.Vector2[0].x, Us.j.Vector2[0].y)) : 1 === ts.numComponents && Ds.updateFloat(ts.name, ts.linkedProperties[ts.firstLinkedKey].value))
                }
                this._lightingInfos.x = this.directIntensity, this._lightingInfos.y = this.emissionLuminance, this._lightingInfos.z = this.environmentIntensity * os.environmentIntensity, this._lightingInfos.w = 1, Ds.updateVector4("vLightingIntensity", this._lightingInfos), Ds.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
              }
              if (os.texturesEnabled) {
                for (const ss in this._samplersList) {
                  const Cs = this._samplersList[ss];
                  Cs.value && Ds.setTexture(Cs.samplerName, Cs.value)
                }
                if ((0, sC.l)(os, Es, Ds, Cs, this.realTimeFiltering), Es.ENVIRONMENTBRDF && Ds.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), Es.FUZZENVIRONMENTBRDF && Ds.setTexture("environmentFuzzBrdfSampler", this._environmentFuzzBRDFTexture), Es.REFRACTED_BACKGROUND && (Ds.setTexture("backgroundRefractionSampler", this._backgroundRefractionTexture), Ds.Hks("backgroundRefractionMatrix", this._backgroundRefractionTexture.getReflectionTextureMatrix()), Us.j.pH[1].set(Math.log2(this._backgroundRefractionTexture.getSize().width), 0, 0), Ds.updateVector3("vBackgroundRefractionInfos", Us.j.pH[1])), (Es.ANISOTROPIC || Es.FUZZ || Es.REFRACTED_BACKGROUND || Es.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && Ds.setTexture("blueNoiseSampler", ss._noiseTextures[this.JY().uniqueId]), Es.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && this.sssIrradianceTexture && this.sssDepthTexture) {
                  const ss = this.sssIrradianceTexture.getSize().width,
                    Cs = this.sssIrradianceTexture.getSize().height;
                  Ds.setTexture("sceneIrradianceSampler", this.sssIrradianceTexture), Ds.setTexture("sceneDepthSampler", this.sssDepthTexture), Ds.updateFloat2("renderTargetSize", ss, Cs)
                }
              }
              this.JY().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(ts) && this.JY().depthPeelingRenderer.bind(Ps), this._eventInfo.subMesh = ks, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, DC.e)(this._activeEffect, this, os), this.bindEyePosition(Ps)
            } else xs && (this._needToBindSceneUbo = !0);
            this.bindPropertiesForSubMesh(this._uniformBuffer, os, os.zH(), ks), !ps && this.isFrozen && !xs || !os.lightsEnabled || this._disableLighting || (0, sC.m)(os, ts, this._activeEffect, Es, this._maxSimultaneousLights), !ps && this.isFrozen || (this.bindView(Ps), (0, sC.e)(os, ts, this._activeEffect, !0), Es.NUM_MORPH_INFLUENCERS && (0, sC.p)(ts, this._activeEffect), Es.BAKED_VERTEX_ANIMATION_TEXTURE && ts.bakedVertexAnimationManager?.bind(Ps, Es.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, sC.n)(Es, this._activeEffect, os)), this._afterBind(ts, this._activeEffect, ks), Ds.update()
          }
          getAnimatables() {
            const ss = super.getAnimatables();
            for (const Cs in this._samplersList) {
              const ts = this._samplersList[Cs];
              ts.value && ts.value.animations && ts.value.animations.length > 0 && ss.push(ts.value)
            }
            return this._radianceTexture && this._radianceTexture.animations && this._radianceTexture.animations.length > 0 && ss.push(this._radianceTexture), ss
          }
          getActiveTextures() {
            const ss = super.getActiveTextures();
            for (const Cs in this._samplersList) {
              const ts = this._samplersList[Cs];
              ts.value && ss.push(ts.value)
            }
            return this._radianceTexture && ss.push(this._radianceTexture), ss
          }
          hasTexture(ss) {
            if (super.hasTexture(ss)) return !0;
            for (const Cs in this._samplersList) {
              if (this._samplersList[Cs].value === ss) return !0
            }
            return this._radianceTexture === ss
          }
          setPrePassRenderer() {
            return !1
          }
          dispose(ss, Cs) {
            if (this._breakShaderLoadedCheck = !0, Cs) {
              this._environmentBRDFTexture && this.JY().openPBREnvironmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._environmentFuzzBRDFTexture && this.JY().environmentFuzzBRDFTexture !== this._environmentFuzzBRDFTexture && this._environmentFuzzBRDFTexture.dispose(), this._backgroundRefractionTexture = null;
              for (const ss in this._samplersList) {
                const Cs = this._samplersList[ss];
                Cs.value?.dispose()
              }
              this._radianceTexture?.dispose()
            }
            this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(ss, Cs)
          }
          _getRadianceTexture() {
            return this._radianceTexture ? this._radianceTexture : this.JY().environmentTexture
          }
          _prepareEffect(Cs, ts, ks) {
            let os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              Ps = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Os = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
            if (this._prepareDefines(Cs, ts, ks, Ps, Os), !ks.isDirty) return null;
            ks.markAsProcessed();
            const zs = this.JY().zH(),
              hs = new ms.b;
            let ps = 0;
            ks.USESPHERICALINVERTEX && hs.addFallback(ps++, "USESPHERICALINVERTEX"), ks.FOG && hs.addFallback(ps, "FOG"), ks.SPECULARAA && hs.addFallback(ps, "SPECULARAA"), ks.POINTSIZE && hs.addFallback(ps, "POINTSIZE"), ks.LOGARITHMICDEPTH && hs.addFallback(ps, "LOGARITHMICDEPTH"), ks.PARALLAX && hs.addFallback(ps, "PARALLAX"), ks.PARALLAX_RHS && hs.addFallback(ps, "PARALLAX_RHS"), ks.PARALLAXOCCLUSION && hs.addFallback(ps++, "PARALLAXOCCLUSION"), ks.ENVIRONMENTBRDF && hs.addFallback(ps++, "ENVIRONMENTBRDF"), ks.TANGENT && hs.addFallback(ps++, "TANGENT"), ps = (0, sC.t)(ks, hs, this._maxSimultaneousLights, ps), ks.SPECULARTERM && hs.addFallback(ps++, "SPECULARTERM"), ks.USESPHERICALFROMREFLECTIONMAP && hs.addFallback(ps++, "USESPHERICALFROMREFLECTIONMAP"), ks.USEIRRADIANCEMAP && hs.addFallback(ps++, "USEIRRADIANCEMAP"), ks.NORMAL && hs.addFallback(ps++, "NORMAL"), ks.VERTEXCOLOR && hs.addFallback(ps++, "VERTEXCOLOR"), ks.MORPHTARGETS && hs.addFallback(ps++, "MORPHTARGETS"), ks.MULTIVIEW && hs.addFallback(0, "MULTIVIEW");
            const xs = [ys.m.PositionKind];
            ks.NORMAL && xs.push(ys.m.NormalKind), ks.TANGENT && xs.push(ys.m.TangentKind);
            for (let ss = 1; ss <= 6; ++ss) ks["UV" + ss] && xs.push(`uv${1===ss?"":ss}`);
            ks.VERTEXCOLOR && xs.push(ys.m.ColorKind), (0, sC.z)(xs, Cs, ks, hs), (0, sC.B)(xs, ks), (0, sC.E)(xs, Cs, ks), (0, sC.v)(xs, Cs, ks);
            let Ds = "openpbr";
            const qs = ["world", "view", "viewProjection", "projection", "vEyePosition", "inverseProjection", "renderTargetSize", "vLightsType", "visibility", "vFogInfos", "vFogColor", "pointSize", "mBones", "normalMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams", "backgroundRefractionMatrix", "vBackgroundRefractionInfos"];
            for (const ss in this._uniformsList) qs.push(ss);
            const fs = ["environmentBrdfSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
            ks.FUZZENVIRONMENTBRDF && fs.push("environmentFuzzBrdfSampler"), ks.REFRACTED_BACKGROUND && fs.push("backgroundRefractionSampler"), (ks.ANISOTROPIC || ks.FUZZ || ks.REFRACTED_BACKGROUND || ks.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && fs.push("blueNoiseSampler"), ks.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && (fs.push("sceneIrradianceSampler"), fs.push("sceneDepthSampler"));
            for (const ss in this._samplersList) {
              const Cs = this._samplersList[ss];
              fs.push(Cs.samplerName), qs.push(Cs.samplerInfoName), qs.push(Cs.samplerMatrixName)
            }(0, sC.hb)(qs, fs, !0);
            const Hs = ["Material", "Scene", "Mesh"],
              Ts = {
                maxSimultaneousLights: this._maxSimultaneousLights,
                maxSimultaneousMorphTargets: ks.NUM_MORPH_INFLUENCERS
              };
            if (this._eventInfo.fallbacks = hs, this._eventInfo.fallbackRank = ps, this._eventInfo.defines = ks, this._eventInfo.uniforms = qs, this._eventInfo.attributes = xs, this._eventInfo.samplers = fs, this._eventInfo.uniformBuffersNames = Hs, this._eventInfo.customCode = void 0, this._eventInfo.mesh = Cs, this._eventInfo.indexParameters = Ts, this._callbackPluginEventGeneric(128, this._eventInfo), HC.e.AddUniformsAndSamplers(qs, fs), Qs.b.AddUniforms(qs), Qs.b.AddSamplers(fs), (0, DC.d)(qs), this._useVertexPulling) {
              const ss = ts?.geometry;
              ss && (this._vertexPullingMetadata = (0, qC.g)(ss), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ss, Cs) => {
                qs.push(`vp_${Cs}_info`)
              })))
            } else this._vertexPullingMetadata = null;
            ds.e && (ds.e.PrepareUniforms(qs, ks), ds.e.PrepareSamplers(fs, ks)), (0, sC.ib)({
              uniformsNames: qs,
              uniformBuffersNames: Hs,
              samplers: fs,
              defines: ks,
              maxSimultaneousLights: this._maxSimultaneousLights,
              shaderLanguage: this._shaderLanguage
            });
            const Ms = {};
            this.customShaderNameResolve && (Ds = this.customShaderNameResolve(Ds, qs, Hs, fs, ks, xs, Ms));
            const ws = ks.toString(),
              Xs = zs.createEffect(Ds, {
                attributes: xs,
                uniformsNames: qs,
                uniformBuffersNames: Hs,
                samplers: fs,
                defines: ws,
                fallbacks: hs,
                onCompiled: os,
                onError: Es,
                indexParameters: Ts,
                processFinalCode: Ms.processFinalCode,
                processCodeAfterIncludes: this._eventInfo.customCode,
                multiTarget: ks.PREPASS,
                shaderLanguage: this._shaderLanguage,
                extraInitializationsAsync: ss._ShaderLoader.getLoadCallback(this._shaderLanguage)
              }, zs);
            return this._eventInfo.customCode = void 0, Xs
          }
          _prepareDefines(Cs, ts, ks) {
            let os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              Ps = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
            const Os = ts.hasThinInstances,
              zs = this.JY(),
              hs = zs.zH();
            (0, sC.R)(zs, Cs, ks, !0, this._maxSimultaneousLights, this._disableLighting), ks._needNormals = !0, (0, sC._)(zs, ks);
            const ps = this.needAlphaBlendingForMesh(Cs) && this.JY().useOrderIndependentTransparency;
            if ((0, sC.cb)(zs, ks, this.canRenderToMRT && !ps), (0, sC.$)(zs, ks, ps), HC.e.PrepareDefines(hs.currentRenderPassId, Cs, ks), ks._areTexturesDirty) {
              ks._needUVs = !1;
              for (let ss = 1; ss <= 6; ++ss) ks["MAINUV" + ss] = !1;
              if (zs.texturesEnabled) {
                for (const ts in this._samplersList) {
                  const ss = this._samplersList[ts];
                  ss.value ? ((0, sC.T)(ss.value, ks, ss.textureDefine), ks[ss.textureDefine + "_GAMMA"] = ss.value.gammaSpace) : ks[ss.textureDefine] = !1
                }
                const ss = this._getRadianceTexture(),
                  Cs = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || hs.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
                if ((0, sC.O)(zs, ss, ks, this.realTimeFiltering, this.realTimeFilteringQuality, !Cs), this._baseMetalnessTexture && (ks.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed), ks.SPECULAR_WEIGHT_IN_ALPHA = this._useSpecularWeightFromAlpha, ks.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = this._useSpecularWeightFromSpecularColorTexture, ks.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useSpecularRoughnessAnisotropyFromTangentTexture, ks.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useCoatRoughnessAnisotropyFromTangentTexture, ks.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = this._useCoatRoughnessFromGreenChannel, ks.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = this._useRoughnessFromMetallicTextureGreen, ks.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = this._useFuzzRoughnessFromTextureAlpha, ks.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = this._useSubsurfaceWeightFromTextureAlpha, ks.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = this._useMetallicFromMetallicTextureBlue, ks.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = this._useThinFilmThicknessFromTextureGreen, ks.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = this._useGeometryThicknessFromGreenChannel, this.geometryNormalTexture ? (this._useParallax && this.baseColorTexture && Ns.e.DiffuseTextureEnabled ? (ks.PARALLAX = !0, ks.PARALLAX_RHS = zs.useRightHandedSystem, ks.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : ks.PARALLAX = !1, ks.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (ks.PARALLAX = !1, ks.PARALLAX_RHS = !1, ks.PARALLAXOCCLUSION = !1, ks.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && Ns.e.ReflectionTextureEnabled ? (ks.ENVIRONMENTBRDF = !0, ks.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (ks.ENVIRONMENTBRDF = !1, ks.ENVIRONMENTBRDF_RGBD = !1), this._environmentFuzzBRDFTexture ? ks.FUZZENVIRONMENTBRDF = !0 : ks.FUZZENVIRONMENTBRDF = !1, this.hasTransparency) {
                  ks.REFRACTED_BACKGROUND = !!this._backgroundRefractionTexture && Ns.e.RefractionTextureEnabled, ks.REFRACTION_HIGH_QUALITY_BLUR = this._refractionHighQualityBlur, ks.REFRACTED_LIGHTS = !0;
                  const ss = this._getRadianceTexture();
                  ss ? (ks.REFRACTED_ENVIRONMENT = Ns.e.RefractionTextureEnabled, ks.REFRACTED_ENVIRONMENT_OPPOSITEZ = this.JY().useRightHandedSystem ? !ss.invertZ : ss.invertZ, ks.REFRACTED_ENVIRONMENT_LOCAL_CUBE = ss.isCube && ss.boundingBoxSize) : ks.REFRACTED_ENVIRONMENT = !1
                } else ks.REFRACTED_BACKGROUND = !1, ks.REFRACTED_LIGHTS = !1, ks.REFRACTED_ENVIRONMENT = !1;
                this._shouldUseAlphaFromBaseColorTexture() ? ks.ALPHA_FROM_BASE_COLOR_TEXTURE = !0 : ks.ALPHA_FROM_BASE_COLOR_TEXTURE = !1
              }
              this._lightFalloff === Es.e.LIGHTFALLOFF_STANDARD ? (ks.USEPHYSICALLIGHTFALLOFF = !1, ks.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === Es.e.LIGHTFALLOFF_GLTF ? (ks.USEPHYSICALLIGHTFALLOFF = !1, ks.USEGLTFLIGHTFALLOFF = !0) : (ks.USEPHYSICALLIGHTFALLOFF = !0, ks.USEGLTFLIGHTFALLOFF = !1), !this.backFaceCulling && this._twoSidedLighting ? ks.TWOSIDEDLIGHTING = !0 : ks.TWOSIDEDLIGHTING = !1, ks.MIRRORED = !!zs._mirroredCameraPosition, ks.SPECULARAA = hs.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
            }(ks._areTexturesDirty || ks._areMiscDirty) && (ks.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, ks.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, ks.ALPHABLEND = this.needAlphaBlendingForMesh(Cs)), ks._areTexturesDirty && (ks.TEXTURE_REPETITION_MODE = hs.version > 1 || hs.isWebGPU ? this.textureRepetitionMode : 0), ks._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(ks), ks.FORCENORMALFORWARD = this._forceNormalForward, ks.RADIANCEOCCLUSION = this._useRadianceOcclusion, ks.HORIZONOCCLUSION = this._useHorizonOcclusion, (this.specularRoughnessAnisotropy > 0 || this.coatRoughnessAnisotropy > 0) && ss._noiseTextures[zs.uniqueId] && Ns.e.ReflectionTextureEnabled ? (ks.ANISOTROPIC = !0, Cs.isVerticesDataPresent(ys.m.TangentKind) || (ks._needUVs = !0, ks.MAINUV1 = !0), this._useGltfStyleAnisotropy && (ks.USE_GLTF_STYLE_ANISOTROPY = !0), ks.ANISOTROPIC_BASE = this.specularRoughnessAnisotropy > 0, ks.ANISOTROPIC_COAT = this.coatRoughnessAnisotropy > 0) : (ks.ANISOTROPIC = !1, ks.USE_GLTF_STYLE_ANISOTROPY = !1, ks.ANISOTROPIC_BASE = !1, ks.ANISOTROPIC_COAT = !1), ks.THIN_FILM = this.thinFilmWeight > 0, ks.IRIDESCENCE = this.thinFilmWeight > 0, ks.DISPERSION = this.transmissionDispersionScale > 0, ks.SCATTERING = this.hasScattering;
            if (ks.SSS_SAMPLE_COUNT = [8, 16, 32][this._sssQuality] ?? 16, ks.TRANSMISSION_SLAB = this.transmissionWeight > 0, ks.TRANSMISSION_SLAB_VOLUME = this.transmissionWeight > 0 && this.transmissionDepth > 0, ks.SUBSURFACE_SLAB = this.subsurfaceWeight > 0, !ks.PREPASS && (ks.SUBSURFACE_SLAB || ks.TRANSMISSION_SLAB_VOLUME)) {
              let ss = !1;
              if (!this.sssIrradianceTexture && zs.geometryBufferRenderer) {
                const Cs = zs.geometryBufferRenderer.getTextureIndex(rC.IRRADIANCE_TEXTURE_TYPE);
                this.sssIrradianceTexture = zs.geometryBufferRenderer.getGBuffer().textures[Cs], ss = !0
              }
              if (!this.sssDepthTexture && zs.geometryBufferRenderer) {
                const Cs = zs.geometryBufferRenderer.getTextureIndex(rC.SCREENSPACE_DEPTH_TEXTURE_TYPE);
                this.sssDepthTexture = zs.geometryBufferRenderer.getGBuffer().textures[Cs], ss = !0
              }
              this.sssIrradianceTexture && this.sssDepthTexture && (ks.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !0, ss && (ks.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !0))
            }
            ks.FUZZ = this.fuzzWeight > 0 && Ns.e.ReflectionTextureEnabled, ks.GEOMETRY_THIN_WALLED = 0 != this.geometryThinWalled, ks.FUZZ ? (Cs.isVerticesDataPresent(ys.m.TangentKind) || (ks._needUVs = !0, ks.MAINUV1 = !0), this._environmentFuzzBRDFTexture = Rs(this.JY()), ks.FUZZ_IBL_SAMPLES = this.fuzzSampleNumber) : (this._environmentFuzzBRDFTexture = null, ks.FUZZENVIRONMENTBRDF = !1, ks.FUZZ_IBL_SAMPLES = 0), ks._areMiscDirty && ((0, sC.W)(Cs, zs, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(Cs), ks, this._applyDecalMapAfterDetailMap, this._useVertexPulling, ts, this._isVertexOutputInvariant), ks.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !Cs.isVerticesDataPresent(ys.m.NormalKind), ks.DEBUGMODE = this._debugMode), (0, sC.M)(zs, hs, this, ks, !!os, Ps, Os), this._eventInfo.defines = ks, this._eventInfo.mesh = Cs, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, sC.J)(Cs, ks, !0, !0, !0, this._transparencyMode !== Es.e.MATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
          }
        }, Cs = new WeakMap, ks = new WeakMap, os = new WeakMap, Ps = new WeakMap, Os = new WeakMap, zs = new WeakMap, hs = new WeakMap, ps = new WeakMap, xs = new WeakMap, Ds = new WeakMap, qs = new WeakMap, fs = new WeakMap, Hs = new WeakMap, Ts = new WeakMap, Ms = new WeakMap, ws = new WeakMap, Xs = new WeakMap, As = new WeakMap, Ss = new WeakMap, us = new WeakMap, ns = new WeakMap, vs = new WeakMap, Bs = new WeakMap, bs = new WeakMap, cs = new WeakMap, Ks = new WeakMap, gs = new WeakMap, Ws = new WeakMap, is = new WeakMap, rs = new WeakMap, Zs = new WeakMap, Ys = new WeakMap, es = new WeakMap, CC = new WeakMap, tC = new WeakMap, kC = new WeakMap, oC = new WeakMap, EC = new WeakMap, PC = new WeakMap, OC = new WeakMap, zC = new WeakMap, hC = new WeakMap, pC = new WeakMap, xC = new WeakMap, TC = new WeakMap, MC = new WeakMap, wC = new WeakMap, XC = new WeakMap, AC = new WeakMap, SC = new WeakMap, uC = new WeakMap, nC = new WeakMap, vC = new WeakMap, GC = new WeakMap, aC = new WeakMap, FC = new WeakMap, BC = new WeakMap, bC = new WeakMap, cC = new WeakMap, KC = new WeakMap, RC = new WeakMap, LC = new WeakMap, gC = new WeakMap, UC = new WeakMap, yC = new WeakMap, WC = new WeakMap, iC = new WeakMap, ZC = new WeakMap, JC = new WeakMap, eC = new WeakMap, NC = new WeakMap, st = new WeakMap, Ct = new WeakMap, tt = new WeakMap, kt = new WeakMap, ot = new WeakMap, Et = new WeakMap, Pt = new WeakMap, Ot = new WeakMap, zt = new WeakMap, ht = new WeakMap, pt = new WeakMap, xt = new WeakMap, Dt = new WeakMap, qt = new WeakMap, ft = new WeakMap, Ht = new WeakMap, Tt = new WeakMap, Mt = new WeakMap, wt = new WeakMap, Xt = new WeakMap, At = new WeakMap, St = new WeakMap, ut = new WeakMap, nt = new WeakMap, vt = new WeakMap, lt = new WeakMap, Vt = new WeakMap, Gt = new WeakMap, Ft = new WeakMap, Bt = new WeakMap, bt = new WeakMap, (() => {
          const Cs = "function" === typeof Symbol && Symbol.metadata ? Object.create(Lo[Symbol.metadata] ?? null) : void 0;
          ct = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Kt = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Rt = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Lt = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], gt = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Ut = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], yt = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Wt = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], it = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], rt = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Zt = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Qt = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Jt = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], It = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Yt = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], dt = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], et = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Nt = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], mt = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], jt = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], sk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Ck = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], tk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], kk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Ek = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Pk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Ok = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], zk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], hk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], pk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], xk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Dk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], qk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], fk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Hk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Tk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Mk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], wk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Xk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Ak = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Sk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], uk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], nk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], vk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], lk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Vk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Gk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], ak = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Fk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Bk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], bk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], ck = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Kk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Rk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Lk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], gk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Uk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], yk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Wk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], ik = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], rk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Zk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Qk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Jk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Ik = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Yk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], dk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], ek = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Nk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], mk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], jk = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], so = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], Co = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], to = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], ko = [(0, Vs.b)("_markAllSubMeshesAsTexturesDirty")], oo = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Eo = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Po = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Oo = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesAndMiscDirty")], zo = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesAndMiscDirty")], ho = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], po = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], xo = [(0, Vs.C)()], Do = [(0, Vs.C)()], qo = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], fo = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Ho = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], To = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Mo = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsLightsDirty")], wo = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Xo = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsLightsDirty")], Ao = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], So = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], uo = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], no = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], vo = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Vo = [(0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Go = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], ao = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Fo = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Bo = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], bo = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsMiscDirty")], co = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsMiscDirty")], Ko = [(0, Vs.c)("_markAllSubMeshesAsMiscDirty")], Ro = [(0, Vs.C)()], (0, ls.h)(ss, null, ct, {
            kind: "accessor",
            name: "baseWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseWeight" in ss,
              get: ss => ss.baseWeight,
              set: (ss, Cs) => {
                ss.baseWeight = Cs
              }
            },
            metadata: Cs
          }, Uo, yo), (0, ls.h)(ss, null, Kt, {
            kind: "accessor",
            name: "baseWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseWeightTexture" in ss,
              get: ss => ss.baseWeightTexture,
              set: (ss, Cs) => {
                ss.baseWeightTexture = Cs
              }
            },
            metadata: Cs
          }, Wo, io), (0, ls.h)(ss, null, Rt, {
            kind: "accessor",
            name: "baseColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseColor" in ss,
              get: ss => ss.baseColor,
              set: (ss, Cs) => {
                ss.baseColor = Cs
              }
            },
            metadata: Cs
          }, ro, Zo), (0, ls.h)(ss, null, Lt, {
            kind: "accessor",
            name: "baseColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseColorTexture" in ss,
              get: ss => ss.baseColorTexture,
              set: (ss, Cs) => {
                ss.baseColorTexture = Cs
              }
            },
            metadata: Cs
          }, Qo, Jo), (0, ls.h)(ss, null, gt, {
            kind: "accessor",
            name: "baseDiffuseRoughness",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseDiffuseRoughness" in ss,
              get: ss => ss.baseDiffuseRoughness,
              set: (ss, Cs) => {
                ss.baseDiffuseRoughness = Cs
              }
            },
            metadata: Cs
          }, Io, Yo), (0, ls.h)(ss, null, Ut, {
            kind: "accessor",
            name: "baseDiffuseRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseDiffuseRoughnessTexture" in ss,
              get: ss => ss.baseDiffuseRoughnessTexture,
              set: (ss, Cs) => {
                ss.baseDiffuseRoughnessTexture = Cs
              }
            },
            metadata: Cs
          }, eo, No), (0, ls.h)(ss, null, yt, {
            kind: "accessor",
            name: "baseMetalness",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseMetalness" in ss,
              get: ss => ss.baseMetalness,
              set: (ss, Cs) => {
                ss.baseMetalness = Cs
              }
            },
            metadata: Cs
          }, mo, jo), (0, ls.h)(ss, null, Wt, {
            kind: "accessor",
            name: "baseMetalnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseMetalnessTexture" in ss,
              get: ss => ss.baseMetalnessTexture,
              set: (ss, Cs) => {
                ss.baseMetalnessTexture = Cs
              }
            },
            metadata: Cs
          }, sE, CE), (0, ls.h)(ss, null, it, {
            kind: "accessor",
            name: "specularWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularWeight" in ss,
              get: ss => ss.specularWeight,
              set: (ss, Cs) => {
                ss.specularWeight = Cs
              }
            },
            metadata: Cs
          }, tE, kE), (0, ls.h)(ss, null, rt, {
            kind: "accessor",
            name: "specularWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularWeightTexture" in ss,
              get: ss => ss.specularWeightTexture,
              set: (ss, Cs) => {
                ss.specularWeightTexture = Cs
              }
            },
            metadata: Cs
          }, oE, EE), (0, ls.h)(ss, null, Zt, {
            kind: "accessor",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularColor" in ss,
              get: ss => ss.specularColor,
              set: (ss, Cs) => {
                ss.specularColor = Cs
              }
            },
            metadata: Cs
          }, PE, OE), (0, ls.h)(ss, null, Qt, {
            kind: "accessor",
            name: "specularColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularColorTexture" in ss,
              get: ss => ss.specularColorTexture,
              set: (ss, Cs) => {
                ss.specularColorTexture = Cs
              }
            },
            metadata: Cs
          }, zE, hE), (0, ls.h)(ss, null, Jt, {
            kind: "accessor",
            name: "specularRoughness",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularRoughness" in ss,
              get: ss => ss.specularRoughness,
              set: (ss, Cs) => {
                ss.specularRoughness = Cs
              }
            },
            metadata: Cs
          }, pE, xE), (0, ls.h)(ss, null, It, {
            kind: "accessor",
            name: "specularRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularRoughnessTexture" in ss,
              get: ss => ss.specularRoughnessTexture,
              set: (ss, Cs) => {
                ss.specularRoughnessTexture = Cs
              }
            },
            metadata: Cs
          }, DE, qE), (0, ls.h)(ss, null, Yt, {
            kind: "accessor",
            name: "specularRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularRoughnessAnisotropy" in ss,
              get: ss => ss.specularRoughnessAnisotropy,
              set: (ss, Cs) => {
                ss.specularRoughnessAnisotropy = Cs
              }
            },
            metadata: Cs
          }, fE, HE), (0, ls.h)(ss, null, dt, {
            kind: "accessor",
            name: "specularRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularRoughnessAnisotropyTexture" in ss,
              get: ss => ss.specularRoughnessAnisotropyTexture,
              set: (ss, Cs) => {
                ss.specularRoughnessAnisotropyTexture = Cs
              }
            },
            metadata: Cs
          }, TE, ME), (0, ls.h)(ss, null, et, {
            kind: "accessor",
            name: "specularIor",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularIor" in ss,
              get: ss => ss.specularIor,
              set: (ss, Cs) => {
                ss.specularIor = Cs
              }
            },
            metadata: Cs
          }, wE, XE), (0, ls.h)(ss, null, Nt, {
            kind: "accessor",
            name: "transmissionWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionWeight" in ss,
              get: ss => ss.transmissionWeight,
              set: (ss, Cs) => {
                ss.transmissionWeight = Cs
              }
            },
            metadata: Cs
          }, AE, SE), (0, ls.h)(ss, null, mt, {
            kind: "accessor",
            name: "transmissionWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionWeightTexture" in ss,
              get: ss => ss.transmissionWeightTexture,
              set: (ss, Cs) => {
                ss.transmissionWeightTexture = Cs
              }
            },
            metadata: Cs
          }, uE, nE), (0, ls.h)(ss, null, jt, {
            kind: "accessor",
            name: "transmissionColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionColor" in ss,
              get: ss => ss.transmissionColor,
              set: (ss, Cs) => {
                ss.transmissionColor = Cs
              }
            },
            metadata: Cs
          }, vE, lE), (0, ls.h)(ss, null, sk, {
            kind: "accessor",
            name: "transmissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionColorTexture" in ss,
              get: ss => ss.transmissionColorTexture,
              set: (ss, Cs) => {
                ss.transmissionColorTexture = Cs
              }
            },
            metadata: Cs
          }, VE, GE), (0, ls.h)(ss, null, Ck, {
            kind: "accessor",
            name: "transmissionDepth",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionDepth" in ss,
              get: ss => ss.transmissionDepth,
              set: (ss, Cs) => {
                ss.transmissionDepth = Cs
              }
            },
            metadata: Cs
          }, aE, FE), (0, ls.h)(ss, null, tk, {
            kind: "accessor",
            name: "transmissionDepthTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionDepthTexture" in ss,
              get: ss => ss.transmissionDepthTexture,
              set: (ss, Cs) => {
                ss.transmissionDepthTexture = Cs
              }
            },
            metadata: Cs
          }, BE, bE), (0, ls.h)(ss, null, kk, {
            kind: "accessor",
            name: "transmissionScatter",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionScatter" in ss,
              get: ss => ss.transmissionScatter,
              set: (ss, Cs) => {
                ss.transmissionScatter = Cs
              }
            },
            metadata: Cs
          }, cE, KE), (0, ls.h)(ss, null, Ek, {
            kind: "accessor",
            name: "transmissionScatterTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionScatterTexture" in ss,
              get: ss => ss.transmissionScatterTexture,
              set: (ss, Cs) => {
                ss.transmissionScatterTexture = Cs
              }
            },
            metadata: Cs
          }, RE, LE), (0, ls.h)(ss, null, Pk, {
            kind: "accessor",
            name: "transmissionScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionScatterAnisotropy" in ss,
              get: ss => ss.transmissionScatterAnisotropy,
              set: (ss, Cs) => {
                ss.transmissionScatterAnisotropy = Cs
              }
            },
            metadata: Cs
          }, gE, UE), (0, ls.h)(ss, null, Ok, {
            kind: "accessor",
            name: "transmissionDispersionScale",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionDispersionScale" in ss,
              get: ss => ss.transmissionDispersionScale,
              set: (ss, Cs) => {
                ss.transmissionDispersionScale = Cs
              }
            },
            metadata: Cs
          }, yE, WE), (0, ls.h)(ss, null, zk, {
            kind: "accessor",
            name: "transmissionDispersionScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionDispersionScaleTexture" in ss,
              get: ss => ss.transmissionDispersionScaleTexture,
              set: (ss, Cs) => {
                ss.transmissionDispersionScaleTexture = Cs
              }
            },
            metadata: Cs
          }, iE, rE), (0, ls.h)(ss, null, hk, {
            kind: "accessor",
            name: "transmissionDispersionAbbeNumber",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionDispersionAbbeNumber" in ss,
              get: ss => ss.transmissionDispersionAbbeNumber,
              set: (ss, Cs) => {
                ss.transmissionDispersionAbbeNumber = Cs
              }
            },
            metadata: Cs
          }, ZE, QE), (0, ls.h)(ss, null, pk, {
            kind: "accessor",
            name: "subsurfaceWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceWeight" in ss,
              get: ss => ss.subsurfaceWeight,
              set: (ss, Cs) => {
                ss.subsurfaceWeight = Cs
              }
            },
            metadata: Cs
          }, JE, IE), (0, ls.h)(ss, null, xk, {
            kind: "accessor",
            name: "subsurfaceWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceWeightTexture" in ss,
              get: ss => ss.subsurfaceWeightTexture,
              set: (ss, Cs) => {
                ss.subsurfaceWeightTexture = Cs
              }
            },
            metadata: Cs
          }, YE, dE), (0, ls.h)(ss, null, Dk, {
            kind: "accessor",
            name: "subsurfaceColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceColor" in ss,
              get: ss => ss.subsurfaceColor,
              set: (ss, Cs) => {
                ss.subsurfaceColor = Cs
              }
            },
            metadata: Cs
          }, eE, NE), (0, ls.h)(ss, null, qk, {
            kind: "accessor",
            name: "subsurfaceColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceColorTexture" in ss,
              get: ss => ss.subsurfaceColorTexture,
              set: (ss, Cs) => {
                ss.subsurfaceColorTexture = Cs
              }
            },
            metadata: Cs
          }, mE, jE), (0, ls.h)(ss, null, fk, {
            kind: "accessor",
            name: "subsurfaceRadius",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceRadius" in ss,
              get: ss => ss.subsurfaceRadius,
              set: (ss, Cs) => {
                ss.subsurfaceRadius = Cs
              }
            },
            metadata: Cs
          }, sP, CP), (0, ls.h)(ss, null, Hk, {
            kind: "accessor",
            name: "subsurfaceRadiusScale",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceRadiusScale" in ss,
              get: ss => ss.subsurfaceRadiusScale,
              set: (ss, Cs) => {
                ss.subsurfaceRadiusScale = Cs
              }
            },
            metadata: Cs
          }, tP, kP), (0, ls.h)(ss, null, Tk, {
            kind: "accessor",
            name: "subsurfaceRadiusScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceRadiusScaleTexture" in ss,
              get: ss => ss.subsurfaceRadiusScaleTexture,
              set: (ss, Cs) => {
                ss.subsurfaceRadiusScaleTexture = Cs
              }
            },
            metadata: Cs
          }, oP, EP), (0, ls.h)(ss, null, Mk, {
            kind: "accessor",
            name: "subsurfaceScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceScatterAnisotropy" in ss,
              get: ss => ss.subsurfaceScatterAnisotropy,
              set: (ss, Cs) => {
                ss.subsurfaceScatterAnisotropy = Cs
              }
            },
            metadata: Cs
          }, PP, OP), (0, ls.h)(ss, null, wk, {
            kind: "accessor",
            name: "coatWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatWeight" in ss,
              get: ss => ss.coatWeight,
              set: (ss, Cs) => {
                ss.coatWeight = Cs
              }
            },
            metadata: Cs
          }, zP, hP), (0, ls.h)(ss, null, Xk, {
            kind: "accessor",
            name: "coatWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatWeightTexture" in ss,
              get: ss => ss.coatWeightTexture,
              set: (ss, Cs) => {
                ss.coatWeightTexture = Cs
              }
            },
            metadata: Cs
          }, pP, xP), (0, ls.h)(ss, null, Ak, {
            kind: "accessor",
            name: "coatColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatColor" in ss,
              get: ss => ss.coatColor,
              set: (ss, Cs) => {
                ss.coatColor = Cs
              }
            },
            metadata: Cs
          }, DP, qP), (0, ls.h)(ss, null, Sk, {
            kind: "accessor",
            name: "coatColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatColorTexture" in ss,
              get: ss => ss.coatColorTexture,
              set: (ss, Cs) => {
                ss.coatColorTexture = Cs
              }
            },
            metadata: Cs
          }, fP, HP), (0, ls.h)(ss, null, uk, {
            kind: "accessor",
            name: "coatRoughness",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatRoughness" in ss,
              get: ss => ss.coatRoughness,
              set: (ss, Cs) => {
                ss.coatRoughness = Cs
              }
            },
            metadata: Cs
          }, TP, MP), (0, ls.h)(ss, null, nk, {
            kind: "accessor",
            name: "coatRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatRoughnessTexture" in ss,
              get: ss => ss.coatRoughnessTexture,
              set: (ss, Cs) => {
                ss.coatRoughnessTexture = Cs
              }
            },
            metadata: Cs
          }, wP, XP), (0, ls.h)(ss, null, vk, {
            kind: "accessor",
            name: "coatRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatRoughnessAnisotropy" in ss,
              get: ss => ss.coatRoughnessAnisotropy,
              set: (ss, Cs) => {
                ss.coatRoughnessAnisotropy = Cs
              }
            },
            metadata: Cs
          }, AP, SP), (0, ls.h)(ss, null, lk, {
            kind: "accessor",
            name: "coatRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatRoughnessAnisotropyTexture" in ss,
              get: ss => ss.coatRoughnessAnisotropyTexture,
              set: (ss, Cs) => {
                ss.coatRoughnessAnisotropyTexture = Cs
              }
            },
            metadata: Cs
          }, uP, nP), (0, ls.h)(ss, null, Vk, {
            kind: "accessor",
            name: "coatIor",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatIor" in ss,
              get: ss => ss.coatIor,
              set: (ss, Cs) => {
                ss.coatIor = Cs
              }
            },
            metadata: Cs
          }, vP, lP), (0, ls.h)(ss, null, Gk, {
            kind: "accessor",
            name: "coatDarkening",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatDarkening" in ss,
              get: ss => ss.coatDarkening,
              set: (ss, Cs) => {
                ss.coatDarkening = Cs
              }
            },
            metadata: Cs
          }, VP, GP), (0, ls.h)(ss, null, ak, {
            kind: "accessor",
            name: "coatDarkeningTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatDarkeningTexture" in ss,
              get: ss => ss.coatDarkeningTexture,
              set: (ss, Cs) => {
                ss.coatDarkeningTexture = Cs
              }
            },
            metadata: Cs
          }, aP, FP), (0, ls.h)(ss, null, Fk, {
            kind: "accessor",
            name: "fuzzWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "fuzzWeight" in ss,
              get: ss => ss.fuzzWeight,
              set: (ss, Cs) => {
                ss.fuzzWeight = Cs
              }
            },
            metadata: Cs
          }, BP, bP), (0, ls.h)(ss, null, Bk, {
            kind: "accessor",
            name: "fuzzWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "fuzzWeightTexture" in ss,
              get: ss => ss.fuzzWeightTexture,
              set: (ss, Cs) => {
                ss.fuzzWeightTexture = Cs
              }
            },
            metadata: Cs
          }, cP, KP), (0, ls.h)(ss, null, bk, {
            kind: "accessor",
            name: "fuzzColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "fuzzColor" in ss,
              get: ss => ss.fuzzColor,
              set: (ss, Cs) => {
                ss.fuzzColor = Cs
              }
            },
            metadata: Cs
          }, RP, LP), (0, ls.h)(ss, null, ck, {
            kind: "accessor",
            name: "fuzzColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "fuzzColorTexture" in ss,
              get: ss => ss.fuzzColorTexture,
              set: (ss, Cs) => {
                ss.fuzzColorTexture = Cs
              }
            },
            metadata: Cs
          }, gP, UP), (0, ls.h)(ss, null, Kk, {
            kind: "accessor",
            name: "fuzzRoughness",
            static: !1,
            private: !1,
            access: {
              has: ss => "fuzzRoughness" in ss,
              get: ss => ss.fuzzRoughness,
              set: (ss, Cs) => {
                ss.fuzzRoughness = Cs
              }
            },
            metadata: Cs
          }, yP, WP), (0, ls.h)(ss, null, Rk, {
            kind: "accessor",
            name: "fuzzRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "fuzzRoughnessTexture" in ss,
              get: ss => ss.fuzzRoughnessTexture,
              set: (ss, Cs) => {
                ss.fuzzRoughnessTexture = Cs
              }
            },
            metadata: Cs
          }, iP, rP), (0, ls.h)(ss, null, Lk, {
            kind: "accessor",
            name: "geometryThinWalled",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryThinWalled" in ss,
              get: ss => ss.geometryThinWalled,
              set: (ss, Cs) => {
                ss.geometryThinWalled = Cs
              }
            },
            metadata: Cs
          }, ZP, QP), (0, ls.h)(ss, null, gk, {
            kind: "accessor",
            name: "geometryNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryNormalTexture" in ss,
              get: ss => ss.geometryNormalTexture,
              set: (ss, Cs) => {
                ss.geometryNormalTexture = Cs
              }
            },
            metadata: Cs
          }, JP, IP), (0, ls.h)(ss, null, Uk, {
            kind: "accessor",
            name: "geometryTangent",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryTangent" in ss,
              get: ss => ss.geometryTangent,
              set: (ss, Cs) => {
                ss.geometryTangent = Cs
              }
            },
            metadata: Cs
          }, YP, dP), (0, ls.h)(ss, null, yk, {
            kind: "accessor",
            name: "geometryTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryTangentTexture" in ss,
              get: ss => ss.geometryTangentTexture,
              set: (ss, Cs) => {
                ss.geometryTangentTexture = Cs
              }
            },
            metadata: Cs
          }, eP, NP), (0, ls.h)(ss, null, Wk, {
            kind: "accessor",
            name: "geometryCoatNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryCoatNormalTexture" in ss,
              get: ss => ss.geometryCoatNormalTexture,
              set: (ss, Cs) => {
                ss.geometryCoatNormalTexture = Cs
              }
            },
            metadata: Cs
          }, mP, jP), (0, ls.h)(ss, null, ik, {
            kind: "accessor",
            name: "geometryCoatTangent",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryCoatTangent" in ss,
              get: ss => ss.geometryCoatTangent,
              set: (ss, Cs) => {
                ss.geometryCoatTangent = Cs
              }
            },
            metadata: Cs
          }, sO, CO), (0, ls.h)(ss, null, rk, {
            kind: "accessor",
            name: "geometryCoatTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryCoatTangentTexture" in ss,
              get: ss => ss.geometryCoatTangentTexture,
              set: (ss, Cs) => {
                ss.geometryCoatTangentTexture = Cs
              }
            },
            metadata: Cs
          }, tO, kO), (0, ls.h)(ss, null, Zk, {
            kind: "accessor",
            name: "geometryOpacity",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryOpacity" in ss,
              get: ss => ss.geometryOpacity,
              set: (ss, Cs) => {
                ss.geometryOpacity = Cs
              }
            },
            metadata: Cs
          }, oO, EO), (0, ls.h)(ss, null, Qk, {
            kind: "accessor",
            name: "geometryOpacityTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryOpacityTexture" in ss,
              get: ss => ss.geometryOpacityTexture,
              set: (ss, Cs) => {
                ss.geometryOpacityTexture = Cs
              }
            },
            metadata: Cs
          }, PO, OO), (0, ls.h)(ss, null, Jk, {
            kind: "accessor",
            name: "geometryThickness",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryThickness" in ss,
              get: ss => ss.geometryThickness,
              set: (ss, Cs) => {
                ss.geometryThickness = Cs
              }
            },
            metadata: Cs
          }, zO, hO), (0, ls.h)(ss, null, Ik, {
            kind: "accessor",
            name: "geometryThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryThicknessTexture" in ss,
              get: ss => ss.geometryThicknessTexture,
              set: (ss, Cs) => {
                ss.geometryThicknessTexture = Cs
              }
            },
            metadata: Cs
          }, pO, xO), (0, ls.h)(ss, null, Yk, {
            kind: "accessor",
            name: "emissionLuminance",
            static: !1,
            private: !1,
            access: {
              has: ss => "emissionLuminance" in ss,
              get: ss => ss.emissionLuminance,
              set: (ss, Cs) => {
                ss.emissionLuminance = Cs
              }
            },
            metadata: Cs
          }, DO, qO), (0, ls.h)(ss, null, dk, {
            kind: "accessor",
            name: "emissionColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "emissionColor" in ss,
              get: ss => ss.emissionColor,
              set: (ss, Cs) => {
                ss.emissionColor = Cs
              }
            },
            metadata: Cs
          }, fO, HO), (0, ls.h)(ss, null, ek, {
            kind: "accessor",
            name: "emissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "emissionColorTexture" in ss,
              get: ss => ss.emissionColorTexture,
              set: (ss, Cs) => {
                ss.emissionColorTexture = Cs
              }
            },
            metadata: Cs
          }, TO, MO), (0, ls.h)(ss, null, Nk, {
            kind: "accessor",
            name: "thinFilmWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "thinFilmWeight" in ss,
              get: ss => ss.thinFilmWeight,
              set: (ss, Cs) => {
                ss.thinFilmWeight = Cs
              }
            },
            metadata: Cs
          }, wO, XO), (0, ls.h)(ss, null, mk, {
            kind: "accessor",
            name: "thinFilmWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "thinFilmWeightTexture" in ss,
              get: ss => ss.thinFilmWeightTexture,
              set: (ss, Cs) => {
                ss.thinFilmWeightTexture = Cs
              }
            },
            metadata: Cs
          }, AO, SO), (0, ls.h)(ss, null, jk, {
            kind: "accessor",
            name: "thinFilmThickness",
            static: !1,
            private: !1,
            access: {
              has: ss => "thinFilmThickness" in ss,
              get: ss => ss.thinFilmThickness,
              set: (ss, Cs) => {
                ss.thinFilmThickness = Cs
              }
            },
            metadata: Cs
          }, uO, nO), (0, ls.h)(ss, null, so, {
            kind: "accessor",
            name: "thinFilmThicknessMin",
            static: !1,
            private: !1,
            access: {
              has: ss => "thinFilmThicknessMin" in ss,
              get: ss => ss.thinFilmThicknessMin,
              set: (ss, Cs) => {
                ss.thinFilmThicknessMin = Cs
              }
            },
            metadata: Cs
          }, vO, lO), (0, ls.h)(ss, null, Co, {
            kind: "accessor",
            name: "thinFilmThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "thinFilmThicknessTexture" in ss,
              get: ss => ss.thinFilmThicknessTexture,
              set: (ss, Cs) => {
                ss.thinFilmThicknessTexture = Cs
              }
            },
            metadata: Cs
          }, VO, GO), (0, ls.h)(ss, null, to, {
            kind: "accessor",
            name: "thinFilmIor",
            static: !1,
            private: !1,
            access: {
              has: ss => "thinFilmIor" in ss,
              get: ss => ss.thinFilmIor,
              set: (ss, Cs) => {
                ss.thinFilmIor = Cs
              }
            },
            metadata: Cs
          }, aO, FO), (0, ls.h)(ss, null, ko, {
            kind: "accessor",
            name: "ambientOcclusionTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "ambientOcclusionTexture" in ss,
              get: ss => ss.ambientOcclusionTexture,
              set: (ss, Cs) => {
                ss.ambientOcclusionTexture = Cs
              }
            },
            metadata: Cs
          }, BO, bO), (0, ls.h)(ss, null, oo, {
            kind: "accessor",
            name: "directIntensity",
            static: !1,
            private: !1,
            access: {
              has: ss => "directIntensity" in ss,
              get: ss => ss.directIntensity,
              set: (ss, Cs) => {
                ss.directIntensity = Cs
              }
            },
            metadata: Cs
          }, cO, KO), (0, ls.h)(ss, null, Eo, {
            kind: "accessor",
            name: "environmentIntensity",
            static: !1,
            private: !1,
            access: {
              has: ss => "environmentIntensity" in ss,
              get: ss => ss.environmentIntensity,
              set: (ss, Cs) => {
                ss.environmentIntensity = Cs
              }
            },
            metadata: Cs
          }, RO, LO), (0, ls.h)(ss, null, Po, {
            kind: "accessor",
            name: "useSpecularWeightFromTextureAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "useSpecularWeightFromTextureAlpha" in ss,
              get: ss => ss.useSpecularWeightFromTextureAlpha,
              set: (ss, Cs) => {
                ss.useSpecularWeightFromTextureAlpha = Cs
              }
            },
            metadata: Cs
          }, gO, UO), (0, ls.h)(ss, null, Oo, {
            kind: "accessor",
            name: "forceAlphaTest",
            static: !1,
            private: !1,
            access: {
              has: ss => "forceAlphaTest" in ss,
              get: ss => ss.forceAlphaTest,
              set: (ss, Cs) => {
                ss.forceAlphaTest = Cs
              }
            },
            metadata: Cs
          }, yO, WO), (0, ls.h)(ss, null, zo, {
            kind: "accessor",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: ss => "alphaCutOff" in ss,
              get: ss => ss.alphaCutOff,
              set: (ss, Cs) => {
                ss.alphaCutOff = Cs
              }
            },
            metadata: Cs
          }, iO, rO), (0, ls.h)(ss, null, ho, {
            kind: "accessor",
            name: "useAmbientOcclusionFromMetallicTextureRed",
            static: !1,
            private: !1,
            access: {
              has: ss => "useAmbientOcclusionFromMetallicTextureRed" in ss,
              get: ss => ss.useAmbientOcclusionFromMetallicTextureRed,
              set: (ss, Cs) => {
                ss.useAmbientOcclusionFromMetallicTextureRed = Cs
              }
            },
            metadata: Cs
          }, ZO, QO), (0, ls.h)(ss, null, po, {
            kind: "accessor",
            name: "useAmbientInGrayScale",
            static: !1,
            private: !1,
            access: {
              has: ss => "useAmbientInGrayScale" in ss,
              get: ss => ss.useAmbientInGrayScale,
              set: (ss, Cs) => {
                ss.useAmbientInGrayScale = Cs
              }
            },
            metadata: Cs
          }, JO, IO), (0, ls.h)(ss, null, xo, {
            kind: "getter",
            name: "usePhysicalLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: ss => "usePhysicalLightFalloff" in ss,
              get: ss => ss.usePhysicalLightFalloff
            },
            metadata: Cs
          }, null, go), (0, ls.h)(ss, null, Do, {
            kind: "getter",
            name: "useGLTFLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: ss => "useGLTFLightFalloff" in ss,
              get: ss => ss.useGLTFLightFalloff
            },
            metadata: Cs
          }, null, go), (0, ls.h)(ss, null, qo, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: ss => "useObjectSpaceNormalMap" in ss,
              get: ss => ss.useObjectSpaceNormalMap,
              set: (ss, Cs) => {
                ss.useObjectSpaceNormalMap = Cs
              }
            },
            metadata: Cs
          }, YO, dO), (0, ls.h)(ss, null, fo, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: ss => "useParallax" in ss,
              get: ss => ss.useParallax,
              set: (ss, Cs) => {
                ss.useParallax = Cs
              }
            },
            metadata: Cs
          }, eO, NO), (0, ls.h)(ss, null, Ho, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ss => "useParallaxOcclusion" in ss,
              get: ss => ss.useParallaxOcclusion,
              set: (ss, Cs) => {
                ss.useParallaxOcclusion = Cs
              }
            },
            metadata: Cs
          }, mO, jO), (0, ls.h)(ss, null, To, {
            kind: "accessor",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: ss => "parallaxScaleBias" in ss,
              get: ss => ss.parallaxScaleBias,
              set: (ss, Cs) => {
                ss.parallaxScaleBias = Cs
              }
            },
            metadata: Cs
          }, sz, Cz), (0, ls.h)(ss, null, Mo, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: ss => "disableLighting" in ss,
              get: ss => ss.disableLighting,
              set: (ss, Cs) => {
                ss.disableLighting = Cs
              }
            },
            metadata: Cs
          }, tz, kz), (0, ls.h)(ss, null, wo, {
            kind: "accessor",
            name: "forceIrradianceInFragment",
            static: !1,
            private: !1,
            access: {
              has: ss => "forceIrradianceInFragment" in ss,
              get: ss => ss.forceIrradianceInFragment,
              set: (ss, Cs) => {
                ss.forceIrradianceInFragment = Cs
              }
            },
            metadata: Cs
          }, oz, Ez), (0, ls.h)(ss, null, Xo, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: ss => "maxSimultaneousLights" in ss,
              get: ss => ss.maxSimultaneousLights,
              set: (ss, Cs) => {
                ss.maxSimultaneousLights = Cs
              }
            },
            metadata: Cs
          }, Pz, Oz), (0, ls.h)(ss, null, Ao, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: ss => "invertNormalMapX" in ss,
              get: ss => ss.invertNormalMapX,
              set: (ss, Cs) => {
                ss.invertNormalMapX = Cs
              }
            },
            metadata: Cs
          }, zz, hz), (0, ls.h)(ss, null, So, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: ss => "invertNormalMapY" in ss,
              get: ss => ss.invertNormalMapY,
              set: (ss, Cs) => {
                ss.invertNormalMapY = Cs
              }
            },
            metadata: Cs
          }, pz, xz), (0, ls.h)(ss, null, uo, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: ss => "twoSidedLighting" in ss,
              get: ss => ss.twoSidedLighting,
              set: (ss, Cs) => {
                ss.twoSidedLighting = Cs
              }
            },
            metadata: Cs
          }, Dz, qz), (0, ls.h)(ss, null, no, {
            kind: "accessor",
            name: "useAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: ss => "useAlphaFresnel" in ss,
              get: ss => ss.useAlphaFresnel,
              set: (ss, Cs) => {
                ss.useAlphaFresnel = Cs
              }
            },
            metadata: Cs
          }, fz, Hz), (0, ls.h)(ss, null, vo, {
            kind: "accessor",
            name: "useLinearAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: ss => "useLinearAlphaFresnel" in ss,
              get: ss => ss.useLinearAlphaFresnel,
              set: (ss, Cs) => {
                ss.useLinearAlphaFresnel = Cs
              }
            },
            metadata: Cs
          }, Tz, Mz), (0, ls.h)(ss, null, Vo, {
            kind: "accessor",
            name: "environmentBRDFTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "environmentBRDFTexture" in ss,
              get: ss => ss.environmentBRDFTexture,
              set: (ss, Cs) => {
                ss.environmentBRDFTexture = Cs
              }
            },
            metadata: Cs
          }, wz, Xz), (0, ls.h)(ss, null, Go, {
            kind: "accessor",
            name: "forceNormalForward",
            static: !1,
            private: !1,
            access: {
              has: ss => "forceNormalForward" in ss,
              get: ss => ss.forceNormalForward,
              set: (ss, Cs) => {
                ss.forceNormalForward = Cs
              }
            },
            metadata: Cs
          }, Az, Sz), (0, ls.h)(ss, null, ao, {
            kind: "accessor",
            name: "enableSpecularAntiAliasing",
            static: !1,
            private: !1,
            access: {
              has: ss => "enableSpecularAntiAliasing" in ss,
              get: ss => ss.enableSpecularAntiAliasing,
              set: (ss, Cs) => {
                ss.enableSpecularAntiAliasing = Cs
              }
            },
            metadata: Cs
          }, uz, nz), (0, ls.h)(ss, null, Fo, {
            kind: "accessor",
            name: "useHorizonOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ss => "useHorizonOcclusion" in ss,
              get: ss => ss.useHorizonOcclusion,
              set: (ss, Cs) => {
                ss.useHorizonOcclusion = Cs
              }
            },
            metadata: Cs
          }, vz, lz), (0, ls.h)(ss, null, Bo, {
            kind: "accessor",
            name: "useRadianceOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ss => "useRadianceOcclusion" in ss,
              get: ss => ss.useRadianceOcclusion,
              set: (ss, Cs) => {
                ss.useRadianceOcclusion = Cs
              }
            },
            metadata: Cs
          }, Vz, Gz), (0, ls.h)(ss, null, bo, {
            kind: "accessor",
            name: "unlit",
            static: !1,
            private: !1,
            access: {
              has: ss => "unlit" in ss,
              get: ss => ss.unlit,
              set: (ss, Cs) => {
                ss.unlit = Cs
              }
            },
            metadata: Cs
          }, az, Fz), (0, ls.h)(ss, null, co, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: ss => "applyDecalMapAfterDetailMap" in ss,
              get: ss => ss.applyDecalMapAfterDetailMap,
              set: (ss, Cs) => {
                ss.applyDecalMapAfterDetailMap = Cs
              }
            },
            metadata: Cs
          }, Bz, bz), (0, ls.h)(ss, null, Ko, {
            kind: "accessor",
            name: "debugMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "debugMode" in ss,
              get: ss => ss.debugMode,
              set: (ss, Cs) => {
                ss.debugMode = Cs
              }
            },
            metadata: Cs
          }, cz, Kz), (0, ls.h)(ss, null, Ro, {
            kind: "getter",
            name: "transparencyMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "transparencyMode" in ss,
              get: ss => ss.transparencyMode
            },
            metadata: Cs
          }, null, go), Cs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Cs
          })
        })(), ss.SSS_QUALITY_LOW = 0, ss.SSS_QUALITY_MEDIUM = 1, ss.SSS_QUALITY_HIGH = 2, ss._noiseTextures = {}, ss.ForceGLSL = !1, ss._ShaderLoader = new fC.d((() => [Promise.all([ts.e(669), ts.e(733)]).then((() => ts(67616))), Promise.all([ts.e(674), ts.e(670), ts.e(732), ts.e(737)]).then((() => ts(67629)))]), (() => [Promise.all([ts.e(688), ts.e(690), ts.e(736)]).then((() => ts(67661))), Promise.all([ts.e(688), ts.e(691), ts.e(735), ts.e(738)]).then((() => ts(67673)))])), ss
      })(),
      Ct = !1;
    Ct || (Ct = !0, (0, ds.i)(), (0, ZC.g)("BABYLON.OpenPBRMaterial", st));
    var tt = ts(40199);
    class kt {
      constructor(ss) {
        this.name = LC.c.NAME_PROCEDURALTEXTURE, this.fT = ss
      }
      register() {
        this.fT._beforeClearStage.registerStep(LC.c.STEP_BEFORECLEAR_PROCEDURALTEXTURE, this, this._beforeClear)
      }
      rebuild() {}
      dispose() {}
      _beforeClear() {
        if (this.fT.proceduralTexturesEnabled) {
          VC.h.StartPerformanceCounter("Procedural textures", this.fT.proceduralTextures.length > 0);
          for (let ss = 0; ss < this.fT.proceduralTextures.length; ss++) {
            const Cs = this.fT.proceduralTextures[ss];
            Cs._shouldRender() && Cs.render()
          }
          VC.h.EndPerformanceCounter("Procedural textures", this.fT.proceduralTextures.length > 0)
        }
      }
    }
    var ot = ts(43875);
    let Et = (() => {
      var ss;
      let Cs, ks, os, Ps, Os, zs = Fs.f,
        hs = [],
        ps = [],
        xs = [],
        Ds = [],
        qs = [],
        fs = [],
        Ts = [],
        Ms = [],
        ws = [];
      return ss = class extends zs {
        get shaderLanguage() {
          return this._shaderLanguage
        }
        constructor(ss, Cs, ts, ks) {
          let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            Es = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            Ps = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
            Os = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          super(null, ks, !Es), this.isEnabled = ((0, ls.k)(this, hs), (0, ls.k)(this, ps, !0)), this.autoClear = ((0, ls.k)(this, xs), (0, ls.k)(this, Ds, !0)), this.onGenerated = (0, ls.k)(this, qs), this.onGeneratedObservable = new tt.e, this.onBeforeGenerationObservable = new tt.e, this.nodeMaterialSource = null, this.defines = "", this._generateMipMaps = (0, ls.k)(this, fs, void 0), this._drawWrapper = (0, ls.k)(this, Ts), this._textures = {}, this._size = (0, ls.k)(this, Ms, void 0), this._textureType = (0, ls.k)(this, ws), this._currentRefreshId = -1, this._frameId = -1, this._refreshRate = 1, this._vertexBuffers = {}, this._uniforms = new Array, this._samplers = new Array, this._floats = {}, this._ints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors4 = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._matrices = {}, this._fallbackTextureUsed = !1, this._cachedDefines = null, this._contentUpdateId = -1, this._rtWrapper = null, null === os || os instanceof Fs.f ? (this._options = {}, this._fallbackTexture = os) : (this._options = os, this._fallbackTexture = os.fallbackTexture ?? null), this._shaderLanguage = this._options.shaderLanguage ?? 0;
          let zs = (ks = this.JY() || Hs.e.LastCreatedScene)._getComponent(LC.c.NAME_PROCEDURALTEXTURE);
          zs || (zs = new kt(ks), ks.WPs(zs)), this._options.skipSceneRegistration || ks.proceduralTextures.push(this), this._fullEngine = ks.zH(), this.name = ss, this.isRenderTarget = !0, this._size = Cs, this._textureType = Os, this._generateMipMaps = Es, this._drawWrapper = new ot.e(this._fullEngine), this.setFragment(ts);
          const Xs = this._createRtWrapper(Ps, Cs, Es, Os);
          this._texture = Xs.texture;
          const As = [];
          As.push(1, 1), As.push(-1, 1), As.push(-1, -1), As.push(1, -1), this._vertexBuffers[ys.m.PositionKind] = new ys.m(this._fullEngine, As, ys.m.PositionKind, !1, !1, 2), this._createIndexBuffer()
        }
        _createRtWrapper(ss, Cs, ts, ks) {
          return ss ? (this._rtWrapper = this._fullEngine.createRenderTargetCubeTexture(Cs, {
            generateMipMaps: ts,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: ks,
            ...this._options
          }), this.setFloat("face", 0)) : (this._rtWrapper = this._fullEngine.createRenderTargetTexture(Cs, {
            generateMipMaps: ts,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: ks,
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
            Cs = [];
          Cs.push(0), Cs.push(1), Cs.push(2), Cs.push(0), Cs.push(2), Cs.push(3), this._indexBuffer = ss.createIndexBuffer(Cs)
        }
        _rebuild() {
          const ss = this._vertexBuffers[ys.m.PositionKind];
          ss && ss._rebuild(), this._createIndexBuffer(), this.refreshRate === GC.b.REFRESHRATE_RENDER_ONCE && (this.refreshRate = GC.b.REFRESHRATE_RENDER_ONCE)
        }
        reset() {
          this._drawWrapper.effect?.dispose(), this._drawWrapper.effect = null, this._cachedDefines = null
        }
        _getDefines() {
          return this.defines
        }
        executeWhenReady(ss) {
          if (this.isReady()) return void ss(this);
          const Cs = this.getEffect();
          Cs && Cs.executeWhenCompiled((() => {
            ss(this)
          }))
        }
        isReady() {
          const ss = this._fullEngine;
          if (this.nodeMaterialSource) return this._drawWrapper.effect?.isReady() ?? !1;
          if (!this._fragment) return !1;
          if (this._fallbackTextureUsed) return !0;
          if (!this._texture) return !1;
          const Cs = this._getDefines();
          if (this._drawWrapper.effect && Cs === this._cachedDefines && this._drawWrapper.effect.isReady()) return !0;
          const ks = {
            vertex: "procedural",
            fragmentElement: this._fragment.fragmentElement,
            fragmentSource: this._fragment.fragmentSource,
            fragment: "string" === typeof this._fragment ? this._fragment : void 0
          };
          return this._cachedDefines !== Cs && (this._cachedDefines = Cs, this._drawWrapper.effect = ss.createEffect(ks, [ys.m.PositionKind], this._uniforms, this._samplers, Cs, void 0, void 0, (() => {
            this._rtWrapper?.dispose(), this._rtWrapper = this._texture = null, this._fallbackTexture && (this._texture = this._fallbackTexture._texture, this._texture && this._texture.incrementReferences()), this._fallbackTextureUsed = !0
          }), void 0, this._shaderLanguage, (async () => {
            this._options.extraInitializationsAsync ? 1 === this.shaderLanguage ? await Promise.all([ts.e(741).then((() => ts(67744))), this._options.extraInitializationsAsync()]) : await Promise.all([ts.e(742).then((() => ts(67752))), this._options.extraInitializationsAsync()]) : 1 === this.shaderLanguage ? await ts.e(741).then((() => ts(67744))) : await ts.e(742).then((() => ts(67752)))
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
        resize(ss, Cs) {
          if (this._fallbackTextureUsed || !this._rtWrapper || !this._texture) return;
          const ts = this._texture.isCube;
          this._rtWrapper.dispose();
          const ks = this._createRtWrapper(ts, ss, Cs, this._textureType);
          this._texture = ks.texture, this._size = ss, this._generateMipMaps = Cs
        }
        _checkUniform(ss) {
          -1 === this._uniforms.indexOf(ss) && this._uniforms.push(ss)
        }
        setTexture(ss, Cs) {
          return -1 === this._samplers.indexOf(ss) && this._samplers.push(ss), this._textures[ss] = Cs, this
        }
        setFloat(ss, Cs) {
          return this._checkUniform(ss), this._floats[ss] = Cs, this
        }
        setInt(ss, Cs) {
          return this._checkUniform(ss), this._ints[ss] = Cs, this
        }
        setFloats(ss, Cs) {
          return this._checkUniform(ss), this._floatsArrays[ss] = Cs, this
        }
        setColor3(ss, Cs) {
          return this._checkUniform(ss), this._colors3[ss] = Cs, this
        }
        setColor4(ss, Cs) {
          return this._checkUniform(ss), this._colors4[ss] = Cs, this
        }
        setVector2(ss, Cs) {
          return this._checkUniform(ss), this._vectors2[ss] = Cs, this
        }
        setVector3(ss, Cs) {
          return this._checkUniform(ss), this._vectors3[ss] = Cs, this
        }
        setVector4(ss, Cs) {
          return this._checkUniform(ss), this._vectors4[ss] = Cs, this
        }
        setMatrix(ss, Cs) {
          return this._checkUniform(ss), this._matrices[ss] = Cs, this
        }
        render(ss) {
          const Cs = this.JY();
          if (!Cs) return;
          const ts = this._fullEngine;
          if (ts.enableEffect(this._drawWrapper), this.onBeforeGenerationObservable.notifyObservers(this), ts.setState(!1), !this.nodeMaterialSource) {
            for (const ss in this._textures) this._drawWrapper.effect.setTexture(ss, this._textures[ss]);
            for (const ss in this._ints) this._drawWrapper.effect.setInt(ss, this._ints[ss]);
            for (const ss in this._floats) this._drawWrapper.effect.setFloat(ss, this._floats[ss]);
            for (const ss in this._floatsArrays) this._drawWrapper.effect.setArray(ss, this._floatsArrays[ss]);
            for (const ss in this._colors3) this._drawWrapper.effect.setColor3(ss, this._colors3[ss]);
            for (const ss in this._colors4) {
              const Cs = this._colors4[ss];
              this._drawWrapper.effect.setFloat4(ss, Cs.r, Cs.g, Cs.b, Cs.a)
            }
            for (const ss in this._vectors2) this._drawWrapper.effect.setVector2(ss, this._vectors2[ss]);
            for (const ss in this._vectors3) this._drawWrapper.effect.setVector3(ss, this._vectors3[ss]);
            for (const ss in this._vectors4) this._drawWrapper.effect.setVector4(ss, this._vectors4[ss]);
            for (const ss in this._matrices) this._drawWrapper.effect.setMatrix(ss, this._matrices[ss])
          }
          if (!this._texture || !this._rtWrapper) return;
          ts._enableGPUDebugMarkers && ts._debugPushGroup?.(`procedural texture generation for ${this.name}`);
          const ks = ts.currentViewport;
          if (this.isCube)
            for (let os = 0; os < 6; os++) ts.bindFramebuffer(this._rtWrapper, os, void 0, void 0, !0), ts.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._drawWrapper.effect.setFloat("face", os), this.autoClear && ts.clear(Cs.clearColor, !0, !1, !1), ts.drawElementsType(Es.e.TriangleFillMode, 0, 6), ts.unBindFramebuffer(this._rtWrapper, !0);
          else {
            let ss = 1;
            this._rtWrapper.is3D ? ss = this._rtWrapper.depth : this._rtWrapper.is2DArray && (ss = this._rtWrapper.layers);
            for (let ks = 0; ks < ss; ks++) {
              if (ts.bindFramebuffer(this._rtWrapper, 0, void 0, void 0, !0, 0, ks), ts.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._rtWrapper.is3D || this._rtWrapper.is2DArray) {
                this._drawWrapper.effect?.setFloat("layer", 1 !== ss ? ks / (ss - 1) : 0), this._drawWrapper.effect?.setInt("layerNum", ks);
                for (const ss in this._textures) this._drawWrapper.effect.setTexture(ss, this._textures[ss])
              }
              this.autoClear && ts.clear(Cs.clearColor, !0, !1, !1), ts.drawElementsType(Es.e.TriangleFillMode, 0, 6), ts.unBindFramebuffer(this._rtWrapper, !this._generateMipMaps)
            }
          }
          ks && ts.setViewport(ks), this.isCube && ts.generateMipMapsForCubemap(this._texture, !0), ts._enableGPUDebugMarkers && ts._debugPopGroup?.(), this.onGenerated && this.onGenerated(), this.onGeneratedObservable.notifyObservers(this)
        }
        clone() {
          const Cs = this.getSize(),
            ts = new ss(this.name, Cs.width, this._fragment, this.JY(), this._fallbackTexture, this._generateMipMaps);
          return ts.hasAlpha = this.hasAlpha, ts.level = this.level, ts.coordinatesMode = this.coordinatesMode, ts
        }
        dispose() {
          const ss = this.JY();
          if (!ss) return;
          const Cs = ss.proceduralTextures.indexOf(this);
          Cs >= 0 && ss.proceduralTextures.splice(Cs, 1);
          const ts = this._vertexBuffers[ys.m.PositionKind];
          ts && (ts.dispose(), this._vertexBuffers[ys.m.PositionKind] = null), this._indexBuffer && this._fullEngine._releaseBuffer(this._indexBuffer) && (this._indexBuffer = null), this.onGeneratedObservable.clear(), this.onBeforeGenerationObservable.clear(), super.dispose()
        }
      }, (() => {
        const ts = "function" === typeof Symbol && Symbol.metadata ? Object.create(zs[Symbol.metadata] ?? null) : void 0;
        Cs = [(0, Vs.C)()], ks = [(0, Vs.C)()], os = [(0, Vs.C)()], Ps = [(0, Vs.C)()], Os = [(0, Vs.C)()], (0, ls.h)(ss, null, Os, {
          kind: "getter",
          name: "refreshRate",
          static: !1,
          private: !1,
          access: {
            has: ss => "refreshRate" in ss,
            get: ss => ss.refreshRate
          },
          metadata: ts
        }, null, hs), (0, ls.h)(null, null, Cs, {
          kind: "field",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isEnabled" in ss,
            get: ss => ss.isEnabled,
            set: (ss, Cs) => {
              ss.isEnabled = Cs
            }
          },
          metadata: ts
        }, ps, xs), (0, ls.h)(null, null, ks, {
          kind: "field",
          name: "autoClear",
          static: !1,
          private: !1,
          access: {
            has: ss => "autoClear" in ss,
            get: ss => ss.autoClear,
            set: (ss, Cs) => {
              ss.autoClear = Cs
            }
          },
          metadata: ts
        }, Ds, qs), (0, ls.h)(null, null, os, {
          kind: "field",
          name: "_generateMipMaps",
          static: !1,
          private: !1,
          access: {
            has: ss => "_generateMipMaps" in ss,
            get: ss => ss._generateMipMaps,
            set: (ss, Cs) => {
              ss._generateMipMaps = Cs
            }
          },
          metadata: ts
        }, fs, Ts), (0, ls.h)(null, null, Ps, {
          kind: "field",
          name: "_size",
          static: !1,
          private: !1,
          access: {
            has: ss => "_size" in ss,
            get: ss => ss._size,
            set: (ss, Cs) => {
              ss._size = Cs
            }
          },
          metadata: ts
        }, Ms, ws), ts && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ts
        })
      })(), ss
    })();

    function Pt(ss) {
      return "texture" in ss
    }

    function Ot(ss) {
      return "value" in ss
    }
    async function zt(ss, Cs, ks) {
      const os = [Cs.red, Cs.green, Cs.blue, Cs.alpha],
        Es = [],
        Ps = [];
      for (let ts = 0; ts < 4; ts++) {
        const ss = os[ts];
        if (ss)
          if (Pt(ss)) {
            if (ss.sourceChannel < 0 || ss.sourceChannel > 3) throw new Error("Source channel must be between 0 and 3 (R, G, B, A)");
            let Cs = Es.indexOf(ss.texture); - 1 === Cs && (Cs = Es.length, Es.push(ss.texture)), Ps[ts] = Cs
          } else {
            if (!Ot(ss)) throw new Error("Invalid channel input configuration");
            if (ss.value < 0 || ss.value > 1) throw new Error("Constant value must be between 0.0 and 1.0");
            Ps[ts] = -1
          }
        else Ps[ts] = -1
      }
      let Os = Cs.outputSize;
      if (!Os && Es.length > 0) {
        let ss = 0;
        for (const Cs of Es) {
          const ts = Cs.getSize(),
            ks = Math.max(ts.width, ts.height);
          ks > ss && (ss = ks, Os = ts.width === ts.height ? ss : ts)
        }
      }
      Os = Os || 512;
      const zs = [],
        hs = new Set;
      for (let ts = 0; ts < 4; ts++) {
        const ss = os[ts],
          Cs = ["RED", "GREEN", "BLUE", "ALPHA"][ts];
        if (ss && Pt(ss)) {
          zs.push(`${Cs}_FROM_TEXTURE`);
          const ss = Ps[ts];
          hs.add(ss)
        }
      }
      hs.forEach((ss => {
        zs.push(`USE_TEXTURE${ss}`)
      }));
      const ps = {
          type: 2,
          format: 5,
          samplingMode: 1,
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          shaderLanguage: ks.zH().isWebGPU ? 1 : 0,
          extraInitializationsAsync: async () => {
            ks.zH().isWebGPU ? await Promise.all([ts.e(739).then((() => ts(67730)))]) : await Promise.all([ts.e(740).then((() => ts(67735)))])
          },
          skipSceneRegistration: !0
        },
        xs = new Et(ss, Os, "textureMerger", ks, ps);
      xs.refreshRate = -1, xs.defines = zs.length > 0 ? "#define " + zs.join("\n#define ") + "\n" : "";
      for (let ts = 0; ts < Es.length; ts++) Ds = Es[ts], (qs = xs).uOffset = Ds.uOffset, qs.vOffset = Ds.vOffset, qs.uScale = Ds.uScale, qs.vScale = Ds.vScale, qs.uAng = Ds.uAng, qs.vAng = Ds.vAng, qs.wAng = Ds.wAng, qs.uRotationCenter = Ds.uRotationCenter, qs.vRotationCenter = Ds.vRotationCenter, xs.setTexture(`inputTexture${ts}`, Es[ts]);
      var Ds, qs;
      for (let ts = 0; ts < 4; ts++) {
        const ss = os[ts],
          Cs = ["red", "green", "blue", "alpha"][ts];
        if (ss && Pt(ss)) {
          const ks = Ps[ts];
          xs.setInt(`${Cs}TextureIndex`, ks), xs.setInt(`${Cs}SourceChannel`, ss.sourceChannel)
        } else {
          let ks;
          ks = ss && Ot(ss) ? ss.value : 3 === ts ? 1 : 0, xs.setFloat(`${Cs}ConstantValue`, ks)
        }
      }
      return await new Promise(((ss, Cs) => {
        xs.executeWhenReady((() => {
          try {
            xs.render(), ss(xs)
          } catch (ts) {
            Cs(ts instanceof Error ? ts : new Error(String(ts)))
          }
        }))
      }))
    }

    function ht(ss, Cs) {
      return {
        texture: ss,
        sourceChannel: Cs
      }
    }

    function pt(ss) {
      return {
        value: ss
      }
    }

    function xt(ss, Cs, ts, ks) {
      return {
        red: ss,
        green: Cs,
        blue: ts,
        alpha: ks
      }
    }
    var Dt = ts(43408),
      qt = ts(43519),
      ft = ts(40187),
      Ht = ts(43566),
      Tt = ts(43505);
    class Mt {
      constructor() {
        this.renderWidth = 512, this.renderHeight = 256, this.textureSize = 512, this.deterministicLockstep = !1, this.lockstepMaxSteps = 4
      }
    }
    class wt extends Dt.d {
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
        return !!this._options?.enableMultiview || this.LH > 1 && !this.disableUniformBuffers
      }
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new Mt;
        super(null), void 0 === ss.deterministicLockstep && (ss.deterministicLockstep = !1), void 0 !== ss.timeStep && (this._timeStep = ss.timeStep), void 0 === ss.lockstepMaxSteps && (ss.lockstepMaxSteps = 4), this._options = ss, ft.c.SetMatrixPrecision(!!ss.useHighPrecisionMatrix), this._caps = {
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
        }, ss.renderingCanvas && (this._renderingCanvas = ss.renderingCanvas), Gs.e.Log(`Babylon.js v${Dt.d.Version} - Null engine`);
        const Cs = "undefined" !== typeof self ? self : "undefined" !== typeof global ? global : window;
        "undefined" === typeof URL && (Cs.URL = {
          createObjectURL: function() {},
          revokeObjectURL: function() {}
        }), "undefined" === typeof Blob && (Cs.Blob = function() {})
      }
      createVertexBuffer(ss) {
        const Cs = new qt.b;
        return Cs.references = 1, Cs
      }
      createIndexBuffer(ss) {
        const Cs = new qt.b;
        return Cs.references = 1, Cs
      }
      clear(ss, Cs, ts) {}
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._options.renderWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._options.renderHeight
      }
      setViewport(ss, Cs, ts) {
        this._cachedViewport = ss
      }
      createUniformBuffer(ss) {
        const Cs = new qt.b;
        return Cs.references = 1, Cs.capacity = ss instanceof Array ? ss.length * Float32Array.BYTES_PER_ELEMENT : ss.byteLength, Cs
      }
      createDynamicUniformBuffer(ss) {
        return this.createUniformBuffer(ss)
      }
      updateUniformBuffer(ss, Cs, ts, ks) {}
      bindUniformBufferBase(ss, Cs, ts) {}
      bindUniformBlock(ss, Cs, ts) {}
      createShaderProgram(ss, Cs, ts, ks, os) {
        return {
          __SPECTOR_rebuildProgram: null
        }
      }
      getUniforms(ss, Cs) {
        return []
      }
      getAttributes(ss, Cs) {
        return []
      }
      bindSamplers(ss) {
        this._currentEffect = null
      }
      enableEffect(ss) {
        ss = null !== ss && (0, Tt.d)(ss) ? ss.effect : ss, this._currentEffect = ss, ss && (ss.onBind && ss.onBind(ss), ss._onBindObservable && ss._onBindObservable.notifyObservers(ss))
      }
      setStateCullFaceType(ss, Cs) {}
      setState(ss) {}
      setIntArray(ss, Cs) {
        return !0
      }
      setIntArray2(ss, Cs) {
        return !0
      }
      setIntArray3(ss, Cs) {
        return !0
      }
      setIntArray4(ss, Cs) {
        return !0
      }
      setFloatArray(ss, Cs) {
        return !0
      }
      setFloatArray2(ss, Cs) {
        return !0
      }
      setFloatArray3(ss, Cs) {
        return !0
      }
      setFloatArray4(ss, Cs) {
        return !0
      }
      setArray(ss, Cs) {
        return !0
      }
      setArray2(ss, Cs) {
        return !0
      }
      setArray3(ss, Cs) {
        return !0
      }
      setArray4(ss, Cs) {
        return !0
      }
      setMatrices(ss, Cs) {
        return !0
      }
      setMatrix3x3(ss, Cs) {
        return !0
      }
      setMatrix2x2(ss, Cs) {
        return !0
      }
      setFloat(ss, Cs) {
        return !0
      }
      setFloat2(ss, Cs, ts) {
        return !0
      }
      setFloat3(ss, Cs, ts, ks) {
        return !0
      }
      setBool(ss, Cs) {
        return !0
      }
      setFloat4(ss, Cs, ts, ks, os) {
        return !0
      }
      setAlphaMode(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._alphaMode[ts] !== ss && (this.alphaState.setAlphaBlend(0 !== ss, 0), Cs || this.setDepthWrite(0 === ss), this._alphaMode[ts] = ss)
      }
      bindBuffers(ss, Cs, ts) {}
      wipeCaches(ss) {
        this.preventCacheWipeBetweenFrames || (this.resetTextureCache(), this._currentEffect = null, ss && (this._currentProgram = null, this._stencilStateComposer.reset(), this.depthCullingState.reset(), this.alphaState.reset()), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null)
      }
      draw(ss, Cs, ts, ks) {}
      drawElementsType(ss, Cs, ts, ks) {}
      drawArraysType(ss, Cs, ts, ks) {}
      _createTexture() {
        return {}
      }
      _releaseTexture(ss) {}
      createTexture(ss, Cs, ts, ks) {
        let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Ps = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          Os = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
        const zs = new aC.e(this, 1),
          hs = String(ss);
        return zs.url = hs, zs.generateMipMaps = !Cs, zs.samplingMode = os, zs.invertY = ts, zs.baseWidth = this._options.textureSize, zs.baseHeight = this._options.textureSize, zs.width = this._options.textureSize, zs.height = this._options.textureSize, Os && (zs.format = Os), Ps && (zs._buffer = Ps), zs.isReady = !0, Es && setTimeout((() => {
          Es(zs)
        })), this._internalTexturesCache.push(zs), zs
      }
      _createHardwareRenderTargetWrapper(ss, Cs, ts) {
        const ks = new Ht.c(ss, Cs, ts, this);
        return this._renderTargetWrapperCache.push(ks), ks
      }
      createRenderTargetTexture(ss, Cs) {
        const ts = this._createHardwareRenderTargetWrapper(!1, !1, ss),
          ks = {};
        void 0 !== Cs && "object" === typeof Cs ? (ks.generateMipMaps = Cs.generateMipMaps, ks.generateDepthBuffer = void 0 === Cs.generateDepthBuffer || Cs.generateDepthBuffer, ks.generateStencilBuffer = ks.generateDepthBuffer && Cs.generateStencilBuffer, ks.type = void 0 === Cs.type ? 0 : Cs.type, ks.samplingMode = void 0 === Cs.samplingMode ? 3 : Cs.samplingMode) : (ks.generateMipMaps = Cs, ks.generateDepthBuffer = !0, ks.generateStencilBuffer = !1, ks.type = 0, ks.samplingMode = 3);
        const os = new aC.e(this, 5);
        ts.setTexture(os);
        const Es = ss.width || ss,
          Ps = ss.height || ss;
        return ts._generateDepthBuffer = ks.generateDepthBuffer, ts._generateStencilBuffer = !!ks.generateStencilBuffer, os.baseWidth = Es, os.baseHeight = Ps, os.width = Es, os.height = Ps, os.isReady = !0, os.samples = 1, os.generateMipMaps = !!ks.generateMipMaps, os.samplingMode = ks.samplingMode, os.type = ks.type, this._internalTexturesCache.push(os), ts
      }
      createMultiviewRenderTargetTexture(ss, Cs) {
        if (!this.getCaps().multiview) throw new Error("Multiview is not supported");
        const ts = this._createHardwareRenderTargetWrapper(!1, !1, {
            width: ss,
            height: Cs
          }),
          ks = new aC.e(this, 5, !0);
        return ks.baseWidth = ss, ks.baseHeight = Cs, ks.width = ss, ks.height = Cs, ks.isMultiview = !0, ks.isReady = !0, ks.format = 5, ks.samples = 1, ts.setTextures(ks), ts
      }
      bindMultiviewFramebuffer(ss) {
        this.bindFramebuffer(ss, void 0, void 0, void 0, !0)
      }
      createRenderTargetCubeTexture(ss, Cs) {
        const ts = this._createHardwareRenderTargetWrapper(!1, !0, ss),
          ks = {
            generateMipMaps: !0,
            generateDepthBuffer: !0,
            generateStencilBuffer: !1,
            type: 0,
            samplingMode: 3,
            format: 5,
            ...Cs
          };
        ks.generateStencilBuffer = ks.generateDepthBuffer && ks.generateStencilBuffer, (1 !== ks.type || this._caps.textureFloatLinearFiltering) && (2 !== ks.type || this._caps.textureHalfFloatLinearFiltering) || (ks.samplingMode = 1), ts._generateDepthBuffer = ks.generateDepthBuffer, ts._generateStencilBuffer = !!ks.generateStencilBuffer;
        const os = new aC.e(this, 5);
        return os.baseWidth = ss, os.baseHeight = ss, os.width = ss, os.height = ss, os.isReady = !0, os.isCube = !0, os.samples = 1, os.generateMipMaps = !!ks.generateMipMaps, os.samplingMode = ks.samplingMode, os.type = ks.type, this._internalTexturesCache.push(os), ts
      }
      updateTextureSamplingMode(ss, Cs) {
        Cs.samplingMode = ss
      }
      createRawTexture(ss, Cs, ts, ks, os, Es, Ps) {
        let Os = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          zs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          hs = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const ps = new aC.e(this, 3);
        return ps.baseWidth = Cs, ps.baseHeight = ts, ps.width = Cs, ps.height = ts, ps.format = ks, ps.generateMipMaps = os, ps.samplingMode = Ps, ps.invertY = Es, ps._compression = Os, ps.type = zs, ps._useSRGBBuffer = hs, this._doNotHandleContextLost || (ps._bufferView = ss), ps
      }
      updateRawTexture(ss, Cs, ts, ks) {
        let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Ps = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        ss && (ss._bufferView = Cs, ss.format = ts, ss.invertY = ks, ss._compression = os, ss.type = Es, ss._useSRGBBuffer = Ps)
      }
      bindFramebuffer(ss, Cs, ts, ks, os) {
        this._currentRenderTarget && this.unBindFramebuffer(this._currentRenderTarget), this._currentRenderTarget = ss, this._currentFramebuffer = null, this._cachedViewport && !os && this.setViewport(this._cachedViewport, ts, ks)
      }
      unBindFramebuffer(ss) {
        let Cs = arguments.length > 2 ? arguments[2] : void 0;
        this._currentRenderTarget = null, Cs && Cs(), this._currentFramebuffer = null
      }
      createDynamicVertexBuffer(ss) {
        const Cs = new qt.b;
        return Cs.references = 1, Cs.capacity = 1, Cs
      }
      updateDynamicTexture(ss, Cs, ts) {}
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
      updateDynamicIndexBuffer(ss, Cs) {}
      updateDynamicVertexBuffer(ss, Cs, ts, ks) {}
      _bindTextureDirectly(ss, Cs) {
        return this._boundTexturesCache[this._activeChannel] !== Cs && (this._boundTexturesCache[this._activeChannel] = Cs, !0)
      }
      _bindTexture(ss, Cs) {
        ss < 0 || this._bindTextureDirectly(0, Cs)
      }
      _deleteBuffer(ss) {}
      releaseEffects() {}
      displayLoadingUI() {}
      hideLoadingUI() {}
      set loadingUIText(ss) {}
      flushFramebuffer() {}
      _uploadCompressedDataToTextureDirectly(ss, Cs, ts, ks, os) {}
      _uploadDataToTextureDirectly(ss, Cs) {}
      _uploadArrayBufferViewToTexture(ss, Cs) {}
      _uploadImageToTexture(ss, Cs) {}
    }
    ts(43626), ts(43666), ts(43619);
    async function Xt(ss) {
      const Cs = ss.getInternalTexture();
      if (!Cs || 1 !== Cs.source) return null;
      if (Cs.invertY) {
        const Cs = ss.JY()?.zH();
        if (!(Cs instanceof wt)) return null
      }
      const ts = Cs._buffer;
      let ks, Es = ss.mimeType;
      try {
        ts ? ArrayBuffer.isView(ts) ? ks = ts.buffer.slice(ts.byteOffset, ts.byteOffset + ts.byteLength) : ts instanceof ArrayBuffer ? ks = ts : ts instanceof Blob ? (ks = await ts.arrayBuffer(), Es = ts.type || Es) : "string" === typeof ts ? (ks = await os.Tools.LoadFileAsync(ts), Es = (0, zs.b)(ts) || Es) : "undefined" !== typeof HTMLImageElement && ts instanceof HTMLImageElement && (ks = await os.Tools.LoadFileAsync(ts.src), Es = (0, zs.b)(ts.src) || Es) : (ks = await os.Tools.LoadFileAsync(Cs.url), Es = (0, zs.b)(Cs.url) || Es)
      } catch {
        return null
      }
      if (ks && !Es && Cs.url) {
        const ss = Cs.url.match(/^data:([^;,]+)/);
        Es = ss ? ss[1] : (0, zs.b)(Cs.url)
      }
      return ks && Es ? {
        data: ks,
        mimeType: Es
      } : null
    }
    const At = 1e-6,
      St = new Ts.Color3(.04, .04, .04),
      ut = 1024,
      nt = Ts.Color3.White(),
      vt = Ts.Color3.BlackReadOnly;

    function lt(ss) {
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

    function Vt(ss, Cs, ts) {
      if (Cs < St.r) return 0;
      const ks = St.r,
        os = ss * ts / (1 - St.r) + Cs - 2 * St.r,
        Es = os * os - 4 * ks * (St.r - Cs);
      return Xs.Clamp((-os + Math.sqrt(Es)) / (2 * ks), 0, 1)
    }

    function Gt(ss) {
      const Cs = ss.diffuseColor.toLinearSpace(ss.JY().zH().useExactSrgbConversions).scale(.5),
        ts = ss.alpha,
        ks = function(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Us.n(0, 1),
            ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Us.n(0, .1),
            ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Us.n(0, .1),
            os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Us.n(1300, .1);
          return function(ss, Cs, ts, ks, os) {
            return (1 - ss) * (1 - ss) * (1 - ss) * Cs + 3 * (1 - ss) * (1 - ss) * ss * ts + 3 * (1 - ss) * ss * ss * ks + ss * ss * ss * os
          }(Math.pow(ss / os.x, .333333), Cs.y, ts.y, ks.y, os.y)
        }(Xs.Clamp(ss.specularPower, 0, ut));
      return {
        baseColorFactor: [Cs.r, Cs.g, Cs.b, ts],
        metallicFactor: 0,
        roughnessFactor: ks
      }
    }

    function Ft(ss, Cs) {
      Cs.needAlphaBlending() ? ss.alphaMode = "BLEND" : Cs.needAlphaTesting() && (ss.alphaMode = "MASK", ss.alphaCutoff = Cs.alphaCutOff)
    }

    function Bt(ss, Cs, ts) {
      const ks = new Uint8Array(ss * Cs * 4);
      for (let os = 0; os < ks.length; os += 4) ks[os] = ks[os + 1] = ks[os + 2] = ks[os + 3] = 255;
      return us.d.CreateRGBATexture(ks, ss, Cs, ts)
    }

    function bt(ss) {
      if (ss instanceof Uint8Array) {
        const Cs = ss.length,
          ts = new Float32Array(ss.length);
        for (let ks = 0; ks < Cs; ++ks) ts[ks] = ss[ks] / 255;
        return ts
      }
      if (ss instanceof Float32Array) return ss;
      throw new Error("Unsupported pixel format!")
    }
    class ct {
      constructor(ss) {
        this._exporter = ss, this._textureMap = new Map, this._internalTextureToImage = {}
      }
      getTextureInfo(ss) {
        return ss ? this._textureMap.get(ss.uniqueId) ?? null : null
      }
      async exportStandardMaterialAsync(ss, Cs) {
        const ts = Gt(ss),
          ks = {
            name: ss.name
          };
        if (null == ss.backFaceCulling || ss.backFaceCulling || (ss.twoSidedLighting || os.Tools.Warn(ss.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), ks.doubleSided = !0), Cs) {
          const Cs = [],
            os = ss.diffuseTexture;
          os && Cs.push(this.exportTextureAsync(os).then((ss => {
            ss && (ts.baseColorTexture = ss)
          })));
          const Es = ss.bumpTexture;
          Es && Cs.push(this.exportTextureAsync(Es).then((ss => {
            ss && (ks.normalTexture = ss, 1 !== Es.level && (ks.normalTexture.scale = Es.level))
          })));
          const Ps = ss.emissiveTexture;
          Ps && (ks.emissiveFactor = [1, 1, 1], Cs.push(this.exportTextureAsync(Ps).then((ss => {
            ss && (ks.emissiveTexture = ss)
          }))));
          const Os = ss.ambientTexture;
          Os && Cs.push(this.exportTextureAsync(Os).then((ss => {
            if (ss) {
              const Cs = {
                index: ss.index
              };
              ks.occlusionTexture = Cs
            }
          }))), Cs.length > 0 && (this._exporter._materialNeedsUVsSet.add(ss), await Promise.all(Cs))
        }(ss.alpha < 1 || ss.opacityTexture) && (ss.alphaMode === ns.c.ALPHA_COMBINE ? ks.alphaMode = "BLEND" : os.Tools.Warn(ss.name + ": glTF 2.0 does not support alpha mode: " + ss.alphaMode.toString())), ss.emissiveColor && !ss.emissiveColor.equalsWithEpsilon(vt, At) && (ks.emissiveFactor = ss.emissiveColor.xOs()), ks.pbrMetallicRoughness = ts, Ft(ks, ss), await this._finishMaterialAsync(ks, ss);
        const Es = this._exporter._materials;
        return Es.push(ks), Es.length - 1
      }
      async _finishMaterialAsync(ss, Cs) {
        const ts = await this._exporter._extensionsPostExportMaterialAdditionalTexturesAsync("exportMaterial", ss, Cs),
          ks = [];
        for (const os of ts) ks.push(this.exportTextureAsync(os));
        await Promise.all(ks), await this._exporter._extensionsPostExportMaterialAsync("exportMaterial", ss, Cs)
      }
      _resizeTexturesToSameDimensions(ss, Cs, ts) {
        const ks = ss ? ss.getSize() : {
            width: 0,
            height: 0
          },
          os = Cs ? Cs.getSize() : {
            width: 0,
            height: 0
          };
        let Es, Ps;
        return ks.width < os.width ? (Es = ss && ss instanceof Ss.e ? As.i.CreateResizedCopy(ss, os.width, os.height, !0) : Bt(os.width, os.height, ts), Ps = Cs) : ks.width > os.width ? (Ps = Cs && Cs instanceof Ss.e ? As.i.CreateResizedCopy(Cs, ks.width, ks.height, !0) : Bt(ks.width, ks.height, ts), Es = ss) : (Es = ss, Ps = Cs), {
          texture1: Es,
          texture2: Ps
        }
      }
      async _convertSpecularGlossinessTexturesToMetallicRoughnessAsync(ss, Cs, ts) {
        const ks = new Array;
        if (!ss && !Cs) return await Promise.reject("diffuse and specular glossiness textures are not defined!");
        const os = ss ? ss.JY() : Cs ? Cs.JY() : null;
        if (os) {
          const Es = this._resizeTexturesToSameDimensions(ss, Cs, os),
            Ps = Es.texture1?.getSize();
          let Os, zs;
          const hs = Ps.width,
            ps = Ps.height,
            xs = await Es.texture1.readPixels(),
            Ds = await Es.texture2.readPixels();
          if (!xs) return await Promise.reject("Failed to retrieve pixels from diffuse texture!");
          if (Os = bt(xs), !Ds) return await Promise.reject("Failed to retrieve pixels from specular glossiness texture!");
          zs = bt(Ds);
          const qs = zs.byteLength,
            fs = new Uint8Array(qs),
            Hs = new Uint8Array(qs),
            Ms = 4,
            ws = new Ts.Color3(0, 0, 0);
          let Xs = 0,
            As = 0;
          for (let ss = 0; ss < ps; ++ss)
            for (let Cs = 0; Cs < hs; ++Cs) {
              const ks = (hs * ss + Cs) * Ms,
                Ps = {
                  diffuseColor: new Ts.Color3(Os[ks], Os[ks + 1], Os[ks + 2]).toLinearSpace(os.zH().useExactSrgbConversions).multiply(ts.diffuseColor),
                  specularColor: new Ts.Color3(zs[ks], zs[ks + 1], zs[ks + 2]).toLinearSpace(os.zH().useExactSrgbConversions).multiply(ts.specularColor),
                  glossiness: zs[ks + 3] * ts.glossiness
                },
                ps = this._convertSpecularGlossinessToMetallicRoughness(Ps);
              ws.r = Math.max(ws.r, ps.baseColor.r), ws.g = Math.max(ws.g, ps.baseColor.g), ws.b = Math.max(ws.b, ps.baseColor.b), Xs = Math.max(Xs, ps.metallic), As = Math.max(As, ps.roughness), Hs[ks] = 255 * ps.baseColor.r, Hs[ks + 1] = 255 * ps.baseColor.g, Hs[ks + 2] = 255 * ps.baseColor.b, Hs[ks + 3] = Es.texture1.hasAlpha ? 255 * Os[ks + 3] : 255, fs[ks] = 0, fs[ks + 1] = 255 * ps.roughness, fs[ks + 2] = 255 * ps.metallic, fs[ks + 3] = 255
            }
          const Ss = {
            baseColor: ws,
            metallic: Xs,
            roughness: As
          };
          let us = !1,
            ns = !1;
          for (let ss = 0; ss < ps; ++ss)
            for (let Cs = 0; Cs < hs; ++Cs) {
              const ts = (hs * ss + Cs) * Ms;
              Hs[ts] /= Ss.baseColor.r > At ? Ss.baseColor.r : 1, Hs[ts + 1] /= Ss.baseColor.g > At ? Ss.baseColor.g : 1, Hs[ts + 2] /= Ss.baseColor.b > At ? Ss.baseColor.b : 1;
              const ks = Ts.Color3.FromInts(Hs[ts], Hs[ts + 1], Hs[ts + 2]).toGammaSpace(os.zH().useExactSrgbConversions);
              Hs[ts] = 255 * ks.r, Hs[ts + 1] = 255 * ks.g, Hs[ts + 2] = 255 * ks.b, ks.equalsWithEpsilon(nt, At) || (ns = !0), fs[ts + 1] /= Ss.roughness > At ? Ss.roughness : 1, fs[ts + 2] /= Ss.metallic > At ? Ss.metallic : 1;
              Ts.Color3.FromInts(255, fs[ts + 1], fs[ts + 2]).equalsWithEpsilon(nt, At) || (us = !0)
            }
          return us && ks.push((0, vs.EncodeImageAsync)(fs, hs, ps).then((ss => {
            Ss.metallicRoughnessTextureData = ss
          }))), ns && ks.push((0, vs.EncodeImageAsync)(Hs, hs, ps).then((ss => {
            Ss.baseColorTextureData = ss
          }))), await Promise.all(ks).then((() => Ss))
        }
        return await Promise.reject("_ConvertSpecularGlossinessTexturesToMetallicRoughness: Scene from textures is missing!")
      }
      _convertSpecularGlossinessToMetallicRoughness(ss) {
        const Cs = this._getPerceivedBrightness(ss.diffuseColor),
          ts = this._getPerceivedBrightness(ss.specularColor),
          ks = 1 - this._getMaxComponent(ss.specularColor),
          os = Vt(Cs, ts, ks),
          Es = ss.diffuseColor.scale(ks / (1 - St.r) / Math.max(1 - os, At)),
          Ps = ss.specularColor.subtract(St.scale(1 - os)).scale(1 / Math.max(os, At));
        let Os = Ts.Color3.Lerp(Es, Ps, os * os);
        Os = Os.clampToRef(0, 1, Os);
        return {
          baseColor: Os,
          metallic: os,
          roughness: 1 - ss.glossiness
        }
      }
      _getPerceivedBrightness(ss) {
        return Math.sqrt(.299 * ss.r * ss.r + .587 * ss.g * ss.g + .114 * ss.b * ss.b)
      }
      _getMaxComponent(ss) {
        return Math.max(ss.r, Math.max(ss.g, ss.b))
      }
      async _convertMetalRoughFactorsToMetallicRoughnessAsync(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
        const hs = [],
          ps = {
            baseColor: ss,
            metallic: Cs,
            roughness: ts
          };
        if (zs)
          if (Ps instanceof st) {
            if (Ps.geometryOpacityTexture) {
              const ss = ks && ks.getInternalTexture() ? ks.getInternalTexture().uniqueId : 0,
                Cs = Ps.geometryOpacityTexture && Ps.geometryOpacityTexture.getInternalTexture() ? Ps.geometryOpacityTexture.getInternalTexture().uniqueId : 0,
                ts = Number(`${ss}${Cs}`),
                os = this._textureMap.get(ts);
              os ? Os.baseColorTexture = os : hs.push(zt("baseColorOpacityTexture", xt(ks ? ht(ks, 0) : pt(1), ks ? ht(ks, 1) : pt(1), ks ? ht(ks, 2) : pt(1), ht(Ps.geometryOpacityTexture, 0)), Ps.JY()).then((async ss => {
                const Cs = await this.exportTextureAsync(ss, ts);
                Cs && (Os.baseColorTexture = Cs)
              })))
            } else ks && hs.push(this.exportTextureAsync(ks).then((ss => {
              ss && (Os.baseColorTexture = ss)
            })));
            if (Ps._useMetallicFromMetallicTextureBlue && os) hs.push(this.exportTextureAsync(os).then((ss => {
              ss && (Os.metallicRoughnessTexture = ss)
            })));
            else if (Es || os) {
              const ss = os && os.getInternalTexture() ? os.getInternalTexture().uniqueId : 0,
                Cs = Es && Es.getInternalTexture() ? Es.getInternalTexture().uniqueId : 0,
                ts = Number(`${ss}${Cs}`),
                ks = this._textureMap.get(ts);
              ks ? Os.metallicRoughnessTexture = ks : hs.push(zt("MetalRoughTexture", xt(Ps.ambientOcclusionTexture ? ht(Ps.ambientOcclusionTexture, 0) : pt(1), Es ? ht(Es, 0) : pt(1), os ? ht(os, 0) : pt(1)), Ps.JY()).then((async ss => {
                const Cs = await this.exportTextureAsync(ss, ts);
                Cs && (Os.metallicRoughnessTexture = Cs)
              })))
            }
          } else ks && hs.push(this.exportTextureAsync(ks).then((ss => {
            ss && (Os.baseColorTexture = ss)
          }))), os && hs.push(this.exportTextureAsync(os).then((ss => {
            ss && (Os.metallicRoughnessTexture = ss)
          })));
        return hs.length > 0 && (this._exporter._materialNeedsUVsSet.add(Ps), await Promise.all(hs)), ps
      }
      _getTextureSampler(ss) {
        const Cs = {};
        if (!ss || !(ss instanceof Ss.e)) return Cs;
        const ts = this._getGLTFTextureWrapMode(ss.wrapU);
        10497 !== ts && (Cs.wrapS = ts);
        const ks = this._getGLTFTextureWrapMode(ss.wrapV);
        switch (10497 !== ks && (Cs.wrapT = ks), ss.samplingMode) {
          case Ss.e.LINEAR_LINEAR:
            Cs.magFilter = 9729, Cs.minFilter = 9729;
            break;
          case Ss.e.LINEAR_NEAREST:
            Cs.magFilter = 9729, Cs.minFilter = 9728;
            break;
          case Ss.e.NEAREST_LINEAR:
            Cs.magFilter = 9728, Cs.minFilter = 9729;
            break;
          case Ss.e.NEAREST_LINEAR_MIPLINEAR:
            Cs.magFilter = 9728, Cs.minFilter = 9987;
            break;
          case Ss.e.NEAREST_NEAREST:
            Cs.magFilter = 9728, Cs.minFilter = 9728;
            break;
          case Ss.e.NEAREST_LINEAR_MIPNEAREST:
            Cs.magFilter = 9728, Cs.minFilter = 9985;
            break;
          case Ss.e.LINEAR_NEAREST_MIPNEAREST:
            Cs.magFilter = 9729, Cs.minFilter = 9984;
            break;
          case Ss.e.LINEAR_NEAREST_MIPLINEAR:
            Cs.magFilter = 9729, Cs.minFilter = 9986;
            break;
          case Ss.e.NEAREST_NEAREST_MIPLINEAR:
            Cs.magFilter = 9728, Cs.minFilter = 9986;
            break;
          case Ss.e.LINEAR_LINEAR_MIPLINEAR:
            Cs.magFilter = 9729, Cs.minFilter = 9987;
            break;
          case Ss.e.LINEAR_LINEAR_MIPNEAREST:
            Cs.magFilter = 9729, Cs.minFilter = 9985;
            break;
          case Ss.e.NEAREST_NEAREST_MIPNEAREST:
            Cs.magFilter = 9728, Cs.minFilter = 9984
        }
        return Cs
      }
      _getGLTFTextureWrapMode(ss) {
        switch (ss) {
          case Ss.e.WRAP_ADDRESSMODE:
            return 10497;
          case Ss.e.CLAMP_ADDRESSMODE:
            return 33071;
          case Ss.e.MIRROR_ADDRESSMODE:
            return 33648;
          default:
            return os.Tools.Error(`Unsupported Texture Wrap Mode ${ss}!`), 10497
        }
      }
      async _convertSpecGlossFactorsToMetallicRoughnessAsync(ss, Cs, ts) {
        const ks = {
            diffuseColor: ss._albedoColor,
            specularColor: ss._reflectivityColor,
            glossiness: ss._microSurface
          },
          os = ss._albedoTexture,
          Es = ss._reflectivityTexture,
          Ps = ss._useMicroSurfaceFromReflectivityMapAlpha;
        if (Es && !Ps) return await Promise.reject("_ConvertPBRMaterial: Glossiness values not included in the reflectivity texture are currently not supported");
        if ((os || Es) && ts) {
          this._exporter._materialNeedsUVsSet.add(ss);
          const ts = this._exportTextureSampler(os || Es),
            Ps = await this._convertSpecularGlossinessTexturesToMetallicRoughnessAsync(os, Es, ks),
            Os = this._exporter._textures;
          if (Ps.baseColorTextureData) {
            const ss = await this._exportImageAsync(`baseColor${Os.length}`, Ps.baseColorTextureData);
            Cs.baseColorTexture = this._exportTextureInfo(ss, ts, os?.coordinatesIndex)
          }
          if (Ps.metallicRoughnessTextureData) {
            const ss = await this._exportImageAsync(`metallicRoughness${Os.length}`, Ps.metallicRoughnessTextureData);
            Cs.metallicRoughnessTexture = this._exportTextureInfo(ss, ts, Es?.coordinatesIndex)
          }
          return Ps
        }
        return this._convertSpecularGlossinessToMetallicRoughness(ks)
      }
      async exportPBRMaterialAsync(ss, Cs) {
        const ts = {},
          ks = {
            name: ss.name
          },
          os = ss.isMetallicWorkflow();
        if (os) {
          const Cs = ss._albedoColor,
            ks = ss.alpha;
          Cs && (ts.baseColorFactor = [Cs.r, Cs.g, Cs.b, ks])
        }
        const Es = os ? await this._convertMetalRoughFactorsToMetallicRoughnessAsync(ss._albedoColor, ss._metallic, ss._roughness, ss._albedoTexture, ss._metallicTexture, ss._metallicTexture, ss, ts, Cs) : await this._convertSpecGlossFactorsToMetallicRoughnessAsync(ss, ts, Cs);
        await this._setMetallicRoughnessPbrMaterialAsync(Es, ss, ks, ts, Cs), await this._finishMaterialAsync(ks, ss);
        const Ps = this._exporter._materials;
        return Ps.push(ks), Ps.length - 1
      }
      async _setMetallicRoughnessPbrMaterialAsync(ss, Cs, ts, ks, Es) {
        if (Ft(ts, Cs), ss.baseColor.equalsWithEpsilon(nt, At) && Xs.WithinEpsilon(Cs.alpha, 1, At) || (ks.baseColorFactor = [ss.baseColor.r, ss.baseColor.g, ss.baseColor.b, Cs.alpha]), null != ss.metallic && 1 !== ss.metallic && (ks.metallicFactor = ss.metallic), null != ss.roughness && 1 !== ss.roughness && (ks.roughnessFactor = ss.roughness), null == Cs.backFaceCulling || Cs.backFaceCulling || (Cs._twoSidedLighting || os.Tools.Warn(Cs.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), ts.doubleSided = !0), Es) {
          const ss = [],
            os = Cs instanceof vC ? Cs._bumpTexture : Cs.geometryNormalTexture;
          os && ss.push(this.exportTextureAsync(os).then((ss => {
            ss && (ts.normalTexture = ss, 1 !== os.level && (ts.normalTexture.scale = os.level))
          })));
          const Es = Cs instanceof vC ? Cs._ambientTexture : Cs.ambientOcclusionTexture;
          Es && ss.push(new Promise((async ss => {
            if (Cs instanceof st && ks.metallicRoughnessTexture) {
              const Cs = this._exportTextureSampler(Es),
                ts = this._exporter._textures[ks.metallicRoughnessTexture.index].source,
                os = this._exportTextureInfo(ts, Cs, Es.coordinatesIndex);
              return this._textureMap.set(Es.uniqueId, os), this._exporter._extensionsPostExportTextures("exporter", os, Es), ss(os)
            }
            return ss(await this.exportTextureAsync(Es))
          })).then((async ss => {
            if (ss) {
              const ks = {
                index: ss.index,
                texCoord: ss.texCoord,
                extensions: ss.extensions
              };
              ts.occlusionTexture = ks, ks.strength = Cs instanceof vC ? Cs._ambientTextureStrength : Cs.ambientOcclusionTexture.level
            }
          })));
          const Ps = Cs instanceof vC ? Cs._emissiveTexture : Cs.emissionColorTexture;
          Ps && ss.push(this.exportTextureAsync(Ps).then((ss => {
            ss && (ts.emissiveTexture = ss)
          }))), ss.length > 0 && (this._exporter._materialNeedsUVsSet.add(Cs), await Promise.all(ss))
        }
        const Ps = Cs instanceof vC ? Cs._emissiveColor : Cs.emissionColor;
        Ps.equalsWithEpsilon(vt, At) || (ts.emissiveFactor = Ps.xOs()), ts.pbrMetallicRoughness = ks
      }
      async exportOpenPBRMaterialAsync(ss, Cs) {
        const ts = {},
          ks = {
            name: ss.name
          },
          os = ss.baseColor,
          Es = ss.geometryOpacity;
        os && (ts.baseColorFactor = [os.r, os.g, os.b, Es]);
        const Ps = await this._convertMetalRoughFactorsToMetallicRoughnessAsync(ss.baseColor, ss.baseMetalness, ss.specularRoughness, ss.baseColorTexture, ss.baseMetalnessTexture, ss.specularRoughnessTexture, ss, ts, Cs);
        await this._setMetallicRoughnessPbrMaterialAsync(Ps, ss, ks, ts, Cs), await this._finishMaterialAsync(ks, ss);
        const Os = this._exporter._materials;
        return Os.push(ks), Os.length - 1
      }
      async exportTextureAsync(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ts = this._textureMap.get(Cs ?? ss.uniqueId);
        if (ts) return ts;
        const ks = this._exportTextureSampler(ss),
          os = await this._exportTextureImageAsync(ss);
        return ts = this._exportTextureInfo(os, ks, ss.coordinatesIndex), this._textureMap.set(Cs ?? ss.uniqueId, ts), this._exporter._extensionsPostExportTextures("exporter", ts, ss), ts
      }
      async _exportTextureImageAsync(ss) {
        const Cs = ss.mimeType ?? "none",
          ts = this._internalTextureToImage,
          ks = ss.getInternalTexture().uniqueId;
        ts[ks] = ts[ks] || {};
        let Es = ts[ks][Cs];
        return void 0 === Es && (Es = (async () => {
          const ts = await Xt(ss);
          if (ts && lt(ts.mimeType) && ("none" === Cs || ts.mimeType === Cs)) return await this._exportImageAsync(ss.name, new Blob([ts.data], {
            type: ts.mimeType
          }));
          let ks = "image/png";
          "none" !== Cs && (lt(Cs) ? ks = Cs : (ks = "image/png", os.Tools.Warn(`Unsupported media type: ${Cs}. Exporting texture as PNG.`)));
          const Es = ss.getSize(),
            Ps = await (0, As.g)(ss),
            Os = await (0, vs.EncodeImageAsync)(Ps, Es.width, Es.height, ks);
          return await this._exportImageAsync(ss.name, Os)
        })(), ts[ks][Cs] = Es), await Es
      }
      async _exportImageAsync(ss, Cs) {
        const ts = this._exporter._images;
        let ks;
        if (this._exporter._shouldUseGlb) {
          ks = {
            name: ss,
            mimeType: Cs.type,
            bufferView: void 0
          };
          const ts = await Cs.arrayBuffer(),
            os = this._exporter._bufferManager.createBufferView(new Uint8Array(ts));
          this._exporter._bufferManager.setBufferView(ks, os)
        } else {
          const Es = ss.replace(/\.\/|\/|\.\\|\\/g, "_"),
            Ps = function(ss) {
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
            }(Cs.type);
          let Os = Es + Ps;
          ts.some((ss => ss.uri === Os)) && (Os = `${Es}_${os.Tools.RandomId()}${Ps}`), ks = {
            name: ss,
            uri: Os
          }, this._exporter._imageData[Os] = Cs
        }
        return ts.push(ks), ts.length - 1
      }
      _exportTextureInfo(ss, Cs, ts) {
        const ks = this._exporter._textures;
        let os = ks.findIndex((ts => ts.sampler == Cs && ts.source === ss)); - 1 === os && (os = ks.length, ks.push({
          source: ss,
          sampler: Cs
        }));
        const Es = {
          index: os
        };
        return ts && (Es.texCoord = ts), Es
      }
      _exportTextureSampler(ss) {
        const Cs = this._getTextureSampler(ss),
          ts = this._exporter._samplers,
          ks = ts.findIndex((ss => ss.minFilter === Cs.minFilter && ss.magFilter === Cs.magFilter && ss.wrapS === Cs.wrapS && ss.wrapT === Cs.wrapT));
        return -1 !== ks ? ks : (ts.push(Cs), ts.length - 1)
      }
    }
    var Kt = ts(43659),
      Rt = ts(43779);
    (0, Rt.d)();
    var Lt = ts(40179);
    const gt = ks.Matrix.Compose(new ks.pH(-1, 1, 1), ks.Quaternion.Identity(), ks.pH.Zero());

    function Ut(ss, Cs) {
      if (!(ss instanceof xs.c)) return !1;
      if (Cs) {
        if (!ss.getWorldMatrix().equalsWithEpsilon(ks.Matrix.IdentityReadOnly, Lt.d)) return !1
      } else {
        if (!ss.getWorldMatrix().multiplyToRef(gt, ks.TmpVectors.Matrix[0]).equalsWithEpsilon(ks.Matrix.IdentityReadOnly, Lt.d)) return !1
      }
      return !(ss instanceof Ds.e && ss.geometry)
    }
    const yt = ks.pH.ZeroReadOnly,
      Wt = ks.Quaternion.Identity(),
      it = ks.pH.OneReadOnly,
      rt = new ks.pH(-1, 1, 1);

    function Zt(ss, Cs) {
      const {
        byteOffset: ts,
        byteStride: ks,
        type: os,
        normalized: Es
      } = ss, Ps = ss.getSize(), Os = Cs.reduce(((ss, Cs) => Cs.getTotalVertices() > ss ? Cs.getTotalVertices() : ss), -Number.MAX_VALUE);
      return {
        byteOffset: ts,
        byteStride: ks,
        componentCount: Ps,
        type: os,
        count: Os * Ps,
        normalized: Es,
        totalVertices: Os,
        kind: ss.getKind()
      }
    }

    function Qt(ss) {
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

    function Jt(ss) {
      switch (ss) {
        case ps.h.PositionKind:
        case ps.h.NormalKind:
        case ps.h.TangentKind:
        case ps.h.ColorKind:
        case ps.h.MatricesIndicesKind:
        case ps.h.MatricesIndicesExtraKind:
        case ps.h.MatricesWeightsKind:
        case ps.h.MatricesWeightsExtraKind:
        case ps.h.UVKind:
        case ps.h.UV2Kind:
        case ps.h.UV3Kind:
        case ps.h.UV4Kind:
        case ps.h.UV5Kind:
        case ps.h.UV6Kind:
          return !0
      }
      return !1
    }

    function It(ss) {
      const Cs = Math.sqrt(ss.x * ss.x + ss.y * ss.y + ss.z * ss.z);
      Cs > 0 && (ss.x /= Cs, ss.y /= Cs, ss.z /= Cs)
    }

    function Yt(ss) {
      return ss.x *= -1, ss
    }

    function dt(ss) {
      if (ss.x * ss.x + ss.y * ss.y > .5) {
        const Cs = Math.abs(ss.x),
          ts = Math.abs(ss.y);
        if (Cs > ts) {
          const ts = Math.sign(ss.x);
          ss.x = Cs, ss.y *= -ts, ss.z *= -ts, ss.w *= ts
        } else {
          const Cs = Math.sign(ss.y);
          ss.x *= -Cs, ss.y = ts, ss.z *= Cs, ss.w *= -Cs
        }
      } else {
        const Cs = Math.abs(ss.z),
          ts = Math.abs(ss.w);
        if (Cs > ts) {
          const ts = Math.sign(ss.z);
          ss.x *= -ts, ss.y *= ts, ss.z = Cs, ss.w *= -ts
        } else {
          const Cs = Math.sign(ss.w);
          ss.x *= Cs, ss.y *= -Cs, ss.z *= -Cs, ss.w = ts
        }
      }
      return ss
    }

    function et(ss) {
      ss.Bks(-ss.z, ss.w, ss.x, -ss.y)
    }

    function Nt(ss, Cs) {
      const ts = ks.pH.FromArrayToRef(Cs.translation || [0, 0, 0], 0, ks.TmpVectors.pH[0]),
        os = ks.Quaternion.FromArrayToRef(Cs.rotation || [0, 0, 0, 1], 0, ks.TmpVectors.Quaternion[0]),
        Es = ks.Matrix.ComposeToRef(it, os, ts, ks.TmpVectors.Matrix[0]),
        Ps = ks.pH.FromArrayToRef(ss.translation || [0, 0, 0], 0, ks.TmpVectors.pH[2]),
        Os = ks.Quaternion.FromArrayToRef(ss.rotation || [0, 0, 0, 1], 0, ks.TmpVectors.Quaternion[1]),
        zs = ks.Matrix.ComposeToRef(it, Os, Ps, ks.TmpVectors.Matrix[1]);
      Es.multiplyToRef(zs, zs), zs.decompose(void 0, os, ts), ts.equalsWithEpsilon(yt, Lt.d) ? delete Cs.translation : Cs.translation = ts.xOs(), os.equalsWithEpsilon(Wt, Lt.d) ? delete Cs.rotation : Cs.rotation = os.xOs(), Cs.scale && delete Cs.scale
    }

    function mt(ss, Cs) {
      if (!(Cs instanceof xs.c)) return !1;
      if (!(1 === Cs.getChildren().length && 0 === ss.getChildren().length && ss.parent === Cs)) return !1;
      const ts = ss.JY(),
        ks = ss instanceof Rt.h && !ts.useRightHandedSystem ? rt : it;
      return !!Cs.jx.equalsWithEpsilon(ks, Lt.d) || (Gs.e.Warn(`Cannot collapse node ${ss.name} into parent node ${Cs.name} with modified scaling.`), !1)
    }

    function jt(ss) {
      if (ss instanceof Array) {
        const Cs = new Float32Array(ss);
        return new Uint8Array(Cs.buffer, Cs.byteOffset, Cs.byteLength)
      }
      return ArrayBuffer.isView(ss) ? new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength) : new Uint8Array(ss)
    }

    function sk(ss, Cs) {
      for (const [ts, ks] of Object.entries(ss)) {
        const os = Cs[ts];
        (Array.isArray(ks) && Array.isArray(os) && Ck(ks, os) || ks === os) && delete ss[ts]
      }
      return ss
    }

    function Ck(ss, Cs) {
      return ss.length === Cs.length && ss.every(((ss, ts) => ss === Cs[ts]))
    }
    const tk = new Map([
      [Int8Array, (ss, Cs, ts) => ss.setInt8(Cs, ts)],
      [Uint8Array, (ss, Cs, ts) => ss.setUint8(Cs, ts)],
      [Uint8ClampedArray, (ss, Cs, ts) => ss.setUint8(Cs, ts)],
      [Int16Array, (ss, Cs, ts) => ss.setInt16(Cs, ts, !0)],
      [Uint16Array, (ss, Cs, ts) => ss.setUint16(Cs, ts, !0)],
      [Int32Array, (ss, Cs, ts) => ss.setInt32(Cs, ts, !0)],
      [Uint32Array, (ss, Cs, ts) => ss.setUint32(Cs, ts, !0)],
      [Float32Array, (ss, Cs, ts) => ss.setFloat32(Cs, ts, !0)],
      [Float64Array, (ss, Cs, ts) => ss.setFloat64(Cs, ts, !0)]
    ]);
    class kk {
      writeTypedArray(ss) {
        this._checkGrowBuffer(ss.byteLength);
        const Cs = tk.get(ss.constructor);
        for (let ts = 0; ts < ss.length; ts++) Cs(this._dataView, this._byteOffset, ss[ts]), this._byteOffset += ss.BYTES_PER_ELEMENT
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
        const Cs = this.byteOffset + ss;
        if (Cs > this._data.byteLength) {
          const ss = new Uint8Array(2 * Cs);
          ss.set(this._data), this._data = ss, this._dataView = new DataView(this._data.buffer)
        }
      }
    }

    function Ek(ss) {
      return ss % 4 === 0 ? 4 : ss % 2 === 0 ? 2 : 1
    }
    class Pk {
      constructor() {
        this._bufferViewToData = new Map, this._bufferViewToProperties = new Map, this._accessorToBufferView = new Map
      }
      generateBinary(ss) {
        let Cs = 0;
        this._bufferViewToData.forEach((ss => {
          Cs += ss.byteLength
        }));
        const ts = new kk(Cs),
          ks = Array.from(this._bufferViewToData.keys()).sort(((ss, Cs) => Ek(Cs.byteLength) - Ek(ss.byteLength)));
        for (const os of ks) {
          os.byteOffset = ts.byteOffset, ss.push(os);
          const Cs = ss.length - 1,
            ks = this.getPropertiesWithBufferView(os);
          for (const ss of ks) ss.bufferView = Cs;
          ts.writeTypedArray(this._bufferViewToData.get(os)), this._bufferViewToData.delete(os)
        }
        return ts.getOutputData()
      }
      createBufferView(ss, Cs) {
        const ts = {
          buffer: 0,
          byteOffset: void 0,
          byteLength: ss.byteLength,
          byteStride: Cs
        };
        return this._bufferViewToData.set(ts, ss), ts
      }
      createAccessor(ss, Cs, ts, ks, os, Es, Ps) {
        this._verifyBufferView(ss);
        const Os = {
          bufferView: void 0,
          componentType: ts,
          count: ks,
          type: Cs,
          min: Es?.min,
          max: Es?.max,
          normalized: Ps,
          byteOffset: os
        };
        return this.setBufferView(Os, ss), this._accessorToBufferView.set(Os, ss), Os
      }
      setBufferView(ss, Cs) {
        this._verifyBufferView(Cs);
        this.getPropertiesWithBufferView(Cs).push(ss)
      }
      removeBufferView(ss) {
        const Cs = this.getPropertiesWithBufferView(ss);
        for (const ts of Cs) void 0 !== ts.bufferView && delete ts.bufferView;
        this._bufferViewToData.delete(ss), this._bufferViewToProperties.delete(ss), this._accessorToBufferView.forEach(((Cs, ts) => {
          Cs === ss && (void 0 !== ts.byteOffset && delete ts.byteOffset, this._accessorToBufferView.delete(ts))
        }))
      }
      getBufferView(ss) {
        const Cs = this._accessorToBufferView.get(ss);
        return this._verifyBufferView(Cs), Cs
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
    var Ok = ts(43782);
    (0, Ok.f)();
    var zk = ts(44e3);
    (0, zk.g)();
    var hk = ts(43819),
      pk = ts(44630);
    (0, pk.e)();
    let xk = (() => {
      var ss;
      let Cs, ts, ks = [],
        os = [],
        Es = [],
        Ps = [];
      return ss = class {
        get influence() {
          return this._influence
        }
        set influence(ss) {
          if (this._influence === ss) return;
          const Cs = this._influence;
          this._influence = ss, this.onInfluenceChanged.hasObservers() && this.onInfluenceChanged.notifyObservers(0 === Cs || 0 === ss)
        }
        get animationPropertiesOverride() {
          return !this._animationPropertiesOverride && this._scene ? this._scene.animationPropertiesOverride : this._animationPropertiesOverride
        }
        set animationPropertiesOverride(ss) {
          this._animationPropertiesOverride = ss
        }
        constructor(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            Os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
          this.name = ss, this.animations = [], this._positions = null, this._normals = null, this._tangents = null, this._uvs = null, this._uv2s = null, this._colors = null, this._uniqueId = 0, this.onInfluenceChanged = new tt.e, this._onDataLayoutChanged = new tt.e, this.id = (0, ls.k)(this, ks, void 0), this.morphTargetManager = ((0, ls.k)(this, os), (0, ls.k)(this, Es, null)), this._animationPropertiesOverride = ((0, ls.k)(this, Ps), null), this.id = ss, this.morphTargetManager = Os, this._scene = ts || Hs.e.LastCreatedScene, this.influence = Cs, this._scene && (this._uniqueId = this._scene.getUniqueId())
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
        kxs(ss) {
          const Cs = this.hasPositions;
          this._positions = ss, Cs !== this.hasPositions && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getPositions() {
          return this._positions
        }
        setNormals(ss) {
          const Cs = this.hasNormals;
          this._normals = ss, Cs !== this.hasNormals && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getNormals() {
          return this._normals
        }
        setTangents(ss) {
          const Cs = this.hasTangents;
          this._tangents = ss, Cs !== this.hasTangents && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getTangents() {
          return this._tangents
        }
        setUVs(ss) {
          const Cs = this.hasUVs;
          this._uvs = ss, Cs !== this.hasUVs && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUVs() {
          return this._uvs
        }
        setUV2s(ss) {
          const Cs = this.hasUV2s;
          this._uv2s = ss, Cs !== this.hasUV2s && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUV2s() {
          return this._uv2s
        }
        setColors(ss) {
          const Cs = this.hasColors;
          this._colors = ss, Cs !== this.hasColors && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getColors() {
          return this._colors
        }
        clone() {
          const Cs = lC.c.Clone((() => new ss(this.name, this.influence, this._scene, this.morphTargetManager)), this);
          return Cs._positions = this._positions, Cs._normals = this._normals, Cs._tangents = this._tangents, Cs._uvs = this._uvs, Cs._uv2s = this._uv2s, Cs._colors = this._colors, Cs
        }
        serialize() {
          const ss = {};
          return ss.name = this.name, ss.influence = this.influence, null != this.id && (ss.id = this.id), ss.uniqueId = this.uniqueId, ss.positions = Array.prototype.slice.call(this.getPositions()), this.hasNormals && (ss.normals = Array.prototype.slice.call(this.getNormals())), this.hasTangents && (ss.tangents = Array.prototype.slice.call(this.getTangents())), this.hasUVs && (ss.uvs = Array.prototype.slice.call(this.getUVs())), this.hasUV2s && (ss.uv2s = Array.prototype.slice.call(this.getUV2s())), this.hasColors && (ss.colors = Array.prototype.slice.call(this.getColors())), lC.c.AppendSerializedAnimations(this, ss), ss
        }
        getClassName() {
          return "MorphTarget"
        }
        static Parse(Cs, ts) {
          let ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
          const os = new ss(Cs.name, Cs.influence, ts, ks);
          if (os.kxs(Cs.positions), null != Cs.id && (os.id = Cs.id), Cs.normals && os.setNormals(Cs.normals), Cs.tangents && os.setTangents(Cs.tangents), Cs.uvs && os.setUVs(Cs.uvs), Cs.uv2s && os.setUV2s(Cs.uv2s), Cs.colors && os.setColors(Cs.colors), Cs.animations) {
            for (let ss = 0; ss < Cs.animations.length; ss++) {
              const ts = Cs.animations[ss],
                ks = (0, ZC.e)("BABYLON.Animation");
              ks && os.animations.push(ks.Parse(ts))
            }
            Cs.autoAnimate && ts && ts.beginAnimation(os, Cs.autoAnimateFrom, Cs.autoAnimateTo, Cs.autoAnimateLoop, Cs.autoAnimateSpeed || 1)
          }
          return os
        }
        static FromMesh(Cs, ts, ks) {
          ts || (ts = Cs.name);
          const os = new ss(ts, ks, Cs.JY(), Cs.morphTargetManager);
          return os.kxs(Cs.getVerticesData(ys.m.PositionKind)), Cs.isVerticesDataPresent(ys.m.NormalKind) && os.setNormals(Cs.getVerticesData(ys.m.NormalKind)), Cs.isVerticesDataPresent(ys.m.TangentKind) && os.setTangents(Cs.getVerticesData(ys.m.TangentKind)), Cs.isVerticesDataPresent(ys.m.UVKind) && os.setUVs(Cs.getVerticesData(ys.m.UVKind)), Cs.isVerticesDataPresent(ys.m.UV2Kind) && os.setUV2s(Cs.getVerticesData(ys.m.UV2Kind)), Cs.isVerticesDataPresent(ys.m.ColorKind) && os.setColors(Cs.getVerticesData(ys.m.ColorKind)), os
        }
      }, (() => {
        const Os = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Cs = [(0, Vs.C)()], ts = [(0, Vs.C)()], (0, ls.h)(null, null, Cs, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: ss => "id" in ss,
            get: ss => ss.id,
            set: (ss, Cs) => {
              ss.id = Cs
            }
          },
          metadata: Os
        }, ks, os), (0, ls.h)(null, null, ts, {
          kind: "field",
          name: "morphTargetManager",
          static: !1,
          private: !1,
          access: {
            has: ss => "morphTargetManager" in ss,
            get: ss => ss.morphTargetManager,
            set: (ss, Cs) => {
              ss.morphTargetManager = Cs
            }
          },
          metadata: Os
        }, Es, Ps), Os && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Os
        })
      })(), ss
    })();
    var Dk, qk = ts(44692),
      fk = ts(43814);
    ! function(ss) {
      ss[ss.INTANGENT = 0] = "INTANGENT", ss[ss.OUTTANGENT = 1] = "OUTTANGENT"
    }(Dk || (Dk = {}));
    class Hk {
      static _IsTransformable(ss) {
        return ss && (ss instanceof xs.c || ss instanceof Ok.e || ss instanceof fk.c)
      }
      static _CreateNodeAnimation(ss, Cs, ts, ks, Es) {
        if (this._IsTransformable(ss)) {
          const Ps = [],
            Os = [],
            zs = Cs.getKeys(),
            hs = Hk._CalculateMinMaxKeyFrames(zs),
            ps = Hk._DeduceInterpolation(zs, ts, ks),
            xs = ps.interpolationType,
            Ds = ps.shouldBakeAnimation;
          if (Ds ? Hk._CreateBakedAnimation(ss, Cs, ts, hs.min, hs.max, Cs.framePerSecond, Es, Ps, Os, hs, ks) : "LINEAR" === xs || "STEP" === xs ? Hk._CreateLinearOrStepAnimation(ss, Cs, ts, Ps, Os, ks) : "CUBICSPLINE" === xs ? Hk._CreateCubicSplineAnimation(ss, Cs, ts, Ps, Os, ks) : Hk._CreateBakedAnimation(ss, Cs, ts, hs.min, hs.max, Cs.framePerSecond, Es, Ps, Os, hs, ks), Ps.length && Os.length) {
            return {
              inputs: Ps,
              outputs: Os,
              samplerInterpolation: xs,
              inputsMin: Ds ? hs.min : os.Tools.FloatRound(hs.min / Cs.framePerSecond),
              inputsMax: Ds ? hs.max : os.Tools.FloatRound(hs.max / Cs.framePerSecond)
            }
          }
        }
        return null
      }
      static _DeduceAnimationInfo(ss) {
        let Cs = null,
          ts = "VEC3",
          ks = !1;
        const Es = ss.targetProperty.split(".");
        switch (Es[0]) {
          case "jx":
            Cs = "scale";
            break;
          case "position":
            Cs = "translation";
            break;
          case "rotation":
            ts = "VEC4", Cs = "rotation";
            break;
          case "rotationQuaternion":
            ts = "VEC4", ks = !0, Cs = "rotation";
            break;
          case "influence":
            ts = "SCALAR", Cs = "weights";
            break;
          default:
            os.Tools.Error(`Unsupported animatable property ${Es[0]}`)
        }
        return Cs ? {
          animationChannelTargetPath: Cs,
          dataAccessorType: ts,
          useQuaternion: ks
        } : (os.Tools.Error("animation channel target path and data accessor type could be deduced"), null)
      }
      static _CreateNodeAnimationFromNodeAnimations(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs, ps) {
        let xs;
        if (Hk._IsTransformable(ss) && ss.animations)
          for (const Ds of ss.animations) {
            if (ps && !ps(Ds)) continue;
            const os = Hk._DeduceAnimationInfo(Ds);
            os && (xs = {
              name: Ds.name,
              samplers: [],
              channels: []
            }, Hk._AddAnimation(`${Ds.name}`, Ds.hasRunningRuntimeAnimations ? Cs : xs, ss, Ds, os.dataAccessorType, os.animationChannelTargetPath, ks, Es, Ps, Os, os.useQuaternion, zs, hs), xs.samplers.length && xs.channels.length && ts.push(xs))
          }
      }
      static _CreateMorphTargetAnimationFromMorphTargetAnimations(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs, ps) {
        let xs;
        if (ss instanceof qk.b) {
          const os = ss.morphTargetManager;
          if (os)
            for (let Ds = 0; Ds < os.numTargets; ++Ds) {
              const qs = os.getTarget(Ds);
              for (const fs of qs.animations) {
                if (ps && !ps(fs)) continue;
                const qs = new pk.c(`${fs.name}`, "influence", fs.framePerSecond, fs.dataType, fs.hs, fs.enableBlending),
                  Hs = [],
                  Ts = fs.getKeys();
                for (let ss = 0; ss < Ts.length; ++ss) {
                  const Cs = Ts[ss];
                  for (let ss = 0; ss < os.numTargets; ++ss) ss == Ds ? Hs.push(Cs) : Hs.push({
                    frame: Cs.frame,
                    value: 0
                  })
                }
                qs.setKeys(Hs, !0);
                const Ms = Hk._DeduceAnimationInfo(qs);
                Ms && (xs = {
                  name: qs.name,
                  samplers: [],
                  channels: []
                }, Hk._AddAnimation(fs.name, fs.hasRunningRuntimeAnimations ? Cs : xs, ss, qs, Ms.dataAccessorType, Ms.animationChannelTargetPath, ks, Es, Ps, Os, Ms.useQuaternion, zs, hs, os.numTargets), xs.samplers.length && xs.channels.length && ts.push(xs))
              }
            }
        }
      }
      static _CreateNodeAndMorphAnimationFromAnimationGroups(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs) {
        let ps;
        if (ss.animationGroups) {
          const xs = ss.animationGroups;
          for (const Ds of xs) {
            const xs = new Map,
              qs = new Map,
              fs = new Set,
              Hs = Ds.to - Ds.from;
            ps = {
              name: Ds.name,
              channels: [],
              samplers: []
            };
            for (let Cs = 0; Cs < Ds.targetedAnimations.length; ++Cs) {
              const hs = Ds.targetedAnimations[Cs],
                Hs = hs.target,
                Ts = hs.animation;
              if (zs && !zs(Ts)) continue;
              const Ms = Os.has(Hs);
              if (this._IsTransformable(Hs) || 1 === Hs.length && this._IsTransformable(Hs[0])) {
                const ss = Hk._DeduceAnimationInfo(hs.animation);
                if (ss) {
                  const Cs = this._IsTransformable(Hs) ? Hs : this._IsTransformable(Hs[0]) ? Hs[0] : null;
                  Cs && Hk._AddAnimation(`${Ts.name}`, ps, Cs, Ts, ss.dataAccessorType, ss.animationChannelTargetPath, ts, ks, os, Es, ss.useQuaternion, Ps, Ms)
                }
              } else if (Hs instanceof xk || 1 === Hs.length && Hs[0] instanceof xk) {
                if (Hk._DeduceAnimationInfo(hs.animation)) {
                  const Cs = Hs instanceof xk ? Hs : Hs[0];
                  if (Cs) {
                    const ts = ss.morphTargetManagers.find((ss => {
                      for (let ts = 0; ts < ss.numTargets; ++ts)
                        if (ss.getTarget(ts) === Cs) return !0;
                      return !1
                    }));
                    if (ts) {
                      const ks = ss.meshes.find((ss => ss.morphTargetManager === ts));
                      ks && (xs.has(ks) || xs.set(ks, new Map), xs.get(ks)?.set(Cs, Ts), fs.add(ks), qs.set(ks, Ts))
                    }
                  }
                }
              }
            }
            fs.forEach((ss => {
              const Cs = ss.morphTargetManager;
              let Os = null;
              const zs = [],
                hs = qs.get(ss).getKeys(),
                fs = hs.length;
              for (let ts = 0; ts < fs; ++ts)
                for (let ks = 0; ks < Cs.numTargets; ++ks) {
                  const os = Cs.getTarget(ks),
                    Es = xs.get(ss);
                  if (Es) {
                    const Cs = Es.get(os);
                    Cs ? (Os || (Os = new pk.c(`${Ds.name}_${ss.name}_MorphWeightAnimation`, "influence", Cs.framePerSecond, pk.c.ANIMATIONTYPE_FLOAT, Cs.hs, Cs.enableBlending)), zs.push(Cs.getKeys()[ts])) : zs.push({
                      frame: Ds.from + Hs / fs * ts,
                      value: os.influence,
                      inTangent: hs[0].inTangent ? 0 : void 0,
                      outTangent: hs[0].outTangent ? 0 : void 0
                    })
                  }
                }
              Os.setKeys(zs, !0);
              const Ts = Hk._DeduceAnimationInfo(Os);
              Ts && Hk._AddAnimation(`${Ds.name}_${ss.name}_MorphWeightAnimation`, ps, ss, Os, Ts.dataAccessorType, Ts.animationChannelTargetPath, ts, ks, os, Es, Ts.useQuaternion, Ps, !1, Cs?.numTargets)
            })), ps.channels.length && ps.samplers.length && (hs?.set(Ds, Cs.length), Cs.push(ps))
          }
        }
      }
      static _AddAnimation(ss, Cs, ts, os, Es, Ps, Os, zs, hs, ps, xs, Ds, qs, fs) {
        const Hs = Hk._CreateNodeAnimation(ts, os, Ps, xs, Ds);
        let Ts, Ms, ws, Xs, As, Ss;
        if (Hs) {
          if (fs) {
            let ss, Cs = 0;
            const ts = [];
            for (; Hs.inputs.length > 0;) ss = Hs.inputs.shift(), Cs % fs == 0 && ts.push(ss), Cs++;
            Hs.inputs = ts
          }
          const ss = Os.get(ts),
            os = new Float32Array(Hs.inputs);
          Ts = zs.createBufferView(os), Ms = zs.createAccessor(Ts, "SCALAR", 5126, Hs.inputs.length, void 0, {
            min: [Hs.inputsMin],
            max: [Hs.inputsMax]
          }), ps.push(Ms), ws = ps.length - 1;
          const hs = new ks.Quaternion,
            xs = new ks.pH,
            Ds = new ks.pH,
            us = ts instanceof Ok.e,
            ns = Qt(Es),
            vs = new Float32Array(Hs.outputs.length * ns);
          Hs.outputs.forEach((function(ss, Cs) {
            let ts = ss;
            switch (Ps) {
              case "translation":
                qs && (ks.pH.FromArrayToRef(ss, 0, Ds), Yt(Ds), Ds.toArray(ts));
                break;
              case "rotation":
                4 === ss.length ? ks.Quaternion.FromArrayToRef(ss, 0, hs) : (ts = new Array(4), ks.pH.FromArrayToRef(ss, 0, xs), ks.Quaternion.FromEulerVectorToRef(xs, hs)), qs && (dt(hs), us && et(hs)), hs.toArray(ts)
            }
            vs.set(ts, Cs * ns)
          })), Ts = zs.createBufferView(vs), Ms = zs.createAccessor(Ts, Es, 5126, Hs.outputs.length), ps.push(Ms), Xs = ps.length - 1, As = {
            interpolation: Hs.samplerInterpolation,
            input: ws,
            output: Xs
          }, Cs.samplers.push(As), Ss = {
            sampler: Cs.samplers.length - 1,
            target: {
              node: ss,
              path: Ps
            }
          }, Cs.channels.push(Ss)
        }
      }
      static _CreateBakedAnimation(ss, Cs, ts, Es, Ps, Os, zs, hs, ps, xs, Ds) {
        let qs;
        const fs = ks.Quaternion.Identity();
        let Hs, Ts, Ms, ws, Xs, As = null,
          Ss = null;
        xs.min = os.Tools.FloatRound(Es / Os);
        const us = Cs.getKeys();
        for (let ks = 0, ns = us.length; ks < ns; ++ks) {
          if (Ts = us[ks], ks + 1 < ns)
            if (Ms = us[ks + 1], Ts.value.equals && Ts.value.equals(Ms.value) || Ts.value === Ms.value) {
              if (0 !== ks) continue;
              Xs = Ts.frame
            } else Xs = Ms.frame;
          else {
            if (ws = us[ks - 1], Ts.value.equals && Ts.value.equals(ws.value) || Ts.value === ws.value) continue;
            Xs = Ps
          }
          if (Xs)
            for (let ks = Ts.frame; ks <= Xs; ks += zs) {
              if (Hs = os.Tools.FloatRound(ks / Os), Hs === As) continue;
              As = Hs, Ss = Hs;
              const Es = {
                key: 0,
                repeatCount: 0,
                hs: Cs.hs
              };
              qs = Cs._interpolate(ks, Es), Hk._SetInterpolatedValue(ss, qs, Hs, Cs, ts, fs, hs, ps, Ds)
            }
        }
        Ss && (xs.max = Ss)
      }
      static _ConvertFactorToVector3OrQuaternion(ss, Cs, ts, Es, Ps) {
        const Os = Hk._GetBasePositionRotationOrScale(Cs, Es, Ps),
          zs = ts.targetProperty.split("."),
          hs = zs ? zs[1] : "",
          ps = Ps ? ks.Quaternion.FromArray(Os).normalize() : ks.pH.FromArray(Os);
        switch (hs) {
          case "x":
          case "y":
          case "z":
            ps[hs] = ss;
            break;
          case "w":
            ps.w = ss;
            break;
          default:
            os.Tools.Error(`glTFAnimation: Unsupported component name "${hs}"!`)
        }
        return ps
      }
      static _SetInterpolatedValue(ss, Cs, ts, os, Es, Ps, Os, zs, hs) {
        let ps;
        Os.push(ts), "weights" !== Es ? (os.dataType === pk.c.ANIMATIONTYPE_FLOAT && (Cs = this._ConvertFactorToVector3OrQuaternion(Cs, ss, os, Es, hs)), "rotation" === Es ? (hs ? Ps = Cs : (ps = Cs, ks.Quaternion.RotationYawPitchRollToRef(ps.y, ps.x, ps.z, Ps)), zs.push(Ps.xOs())) : (ps = Cs, zs.push(ps.xOs()))) : zs.push([Cs])
      }
      static _CreateLinearOrStepAnimation(ss, Cs, ts, ks, os, Es) {
        for (const Ps of Cs.getKeys()) ks.push(Ps.frame / Cs.framePerSecond), Hk._AddKeyframeValue(Ps, Cs, os, ts, ss, Es)
      }
      static _CreateCubicSplineAnimation(ss, Cs, ts, ks, os, Es) {
        Cs.getKeys().forEach((function(Ps) {
          ks.push(Ps.frame / Cs.framePerSecond), Hk._AddSplineTangent(Dk.INTANGENT, os, ts, "CUBICSPLINE", Ps, Es), Hk._AddKeyframeValue(Ps, Cs, os, ts, ss, Es), Hk._AddSplineTangent(Dk.OUTTANGENT, os, ts, "CUBICSPLINE", Ps, Es)
        }))
      }
      static _GetBasePositionRotationOrScale(ss, Cs, ts) {
        let os;
        if ("rotation" === Cs)
          if (ts) {
            os = (ss.rotationQuaternion ?? ks.Quaternion.Identity()).xOs()
          } else {
            os = (ss.rotation ?? ks.pH.Zero()).xOs()
          }
        else if ("translation" === Cs) {
          os = (ss.position ?? ks.pH.Zero()).xOs()
        } else {
          os = (ss.jx ?? ks.pH.One()).xOs()
        }
        return os
      }
      static _AddKeyframeValue(ss, Cs, ts, Es, Ps, Os) {
        let zs;
        const hs = Cs.dataType;
        if (hs === pk.c.ANIMATIONTYPE_VECTOR3) {
          let Cs = ss.value.xOs();
          if ("rotation" === Es) {
            const ss = ks.pH.FromArray(Cs);
            Cs = ks.Quaternion.RotationYawPitchRoll(ss.y, ss.x, ss.z).xOs()
          }
          ts.push(Cs)
        } else if (hs === pk.c.ANIMATIONTYPE_FLOAT) {
          if ("weights" === Es) ts.push([ss.value]);
          else if (zs = this._ConvertFactorToVector3OrQuaternion(ss.value, Ps, Cs, Es, Os), zs) {
            if ("rotation" === Es) {
              const ss = Os ? zs : ks.Quaternion.RotationYawPitchRoll(zs.y, zs.x, zs.z).normalize();
              ts.push(ss.xOs())
            }
            ts.push(zs.xOs())
          }
        } else hs === pk.c.ANIMATIONTYPE_QUATERNION ? ts.push(ss.value.normalize().xOs()) : os.Tools.Error("glTFAnimation: Unsupported key frame values for animation!")
      }
      static _DeduceInterpolation(ss, Cs, ts) {
        let ks, os, Es = !1;
        if ("rotation" === Cs && !ts) return {
          interpolationType: "LINEAR",
          shouldBakeAnimation: !0
        };
        for (let Ps = 0, Os = ss.length; Ps < Os; ++Ps)
          if (os = ss[Ps], os.inTangent || os.outTangent)
            if (ks) {
              if ("CUBICSPLINE" !== ks) {
                ks = "LINEAR", Es = !0;
                break
              }
            } else ks = "CUBICSPLINE";
        else if (ks) {
          if ("CUBICSPLINE" === ks || os.interpolation && 1 === os.interpolation && "STEP" !== ks) {
            ks = "LINEAR", Es = !0;
            break
          }
        } else ks = os.interpolation && 1 === os.interpolation ? "STEP" : "LINEAR";
        return ks || (ks = "LINEAR"), {
          interpolationType: ks,
          shouldBakeAnimation: Es
        }
      }
      static _AddSplineTangent(ss, Cs, ts, os, Es, Ps) {
        let Os;
        const zs = ss === Dk.INTANGENT ? Es.inTangent : Es.outTangent;
        if ("CUBICSPLINE" === os) {
          if ("rotation" === ts)
            if (zs)
              if (Ps) Os = zs.xOs();
              else {
                const ss = zs;
                Os = ks.Quaternion.RotationYawPitchRoll(ss.y, ss.x, ss.z).xOs()
              }
          else Os = [0, 0, 0, 0];
          else Os = "weights" === ts ? zs ? [zs] : [0] : zs ? zs.xOs() : [0, 0, 0];
          Cs.push(Os)
        }
      }
      static _CalculateMinMaxKeyFrames(ss) {
        let Cs = 1 / 0,
          ts = -1 / 0;
        return ss.forEach((function(ss) {
          Cs = Math.min(Cs, ss.frame), ts = Math.max(ts, ss.frame)
        })), {
          min: Cs,
          max: ts
        }
      }
    }

    function Tk(ss, Cs, ts, Es, Ps, Os) {
      const zs = {
          attributes: {},
          influence: ss.influence,
          name: ss.name
        },
        hs = Cs.geometry;
      if (!hs) return os.Tools.Warn("Attempted to export morph target data from a mesh without geometry. This should not happen."), zs;
      const xs = Os ? -1 : 1,
        Ds = ks.pH.Zero();
      let qs, fs;
      if (ss.hasPositions) {
        const Es = ss.getPositions(),
          Os = hs.getVerticesData(ps.h.PositionKind);
        if (Os) {
          const ss = new Float32Array(Os.length),
            Cs = [1 / 0, 1 / 0, 1 / 0],
            os = [-1 / 0, -1 / 0, -1 / 0];
          fs = Os.length / 3, qs = 0;
          for (let ts = qs; ts < fs; ++ts) {
            const Ps = ks.pH.FromArray(Os, 3 * ts);
            ks.pH.FromArray(Es, 3 * ts).subtractToRef(Ps, Ds), Ds.x *= xs, Cs[0] = Math.min(Cs[0], Ds.x), os[0] = Math.max(os[0], Ds.x), Cs[1] = Math.min(Cs[1], Ds.y), os[1] = Math.max(os[1], Ds.y), Cs[2] = Math.min(Cs[2], Ds.z), os[2] = Math.max(os[2], Ds.z), ss[3 * ts] = Ds.x, ss[3 * ts + 1] = Ds.y, ss[3 * ts + 2] = Ds.z
          }
          const hs = ts.createBufferView(ss, 12),
            ps = ts.createAccessor(hs, "VEC3", 5126, Es.length / 3, 0, {
              min: Cs,
              max: os
            });
          Ps.push(ps), zs.attributes.POSITION = Ps.length - 1
        } else os.Tools.Warn(`Morph target positions for mesh ${Cs.name} were not exported. Mesh does not have position vertex data`)
      }
      if (ss.hasNormals) {
        const Es = ss.getNormals(),
          Os = hs.getVerticesData(ps.h.NormalKind);
        if (Os) {
          const ss = new Float32Array(Os.length);
          fs = Os.length / 3, qs = 0;
          for (let ts = qs; ts < fs; ++ts) {
            const Cs = ks.pH.FromArray(Os, 3 * ts).normalize();
            ks.pH.FromArray(Es, 3 * ts).normalize().subtractToRef(Cs, Ds), ss[3 * ts] = Ds.x * xs, ss[3 * ts + 1] = Ds.y, ss[3 * ts + 2] = Ds.z
          }
          const Cs = ts.createBufferView(ss, 12),
            os = ts.createAccessor(Cs, "VEC3", 5126, Es.length / 3, 0);
          Ps.push(os), zs.attributes.NORMAL = Ps.length - 1
        } else os.Tools.Warn(`Morph target normals for mesh ${Cs.name} were not exported. Mesh does not have normals vertex data`)
      }
      if (ss.hasTangents) {
        const Es = ss.getTangents(),
          Os = hs.getVerticesData(ps.h.TangentKind);
        if (Os) {
          fs = Os.length / 4;
          const ss = new Float32Array(3 * fs);
          qs = 0;
          for (let ts = qs; ts < fs; ++ts) {
            const Cs = ks.pH.FromArray(Os, 4 * ts);
            It(Cs);
            const os = ks.pH.FromArray(Es, 3 * ts);
            It(os), os.subtractToRef(Cs, Ds), ss[3 * ts] = Ds.x * xs, ss[3 * ts + 1] = Ds.y, ss[3 * ts + 2] = Ds.z
          }
          const Cs = ts.createBufferView(ss, 12),
            os = ts.createAccessor(Cs, "VEC3", 5126, fs, 0);
          Ps.push(os), zs.attributes.TANGENT = Ps.length - 1
        } else os.Tools.Warn(`Morph target tangents for mesh ${Cs.name} were not exported. Mesh does not have tangents vertex data`)
      }
      if (ss.hasColors) {
        const Es = ss.getColors(),
          Os = hs.getVerticesData(ps.h.ColorKind),
          xs = hs.getVertexBuffer(ps.h.ColorKind);
        if (Os && xs) {
          const ss = xs.getSize();
          fs = Os.length / ss;
          const Cs = new Float32Array(fs * ss);
          qs = 0;
          for (let ts = qs; ts < fs; ++ts)
            if (3 === ss) {
              const os = ks.pH.FromArray(Os, ts * ss);
              ks.pH.FromArray(Es, ts * ss).subtractToRef(os, Ds), Cs[3 * ts] = Ds.x, Cs[3 * ts + 1] = Ds.y, Cs[3 * ts + 2] = Ds.z
            } else if (4 === ss) {
            const os = new ks.Vector4,
              Ps = ks.Vector4.FromArray(Os, ts * ss);
            ks.Vector4.FromArray(Es, ts * ss).subtractToRef(Ps, os), Cs[4 * ts] = os.x, Cs[4 * ts + 1] = os.y, Cs[4 * ts + 2] = os.z, Cs[4 * ts + 3] = os.w
          } else os.Tools.Warn(`Unsupported number of components for color attribute: ${ss}`);
          const hs = ts.createBufferView(Cs, 4 * ss),
            ps = ts.createAccessor(hs, 3 === ss ? "VEC3" : "VEC4", 5126, fs, 0);
          Ps.push(ps), zs.attributes.COLOR_0 = Ps.length - 1
        } else os.Tools.Warn(`Morph target colors for mesh ${Cs.name} were not exported. Mesh does not have colors vertex data`)
      }
      return zs
    }
    var Mk = ts(56476);
    class wk {}
    wk.DEFAULT_COLOR = Is.c.White(), wk.DEFAULT_WIDTH_ATTENUATED = 1, wk.DEFAULT_WIDTH = .1;
    var Xk = ts(44624);
    class Ak {
      constructor(ss) {
        this._paths = [], this._tempPaths = [], this._holes = [], this._resolution = ss
      }
      moveTo(ss, Cs) {
        this._currentPath = new Xk.k(ss, Cs), this._tempPaths.push(this._currentPath)
      }
      lineTo(ss, Cs) {
        this._currentPath.addLineTo(ss, Cs)
      }
      quadraticCurveTo(ss, Cs, ts, ks) {
        this._currentPath.addQuadraticCurveTo(ss, Cs, ts, ks, this._resolution)
      }
      bezierCurveTo(ss, Cs, ts, ks, os, Es) {
        this._currentPath.addBezierCurveTo(ss, Cs, ts, ks, os, Es, this._resolution)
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

    function Sk(ss, Cs, ts, ks, os, Es) {
      const Ps = Es.glyphs[ss] || Es.glyphs["?"];
      if (!Ps) return null;
      const Os = new Ak(os);
      if (Ps.o) {
        const ss = Ps.o.split(" ");
        for (let os = 0, Es = ss.length; os < Es;) {
          switch (ss[os++]) {
            case "m": {
              const Es = parseInt(ss[os++]) * Cs + ts,
                Ps = parseInt(ss[os++]) * Cs + ks;
              Os.moveTo(Es, Ps);
              break
            }
            case "l": {
              const Es = parseInt(ss[os++]) * Cs + ts,
                Ps = parseInt(ss[os++]) * Cs + ks;
              Os.lineTo(Es, Ps);
              break
            }
            case "q": {
              const Es = parseInt(ss[os++]) * Cs + ts,
                Ps = parseInt(ss[os++]) * Cs + ks,
                zs = parseInt(ss[os++]) * Cs + ts,
                hs = parseInt(ss[os++]) * Cs + ks;
              Os.quadraticCurveTo(zs, hs, Es, Ps);
              break
            }
            case "b": {
              const Es = parseInt(ss[os++]) * Cs + ts,
                Ps = parseInt(ss[os++]) * Cs + ks,
                zs = parseInt(ss[os++]) * Cs + ts,
                hs = parseInt(ss[os++]) * Cs + ks,
                ps = parseInt(ss[os++]) * Cs + ts,
                xs = parseInt(ss[os++]) * Cs + ks;
              Os.bezierCurveTo(zs, hs, ps, xs, Es, Ps);
              break
            }
          }
        }
      }
      return Os.extractHoles(), {
        offsetX: Ps.ha * Cs,
        shapePath: Os
      }
    }

    function uk(ss, Cs, ts, ks) {
      const os = Array.from(ss),
        Es = Cs / ks.resolution,
        Ps = (ks.boundingBox.yMax - ks.boundingBox.yMin + ks.underlineThickness) * Es,
        Os = [];
      let zs = 0,
        hs = 0;
      for (let ps = 0; ps < os.length; ps++) {
        const ss = os[ps];
        if ("\n" === ss) zs = 0, hs -= Ps;
        else {
          const Cs = Sk(ss, Es, zs, hs, ts, ks);
          Cs && (zs += Cs.offsetX, Os.push(Cs.shapePath))
        }
      }
      return Os
    }
    class nk {
      static ConvertPoints(ss, Cs) {
        if (ss.length && Array.isArray(ss) && "number" === typeof ss[0]) return [ss];
        if (ss.length && Array.isArray(ss[0]) && "number" === typeof ss[0][0]) return ss;
        if (ss.length && !Array.isArray(ss[0]) && ss[0] instanceof Us.r) {
          const Cs = [];
          for (let ts = 0; ts < ss.length; ts++) {
            const ks = ss[ts];
            Cs.push(ks.x, ks.y, ks.z)
          }
          return [Cs]
        }
        if (ss.length > 0 && Array.isArray(ss[0]) && ss[0].length > 0 && ss[0][0] instanceof Us.r) {
          const Cs = [],
            ts = ss;
          for (const ss of ts) Cs.push(ss.flatMap((ss => [ss.x, ss.y, ss.z])));
          return Cs
        }
        if (ss instanceof Float32Array) {
          if (Cs?.floatArrayStride) {
            const ts = [],
              ks = 3 * Cs.floatArrayStride;
            for (let Cs = 0; Cs < ss.length; Cs += ks) {
              const os = new Array(ks);
              for (let ts = 0; ts < ks; ts++) os[ts] = ss[Cs + ts];
              ts.push(os)
            }
            return ts
          }
          return [Array.from(ss)]
        }
        if (ss.length && ss[0] instanceof Float32Array) {
          const Cs = [];
          for (const ts of ss) Cs.push(Array.from(ts));
          return Cs
        }
        return []
      }
      static OmitZeroLengthPredicate(ss, Cs, ts) {
        const ks = [];
        return Cs.subtract(ss).lengthSquared() > 0 && ks.push([ss, Cs]), ts.subtract(Cs).lengthSquared() > 0 && ks.push([Cs, ts]), ss.subtract(ts).lengthSquared() > 0 && ks.push([ts, ss]), 0 === ks.length ? null : ks
      }
      static OmitDuplicatesPredicate(ss, Cs, ts, ks) {
        const os = [];
        return nk._SearchInPoints(ss, Cs, ks) || os.push([ss, Cs]), nk._SearchInPoints(Cs, ts, ks) || os.push([Cs, ts]), nk._SearchInPoints(ts, ss, ks) || os.push([ts, ss]), 0 === os.length ? null : os
      }
      static _SearchInPoints(ss, Cs, ts) {
        for (const ks of ts)
          for (let ts = 0; ts < ks.length; ts++)
            if (ks[ts]?.equals(ss) && (ks[ts + 1]?.equals(Cs) || ks[ts - 1]?.equals(Cs))) return !0;
        return !1
      }
      static MeshesToLines(ss, Cs) {
        const ts = [];
        for (let ks = 0; ks < ss.length; ks++) {
          const os = ss[ks],
            Es = os.getVerticesData(ys.m.PositionKind),
            Ps = os.DOs();
          if (Es && Ps)
            for (let ss = 0, Os = 0; ss < Ps.length; ss++) {
              const zs = 3 * Ps[Os++],
                hs = 3 * Ps[Os++],
                ps = 3 * Ps[Os++],
                xs = new Us.r(Es[zs], Es[zs + 1], Es[zs + 2]),
                Ds = new Us.r(Es[hs], Es[hs + 1], Es[hs + 2]),
                qs = new Us.r(Es[ps], Es[ps + 1], Es[ps + 2]);
              if (Cs) {
                const Os = Cs(xs, Ds, qs, ts, ss, zs, os, ks, Es, Ps);
                if (Os)
                  for (const ss of Os) ts.push(ss)
              } else ts.push([xs, Ds], [Ds, qs], [qs, xs])
            }
        }
        return ts
      }
      static ToVector3Array(ss) {
        if (Array.isArray(ss[0])) {
          const Cs = [],
            ts = ss;
          for (const ss of ts) {
            const ts = [];
            for (let Cs = 0; Cs < ss.length; Cs += 3) ts.push(new Us.r(ss[Cs], ss[Cs + 1], ss[Cs + 2]));
            Cs.push(ts)
          }
          return Cs
        }
        const Cs = ss,
          ts = [];
        for (let ks = 0; ks < Cs.length; ks += 3) ts.push(new Us.r(Cs[ks], Cs[ks + 1], Cs[ks + 2]));
        return ts
      }
      static ToNumberArray(ss) {
        return ss.flatMap((ss => [ss.x, ss.y, ss.z]))
      }
      static GetPointsCountInfo(ss) {
        const Cs = new Array(ss.length);
        let ts = 0;
        for (let ks = ss.length; ks--;) Cs[ks] = ss[ks].length / 3, ts += Cs[ks];
        return {
          total: ts,
          counts: Cs
        }
      }
      static GetLineLength(ss) {
        if (0 === ss.length) return 0;
        let Cs;
        Cs = "number" === typeof ss[0] ? nk.ToVector3Array(ss) : ss;
        const ts = Us.j.pH[0];
        let ks = 0;
        for (let os = 0; os < Cs.length - 1; os++) {
          const ss = Cs[os];
          ks += Cs[os + 1].subtractToRef(ss, ts).length()
        }
        return ks
      }
      static GetLineLengthArray(ss, Cs) {
        const ts = Cs ? new Float32Array(Cs, 0, ss.length / 3) : new Float32Array(ss.length / 3);
        let ks = 0;
        for (let os = 0, Es = ss.length / 3 - 1; os < Es; os++) {
          let Cs = ss[3 * os + 0],
            Es = ss[3 * os + 1],
            Ps = ss[3 * os + 2];
          Cs -= ss[3 * os + 3], Es -= ss[3 * os + 4], Ps -= ss[3 * os + 5];
          ks += Math.sqrt(Cs * Cs + Es * Es + Ps * Ps), ts[os + 1] = ks
        }
        return ts
      }
      static SegmentizeSegmentByCount(ss, Cs, ts) {
        const ks = [],
          os = Cs.subtract(ss),
          Es = Us.j.pH[0];
        Es.tks(ts);
        const Ps = Us.j.pH[1];
        os.divideToRef(Es, Ps);
        let Os = ss.clone();
        ks.push(Os);
        for (let zs = 0; zs < ts; zs++) Os = Os.clone(), ks.push(Os.addInPlace(Ps));
        return ks
      }
      static SegmentizeLineBySegmentLength(ss, Cs) {
        const ts = ss[0] instanceof Us.r ? nk.GetLineSegments(ss) : "number" === typeof ss[0] ? nk.GetLineSegments(nk.ToVector3Array(ss)) : ss,
          ks = [];
        for (const os of ts)
          if (os.length > Cs) {
            const ss = nk.SegmentizeSegmentByCount(os.point1, os.point2, Math.ceil(os.length / Cs));
            for (const Cs of ss) ks.push(Cs)
          } else ks.push(os.point1), ks.push(os.point2);
        return ks
      }
      static SegmentizeLineBySegmentCount(ss, Cs) {
        const ts = "number" === typeof ss[0] ? nk.ToVector3Array(ss) : ss,
          ks = nk.GetLineLength(ts) / Cs;
        return nk.SegmentizeLineBySegmentLength(ts, ks)
      }
      static GetLineSegments(ss) {
        const Cs = [];
        for (let ts = 0; ts < ss.length - 1; ts++) {
          const ks = ss[ts],
            os = ss[ts + 1],
            Es = os.subtract(ks).length();
          Cs.push({
            point1: ks,
            point2: os,
            length: Es
          })
        }
        return Cs
      }
      static GetMinMaxSegmentLength(ss) {
        const Cs = nk.GetLineSegments(ss).sort((ss => ss.length));
        return {
          min: Cs[0].length,
          max: Cs[Cs.length - 1].length
        }
      }
      static GetPositionOnLineByVisibility(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const os = Cs * ts;
        let Es = 0,
          Ps = 0;
        const Os = ss.length;
        for (let hs = 0; hs < Os; hs++) {
          if (os <= Es + ss[hs].length) {
            Ps = hs;
            break
          }
          Es += ss[hs].length
        }
        const zs = (os - Es) / ss[Ps].length;
        return ss[Ps].point2.subtractToRef(ss[Ps].point1, Us.j.pH[0]), Us.j.pH[0].scaleToRef(zs, Us.j.pH[1]), ks || Us.j.pH[1].addInPlace(ss[Ps].point1), Us.j.pH[1].clone()
      }
      static GetCircleLinePoints(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss,
          os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2 * Math.PI / Cs;
        const Es = [];
        for (let Ps = 0; Ps <= Cs; Ps++) Es.push(new Us.r(Math.cos(Ps * os) * ss, Math.sin(Ps * os) * ks, ts));
        return Es
      }
      static GetBezierLinePoints(ss, Cs, ts, ks) {
        return Xk.g.CreateQuadraticBezier(ss, Cs, ts, ks).getPoints().flatMap((ss => [ss.x, ss.y, ss.z]))
      }
      static GetArrowCap(ss, Cs, ts, ks, os) {
        let Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Ps = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        return {
          points: [ss.clone(), ss.add(Cs.multiplyByFloats(ts, ts, ts))],
          widths: [ks, os, Es, Ps]
        }
      }
      static GetPointsFromText(ss, Cs, ts, ks) {
        let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          Es = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        const Ps = [],
          Os = uk(ss, Cs, ts, ks);
        for (const zs of Os) {
          for (const ss of zs.paths) {
            const Cs = [],
              ts = ss.getPoints();
            for (const ss of ts) Cs.push(ss.x, ss.y, os);
            Ps.push(Cs)
          }
          if (Es)
            for (const ss of zs.holes) {
              const Cs = [],
                ts = ss.getPoints();
              for (const ss of ts) Cs.push(ss.x, ss.y, os);
              Ps.push(Cs)
            }
        }
        return Ps
      }
      static Color3toRGBAUint8(ss) {
        const Cs = new Uint8Array(4 * ss.length);
        for (let ts = 0, ks = 0; ts < ss.length; ts++) Cs[ks++] = 255 * ss[ts].r, Cs[ks++] = 255 * ss[ts].g, Cs[ks++] = 255 * ss[ts].b, Cs[ks++] = 255;
        return Cs
      }
      static CreateColorsTexture(ss, Cs, ts, ks) {
        const os = ks.zH().getCaps().maxTextureSize ?? 1,
          Es = Cs.length > os ? os : Cs.length,
          Ps = Math.ceil(Cs.length / os);
        Ps > 1 && (Cs = [...Cs, ...Array(Es * Ps - Cs.length).fill(Cs[0])]);
        const Os = nk.Color3toRGBAUint8(Cs),
          zs = new us.d(Os, Es, Ps, Dt.d.TEXTUREFORMAT_RGBA, ks, !1, !0, ts);
        return zs.name = ss, zs
      }
      static PrepareEmptyColorsTexture(ss) {
        if (!wk.EmptyColorsTexture) {
          const Cs = new Uint8Array(4);
          wk.EmptyColorsTexture = new us.d(Cs, 1, 1, Dt.d.TEXTUREFORMAT_RGBA, ss, !1, !1, us.d.NEAREST_NEAREST), wk.EmptyColorsTexture.name = "grlEmptyColorsTexture", wk.EmptyColorsTexture.mY.addOnce((() => {
            wk.EmptyColorsTexture = null
          }))
        }
        return wk.EmptyColorsTexture
      }
      static DisposeEmptyColorsTexture() {
        wk.EmptyColorsTexture?.dispose(), wk.EmptyColorsTexture = null
      }
      static BooleanToNumber(ss) {
        return ss ? 1 : 0
      }
    }
    class vk extends Ws.e {
      constructor() {
        super(...arguments), this.GREASED_LINE_HAS_COLOR = !1, this.GREASED_LINE_SIZE_ATTENUATION = !1, this.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = !1, this.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = !1, this.GREASED_LINE_CAMERA_FACING = !0, this.GREASED_LINE_USE_OFFSETS = !1
      }
    }
    class lk extends is.b {
      isCompatible(ss) {
        return !0
      }
      constructor(ss, Cs, ts) {
        ts = ts || {
          color: wk.DEFAULT_COLOR
        };
        const ks = new vk;
        ks.GREASED_LINE_HAS_COLOR = !!ts.color && !ts.useColors, ks.GREASED_LINE_SIZE_ATTENUATION = ts.sizeAttenuation ?? !1, ks.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === ts.colorDistributionType, ks.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = (Cs ?? ss.JY()).useRightHandedSystem, ks.GREASED_LINE_CAMERA_FACING = ts.cameraFacing ?? !0, super(ss, lk.GREASED_LINE_MATERIAL_NAME, 200, ks, !0, !0), this.colorsTexture = null, this._forceGLSL = !1, this._forceGLSL = ts?.forceGLSL || lk.ForceGLSL, this._scene = Cs ?? ss.JY(), this._engine = this._scene.zH(), this._cameraFacing = ts.cameraFacing ?? !0, this.visibility = ts.visibility ?? 1, this.useDash = ts.useDash ?? !1, this.dashRatio = ts.dashRatio ?? .5, this.dashOffset = ts.dashOffset ?? 0, this.width = ts.width ? ts.width : ts.sizeAttenuation ? wk.DEFAULT_WIDTH_ATTENUATED : wk.DEFAULT_WIDTH, this._sizeAttenuation = ts.sizeAttenuation ?? !1, this.colorMode = ts.colorMode ?? 0, this._color = ts.color ?? null, this.useColors = ts.useColors ?? !1, this._colorsDistributionType = ts.colorDistributionType ?? 0, this.colorsSampling = ts.colorsSampling ?? us.d.NEAREST_NEAREST, this._colors = ts.colors ?? null, this.dashCount = ts.dashCount ?? 1, this.resolution = ts.resolution ?? new Us.n(this._engine.getRenderWidth(), this._engine.getRenderHeight()), ts.colorsTexture ? this.colorsTexture = ts.colorsTexture : this._colors ? this.colorsTexture = nk.CreateColorsTexture(`${ss.name}-colors-texture`, this._colors, this.colorsSampling, this._scene) : (this._color = this._color ?? wk.DEFAULT_COLOR, nk.PrepareEmptyColorsTexture(this._scene)), this._engine.mY.add((() => {
          nk.DisposeEmptyColorsTexture()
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
        const Cs = [{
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
        return this._cameraFacing && Cs.push({
          name: "grl_projection",
          size: 16,
          type: "mat4"
        }, {
          name: "grl_aspect_resolution_lineWidth",
          size: 4,
          type: "vec4"
        }), 1 === ss && Cs.push({
          name: "viewProjection",
          size: 16,
          type: "mat4"
        }), {
          ubo: Cs,
          vertex: this._cameraFacing && this._isGLSL(ss) ? "\n                    uniform vec4 grl_aspect_resolution_lineWidth;\n                    uniform mat4 grl_projection;\n    " : "",
          fragment: this._isGLSL(ss) ? "\n                    uniform vec4 grl_dashOptions;\n                    uniform vec2 grl_textureSize;\n                    uniform vec4 grl_colorMode_visibility_colorsWidth_useColors;\n                    uniform vec3 grl_singleColor;\n    " : ""
        }
      }
      get isEnabled() {
        return !0
      }
      bindForSubMesh(ss) {
        if (this._cameraFacing) {
          ss.Hks("grl_projection", this._scene.getProjectionMatrix()), this._isGLSL(this._material.shaderLanguage) || ss.Hks("viewProjection", this._scene.getTransformMatrix());
          const Cs = Us.j.Vector4[0];
          Cs.x = this._aspect, Cs.y = this._resolution.x, Cs.z = this._resolution.y, Cs.w = this.width, ss.updateVector4("grl_aspect_resolution_lineWidth", Cs)
        }
        const Cs = Us.j.Vector4[0];
        Cs.x = nk.BooleanToNumber(this.useDash), Cs.y = this._dashArray, Cs.z = this.dashOffset, Cs.w = this.dashRatio, ss.updateVector4("grl_dashOptions", Cs);
        const ts = Us.j.Vector4[1];
        ts.x = this.colorMode, ts.y = this.visibility, ts.z = this.colorsTexture ? this.colorsTexture.getSize().width : 0, ts.w = nk.BooleanToNumber(this.useColors), ss.updateVector4("grl_colorMode_visibility_colorsWidth_useColors", ts), this._color && ss.updateColor3("grl_singleColor", this._color);
        const ks = this.colorsTexture ?? wk.EmptyColorsTexture;
        ss.setTexture("grl_colors", ks), ss.updateFloat2("grl_textureSize", ks?.getSize().width ?? 1, ks?.getSize().height ?? 1)
      }
      prepareDefines(ss, Cs, ts) {
        ss.GREASED_LINE_HAS_COLOR = !!this.color && !this.useColors, ss.GREASED_LINE_SIZE_ATTENUATION = this._sizeAttenuation, ss.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === this._colorsDistributionType, ss.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = Cs.useRightHandedSystem, ss.GREASED_LINE_CAMERA_FACING = this._cameraFacing, ss.GREASED_LINE_USE_OFFSETS = !!ts.offsets
      }
      getClassName() {
        return lk.GREASED_LINE_MATERIAL_NAME
      }
      getCustomCode(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._isGLSL(Cs) ? function(ss, Cs) {
          if ("vertex" === ss) {
            const ss = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute float grl_widths;\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute vec3 grl_offsets;\n                #endif\n                attribute float grl_colorPointers;\n                varying float grlCounters;\n                varying float grlColorPointer;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute vec4 grl_previousAndSide;\n                    attribute vec4 grl_nextAndCounters;\n\n                    vec2 grlFix( vec4 i, float aspect ) {\n                        vec2 res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute vec3 grl_slopes;\n                    attribute float grl_counters;\n                #endif\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    vec3 grlPositionOffset = grl_offsets;\n                #else\n                    vec3 grlPositionOffset = vec3(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (grl_slopes * grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                grlColorPointer = grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    float grlAspect = grl_aspect_resolution_lineWidth.x;\n                    float grlBaseWidth = grl_aspect_resolution_lineWidth.w;\n\n                    vec3 grlPrevious = grl_previousAndSide.xyz;\n                    float grlSide = grl_previousAndSide.w;\n\n                    vec3 grlNext = grl_nextAndCounters.xyz;\n                    grlCounters = grl_nextAndCounters.w;\n                    float grlWidth = grlBaseWidth * grl_widths;\n                    \n                    vec3 worldDir = normalize(grlNext - grlPrevious);\n                    vec3 nearPosition = positionUpdated + (worldDir * 0.01);\n                    mat4 grlMatrix = viewProjection * finalWorld;\n                    vec4 grlFinalPosition = grlMatrix * vec4(positionUpdated , 1.0);\n                    vec4 screenNearPos = grlMatrix * vec4(nearPosition, 1.0);\n                    vec2 grlLinePosition = grlFix(grlFinalPosition, grlAspect);\n                    vec2 grlLineNearPosition = grlFix(screenNearPos, grlAspect);\n                    vec2 grlDir = normalize(grlLineNearPosition - grlLinePosition);\n\n                    vec4 grlNormal = vec4(-grlDir.y, grlDir.x, 0., 1.);\n\n                    #ifdef GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM\n                        grlNormal.xy *= -.5 * grlWidth;\n                    #else\n                        grlNormal.xy *= .5 * grlWidth;\n                    #endif\n\n                    grlNormal *= grl_projection;\n\n                    #ifdef GREASED_LINE_SIZE_ATTENUATION\n                        grlNormal.xy *= grlFinalPosition.w;\n                        grlNormal.xy /= (vec4(grl_aspect_resolution_lineWidth.yz, 0., 1.) * grl_projection).xy;\n                    #endif\n\n                    grlFinalPosition.xy += grlNormal.xy * grlSide;\n                    gl_Position = grlFinalPosition;\n\n                    vPositionW = vec3(grlFinalPosition);\n                #else\n                    grlCounters = grl_counters;\n                #endif\n                "
            };
            return Cs && (ss["!gl_Position\\=viewProjection\\*worldPos;"] = "//"), ss
          }
          return "fragment" === ss ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying float grlCounters;\n                    varying float grlColorPointer;\n                    uniform sampler2D grl_colors;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    float grlColorMode = grl_colorMode_visibility_colorsWidth_useColors.x;\n                    float grlVisibility = grl_colorMode_visibility_colorsWidth_useColors.y;\n                    float grlColorsWidth = grl_colorMode_visibility_colorsWidth_useColors.z;\n                    float grlUseColors = grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    float grlUseDash = grl_dashOptions.x;\n                    float grlDashArray = grl_dashOptions.y;\n                    float grlDashOffset = grl_dashOptions.z;\n                    float grlDashRatio = grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(grlCounters, grlVisibility);\n                    if(grlFinalColor.a == 0.) discard;\n\n                    if(grlUseDash == 1.){\n                        grlFinalColor.a *= ceil(mod(grlCounters + grlDashOffset, grlDashArray) - (grlDashArray * grlDashRatio));\n                        if (grlFinalColor.a == 0.) discard;\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor.rgb = grl_singleColor;\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor.rgb += grl_singleColor;\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor.rgb *= grl_singleColor;\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                vec4 grlColor = texture2D(grl_colors, vec2(grlCounters, 0.), 0.);\n                            #else\n                                vec2 lookup = vec2(fract(grlColorPointer / grl_textureSize.x), 1.0 - floor(grlColorPointer / grl_textureSize.x) / max(grl_textureSize.y - 1.0, 1.0));\n                                vec4 grlColor = texture2D(grl_colors, lookup, 0.0);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n                "
          } : null
        }(ss, this._cameraFacing) : function(ss, Cs) {
          if ("vertex" === ss) {
            const ss = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute grl_widths: f32;\n                attribute grl_colorPointers: f32;\n                varying grlCounters: f32;\n                varying grlColorPointer: f32;\n\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute grl_offsets: vec3f;   \n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute grl_previousAndSide : vec4f;\n                    attribute grl_nextAndCounters : vec4f;\n\n                    fn grlFix(i: vec4f, aspect: f32) -> vec2f {\n                        var res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute grl_slopes: f32;\n                    attribute grl_counters: f32;\n                #endif\n\n\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    var grlPositionOffset: vec3f = input.grl_offsets;\n                #else\n                    var grlPositionOffset = vec3f(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (input.grl_slopes * input.grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                vertexOutputs.grlColorPointer = input.grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    let grlAspect: f32 = uniforms.grl_aspect_resolution_lineWidth.x;\n                    let grlBaseWidth: f32 = uniforms.grl_aspect_resolution_lineWidth.w;\n\n                    let grlPrevious: vec3f = input.grl_previousAndSide.xyz;\n                    let grlSide: f32 = input.grl_previousAndSide.w;\n\n                    let grlNext: vec3f = input.grl_nextAndCounters.xyz;\n                    vertexOutputs.grlCounters = input.grl_nextAndCounters.w;\n\n                    let grlWidth: f32 = grlBaseWidth * input.grl_widths;\n\n                    let worldDir: vec3f = normalize(grlNext - grlPrevious);\n                    let nearPosition: vec3f = positionUpdated + (worldDir * 0.01);\n                    let grlMatrix: mat4x4f = uniforms.viewProjection * finalWorld;\n                    let grlFinalPosition: vec4f = grlMatrix * vec4f(positionUpdated, 1.0); \n                    let screenNearPos: vec4f = grlMatrix * vec4(nearPosition, 1.0);\n                    let grlLinePosition: vec2f = grlFix(grlFinalPosition, grlAspect);\n                    let grlLineNearPosition: vec2f = grlFix(screenNearPos, grlAspect);\n                    let grlDir: vec2f = normalize(grlLineNearPosition - grlLinePosition);\n\n                    var grlNormal: vec4f = vec4f(-grlDir.y, grlDir.x, 0.0, 1.0);\n\n                    let grlHalfWidth: f32 = 0.5 * grlWidth;\n                    #if defined(GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM)\n                        grlNormal.x *= -grlHalfWidth;\n                        grlNormal.y *= -grlHalfWidth;\n                    #else\n                        grlNormal.x *= grlHalfWidth;\n                        grlNormal.y *= grlHalfWidth;\n                    #endif\n\n                    grlNormal *= uniforms.grl_projection;\n\n                    #if defined(GREASED_LINE_SIZE_ATTENUATION)\n                        grlNormal.x *= grlFinalPosition.w;\n                        grlNormal.y *= grlFinalPosition.w;\n\n                        let pr = vec4f(uniforms.grl_aspect_resolution_lineWidth.yz, 0.0, 1.0) * uniforms.grl_projection;\n                        grlNormal.x /= pr.x;\n                        grlNormal.y /= pr.y;\n                    #endif\n\n                    vertexOutputs.position = vec4f(grlFinalPosition.xy + grlNormal.xy * grlSide, grlFinalPosition.z, grlFinalPosition.w);\n                    vertexOutputs.vPositionW = vertexOutputs.position.xyz;\n                \n                #else\n                    vertexOutputs.grlCounters = input.grl_counters;\n                #endif\n                "
            };
            return Cs && (ss["!vertexOutputs\\.position\\s=\\sscene\\.viewProjection\\s\\*\\sworldPos;"] = "//"), ss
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
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const ks = this._colors?.length ?? 0;
        if (this._colors = ss, null !== ss && 0 !== ss.length) {
          if (!Cs || ts)
            if (this.colorsTexture && ks === ss.length && !ts) {
              const Cs = nk.Color3toRGBAUint8(ss);
              this.colorsTexture.update(Cs)
            } else this.colorsTexture?.dispose(), this.colorsTexture = nk.CreateColorsTexture(`${this._material.name}-colors-texture`, ss, this.colorsSampling, this._scene)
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
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        null === this._color && null !== ss || null !== this._color && null === ss ? (this._color = ss, Cs || this.markAllDefinesAsDirty()) : this._color = ss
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
          Cs = {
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
        return this._colors && (Cs.colors = this._colors), this._color && (Cs.color = this._color), ss.greasedLineMaterialOptions = Cs, ss
      }
      parse(ss, Cs, ts) {
        super.parse(ss, Cs, ts);
        const ks = ss.greasedLineMaterialOptions;
        this.colorsTexture?.dispose(), ks.color && this.setColor(ks.color, !0), ks.colorDistributionType && (this.colorsDistributionType = ks.colorDistributionType), ks.colors && (this.colors = ks.colors), ks.colorsSampling && (this.colorsSampling = ks.colorsSampling), ks.colorMode && (this.colorMode = ks.colorMode), ks.useColors && (this.useColors = ks.useColors), ks.visibility && (this.visibility = ks.visibility), ks.useDash && (this.useDash = ks.useDash), ks.dashCount && (this.dashCount = ks.dashCount), ks.dashRatio && (this.dashRatio = ks.dashRatio), ks.dashOffset && (this.dashOffset = ks.dashOffset), ks.width && (this.width = ks.width), ks.sizeAttenuation && (this.sizeAttenuation = ks.sizeAttenuation), ks.resolution && (this.resolution = ks.resolution), this.colors ? this.colorsTexture = nk.CreateColorsTexture(`${this._material.name}-colors-texture`, this.colors, this.colorsSampling, Cs) : nk.PrepareEmptyColorsTexture(Cs), this.markAllDefinesAsDirty()
      }
      copyTo(ss) {
        const Cs = ss;
        Cs.colorsTexture?.dispose(), this._colors && (Cs.colorsTexture = nk.CreateColorsTexture(`${Cs._material.name}-colors-texture`, this._colors, Cs.colorsSampling, this._scene)), Cs.setColor(this.color, !0), Cs.colorsDistributionType = this.colorsDistributionType, Cs.colorsSampling = this.colorsSampling, Cs.colorMode = this.colorMode, Cs.useColors = this.useColors, Cs.visibility = this.visibility, Cs.useDash = this.useDash, Cs.dashCount = this.dashCount, Cs.dashRatio = this.dashRatio, Cs.dashOffset = this.dashOffset, Cs.width = this.width, Cs.sizeAttenuation = this.sizeAttenuation, Cs.resolution = this.resolution, Cs.markAllDefinesAsDirty()
      }
      _isGLSL(ss) {
        return 0 === ss || this._forceGLSL
      }
    }
    lk.GREASED_LINE_MATERIAL_NAME = "GreasedLinePluginMaterial", lk.ForceGLSL = !1;
    var Vk = ts(43954),
      Gk = ts(43967),
      ak = ts(41868),
      Fk = ts(44028),
      Bk = ts(43425);
    class bk extends Fk.q {
      constructor(ss, Cs, ks) {
        const os = Cs.zH(),
          Es = os.isWebGPU && !(ks.forceGLSL || bk.ForceGLSL),
          Ps = ["COLOR_DISTRIBUTION_TYPE_LINE 1.", "COLOR_DISTRIBUTION_TYPE_SEGMENT 0.", "COLOR_MODE_SET 0.", "COLOR_MODE_ADD 1.", "COLOR_MODE_MULTIPLY 2."];
        Cs.useRightHandedSystem && Ps.push("GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM");
        const Os = ["position", "grl_widths", "grl_offsets", "grl_colorPointers"];
        ks.cameraFacing ? (Ps.push("GREASED_LINE_CAMERA_FACING"), Os.push("grl_previousAndSide", "grl_nextAndCounters")) : (Os.push("grl_slopes"), Os.push("grl_counters"));
        const zs = ["grlColorsWidth", "grlUseColors", "grlWidth", "grlColor", "grl_colorModeAndColorDistributionType", "grlResolution", "grlAspect", "grlAizeAttenuation", "grlDashArray", "grlDashOffset", "grlDashRatio", "grlUseDash", "grlVisibility", "grlColors"];
        if (Es || zs.push("world", "viewProjection", "view", "projection"), super(ss, Cs, {
            vertex: "greasedLine",
            fragment: "greasedLine"
          }, {
            uniformBuffers: Es ? ["Scene", "Mesh"] : void 0,
            attributes: Os,
            uniforms: zs,
            samplers: Es ? [] : ["grlColors"],
            defines: Ps,
            extraInitializationsAsync: async () => {
              Es ? await Promise.all([ts.e(686).then((() => ts(67759))), ts.e(743).then((() => ts(67767)))]) : await Promise.all([ts.e(679).then((() => ts(67772))), ts.e(744).then((() => ts(67776)))])
            },
            shaderLanguage: Es ? 1 : 0
          }), this._color = Is.c.White(), this._colorsDistributionType = 0, this._colorsTexture = null, ks = ks || {
            color: wk.DEFAULT_COLOR
          }, this.visibility = ks.visibility ?? 1, this.useDash = ks.useDash ?? !1, this.dashRatio = ks.dashRatio ?? .5, this.dashOffset = ks.dashOffset ?? 0, this.dashCount = ks.dashCount ?? 1, this.width = ks.width ? ks.width : ks.sizeAttenuation && ks.cameraFacing ? wk.DEFAULT_WIDTH_ATTENUATED : wk.DEFAULT_WIDTH, this.sizeAttenuation = ks.sizeAttenuation ?? !1, this.color = ks.color ?? Is.c.White(), this.useColors = ks.useColors ?? !1, this.colorsDistributionType = ks.colorDistributionType ?? 0, this.colorsSampling = ks.colorsSampling ?? us.d.NEAREST_NEAREST, this.colorMode = ks.colorMode ?? 0, this._colors = ks.colors ?? null, this._cameraFacing = ks.cameraFacing ?? !0, this.resolution = ks.resolution ?? new Us.n(os.getRenderWidth(), os.getRenderHeight()), ks.colorsTexture ? this.colorsTexture = ks.colorsTexture : this._colors ? this.colorsTexture = nk.CreateColorsTexture(`${this.name}-colors-texture`, this._colors, this.colorsSampling, Cs) : (this._color = this._color ?? wk.DEFAULT_COLOR, this.colorsTexture = nk.PrepareEmptyColorsTexture(Cs)), Es) {
          const ss = new Bk.c;
          ss.setParameters(), ss.samplingMode = this.colorsSampling, this.setTextureSampler("grlColorsSampler", ss)
        }
        os.mY.add((() => {
          nk.DisposeEmptyColorsTexture()
        }))
      }
      dispose() {
        this._colorsTexture && this._colorsTexture !== wk.EmptyColorsTexture && this._colorsTexture.dispose(), super.dispose()
      }
      _setColorModeAndColorDistributionType() {
        this.setVector2("grl_colorModeAndColorDistributionType", new Us.n(this._colorMode, this._colorsDistributionType))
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
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const ks = this._colors?.length ?? 0;
        if (this._colors = ss, null !== ss && 0 !== ss.length) {
          if (!Cs || ts)
            if (this._colorsTexture && ks === ss.length && !ts) {
              const Cs = nk.Color3toRGBAUint8(ss);
              this._colorsTexture.update(Cs)
            } else this._colorsTexture && this._colorsTexture !== wk.EmptyColorsTexture && this._colorsTexture.dispose(), this.colorsTexture = nk.CreateColorsTexture(`${this.name}-colors-texture`, ss, this.colorsSampling, this.JY())
        } else {
          this._colorsTexture && this._colorsTexture !== wk.EmptyColorsTexture && this._colorsTexture.dispose();
          const ss = this.JY();
          ss && (this.colorsTexture = nk.PrepareEmptyColorsTexture(ss))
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
        this._useColors = ss, this.setFloat("grlUseColors", nk.BooleanToNumber(ss))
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
        this._useDash = ss, this.setFloat("grlUseDash", nk.BooleanToNumber(ss))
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
        this._sizeAttenuation = ss, this.setFloat("grlSizeAttenuation", nk.BooleanToNumber(ss))
      }
      get color() {
        return this._color
      }
      set color(ss) {
        this.setColor(ss)
      }
      setColor(ss) {
        ss = ss ?? wk.DEFAULT_COLOR, this._color = ss, this.setColor3("grlColor", ss)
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
          Cs = {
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
        return this._colors && (Cs.colors = this._colors), ss.greasedLineMaterialOptions = Cs, ss
      }
      parse(ss, Cs, ts) {
        const ks = ss.greasedLineMaterialOptions;
        this._colorsTexture?.dispose(), ks.color && (this.color = ks.color), ks.colorDistributionType && (this.colorsDistributionType = ks.colorDistributionType), ks.colorsSampling && (this.colorsSampling = ks.colorsSampling), ks.colorMode && (this.colorMode = ks.colorMode), ks.useColors && (this.useColors = ks.useColors), ks.visibility && (this.visibility = ks.visibility), ks.useDash && (this.useDash = ks.useDash), ks.dashCount && (this.dashCount = ks.dashCount), ks.dashRatio && (this.dashRatio = ks.dashRatio), ks.dashOffset && (this.dashOffset = ks.dashOffset), ks.width && (this.width = ks.width), ks.sizeAttenuation && (this.sizeAttenuation = ks.sizeAttenuation), ks.resolution && (this.resolution = ks.resolution), ks.colors ? this.colorsTexture = nk.CreateColorsTexture(`${this.name}-colors-texture`, ks.colors, this.colorsSampling, this.JY()) : this.colorsTexture = nk.PrepareEmptyColorsTexture(Cs), this._cameraFacing = ks.cameraFacing ?? !0, this.setDefine("GREASED_LINE_CAMERA_FACING", this._cameraFacing)
      }
    }
    var ck, Kk, Rk;
    bk.ForceGLSL = !1,
      function(ss) {
        ss[ss.POINTS_MODE_POINTS = 0] = "POINTS_MODE_POINTS", ss[ss.POINTS_MODE_PATHS = 1] = "POINTS_MODE_PATHS"
      }(ck || (ck = {})),
      function(ss) {
        ss[ss.FACES_MODE_SINGLE_SIDED = 0] = "FACES_MODE_SINGLE_SIDED", ss[ss.FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING = 1] = "FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING", ss[ss.FACES_MODE_DOUBLE_SIDED = 2] = "FACES_MODE_DOUBLE_SIDED"
      }(Kk || (Kk = {})),
      function(ss) {
        ss[ss.AUTO_DIRECTIONS_FROM_FIRST_SEGMENT = 0] = "AUTO_DIRECTIONS_FROM_FIRST_SEGMENT", ss[ss.AUTO_DIRECTIONS_FROM_ALL_SEGMENTS = 1] = "AUTO_DIRECTIONS_FROM_ALL_SEGMENTS", ss[ss.AUTO_DIRECTIONS_ENHANCED = 2] = "AUTO_DIRECTIONS_ENHANCED", ss[ss.AUTO_DIRECTIONS_FACE_TO = 3] = "AUTO_DIRECTIONS_FACE_TO", ss[ss.AUTO_DIRECTIONS_NONE = 99] = "AUTO_DIRECTIONS_NONE"
      }(Rk || (Rk = {}));
    class Lk extends Vk.b {
      constructor(ss, Cs, ts) {
        super(ss, Cs, null, null, !1, !1), this.name = ss, this._options = ts, this._lazy = !1, this._updatable = !1, this._engine = Cs.zH(), this._lazy = ts.lazy ?? !1, this._updatable = ts.updatable ?? !1, this._vertexPositions = [], this._indices = [], this._uvs = [], this._points = [], this._colorPointers = ts.colorPointers ?? [], this._widths = ts.widths ?? new Array(ts.points.length).fill(1)
      }
      getClassName() {
        return "GreasedLineMesh"
      }
      _updateWidthsWithValue(ss) {
        let Cs = 0;
        for (const ks of this._points) Cs += ks.length;
        const ts = Cs / 3 * 2 - this._widths.length;
        for (let ks = 0; ks < ts; ks++) this._widths.push(ss)
      }
      updateLazy() {
        this._setPoints(this._points), this._options.colorPointers || this._updateColorPointers(), this._createVertexBuffers(this._options.ribbonOptions?.smoothShading), !this.DH && this.refreshBoundingInfo(), this.greasedLineMaterial?.updateLazy()
      }
      addPoints(ss, Cs) {
        for (const ts of ss) this._points.push(ts);
        this._lazy || this.setPoints(this._points, Cs)
      }
      dispose(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super.dispose(ss, Cs)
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
        this.material instanceof bk && this.material.setDefine("GREASED_LINE_USE_OFFSETS", ss?.length > 0), this._offsets = ss, this._offsetsBuffer ? this._offsetsBuffer.update(ss) : this._createOffsetsBuffer(ss)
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
        if (this.material && this.material instanceof bk) return this.material;
        const ss = this.material?.pluginManager?.getPlugin(lk.GREASED_LINE_MATERIAL_NAME);
        return ss || void 0
      }
      get points() {
        const ss = [];
        return ak.c.DeepCopy(this._points, ss), ss
      }
      setPoints(ss, Cs) {
        this._points = nk.ConvertPoints(ss, Cs?.pointsOptions ?? this._options.pointsOptions), this._updateWidths(), Cs?.colorPointers || this._updateColorPointers(), this._setPoints(this._points, Cs)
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
        const Cs = new Gk.e;
        return Cs.positions = this._vertexPositions, Cs.indices = this._indices, Cs.uvs = this._uvs, ss && (Cs.normals = [], Gk.e.ComputeNormals(this._vertexPositions, this._indices, Cs.normals)), Cs.applyToMesh(this, this._options.updatable), Cs
      }
      _createOffsetsBuffer(ss) {
        const Cs = this._scene.zH(),
          ts = new ys.e(Cs, ss, this._updatable, 3);
        this.setVerticesBuffer(ts.createVertexBuffer("grl_offsets", 0, 3)), this._offsetsBuffer = ts
      }
    }
    class gk {
      constructor(ss, Cs) {
        this._indicesAccessorMap = new Map, this._vertexBufferViewMap = new Map, this._vertexAccessorMap = new Map, this._remappedBufferView = new Map, this._meshMorphTargetMap = new Map, this._vertexMapColorAlpha = new Map, this._exportedNodes = new Set, this._meshMap = new Map, this.convertedToRightHandedBuffers = new Map, this.convertToRightHanded = ss, this.wasAddedByNoopNode = Cs
      }
      getIndicesAccessor(ss, Cs, ts, ks, os) {
        return this._indicesAccessorMap.get(ss)?.get(Cs)?.get(ts)?.get(ks)?.get(os)
      }
      setIndicesAccessor(ss, Cs, ts, ks, os, Es) {
        let Ps = this._indicesAccessorMap.get(ss);
        Ps || (Ps = new Map, this._indicesAccessorMap.set(ss, Ps));
        let Os = Ps.get(Cs);
        Os || (Os = new Map, Ps.set(Cs, Os));
        let zs = Os.get(ts);
        zs || (zs = new Map, Os.set(ts, zs));
        let hs = zs.get(ks);
        hs || (hs = new Map, zs.set(ks, hs)), hs.set(os, Es)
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
      setVertexBufferView(ss, Cs) {
        this._vertexBufferViewMap.set(ss, Cs)
      }
      setRemappedBufferView(ss, Cs, ts) {
        this._remappedBufferView.set(ss, new Map), this._remappedBufferView.get(ss).set(Cs, ts)
      }
      getRemappedBufferView(ss, Cs) {
        return this._remappedBufferView.get(ss)?.get(Cs)
      }
      getVertexAccessor(ss, Cs, ts) {
        return this._vertexAccessorMap.get(ss)?.get(Cs)?.get(ts)
      }
      setVertexAccessor(ss, Cs, ts, ks) {
        let os = this._vertexAccessorMap.get(ss);
        os || (os = new Map, this._vertexAccessorMap.set(ss, os));
        let Es = os.get(Cs);
        Es || (Es = new Map, os.set(Cs, Es)), Es.set(ts, ks)
      }
      hasVertexColorAlpha(ss) {
        return this._vertexMapColorAlpha.get(ss) || !1
      }
      setHasVertexColorAlpha(ss, Cs) {
        return this._vertexMapColorAlpha.set(ss, Cs)
      }
      getMesh(ss) {
        return this._meshMap.get(ss)
      }
      setMesh(ss, Cs) {
        this._meshMap.set(ss, Cs)
      }
      bindMorphDataToMesh(ss, Cs) {
        const ts = this._meshMorphTargetMap.get(ss) || [];
        this._meshMorphTargetMap.set(ss, ts), -1 === ts.indexOf(Cs) && ts.push(Cs)
      }
      getMorphTargetsFromMesh(ss) {
        return this._meshMorphTargetMap.get(ss)
      }
    }
    class Uk {
      _ApplyExtension(ss, Cs, ts, ks) {
        if (ts >= Cs.length) return Promise.resolve(ss);
        const os = ks(Cs[ts], ss);
        return os ? os.then((async ss => ss ? await this._ApplyExtension(ss, Cs, ts + 1, ks) : null)) : this._ApplyExtension(ss, Cs, ts + 1, ks)
      }
      _ApplyExtensions(ss, Cs) {
        const ts = [];
        for (const ks of Uk._ExtensionNames) ts.push(this._extensions[ks]);
        return this._ApplyExtension(ss, ts, 0, Cs)
      }
      _extensionsPostExportNodeAsync(ss, Cs, ts, ks, os) {
        return this._ApplyExtensions(Cs, ((Cs, Es) => Cs.postExportNodeAsync && Cs.postExportNodeAsync(ss, Es, ts, ks, os, this._bufferManager)))
      }
      _extensionsPostExportMaterialAsync(ss, Cs, ts) {
        return this._ApplyExtensions(Cs, ((Cs, ks) => Cs.postExportMaterialAsync && Cs.postExportMaterialAsync(ss, ks, ts)))
      }
      async _extensionsPostExportMaterialAdditionalTexturesAsync(ss, Cs, ts) {
        const ks = [];
        return await Promise.all(Uk._ExtensionNames.map((async os => {
          const Es = this._extensions[os];
          if (Es.postExportMaterialAdditionalTexturesAsync) {
            const os = await Es.postExportMaterialAdditionalTexturesAsync(ss, Cs, ts);
            ks.push(...os)
          }
        }))), ks
      }
      _extensionsPostExportTextures(ss, Cs, ts) {
        for (const ks of Uk._ExtensionNames) {
          const os = this._extensions[ks];
          os.postExportTexture && os.postExportTexture(ss, Cs, ts)
        }
      }
      _extensionsPostExportMeshPrimitive(ss) {
        for (const Cs of Uk._ExtensionNames) {
          const ts = this._extensions[Cs];
          ts.postExportMeshPrimitive && ts.postExportMeshPrimitive(ss, this._bufferManager, this._accessors)
        }
      }
      async _extensionsPreGenerateBinaryAsync() {
        for (const ss of Uk._ExtensionNames) {
          const Cs = this._extensions[ss];
          Cs.preGenerateBinaryAsync && await Cs.preGenerateBinaryAsync(this._bufferManager)
        }
      }
      _forEachExtensions(ss) {
        for (const Cs of Uk._ExtensionNames) {
          const ts = this._extensions[Cs];
          ts.enabled && ss(ts)
        }
      }
      _extensionsOnExporting() {
        this._forEachExtensions((ss => {
          var Cs, ts, ks;
          ss.wasUsed && ((Cs = this._glTF).extensionsUsed || (Cs.extensionsUsed = []), -1 === this._glTF.extensionsUsed.indexOf(ss.name) && this._glTF.extensionsUsed.push(ss.name), ss.required && ((ts = this._glTF).extensionsRequired || (ts.extensionsRequired = []), -1 === this._glTF.extensionsRequired.indexOf(ss.name) && this._glTF.extensionsRequired.push(ss.name)), (ks = this._glTF).extensions || (ks.extensions = {}), ss.onExporting && ss.onExporting())
        }))
      }
      _loadExtensions() {
        for (const ss of Uk._ExtensionNames) {
          const Cs = Uk._ExtensionFactories[ss](this);
          this._extensions[ss] = Cs
        }
      }
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hs.e.LastCreatedScene,
          Cs = arguments.length > 1 ? arguments[1] : void 0;
        if (this._glTF = {
            asset: {
              generator: `Babylon.js v${fs.d.Version}`,
              version: "2.0"
            }
          }, this._animations = [], this._accessors = [], this._bufferViews = [], this._cameras = [], this._images = [], this._materials = [], this._meshes = [], this._nodes = [], this._samplers = [], this._scenes = [], this._skins = [], this._textures = [], this._imageData = {}, this._shouldUseGlb = !1, this._materialExporter = new ct(this), this._extensions = {}, this._bufferManager = new Pk, this._shouldExportNodeMap = new Map, this._nodeMap = new Map, this._animationGroupMap = new Map, this._materialMap = new Map, this._camerasMap = new Map, this._nodesCameraMap = new Map, this._skinMap = new Map, this._nodesSkinMap = new Map, this._materialNeedsUVsSet = new Set, !ss) throw new Error("No scene available to export");
        this._babylonScene = ss, this._options = {
          shouldExportNode: () => !0,
          shouldExportAnimation: () => !0,
          metadataSelector: ss => ss?.mJ?.extras,
          animationSampleRate: 1 / 60,
          exportWithoutWaitingForScene: !1,
          exportUnusedUVs: !1,
          removeNoopRootNodes: !0,
          includeCoordinateSystemConversionNodes: !1,
          meshCompressionMethod: "None",
          khrInteractivity: void 0,
          ...Cs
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
      static RegisterExtension(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        Uk.UnregisterExtension(ss) && os.Tools.Warn(`Extension with the name ${ss} already exists`), Uk._ExtensionFactories[ss] = Cs;
        const ks = ts ?? 0;
        Uk._ExtensionOrders[ss] = ks;
        let Es = Uk._ExtensionNames.length;
        for (let os = 0; os < Uk._ExtensionNames.length; os++) {
          const ss = Uk._ExtensionNames[os];
          if (ks < Uk._ExtensionOrders[ss]) {
            Es = os;
            break
          }
        }
        Uk._ExtensionNames.splice(Es, 0, ss)
      }
      static UnregisterExtension(ss) {
        if (!Uk._ExtensionFactories[ss]) return !1;
        delete Uk._ExtensionFactories[ss], delete Uk._ExtensionOrders[ss];
        const Cs = Uk._ExtensionNames.indexOf(ss);
        return -1 !== Cs && Uk._ExtensionNames.splice(Cs, 1), !0
      }
      _generateJSON(ss, Cs, ts) {
        const ks = {
          byteLength: ss
        };
        return ks.byteLength && (this._glTF.buffers = [ks]), this._nodes && this._nodes.length && (this._glTF.nodes = this._nodes), this._meshes && this._meshes.length && (this._glTF.meshes = this._meshes), this._scenes && this._scenes.length && (this._glTF.scenes = this._scenes, this._glTF.fT = 0), this._cameras && this._cameras.length && (this._glTF.cameras = this._cameras), this._bufferViews && this._bufferViews.length && (this._glTF.bufferViews = this._bufferViews), this._accessors && this._accessors.length && (this._glTF.accessors = this._accessors), this._animations && this._animations.length && (this._glTF.animations = this._animations), this._materials && this._materials.length && (this._glTF.materials = this._materials), this._textures && this._textures.length && (this._glTF.textures = this._textures), this._samplers && this._samplers.length && (this._glTF.samplers = this._samplers), this._skins && this._skins.length && (this._glTF.skins = this._skins), this._images && this._images.length && (this._glTF.images = this._images), this._shouldUseGlb || (ks.uri = Cs + ".bin"), ts ? JSON.stringify(this._glTF, null, 2) : JSON.stringify(this._glTF)
      }
      async generateGLTFAsync(ss) {
        const Cs = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const ts = this._generateJSON(Cs.byteLength, ss, !0),
          ks = new Blob([Cs], {
            type: "application/octet-stream"
          }),
          os = ss + ".gltf",
          Es = ss + ".bin",
          Ps = new hs;
        if (Ps.files[os] = ts, Ps.files[Es] = ks, this._imageData)
          for (const Os in this._imageData) Ps.files[Os] = this._imageData[Os];
        return Ps
      }
      async _generateBinaryAsync() {
        return await this._exportSceneAsync(), await this._extensionsPreGenerateBinaryAsync(), this._bufferManager.generateBinary(this._bufferViews)
      }
      _getPadding(ss) {
        const Cs = ss % 4;
        return 0 === Cs ? Cs : 4 - Cs
      }
      async generateGLBAsync(ss) {
        this._shouldUseGlb = !0;
        const Cs = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const ts = this._generateJSON(Cs.byteLength),
          ks = ss + ".glb";
        let os, Es = ts.length;
        if ("undefined" !== typeof TextEncoder) {
          os = (new TextEncoder).encode(ts), Es = os.length
        }
        const Ps = this._getPadding(Es),
          Os = this._getPadding(Cs.byteLength),
          zs = 28 + Es + Ps + Cs.byteLength + Os,
          ps = new kk(zs);
        if (ps.writeUInt32(1179937895), ps.writeUInt32(2), ps.writeUInt32(zs), ps.writeUInt32(Es + Ps), ps.writeUInt32(1313821514), os) ps.writeTypedArray(os);
        else {
          const ss = "_".charCodeAt(0);
          for (let Cs = 0; Cs < Es; ++Cs) {
            const ks = ts.charCodeAt(Cs);
            ks != ts.codePointAt(Cs) ? ps.writeUInt8(ss) : ps.writeUInt8(ks)
          }
        }
        for (let hs = 0; hs < Ps; ++hs) ps.writeUInt8(32);
        ps.writeUInt32(Cs.byteLength + Os), ps.writeUInt32(5130562), ps.writeTypedArray(Cs);
        for (let hs = 0; hs < Os; ++hs) ps.writeUInt8(0);
        const xs = new hs;
        return xs.files[ks] = new Blob([ps.getOutputData()], {
          type: "application/octet-stream"
        }), xs
      }
      _setNodeTransformation(ss, Cs, ts) {
        if (Cs.getPivotPoint().equalsWithEpsilon(yt, Lt.d) || os.Tools.Warn("Pivot points are not supported in the glTF serializer"), !Cs.position.equalsWithEpsilon(yt, Lt.d)) {
          const os = ks.TmpVectors.pH[0].UW(Cs.position);
          ts && Yt(os), ss.translation = os.xOs()
        }
        Cs.jx.equalsWithEpsilon(it, Lt.d) || (ss.scale = Cs.jx.xOs());
        const Es = Cs.rotationQuaternion?.clone() || ks.Quaternion.FromEulerAngles(Cs.rotation.x, Cs.rotation.y, Cs.rotation.z);
        Es.equalsWithEpsilon(Wt, Lt.d) || (ts && dt(Es), ss.rotation = Es.normalize().xOs())
      }
      _setCameraTransformation(ss, Cs, ts) {
        const os = ks.TmpVectors.pH[0],
          Es = ks.TmpVectors.Quaternion[0],
          Ps = Cs.getWorldMatrix();
        if (Cs.parent) {
          const ss = Cs.parent.getWorldMatrix().invertToRef(ks.TmpVectors.Matrix[0]);
          Ps.multiplyToRef(ss, ks.TmpVectors.Matrix[1]).decompose(void 0, Es, os)
        } else Ps.decompose(void 0, Es, os);
        os.equalsWithEpsilon(yt, Lt.d) || (ts && Yt(os), ss.translation = os.xOs()), ts && dt(Es), this._babylonScene.useRightHandedSystem || et(Es), Es.equalsWithEpsilon(Wt, Lt.d) || (ss.rotation = Es.xOs())
      }
      _listAvailableCameras() {
        for (const ss of this._babylonScene.cameras) {
          const Cs = {
            type: ss.mode === Ok.e.PERSPECTIVE_CAMERA ? "perspective" : "orthographic"
          };
          if (ss.name && (Cs.name = ss.name), "perspective" === Cs.type) Cs.perspective = {
            aspectRatio: ss.zH().getAspectRatio(ss),
            yfov: ss.fovMode === Ok.e.FOVMODE_VERTICAL_FIXED ? ss.fov : ss.fov * ss.zH().getAspectRatio(ss),
            znear: ss.minZ,
            zfar: ss.maxZ
          };
          else if ("orthographic" === Cs.type) {
            const ts = ss.orthoLeft && ss.orthoRight ? .5 * (ss.orthoRight - ss.orthoLeft) : .5 * ss.zH().getRenderWidth(),
              ks = ss.orthoBottom && ss.orthoTop ? .5 * (ss.orthoTop - ss.orthoBottom) : .5 * ss.zH().getRenderHeight();
            Cs.orthographic = {
              xmag: ts,
              ymag: ks,
              znear: ss.minZ,
              zfar: ss.maxZ
            }
          }
          this._camerasMap.set(ss, Cs)
        }
      }
      _exportAndAssignCameras() {
        const ss = Array.from(this._camerasMap.values());
        for (const Cs of ss) {
          const ss = this._nodesCameraMap.get(Cs);
          if (void 0 !== ss) {
            this._cameras.push(Cs);
            for (const Cs of ss) Cs.camera = this._cameras.length - 1
          }
        }
      }
      _listAvailableSkeletons() {
        for (const ss of this._babylonScene.skeletons) {
          if (ss.bones.length <= 0) continue;
          const Cs = {
            joints: []
          };
          this._skinMap.set(ss, Cs)
        }
      }
      _exportAndAssignSkeletons(ss) {
        for (const ts of this._babylonScene.skeletons) {
          if (ts.bones.length <= 0) continue;
          const Es = this._skinMap.get(ts);
          if (void 0 == Es) continue;
          const Ps = {};
          let Os = -1;
          for (let ss = 0; ss < ts.bones.length; ++ss) {
            const Cs = ts.bones[ss],
              ks = Cs.getIndex() ?? ss; - 1 !== ks && (Ps[ks] = Cs, ks > Os && (Os = ks))
          }
          const zs = [];
          for (let ts = 0; ts <= Os; ++ts) {
            const Os = Ps[ts],
              hs = Os.getTransformNode(),
              ps = hs ? this._nodeMap.get(hs) : void 0;
            if (void 0 === ps) {
              os.Tools.Warn("Exporting a bone without a linked transform node is currently unsupported.");
              continue
            }
            Es.joints.push(ps);
            const xs = Os.getAbsoluteInverseBindMatrix().clone();
            ss.has(hs) && (Cs = xs, gt.invertToRef(ks.TmpVectors.Matrix[0]).multiplyToRef(Cs, Cs).multiplyToRef(gt, Cs)), zs.push(xs)
          }
          const hs = this._nodesSkinMap.get(Es);
          if (Es.joints.length > 0 && void 0 !== hs) {
            const ss = new Float32Array(16 * zs.length);
            zs.forEach(((Cs, ts) => {
              ss.set(Cs.m, 16 * ts)
            }));
            const Cs = this._bufferManager.createBufferView(ss);
            this._accessors.push(this._bufferManager.createAccessor(Cs, "MAT4", 5126, zs.length)), Es.inverseBindMatrices = this._accessors.length - 1, this._skins.push(Es);
            const ts = this._skins.length - 1;
            for (const ks of hs) ks.skin = ts
          }
        }
        var Cs
      }
      async _exportSceneAsync() {
        const ss = {
          nodes: []
        };
        if (this._babylonScene.metadata) {
          const Cs = this._options.metadataSelector(this._babylonScene.metadata);
          Cs && (ss.extras = Cs)
        }
        const Cs = new Array,
          ts = new Array,
          ks = new Array,
          os = this._options.removeNoopRootNodes && !this._options.khrInteractivity;
        let Es;
        if (os && !this._options.includeCoordinateSystemConversionNodes)
          for (const hs of this._babylonScene.animationGroups)
            for (const ss of hs.targetedAnimations) {
              const Cs = ss.target;
              Cs instanceof xs.c && !Cs.parent && (Es ?? (Es = new Set)).add(Cs)
            }
        for (const hs of this._babylonScene.rootNodes) {
          const ss = hs.animations,
            Ps = !!ss && ss.length > 0 || Es?.has(hs);
          os && !this._options.includeCoordinateSystemConversionNodes && Ut(hs, this._babylonScene.useRightHandedSystem) && !Ps ? ks.push(...hs.getChildren()) : this._babylonScene.useRightHandedSystem ? Cs.push(hs) : ts.push(hs)
        }
        this._listAvailableCameras(), this._listAvailableSkeletons();
        const Ps = new gk(!0, !1);
        ss.nodes.push(...await this._exportNodesAsync(ts, Ps));
        const Os = new gk(!1, !1);
        ss.nodes.push(...await this._exportNodesAsync(Cs, Os));
        const zs = new gk(!1, !0);
        ss.nodes.push(...await this._exportNodesAsync(ks, zs)), ss.nodes.length && this._scenes.push(ss), this._exportAndAssignCameras(), this._exportAndAssignSkeletons(Ps.getNodesSet()), this._babylonScene.animationGroups.length && Hk._CreateNodeAndMorphAnimationFromAnimationGroups(this._babylonScene, this._animations, this._nodeMap, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, Ps.getNodesSet(), this._options.shouldExportAnimation, this._animationGroupMap)
      }
      _getNodeIndex(ss) {
        return this._nodeMap.get(ss)
      }
      _getAnimationIndex(ss) {
        return this._animationGroupMap.get(ss)
      }
      _getCameraIndex(ss) {
        const Cs = this._camerasMap.get(ss);
        if (!Cs) return;
        const ts = this._cameras.indexOf(Cs);
        return ts >= 0 ? ts : void 0
      }
      _getMaterialIndex(ss) {
        return this._materialMap.get(ss)
      }
      _getRootIndex(ss, Cs) {
        switch (ss) {
          case "nodes":
            return this._getNodeIndex(Cs);
          case "animations":
            return this._getAnimationIndex(Cs);
          case "cameras":
            return this._getCameraIndex(Cs);
          case "materials":
            return this._getMaterialIndex(Cs);
          case "meshes": {
            const ss = this._getNodeIndex(Cs);
            return void 0 === ss ? void 0 : this._nodes[ss]?.mesh
          }
          case "textures":
            return this._materialExporter.getTextureInfo(Cs)?.index;
          case "images": {
            const ss = this._materialExporter.getTextureInfo(Cs)?.index;
            if (void 0 === ss) return;
            const ts = this._textures[ss];
            for (const Cs of ["KHR_texture_basisu", "EXT_texture_webp", "EXT_texture_avif"]) {
              const ss = ts?.extensions?.[Cs]?.source;
              if ("number" === typeof ss) return ss
            }
            return ts?.source
          }
          case "samplers": {
            const ss = this._materialExporter.getTextureInfo(Cs)?.index;
            return void 0 === ss ? void 0 : this._textures[ss]?.sampler
          }
          case "skins": {
            const ss = this._skinMap.get(Cs),
              ts = ss ? this._skins.indexOf(ss) : -1;
            return ts >= 0 ? ts : void 0
          }
          case "scenes":
            return Cs === this._babylonScene && this._scenes.length > 0 ? 0 : void 0
        }
      }
      _setNodeExtension(ss, Cs, ts) {
        const ks = this._nodes[ss];
        if (!ks) throw new Error(`Cannot write ${Cs}: glTF node ${ss} does not exist.`);
        ks.extensions || (ks.extensions = {}), ks.extensions[Cs] = ts
      }
      _shouldExportNode(ss) {
        let Cs = this._shouldExportNodeMap.get(ss);
        return void 0 === Cs && (Cs = this._options.shouldExportNode(ss), this._shouldExportNodeMap.set(ss, Cs)), Cs
      }
      async _exportNodesAsync(ss, Cs) {
        const ts = new Array;
        this._exportBuffers(ss, Cs);
        for (const ks of ss) await this._exportNodeAsync(ks, ts, Cs);
        return ts
      }
      _collectBuffers(ss, Cs, ts, ks, os) {
        if (this._shouldExportNode(ss) && ss instanceof Ds.e && ss.geometry) {
          const Es = ss.geometry.getVertexBuffers();
          if (Es)
            for (const ks in Es) {
              if (!Jt(ks)) continue;
              const Ps = Es[ks];
              os.setHasVertexColorAlpha(Ps, ss.hasVertexAlpha);
              const Os = Ps._buffer,
                zs = Cs.get(Os) || [];
              Cs.set(Os, zs), -1 === zs.indexOf(Ps) && zs.push(Ps);
              const hs = ts.get(Ps) || [];
              ts.set(Ps, hs), -1 === hs.indexOf(ss) && hs.push(ss)
            }
          const Ps = ss.morphTargetManager;
          if (Ps)
            for (let Cs = 0; Cs < Ps.numTargets; Cs++) {
              const ts = Ps.getTarget(Cs),
                os = ks.get(ts) || [];
              ks.set(ts, os), -1 === os.indexOf(ss) && os.push(ss)
            }
        }
        for (const Es of ss.getChildren()) this._collectBuffers(Es, Cs, ts, ks, os)
      }
      _exportBuffers(ss, Cs) {
        const ts = new Map,
          ks = new Map,
          os = new Map;
        for (const Os of ss) this._collectBuffers(Os, ts, ks, os, Cs);
        const Es = Array.from(ts.keys());
        for (const Os of Es) {
          const ss = Os.getData();
          if (!ss) throw new Error("Buffer data is not available");
          const os = ts.get(Os);
          if (!os) continue;
          const Es = os[0].byteStride;
          if (os.some((ss => ss.byteStride !== Es))) throw new Error("Vertex buffers pointing to the same buffer must have the same byte stride");
          const Ps = jt(ss).slice();
          for (const Cs of os) {
            const ss = ks.get(Cs),
              {
                byteOffset: ts,
                byteStride: os,
                componentCount: Es,
                type: Os,
                count: zs,
                normalized: hs,
                kind: xs
              } = Zt(Cs, ss);
            switch (xs) {
              case ps.h.NormalKind:
              case ps.h.TangentKind:
                (0, Kt.i)(Ps, ts, os, Es, Os, zs, hs, (ss => {
                  const Cs = Math.sqrt(ss[0] * ss[0] + ss[1] * ss[1] + ss[2] * ss[2]);
                  if (Cs > 0) {
                    const ts = 1 / Cs;
                    ss[0] *= ts, ss[1] *= ts, ss[2] *= ts
                  }
                }));
                break;
              case ps.h.ColorKind: {
                const Cs = ss.filter((ss => ss.material instanceof hk.StandardMaterial || null == ss.material)).length;
                if (0 == Cs) break;
                if (Cs != ss.length) {
                  Gs.e.Warn("Not converting vertex color space, as buffer is shared by StandardMaterials and other material types. Results may look incorrect.");
                  break
                }
                Os == ps.h.UNSIGNED_BYTE && Gs.e.Warn("Converting uint8 vertex colors to linear space. Results may look incorrect.");
                const ks = new Ts.Color3,
                  xs = new Ts.d,
                  Ds = this._babylonScene.zH().useExactSrgbConversions;
                (0, Kt.i)(Ps, ts, os, Es, Os, zs, hs, (ss => {
                  3 === ss.length ? (ks.Vx(ss, 0), ks.toLinearSpaceToRef(ks, Ds), ks.toArray(ss, 0)) : (xs.Vx(ss, 0), xs.toLinearSpaceToRef(xs, Ds), xs.toArray(ss, 0))
                }))
              }
            }
          }
          if (Cs.convertToRightHanded) {
            for (const ss of os) {
              const Cs = ks.get(ss),
                {
                  byteOffset: ts,
                  byteStride: os,
                  componentCount: Es,
                  type: Os,
                  count: zs,
                  normalized: hs,
                  kind: xs
                } = Zt(ss, Cs);
              switch (xs) {
                case ps.h.PositionKind:
                case ps.h.NormalKind:
                case ps.h.TangentKind:
                  (0, Kt.i)(Ps, ts, os, Es, Os, zs, hs, (ss => {
                    ss[0] = -ss[0]
                  }))
              }
            }
            Cs.convertedToRightHandedBuffers.set(Os, Ps)
          }
          const zs = this._bufferManager.createBufferView(Ps, Es);
          Cs.setVertexBufferView(Os, zs);
          const hs = new Map;
          for (const Cs of os) {
            const ss = ks.get(Cs),
              {
                kind: ts,
                totalVertices: os
              } = Zt(Cs, ss);
            switch (ts) {
              case ps.h.MatricesIndicesKind:
              case ps.h.MatricesIndicesExtraKind:
                if (Cs.type == ps.h.FLOAT) {
                  const ss = Cs.getFloatData(os);
                  null !== ss && hs.set(Cs, ss)
                }
            }
          }
          0 !== hs.size && Gs.e.Warn("Joint indices conversion needed: some joint indices are stored as floats in Babylon but GLTF requires UNSIGNED BYTES. We will perform the conversion but this might lead to unused data in the buffer.");
          const xs = Array.from(hs.keys());
          for (const ts of xs) {
            const ss = hs.get(ts);
            if (!ss) continue;
            const ks = ss.some((ss => ss >= 256)),
              os = new(ks ? Uint16Array : Uint8Array)(ss.length);
            for (let Cs = 0; Cs < ss.length; Cs++) os[Cs] = ss[Cs];
            const Es = this._bufferManager.createBufferView(os, 4 * (ks ? 2 : 1));
            Cs.setRemappedBufferView(Os, ts, Es)
          }
        }
        const Ps = Array.from(os.keys());
        for (const Os of Ps) {
          const ss = os.get(Os);
          if (!ss) continue;
          const ts = Tk(Os, ss[0], this._bufferManager, this._bufferViews, this._accessors, Cs.convertToRightHanded);
          for (const ks of ss) Cs.bindMorphDataToMesh(ks, ts)
        }
      }
      async _exportNodeAsync(ss, Cs, ts) {
        let ks = this._nodeMap.get(ss);
        if (void 0 !== ks) return void(Cs.includes(ks) || Cs.push(ks));
        const os = await this._createNodeAsync(ss, ts);
        if (os) {
          ks = this._nodes.length, this._nodes.push(os), this._nodeMap.set(ss, ks), ts.pushExportedNode(ss), Cs.push(ks);
          const Es = {
              name: "runtime animations",
              channels: [],
              samplers: []
            },
            Ps = [];
          this._babylonScene.animationGroups.length || (Hk._CreateMorphTargetAnimationFromMorphTargetAnimations(ss, Es, Ps, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, ts.convertToRightHanded, this._options.shouldExportAnimation), ss.animations.length && Hk._CreateNodeAnimationFromNodeAnimations(ss, Es, Ps, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, ts.convertToRightHanded, this._options.shouldExportAnimation)), Es.channels.length && Es.samplers.length && this._animations.push(Es), Ps.forEach((ss => {
            ss.channels.length && ss.samplers.length && this._animations.push(ss)
          }))
        }
        const Es = os ? [] : Cs;
        for (const Ps of ss.getChildren()) await this._exportNodeAsync(Ps, Es, ts);
        os && Es.length && (os.children = Es)
      }
      async _createNodeAsync(ss, Cs) {
        if (!this._shouldExportNode(ss)) return null;
        const ts = {};
        if (ss.name && (ts.name = ss.name), ss.metadata) {
          const Cs = this._options.metadataSelector(ss.metadata);
          Cs && (ts.extras = Cs)
        }
        if (ss instanceof xs.c && (this._setNodeTransformation(ts, ss, Cs.convertToRightHanded), ss instanceof Ds.e)) {
          const ks = ss instanceof qs.d ? ss.jps : ss;
          if (ks.sK && ks.sK.length > 0 && (ts.mesh = await this._exportMeshAsync(ks, Cs)), ss.skeleton) {
            const Cs = this._skinMap.get(ss.skeleton);
            void 0 !== Cs && (void 0 === this._nodesSkinMap.get(Cs) && this._nodesSkinMap.set(Cs, []), this._nodesSkinMap.get(Cs)?.push(ts))
          }
        }
        if (ss instanceof Rt.h) {
          const ks = this._camerasMap.get(ss);
          if (ks) {
            void 0 === this._nodesCameraMap.get(ks) && this._nodesCameraMap.set(ks, []), this._setCameraTransformation(ts, ss, Cs.convertToRightHanded);
            const os = ss.parent;
            if (null !== os && mt(ss, os)) {
              const ss = this._nodeMap.get(os);
              if (void 0 !== ss) {
                const Cs = this._nodes[ss];
                return Nt(ts, Cs), this._nodesCameraMap.get(ks)?.push(Cs), null
              }
            }
            this._nodesCameraMap.get(ks)?.push(ts)
          }
        }
        return await this._extensionsPostExportNodeAsync("exportNodeAsync", ts, ss, this._nodeMap, Cs.convertToRightHanded) ? ts : (Gs.e.Warn(`Not exporting node ${ss.name}`), null)
      }
      _exportIndices(ss, Cs, ts, ks, os, Ps, Os, zs, hs) {
        let ps = null;
        hs.mode = function(ss) {
          switch (ss) {
            case Es.e.TriangleFillMode:
              return 4;
            case Es.e.TriangleStripDrawMode:
              return 5;
            case Es.e.TriangleFanDrawMode:
              return 6;
            case Es.e.PointListDrawMode:
            case Es.e.PointFillMode:
              return 0;
            case Es.e.LineLoopDrawMode:
              return 2;
            case Es.e.LineListDrawMode:
              return 1;
            case Es.e.LineStripDrawMode:
              return 3
          }
          throw new Error(`Unknown fill mode: ${ss}`)
        }(Ps);
        const xs = Os !== Es.e.CounterClockWiseSideOrientation && function(ss) {
          switch (ss) {
            case Es.e.TriangleFillMode:
            case Es.e.TriangleStripDrawMode:
            case Es.e.TriangleFanDrawMode:
              return !0
          }
          return !1
        }(Ps);
        if (xs) {
          if (Ps === Es.e.TriangleStripDrawMode || Ps === Es.e.TriangleFanDrawMode) throw new Error("Triangle strip/fan fill mode is not implemented");
          const Os = Cs ? new Uint32Array(ks) : new Uint16Array(ks);
          if (ss)
            for (let Cs = 0; Cs + 2 < ks; Cs += 3) Os[Cs] = ss[ts + Cs] + os, Os[Cs + 1] = ss[ts + Cs + 2] + os, Os[Cs + 2] = ss[ts + Cs + 1] + os;
          else
            for (let ss = 0; ss + 2 < ks; ss += 3) Os[ss] = ss, Os[ss + 1] = ss + 2, Os[ss + 2] = ss + 1;
          ps = Os
        } else if (ss && 0 !== os) {
          const Es = Cs ? new Uint32Array(ks) : new Uint16Array(ks);
          for (let Cs = 0; Cs < ks; Cs++) Es[Cs] = ss[ts + Cs] + os;
          ps = Es
        } else ss && (ps = function(ss, Cs, ts, ks) {
          let os = ss;
          return 0 === Cs && ts === ss.length || (os = Array.isArray(ss) ? ss.slice(Cs, Cs + ts) : ss.subarray(Cs, Cs + ts)), os instanceof Int32Array ? new Uint32Array(os.buffer, os.byteOffset, os.length) : Array.isArray(os) ? ks ? new Uint32Array(os) : new Uint16Array(os) : os
        }(ss, ts, ks, Cs));
        if (ps) {
          let Es = zs.getIndicesAccessor(ss, ts, ks, os, xs);
          if (void 0 === Es) {
            const Ps = this._bufferManager.createBufferView(ps),
              Os = Cs ? 5125 : 5123;
            this._accessors.push(this._bufferManager.createAccessor(Ps, "SCALAR", Os, ks, 0)), Es = this._accessors.length - 1, zs.setIndicesAccessor(ss, ts, ks, os, xs, Es)
          }
          hs.indices = Es
        }
      }
      _exportVertexBuffer(ss, Cs, ts, ks, os, Es) {
        const Ps = ss.getKind();
        if (!Jt(Ps)) return;
        if (Ps.startsWith("uv") && !this._options.exportUnusedUVs && (!Cs || !this._materialNeedsUVsSet.has(Cs))) return;
        let Os = os.getVertexAccessor(ss, ts, ks);
        if (void 0 === Os) {
          const Cs = os.convertedToRightHandedBuffers.get(ss._buffer) || ss._buffer.getData(),
            Es = Ps === ps.h.PositionKind ? function(ss, Cs, ts, ks) {
              const {
                byteOffset: os,
                byteStride: Es,
                type: Ps,
                normalized: Os
              } = Cs, zs = Cs.getSize(), hs = new Array(zs).fill(1 / 0), ps = new Array(zs).fill(-1 / 0);
              return (0, Kt.i)(ss, os + ts * Es, Es, zs, Ps, ks * zs, Os, (ss => {
                for (let Cs = 0; Cs < zs; Cs++) hs[Cs] = Math.min(hs[Cs], ss[Cs]), ps[Cs] = Math.max(ps[Cs], ss[Cs])
              })), {
                min: hs,
                max: ps
              }
            }(Cs, ss, ts, ks) : void 0,
            zs = (Ps === ps.h.MatricesIndicesKind || Ps === ps.h.MatricesIndicesExtraKind) && ss.type === ps.h.FLOAT,
            hs = zs ? ps.h.UNSIGNED_BYTE : ss.type,
            xs = zs ? void 0 : ss.normalized,
            Ds = zs ? os.getRemappedBufferView(ss._buffer, ss) : os.getVertexBufferView(ss._buffer),
            qs = ss.byteOffset + ts * ss.byteStride;
          this._accessors.push(this._bufferManager.createAccessor(Ds, function(ss, Cs) {
            if (ss == ps.h.ColorKind) return Cs ? "VEC4" : "VEC3";
            switch (ss) {
              case ps.h.PositionKind:
              case ps.h.NormalKind:
                return "VEC3";
              case ps.h.TangentKind:
              case ps.h.MatricesIndicesKind:
              case ps.h.MatricesIndicesExtraKind:
              case ps.h.MatricesWeightsKind:
              case ps.h.MatricesWeightsExtraKind:
                return "VEC4";
              case ps.h.UVKind:
              case ps.h.UV2Kind:
              case ps.h.UV3Kind:
              case ps.h.UV4Kind:
              case ps.h.UV5Kind:
              case ps.h.UV6Kind:
                return "VEC2"
            }
            throw new Error(`Unknown kind ${ss}`)
          }(Ps, os.hasVertexColorAlpha(ss)), hs, ks, qs, Es, xs)), Os = this._accessors.length - 1, os.setVertexAccessor(ss, ts, ks, Os)
        }
        Es.attributes[function(ss) {
          switch (ss) {
            case ps.h.PositionKind:
              return "POSITION";
            case ps.h.NormalKind:
              return "NORMAL";
            case ps.h.TangentKind:
              return "TANGENT";
            case ps.h.ColorKind:
              return "COLOR_0";
            case ps.h.UVKind:
              return "TEXCOORD_0";
            case ps.h.UV2Kind:
              return "TEXCOORD_1";
            case ps.h.UV3Kind:
              return "TEXCOORD_2";
            case ps.h.UV4Kind:
              return "TEXCOORD_3";
            case ps.h.UV5Kind:
              return "TEXCOORD_4";
            case ps.h.UV6Kind:
              return "TEXCOORD_5";
            case ps.h.MatricesIndicesKind:
              return "JOINTS_0";
            case ps.h.MatricesIndicesExtraKind:
              return "JOINTS_1";
            case ps.h.MatricesWeightsKind:
              return "WEIGHTS_0";
            case ps.h.MatricesWeightsExtraKind:
              return "WEIGHTS_1"
          }
          throw new Error(`Unknown kind: ${ss}`)
        }(Ps)] = Os
      }
      async _exportMaterialAsync(ss, Cs, ts, ks) {
        let os = this._materialMap.get(ss);
        if (void 0 === os) {
          const ks = Cs && Object.keys(Cs).some((ss => ss.startsWith("uv")));
          if ((ss = ss instanceof zk.e ? ss.Vks[ts.materialIndex] : ss) instanceof vC) os = await this._materialExporter.exportPBRMaterialAsync(ss, ks);
          else if (ss instanceof hk.StandardMaterial) os = await this._materialExporter.exportStandardMaterialAsync(ss, ks);
          else {
            if (!(ss instanceof st)) return void Gs.e.Warn(`Unsupported material '${ss.name}' with type ${ss.getClassName()}`);
            os = await this._materialExporter.exportOpenPBRMaterialAsync(ss, ks)
          }
          this._materialMap.set(ss, os)
        }
        ks.material = os
      }
      async _exportMeshAsync(ss, Cs) {
        let ts = Cs.getMesh(ss);
        if (void 0 !== ts) return ts;
        const ks = {
          primitives: []
        };
        ts = this._meshes.length, this._meshes.push(ks), Cs.setMesh(ss, ts);
        const os = ss.isUnIndexed ? null : ss.DOs(),
          Ps = ss.geometry?.getVertexBuffers(),
          Os = Cs.getMorphTargetsFromMesh(ss),
          zs = ss instanceof Mk.d,
          hs = ss instanceof Lk,
          ps = ss.sK;
        if (Ps && ps && ps.length > 0)
          for (const xs of ps) {
            const ts = {
                attributes: {}
              },
              ps = xs.qH() || this._babylonScene.defaultMaterial;
            if (hs) {
              const Cs = {
                  name: ps.name
                },
                ks = ss,
                os = Ts.Color3.White(),
                Es = ks.material?.alpha ?? 1,
                Ps = ks.greasedLineMaterial?.color ?? os;
              (!Ps.equalsWithEpsilon(os, Lt.d) || Es < 1) && (Cs.pbrMetallicRoughness = {
                baseColorFactor: [...Ps.xOs(), Es]
              }), this._materials.push(Cs), ts.material = this._materials.length - 1
            } else if (zs) {
              const Cs = {
                  name: ps.name
                },
                ks = ss;
              (!ks.color.equalsWithEpsilon(Ts.Color3.White(), Lt.d) || ks.alpha < 1) && (Cs.pbrMetallicRoughness = {
                baseColorFactor: [...ks.color.xOs(), ks.alpha]
              }), this._materials.push(Cs), ts.material = this._materials.length - 1
            } else await this._exportMaterialAsync(ps, Ps, xs, ts);
            const Ds = zs || hs ? Es.e.LineListDrawMode : ss.overrideRenderingFillMode ?? ps.fillMode;
            let qs = ps._getEffectiveOrientation(ss);
            Cs.wasAddedByNoopNode && !ss.JY().useRightHandedSystem && (qs = qs === Es.e.ClockWiseSideOrientation ? Es.e.CounterClockWiseSideOrientation : Es.e.ClockWiseSideOrientation), this._exportIndices(os, os ? (0, Kt.c)(os, xs.indexCount, xs.indexStart, xs.verticesStart) : xs.verticesCount > 65535, os ? xs.indexStart : xs.verticesStart, os ? xs.indexCount : xs.verticesCount, -xs.verticesStart, Ds, qs, Cs, ts);
            for (const ss of Object.values(Ps)) this._exportVertexBuffer(ss, ps, xs.verticesStart, xs.verticesCount, Cs, ts);
            if (Os) {
              ts.targets = [];
              for (const ss of Os) ts.targets.push(ss.attributes)
            }
            ks.primitives.push(ts), this._extensionsPostExportMeshPrimitive(ts)
          }
        if (Os) {
          ks.weights = [], ks.extras || (ks.extras = {}), ks.extras.targetNames = [];
          for (const ss of Os) ks.weights.push(ss.influence), ks.extras.targetNames.push(ss.name)
        }
        return ts
      }
    }
    Uk._ExtensionNames = new Array, Uk._ExtensionFactories = {}, Uk._ExtensionOrders = {};
    class yk {
      static async GLTFAsync(ss, Cs, ts) {
        ts && ts.exportWithoutWaitingForScene || await ss.whenReadyAsync();
        const ks = new Uk(ss, ts),
          os = await ks.generateGLTFAsync(Cs.replace(/\.[^/.]+$/, ""));
        return ks.dispose(), os
      }
      static async GLBAsync(ss, Cs, ts) {
        ts && ts.exportWithoutWaitingForScene || await ss.whenReadyAsync();
        const ks = new Uk(ss, ts),
          os = await ks.generateGLBAsync(Cs.replace(/\.[^/.]+$/, ""));
        return ks.dispose(), os
      }
    }
    const Wk = "EXT_mesh_gpu_instancing";

    function ik(ss, Cs) {
      const ts = new Float32Array(3 * Cs);
      for (let ks = 0; ks < Cs; ks++) ts[3 * ks + 0] = ss[4 * ks + 0], ts[3 * ks + 1] = ss[4 * ks + 1], ts[3 * ks + 2] = ss[4 * ks + 2];
      return ts
    }
    class rk {
      constructor(ss) {
        this.name = Wk, this.enabled = !0, this.required = !1, this._instanceColorWarned = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportNodeAsync(ss, Cs, ts, ks, os, Es) {
        return await new Promise((ss => {
          if (Cs && ts instanceof Vk.b && ts.hasThinInstances && this._exporter) {
            this._wasUsed = !0;
            const ss = Us.r.Zero(),
              ks = Us.d.Identity(),
              Ps = Us.r.One(),
              Os = ts.thinInstanceGetWorldMatrices(),
              zs = Us.j.pH[2],
              hs = Us.j.Quaternion[1],
              ps = Us.j.pH[3];
            let xs = !1,
              Ds = !1,
              qs = !1;
            const fs = new Float32Array(3 * ts.zks),
              Hs = new Float32Array(4 * ts.zks),
              Ts = new Float32Array(3 * ts.zks);
            let Ms = 0;
            for (const Cs of Os) Cs.decompose(ps, hs, zs), os && (Yt(zs), dt(hs)), fs.set(zs.xOs(), 3 * Ms), Hs.set(hs.normalize().xOs(), 4 * Ms), Ts.set(ps.xOs(), 3 * Ms), xs = xs || !zs.equalsWithEpsilon(ss), Ds = Ds || !hs.equalsWithEpsilon(ks), qs = qs || !ps.equalsWithEpsilon(Ps), Ms++;
            const ws = {
              attributes: {}
            };
            xs && (ws.attributes.TRANSLATION = this._buildAccessor(fs, "VEC3", ts.zks, Es)), Ds && (ws.attributes.ROTATION = this._buildAccessor(Hs, "VEC4", ts.zks, Es)), qs && (ws.attributes.SCALE = this._buildAccessor(Ts, "VEC3", ts.zks, Es));
            let Xs = ts._userThinInstanceBuffersStorage?.data?.instanceColor;
            if (Xs) {
              const ss = ts.zks,
                Cs = "VEC3";
              ts.hasVertexAlpha && Xs.length === 4 * ss ? (this._instanceColorWarned || (Gs.e.Warn("EXT_mesh_gpu_instancing: Exporting instance colors as RGB, alpha channel of instance color is not exported"), this._instanceColorWarned = !0), Xs = ik(Xs, ss)) : Xs.length === 4 * ss && (Xs = ik(Xs, ss)), Xs.length === 3 * ss && (ws.attributes._COLOR_0 = this._buildAccessor(Xs, Cs, ss, Es))
            }
            Cs.extensions = Cs.extensions || {}, Cs.extensions[Wk] = ws
          }
          ss(Cs)
        }))
      }
      _buildAccessor(ss, Cs, ts, ks) {
        const os = ks.createBufferView(ss),
          Es = ks.createAccessor(os, Cs, 5126, ts);
        return this._exporter._accessors.push(Es), this._exporter._accessors.length - 1
      }
    }
    let Zk = !1;

    function Qk() {
      Zk || (Zk = !0, Uk.RegisterExtension(Wk, (ss => new rk(ss))))
    }
    ts(44041);
    Qk();
    var Jk = ts(56737);

    function Ik(ss, Cs, ts, ks) {
      const os = ss;
      let Es = null,
        Ps = null,
        Os = null,
        zs = null;
      const hs = {},
        ps = Cs.find((ss => "POSITION" === ss.dracoName));
      if (!ps) throw new Error("Draco: Missing position attribute for encoding.");
      if (!ts) {
        const ss = ps.data.length / ps.size;
        ts = new(ss > 65535 ? Uint32Array : Uint16Array)(ss);
        for (let Cs = 0; Cs < ss; Cs++) ts[Cs] = Cs
      }
      try {
        Es = new os.Encoder, Ps = new os.MeshBuilder, Os = new os.Mesh, Ps.AddFacesToMesh(Os, ts.length / 3, ts);
        const ss = new Map([
          [Float32Array, (ss, Cs, ts, ks, os, Es) => ss.AddFloatAttribute(Cs, ts, ks, os, Es)],
          [Uint32Array, (ss, Cs, ts, ks, os, Es) => ss.AddUInt32Attribute(Cs, ts, ks, os, Es)],
          [Uint16Array, (ss, Cs, ts, ks, os, Es) => ss.AddUInt16Attribute(Cs, ts, ks, os, Es)],
          [Uint8Array, (ss, Cs, ts, ks, os, Es) => ss.AddUInt8Attribute(Cs, ts, ks, os, Es)],
          [Int32Array, (ss, Cs, ts, ks, os, Es) => ss.AddInt32Attribute(Cs, ts, ks, os, Es)],
          [Int16Array, (ss, Cs, ts, ks, os, Es) => ss.AddInt16Attribute(Cs, ts, ks, os, Es)],
          [Int8Array, (ss, Cs, ts, ks, os, Es) => ss.AddInt8Attribute(Cs, ts, ks, os, Es)]
        ]);
        for (const ts of Cs) {
          ts.data instanceof Uint8ClampedArray && (ts.data = new Uint8Array(ts.data));
          const Cs = ss.get(ts.data.constructor),
            zs = ts.data.length / ts.size;
          hs[ts.kind] = Cs(Ps, Os, os[ts.dracoName], zs, ts.size, ts.data), ks.quantizationBits && ks.quantizationBits[ts.dracoName] && Es.SetAttributeQuantization(os[ts.dracoName], ks.quantizationBits[ts.dracoName])
        }
        ks.method && Es.SetEncodingMethod(os[ks.method]), void 0 !== ks.encodeSpeed && void 0 !== ks.decodeSpeed && Es.SetSpeedOptions(ks.encodeSpeed, ks.decodeSpeed), zs = new os.DracoInt8Array;
        const ps = Es.EncodeMeshToDracoBuffer(Os, zs);
        if (ps <= 0) throw new Error("Draco: Failed to encode.");
        const xs = new Int8Array(ps);
        for (let Cs = 0; Cs < ps; Cs++) xs[Cs] = zs.GetValue(Cs);
        return {
          data: xs,
          attributeIds: hs
        }
      } finally {
        Os && os.destroy(Os), Ps && os.destroy(Ps), Es && os.destroy(Es), zs && os.destroy(zs)
      }
    }

    function Yk() {
      let ss;
      onmessage = Cs => {
        const ts = Cs.data;
        switch (ts.id) {
          case "init": {
            ts.url && importScripts(ts.url);
            const Cs = ts.wasmBinary ? {
              wasmBinary: ts.wasmBinary
            } : {};
            ss = DracoEncoderModule(Cs), postMessage({
              id: "initDone"
            });
            break
          }
          case "encodeMesh":
            if (!ss) throw new Error("Draco: Encoder module is not available.");
            ss.then((ss => {
              const Cs = Ik(ss, ts.attributes, ts.indices, ts.options);
              postMessage({
                id: "encodeMeshSuccess",
                encodedMeshData: Cs
              }, Cs ? [Cs.data.buffer] : void 0)
            })).catch((ss => {
              postMessage({
                id: "encodeMeshError",
                errorMessage: ss.message
              })
            }))
        }
      }
    }
    class dk {
      constructor(ss) {
        if (ss.workerPool) return void(this._workerPoolPromise = Promise.resolve(ss.workerPool));
        const Cs = ss.wasmBinary,
          ts = ss.numWorkers ?? ("object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1),
          ks = ts && "function" === typeof Worker && "function" === typeof URL,
          os = ks || !ss.jsModule,
          Es = ss.wasmUrl && ss.wasmBinaryUrl && "object" === typeof WebAssembly ? {
            url: os ? VC.h.GetBabylonScriptURL(ss.wasmUrl, !0) : "",
            wasmBinaryPromise: Cs ? Promise.resolve(Cs) : VC.h.LoadFileAsync(VC.h.GetBabylonScriptURL(ss.wasmBinaryUrl, !0))
          } : {
            url: os ? VC.h.GetBabylonScriptURL(ss.fallbackUrl) : "",
            wasmBinaryPromise: Promise.resolve(void 0)
          };
        ks ? this._workerPoolPromise = Es.wasmBinaryPromise.then((ss => {
          const Cs = this._getWorkerContent(),
            ks = URL.createObjectURL(new Blob([Cs], {
              type: "application/javascript"
            }));
          return new Jk.b(ts, (() => async function(ss, Cs, ts) {
            return await new Promise(((ks, os) => {
              const Es = Cs => {
                  ss.removeEventListener("error", Es), ss.removeEventListener("message", Ps), os(Cs)
                },
                Ps = Cs => {
                  "initDone" === Cs.data.id && (ss.removeEventListener("error", Es), ss.removeEventListener("message", Ps), ks(ss))
                };
              if (ss.addEventListener("error", Es), ss.addEventListener("message", Ps), Cs) {
                const ks = Cs.slice(0);
                ss.postMessage({
                  id: "init",
                  url: ts,
                  wasmBinary: ks
                }, [ks])
              } else ss.postMessage({
                id: "init",
                url: ts
              })
            }))
          }(new Worker(ks), ss, Es.url)))
        })) : this._modulePromise = Es.wasmBinaryPromise.then((async Cs => {
          if (!this._isModuleAvailable() && !ss.jsModule) {
            if (!Es.url) throw new Error("Draco codec module is not available");
            await VC.h.LoadBabylonScriptAsync(Es.url)
          }
          return await this._createModuleAsync(Cs, ss.jsModule)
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

    function ek() {
      const ss = ss => !!ss && "object" === typeof ss;
      for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
      return ts.reduce(((Cs, ts) => {
        const ks = Object.keys(ts);
        for (const os of ks) {
          const ks = Cs[os],
            Es = ts[os];
          Array.isArray(ks) && Array.isArray(Es) ? Cs[os] = ks.concat(Es) : ss(ks) && ss(Es) ? Cs[os] = ek(ks, Es) : Cs[os] = Es
        }
        return Cs
      }), {})
    }

    function Nk(ss) {
      return ss === ys.m.PositionKind ? "POSITION" : ss === ys.m.NormalKind ? "NORMAL" : ss === ys.m.ColorKind ? "COLOR" : ss.startsWith(ys.m.UVKind) ? "TEX_COORD" : "GENERIC"
    }
    const mk = {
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
    class jk extends dk {
      static get DefaultAvailable() {
        return !!((ss = jk.DefaultConfiguration).wasmUrl && (ss.wasmBinary || ss.wasmBinaryUrl) && "object" === typeof WebAssembly || ss.fallbackUrl);
        var ss
      }
      static get Default() {
        return jk._Default ?? (jk._Default = new jk), jk._Default
      }
      static ResetDefault(ss) {
        jk._Default && (ss || jk._Default.dispose(), jk._Default = null)
      }
      _isModuleAvailable() {
        return "undefined" !== typeof DracoEncoderModule
      }
      async _createModuleAsync(ss, Cs) {
        return {
          module: await (Cs || DracoEncoderModule)({
            wasmBinary: ss
          })
        }
      }
      _getWorkerContent() {
        return `${Ik}(${Yk})()`
      }
      constructor() {
        super(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jk.DefaultConfiguration)
      }
      async _encodeAsync(ss, Cs, ts) {
        const ks = ts ? ek(mk, ts) : mk;
        if (this._workerPoolPromise) {
          const ts = await this._workerPoolPromise;
          return await new Promise(((os, Es) => {
            ts.push(((ts, Ps) => {
              const Os = ss => {
                  ts.removeEventListener("error", Os), ts.removeEventListener("message", zs), Es(ss), Ps()
                },
                zs = ss => {
                  "encodeMeshSuccess" === ss.data.id ? (ts.removeEventListener("error", Os), ts.removeEventListener("message", zs), os(ss.data.encodedMeshData), Ps()) : "encodeMeshError" === ss.data.id && (ts.removeEventListener("error", Os), ts.removeEventListener("message", zs), Es(new Error(ss.data.errorMessage)), Ps())
                };
              ts.addEventListener("error", Os), ts.addEventListener("message", zs);
              const hs = [];
              for (const Cs of ss) hs.push(Cs.data.buffer);
              Cs && hs.push(Cs.buffer), ts.postMessage({
                id: "encodeMesh",
                attributes: ss,
                indices: Cs,
                options: ks
              }, hs)
            }))
          }))
        }
        if (this._modulePromise) {
          return Ik((await this._modulePromise).module, ss, Cs, ks)
        }
        throw new Error("Draco: Encoder module is not available")
      }
      async encodeMeshAsync(ss, Cs) {
        if (0 == ss.getTotalVertices()) throw new Error("Draco: Cannot encode geometry with no vertices.");
        ss instanceof Vk.b && ss.morphTargetManager && "MESH_EDGEBREAKER_ENCODING" === Cs?.method && (Gs.e.Warn("Draco: Cannot use EDGEBREAKER encoding method with morph targets. Falling back to SEQUENTIAL method."), Cs.method = "MESH_SEQUENTIAL_ENCODING");
        const ts = function(ss) {
            let Cs = ss.DOs(void 0, !0);
            return !Cs || Cs instanceof Uint32Array || Cs instanceof Uint16Array || (Cs = ((0, Kt.c)(Cs, Cs.length) ? Uint32Array : Uint16Array).from(Cs)), Cs
          }(ss),
          ks = function(ss, Cs) {
            const ts = [];
            for (const ks of ss.getVerticesDataKinds()) {
              if (Cs?.includes(ks)) {
                if (ks === ys.m.PositionKind) throw new Error("Draco: Cannot exclude position attribute from encoding.");
                continue
              }
              const os = ss.getVertexBuffer(ks),
                Es = os.getSize(),
                Ps = (0, Kt.r)(os.getData(), Es, os.type, os.byteOffset, os.byteStride, ss.getTotalVertices(), !0);
              ts.push({
                kind: ks,
                dracoName: Nk(ks),
                size: Es,
                data: Ps
              })
            }
            return ts
          }(ss, Cs?.excludedAttributes);
        return await this._encodeAsync(ks, ts, Cs)
      }
    }
    jk.DefaultConfiguration = {
      wasmUrl: `${VC.h._DefaultCdnUrl}/draco_encoder_wasm_wrapper.js`,
      wasmBinaryUrl: `${VC.h._DefaultCdnUrl}/draco_encoder.wasm`,
      fallbackUrl: `${VC.h._DefaultCdnUrl}/draco_encoder.js`
    }, jk._Default = null;
    const so = "KHR_draco_mesh_compression";
    class Co {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(ss) {
        this.name = so, this.required = !0, this._bufferViewsUsed = new Set, this._accessorsUsed = new Set, this._encodePromises = [], this._wasUsed = !1, this.enabled = "Draco" === ss.options.meshCompressionMethod && jk.DefaultAvailable
      }
      dispose() {}
      postExportMeshPrimitive(ss, Cs, ts) {
        if (!this.enabled) return;
        if (4 !== ss.mode && 5 !== ss.mode) return void Gs.e.Warn("Cannot compress primitive with mode " + ss.mode + ".");
        const ks = [],
          os = [];
        let Es = null;
        if (void 0 !== ss.indices) {
          const Ps = ts[ss.indices],
            Os = Cs.getBufferView(Ps);
          Es = Cs.getData(Os).slice(), ks.push(Os), os.push(Ps)
        }
        const Ps = [];
        for (const [ps, xs] of Object.entries(ss.attributes)) {
          const ss = ts[xs],
            Es = Cs.getBufferView(ss),
            zs = Qt(ss.type),
            hs = (0, Kt.r)(Cs.getData(Es), zs, ss.componentType, ss.byteOffset || 0, Es.byteStride || (0, Kt.q)(ss.componentType) * zs, ss.count, !0);
          Ps.push({
            kind: ps,
            dracoName: (Os = ps, "POSITION" === Os ? "POSITION" : "NORMAL" === Os ? "NORMAL" : Os.startsWith("COLOR") ? "COLOR" : Os.startsWith("TEXCOORD") ? "TEX_COORD" : "GENERIC"),
            size: Qt(ss.type),
            data: hs
          }), ks.push(Es), os.push(ss)
        }
        var Os;
        const zs = {
            method: ss.targets ? "MESH_SEQUENTIAL_ENCODING" : "MESH_EDGEBREAKER_ENCODING"
          },
          hs = jk.Default._encodeAsync(Ps, Es, zs).then((ts => {
            const Es = {
                bufferView: -1,
                attributes: ts.attributeIds
              },
              Ps = Cs.createBufferView(ts.data);
            Cs.setBufferView(Es, Ps);
            for (const ss of ks) this._bufferViewsUsed.add(ss);
            for (const ss of os) this._accessorsUsed.add(ss);
            ss.extensions || (ss.extensions = {}), ss.extensions[so] = Es
          })).catch((ss => {
            Gs.e.Error("KHR_draco_mesh_compression: Failed to export Draco-encoded primitive. Resulting glTF may be invalid. " + ss.message)
          }));
        this._encodePromises.push(hs), this._wasUsed = !0
      }
      async preGenerateBinaryAsync(ss) {
        this.enabled && (await Promise.all(this._encodePromises), this._bufferViewsUsed.forEach((Cs => {
          ss.getPropertiesWithBufferView(Cs).every((ss => this._accessorsUsed.has(ss))) && ss.removeBufferView(Cs)
        })), this._bufferViewsUsed.clear(), this._accessorsUsed.clear())
      }
    }
    let to = !1;

    function ko() {
      to || (to = !0, Uk.RegisterExtension(so, (ss => new Co(ss))))
    }
    ko();
    var oo = ts(56474);
    const Eo = "KHR_lights_punctual",
      Po = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        range: Number.MAX_VALUE
      },
      Oo = {
        innerConeAngle: 0,
        outerConeAngle: Math.PI / 4
      },
      zo = Us.r.Backward();
    class ho {
      constructor(ss) {
        this.name = Eo, this.enabled = !0, this.required = !1, this._exporter = ss
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[Eo] = this._lights
      }
      async postExportNodeAsync(ss, Cs, ts, ks, os) {
        return await new Promise((Es => {
          if (!(ts instanceof fk.c)) return void Es(Cs);
          const Ps = ts.getTypeID() == fk.c.LIGHTTYPEID_POINTLIGHT ? "point" : ts.getTypeID() == fk.c.LIGHTTYPEID_DIRECTIONALLIGHT ? "directional" : ts.getTypeID() == fk.c.LIGHTTYPEID_SPOTLIGHT ? "spot" : null;
          if (!Ps || !(ts instanceof oo.e)) return Gs.e.Warn(`${ss}: Light ${ts.name} is not supported in ${Eo}`), void Es(Cs);
          if (ts.falloffType !== fk.c.FALLOFF_GLTF && Gs.e.Warn(`${ss}: Light falloff for ${ts.name} does not match the ${Eo} specification!`), !ts.position.oxs(0, 0, 0)) {
            const ss = Us.j.pH[0].UW(ts.position);
            os && Yt(ss), Cs.translation = ss.xOs()
          }
          if ("point" !== Ps) {
            const ss = ts.direction.normalizeToRef(Us.j.pH[0]);
            os && Yt(ss);
            const ks = Us.d.FromUnitVectorsToRef(zo, ss, Us.j.Quaternion[0]);
            Us.d.IsIdentity(ks) || (Cs.rotation = ks.xOs())
          }
          const Os = {
            type: Ps,
            name: ts.name,
            color: ts.diffuse.xOs(),
            intensity: ts.intensity,
            range: ts.range
          };
          if (sk(Os, Po), "spot" === Ps) {
            const ss = ts;
            Os.spot = {
              innerConeAngle: ss.innerAngle / 2,
              outerConeAngle: ss.angle / 2
            }, sk(Os.spot, Oo)
          }
          this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(Os);
          const zs = {
              light: this._lights.lights.length - 1
            },
            hs = ts.parent;
          if (hs && mt(ts, hs)) {
            const ss = ks.get(hs);
            if (ss) {
              const ts = this._exporter._nodes[ss];
              return Nt(Cs, ts), ts.extensions || (ts.extensions = {}), ts.extensions[Eo] = zs, void Es(null)
            }
          }
          Cs.extensions || (Cs.extensions = {}), Cs.extensions[Eo] = zs, Es(Cs)
        }))
      }
    }
    let po = !1;

    function xo() {
      po || (po = !0, Uk.RegisterExtension(Eo, (ss => new ho(ss))))
    }
    xo();
    const Do = "KHR_interactivity";
    class qo {
      constructor(ss) {
        this._exporter = ss, this.name = Do, this.enabled = !!ss.options.khrInteractivity, this.required = ss.options.khrInteractivity?.required ?? !1
      }
      dispose() {
        this._exporter = null
      }
      get wasUsed() {
        return this.enabled
      }
      onExporting() {
        var ss, Cs, ts;
        const ks = this._exporter.options.khrInteractivity;
        if (!ks) return;
        const os = ks.build({
          getNodeCount: () => this._exporter._nodes.length,
          getNodeIndex: ss => this._exporter._getNodeIndex(ss),
          getAnimationIndex: ss => this._exporter._getAnimationIndex(ss),
          getCameraIndex: ss => this._exporter._getCameraIndex(ss),
          getMaterialIndex: ss => this._exporter._getMaterialIndex(ss),
          getRootIndex: (ss, Cs) => this._exporter._getRootIndex(ss, Cs),
          setNodeExtension: (ss, Cs, ts) => this._exporter._setNodeExtension(ss, Cs, ts)
        });
        this._exporter._glTF.extensions[Do] = os;
        for (const Es of ks.additionalExtensionsUsed)(ss = this._exporter._glTF).extensionsUsed || (ss.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(Es) && this._exporter._glTF.extensionsUsed.push(Es);
        for (const Es of ks.additionalExtensionsRequired)(Cs = this._exporter._glTF).extensionsUsed || (Cs.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(Es) && this._exporter._glTF.extensionsUsed.push(Es), (ts = this._exporter._glTF).extensionsRequired || (ts.extensionsRequired = []), -1 === this._exporter._glTF.extensionsRequired.indexOf(Es) && this._exporter._glTF.extensionsRequired.push(Es)
      }
    }
    let fo = !1;

    function Ho() {
      fo || (fo = !0, Uk.RegisterExtension(Do, (ss => new qo(ss)), 200))
    }
    Ho();
    const To = "EXT_lights_area",
      Mo = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        size: 1
      },
      wo = {
        aspect: 1
      },
      Xo = Us.r.Backward();
    class Ao {
      constructor(ss) {
        this.name = To, this.enabled = !0, this.required = !1, this._exporter = ss
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[To] = this._lights
      }
      async postExportNodeAsync(ss, Cs, ts, ks, os) {
        return await new Promise((Es => {
          if (!(ts instanceof fk.c)) return void Es(Cs);
          const Ps = ts.getTypeID() == fk.c.LIGHTTYPEID_RECT_AREALIGHT ? "rect" : null;
          if (!Ps) return Gs.e.Warn(`${ss}: Light ${ts.name} is not supported in ${To}`), void Es(Cs);
          const Os = ts;
          if (Os.falloffType !== fk.c.FALLOFF_GLTF && Gs.e.Warn(`${ss}: Light falloff for ${ts.name} does not match the ${To} specification!`), !Os.position.oxs(0, 0, 0)) {
            const ss = Us.j.pH[0].UW(Os.position);
            os && Yt(ss), Cs.translation = ss.xOs()
          }
          const zs = Us.r.Forward();
          os && Yt(zs);
          const hs = Us.d.FromUnitVectorsToRef(Xo, zs, Us.j.Quaternion[0]);
          Us.d.IsIdentity(hs) || (Cs.rotation = hs.xOs());
          const ps = {
            type: Ps,
            name: Os.name,
            color: Os.diffuse.xOs(),
            intensity: Os.intensity,
            size: Os.height,
            rect: {
              aspect: Os.width / Os.height
            }
          };
          sk(ps, Mo), ps.rect && sk(ps.rect, wo), this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(ps);
          const xs = {
              light: this._lights.lights.length - 1
            },
            Ds = ts.parent;
          if (Ds && mt(Os, Ds)) {
            const ss = ks.get(Ds);
            if (ss) {
              const ts = this._exporter._nodes[ss];
              return Nt(Cs, ts), ts.extensions || (ts.extensions = {}), ts.extensions[To] = xs, void Es(null)
            }
          }
          Cs.extensions || (Cs.extensions = {}), Cs.extensions[To] = xs, Es(Cs)
        }))
      }
    }
    let So = !1;

    function uo() {
      So || (So = !0, Uk.RegisterExtension(To, (ss => new Ao(ss))))
    }
    uo();
    const no = "KHR_materials_anisotropy";
    class vo {
      constructor(ss) {
        this.name = no, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._anisoTexturesMap = {}, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, Cs, ts) {
        const ks = [];
        if (ts instanceof vC) {
          if (ts.anisotropy.isEnabled && !ts.anisotropy.legacy) return ts.anisotropy.texture && ks.push(ts.anisotropy.texture), ks
        } else if (ts instanceof st && ts.specularRoughnessAnisotropy > 0) {
          const ss = function(ss) {
            const Cs = ss.specularRoughnessAnisotropyTexture,
              ts = ss.geometryTangentTexture;
            return `${Cs&&Cs.getInternalTexture()?Cs.getInternalTexture().uniqueId:"NoStrength"}_${ts&&ts.getInternalTexture()?ts.getInternalTexture().uniqueId:"NoTangent"}`
          }(ts);
          if (this._anisoTexturesMap[ss]) ks.push(this._anisoTexturesMap[ss]);
          else {
            const Cs = await async function(ss) {
              const Cs = ss.JY(),
                ts = ss.specularRoughnessAnisotropyTexture,
                ks = ss.geometryTangentTexture;
              return ts || ks ? await zt("AnisotropyTexture", xt(ks ? ht(ks, 0) : pt(1), ks ? ht(ks, 1) : pt(0), ts ? ht(ts, 0) : pt(1)), Cs) : null
            }(ts);
            Cs && (ks.push(Cs), this._anisoTexturesMap[ss] = Cs)
          }
          return ks
        }
        return []
      }
      postExportMaterialAsync(ss, Cs, ts) {
        return new Promise((ss => {
          var ks;
          if (ts instanceof vC) {
            if (!ts.anisotropy.isEnabled || ts.anisotropy.legacy) return void ss(Cs);
            this._wasUsed = !0, Cs.extensions = Cs.extensions || {};
            const ks = this._exporter._materialExporter.getTextureInfo(ts.anisotropy.texture),
              os = {
                anisotropyStrength: ts.anisotropy.intensity,
                anisotropyRotation: ts.anisotropy.angle,
                anisotropyTexture: ks ?? void 0
              };
            null !== os.anisotropyTexture && this._exporter._materialNeedsUVsSet.add(ts), Cs.extensions[no] = os
          } else if (ts instanceof st && ts.specularRoughnessAnisotropy > 0) {
            this._wasUsed = !0, Cs.extensions = Cs.extensions || {};
            let os = ts.specularRoughnessTexture;
            ts._useRoughnessFromMetallicTextureGreen && (os = ts.baseMetalnessTexture);
            const Es = this._anisoTexturesMap[ts.id];
            if (!os && !Es) {
              let ks = ts.specularRoughness,
                os = ts.specularRoughnessAnisotropy;
              if (!ts._useGltfStyleAnisotropy) {
                const ss = function(ss, Cs) {
                  const ts = ss * ss,
                    ks = ts * Math.sqrt(2 / (1 + (1 - Cs) * (1 - Cs))),
                    os = (1 - Cs) * ks;
                  return {
                    newBaseRoughness: Math.sqrt(os),
                    newAnisotropyStrength: Math.min(Math.sqrt((ks - ts) / Math.max(1 - ts, 1e-4)), 1)
                  }
                }(ts.specularRoughness, ts.specularRoughnessAnisotropy);
                ks = ss.newBaseRoughness, os = ss.newAnisotropyStrength
              }
              Cs.pbrMetallicRoughness && (Cs.pbrMetallicRoughness.roughnessFactor = ks);
              const Es = {
                anisotropyStrength: os,
                anisotropyRotation: ts.geometryTangentAngle + .5 * Math.PI,
                anisotropyTexture: void 0
              };
              return Cs.extensions[no] = Es, ss(Cs)
            }
            const Ps = Es ? this._exporter._materialExporter.getTextureInfo(Es) : null,
              Os = {
                anisotropyStrength: ts.specularRoughnessAnisotropy,
                anisotropyRotation: ts.geometryTangentAngle,
                anisotropyTexture: Ps || void 0,
                extensions: {}
              };
            ts._useGltfStyleAnisotropy || (Cs.extensions.KHR_materials_openpbr = {}, (ks = this._exporter._glTF).extensionsUsed || (ks.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr")), this._exporter._materialNeedsUVsSet.add(ts), Cs.extensions[no] = Os
          }
          ss(Cs)
        }))
      }
    }
    let Vo = !1;

    function Go() {
      Vo || (Vo = !0, Uk.RegisterExtension(no, (ss => new vo(ss))))
    }
    Go();
    const ao = "KHR_materials_clearcoat";

    function Fo(ss, Cs) {
      const ts = new Fs.f(Cs.name, Cs.JY());
      return ts._texture = ss, ts.coordinatesIndex = Cs.coordinatesIndex, Cs instanceof Fs.f && (ts.uOffset = Cs.uOffset, ts.vOffset = Cs.vOffset, ts.uScale = Cs.uScale, ts.vScale = Cs.vScale, ts.wAng = Cs.wAng), ts.wrapU = Cs.wrapU, ts.wrapV = Cs.wrapV, ts
    }
    class Bo {
      constructor(ss) {
        this.name = ao, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = ss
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
      async postExportMaterialAdditionalTexturesAsync(ss, Cs, ts) {
        const ks = [];
        if (ts instanceof vC) {
          if (ts.clearCoat.isEnabled) return ts.clearCoat.texture && ks.push(ts.clearCoat.texture), !ts.clearCoat.useRoughnessFromMainTexture && ts.clearCoat.textureRoughness && ks.push(ts.clearCoat.textureRoughness), ts.clearCoat.bumpTexture && ks.push(ts.clearCoat.bumpTexture), ks
        } else if (ts instanceof st && ts.coatWeight > 0) {
          let ss = !1;
          if (ts.coatWeightTexture ? ts.coatRoughnessTexture ? ts._useCoatRoughnessFromGreenChannel && ts.coatWeightTexture.getInternalTexture() === ts.coatRoughnessTexture.getInternalTexture() ? (ks.push(ts.coatWeightTexture), ks.push(ts.coatRoughnessTexture)) : ss = !0 : ks.push(ts.coatWeightTexture) : ts.coatRoughnessTexture && (ts._useCoatRoughnessFromGreenChannel ? ks.push(ts.coatRoughnessTexture) : ss = !0), ss) {
            const ss = function(ss) {
              const Cs = ss.coatWeightTexture,
                ts = Cs && Cs.getInternalTexture() ? Cs.getInternalTexture().uniqueId : "NoCoat",
                ks = ss.coatRoughnessTexture;
              return `${ts}_${ks&&ks.getInternalTexture()?ks.getInternalTexture().uniqueId:"NoRoughness"}`
            }(ts);
            if (!this._cachedInternalTexturesMap[ss]) {
              const Cs = await async function(ss) {
                const Cs = ss.JY(),
                  ts = ss.coatWeightTexture,
                  ks = ss.coatRoughnessTexture;
                return ts || ks ? (await zt("CoatTexture", xt(ts ? ht(ts, 0) : pt(1), ks ? ht(ks, ss._useCoatRoughnessFromGreenChannel ? 1 : 0) : pt(1)), Cs)).getInternalTexture() : null
              }(ts);
              Cs && (this._cachedInternalTexturesMap[ss] = Cs)
            }
            this._cachedInternalTexturesMap[ss] && (ts.coatWeightTexture && (this._mergedTexturesMap[ts.coatWeightTexture.uniqueId] = Fo(this._cachedInternalTexturesMap[ss], ts.coatWeightTexture), ks.push(this._mergedTexturesMap[ts.coatWeightTexture.uniqueId])), ts.coatRoughnessTexture && (this._mergedTexturesMap[ts.coatRoughnessTexture.uniqueId] = Fo(this._cachedInternalTexturesMap[ss], ts.coatRoughnessTexture), ks.push(this._mergedTexturesMap[ts.coatRoughnessTexture.uniqueId])))
          }
          return ts.geometryCoatNormalTexture && ks.push(ts.geometryCoatNormalTexture), ks
        }
        return []
      }
      postExportMaterialAsync(ss, Cs, ts) {
        return new Promise((ss => {
          if (ts instanceof vC) {
            if (!ts.clearCoat.isEnabled) return void ss(Cs);
            this._wasUsed = !0, Cs.extensions = Cs.extensions || {};
            const ks = this._exporter._materialExporter.getTextureInfo(ts.clearCoat.texture);
            let os;
            os = ts.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(ts.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(ts.clearCoat.textureRoughness), ts.clearCoat.isTintEnabled && VC.h.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${ts.name}`), ts.clearCoat.remapF0OnInterfaceChange && VC.h.Warn(`Clear Color F0 remapping is not supported for glTF export. Ignoring for: ${ts.name}`);
            const Es = this._exporter._materialExporter.getTextureInfo(ts.clearCoat.bumpTexture),
              Ps = {
                clearcoatFactor: ts.clearCoat.intensity,
                clearcoatTexture: ks ?? void 0,
                clearcoatRoughnessFactor: ts.clearCoat.roughness,
                clearcoatRoughnessTexture: os ?? void 0,
                clearcoatNormalTexture: Es ?? void 0
              };
            null === Ps.clearcoatTexture && null === Ps.clearcoatRoughnessTexture && null === Ps.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(ts), Cs.extensions[ao] = Ps
          } else if (ts instanceof st) {
            if (0 == ts.coatWeight) return void ss(Cs);
            let ks, os, Es, Ps;
            this._wasUsed = !0, Cs.extensions = Cs.extensions || {}, ts.coatWeightTexture && (ks = this._mergedTexturesMap[ts.coatWeightTexture.uniqueId], os = this._exporter._materialExporter.getTextureInfo(ks)), ts.coatRoughnessTexture && (Es = this._mergedTexturesMap[ts.coatRoughnessTexture.uniqueId], Ps = this._exporter._materialExporter.getTextureInfo(Es)), ts.coatColorTexture && VC.h.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${ts.name}`);
            const Os = this._exporter._materialExporter.getTextureInfo(ts.geometryCoatNormalTexture),
              zs = {
                clearcoatFactor: ts.coatWeight,
                clearcoatTexture: os ?? void 0,
                clearcoatRoughnessFactor: ts.coatRoughness,
                clearcoatRoughnessTexture: Ps ?? void 0,
                clearcoatNormalTexture: Os ?? void 0
              };
            null === zs.clearcoatTexture && null === zs.clearcoatRoughnessTexture && null === zs.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(ts), Cs.extensions[ao] = zs
          }
          ss(Cs)
        }))
      }
    }
    let bo = !1;

    function co() {
      bo || (bo = !0, Uk.RegisterExtension(ao, (ss => new Bo(ss))))
    }
    co();
    const Ko = "KHR_materials_coat";

    function Ro(ss) {
      const Cs = ss.coatRoughnessAnisotropyTexture,
        ts = ss.geometryCoatTangentTexture;
      return `${Cs&&Cs.getInternalTexture()?Cs.getInternalTexture().uniqueId:"NoStrength"}_${ts&&ts.getInternalTexture()?ts.getInternalTexture().uniqueId:"NoTangent"}`
    }

    function Lo(ss, Cs) {
      const ts = new Fs.f(Cs.name, Cs.JY());
      return ts._texture = ss, ts.coordinatesIndex = Cs.coordinatesIndex, Cs instanceof Fs.f && (ts.uOffset = Cs.uOffset, ts.vOffset = Cs.vOffset, ts.uScale = Cs.uScale, ts.vScale = Cs.vScale, ts.wAng = Cs.wAng), ts.wrapU = Cs.wrapU, ts.wrapV = Cs.wrapV, ts
    }
    class go {
      constructor(ss) {
        this.name = Ko, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = ss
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
      async postExportMaterialAdditionalTexturesAsync(ss, Cs, ts) {
        const ks = [];
        if (ts instanceof vC) {
          if (ts.clearCoat.isEnabled) return ts.clearCoat.texture && ks.push(ts.clearCoat.texture), !ts.clearCoat.useRoughnessFromMainTexture && ts.clearCoat.textureRoughness && ks.push(ts.clearCoat.textureRoughness), ts.clearCoat.bumpTexture && ks.push(ts.clearCoat.bumpTexture), ts.clearCoat.tintTexture && ks.push(ts.clearCoat.tintTexture), ks
        } else if (ts instanceof st && ts.coatWeight > 0) {
          let ss = !1;
          if (ts.coatWeightTexture ? ts.coatRoughnessTexture ? ts._useCoatRoughnessFromGreenChannel && ts.coatWeightTexture.getInternalTexture() === ts.coatRoughnessTexture.getInternalTexture() ? (ks.push(ts.coatWeightTexture), ks.push(ts.coatRoughnessTexture)) : ss = !0 : ks.push(ts.coatWeightTexture) : ts.coatRoughnessTexture && (ts._useCoatRoughnessFromGreenChannel ? ks.push(ts.coatRoughnessTexture) : ss = !0), ss) {
            const ss = function(ss) {
              const Cs = ss.coatWeightTexture,
                ts = Cs && Cs.getInternalTexture() ? Cs.getInternalTexture().uniqueId : "NoCoat",
                ks = ss.coatRoughnessTexture;
              return `${ts}_${ks&&ks.getInternalTexture()?ks.getInternalTexture().uniqueId:"NoRoughness"}`
            }(ts);
            if (!this._cachedInternalTexturesMap[ss]) {
              const Cs = await async function(ss) {
                const Cs = ss.JY(),
                  ts = ss.coatWeightTexture,
                  ks = ss.coatRoughnessTexture;
                return ts || ks ? (await zt("CoatTexture", xt(ts ? ht(ts, 0) : pt(1), ks ? ht(ks, ss._useCoatRoughnessFromGreenChannel ? 1 : 0) : pt(1)), Cs)).getInternalTexture() : null
              }(ts);
              Cs && (this._cachedInternalTexturesMap[ss] = Cs)
            }
            this._cachedInternalTexturesMap[ss] && (ts.coatWeightTexture && (this._mergedTexturesMap[ts.coatWeightTexture.uniqueId] = Lo(this._cachedInternalTexturesMap[ss], ts.coatWeightTexture), ks.push(this._mergedTexturesMap[ts.coatWeightTexture.uniqueId])), ts.coatRoughnessTexture && (this._mergedTexturesMap[ts.coatRoughnessTexture.uniqueId] = Lo(this._cachedInternalTexturesMap[ss], ts.coatRoughnessTexture), ks.push(this._mergedTexturesMap[ts.coatRoughnessTexture.uniqueId])))
          }
          if (ts.geometryCoatNormalTexture && ks.push(ts.geometryCoatNormalTexture), ts.coatColorTexture && ks.push(ts.coatColorTexture), ts.coatRoughnessAnisotropy > 0) {
            const ss = Ro(ts);
            if (this._mergedTexturesMap[ss]) ks.push(this._mergedTexturesMap[ss]);
            else {
              const Cs = await async function(ss) {
                const Cs = ss.JY(),
                  ts = ss.coatRoughnessAnisotropyTexture,
                  ks = ss.geometryCoatTangentTexture;
                return ts || ks ? await zt("AnisotropyTexture", xt(ks ? ht(ks, 0) : pt(1), ks ? ht(ks, 1) : pt(0), ts ? ht(ts, 0) : pt(1)), Cs) : null
              }(ts);
              Cs && (ks.push(Cs), this._mergedTexturesMap[ss] = Cs)
            }
            return ks
          }
          return ks
        }
        return []
      }
      postExportMaterialAsync(ss, Cs, ts) {
        return new Promise((ss => {
          var ks;
          if (ts instanceof vC) {
            if (!ts.clearCoat.isEnabled) return void ss(Cs);
            this._wasUsed = !0, Cs.extensions = Cs.extensions || {};
            const ks = this._exporter._materialExporter.getTextureInfo(ts.clearCoat.texture);
            let os, Es;
            os = ts.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(ts.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(ts.clearCoat.textureRoughness), ts.clearCoat.isTintEnabled && (Es = this._exporter._materialExporter.getTextureInfo(ts.clearCoat.tintTexture));
            const Ps = this._exporter._materialExporter.getTextureInfo(ts.clearCoat.bumpTexture),
              Os = ts.clearCoat.indexOfRefraction,
              zs = {
                coatFactor: ts.clearCoat.intensity,
                coatTexture: ks ?? void 0,
                coatRoughnessFactor: ts.clearCoat.roughness,
                coatRoughnessTexture: os ?? void 0,
                coatNormalTexture: Ps ?? void 0,
                coatColorFactor: ts.clearCoat.tintColor.xOs(),
                coatColorTexture: Es ?? void 0,
                coatIor: 1.5 !== Os ? Os : void 0
              };
            null === zs.coatTexture && null === zs.coatRoughnessTexture && null === zs.coatRoughnessTexture && null === zs.coatColorTexture || this._exporter._materialNeedsUVsSet.add(ts), Cs.extensions[Ko] = zs
          } else if (ts instanceof st) {
            if (0 == ts.coatWeight) return void ss(Cs);
            let os, Es, Ps, Os;
            this._wasUsed = !0, Cs.extensions = Cs.extensions || {}, ts.coatWeightTexture && (os = this._mergedTexturesMap[ts.coatWeightTexture.uniqueId] ? this._mergedTexturesMap[ts.coatWeightTexture.uniqueId] : ts.coatWeightTexture, Es = this._exporter._materialExporter.getTextureInfo(os)), ts.coatRoughnessTexture && (Ps = this._mergedTexturesMap[ts.coatRoughnessTexture.uniqueId] ? this._mergedTexturesMap[ts.coatRoughnessTexture.uniqueId] : ts.coatRoughnessTexture, Os = this._exporter._materialExporter.getTextureInfo(Ps));
            const zs = this._exporter._materialExporter.getTextureInfo(ts.geometryCoatNormalTexture),
              hs = this._exporter._materialExporter.getTextureInfo(ts.coatColorTexture),
              ps = ts.coatIor,
              xs = ts.coatDarkening,
              Ds = ts.coatRoughnessTexture,
              qs = Ro(ts),
              fs = this._mergedTexturesMap[qs];
            let Hs, Ts = 0,
              Ms = 0;
            if (ts.coatRoughnessAnisotropy > 0) {
              if (Ds || fs) {
                const ss = fs ? this._exporter._materialExporter.getTextureInfo(fs) : null;
                Ts = ts.coatRoughnessAnisotropy, Ms = ts.geometryCoatTangentAngle, Hs = ss || void 0
              } else {
                let ss = ts.coatRoughness,
                  ks = ts.coatRoughnessAnisotropy;
                if (!ts._useGltfStyleAnisotropy) {
                  const Cs = function(ss, Cs) {
                    const ts = ss * ss,
                      ks = ts * Math.sqrt(2 / (1 + (1 - Cs) * (1 - Cs))),
                      os = (1 - Cs) * ks;
                    return {
                      newBaseRoughness: Math.sqrt(os),
                      newAnisotropyStrength: Math.min(Math.sqrt((ks - ts) / Math.max(1 - ts, 1e-4)), 1)
                    }
                  }(ts.coatRoughness, ts.coatRoughnessAnisotropy);
                  ss = Cs.newBaseRoughness, ks = Cs.newAnisotropyStrength
                }
                Cs.pbrMetallicRoughness && (Cs.pbrMetallicRoughness.roughnessFactor = ss), Ts = ks, Ms = ts.geometryCoatTangentAngle + .5 * Math.PI, Hs = void 0
              }
              ts._useGltfStyleAnisotropy || (Cs.extensions.KHR_materials_openpbr = {}, (ks = this._exporter._glTF).extensionsUsed || (ks.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr"))
            }
            const ws = {
              coatFactor: ts.coatWeight,
              coatTexture: Es ?? void 0,
              coatRoughnessFactor: ts.coatRoughness,
              coatRoughnessTexture: Os ?? void 0,
              coatNormalTexture: zs ?? void 0,
              coatColorFactor: ts.coatColor.xOs(),
              coatColorTexture: hs ?? void 0,
              coatIor: 1.5 !== ps ? ps : void 0,
              coatDarkeningFactor: 1 !== xs ? xs : void 0,
              coatAnisotropyRotation: Ms,
              coatAnisotropyStrength: Ts,
              coatAnisotropyTexture: Hs
            };
            null === ws.coatTexture && null === ws.coatRoughnessTexture && null === ws.coatRoughnessTexture && null === ws.coatAnisotropyTexture && null === ws.coatColorTexture || this._exporter._materialNeedsUVsSet.add(ts), Cs.extensions[Ko] = ws
          }
          ss(Cs)
        }))
      }
    }
    let Uo = !1;

    function yo() {
      Uo || (Uo = !0, Uk.RegisterExtension(Ko, (ss => new go(ss))))
    }
    yo();
    let Wo = (() => {
      var ss, Cs, ts, ks, os, Ps, Os, zs, hs, ps, xs, Ds, qs, fs, Hs, Ts, Ms, ws, Xs, As, Ss, us, ns, vs, Gs, as, Fs, Bs, bs, cs, Rs, Ls, gs, Us, ys, Ws, is, rs, Zs, Qs, Ys, ds, es, Ns, ms, sC, CC, tC, kC, oC, EC, PC, OC, zC, hC, pC, xC, DC, qC, fC, HC, TC, MC, wC, XC, AC, SC;
      let uC, nC, VC, GC, aC, FC, BC, bC, cC, KC, RC, LC, gC, UC, yC, WC, iC, rC, ZC, QC, JC, IC, YC, dC, eC, NC, mC, jC, st, Ct, tt, kt, ot, Et, Pt, Ot, zt, ht, pt, xt, Dt, qt, ft, Ht, Tt, Mt, wt, Xt, At, St, ut, nt, vt, lt, Vt, Gt, Ft, Bt, bt, ct, Kt, Rt, Lt, gt, Ut, yt, Wt, it, rt = vC,
        Zt = [],
        Qt = [],
        Jt = [],
        It = [],
        Yt = [],
        dt = [],
        et = [],
        Nt = [],
        mt = [],
        jt = [],
        sk = [],
        Ck = [],
        tk = [],
        kk = [],
        Ek = [],
        Pk = [],
        Ok = [],
        zk = [],
        hk = [],
        pk = [],
        xk = [],
        Dk = [],
        qk = [],
        fk = [],
        Hk = [],
        Tk = [],
        Mk = [],
        wk = [],
        Xk = [],
        Ak = [],
        Sk = [],
        uk = [],
        nk = [],
        vk = [],
        lk = [],
        Vk = [],
        Gk = [],
        ak = [],
        Fk = [],
        Bk = [],
        bk = [],
        ck = [],
        Kk = [],
        Rk = [],
        Lk = [],
        gk = [],
        Uk = [],
        yk = [],
        Wk = [],
        ik = [],
        rk = [],
        Zk = [],
        Qk = [],
        Jk = [],
        Ik = [],
        Yk = [],
        dk = [],
        ek = [],
        Nk = [],
        mk = [],
        jk = [],
        so = [],
        Co = [],
        to = [],
        ko = [],
        oo = [],
        Eo = [],
        Po = [],
        Oo = [],
        zo = [],
        ho = [],
        po = [],
        xo = [],
        Do = [],
        qo = [],
        fo = [],
        Ho = [],
        To = [],
        Mo = [],
        wo = [],
        Xo = [],
        Ao = [],
        So = [],
        uo = [],
        no = [],
        vo = [],
        Vo = [],
        Go = [],
        ao = [],
        Fo = [],
        Bo = [],
        bo = [],
        co = [],
        Ko = [],
        Ro = [],
        Lo = [],
        go = [],
        Uo = [],
        yo = [],
        Wo = [],
        io = [],
        ro = [],
        Zo = [],
        Qo = [],
        Jo = [],
        Io = [],
        Yo = [],
        eo = [],
        No = [],
        mo = [],
        jo = [],
        sE = [],
        CE = [],
        tE = [],
        kE = [],
        oE = [],
        EE = [],
        PE = [],
        OE = [],
        zE = [],
        hE = [],
        pE = [],
        xE = [],
        DE = [],
        qE = [],
        fE = [],
        HE = [],
        TE = [],
        ME = [],
        wE = [],
        XE = [],
        AE = [],
        SE = [];
      return ss = class extends rt {
        get directIntensity() {
          return (0, ls.d)(this, Cs, "f")
        }
        set directIntensity(ss) {
          (0, ls.e)(this, Cs, ss, "f")
        }
        get emissiveIntensity() {
          return (0, ls.d)(this, ts, "f")
        }
        set emissiveIntensity(ss) {
          (0, ls.e)(this, ts, ss, "f")
        }
        get environmentIntensity() {
          return (0, ls.d)(this, ks, "f")
        }
        set environmentIntensity(ss) {
          (0, ls.e)(this, ks, ss, "f")
        }
        get specularIntensity() {
          return (0, ls.d)(this, os, "f")
        }
        set specularIntensity(ss) {
          (0, ls.e)(this, os, ss, "f")
        }
        get disableBumpMap() {
          return (0, ls.d)(this, Ps, "f")
        }
        set disableBumpMap(ss) {
          (0, ls.e)(this, Ps, ss, "f")
        }
        get albedoTexture() {
          return (0, ls.d)(this, Os, "f")
        }
        set albedoTexture(ss) {
          (0, ls.e)(this, Os, ss, "f")
        }
        get baseWeightTexture() {
          return (0, ls.d)(this, zs, "f")
        }
        set baseWeightTexture(ss) {
          (0, ls.e)(this, zs, ss, "f")
        }
        get baseDiffuseRoughnessTexture() {
          return (0, ls.d)(this, hs, "f")
        }
        set baseDiffuseRoughnessTexture(ss) {
          (0, ls.e)(this, hs, ss, "f")
        }
        get ambientTexture() {
          return (0, ls.d)(this, ps, "f")
        }
        set ambientTexture(ss) {
          (0, ls.e)(this, ps, ss, "f")
        }
        get ambientTextureStrength() {
          return (0, ls.d)(this, xs, "f")
        }
        set ambientTextureStrength(ss) {
          (0, ls.e)(this, xs, ss, "f")
        }
        get ambientTextureImpactOnAnalyticalLights() {
          return (0, ls.d)(this, Ds, "f")
        }
        set ambientTextureImpactOnAnalyticalLights(ss) {
          (0, ls.e)(this, Ds, ss, "f")
        }
        get opacityTexture() {
          return (0, ls.d)(this, qs, "f")
        }
        set opacityTexture(ss) {
          (0, ls.e)(this, qs, ss, "f")
        }
        get reflectionTexture() {
          return (0, ls.d)(this, fs, "f")
        }
        set reflectionTexture(ss) {
          (0, ls.e)(this, fs, ss, "f")
        }
        get emissiveTexture() {
          return (0, ls.d)(this, Hs, "f")
        }
        set emissiveTexture(ss) {
          (0, ls.e)(this, Hs, ss, "f")
        }
        get reflectivityTexture() {
          return (0, ls.d)(this, Ts, "f")
        }
        set reflectivityTexture(ss) {
          (0, ls.e)(this, Ts, ss, "f")
        }
        get metallicTexture() {
          return (0, ls.d)(this, Ms, "f")
        }
        set metallicTexture(ss) {
          (0, ls.e)(this, Ms, ss, "f")
        }
        get metallic() {
          return (0, ls.d)(this, ws, "f")
        }
        set metallic(ss) {
          (0, ls.e)(this, ws, ss, "f")
        }
        get roughness() {
          return (0, ls.d)(this, Xs, "f")
        }
        set roughness(ss) {
          (0, ls.e)(this, Xs, ss, "f")
        }
        get metallicF0Factor() {
          return (0, ls.d)(this, As, "f")
        }
        set metallicF0Factor(ss) {
          (0, ls.e)(this, As, ss, "f")
        }
        get metallicReflectanceColor() {
          return (0, ls.d)(this, Ss, "f")
        }
        set metallicReflectanceColor(ss) {
          (0, ls.e)(this, Ss, ss, "f")
        }
        get useOnlyMetallicFromMetallicReflectanceTexture() {
          return (0, ls.d)(this, us, "f")
        }
        set useOnlyMetallicFromMetallicReflectanceTexture(ss) {
          (0, ls.e)(this, us, ss, "f")
        }
        get metallicReflectanceTexture() {
          return (0, ls.d)(this, ns, "f")
        }
        set metallicReflectanceTexture(ss) {
          (0, ls.e)(this, ns, ss, "f")
        }
        get reflectanceTexture() {
          return (0, ls.d)(this, vs, "f")
        }
        set reflectanceTexture(ss) {
          (0, ls.e)(this, vs, ss, "f")
        }
        get microSurfaceTexture() {
          return (0, ls.d)(this, Gs, "f")
        }
        set microSurfaceTexture(ss) {
          (0, ls.e)(this, Gs, ss, "f")
        }
        get bumpTexture() {
          return (0, ls.d)(this, as, "f")
        }
        set bumpTexture(ss) {
          (0, ls.e)(this, as, ss, "f")
        }
        get lightmapTexture() {
          return (0, ls.d)(this, Fs, "f")
        }
        set lightmapTexture(ss) {
          (0, ls.e)(this, Fs, ss, "f")
        }
        get refractionTexture() {
          return this.subSurface.refractionTexture
        }
        set refractionTexture(ss) {
          this.subSurface.refractionTexture = ss, ss ? this.subSurface.isRefractionEnabled = !0 : this.subSurface.linkRefractionWithTransparency || (this.subSurface.isRefractionEnabled = !1)
        }
        get ambientColor() {
          return (0, ls.d)(this, Bs, "f")
        }
        set ambientColor(ss) {
          (0, ls.e)(this, Bs, ss, "f")
        }
        get albedoColor() {
          return (0, ls.d)(this, bs, "f")
        }
        set albedoColor(ss) {
          (0, ls.e)(this, bs, ss, "f")
        }
        get baseWeight() {
          return (0, ls.d)(this, cs, "f")
        }
        set baseWeight(ss) {
          (0, ls.e)(this, cs, ss, "f")
        }
        get baseDiffuseRoughness() {
          return (0, ls.d)(this, Rs, "f")
        }
        set baseDiffuseRoughness(ss) {
          (0, ls.e)(this, Rs, ss, "f")
        }
        get reflectivityColor() {
          return (0, ls.d)(this, Ls, "f")
        }
        set reflectivityColor(ss) {
          (0, ls.e)(this, Ls, ss, "f")
        }
        get reflectionColor() {
          return (0, ls.d)(this, gs, "f")
        }
        set reflectionColor(ss) {
          (0, ls.e)(this, gs, ss, "f")
        }
        get emissiveColor() {
          return (0, ls.d)(this, Us, "f")
        }
        set emissiveColor(ss) {
          (0, ls.e)(this, Us, ss, "f")
        }
        get microSurface() {
          return (0, ls.d)(this, ys, "f")
        }
        set microSurface(ss) {
          (0, ls.e)(this, ys, ss, "f")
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
          return (0, ls.d)(this, Ws, "f")
        }
        set useLightmapAsShadowmap(ss) {
          (0, ls.e)(this, Ws, ss, "f")
        }
        get useAlphaFromAlbedoTexture() {
          return (0, ls.d)(this, is, "f")
        }
        set useAlphaFromAlbedoTexture(ss) {
          (0, ls.e)(this, is, ss, "f")
        }
        get forceAlphaTest() {
          return (0, ls.d)(this, rs, "f")
        }
        set forceAlphaTest(ss) {
          (0, ls.e)(this, rs, ss, "f")
        }
        get alphaCutOff() {
          return (0, ls.d)(this, Zs, "f")
        }
        set alphaCutOff(ss) {
          (0, ls.e)(this, Zs, ss, "f")
        }
        get useSpecularOverAlpha() {
          return (0, ls.d)(this, Qs, "f")
        }
        set useSpecularOverAlpha(ss) {
          (0, ls.e)(this, Qs, ss, "f")
        }
        get useMicroSurfaceFromReflectivityMapAlpha() {
          return (0, ls.d)(this, Ys, "f")
        }
        set useMicroSurfaceFromReflectivityMapAlpha(ss) {
          (0, ls.e)(this, Ys, ss, "f")
        }
        get useRoughnessFromMetallicTextureAlpha() {
          return (0, ls.d)(this, ds, "f")
        }
        set useRoughnessFromMetallicTextureAlpha(ss) {
          (0, ls.e)(this, ds, ss, "f")
        }
        get useRoughnessFromMetallicTextureGreen() {
          return (0, ls.d)(this, es, "f")
        }
        set useRoughnessFromMetallicTextureGreen(ss) {
          (0, ls.e)(this, es, ss, "f")
        }
        get useMetallnessFromMetallicTextureBlue() {
          return (0, ls.d)(this, Ns, "f")
        }
        set useMetallnessFromMetallicTextureBlue(ss) {
          (0, ls.e)(this, Ns, ss, "f")
        }
        get useAmbientOcclusionFromMetallicTextureRed() {
          return (0, ls.d)(this, ms, "f")
        }
        set useAmbientOcclusionFromMetallicTextureRed(ss) {
          (0, ls.e)(this, ms, ss, "f")
        }
        get useAmbientInGrayScale() {
          return (0, ls.d)(this, sC, "f")
        }
        set useAmbientInGrayScale(ss) {
          (0, ls.e)(this, sC, ss, "f")
        }
        get useAutoMicroSurfaceFromReflectivityMap() {
          return (0, ls.d)(this, CC, "f")
        }
        set useAutoMicroSurfaceFromReflectivityMap(ss) {
          (0, ls.e)(this, CC, ss, "f")
        }
        get usePhysicalLightFalloff() {
          return this._lightFalloff === vC.LIGHTFALLOFF_PHYSICAL
        }
        set usePhysicalLightFalloff(ss) {
          ss !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = ss ? vC.LIGHTFALLOFF_PHYSICAL : vC.LIGHTFALLOFF_STANDARD)
        }
        get useGLTFLightFalloff() {
          return this._lightFalloff === vC.LIGHTFALLOFF_GLTF
        }
        set useGLTFLightFalloff(ss) {
          ss !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = ss ? vC.LIGHTFALLOFF_GLTF : vC.LIGHTFALLOFF_STANDARD)
        }
        get useRadianceOverAlpha() {
          return (0, ls.d)(this, tC, "f")
        }
        set useRadianceOverAlpha(ss) {
          (0, ls.e)(this, tC, ss, "f")
        }
        get useObjectSpaceNormalMap() {
          return (0, ls.d)(this, kC, "f")
        }
        set useObjectSpaceNormalMap(ss) {
          (0, ls.e)(this, kC, ss, "f")
        }
        get useParallax() {
          return (0, ls.d)(this, oC, "f")
        }
        set useParallax(ss) {
          (0, ls.e)(this, oC, ss, "f")
        }
        get useParallaxOcclusion() {
          return (0, ls.d)(this, EC, "f")
        }
        set useParallaxOcclusion(ss) {
          (0, ls.e)(this, EC, ss, "f")
        }
        get parallaxScaleBias() {
          return (0, ls.d)(this, PC, "f")
        }
        set parallaxScaleBias(ss) {
          (0, ls.e)(this, PC, ss, "f")
        }
        get disableLighting() {
          return (0, ls.d)(this, OC, "f")
        }
        set disableLighting(ss) {
          (0, ls.e)(this, OC, ss, "f")
        }
        get forceIrradianceInFragment() {
          return (0, ls.d)(this, zC, "f")
        }
        set forceIrradianceInFragment(ss) {
          (0, ls.e)(this, zC, ss, "f")
        }
        get maxSimultaneousLights() {
          return (0, ls.d)(this, hC, "f")
        }
        set maxSimultaneousLights(ss) {
          (0, ls.e)(this, hC, ss, "f")
        }
        get invertNormalMapX() {
          return (0, ls.d)(this, pC, "f")
        }
        set invertNormalMapX(ss) {
          (0, ls.e)(this, pC, ss, "f")
        }
        get invertNormalMapY() {
          return (0, ls.d)(this, xC, "f")
        }
        set invertNormalMapY(ss) {
          (0, ls.e)(this, xC, ss, "f")
        }
        get twoSidedLighting() {
          return (0, ls.d)(this, DC, "f")
        }
        set twoSidedLighting(ss) {
          (0, ls.e)(this, DC, ss, "f")
        }
        get useAlphaFresnel() {
          return (0, ls.d)(this, qC, "f")
        }
        set useAlphaFresnel(ss) {
          (0, ls.e)(this, qC, ss, "f")
        }
        get useLinearAlphaFresnel() {
          return (0, ls.d)(this, fC, "f")
        }
        set useLinearAlphaFresnel(ss) {
          (0, ls.e)(this, fC, ss, "f")
        }
        get environmentBRDFTexture() {
          return (0, ls.d)(this, HC, "f")
        }
        set environmentBRDFTexture(ss) {
          (0, ls.e)(this, HC, ss, "f")
        }
        get forceNormalForward() {
          return (0, ls.d)(this, TC, "f")
        }
        set forceNormalForward(ss) {
          (0, ls.e)(this, TC, ss, "f")
        }
        get enableSpecularAntiAliasing() {
          return (0, ls.d)(this, MC, "f")
        }
        set enableSpecularAntiAliasing(ss) {
          (0, ls.e)(this, MC, ss, "f")
        }
        get useHorizonOcclusion() {
          return (0, ls.d)(this, wC, "f")
        }
        set useHorizonOcclusion(ss) {
          (0, ls.e)(this, wC, ss, "f")
        }
        get useRadianceOcclusion() {
          return (0, ls.d)(this, XC, "f")
        }
        set useRadianceOcclusion(ss) {
          (0, ls.e)(this, XC, ss, "f")
        }
        get unlit() {
          return (0, ls.d)(this, AC, "f")
        }
        set unlit(ss) {
          (0, ls.e)(this, AC, ss, "f")
        }
        get applyDecalMapAfterDetailMap() {
          return (0, ls.d)(this, SC, "f")
        }
        set applyDecalMapAfterDetailMap(ss) {
          (0, ls.e)(this, SC, ss, "f")
        }
        constructor(Es, Vs) {
          super(Es, Vs, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), Cs.set(this, ((0, ls.k)(this, Zt), (0, ls.k)(this, Qt, 1))), ts.set(this, ((0, ls.k)(this, Jt), (0, ls.k)(this, It, 1))), ks.set(this, ((0, ls.k)(this, Yt), (0, ls.k)(this, dt, 1))), os.set(this, ((0, ls.k)(this, et), (0, ls.k)(this, Nt, 1))), Ps.set(this, ((0, ls.k)(this, mt), (0, ls.k)(this, jt, !1))), Os.set(this, ((0, ls.k)(this, sk), (0, ls.k)(this, Ck, void 0))), zs.set(this, ((0, ls.k)(this, tk), (0, ls.k)(this, kk, void 0))), hs.set(this, ((0, ls.k)(this, Ek), (0, ls.k)(this, Pk, void 0))), ps.set(this, ((0, ls.k)(this, Ok), (0, ls.k)(this, zk, void 0))), xs.set(this, ((0, ls.k)(this, hk), (0, ls.k)(this, pk, 1))), Ds.set(this, ((0, ls.k)(this, xk), (0, ls.k)(this, Dk, ss.DEFAULT_AO_ON_ANALYTICAL_LIGHTS))), qs.set(this, ((0, ls.k)(this, qk), (0, ls.k)(this, fk, void 0))), fs.set(this, ((0, ls.k)(this, Hk), (0, ls.k)(this, Tk, void 0))), Hs.set(this, ((0, ls.k)(this, Mk), (0, ls.k)(this, wk, void 0))), Ts.set(this, ((0, ls.k)(this, Xk), (0, ls.k)(this, Ak, void 0))), Ms.set(this, ((0, ls.k)(this, Sk), (0, ls.k)(this, uk, void 0))), ws.set(this, ((0, ls.k)(this, nk), (0, ls.k)(this, vk, void 0))), Xs.set(this, ((0, ls.k)(this, lk), (0, ls.k)(this, Vk, void 0))), As.set(this, ((0, ls.k)(this, Gk), (0, ls.k)(this, ak, 1))), Ss.set(this, ((0, ls.k)(this, Fk), (0, ls.k)(this, Bk, Is.c.White()))), us.set(this, ((0, ls.k)(this, bk), (0, ls.k)(this, ck, !1))), ns.set(this, ((0, ls.k)(this, Kk), (0, ls.k)(this, Rk, void 0))), vs.set(this, ((0, ls.k)(this, Lk), (0, ls.k)(this, gk, void 0))), Gs.set(this, ((0, ls.k)(this, Uk), (0, ls.k)(this, yk, void 0))), as.set(this, ((0, ls.k)(this, Wk), (0, ls.k)(this, ik, void 0))), Fs.set(this, ((0, ls.k)(this, rk), (0, ls.k)(this, Zk, void 0))), Bs.set(this, ((0, ls.k)(this, Qk), (0, ls.k)(this, Jk, new Is.c(0, 0, 0)))), bs.set(this, ((0, ls.k)(this, Ik), (0, ls.k)(this, Yk, new Is.c(1, 1, 1)))), cs.set(this, ((0, ls.k)(this, dk), (0, ls.k)(this, ek, 1))), Rs.set(this, ((0, ls.k)(this, Nk), (0, ls.k)(this, mk, void 0))), Ls.set(this, ((0, ls.k)(this, jk), (0, ls.k)(this, so, new Is.c(1, 1, 1)))), gs.set(this, ((0, ls.k)(this, Co), (0, ls.k)(this, to, new Is.c(1, 1, 1)))), Us.set(this, ((0, ls.k)(this, ko), (0, ls.k)(this, oo, new Is.c(0, 0, 0)))), ys.set(this, ((0, ls.k)(this, Eo), (0, ls.k)(this, Po, 1))), Ws.set(this, ((0, ls.k)(this, Oo), (0, ls.k)(this, zo, !1))), is.set(this, ((0, ls.k)(this, ho), (0, ls.k)(this, po, !1))), rs.set(this, ((0, ls.k)(this, xo), (0, ls.k)(this, Do, !1))), Zs.set(this, ((0, ls.k)(this, qo), (0, ls.k)(this, fo, .4))), Qs.set(this, ((0, ls.k)(this, Ho), (0, ls.k)(this, To, !0))), Ys.set(this, ((0, ls.k)(this, Mo), (0, ls.k)(this, wo, !1))), ds.set(this, ((0, ls.k)(this, Xo), (0, ls.k)(this, Ao, !0))), es.set(this, ((0, ls.k)(this, So), (0, ls.k)(this, uo, !1))), Ns.set(this, ((0, ls.k)(this, no), (0, ls.k)(this, vo, !1))), ms.set(this, ((0, ls.k)(this, Vo), (0, ls.k)(this, Go, !1))), sC.set(this, ((0, ls.k)(this, ao), (0, ls.k)(this, Fo, !1))), CC.set(this, ((0, ls.k)(this, Bo), (0, ls.k)(this, bo, !1))), tC.set(this, ((0, ls.k)(this, co), (0, ls.k)(this, Ko, !0))), kC.set(this, ((0, ls.k)(this, Ro), (0, ls.k)(this, Lo, !1))), oC.set(this, ((0, ls.k)(this, go), (0, ls.k)(this, Uo, !1))), EC.set(this, ((0, ls.k)(this, yo), (0, ls.k)(this, Wo, !1))), PC.set(this, ((0, ls.k)(this, io), (0, ls.k)(this, ro, .05))), OC.set(this, ((0, ls.k)(this, Zo), (0, ls.k)(this, Qo, !1))), zC.set(this, ((0, ls.k)(this, Jo), (0, ls.k)(this, Io, !1))), hC.set(this, ((0, ls.k)(this, Yo), (0, ls.k)(this, eo, 4))), pC.set(this, ((0, ls.k)(this, No), (0, ls.k)(this, mo, !1))), xC.set(this, ((0, ls.k)(this, jo), (0, ls.k)(this, sE, !1))), DC.set(this, ((0, ls.k)(this, CE), (0, ls.k)(this, tE, !1))), qC.set(this, ((0, ls.k)(this, kE), (0, ls.k)(this, oE, !1))), fC.set(this, ((0, ls.k)(this, EE), (0, ls.k)(this, PE, !1))), HC.set(this, ((0, ls.k)(this, OE), (0, ls.k)(this, zE, null))), TC.set(this, ((0, ls.k)(this, hE), (0, ls.k)(this, pE, !1))), MC.set(this, ((0, ls.k)(this, xE), (0, ls.k)(this, DE, !1))), wC.set(this, ((0, ls.k)(this, qE), (0, ls.k)(this, fE, !0))), XC.set(this, ((0, ls.k)(this, HE), (0, ls.k)(this, TE, !0))), AC.set(this, ((0, ls.k)(this, ME), (0, ls.k)(this, wE, !1))), SC.set(this, ((0, ls.k)(this, XE), (0, ls.k)(this, AE, !1))), (0, ls.k)(this, SE), this._environmentBRDFTexture = Ks(this.JY())
        }
        getClassName() {
          return "PBRMaterial"
        }
        clone(Cs) {
          let ts = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const os = lC.c.Clone((() => new ss(Cs, this.JY())), this, {
            cloneTexturesOnlyOnce: ts
          });
          return os.id = Cs, os.name = Cs, this.stencil.copyTo(os.stencil), this._clonePlugins(os, ks), os
        }
        serialize() {
          const ss = super.serialize();
          return ss.customType = "BABYLON.PBRMaterial", ss
        }
        static Parse(Cs, ts, ks) {
          const os = lC.c.Parse((() => new ss(Cs.name, ts)), Cs, ts, ks);
          return Cs.stencil && os.stencil.parse(Cs.stencil, ts, ks), Es.e._ParsePlugins(Cs, os, ts, ks), Cs.clearCoat && os.clearCoat.parse(Cs.clearCoat, ts, ks), Cs.anisotropy && os.anisotropy.parse(Cs.anisotropy, ts, ks), Cs.brdf && os.brdf.parse(Cs.brdf, ts, ks), Cs.sheen && os.sheen.parse(Cs.sheen, ts, ks), Cs.subSurface && os.subSurface.parse(Cs.subSurface, ts, ks), Cs.iridescence && os.iridescence.parse(Cs.iridescence, ts, ks), os
        }
      }, Cs = new WeakMap, ts = new WeakMap, ks = new WeakMap, os = new WeakMap, Ps = new WeakMap, Os = new WeakMap, zs = new WeakMap, hs = new WeakMap, ps = new WeakMap, xs = new WeakMap, Ds = new WeakMap, qs = new WeakMap, fs = new WeakMap, Hs = new WeakMap, Ts = new WeakMap, Ms = new WeakMap, ws = new WeakMap, Xs = new WeakMap, As = new WeakMap, Ss = new WeakMap, us = new WeakMap, ns = new WeakMap, vs = new WeakMap, Gs = new WeakMap, as = new WeakMap, Fs = new WeakMap, Bs = new WeakMap, bs = new WeakMap, cs = new WeakMap, Rs = new WeakMap, Ls = new WeakMap, gs = new WeakMap, Us = new WeakMap, ys = new WeakMap, Ws = new WeakMap, is = new WeakMap, rs = new WeakMap, Zs = new WeakMap, Qs = new WeakMap, Ys = new WeakMap, ds = new WeakMap, es = new WeakMap, Ns = new WeakMap, ms = new WeakMap, sC = new WeakMap, CC = new WeakMap, tC = new WeakMap, kC = new WeakMap, oC = new WeakMap, EC = new WeakMap, PC = new WeakMap, OC = new WeakMap, zC = new WeakMap, hC = new WeakMap, pC = new WeakMap, xC = new WeakMap, DC = new WeakMap, qC = new WeakMap, fC = new WeakMap, HC = new WeakMap, TC = new WeakMap, MC = new WeakMap, wC = new WeakMap, XC = new WeakMap, AC = new WeakMap, SC = new WeakMap, (() => {
        const Cs = "function" === typeof Symbol && Symbol.metadata ? Object.create(rt[Symbol.metadata] ?? null) : void 0;
        uC = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], nC = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], VC = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], GC = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], aC = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], FC = [(0, Vs.t)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], BC = [(0, Vs.t)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], bC = [(0, Vs.t)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], cC = [(0, Vs.t)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], KC = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], RC = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], LC = [(0, Vs.t)(), (0, Vs.c)("_markAllSubMeshesAsTexturesAndMiscDirty")], gC = [(0, Vs.t)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], UC = [(0, Vs.t)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], yC = [(0, Vs.t)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], WC = [(0, Vs.t)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], iC = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], rC = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], ZC = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], QC = [(0, Vs.f)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], JC = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], IC = [(0, Vs.t)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], YC = [(0, Vs.t)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], dC = [(0, Vs.t)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], eC = [(0, Vs.t)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], NC = [(0, Vs.t)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty", null)], mC = [(0, Vs.f)("ambient"), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], jC = [(0, Vs.f)("albedo"), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], st = [(0, Vs.C)("baseWeight"), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Ct = [(0, Vs.C)("baseDiffuseRoughness"), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], tt = [(0, Vs.f)("reflectivity"), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], kt = [(0, Vs.f)("reflection"), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], ot = [(0, Vs.f)("emissive"), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Et = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Pt = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Ot = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesAndMiscDirty")], zt = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesAndMiscDirty")], ht = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesAndMiscDirty")], pt = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], xt = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Dt = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], qt = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], ft = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Ht = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Tt = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Mt = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], wt = [(0, Vs.C)()], Xt = [(0, Vs.C)()], At = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], St = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], ut = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], nt = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], vt = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], lt = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsLightsDirty")], Vt = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Gt = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsLightsDirty")], Ft = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Bt = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], bt = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], ct = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Kt = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Rt = [(0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Lt = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], gt = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Ut = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], yt = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsTexturesDirty")], Wt = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsMiscDirty")], it = [(0, Vs.C)(), (0, Vs.c)("_markAllSubMeshesAsMiscDirty")], (0, ls.h)(ss, null, uC, {
          kind: "accessor",
          name: "directIntensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "directIntensity" in ss,
            get: ss => ss.directIntensity,
            set: (ss, Cs) => {
              ss.directIntensity = Cs
            }
          },
          metadata: Cs
        }, Qt, Jt), (0, ls.h)(ss, null, nC, {
          kind: "accessor",
          name: "emissiveIntensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "emissiveIntensity" in ss,
            get: ss => ss.emissiveIntensity,
            set: (ss, Cs) => {
              ss.emissiveIntensity = Cs
            }
          },
          metadata: Cs
        }, It, Yt), (0, ls.h)(ss, null, VC, {
          kind: "accessor",
          name: "environmentIntensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "environmentIntensity" in ss,
            get: ss => ss.environmentIntensity,
            set: (ss, Cs) => {
              ss.environmentIntensity = Cs
            }
          },
          metadata: Cs
        }, dt, et), (0, ls.h)(ss, null, GC, {
          kind: "accessor",
          name: "specularIntensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "specularIntensity" in ss,
            get: ss => ss.specularIntensity,
            set: (ss, Cs) => {
              ss.specularIntensity = Cs
            }
          },
          metadata: Cs
        }, Nt, mt), (0, ls.h)(ss, null, aC, {
          kind: "accessor",
          name: "disableBumpMap",
          static: !1,
          private: !1,
          access: {
            has: ss => "disableBumpMap" in ss,
            get: ss => ss.disableBumpMap,
            set: (ss, Cs) => {
              ss.disableBumpMap = Cs
            }
          },
          metadata: Cs
        }, jt, sk), (0, ls.h)(ss, null, FC, {
          kind: "accessor",
          name: "albedoTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "albedoTexture" in ss,
            get: ss => ss.albedoTexture,
            set: (ss, Cs) => {
              ss.albedoTexture = Cs
            }
          },
          metadata: Cs
        }, Ck, tk), (0, ls.h)(ss, null, BC, {
          kind: "accessor",
          name: "baseWeightTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "baseWeightTexture" in ss,
            get: ss => ss.baseWeightTexture,
            set: (ss, Cs) => {
              ss.baseWeightTexture = Cs
            }
          },
          metadata: Cs
        }, kk, Ek), (0, ls.h)(ss, null, bC, {
          kind: "accessor",
          name: "baseDiffuseRoughnessTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "baseDiffuseRoughnessTexture" in ss,
            get: ss => ss.baseDiffuseRoughnessTexture,
            set: (ss, Cs) => {
              ss.baseDiffuseRoughnessTexture = Cs
            }
          },
          metadata: Cs
        }, Pk, Ok), (0, ls.h)(ss, null, cC, {
          kind: "accessor",
          name: "ambientTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "ambientTexture" in ss,
            get: ss => ss.ambientTexture,
            set: (ss, Cs) => {
              ss.ambientTexture = Cs
            }
          },
          metadata: Cs
        }, zk, hk), (0, ls.h)(ss, null, KC, {
          kind: "accessor",
          name: "ambientTextureStrength",
          static: !1,
          private: !1,
          access: {
            has: ss => "ambientTextureStrength" in ss,
            get: ss => ss.ambientTextureStrength,
            set: (ss, Cs) => {
              ss.ambientTextureStrength = Cs
            }
          },
          metadata: Cs
        }, pk, xk), (0, ls.h)(ss, null, RC, {
          kind: "accessor",
          name: "ambientTextureImpactOnAnalyticalLights",
          static: !1,
          private: !1,
          access: {
            has: ss => "ambientTextureImpactOnAnalyticalLights" in ss,
            get: ss => ss.ambientTextureImpactOnAnalyticalLights,
            set: (ss, Cs) => {
              ss.ambientTextureImpactOnAnalyticalLights = Cs
            }
          },
          metadata: Cs
        }, Dk, qk), (0, ls.h)(ss, null, LC, {
          kind: "accessor",
          name: "opacityTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "opacityTexture" in ss,
            get: ss => ss.opacityTexture,
            set: (ss, Cs) => {
              ss.opacityTexture = Cs
            }
          },
          metadata: Cs
        }, fk, Hk), (0, ls.h)(ss, null, gC, {
          kind: "accessor",
          name: "reflectionTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "reflectionTexture" in ss,
            get: ss => ss.reflectionTexture,
            set: (ss, Cs) => {
              ss.reflectionTexture = Cs
            }
          },
          metadata: Cs
        }, Tk, Mk), (0, ls.h)(ss, null, UC, {
          kind: "accessor",
          name: "emissiveTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "emissiveTexture" in ss,
            get: ss => ss.emissiveTexture,
            set: (ss, Cs) => {
              ss.emissiveTexture = Cs
            }
          },
          metadata: Cs
        }, wk, Xk), (0, ls.h)(ss, null, yC, {
          kind: "accessor",
          name: "reflectivityTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "reflectivityTexture" in ss,
            get: ss => ss.reflectivityTexture,
            set: (ss, Cs) => {
              ss.reflectivityTexture = Cs
            }
          },
          metadata: Cs
        }, Ak, Sk), (0, ls.h)(ss, null, WC, {
          kind: "accessor",
          name: "metallicTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "metallicTexture" in ss,
            get: ss => ss.metallicTexture,
            set: (ss, Cs) => {
              ss.metallicTexture = Cs
            }
          },
          metadata: Cs
        }, uk, nk), (0, ls.h)(ss, null, iC, {
          kind: "accessor",
          name: "metallic",
          static: !1,
          private: !1,
          access: {
            has: ss => "metallic" in ss,
            get: ss => ss.metallic,
            set: (ss, Cs) => {
              ss.metallic = Cs
            }
          },
          metadata: Cs
        }, vk, lk), (0, ls.h)(ss, null, rC, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: ss => "roughness" in ss,
            get: ss => ss.roughness,
            set: (ss, Cs) => {
              ss.roughness = Cs
            }
          },
          metadata: Cs
        }, Vk, Gk), (0, ls.h)(ss, null, ZC, {
          kind: "accessor",
          name: "metallicF0Factor",
          static: !1,
          private: !1,
          access: {
            has: ss => "metallicF0Factor" in ss,
            get: ss => ss.metallicF0Factor,
            set: (ss, Cs) => {
              ss.metallicF0Factor = Cs
            }
          },
          metadata: Cs
        }, ak, Fk), (0, ls.h)(ss, null, QC, {
          kind: "accessor",
          name: "metallicReflectanceColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "metallicReflectanceColor" in ss,
            get: ss => ss.metallicReflectanceColor,
            set: (ss, Cs) => {
              ss.metallicReflectanceColor = Cs
            }
          },
          metadata: Cs
        }, Bk, bk), (0, ls.h)(ss, null, JC, {
          kind: "accessor",
          name: "useOnlyMetallicFromMetallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "useOnlyMetallicFromMetallicReflectanceTexture" in ss,
            get: ss => ss.useOnlyMetallicFromMetallicReflectanceTexture,
            set: (ss, Cs) => {
              ss.useOnlyMetallicFromMetallicReflectanceTexture = Cs
            }
          },
          metadata: Cs
        }, ck, Kk), (0, ls.h)(ss, null, IC, {
          kind: "accessor",
          name: "metallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "metallicReflectanceTexture" in ss,
            get: ss => ss.metallicReflectanceTexture,
            set: (ss, Cs) => {
              ss.metallicReflectanceTexture = Cs
            }
          },
          metadata: Cs
        }, Rk, Lk), (0, ls.h)(ss, null, YC, {
          kind: "accessor",
          name: "reflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "reflectanceTexture" in ss,
            get: ss => ss.reflectanceTexture,
            set: (ss, Cs) => {
              ss.reflectanceTexture = Cs
            }
          },
          metadata: Cs
        }, gk, Uk), (0, ls.h)(ss, null, dC, {
          kind: "accessor",
          name: "microSurfaceTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "microSurfaceTexture" in ss,
            get: ss => ss.microSurfaceTexture,
            set: (ss, Cs) => {
              ss.microSurfaceTexture = Cs
            }
          },
          metadata: Cs
        }, yk, Wk), (0, ls.h)(ss, null, eC, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "bumpTexture" in ss,
            get: ss => ss.bumpTexture,
            set: (ss, Cs) => {
              ss.bumpTexture = Cs
            }
          },
          metadata: Cs
        }, ik, rk), (0, ls.h)(ss, null, NC, {
          kind: "accessor",
          name: "lightmapTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "lightmapTexture" in ss,
            get: ss => ss.lightmapTexture,
            set: (ss, Cs) => {
              ss.lightmapTexture = Cs
            }
          },
          metadata: Cs
        }, Zk, Qk), (0, ls.h)(ss, null, mC, {
          kind: "accessor",
          name: "ambientColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "ambientColor" in ss,
            get: ss => ss.ambientColor,
            set: (ss, Cs) => {
              ss.ambientColor = Cs
            }
          },
          metadata: Cs
        }, Jk, Ik), (0, ls.h)(ss, null, jC, {
          kind: "accessor",
          name: "albedoColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "albedoColor" in ss,
            get: ss => ss.albedoColor,
            set: (ss, Cs) => {
              ss.albedoColor = Cs
            }
          },
          metadata: Cs
        }, Yk, dk), (0, ls.h)(ss, null, st, {
          kind: "accessor",
          name: "baseWeight",
          static: !1,
          private: !1,
          access: {
            has: ss => "baseWeight" in ss,
            get: ss => ss.baseWeight,
            set: (ss, Cs) => {
              ss.baseWeight = Cs
            }
          },
          metadata: Cs
        }, ek, Nk), (0, ls.h)(ss, null, Ct, {
          kind: "accessor",
          name: "baseDiffuseRoughness",
          static: !1,
          private: !1,
          access: {
            has: ss => "baseDiffuseRoughness" in ss,
            get: ss => ss.baseDiffuseRoughness,
            set: (ss, Cs) => {
              ss.baseDiffuseRoughness = Cs
            }
          },
          metadata: Cs
        }, mk, jk), (0, ls.h)(ss, null, tt, {
          kind: "accessor",
          name: "reflectivityColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "reflectivityColor" in ss,
            get: ss => ss.reflectivityColor,
            set: (ss, Cs) => {
              ss.reflectivityColor = Cs
            }
          },
          metadata: Cs
        }, so, Co), (0, ls.h)(ss, null, kt, {
          kind: "accessor",
          name: "reflectionColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "reflectionColor" in ss,
            get: ss => ss.reflectionColor,
            set: (ss, Cs) => {
              ss.reflectionColor = Cs
            }
          },
          metadata: Cs
        }, to, ko), (0, ls.h)(ss, null, ot, {
          kind: "accessor",
          name: "emissiveColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "emissiveColor" in ss,
            get: ss => ss.emissiveColor,
            set: (ss, Cs) => {
              ss.emissiveColor = Cs
            }
          },
          metadata: Cs
        }, oo, Eo), (0, ls.h)(ss, null, Et, {
          kind: "accessor",
          name: "microSurface",
          static: !1,
          private: !1,
          access: {
            has: ss => "microSurface" in ss,
            get: ss => ss.microSurface,
            set: (ss, Cs) => {
              ss.microSurface = Cs
            }
          },
          metadata: Cs
        }, Po, Oo), (0, ls.h)(ss, null, Pt, {
          kind: "accessor",
          name: "useLightmapAsShadowmap",
          static: !1,
          private: !1,
          access: {
            has: ss => "useLightmapAsShadowmap" in ss,
            get: ss => ss.useLightmapAsShadowmap,
            set: (ss, Cs) => {
              ss.useLightmapAsShadowmap = Cs
            }
          },
          metadata: Cs
        }, zo, ho), (0, ls.h)(ss, null, Ot, {
          kind: "accessor",
          name: "useAlphaFromAlbedoTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAlphaFromAlbedoTexture" in ss,
            get: ss => ss.useAlphaFromAlbedoTexture,
            set: (ss, Cs) => {
              ss.useAlphaFromAlbedoTexture = Cs
            }
          },
          metadata: Cs
        }, po, xo), (0, ls.h)(ss, null, zt, {
          kind: "accessor",
          name: "forceAlphaTest",
          static: !1,
          private: !1,
          access: {
            has: ss => "forceAlphaTest" in ss,
            get: ss => ss.forceAlphaTest,
            set: (ss, Cs) => {
              ss.forceAlphaTest = Cs
            }
          },
          metadata: Cs
        }, Do, qo), (0, ls.h)(ss, null, ht, {
          kind: "accessor",
          name: "alphaCutOff",
          static: !1,
          private: !1,
          access: {
            has: ss => "alphaCutOff" in ss,
            get: ss => ss.alphaCutOff,
            set: (ss, Cs) => {
              ss.alphaCutOff = Cs
            }
          },
          metadata: Cs
        }, fo, Ho), (0, ls.h)(ss, null, pt, {
          kind: "accessor",
          name: "useSpecularOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "useSpecularOverAlpha" in ss,
            get: ss => ss.useSpecularOverAlpha,
            set: (ss, Cs) => {
              ss.useSpecularOverAlpha = Cs
            }
          },
          metadata: Cs
        }, To, Mo), (0, ls.h)(ss, null, xt, {
          kind: "accessor",
          name: "useMicroSurfaceFromReflectivityMapAlpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "useMicroSurfaceFromReflectivityMapAlpha" in ss,
            get: ss => ss.useMicroSurfaceFromReflectivityMapAlpha,
            set: (ss, Cs) => {
              ss.useMicroSurfaceFromReflectivityMapAlpha = Cs
            }
          },
          metadata: Cs
        }, wo, Xo), (0, ls.h)(ss, null, Dt, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureAlpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "useRoughnessFromMetallicTextureAlpha" in ss,
            get: ss => ss.useRoughnessFromMetallicTextureAlpha,
            set: (ss, Cs) => {
              ss.useRoughnessFromMetallicTextureAlpha = Cs
            }
          },
          metadata: Cs
        }, Ao, So), (0, ls.h)(ss, null, qt, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureGreen",
          static: !1,
          private: !1,
          access: {
            has: ss => "useRoughnessFromMetallicTextureGreen" in ss,
            get: ss => ss.useRoughnessFromMetallicTextureGreen,
            set: (ss, Cs) => {
              ss.useRoughnessFromMetallicTextureGreen = Cs
            }
          },
          metadata: Cs
        }, uo, no), (0, ls.h)(ss, null, ft, {
          kind: "accessor",
          name: "useMetallnessFromMetallicTextureBlue",
          static: !1,
          private: !1,
          access: {
            has: ss => "useMetallnessFromMetallicTextureBlue" in ss,
            get: ss => ss.useMetallnessFromMetallicTextureBlue,
            set: (ss, Cs) => {
              ss.useMetallnessFromMetallicTextureBlue = Cs
            }
          },
          metadata: Cs
        }, vo, Vo), (0, ls.h)(ss, null, Ht, {
          kind: "accessor",
          name: "useAmbientOcclusionFromMetallicTextureRed",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAmbientOcclusionFromMetallicTextureRed" in ss,
            get: ss => ss.useAmbientOcclusionFromMetallicTextureRed,
            set: (ss, Cs) => {
              ss.useAmbientOcclusionFromMetallicTextureRed = Cs
            }
          },
          metadata: Cs
        }, Go, ao), (0, ls.h)(ss, null, Tt, {
          kind: "accessor",
          name: "useAmbientInGrayScale",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAmbientInGrayScale" in ss,
            get: ss => ss.useAmbientInGrayScale,
            set: (ss, Cs) => {
              ss.useAmbientInGrayScale = Cs
            }
          },
          metadata: Cs
        }, Fo, Bo), (0, ls.h)(ss, null, Mt, {
          kind: "accessor",
          name: "useAutoMicroSurfaceFromReflectivityMap",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAutoMicroSurfaceFromReflectivityMap" in ss,
            get: ss => ss.useAutoMicroSurfaceFromReflectivityMap,
            set: (ss, Cs) => {
              ss.useAutoMicroSurfaceFromReflectivityMap = Cs
            }
          },
          metadata: Cs
        }, bo, co), (0, ls.h)(ss, null, wt, {
          kind: "getter",
          name: "usePhysicalLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: ss => "usePhysicalLightFalloff" in ss,
            get: ss => ss.usePhysicalLightFalloff
          },
          metadata: Cs
        }, null, Zt), (0, ls.h)(ss, null, Xt, {
          kind: "getter",
          name: "useGLTFLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: ss => "useGLTFLightFalloff" in ss,
            get: ss => ss.useGLTFLightFalloff
          },
          metadata: Cs
        }, null, Zt), (0, ls.h)(ss, null, At, {
          kind: "accessor",
          name: "useRadianceOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "useRadianceOverAlpha" in ss,
            get: ss => ss.useRadianceOverAlpha,
            set: (ss, Cs) => {
              ss.useRadianceOverAlpha = Cs
            }
          },
          metadata: Cs
        }, Ko, Ro), (0, ls.h)(ss, null, St, {
          kind: "accessor",
          name: "useObjectSpaceNormalMap",
          static: !1,
          private: !1,
          access: {
            has: ss => "useObjectSpaceNormalMap" in ss,
            get: ss => ss.useObjectSpaceNormalMap,
            set: (ss, Cs) => {
              ss.useObjectSpaceNormalMap = Cs
            }
          },
          metadata: Cs
        }, Lo, go), (0, ls.h)(ss, null, ut, {
          kind: "accessor",
          name: "useParallax",
          static: !1,
          private: !1,
          access: {
            has: ss => "useParallax" in ss,
            get: ss => ss.useParallax,
            set: (ss, Cs) => {
              ss.useParallax = Cs
            }
          },
          metadata: Cs
        }, Uo, yo), (0, ls.h)(ss, null, nt, {
          kind: "accessor",
          name: "useParallaxOcclusion",
          static: !1,
          private: !1,
          access: {
            has: ss => "useParallaxOcclusion" in ss,
            get: ss => ss.useParallaxOcclusion,
            set: (ss, Cs) => {
              ss.useParallaxOcclusion = Cs
            }
          },
          metadata: Cs
        }, Wo, io), (0, ls.h)(ss, null, vt, {
          kind: "accessor",
          name: "parallaxScaleBias",
          static: !1,
          private: !1,
          access: {
            has: ss => "parallaxScaleBias" in ss,
            get: ss => ss.parallaxScaleBias,
            set: (ss, Cs) => {
              ss.parallaxScaleBias = Cs
            }
          },
          metadata: Cs
        }, ro, Zo), (0, ls.h)(ss, null, lt, {
          kind: "accessor",
          name: "disableLighting",
          static: !1,
          private: !1,
          access: {
            has: ss => "disableLighting" in ss,
            get: ss => ss.disableLighting,
            set: (ss, Cs) => {
              ss.disableLighting = Cs
            }
          },
          metadata: Cs
        }, Qo, Jo), (0, ls.h)(ss, null, Vt, {
          kind: "accessor",
          name: "forceIrradianceInFragment",
          static: !1,
          private: !1,
          access: {
            has: ss => "forceIrradianceInFragment" in ss,
            get: ss => ss.forceIrradianceInFragment,
            set: (ss, Cs) => {
              ss.forceIrradianceInFragment = Cs
            }
          },
          metadata: Cs
        }, Io, Yo), (0, ls.h)(ss, null, Gt, {
          kind: "accessor",
          name: "maxSimultaneousLights",
          static: !1,
          private: !1,
          access: {
            has: ss => "maxSimultaneousLights" in ss,
            get: ss => ss.maxSimultaneousLights,
            set: (ss, Cs) => {
              ss.maxSimultaneousLights = Cs
            }
          },
          metadata: Cs
        }, eo, No), (0, ls.h)(ss, null, Ft, {
          kind: "accessor",
          name: "invertNormalMapX",
          static: !1,
          private: !1,
          access: {
            has: ss => "invertNormalMapX" in ss,
            get: ss => ss.invertNormalMapX,
            set: (ss, Cs) => {
              ss.invertNormalMapX = Cs
            }
          },
          metadata: Cs
        }, mo, jo), (0, ls.h)(ss, null, Bt, {
          kind: "accessor",
          name: "invertNormalMapY",
          static: !1,
          private: !1,
          access: {
            has: ss => "invertNormalMapY" in ss,
            get: ss => ss.invertNormalMapY,
            set: (ss, Cs) => {
              ss.invertNormalMapY = Cs
            }
          },
          metadata: Cs
        }, sE, CE), (0, ls.h)(ss, null, bt, {
          kind: "accessor",
          name: "twoSidedLighting",
          static: !1,
          private: !1,
          access: {
            has: ss => "twoSidedLighting" in ss,
            get: ss => ss.twoSidedLighting,
            set: (ss, Cs) => {
              ss.twoSidedLighting = Cs
            }
          },
          metadata: Cs
        }, tE, kE), (0, ls.h)(ss, null, ct, {
          kind: "accessor",
          name: "useAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAlphaFresnel" in ss,
            get: ss => ss.useAlphaFresnel,
            set: (ss, Cs) => {
              ss.useAlphaFresnel = Cs
            }
          },
          metadata: Cs
        }, oE, EE), (0, ls.h)(ss, null, Kt, {
          kind: "accessor",
          name: "useLinearAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: ss => "useLinearAlphaFresnel" in ss,
            get: ss => ss.useLinearAlphaFresnel,
            set: (ss, Cs) => {
              ss.useLinearAlphaFresnel = Cs
            }
          },
          metadata: Cs
        }, PE, OE), (0, ls.h)(ss, null, Rt, {
          kind: "accessor",
          name: "environmentBRDFTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "environmentBRDFTexture" in ss,
            get: ss => ss.environmentBRDFTexture,
            set: (ss, Cs) => {
              ss.environmentBRDFTexture = Cs
            }
          },
          metadata: Cs
        }, zE, hE), (0, ls.h)(ss, null, Lt, {
          kind: "accessor",
          name: "forceNormalForward",
          static: !1,
          private: !1,
          access: {
            has: ss => "forceNormalForward" in ss,
            get: ss => ss.forceNormalForward,
            set: (ss, Cs) => {
              ss.forceNormalForward = Cs
            }
          },
          metadata: Cs
        }, pE, xE), (0, ls.h)(ss, null, gt, {
          kind: "accessor",
          name: "enableSpecularAntiAliasing",
          static: !1,
          private: !1,
          access: {
            has: ss => "enableSpecularAntiAliasing" in ss,
            get: ss => ss.enableSpecularAntiAliasing,
            set: (ss, Cs) => {
              ss.enableSpecularAntiAliasing = Cs
            }
          },
          metadata: Cs
        }, DE, qE), (0, ls.h)(ss, null, Ut, {
          kind: "accessor",
          name: "useHorizonOcclusion",
          static: !1,
          private: !1,
          access: {
            has: ss => "useHorizonOcclusion" in ss,
            get: ss => ss.useHorizonOcclusion,
            set: (ss, Cs) => {
              ss.useHorizonOcclusion = Cs
            }
          },
          metadata: Cs
        }, fE, HE), (0, ls.h)(ss, null, yt, {
          kind: "accessor",
          name: "useRadianceOcclusion",
          static: !1,
          private: !1,
          access: {
            has: ss => "useRadianceOcclusion" in ss,
            get: ss => ss.useRadianceOcclusion,
            set: (ss, Cs) => {
              ss.useRadianceOcclusion = Cs
            }
          },
          metadata: Cs
        }, TE, ME), (0, ls.h)(ss, null, Wt, {
          kind: "accessor",
          name: "unlit",
          static: !1,
          private: !1,
          access: {
            has: ss => "unlit" in ss,
            get: ss => ss.unlit,
            set: (ss, Cs) => {
              ss.unlit = Cs
            }
          },
          metadata: Cs
        }, wE, XE), (0, ls.h)(ss, null, it, {
          kind: "accessor",
          name: "applyDecalMapAfterDetailMap",
          static: !1,
          private: !1,
          access: {
            has: ss => "applyDecalMapAfterDetailMap" in ss,
            get: ss => ss.applyDecalMapAfterDetailMap,
            set: (ss, Cs) => {
              ss.applyDecalMapAfterDetailMap = Cs
            }
          },
          metadata: Cs
        }, AE, SE), Cs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Cs
        })
      })(), ss.PBRMATERIAL_OPAQUE = vC.PBRMATERIAL_OPAQUE, ss.PBRMATERIAL_ALPHATEST = vC.PBRMATERIAL_ALPHATEST, ss.PBRMATERIAL_ALPHABLEND = vC.PBRMATERIAL_ALPHABLEND, ss.PBRMATERIAL_ALPHATESTANDBLEND = vC.PBRMATERIAL_ALPHATESTANDBLEND, ss.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = vC.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, ss
    })();
    const io = "KHR_materials_diffuse_transmission";

    function ro(ss, Cs) {
      const ts = Cs.subSurface;
      let ks = null;
      return ts.translucencyIntensityTexture ? ks = ts.translucencyIntensityTexture : ts.thicknessTexture && ts.useMaskFromThicknessTexture && (ks = ts.thicknessTexture), ks && !ts.useGltfStyleTextures ? (Gs.e.Warn(`${ss}: Translucency intensity texture is not supported when useGltfStyleTextures = false. Ignoring for: ${Cs.name}`, 1), null) : ks
    }
    class Zo {
      constructor(ss) {
        this.name = io, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, Cs, ts) {
        const ks = [];
        if (ts instanceof Wo && this._isExtensionEnabled(ts)) {
          const Cs = ro(ss, ts);
          return Cs && ks.push(Cs), ts.subSurface.translucencyColorTexture && ks.push(ts.subSurface.translucencyColorTexture), ks
        }
        return ks
      }
      _isExtensionEnabled(ss) {
        if (ss.unlit) return !1;
        const Cs = ss.subSurface;
        return !!Cs.isTranslucencyEnabled && (!ss.unlit && !Cs.useAlbedoToTintTranslucency && Cs.useGltfStyleTextures && 1 === Cs.volumeIndexOfRefraction && 0 === Cs.minimumThickness && 0 === Cs.maximumThickness)
      }
      postExportMaterialAsync(ss, Cs, ts) {
        return new Promise((ks => {
          if (ts instanceof Wo && this._isExtensionEnabled(ts)) {
            this._wasUsed = !0;
            const ks = ts.subSurface,
              os = ro(ss, ts),
              Es = 0 == ks.translucencyIntensity ? void 0 : ks.translucencyIntensity,
              Ps = this._exporter._materialExporter.getTextureInfo(os) ?? void 0,
              Os = !ks.translucencyColor || ks.translucencyColor.equalsFloats(1, 1, 1) ? void 0 : ks.translucencyColor.xOs(),
              zs = this._exporter._materialExporter.getTextureInfo(ks.translucencyColorTexture) ?? void 0,
              hs = {
                diffuseTransmissionFactor: Es,
                diffuseTransmissionTexture: Ps,
                diffuseTransmissionColorFactor: Os,
                diffuseTransmissionColorTexture: zs
              };
            (Ps || zs) && this._exporter._materialNeedsUVsSet.add(ts), Cs.extensions = Cs.extensions || {}, Cs.extensions[io] = hs
          }
          ks(Cs)
        }))
      }
    }
    let Qo = !1;

    function Jo() {
      Qo || (Qo = !0, Uk.RegisterExtension(io, (ss => new Zo(ss))))
    }
    Jo();
    const Io = "KHR_materials_dispersion";
    class Yo {
      constructor() {
        this.name = Io, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(ss) {
        if (ss.unlit) return !1;
        const Cs = ss.subSurface;
        return !(!Cs.isRefractionEnabled && !Cs.isDispersionEnabled)
      }
      postExportMaterialAsync(ss, Cs, ts) {
        return new Promise((ss => {
          if (ts instanceof Wo && this._isExtensionEnabled(ts)) {
            this._wasUsed = !0;
            const ss = {
              dispersion: ts.subSurface.dispersion
            };
            Cs.extensions = Cs.extensions || {}, Cs.extensions[Io] = ss
          }
          ss(Cs)
        }))
      }
    }
    let eo = !1;

    function No() {
      eo || (eo = !0, Uk.RegisterExtension(Io, (() => new Yo)))
    }
    No();
    const mo = "KHR_materials_emissive_strength";
    class jo {
      constructor() {
        this.name = mo, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAsync(ss, Cs, ts) {
        return await new Promise((ss => {
          if (!(ts instanceof Wo)) return ss(Cs);
          const ks = ts.emissiveColor.scale(ts.emissiveIntensity),
            os = Math.max(...ks.xOs());
          if (os > 1) {
            Cs.emissiveFactor = ks.scale(1 / os).xOs(), this._wasUsed = !0;
            const ss = {
              emissiveStrength: os
            };
            Cs.extensions || (Cs.extensions = {}), Cs.extensions[mo] = ss
          } else Cs.emissiveFactor = ks.xOs();
          return ss(Cs)
        }))
      }
    }
    let sE = !1;

    function CE() {
      sE || (sE = !0, Uk.RegisterExtension(mo, (() => new jo)))
    }
    CE();
    const tE = "KHR_materials_ior";
    class kE {
      constructor() {
        this.name = tE, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(ss) {
        return !ss.unlit && (ss instanceof st ? 1.5 != ss.specularIor : ss instanceof Wo && (void 0 != ss.indexOfRefraction && 1.5 != ss.indexOfRefraction))
      }
      postExportMaterialAsync(ss, Cs, ts) {
        return new Promise((ss => {
          if (ts instanceof Wo && this._isExtensionEnabled(ts)) {
            this._wasUsed = !0;
            const ss = {
              ior: ts.indexOfRefraction
            };
            Cs.extensions = Cs.extensions || {}, Cs.extensions[tE] = ss
          } else if (ts instanceof st && this._isExtensionEnabled(ts)) {
            this._wasUsed = !0;
            const ss = {
              ior: ts.specularIor
            };
            Cs.extensions = Cs.extensions || {}, Cs.extensions[tE] = ss
          }
          ss(Cs)
        }))
      }
    }
    let oE = !1;

    function EE() {
      oE || (oE = !0, Uk.RegisterExtension(tE, (() => new kE)))
    }
    EE();
    const PE = "KHR_materials_iridescence";
    class OE {
      constructor(ss) {
        this.name = PE, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, Cs, ts) {
        const ks = [];
        if (ts instanceof vC) {
          if (ts.iridescence.isEnabled) return ts.iridescence.texture && ks.push(ts.iridescence.texture), ts.iridescence.thicknessTexture && ts.iridescence.thicknessTexture !== ts.iridescence.texture && ks.push(ts.iridescence.thicknessTexture), ks
        } else if (ts instanceof st && ts.thinFilmWeight > 0) return ts.thinFilmWeightTexture && ks.push(ts.thinFilmWeightTexture), ts.thinFilmThicknessTexture && ts.thinFilmThicknessTexture !== ts.thinFilmWeightTexture && ks.push(ts.thinFilmThicknessTexture), ks;
        return []
      }
      postExportMaterialAsync(ss, Cs, ts) {
        return new Promise((ss => {
          if (ts instanceof vC) {
            if (!ts.iridescence.isEnabled) return void ss(Cs);
            this._wasUsed = !0, Cs.extensions = Cs.extensions || {};
            const ks = this._exporter._materialExporter.getTextureInfo(ts.iridescence.texture),
              os = this._exporter._materialExporter.getTextureInfo(ts.iridescence.thicknessTexture),
              Es = {
                iridescenceFactor: ts.iridescence.intensity,
                iridescenceIor: ts.iridescence.indexOfRefraction,
                iridescenceThicknessMinimum: ts.iridescence.minimumThickness,
                iridescenceThicknessMaximum: ts.iridescence.maximumThickness,
                iridescenceTexture: ks ?? void 0,
                iridescenceThicknessTexture: os ?? void 0
              };
            null === Es.iridescenceTexture && null === Es.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(ts), Cs.extensions[PE] = Es
          } else if (ts instanceof st) {
            if (ts.thinFilmWeight <= 0) return void ss(Cs);
            this._wasUsed = !0, Cs.extensions = Cs.extensions || {};
            const ks = this._exporter._materialExporter.getTextureInfo(ts.thinFilmWeightTexture),
              os = this._exporter._materialExporter.getTextureInfo(ts.thinFilmThicknessTexture),
              Es = {
                iridescenceFactor: ts.thinFilmWeight,
                iridescenceIor: ts.thinFilmIor,
                iridescenceThicknessMinimum: 1e3 * ts.thinFilmThicknessMin,
                iridescenceThicknessMaximum: 1e3 * ts.thinFilmThickness,
                iridescenceTexture: ks ?? void 0,
                iridescenceThicknessTexture: os ?? void 0
              };
            null === Es.iridescenceTexture && null === Es.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(ts), Cs.extensions[PE] = Es
          }
          ss(Cs)
        }))
      }
    }
    let zE = !1;

    function hE() {
      zE || (zE = !0, Uk.RegisterExtension(PE, (ss => new OE(ss))))
    }
    hE();
    const pE = "KHR_materials_sheen";
    class xE {
      constructor(ss) {
        this.name = pE, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, Cs, ts) {
        return ts instanceof Wo && ts.sheen.isEnabled && ts.sheen.texture ? [ts.sheen.texture] : []
      }
      async postExportMaterialAsync(ss, Cs, ts) {
        return await new Promise((ss => {
          if (ts instanceof Wo) {
            if (!ts.sheen.isEnabled) return void ss(Cs);
            this._wasUsed = !0, null == Cs.extensions && (Cs.extensions = {});
            const ks = {
              sheenColorFactor: ts.sheen.color.xOs(),
              sheenRoughnessFactor: ts.sheen.roughness ?? 0
            };
            null === ks.sheenColorTexture && null === ks.sheenRoughnessTexture || this._exporter._materialNeedsUVsSet.add(ts), ts.sheen.texture && (ks.sheenColorTexture = this._exporter._materialExporter.getTextureInfo(ts.sheen.texture) ?? void 0), ts.sheen.textureRoughness && !ts.sheen.useRoughnessFromMainTexture ? ks.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(ts.sheen.textureRoughness) ?? void 0 : ts.sheen.texture && ts.sheen.useRoughnessFromMainTexture && (ks.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(ts.sheen.texture) ?? void 0), Cs.extensions[pE] = ks
          }
          ss(Cs)
        }))
      }
    }
    let DE = !1;

    function qE() {
      DE || (DE = !0, Uk.RegisterExtension(pE, (ss => new xE(ss))))
    }
    qE();
    const fE = "KHR_materials_fuzz";

    function HE(ss, Cs) {
      const ts = new Fs.f(Cs.name, Cs.JY());
      return ts._texture = ss, ts.coordinatesIndex = Cs.coordinatesIndex, Cs instanceof Fs.f && (ts.uOffset = Cs.uOffset, ts.vOffset = Cs.vOffset, ts.uScale = Cs.uScale, ts.vScale = Cs.vScale, ts.wAng = Cs.wAng), ts.wrapU = Cs.wrapU, ts.wrapV = Cs.wrapV, ts
    }
    class TE {
      constructor(ss) {
        this.name = fE, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = ss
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
      async postExportMaterialAdditionalTexturesAsync(ss, Cs, ts) {
        if (ts instanceof st) {
          const ss = [];
          if (ts.fuzzWeight > 0) {
            ts.fuzzWeightTexture && ss.push(ts.fuzzWeightTexture);
            let Cs = !1;
            if (ts.fuzzRoughnessTexture && (ts._useFuzzRoughnessFromTextureAlpha ? ss.push(ts.fuzzRoughnessTexture) : Cs = !0), ts.fuzzColorTexture && !Cs && ss.push(ts.fuzzColorTexture), Cs) {
              const Cs = function(ss) {
                const Cs = ss.fuzzColorTexture,
                  ts = Cs && Cs.getInternalTexture() ? Cs.getInternalTexture().uniqueId : "NoFuzzColor",
                  ks = ss.fuzzRoughnessTexture;
                return `FuzzColor_${ts}_FuzzRoughness_${ks&&ks.getInternalTexture()?ks.getInternalTexture().uniqueId:"NoFuzzRoughness"}`
              }(ts);
              if (!this._cachedInternalTexturesMap[Cs]) {
                const ss = await async function(ss) {
                  const Cs = ss.JY(),
                    ts = ss.fuzzColorTexture,
                    ks = ss.fuzzRoughnessTexture;
                  return ts || ks ? (await zt("FuzzTexture", xt(ts ? ht(ts, 0) : pt(1), ts ? ht(ts, 1) : pt(1), ts ? ht(ts, 2) : pt(1), ks ? ht(ks, ss._useFuzzRoughnessFromTextureAlpha ? 3 : 0) : pt(1)), Cs)).getInternalTexture() : null
                }(ts);
                ss && (this._cachedInternalTexturesMap[Cs] = ss)
              }
              this._cachedInternalTexturesMap[Cs] && (ts.fuzzColorTexture && (this._mergedTexturesMap[ts.fuzzColorTexture.uniqueId] = HE(this._cachedInternalTexturesMap[Cs], ts.fuzzColorTexture), ss.push(this._mergedTexturesMap[ts.fuzzColorTexture.uniqueId])), ts.fuzzRoughnessTexture && (this._mergedTexturesMap[ts.fuzzRoughnessTexture.uniqueId] = HE(this._cachedInternalTexturesMap[Cs], ts.fuzzRoughnessTexture), ss.push(this._mergedTexturesMap[ts.fuzzRoughnessTexture.uniqueId])))
            }
          }
          return ss
        }
        return []
      }
      async postExportMaterialAsync(ss, Cs, ts) {
        return await new Promise((ss => {
          if (ts instanceof st) {
            if (0 == ts.fuzzWeight) return void ss(Cs);
            this._wasUsed = !0, null == Cs.extensions && (Cs.extensions = {});
            const ks = {
              fuzzFactor: ts.fuzzWeight,
              fuzzColorFactor: ts.fuzzColor.xOs(),
              fuzzRoughnessFactor: ts.fuzzRoughness
            };
            let os, Es;
            ts.fuzzWeightTexture && (ks.fuzzTexture = this._exporter._materialExporter.getTextureInfo(ts.fuzzWeightTexture) ?? void 0), ts.fuzzColorTexture && (os = this._mergedTexturesMap[ts.fuzzColorTexture.uniqueId] ? this._mergedTexturesMap[ts.fuzzColorTexture.uniqueId] : ts.fuzzColorTexture, ks.fuzzColorTexture = this._exporter._materialExporter.getTextureInfo(os) ?? void 0), ts.fuzzRoughnessTexture && (Es = this._mergedTexturesMap[ts.fuzzRoughnessTexture.uniqueId] ? this._mergedTexturesMap[ts.fuzzRoughnessTexture.uniqueId] : ts.fuzzRoughnessTexture, ks.fuzzRoughnessTexture = this._exporter._materialExporter.getTextureInfo(Es) ?? void 0), null === ks.fuzzColorTexture && null === ks.fuzzRoughnessTexture || this._exporter._materialNeedsUVsSet.add(ts), Cs.extensions[fE] = ks
          }
          ss(Cs)
        }))
      }
    }
    let ME = !1;

    function wE() {
      ME || (ME = !0, Uk.RegisterExtension(fE, (ss => new TE(ss))))
    }
    wE();
    const XE = "KHR_materials_specular";
    class AE {
      constructor(ss) {
        this.name = XE, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, Cs, ts) {
        const ks = [];
        return ts instanceof Wo && this._isExtensionEnabled(ts) ? (ts.metallicReflectanceTexture && ks.push(ts.metallicReflectanceTexture), ts.reflectanceTexture && ks.push(ts.reflectanceTexture), ks) : ks
      }
      _isExtensionEnabled(ss) {
        return !ss.unlit && (void 0 != ss.metallicF0Factor && 1 != ss.metallicF0Factor || void 0 != ss.metallicReflectanceColor && !ss.metallicReflectanceColor.equalsFloats(1, 1, 1) || this._hasTexturesExtension(ss))
      }
      _hasTexturesExtension(ss) {
        return null != ss.metallicReflectanceTexture || null != ss.reflectanceTexture
      }
      postExportMaterialAsync(ss, Cs, ts) {
        return new Promise((ss => {
          var ks;
          if (ts instanceof Wo && this._isExtensionEnabled(ts)) {
            this._wasUsed = !0, Cs.extensions = Cs.extensions || {};
            const ss = this._exporter._materialExporter.getTextureInfo(ts.metallicReflectanceTexture) ?? void 0,
              ks = this._exporter._materialExporter.getTextureInfo(ts.reflectanceTexture) ?? void 0,
              os = {
                specularFactor: 1 == ts.metallicF0Factor ? void 0 : ts.metallicF0Factor,
                specularTexture: ss,
                specularColorFactor: ts.metallicReflectanceColor.equalsFloats(1, 1, 1) ? void 0 : ts.metallicReflectanceColor.xOs(),
                specularColorTexture: ks
              };
            this._hasTexturesExtension(ts) && this._exporter._materialNeedsUVsSet.add(ts), Cs.extensions[XE] = os
          } else if (ts instanceof st) {
            Cs.extensions = Cs.extensions || {};
            const os = this._exporter._materialExporter.getTextureInfo(ts.specularWeightTexture) ?? void 0,
              Es = this._exporter._materialExporter.getTextureInfo(ts.specularColorTexture) ?? void 0,
              Ps = 1 == ts.specularWeight ? void 0 : ts.specularWeight,
              Os = ts.specularColor.equalsFloats(1, 1, 1) ? void 0 : ts.specularColor.xOs();
            if (!Es && !os && void 0 === Ps && void 0 === Os) return ss(Cs);
            this._wasUsed = !0;
            const zs = {
                specularEdgeColorEnabled: !0
              },
              hs = {
                specularFactor: Ps,
                specularTexture: os,
                specularColorFactor: Os,
                specularColorTexture: Es,
                extensions: {}
              };
            hs.extensions.EXT_materials_specular_edge_color = zs, (ks = this._exporter._glTF).extensionsUsed || (ks.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("EXT_materials_specular_edge_color") && this._exporter._glTF.extensionsUsed.push("EXT_materials_specular_edge_color"), (os || Es) && this._exporter._materialNeedsUVsSet.add(ts), Cs.extensions[XE] = hs
          }
          ss(Cs)
        }))
      }
    }
    let SE = !1;

    function uE() {
      SE || (SE = !0, Uk.RegisterExtension(XE, (ss => new AE(ss))))
    }
    uE();
    const nE = "KHR_materials_transmission";
    class vE {
      constructor(ss) {
        this.name = nE, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, Cs, ts) {
        const ks = [];
        if (ts instanceof Wo) {
          if (this._isExtensionEnabled(ts)) return ts.subSurface.refractionIntensityTexture && ts.subSurface.useGltfStyleTextures && ks.push(ts.subSurface.refractionIntensityTexture), ks
        } else ts instanceof st && (ts.transmissionWeight > 0 && ts.transmissionWeightTexture && (ks.push(ts.transmissionWeightTexture), ts.transmissionColorTexture && ks.push(ts.transmissionColorTexture)), ts.subsurfaceWeight > 0 && ts.subsurfaceWeightTexture && ks.push(ts.subsurfaceWeightTexture));
        return ks
      }
      _isExtensionEnabled(ss) {
        if (ss instanceof st && !ss.unlit) return ss.transmissionWeight > 0 || ss.subsurfaceWeight > 0;
        if (ss instanceof Wo && !ss.unlit) {
          const Cs = ss.subSurface;
          return Cs.isRefractionEnabled && void 0 != Cs.refractionIntensity && 0 != Cs.refractionIntensity || null != Cs.refractionIntensityTexture && Cs.useGltfStyleTextures
        }
        return !1
      }
      async postExportMaterialAsync(ss, Cs, ts) {
        if (!this._isExtensionEnabled(ts)) return Cs;
        if (ts instanceof Wo) {
          this._wasUsed = !0;
          const ks = ts.subSurface,
            os = {
              transmissionFactor: 0 === ks.refractionIntensity ? void 0 : ks.refractionIntensity
            };
          if (ks.refractionIntensityTexture)
            if (ks.useGltfStyleTextures) {
              this._exporter._materialNeedsUVsSet.add(ts);
              const ss = this._exporter._materialExporter.getTextureInfo(ks.refractionIntensityTexture);
              ss && (os.transmissionTexture = ss)
            } else Gs.e.Warn(`${ss}: Exporting a subsurface refraction intensity texture without \`useGltfStyleTextures\` is not supported`);
          Cs.extensions || (Cs.extensions = {}), Cs.extensions[nE] = os
        } else if (ts instanceof st) {
          this._wasUsed = !0;
          const ss = {
            transmissionFactor: (1 - ts.transmissionWeight) * ts.subsurfaceWeight + ts.transmissionWeight
          };
          if (ts.transmissionWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(ts);
            const Cs = this._exporter._materialExporter.getTextureInfo(ts.transmissionWeightTexture);
            Cs && (ss.transmissionTexture = Cs)
          } else if (ts.subsurfaceWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(ts);
            const Cs = this._exporter._materialExporter.getTextureInfo(ts.subsurfaceWeightTexture);
            Cs && (ss.transmissionTexture = Cs)
          }
          if (0 == ts.transmissionDepth && (!ts.transmissionColor.equals(Is.c.White()) || ts.transmissionColorTexture) && Cs.pbrMetallicRoughness && (Cs.pbrMetallicRoughness.baseColorFactor || (Cs.pbrMetallicRoughness.baseColorFactor = [1, 1, 1, 1]), Cs.pbrMetallicRoughness.baseColorFactor[0] *= ts.transmissionColor.r, Cs.pbrMetallicRoughness.baseColorFactor[1] *= ts.transmissionColor.g, Cs.pbrMetallicRoughness.baseColorFactor[2] *= ts.transmissionColor.b, ts.transmissionColorTexture && !Cs.pbrMetallicRoughness.baseColorTexture)) {
            const ss = this._exporter._materialExporter.getTextureInfo(ts.transmissionColorTexture);
            ss && (Cs.pbrMetallicRoughness.baseColorTexture = ss, this._exporter._materialNeedsUVsSet.add(ts))
          }
          Cs.extensions || (Cs.extensions = {}), Cs.extensions[nE] = ss
        }
        return Cs
      }
    }
    let lE = !1;

    function VE() {
      lE || (lE = !0, Uk.RegisterExtension(nE, (ss => new vE(ss))))
    }
    VE();
    var GE = ts(43826);
    const aE = "KHR_materials_unlit";
    class FE {
      constructor() {
        this.name = aE, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      get wasUsed() {
        return this._wasUsed
      }
      dispose() {}
      postExportMaterialAsync(ss, Cs, ts) {
        return new Promise((ss => {
          let ks = !1;
          ts instanceof Wo ? ks = ts.unlit : ts instanceof GE.g && (ks = ts.disableLighting), ks && (this._wasUsed = !0, null == Cs.extensions && (Cs.extensions = {}), Cs.extensions[aE] = {}), ss(Cs)
        }))
      }
    }
    let BE = !1;

    function bE() {
      BE || (BE = !0, Uk.RegisterExtension(aE, (() => new FE)))
    }
    bE();
    const cE = "KHR_materials_volume";
    class KE {
      constructor(ss) {
        this.name = cE, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, Cs, ts) {
        const ks = [];
        if (ts instanceof Wo) {
          if (this._isExtensionEnabled(ts)) return ts.subSurface.thicknessTexture && ks.push(ts.subSurface.thicknessTexture), ks
        } else ts instanceof st && (ts.transmissionWeight > 0 || ts.subsurfaceWeight > 0) && ts.geometryThicknessTexture && ks.push(ts.geometryThicknessTexture);
        return ks
      }
      _isExtensionEnabled(ss) {
        if (ss.unlit) return !1;
        const Cs = ss.subSurface;
        return !(!Cs.isRefractionEnabled && !Cs.isTranslucencyEnabled) && (void 0 != Cs.maximumThickness && 0 != Cs.maximumThickness || void 0 != Cs.tintColorAtDistance && Cs.tintColorAtDistance != Number.POSITIVE_INFINITY || void 0 != Cs.tintColor && Cs.tintColor != Is.c.White() || this._hasTexturesExtension(ss))
      }
      _hasTexturesExtension(ss) {
        return null != ss.subSurface.thicknessTexture
      }
      postExportMaterialAsync(ss, Cs, ts) {
        return new Promise((ss => {
          if (ts instanceof Wo && this._isExtensionEnabled(ts)) {
            this._wasUsed = !0;
            const ss = ts.subSurface,
              ks = {
                thicknessFactor: 0 == ss.maximumThickness ? void 0 : ss.maximumThickness,
                thicknessTexture: this._exporter._materialExporter.getTextureInfo(ss.thicknessTexture) ?? void 0,
                attenuationDistance: ss.tintColorAtDistance == Number.POSITIVE_INFINITY ? void 0 : ss.tintColorAtDistance,
                attenuationColor: ss.tintColor.equalsFloats(1, 1, 1) ? void 0 : ss.tintColor.xOs()
              };
            this._hasTexturesExtension(ts) && this._exporter._materialNeedsUVsSet.add(ts), Cs.extensions = Cs.extensions || {}, Cs.extensions[cE] = ks
          } else if (ts instanceof st) {
            const ss = ts.transmissionWeight > 0 && !ts.geometryThinWalled,
              ks = ts.subsurfaceWeight > 0 && !ts.geometryThinWalled;
            if (ss || ks) {
              this._wasUsed = !0;
              const os = ts.geometryThickness,
                Es = this._exporter._materialExporter.getTextureInfo(ts.geometryThicknessTexture) ?? void 0;
              let Ps;
              Es && this._exporter._materialNeedsUVsSet.add(ts);
              const Os = Is.c.White().xOs();
              if (ss && ts.transmissionDepth > 0) {
                const ss = 1 / ts.transmissionDepth;
                let Cs = new Us.r(-Math.log(ts.transmissionColor.r) * ss, -Math.log(ts.transmissionColor.g) * ss, -Math.log(ts.transmissionColor.b) * ss);
                const ks = new Us.r(ts.transmissionScatter.r * ss, ts.transmissionScatter.g * ss, ts.transmissionScatter.b * ss),
                  os = Cs.subtract(ks),
                  Es = Math.min(os.x, os.y, os.z);
                Es < 0 && (os.x = os.x - Es, os.y = os.y - Es, os.z = os.z - Es), Cs = os.add(ks);
                Ps = 1 / Math.max(Cs.x, Cs.y, Cs.z), Os[0] = Math.exp(-Cs.x * Ps), Os[1] = Math.exp(-Cs.y * Ps), Os[2] = Math.exp(-Cs.z * Ps)
              } else Ps = Number.MAX_VALUE, Os[0] = 1, Os[1] = 1, Os[2] = 1;
              let zs = 1;
              const hs = Is.c.White().xOs();
              if (ks) {
                const ss = ts.subsurfaceRadius,
                  Cs = ts.subsurfaceRadiusScale,
                  ks = new Us.r(Cs.r, Cs.g, Cs.b).multiplyByFloats(ss, ss, ss),
                  os = new Us.r(1 / Math.max(ks.x, 1e-6), 1 / Math.max(ks.y, 1e-6), 1 / Math.max(ks.z, 1e-6));
                zs = 1 / Math.max(os.x, os.y, os.z), hs[0] = Math.exp(-os.x * zs), hs[1] = Math.exp(-os.y * zs), hs[2] = Math.exp(-os.z * zs)
              }
              const ps = (1 - ts.transmissionWeight) * ts.subsurfaceWeight,
                xs = ps + ts.transmissionWeight,
                Ds = 1 / Math.max(xs, 1e-6),
                qs = ts.transmissionWeight * Ds,
                fs = ps * Ds,
                Hs = Os.map(((ss, Cs) => ss * qs + hs[Cs] * fs)),
                Ts = {
                  thicknessFactor: os,
                  thicknessTexture: Es,
                  attenuationDistance: Ps * qs + zs * fs,
                  attenuationColor: Hs
                };
              Cs.extensions = Cs.extensions || {}, Cs.extensions[cE] = Ts
            }
          }
          ss(Cs)
        }))
      }
    }
    let RE = !1;

    function LE() {
      RE || (RE = !0, Uk.RegisterExtension(cE, (ss => new KE(ss))))
    }
    LE();
    const gE = "KHR_materials_volume_scatter";
    class UE {
      constructor(ss) {
        this.name = gE, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, Cs, ts) {
        const ks = [];
        return ts instanceof st && (ts.transmissionWeight > 0 && ts.transmissionScatterTexture && ks.push(ts.transmissionScatterTexture), ts.subsurfaceWeight > 0 && ts.subsurfaceColorTexture && ks.push(ts.subsurfaceColorTexture)), ks
      }
      _isExtensionEnabled(ss) {
        if (ss.unlit) return !1;
        const Cs = ss.transmissionWeight > 0 && !ss.geometryThinWalled && ss.transmissionDepth > 0 && !ss.transmissionScatter.equals(Is.c.Black()),
          ts = ss.subsurfaceWeight > 0 && !ss.geometryThinWalled;
        return !(!Cs && !ts)
      }
      postExportMaterialAsync(ss, Cs, ts) {
        return new Promise((ss => {
          if (ts instanceof st && this._isExtensionEnabled(ts)) {
            this._wasUsed = !0;
            let ss = Us.r.Zero(),
              ks = 0;
            if (ts.transmissionWeight > 0) {
              ss = function(ss) {
                const Cs = new Us.r(Math.sqrt(1 - ss.x), Math.sqrt(1 - ss.y), Math.sqrt(1 - ss.z)),
                  ts = new Us.r(1, 1, 1),
                  ks = ts.subtract(Cs),
                  os = ts.subtract(new Us.r(.139, .139, .139).multiplyInPlace(Cs)),
                  Es = ts.add(new Us.r(1.17, 1.17, 1.17).multiplyInPlace(Cs));
                return ks.multiplyInPlace(os).divideInPlace(Es)
              }(new Us.r(ts.transmissionScatter.r, ts.transmissionScatter.g, ts.transmissionScatter.b)), ks = ts.transmissionScatterAnisotropy
            }
            const os = Us.r.Zero();
            let Es = 0;
            ts.subsurfaceWeight > 0 && (os.set(ts.subsurfaceColor.r, ts.subsurfaceColor.g, ts.subsurfaceColor.b), Es = ts.subsurfaceScatterAnisotropy);
            const Ps = (1 - ts.transmissionWeight) * ts.subsurfaceWeight,
              Os = Ps + ts.transmissionWeight,
              zs = 1 / Math.max(Os, 1e-6),
              hs = ts.transmissionWeight * zs,
              ps = Ps * zs,
              xs = {
                multiscatterColorFactor: ss.multiplyByFloats(hs, hs, hs).addInPlace(os.multiplyByFloats(ps, ps, ps)).xOs(),
                scatterAnisotropy: ks * hs + Es * ps
              };
            if (ts.subsurfaceWeight > 0 && ts.subsurfaceColorTexture) {
              this._exporter._materialNeedsUVsSet.add(ts);
              const ss = this._exporter._materialExporter.getTextureInfo(ts.subsurfaceColorTexture);
              ss && (xs.multiscatterColorTexture = ss)
            } else if (ts.transmissionWeight > 0 && ts.transmissionScatterTexture) {
              this._exporter._materialNeedsUVsSet.add(ts);
              const ss = this._exporter._materialExporter.getTextureInfo(ts.transmissionScatterTexture);
              ss && (xs.multiscatterColorTexture = ss)
            }
            Cs.extensions = Cs.extensions || {}, Cs.extensions[gE] = xs
          }
          ss(Cs)
        }))
      }
    }
    let yE = !1;

    function WE() {
      yE || (yE = !0, Uk.RegisterExtension(gE, (ss => new UE(ss)), 101))
    }
    WE();
    const iE = "KHR_materials_diffuse_roughness";
    class rE {
      constructor(ss) {
        this.name = iE, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, Cs, ts) {
        const ks = [];
        if (ts instanceof vC) {
          if (ts._baseDiffuseRoughness) return ts._baseDiffuseRoughnessTexture && ks.push(ts._baseDiffuseRoughnessTexture), ks
        } else if (ts instanceof st && ts.baseDiffuseRoughness) return ts.baseDiffuseRoughnessTexture && ks.push(ts.baseDiffuseRoughnessTexture), ks;
        return []
      }
      postExportMaterialAsync(ss, Cs, ts) {
        return new Promise((ss => {
          let ks = null,
            os = null;
          if (ts instanceof vC ? (ks = ts._baseDiffuseRoughness, os = ts._baseDiffuseRoughnessTexture) : ts instanceof st && (ks = ts.baseDiffuseRoughness, os = ts.baseDiffuseRoughnessTexture), !ks) return void ss(Cs);
          this._wasUsed = !0, Cs.extensions = Cs.extensions || {};
          const Es = {
            diffuseRoughnessFactor: ks,
            diffuseRoughnessTexture: this._exporter._materialExporter.getTextureInfo(os) ?? void 0
          };
          null !== Es.diffuseRoughnessTexture && this._exporter._materialNeedsUVsSet.add(ts), Cs.extensions[iE] = Es, ss(Cs)
        }))
      }
    }
    let ZE = !1;

    function QE() {
      ZE || (ZE = !0, Uk.RegisterExtension(iE, (ss => new rE(ss))))
    }
    QE();
    const JE = "KHR_materials_openpbr";
    class IE {
      constructor() {
        this.name = JE, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportMaterialAsync(ss, Cs, ts) {
        return new Promise((ss => {
          ts instanceof st && (this._wasUsed = !0, Cs.extensions = Cs.extensions || {}, Cs.extensions[JE] = {}), ss(Cs)
        }))
      }
    }
    let YE = !1;

    function dE() {
      YE || (YE = !0, Uk.RegisterExtension(JE, (() => new IE)))
    }
    dE();
    const eE = "KHR_texture_transform";
    class NE {
      constructor() {
        this.name = eE, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportTexture(ss, Cs, ts) {
        if (ts.JY() || VC.h.Warn(`${ss}: "scene" is not defined for Babylon texture ${ts.name}!`), (0 !== ts.uAng || 0 !== ts.vAng) && (VC.h.Warn(`${ss}: Texture ${ts.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== ts.uRotationCenter || 0 !== ts.vRotationCenter)) return;
        const ks = {};
        let os = !1;
        if (0 === ts.uOffset && 0 === ts.vOffset || (ks.offset = [ts.uOffset, ts.vOffset], os = !0), 1 === ts.uScale && 1 === ts.vScale || (ks.scale = [ts.uScale, ts.vScale], os = !0), 0 !== ts.wAng) {
          if (0 !== ts.uRotationCenter || 0 !== ts.vRotationCenter) {
            if (ts.homogeneousRotationInUVTransform && ts.uScale !== ts.vScale) return void VC.h.Warn(`${ss}: Texture ${ts.name} with homogenousRotationInUVTransform, non-uniform scaling, and non-zero rotation cannot be exported with ${eE}.`);
            VC.h.Warn(`${ss}: Texture ${ts.name} with non-origin rotation center will be exported using an adjusted offset with ${eE}.`), ks.offset = function(ss) {
              const {
                uOffset: Cs,
                vOffset: ts,
                uRotationCenter: ks,
                vRotationCenter: os,
                uScale: Es,
                vScale: Ps,
                wAng: Os
              } = ss, zs = Math.cos(Os), hs = Math.sin(Os), ps = ks * Es, xs = os * Ps;
              return [Cs + (ps * (1 - zs) + xs * hs), ts + (xs * (1 - zs) - ps * hs)]
            }(ts)
          }
          ks.rotation = -ts.wAng, os = !0
        }
        0 !== ts.coordinatesIndex && (ks.texCoord = ts.coordinatesIndex, os = !0), os && (this._wasUsed = !0, Cs.extensions || (Cs.extensions = {}), Cs.extensions[eE] = ks)
      }
    }
    let mE = !1;

    function jE() {
      mE || (mE = !0, Uk.RegisterExtension(eE, (() => new NE)))
    }
    jE();
    var sP = ts(43632);
    const CP = "KHR_texture_basisu";
    class tP {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(ss) {
        this.name = CP, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      postExportTexture(ss, Cs) {
        const ts = this._exporter._textures[Cs.index],
          ks = ts.source;
        if (void 0 === ks) return;
        const os = this._exporter._images[ks];
        "image/ktx2" === (os.mimeType || (0, sP.j)(os.uri)) && (ts.source = void 0, ts.extensions || (ts.extensions = {}), ts.extensions[CP] = {
          source: ks
        }, this._wasUsed = !0)
      }
    }
    let kP = !1;

    function oP() {
      kP || (kP = !0, Uk.RegisterExtension(CP, (ss => new tP(ss))))
    }
    oP();
    const EP = "EXT_texture_webp";
    class PP {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(ss) {
        this.name = EP, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      postExportTexture(ss, Cs) {
        const ts = this._exporter._textures[Cs.index],
          ks = ts.source;
        if (void 0 === ks) return;
        const os = this._exporter._images[ks];
        "image/webp" === (os.mimeType || (0, sP.j)(os.uri)) && (ts.source = void 0, ts.extensions || (ts.extensions = {}), ts.extensions[EP] = {
          source: ks
        }, this._wasUsed = !0)
      }
    }
    let OP = !1;

    function zP() {
      OP || (OP = !0, Uk.RegisterExtension(EP, (ss => new PP(ss))))
    }
    zP();
    const hP = "EXT_texture_avif";
    class pP {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(ss) {
        this.name = hP, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      postExportTexture(ss, Cs) {
        const ts = this._exporter._textures[Cs.index],
          ks = ts.source;
        if (void 0 === ks) return;
        const os = this._exporter._images[ks];
        "image/avif" === (os.mimeType || (0, sP.j)(os.uri)) && (ts.source = void 0, ts.extensions || (ts.extensions = {}), ts.extensions[hP] = {
          source: ks
        }, this._wasUsed = !0)
      }
    }
    let xP = !1;

    function DP() {
      xP || (xP = !0, Uk.RegisterExtension(hP, (ss => new pP(ss))))
    }
    DP();
    class qP {
      static CreateSTL(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
          os = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Es = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ps = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Os = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          zs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        const hs = function(ss, Cs, ts) {
            const os = [3 * ss[ts], 3 * ss[ts + 1], 3 * ss[ts + 2]],
              Es = [new ks.pH(Cs[os[0]], Cs[os[0] + 2], Cs[os[0] + 1]), new ks.pH(Cs[os[1]], Cs[os[1] + 2], Cs[os[1] + 1]), new ks.pH(Cs[os[2]], Cs[os[2] + 2], Cs[os[2] + 1])],
              Ps = Es[0].subtract(Es[1]),
              Os = Es[2].subtract(Es[1]);
            return {
              v: Es,
              n: ks.pH.Cross(Os, Ps).normalize()
            }
          },
          xs = function(ss, Cs, ts, ks) {
            return Cs = Ds(ss, Cs, ts.x, ks), Cs = Ds(ss, Cs, ts.y, ks), Ds(ss, Cs, ts.z, ks)
          },
          Ds = function(ss, Cs, ts, ks) {
            return ss.setFloat32(Cs, ts, ks), Cs + 4
          },
          fs = function(ss) {
            if (Os) {
              let Cs = ss;
              ss instanceof qs.d && (Cs = ss.jps);
              const ts = Cs.getVerticesData(ps.h.PositionKind, !0, !0);
              if (!ts) return [];
              const os = ks.pH.Zero();
              let Es;
              for (Es = 0; Es < ts.length; Es += 3) ks.pH.TransformCoordinatesFromFloatsToRef(ts[Es], ts[Es + 1], ts[Es + 2], ss.computeWorldMatrix(!0), os).toArray(ts, Es);
              return ts
            }
            return ss.getVerticesData(ps.h.PositionKind) || []
          };
        Os && (Ps = !0);
        let Hs = "",
          Ts = 0,
          Ms = 0;
        if (os) {
          for (let ts = 0; ts < ss.length; ts++) {
            const Cs = ss[ts].DOs();
            Ts += Cs ? Cs.length / 3 : 0
          }
          const Cs = new ArrayBuffer(84 + 50 * Ts);
          Hs = new DataView(Cs), Ms += 80, Hs.setUint32(Ms, Ts, Es), Ms += 4
        } else zs || (Hs = "solid stlmesh\r\n");
        for (let ks = 0; ks < ss.length; ks++) {
          const Cs = ss[ks];
          !os && zs && (Hs += "solid " + Cs.name + "\r\n"), !Ps && Cs instanceof qk.b && Cs.bakeCurrentTransformIntoVertices();
          const ts = fs(Cs),
            Os = Cs.DOs() || [];
          for (let ss = 0; ss < Os.length; ss += 3) {
            const Cs = hs(Os, ts, ss);
            os ? (Ms = xs(Hs, Ms, Cs.n, Es), Ms = xs(Hs, Ms, Cs.v[0], Es), Ms = xs(Hs, Ms, Cs.v[1], Es), Ms = xs(Hs, Ms, Cs.v[2], Es), Ms += 2) : (Hs += "\tfacet normal " + Cs.n.x + " " + Cs.n.y + " " + Cs.n.z + "\r\n", Hs += "\t\touter loop\r\n", Hs += "\t\t\tvertex " + Cs.v[0].x + " " + Cs.v[0].y + " " + Cs.v[0].z + "\r\n", Hs += "\t\t\tvertex " + Cs.v[1].x + " " + Cs.v[1].y + " " + Cs.v[1].z + "\r\n", Hs += "\t\t\tvertex " + Cs.v[2].x + " " + Cs.v[2].y + " " + Cs.v[2].z + "\r\n", Hs += "\t\tendloop\r\n", Hs += "\tendfacet\r\n")
          }!os && zs && (Hs += "endsolid " + name + "\r\n")
        }
        if (os || zs || (Hs += "endsolid stlmesh"), Cs) {
          const ss = document.createElement("a"),
            Cs = new Blob([Hs], {
              type: "application/octet-stream"
            });
          ss.href = window.URL.createObjectURL(Cs), ss.download = ts + ".stl", ss.click()
        }
        return Hs
      }
    }

    function fP(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
        ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const os = [];
      for (let Es = 0; Es < ss.length / ts; Es++) {
        const Ps = ss[Es * ts] * (ks ? -1 : 1),
          Os = ss[Es * ts + 1],
          zs = ss[Es * ts + 2];
        os.push(`(${Ps.toPrecision(Cs.precision)}, ${Os.toPrecision(Cs.precision)}, ${zs.toPrecision(Cs.precision)})`)
      }
      return os.join(", ")
    }

    function HP(ss, Cs) {
      const ts = [];
      for (let ks = 0; ks < ss.length / 2; ks++) {
        const os = ss[2 * ks],
          Es = ss[2 * ks + 1];
        ts.push(`(${os.toPrecision(Cs.precision)}, ${(1-Es).toPrecision(Cs.precision)})`)
      }
      return ts.join(", ")
    }

    function TP(ss, Cs, ts, ks) {
      const os = ss.getVerticesData(ps.h.PositionKind),
        Es = ss.getVerticesData(ps.h.NormalKind);
      if (os && Es) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${ts}"\n\t\tint[] faceVertexCounts = [${function(ss){const Cs=ss.DOs()?.length?ss.getTotalIndices():ss.getTotalVertices();return Array(Cs/3).fill(3).join(", ")}(ss)}]\n\t\tint[] faceVertexIndices = [${function(ss){const Cs=ss.DOs(),ts=Cs?.length??ss.getTotalVertices(),ks=[];if(null!==Cs)for(let os=0;os<ts;os++)ks.push(Cs[os]);else for(let os=0;os<ts;os++)ks.push(os);return ks.join(", ")}(ss)}]\n\t\tnormal3f[] normals = [${fP(Es,Cs,void 0,ks)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)\n\t\tpoint3f[] points = [${fP(os,Cs,void 0,ks)}]\n        ${function(ss,Cs){let ts="";for(let os=0;os<4;os++){const ks=os>0?os:"",Es=ss.getVerticesData(ps.h.UVKind+(ks?ks+1:""));Es&&(ts+=`\n\t\ttexCoord2f[] primvars:st${ks} = [${HP(Es,Cs)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)`)}const ks=ss.getVerticesData(ps.h.ColorKind);return ks&&(ts+=`\
      n\ tcolor3f[] primvars: displayColor = [$ {
        fP(ks, Cs, ks.length / ss.getTotalVertices())
      }](\n\ t\ tinterpolation = "vertex"\
        n\ t\ t)`),ts}(ss,Cs)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
    }

    function MP(ss, Cs, ts, ks) {
      return `\n        def "Geometry"\n        {\n        ${TP(ss,Cs,ts,ks)}\n        }\n        `
    }

    function wP(ss) {
      let Cs = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      return Cs += ss, fflate.strToU8(Cs)
    }

    function XP(ss) {
      const Cs = ss.m;
      return `( ${AP(Cs,0)}, ${AP(Cs,4)}, ${AP(Cs,8)}, ${AP(Cs,12)} )`
    }

    function AP(ss, Cs) {
      return `(${ss[Cs+0]}, ${ss[Cs+1]}, ${ss[Cs+2]}, ${ss[Cs+3]})`
    }

    function SP(ss, Cs) {
      const ts = "Object_" + ss.uniqueId,
        ks = XP(Cs);
      return `def Xform "${ts}" (\n\tprepend references = @./geometries/Geometry_${ss.geometry.uniqueId}.usda@</Geometry>\n\tprepend apiSchemas = ["MaterialBindingAPI"]\n)\n{\n\tmatrix4d xformOp:transform = ${ks}\n\tuniform token[] xformOpOrder = ["xformOp:transform"]\t\n\n    rel material:binding = </Root/Materials/Material_${ss.material.uniqueId}>\n}\n\n`
    }

    function uP(ss) {
      switch (ss) {
        case ns.c.TEXTURE_CLAMP_ADDRESSMODE:
          return "clamp";
        case ns.c.TEXTURE_MIRROR_ADDRESSMODE:
          return "mirror";
        case ns.c.TEXTURE_WRAP_ADDRESSMODE:
        default:
          return "repeat"
      }
    }

    function nP(ss) {
      return `(${ss.x}, ${ss.y})`
    }

    function vP(ss) {
      return `(${ss.r}, ${ss.g}, ${ss.b})`
    }

    function lP(ss) {
      return "image/jpeg" === ss || "image/png" === ss
    }

    function VP(ss, Cs, ts, os, Es, Ps) {
      const Os = ss.getInternalTexture().uniqueId + "_" + ss.invertY,
        hs = ss.mimeType || (0, zs.b)(ss.getInternalTexture()?.url ?? ""),
        ps = lP(hs) ? hs : "image/png",
        xs = "image/jpeg" === ps ? "jpg" : "png";
      Es[Os] = {
        texture: ss,
        mimeType: ps,
        ext: xs
      };
      const Ds = ss.coordinatesIndex > 0 ? "st" + ss.coordinatesIndex : "st",
        qs = new ks.Vector2(ss.uScale, ss.vScale),
        fs = new ks.Vector2(ss.uOffset, ss.vOffset),
        Hs = ss.wAng,
        Ts = Math.sin(Hs),
        Ms = Math.cos(Hs);
      return fs.y = 1 - fs.y - qs.y, fs.x += Ts * qs.x, fs.y += (1 - Ms) * qs.y, `\n    def Shader "PrimvarReader_${ts}"\n    {\n        uniform token info:id = "UsdPrimvarReader_float2"\n        float2 inputs:fallback = (0.0, 0.0)\n        token inputs:varname = "${Ds}"\n        float2 outputs:result\n    }\n\n    def Shader "Transform2d_${ts}"\n    {\n        uniform token info:id = "UsdTransform2d"\n        token inputs:in.connect = </Root/Materials/Material_${Cs.uniqueId}/PrimvarReader_${ts}.outputs:result>\n        float inputs:rotation = ${(Hs*(180/Math.PI)).toFixed(Ps.precision)}\n        float2 inputs:scale = ${nP(qs)}\n        float2 inputs:translation = ${nP(fs)}\n        float2 outputs:result\n    }\n\n    def Shader "Texture_${ss.uniqueId}_${ts}"\n    {\n        uniform token info:id = "UsdUVTexture"\n        asset inputs:file = @textures/Texture_${Os}.${xs}@\n        float2 inputs:st.connect = </Root/Materials/Material_${Cs.uniqueId}/Transform2d_${ts}.outputs:result>\n        ${os?"float4 inputs:scale = "+function(ss){return`(${ss.r}, ${ss.g}, ${ss.b}, 1.0)`}(os):""}\n        token inputs:sourceColorSpace = "${ss.gammaSpace?"sRGB":"raw"}"\n        token inputs:wrapS = "${uP(ss.wrapU)}"\n        token inputs:wrapT = "${uP(ss.wrapV)}"\n        float outputs:r\n        float outputs:g\n        float outputs:b\n        float3 outputs:rgb\n        ${Cs.needAlphaBlending()||Cs.needAlphaTesting()?"float outputs:a":""}\n    }`
    }

    function GP(ss, Cs, ts) {
      const ks = "\t\t\t",
        os = [],
        Es = [],
        {
          diffuseMap: Ps,
          diffuse: Os,
          alphaCutOff: zs,
          emissiveMap: hs,
          emissive: ps,
          normalMap: xs,
          roughnessMap: Ds,
          roughnessChannel: qs,
          roughness: fs,
          metalnessMap: Hs,
          metalnessChannel: Ms,
          metalness: ws,
          aoMap: Xs,
          aoMapChannel: As,
          aoMapIntensity: Ss,
          alphaMap: us,
          ior: ns,
          clearCoatEnabled: vs,
          clearCoat: ls,
          clearCoatMap: Vs,
          clearCoatRoughness: Gs,
          clearCoatRoughnessMap: as
        } = function(ss) {
          const Cs = {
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
          return ss instanceof hk.StandardMaterial ? {
            ...Cs,
            diffuseMap: ss.diffuseTexture,
            diffuse: ss.diffuseColor,
            alphaCutOff: ss.alphaCutOff,
            emissiveMap: ss.emissiveTexture,
            emissive: ss.emissiveColor,
            roughness: 1,
            alphaMap: ss.opacityTexture
          } : ss instanceof vC ? {
            ...Cs,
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
          } : Cs
        }(ss);
      return null !== Ps ? (os.push(`${ks}color3f inputs:diffuseColor.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Ps.uniqueId}_diffuse.outputs:rgb>`), ss.needAlphaBlending() ? os.push(`${ks}float inputs:opacity.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Ps.uniqueId}_diffuse.outputs:a>`) : ss.needAlphaTesting() && (os.push(`${ks}float inputs:opacity.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Ps.uniqueId}_diffuse.outputs:a>`), os.push(`${ks}float inputs:opacityThreshold = ${zs}`)), Es.push(VP(Ps, ss, "diffuse", Os, Cs, ts))) : os.push(`${ks}color3f inputs:diffuseColor = ${vP(Os||Ts.Color3.White())}`), null !== hs ? (os.push(`${ks}color3f inputs:emissiveColor.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${hs.uniqueId}_emissive.outputs:rgb>`), Es.push(VP(hs, ss, "emissive", ps, Cs, ts))) : ps && ps.toLuminance() > 0 && os.push(`${ks}color3f inputs:emissiveColor = ${vP(ps)}`), null !== xs && (os.push(`${ks}normal3f inputs:normal.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${xs.uniqueId}_normal.outputs:rgb>`), Es.push(VP(xs, ss, "normal", null, Cs, ts))), null !== Xs && (os.push(`${ks}float inputs:occlusion.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Xs.uniqueId}_occlusion.outputs:${As}>`), Es.push(VP(Xs, ss, "occlusion", new Ts.Color3(Ss, Ss, Ss), Cs, ts))), null !== Ds ? (os.push(`${ks}float inputs:roughness.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Ds.uniqueId}_roughness.outputs:${qs}>`), Es.push(VP(Ds, ss, "roughness", new Ts.Color3(fs, fs, fs), Cs, ts))) : os.push(`${ks}float inputs:roughness = ${fs}`), null !== Hs ? (os.push(`${ks}float inputs:metallic.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Hs.uniqueId}_metallic.outputs:${Ms}>`), Es.push(VP(Hs, ss, "metallic", new Ts.Color3(ws, ws, ws), Cs, ts))) : os.push(`${ks}float inputs:metallic = ${ws}`), null !== us ? (os.push(`${ks}float inputs:opacity.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${us.uniqueId}_opacity.outputs:r>`), os.push(`${ks}float inputs:opacityThreshold = 0.0001`), Es.push(VP(us, ss, "opacity", null, Cs, ts))) : os.push(`${ks}float inputs:opacity = ${ss.alpha}`), vs && (null !== Vs ? (os.push(`${ks}float inputs:clearcoat.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Vs.uniqueId}_clearcoat.outputs:r>`), Es.push(VP(Vs, ss, "clearcoat", new Ts.Color3(ls, ls, ls), Cs, ts))) : os.push(`${ks}float inputs:clearcoat = ${ls}`), null !== as ? (os.push(`${ks}float inputs:clearcoatRoughness.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${as.uniqueId}_clearcoatRoughness.outputs:g>`), Es.push(VP(as, ss, "clearcoatRoughness", new Ts.Color3(Gs, Gs, Gs), Cs, ts))) : os.push(`${ks}float inputs:clearcoatRoughness = ${Gs}`)), os.push(`${ks}float inputs:ior = ${ns}`), `\n\tdef Material "Material_${ss.uniqueId}"\n\t{\n\t\tdef Shader "PreviewSurface"\n\t\t{\n\t\t\tuniform token info:id = "UsdPreviewSurface"\n${os.join("\n")}\n\t\t\tint inputs:useSpecularWorkflow = 0\n\t\t\ttoken outputs:surface\n\t\t}\n\n\t\ttoken outputs:surface.connect = </Root/Materials/Material_${ss.uniqueId}/PreviewSurface.outputs:surface>\n\n${Es.join("\n")}\n\n\t}\n`
    }

    function aP(ss) {
      ss.computeWorldMatrix(!0);
      const Cs = ss.getWorldMatrix().clone(),
        ts = ss.JY().useRightHandedSystem;
      let ks = ss.material?._getEffectiveOrientation(ss) ?? ss.sideOrientation,
        Ps = !ts,
        Os = ss.parent;
      for (; Os;) {
        if (Ut(Os, ts) && null === Os.parent) {
          ts || (Cs.multiplyToRef(Os.getWorldMatrix().invert(), Cs), ks = ks === Es.e.ClockWiseSideOrientation ? Es.e.CounterClockWiseSideOrientation : Es.e.ClockWiseSideOrientation), Ps = !1;
          break
        }
        Os = Os.parent
      }
      return Cs.determinant() < 0 && os.Tools.Warn(`Mesh ${ss.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
        matrix: Cs,
        windingOrder: ks === Es.e.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
        convertToRightHanded: Ps
      }
    }
    async function FP(ss, Cs, ts) {
      const Es = {
        fflateUrl: "https://unpkg.com/fflate@0.8.2",
        includeAnchoringProperties: !0,
        anchoringType: "plane",
        planeAnchoringAlignment: "horizontal",
        modelFileName: "model.usda",
        precision: 5,
        exportCamera: !1,
        cameraSensorWidth: 35,
        ...Cs
      };
      "undefined" === typeof fflate && await os.Tools.LoadScriptAsync(Es.fflateUrl);
      const Ps = {};
      Ps[Es.modelFileName] = null;
      let Os = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      Os += function(ss) {
        return `def Xform "Root"\n    {\n        def Scope "Scenes" (\n            kind = "sceneLibrary"\n        )\n        {\n            def Xform "Scene" (\n                customData = {\n                    bool preliminary_collidesWithEnvironment = 0\n                    string sceneName = "Scene"\n                }\n                sceneName = "Scene"\n            )\n            {${!0===ss.includeAnchoringProperties?`\n\t\ttoken preliminary:anchoring:type = "${ss.anchoringType}"\n\t\ttoken preliminary:planeAnchoring:alignment = "${ss.planeAnchoringAlignment}"`:""}\n            `
      }(Es);
      const zs = {};
      for (const ks of ss.meshes) {
        if (0 === ks.getTotalVertices()) continue;
        const ss = ks,
          Cs = ss.geometry,
          hs = ss.material;
        if (!hs || !Cs || ts && !ts(ss)) continue;
        if (-1 !== ["StandardMaterial", "PBRMaterial", "PBRMetallicRoughnessMaterial"].indexOf(hs.getClassName())) {
          const ts = "geometries/Geometry_" + Cs.uniqueId + ".usda",
            {
              matrix: ks,
              windingOrder: os,
              convertToRightHanded: ps
            } = aP(ss);
          if (!(ts in Ps)) {
            const ss = MP(Cs, Es, os, ps);
            Ps[ts] = wP(ss)
          }
          hs.uniqueId in zs || (zs[hs.uniqueId] = hs), Os += SP(ss, ks)
        } else os.Tools.Warn("USDZExportAsync does not support this material type: " + hs.getClassName())
      }
      ss.activeCamera && Es.exportCamera && (Os += function(ss, Cs) {
        const ts = "Camera_" + ss.uniqueId,
          os = XP(ks.Matrix.RotationY(Math.PI).multiply(ss.getWorldMatrix()));
        if (ss.mode === ns.c.ORTHOGRAPHIC_CAMERA) return `def Camera "${ts}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${os}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${ss.minZ.toPrecision(Cs.precision)}, ${ss.maxZ.toPrecision(Cs.precision)})\n\t\t\tfloat horizontalAperture = ${(10*(Math.abs(ss.orthoLeft||1)+Math.abs(ss.orthoRight||1))).toPrecision(Cs.precision)}\n\t\t\tfloat verticalAperture = ${(10*(Math.abs(ss.orthoTop||1)+Math.abs(ss.orthoBottom||1))).toPrecision(Cs.precision)}\n\t\t\ttoken projection = "orthographic"\n\t\t}\n\t\n\t`;
        {
          const ks = ss.zH().getAspectRatio(ss),
            Es = Cs.cameraSensorWidth || 35;
          return `def Camera "${ts}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${os}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${ss.minZ.toPrecision(Cs.precision)}, ${ss.maxZ.toPrecision(Cs.precision)})\n\t\t\tfloat focalLength = ${(Es/(2*Math.tan(.5*ss.fov))).toPrecision(Cs.precision)}\n            token projection = "perspective"\n\t\t\tfloat horizontalAperture = ${(Es*ks).toPrecision(Cs.precision)}\n\t\t\tfloat verticalAperture = ${(Es/ks).toPrecision(Cs.precision)}            \n\t\t}\n\t\n\t`
        }
      }(ss.activeCamera, Es)), Os += "\n            }\n        }";
      const hs = {};
      Os += function(ss, Cs, ts) {
        const ks = [];
        for (const os in ss) {
          const Es = ss[os];
          ks.push(GP(Es, Cs, ts))
        }
        return `\n    def "Materials"\n{\n${ks.join("")}\n}\n\n`
      }(zs, hs, Es), Os += "\n    }", Ps[Es.modelFileName] = fflate.strToU8(Os);
      for (const ks in hs) {
        const {
          texture: ss,
          ext: Cs,
          mimeType: ts
        } = hs[ks], os = await Xt(ss);
        if (os && lP(os.mimeType) && os.mimeType === ts) Ps[`textures/Texture_${ks}.${Cs}`] = new Uint8Array(os.data);
        else {
          const os = ss.getSize(),
            Es = await (0, As.g)(ss),
            Os = await vs.DumpTools.DumpDataAsync(os.width, os.height, Es, ts, void 0, !1, !0);
          Ps[`textures/Texture_${ks}.${Cs}`] = new Uint8Array(Os).slice()
        }
      }
      let ps = 0;
      for (const ks in Ps) {
        const ss = Ps[ks];
        if (!ss) continue;
        ps += 34 + ks.length;
        const Cs = 63 & ps;
        if (4 !== Cs) {
          const ts = new Uint8Array(64 - Cs);
          Ps[ks] = [ss, {
            extra: {
              12345: ts
            }
          }]
        }
        ps = ss.length
      }
      return fflate.zipSync(Ps, {
        level: 0
      })
    }
    var BP = ts(44633);
    class bP {
      static Export(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          ts = arguments.length > 2 ? arguments[2] : void 0;
        if (!ss || 0 === ss.bones.length) throw new Error("Invalid or empty skeleton provided");
        let ks = Cs;
        Cs && 0 !== Cs.length || (ks = ss.animations.map((ss => ss.name)));
        let os = null;
        for (const hs of ks) {
          const Cs = ss.getAnimationRange(hs);
          Cs && (os = os ? new BP.d("animation-range", Math.min(os.from, Cs.from), Math.max(os.to, Cs.to)) : Cs)
        }
        if (!os && (ss.animations.length > 0 && (os = ss.getAnimationRange(ss.animations[0].name)), !os)) throw new Error("No animation range found in skeleton");
        const Es = ts || 1 / (ss.animations[0]?.framePerSecond || 30),
          Ps = this._BuildBoneHierarchy(ss, ks);
        let Os = 0;
        for (const hs of Ps) hs.positionKeys.length > 0 && (Os = Math.max(Os, hs.positionKeys.length)), hs.rotationKeys.length > 0 && (Os = Math.max(Os, hs.rotationKeys.length));
        0 === Os && (Os = Math.floor((os.to - os.from) / Es) + 1);
        let zs = "";
        return zs += "HIERARCHY\n", zs += this._ExportHierarchy(Ps, 0), zs += "MOTION\n", zs += `Frames: ${Os}\n`, zs += `Frame Time: ${Es.toFixed(6)}\n`, zs += this._ExportMotionData(Ps, Os, 0, ks), zs
      }
      static _BuildBoneHierarchy(ss, Cs) {
        const ts = new Map,
          ks = [];
        for (const os of ss.bones) {
          const ss = {
            bone: os,
            children: [],
            hasPositionChannels: !1,
            hasRotationChannels: !1,
            positionKeys: [],
            rotationKeys: []
          };
          ts.set(os, ss)
        }
        for (const os of ss.bones) {
          const ss = ts.get(os);
          if (os.animations.length > 0)
            for (const ts of os.animations) Cs.includes(ts.name) && ("position" === ts.targetProperty ? (ss.hasPositionChannels = !0, ss.positionKeys.push(...ts.getKeys())) : "rotationQuaternion" === ts.targetProperty && (ss.hasRotationChannels = !0, ss.rotationKeys.push(...ts.getKeys())));
          if (os.getParent()) {
            const Cs = ts.get(os.getParent());
            Cs && Cs.children.push(ss)
          } else ks.push(ss)
        }
        return ks
      }
      static _ExportHierarchy(ss, Cs) {
        let ts = "";
        const ks = "    ".repeat(Cs);
        for (const os of ss) {
          const ss = os.bone;
          if (this._IsEndSite(os)) {
            ts += `${ks}End Site\n`, ts += `${ks}{\n`;
            const Cs = this._GetBoneOffset(ss);
            ts += `${ks}    OFFSET ${Cs.x.toFixed(6)} ${Cs.y.toFixed(6)} ${Cs.z.toFixed(6)}\n`, ts += `${ks}}\n`
          } else {
            ts += `${0===Cs?"ROOT":`${ks}JOINT`} ${ss.name}\n`, ts += `${ks}{\n`;
            const Es = this._GetBoneOffset(ss);
            ts += `${ks}    OFFSET ${Es.x.toFixed(6)} ${Es.y.toFixed(6)} ${Es.z.toFixed(6)}\n`;
            const Ps = [];
            os.hasPositionChannels && Ps.push("Xposition", "Yposition", "Zposition"), os.hasRotationChannels && Ps.push("Zrotation", "Xrotation", "Yrotation"), Ps.length > 0 && (ts += `${ks}    CHANNELS ${Ps.length} ${Ps.join(" ")}\n`), os.children.length > 0 && (ts += this._ExportHierarchy(os.children, Cs + 1)), ts += `${ks}}\n`
          }
        }
        return ts
      }
      static _IsEndSite(ss) {
        return 0 === ss.children.length
      }
      static _GetBoneOffset(ss) {
        try {
          if (!ss.getParent()) return ss.getRestMatrix().getTranslation();
          return ss.getLocalMatrix().getTranslation()
        } catch (Cs) {
          return ks.pH.Zero()
        }
      }
      static _ExportMotionData(ss, Cs, ts, ks) {
        let os = "";
        for (let Es = 0; Es < Cs; Es++) {
          const Cs = [];
          this._CollectFrameValues(ss, Es + ts, Cs, ks), os += Cs.map((ss => ss.toFixed(6))).join(" ") + "\n"
        }
        return os
      }
      static _CollectFrameValues(ss, Cs, ts, ks) {
        for (const os of ss)
          if (!this._IsEndSite(os)) {
            if (os.hasPositionChannels) {
              const ss = this._GetPositionAtFrameIndex(os.positionKeys, Cs);
              ts.push(ss.x, ss.y, ss.z)
            }
            if (os.hasRotationChannels) {
              const ss = this._GetRotationAtFrameIndex(os.rotationKeys, Cs),
                ks = this._QuaternionToEuler(ss);
              ts.push(ks.z, ks.x, ks.y)
            }
            os.children.length > 0 && this._CollectFrameValues(os.children, Cs, ts, ks)
          }
      }
      static _GetPositionAtFrameIndex(ss, Cs) {
        if (0 === ss.length) return ks.pH.Zero();
        return ss[Math.max(0, Math.min(Cs, ss.length - 1))].value.clone()
      }
      static _GetRotationAtFrameIndex(ss, Cs) {
        if (0 === ss.length) return ks.Quaternion.Identity();
        return ss[Math.max(0, Math.min(Cs, ss.length - 1))].value.clone()
      }
      static _QuaternionToEuler(ss) {
        const Cs = new ks.Matrix;
        ss.toRotationMatrix(Cs);
        const ts = Cs.m;
        let Es, Ps, Os;
        const zs = Math.sqrt(ts[0] * ts[0] + ts[1] * ts[1]);
        return zs > Lt.d ? (Es = Math.atan2(ts[6], ts[10]), Ps = Math.atan2(-ts[2], zs), Os = Math.atan2(ts[1], ts[0])) : (Es = Math.atan2(-ts[9], ts[5]), Ps = Math.atan2(-ts[2], zs), Os = 0), new ks.pH(os.Tools.ToDegrees(Es), os.Tools.ToDegrees(Ps), os.Tools.ToDegrees(Os))
      }
    }

    function cP(ss) {
      return "string" === typeof ss?.name
    }
    const KP = Symbol("__xml:meta$__"),
      RP = Symbol("__xml:name$__");

    function LP(ss, Cs) {
      Object.prototype.hasOwnProperty.call(ss.metadata, KP) || (ss.metadata[KP] = []), ss.metadata[KP].push(Cs)
    }

    function gP(ss) {
      return (Cs, ts) => {
        Cs[RP] = ss
      }
    }

    function UP() {
      return (ss, Cs) => LP(Cs, {
        kind: "none",
        prop: String(Cs.name),
        ignore: !0
      })
    }

    function yP(ss) {
      return (Cs, ts) => LP(ts, {
        kind: "attr",
        prop: String(ts.name),
        ...ss
      })
    }

    function WP(ss) {
      return (Cs, ts) => LP(ts, {
        kind: "elem",
        prop: String(ts.name),
        ...ss
      })
    }

    function iP(ss) {
      const Cs = "function" === typeof ss ? ss : ss?.constructor,
        ts = Cs?.[Symbol.metadata];
      if (!ts) return [];
      const ks = [];
      let os = ts;
      for (; os;) Object.prototype.hasOwnProperty.call(os, KP) && ks.push(...os[KP]), os = Object.getPrototypeOf(os);
      return ks
    }

    function rP(ss) {
      const Cs = ss?.constructor?.[RP];
      return Cs || void 0
    }

    function ZP(ss) {
      return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(ss)
    }

    function QP(ss) {
      if (cP(ss)) return ss;
      const Cs = (ss ?? "").trim();
      if (!Cs) return {
        name: ""
      };
      const ts = Cs.indexOf(":");
      if (-1 === ts) return {
        name: Cs
      };
      if (-1 !== Cs.indexOf(":", ts + 1)) return {
        name: Cs
      };
      const ks = Cs.slice(0, ts),
        os = Cs.slice(ts + 1);
      return ZP(ks) && ZP(os) ? {
        ns: ks,
        name: os
      } : {
        name: Cs
      }
    }

    function JP(ss, Cs) {
      return Cs ? `${Cs}:${ss}` : ss
    }
    const IP = Object.freeze({
        eps: 1e-6,
        maxDecimalsCap: 15,
        trimTrailingZeros: !0,
        allowScientific: !1,
        snapNearZero: !0
      }),
      YP = Object.freeze({
        number: IP
      });

    function dP(ss) {
      const Cs = ss?.eps ?? IP.eps;
      return {
        eps: Cs,
        maxDecimalsCap: ss?.maxDecimalsCap ?? IP.maxDecimalsCap,
        trimTrailingZeros: ss?.trimTrailingZeros ?? IP.trimTrailingZeros,
        fixedDecimals: ss?.fixedDecimals,
        allowScientific: ss?.allowScientific ?? IP.allowScientific,
        snapNearZero: ss?.snapNearZero ?? IP.snapNearZero,
        zeroThreshold: ss?.zeroThreshold ?? Cs,
        perAttributeEps: ss?.perAttributeEps
      }
    }

    function eP(ss) {
      return {
        number: dP(ss?.number)
      }
    }
    class NP {
      constructor(ss) {
        if (this.o = ss, this._o = ss.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
      }
      toString(ss) {
        if (!Number.isFinite(ss)) throw new Error(`Cannot format non-finite number: ${ss}`);
        const Cs = this._o,
          ts = this._clampInt(Cs.maxDecimalsCap ?? 15, 0, 20),
          ks = Cs.trimTrailingZeros ?? !0,
          os = Cs.snapNearZero ?? !0,
          Es = Cs.zeroThreshold ?? Cs.eps,
          Ps = 1 / Cs.eps;
        let Os, zs = Math.round(ss * Ps) / Ps;
        if (Object.is(zs, -0) && (zs = 0), os && Math.abs(zs) <= Es && (zs = 0), Os = void 0 !== Cs.fixedDecimals ? this._clampInt(Cs.fixedDecimals, 0, ts) : this._clampInt(Math.ceil(-Math.log10(Cs.eps)), 0, ts), Cs.allowScientific, 0 === Os) return String(Math.trunc(zs));
        let hs = zs.toFixed(Os);
        if (ks && void 0 === Cs.fixedDecimals && (hs = hs.replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "").replace(/\.$/, "")), /[eE]/.test(hs)) throw new Error(`Scientific notation not allowed in XML output: ${hs}`);
        return hs
      }
      _clampInt(ss, Cs, ts) {
        return Number.isFinite(ss) ? (ss = Math.trunc(ss), Math.max(Cs, Math.min(ts, ss))) : Cs
      }
    }

    function mP(ss) {
      return ss instanceof Date
    }

    function jP(ss) {
      return "string" === typeof ss
    }

    function sO(ss) {
      return "string" === typeof ss || "number" === typeof ss || "boolean" === typeof ss || "bigint" === typeof ss || mP(ss)
    }

    function CO(ss) {
      return "number" === typeof ss || "boolean" === typeof ss || "bigint" === typeof ss || mP(ss)
    }
    class tO {
      constructor(ss, Cs) {
        this._ns = new Map, this._prefixCount = 0, this._builder = ss, this._format = eP(Cs), this._nFmt = new NP(this._format)
      }
      withNamespace() {
        for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
        for (const ks of Cs) this._assignNamespace(ks);
        return this
      }
      serialize(ss, Cs) {
        if (!(Cs = Cs ?? rP(ss))) throw new Error("can not find name for given object");
        const ts = QP(Cs);
        ts.ns && this._assignNamespace(ts.ns, "xmlns"), this._gatherNamespaces(ss, new WeakSet);
        const ks = this._builder.ele(null, ts.name);
        for (const [os, Es] of Array.from(this._ns.entries())) ks.att("xmlns", Es, os);
        this._writeObjectContent(ks, ss, (new WeakSet).add(ss)), this._builder.end()
      }
      _writeObject(ss, Cs, ts) {
        if (ts.has(Cs)) return;
        if (ts.add(Cs), Array.isArray(Cs)) {
          for (const ks of Cs) CO(ks) || (jP(ks) ? this._builder.text(ks) : this._writeObject(ss, ks, ts));
          return
        }
        const ks = rP(Cs);
        if (!ks) return;
        const os = QP(ks),
          Es = this._getPrefix(os),
          Ps = JP(os.name, Es);
        ss.ele(null, Ps), this._writeObjectContent(ss, Cs, ts), this._builder.end()
      }
      _getPrefix(ss) {
        if (ss.ns) {
          const Cs = this._ns.get(ss.ns.toLowerCase());
          if ("xmlns" !== Cs) return Cs
        }
      }
      _writeObjectContent(ss, Cs, ts) {
        const ks = iP(Cs) ?? [],
          os = new Map;
        for (const Ps of ks) {
          const ss = os.get(Ps.prop) ?? [];
          ss.push(Ps), os.set(Ps.prop, ss)
        }
        const Es = Object.keys(Cs).sort(((ss, Cs) => {
          const ts = (os.get(ss) ?? []).some((ss => "attr" === ss.kind));
          return ts === (os.get(Cs) ?? []).some((ss => "attr" === ss.kind)) ? 0 : ts ? -1 : 1
        }));
        for (const Ps of Es) {
          const ks = Cs[Ps];
          if (null === ks || void 0 === ks) continue;
          const Es = os.get(Ps);
          if (Es) {
            if (Es.some((ss => !0 === ss.ignore || "none" === ss.kind))) continue;
            for (const Cs of Es) {
              const ts = Cs.name ?? Cs.prop.toLowerCase();
              if (ts) switch (Cs.kind) {
                case "attr": {
                  let os = null;
                  if ("number" === typeof ks && this._nFmt && (os = this._nFmt.toString(ks)), Cs.formatter) {
                    os = new Cs.formatter(this._format).toString(ks)
                  }
                  if (os = os ?? ks.toString(), os) {
                    const Cs = QP(ts),
                      ks = this._getPrefix(Cs),
                      Es = JP(Cs.name, ks);
                    ss.att(null, Es, os)
                  }
                  break
                }
              }
            }
          } else CO(ks) || (jP(ks) ? this._builder.text(ks) : this._writeObject(ss, ks, ts))
        }
      }
      _gatherNamespaces(ss, Cs) {
        if (Cs.has(ss)) return;
        if (Cs.add(ss), Array.isArray(ss)) {
          for (const ts of ss) sO(ts) || this._gatherNamespaces(ts, Cs);
          return
        }
        const ts = rP(ss);
        ts && this._assignNamespace(ts);
        const ks = iP(ss) ?? [],
          os = new Map;
        for (const Ps of ks) {
          const ss = os.get(Ps.prop) ?? [];
          ss.push(Ps), os.set(Ps.prop, ss)
        }
        const Es = [];
        for (const Ps of Object.keys(ss)) {
          const Cs = ss[Ps];
          if (null === Cs || void 0 === Cs) continue;
          const ts = os.get(Ps);
          if (ts) {
            if (ts.some((ss => !0 === ss.ignore || "none" === ss.kind))) continue;
            for (const ss of ts) ss.name && this._assignNamespace(ss.name)
          }
          Es.push(Cs)
        }
        for (const Ps of Es) sO(Ps) || this._gatherNamespaces(Ps, Cs)
      }
      _assignNamespace(ss, Cs) {
        const ts = QP(ss);
        if (ts?.ns) {
          const ss = ts.ns.toLowerCase();
          this._ns.get(ss) || this._ns.set(ss, Cs ?? this._buildNsPrefix(ss))
        } else if ("xmlns" === Cs) {
          const ss = ts.name.toLowerCase();
          this._ns.get(ss) || this._ns.set(ss, Cs ?? this._buildNsPrefix(ss))
        }
      }
      _buildNsPrefix(ss) {
        let Cs, ts = !1;
        do {
          Cs = "ns" + this._prefixCount++;
          for (const ss of Array.from(this._ns.values()))
            if (ss === Cs) {
              ts = !0;
              break
            }
        } while (ts);
        return Cs
      }
    }
    class kO {}
    var oO;
    kO.OpenTag = "<", kO.CloseTag = ">", kO.Slash = "/", kO.Question = "?", kO.Quote = '"', kO.Equal = "=", kO.Space = " ", kO.Semicolon = ":", kO.Dec = "<?xml", kO.Xml = "xml", kO.Xmlns = "xmlns", kO.Xsi = "xsi", kO.VersionKeyword = "version", kO.EncodingKeyword = "encoding", kO.StandaloneKeyword = "standalone",
      function(ss) {
        ss[ss.Declaration = 0] = "Declaration", ss[ss.Tag = 1] = "Tag", ss[ss.Attribute = 2] = "Attribute", ss[ss.Text = 3] = "Text"
      }(oO || (oO = {}));
    class EO {
      constructor(ss) {
        this._ctxStack = [], this._d = 0, this._w = ss
      }
      dec(ss, Cs, ts) {
        return this._w.write(kO.Dec), this._writeAttStr(kO.VersionKeyword, ss), Cs && this._writeAttStr(kO.EncodingKeyword, Cs), void 0 !== ts && this._writeAttStr(kO.StandaloneKeyword, ts ? "yes" : "no"), this._w.write(kO.Question, kO.CloseTag), this
      }
      att(ss, Cs, ts) {
        const ks = this._peekContext();
        if (!ks) throw new Error("att() without open element");
        if (ks.closed) throw new Error(`att() after start tag closed for <${ks.name}>`);
        if (this._isXmlnsDecl(ss, Cs)) {
          if (Cs === kO.Xmlns) ks.defaultNs = ts, this._registerNamespace(ks, "", ts), this._writeAttStr(kO.Xmlns, ts);
          else if (ss) this._registerNamespace(ks, Cs, ts), this._writeAttStr(`${ss}:${Cs}`, ts);
          else {
            const ss = Cs.slice(6);
            this._registerNamespace(ks, ss, ts), this._writeAttStr(Cs, ts)
          }
          return ks.lastToken = oO.Attribute, this
        }
        let os = Cs;
        if (ss) {
          os = `${this._ensurePrefixDeclared(ks,ss)}:${Cs}`
        }
        return ks.lastToken = oO.Attribute, this._writeAttStr(os, ts), this
      }
      ele(ss, Cs) {
        const ts = this._peekContext();
        ts && this._closeOpenTagIfNeeded(ts);
        let ks = Cs;
        if (ss) {
          ks = `${this._lookupPrefix(ss)??ss}:${Cs}`
        }
        return this._pushContext(ks, ++this._d), this._w.write(kO.OpenTag, ks), this
      }
      text(ss) {
        const Cs = this._peekContext();
        if (!Cs) throw new Error("text() without open element");
        return this._closeOpenTagIfNeeded(Cs), Cs.lastToken = oO.Text, this._w.write(this._escText(ss)), this
      }
      end() {
        const ss = this._popContext();
        return ss && (this._d--, ss.closed ? this._w.write(kO.OpenTag, kO.Slash, ss.name, kO.CloseTag) : this._w.write(kO.Slash, kO.CloseTag)), this
      }
      _pushContext(ss, Cs) {
        const ts = new EO.Context(ss, Cs);
        return this._ctxStack.push(ts), ts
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
      _writeAttStr(ss, Cs) {
        this._w.write(kO.Space, ss, kO.Equal, kO.Quote, this._escAttr(Cs), kO.Quote)
      }
      _lookupPrefix(ss) {
        let Cs = this._ctxStack.length - 1;
        if (Cs >= 0)
          do {
            const ts = this._ctxStack[Cs--],
              ks = ts.ns2prefix?.get(ss);
            if (ks) return ks
          } while (Cs >= 0)
      }
      _escText(ss) {
        return ss.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      }
      _escAttr(ss) {
        return this._escText(ss).replace(/"/g, "&quot;").replace(/'/g, "&apos;")
      }
      _isXmlnsDecl(ss, Cs) {
        if (ss) return ss === kO.Xmlns;
        const ts = Cs.length,
          ks = kO.Xmlns.length;
        return ts >= ks && (Cs.startsWith(kO.Xmlns) && (Cs.length == ks || Cs[ks] == kO.Semicolon))
      }
      _registerNamespace(ss, Cs, ts) {
        if (Cs === kO.Xml || Cs === kO.Xmlns) throw new Error(`reserved prefix '${Cs}'`);
        const ks = ss.prefix2ns.get(Cs);
        if (ks && ks !== ts) throw new Error(`prefix '${Cs}' already bound to a different namespace`);
        ss.ns2prefix.get(ts) || ss.ns2prefix.set(ts, Cs), ss.prefix2ns.set(Cs, ts)
      }
      _allocPrefix(ss) {
        let Cs = 1;
        for (;;) {
          const ts = "ns" + Cs++;
          if (!ss.prefix2ns.has(ts)) return ts
        }
      }
      _ensurePrefixDeclared(ss, Cs) {
        const ts = this._lookupPrefix(Cs);
        if (ts) return ts;
        if (ss.closed) throw new Error(`can not declare namespace after start tag closed for <${ss.name}>`);
        const ks = this._allocPrefix(ss);
        return this._writeAttStr(`${kO.Xmlns}:${ks}`, Cs), this._registerNamespace(ss, ks, Cs), ks
      }
      _closeOpenTagIfNeeded(ss) {
        ss.closed || (this._w.write(kO.CloseTag), ss.closed = !0)
      }
    }
    EO.Context = class {
      constructor(ss, Cs) {
        this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = ss, this.depth = Cs
      }
    };
    class PO {
      constructor() {
        this.count = 0, this._chunks = []
      }
      write() {
        for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
        if (0 === Cs.length) return this;
        const ks = Cs.join("");
        return this._chunks.push(ks), this.count += ks.length, this
      }
      toString() {
        return this._chunks.join("")
      }
      clear() {
        this._chunks = [], this.count = 0
      }
    }
    class OO {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._sink = ss, this._opts = Cs, this.count = 0, this._encoder = new TextEncoder, this._pending = "", this._pendingChars = 0
      }
      write() {
        for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
        if (0 === Cs.length) return this;
        const ks = Cs.join("");
        if (0 === ks.length) return this;
        this._pending += ks, this._pendingChars += ks.length;
        const os = this._opts.flushChars ?? 65536;
        return this._pendingChars >= os && this.flush(), this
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
    const zO = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02",
      hO = "http://schemas.microsoft.com/3dmanufacturing/trianglesets/2021/07";
    var pO, xO;
    ! function(ss) {
      ss.micron = "micron", ss.millimeter = "millimeter", ss.centimeter = "centimeter", ss.inch = "inch", ss.foot = "foot", ss.meter = "meter"
    }(pO || (pO = {})),
    function(ss) {
      ss.model = "model", ss.solidsupport = "solidsupport", ss.support = "support", ss.surface = "surface", ss.other = "other"
    }(xO || (xO = {}));
    const DO = "http://schemas.openxmlformats.org/package/2006/content-types",
      qO = "http://schemas.openxmlformats.org/package/2006/relationships";
    var fO;
    ! function(ss) {
      ss.Relationships = "application/vnd.openxmlformats-package.relationships+xml", ss.Model = "application/vnd.ms-package.3dmanufacturing-3dmodel+xml", ss.Materials = "application/vnd.ms-package.3dmanufacturing-material+xml", ss.Colors = "application/vnd.ms-package.3dmanufacturing-colors+xml", ss.Texture = "application/vnd.ms-package.3dmanufacturing-texture+xml", ss.Texture2D = "application/vnd.ms-package.3dmanufacturing-texture2d+xml", ss.Production = "application/vnd.ms-package.3dmanufacturing-production+xml", ss.Slice = "application/vnd.ms-package.3dmanufacturing-slice+xml", ss.BeamLattice = "application/vnd.ms-package.3dmanufacturing-beamlattice+xml", ss.SecureContent = "application/vnd.ms-package.3dmanufacturing-securecontent+xml", ss.Png = "image/png", ss.Jpeg = "image/jpeg", ss.Tiff = "image/tiff", ss.Xml = "application/xml"
    }(fO || (fO = {}));
    const HO = "_rels/",
      TO = "3D/",
      MO = "3dmodel.model",
      wO = ".rels",
      XO = "[Content_Types].xml";
    class AO {
      static IsKnown(ss) {
        return AO.Known.has(ss)
      }
      static IsThreeDimModel(ss) {
        return ss === AO.ThreeDimModel
      }
    }
    AO.ThreeDimModel = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel", AO.Thumbnail = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail", AO.PrintTicket = "http://schemas.microsoft.com/3dmanufacturing/2013/01/printticket", AO.MustPreserve = "http://schemas.openxmlformats.org/package/2006/relationships/mustpreserve", AO.Known = new Set([AO.ThreeDimModel, AO.Thumbnail, AO.PrintTicket, AO.MustPreserve]);
    let SO = (() => {
        let ss, Cs, ts = [gP({
            ns: DO,
            name: "Types"
          })],
          ks = [];
        Cs = class {
          constructor() {
            this.items = []
          }
        };
        return (0, ls.o)(Cs, "ThreeMfContentTypes"), (() => {
          const os = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ls.h)(null, ss = {
            value: Cs
          }, ts, {
            kind: "class",
            name: Cs.name,
            metadata: os
          }, null, ks), Cs = ss.value, os && Object.defineProperty(Cs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: os
          }), (0, ls.k)(Cs, ks)
        })(), Cs
      })(),
      uO = (() => {
        let ss, Cs, ts, ks, os = [gP({
            ns: DO,
            name: "Default"
          })],
          Es = [],
          Ps = [],
          Os = [],
          zs = [],
          hs = [];
        Cs = class {
          constructor(ss, Cs) {
            this.ext = (0, ls.k)(this, Ps, void 0), this.ct = ((0, ls.k)(this, Os), (0, ls.k)(this, zs, void 0)), (0, ls.k)(this, hs), this.ext = ss, this.ct = Cs
          }
        };
        return (0, ls.o)(Cs, "ThreeMfContentType"), (() => {
          const ps = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ts = [yP({
            name: {
              ns: DO,
              name: "Extension"
            }
          })], ks = [yP({
            name: {
              ns: DO,
              name: "ContentType"
            }
          })], (0, ls.h)(null, null, ts, {
            kind: "field",
            name: "ext",
            static: !1,
            private: !1,
            access: {
              has: ss => "ext" in ss,
              get: ss => ss.ext,
              set: (ss, Cs) => {
                ss.ext = Cs
              }
            },
            metadata: ps
          }, Ps, Os), (0, ls.h)(null, null, ks, {
            kind: "field",
            name: "ct",
            static: !1,
            private: !1,
            access: {
              has: ss => "ct" in ss,
              get: ss => ss.ct,
              set: (ss, Cs) => {
                ss.ct = Cs
              }
            },
            metadata: ps
          }, zs, hs), (0, ls.h)(null, ss = {
            value: Cs
          }, os, {
            kind: "class",
            name: Cs.name,
            metadata: ps
          }, null, Es), Cs = ss.value, ps && Object.defineProperty(Cs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ps
          }), (0, ls.k)(Cs, Es)
        })(), Cs
      })(),
      nO = (() => {
        let ss, Cs, ts = [gP({
            ns: qO,
            name: "Relationships"
          })],
          ks = [];
        Cs = class {
          constructor() {
            this.items = []
          }
        };
        return (0, ls.o)(Cs, "ThreeMfRelationships"), (() => {
          const os = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ls.h)(null, ss = {
            value: Cs
          }, ts, {
            kind: "class",
            name: Cs.name,
            metadata: os
          }, null, ks), Cs = ss.value, os && Object.defineProperty(Cs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: os
          }), (0, ls.k)(Cs, ks)
        })(), Cs
      })(),
      vO = (() => {
        let ss, Cs, ts, ks, os, Es = [gP({
            ns: qO,
            name: "Relationship"
          })],
          Ps = [],
          Os = [],
          zs = [],
          hs = [],
          ps = [],
          xs = [],
          Ds = [];
        Cs = class {
          constructor(ss, Cs, ts) {
            this.id = (0, ls.k)(this, Os, void 0), this.type = ((0, ls.k)(this, zs), (0, ls.k)(this, hs, void 0)), this.target = ((0, ls.k)(this, ps), (0, ls.k)(this, xs, void 0)), (0, ls.k)(this, Ds), this.id = ss, this.type = Cs, this.target = ts
          }
        };
        return (0, ls.o)(Cs, "ThreeMfRelationship"), (() => {
          const qs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ts = [yP({
            name: "Id"
          })], ks = [yP({
            name: "Type"
          })], os = [yP({
            name: "Target"
          })], (0, ls.h)(null, null, ts, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: ss => "id" in ss,
              get: ss => ss.id,
              set: (ss, Cs) => {
                ss.id = Cs
              }
            },
            metadata: qs
          }, Os, zs), (0, ls.h)(null, null, ks, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: ss => "type" in ss,
              get: ss => ss.type,
              set: (ss, Cs) => {
                ss.type = Cs
              }
            },
            metadata: qs
          }, hs, ps), (0, ls.h)(null, null, os, {
            kind: "field",
            name: "target",
            static: !1,
            private: !1,
            access: {
              has: ss => "target" in ss,
              get: ss => ss.target,
              set: (ss, Cs) => {
                ss.target = Cs
              }
            },
            metadata: qs
          }, xs, Ds), (0, ls.h)(null, ss = {
            value: Cs
          }, Es, {
            kind: "class",
            name: Cs.name,
            metadata: qs
          }, null, Ps), Cs = ss.value, qs && Object.defineProperty(Cs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: qs
          }), (0, ls.k)(Cs, Ps)
        })(), Cs
      })();
    class lO {
      constructor(ss, Cs, ts) {
        this.contentTypes = ss, this.relationships = Cs, this.model = ts
      }
    }
    class VO {
      static Zero() {
        return new VO([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
      }
      constructor(ss) {
        this.values = ss
      }
      toString() {
        return this.values.join(" ")
      }
    }
    class GO {
      constructor(ss) {
        this.o = ss, this._f = new NP(ss)
      }
      toString(ss) {
        return ss.values.map((ss => this._f.toString(ss))).join(" ")
      }
    }
    let aO = (() => {
        let ss, Cs, ts, ks, os, Es = [gP({
            ns: zO,
            name: "model"
          })],
          Ps = [],
          Os = [],
          zs = [],
          hs = [],
          ps = [],
          xs = [],
          Ds = [];
        Cs = class {
          constructor() {
            this.unit = (0, ls.k)(this, Os, pO.millimeter), this.requiredextensions = ((0, ls.k)(this, zs), (0, ls.k)(this, hs, void 0)), this.recommendedextensions = ((0, ls.k)(this, ps), (0, ls.k)(this, xs, void 0)), this.metadata = (0, ls.k)(this, Ds)
          }
        };
        return (0, ls.o)(Cs, "ThreeMfModel"), (() => {
          const qs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ts = [yP({
            name: "unit"
          })], ks = [yP({
            name: "requiredextensions"
          })], os = [yP({
            name: "recommendedextensions"
          })], (0, ls.h)(null, null, ts, {
            kind: "field",
            name: "unit",
            static: !1,
            private: !1,
            access: {
              has: ss => "unit" in ss,
              get: ss => ss.unit,
              set: (ss, Cs) => {
                ss.unit = Cs
              }
            },
            metadata: qs
          }, Os, zs), (0, ls.h)(null, null, ks, {
            kind: "field",
            name: "requiredextensions",
            static: !1,
            private: !1,
            access: {
              has: ss => "requiredextensions" in ss,
              get: ss => ss.requiredextensions,
              set: (ss, Cs) => {
                ss.requiredextensions = Cs
              }
            },
            metadata: qs
          }, hs, ps), (0, ls.h)(null, null, os, {
            kind: "field",
            name: "recommendedextensions",
            static: !1,
            private: !1,
            access: {
              has: ss => "recommendedextensions" in ss,
              get: ss => ss.recommendedextensions,
              set: (ss, Cs) => {
                ss.recommendedextensions = Cs
              }
            },
            metadata: qs
          }, xs, Ds), (0, ls.h)(null, ss = {
            value: Cs
          }, Es, {
            kind: "class",
            name: Cs.name,
            metadata: qs
          }, null, Ps), Cs = ss.value, qs && Object.defineProperty(Cs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: qs
          })
        })(), Cs.KnownMeta = ["Title", "Designer", "Description", "Copyright", "LicenseTerms", "Rating", "CreationDate", "ModificationDate", "Application"], (0, ls.k)(Cs, Ps), Cs
      })(),
      FO = (() => {
        let ss, Cs, ts, ks, os, Es = [gP({
            ns: zO,
            name: "meta"
          })],
          Ps = [],
          Os = [],
          zs = [],
          hs = [],
          ps = [],
          xs = [],
          Ds = [];
        Cs = class {
          constructor(ss, Cs, ts, ks) {
            this.name = (0, ls.k)(this, Os, void 0), this.preserve = ((0, ls.k)(this, zs), (0, ls.k)(this, hs, void 0)), this.type = ((0, ls.k)(this, ps), (0, ls.k)(this, xs, void 0)), this.value = (0, ls.k)(this, Ds), this.name = ss, this.value = Cs, this.preserve = ts, this.type = ks
          }
        };
        return (0, ls.o)(Cs, "ThreeMfMeta"), (() => {
          const qs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ts = [yP({
            name: "name"
          })], ks = [yP({
            name: "preserve"
          })], os = [yP({
            name: "type"
          })], (0, ls.h)(null, null, ts, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ss => "name" in ss,
              get: ss => ss.name,
              set: (ss, Cs) => {
                ss.name = Cs
              }
            },
            metadata: qs
          }, Os, zs), (0, ls.h)(null, null, ks, {
            kind: "field",
            name: "preserve",
            static: !1,
            private: !1,
            access: {
              has: ss => "preserve" in ss,
              get: ss => ss.preserve,
              set: (ss, Cs) => {
                ss.preserve = Cs
              }
            },
            metadata: qs
          }, hs, ps), (0, ls.h)(null, null, os, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: ss => "type" in ss,
              get: ss => ss.type,
              set: (ss, Cs) => {
                ss.type = Cs
              }
            },
            metadata: qs
          }, xs, Ds), (0, ls.h)(null, ss = {
            value: Cs
          }, Es, {
            kind: "class",
            name: Cs.name,
            metadata: qs
          }, null, Ps), Cs = ss.value, qs && Object.defineProperty(Cs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: qs
          }), (0, ls.k)(Cs, Ps)
        })(), Cs
      })(),
      BO = (() => {
        let ss, Cs, ts = [gP({
            ns: zO,
            name: "metadatagroup"
          })],
          ks = [];
        Cs = class {
          constructor() {
            this.metadata = []
          }
        };
        return (0, ls.o)(Cs, "ThreeMfMetadataGroup"), (() => {
          const os = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ls.h)(null, ss = {
            value: Cs
          }, ts, {
            kind: "class",
            name: Cs.name,
            metadata: os
          }, null, ks), Cs = ss.value, os && Object.defineProperty(Cs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: os
          }), (0, ls.k)(Cs, ks)
        })(), Cs
      })(),
      bO = (() => {
        let ss, Cs, ts = [gP({
            ns: zO,
            name: "resources"
          })],
          ks = [];
        Cs = class {
          constructor() {
            this.object = []
          }
        };
        return (0, ls.o)(Cs, "ThreeMfResources"), (() => {
          const os = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ls.h)(null, ss = {
            value: Cs
          }, ts, {
            kind: "class",
            name: Cs.name,
            metadata: os
          }, null, ks), Cs = ss.value, os && Object.defineProperty(Cs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: os
          }), (0, ls.k)(Cs, ks)
        })(), Cs
      })(),
      cO = (() => {
        let ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs = [gP({
            ns: zO,
            name: "object"
          })],
          ps = [],
          xs = [],
          Ds = [],
          qs = [],
          fs = [],
          Hs = [],
          Ts = [],
          Ms = [],
          ws = [],
          Xs = [],
          As = [],
          Ss = [],
          us = [],
          ns = [],
          vs = [];
        Cs = class {
          constructor(ss) {
            let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xO.model;
            this.id = (0, ls.k)(this, xs, void 0), this.type = ((0, ls.k)(this, Ds), (0, ls.k)(this, qs, void 0)), this.thumbnail = ((0, ls.k)(this, fs), (0, ls.k)(this, Hs, void 0)), this.partnumber = ((0, ls.k)(this, Ts), (0, ls.k)(this, Ms, void 0)), this.name = ((0, ls.k)(this, ws), (0, ls.k)(this, Xs, void 0)), this.pid = ((0, ls.k)(this, As), (0, ls.k)(this, Ss, void 0)), this.pindex = ((0, ls.k)(this, us), (0, ls.k)(this, ns, void 0)), this.metadatagroup = (0, ls.k)(this, vs), this.id = ss, this.type = Cs
          }
        };
        return (0, ls.o)(Cs, "ThreeMfObject"), (() => {
          const Vs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ts = [yP({
            name: "id"
          })], ks = [yP({
            name: "type"
          })], os = [yP({
            name: "thumbnail"
          })], Es = [yP({
            name: "partnumber"
          })], Ps = [yP({
            name: "name"
          })], Os = [yP({
            name: "pid"
          })], zs = [yP({
            name: "pindex"
          })], (0, ls.h)(null, null, ts, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: ss => "id" in ss,
              get: ss => ss.id,
              set: (ss, Cs) => {
                ss.id = Cs
              }
            },
            metadata: Vs
          }, xs, Ds), (0, ls.h)(null, null, ks, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: ss => "type" in ss,
              get: ss => ss.type,
              set: (ss, Cs) => {
                ss.type = Cs
              }
            },
            metadata: Vs
          }, qs, fs), (0, ls.h)(null, null, os, {
            kind: "field",
            name: "thumbnail",
            static: !1,
            private: !1,
            access: {
              has: ss => "thumbnail" in ss,
              get: ss => ss.thumbnail,
              set: (ss, Cs) => {
                ss.thumbnail = Cs
              }
            },
            metadata: Vs
          }, Hs, Ts), (0, ls.h)(null, null, Es, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: ss => "partnumber" in ss,
              get: ss => ss.partnumber,
              set: (ss, Cs) => {
                ss.partnumber = Cs
              }
            },
            metadata: Vs
          }, Ms, ws), (0, ls.h)(null, null, Ps, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ss => "name" in ss,
              get: ss => ss.name,
              set: (ss, Cs) => {
                ss.name = Cs
              }
            },
            metadata: Vs
          }, Xs, As), (0, ls.h)(null, null, Os, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: ss => "pid" in ss,
              get: ss => ss.pid,
              set: (ss, Cs) => {
                ss.pid = Cs
              }
            },
            metadata: Vs
          }, Ss, us), (0, ls.h)(null, null, zs, {
            kind: "field",
            name: "pindex",
            static: !1,
            private: !1,
            access: {
              has: ss => "pindex" in ss,
              get: ss => ss.pindex,
              set: (ss, Cs) => {
                ss.pindex = Cs
              }
            },
            metadata: Vs
          }, ns, vs), (0, ls.h)(null, ss = {
            value: Cs
          }, hs, {
            kind: "class",
            name: Cs.name,
            metadata: Vs
          }, null, ps), Cs = ss.value, Vs && Object.defineProperty(Cs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Vs
          }), (0, ls.k)(Cs, ps)
        })(), Cs
      })(),
      KO = (() => {
        let ss, Cs, ts = [gP({
            ns: zO,
            name: "mesh"
          })],
          ks = [];
        Cs = class {
          constructor(ss, Cs) {
            this.vertices = ss ?? new RO, this.triangles = Cs ?? new gO
          }
        };
        return (0, ls.o)(Cs, "ThreeMfMesh"), (() => {
          const os = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ls.h)(null, ss = {
            value: Cs
          }, ts, {
            kind: "class",
            name: Cs.name,
            metadata: os
          }, null, ks), Cs = ss.value, os && Object.defineProperty(Cs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: os
          }), (0, ls.k)(Cs, ks)
        })(), Cs
      })(),
      RO = (() => {
        let ss, Cs, ts = [gP({
            ns: zO,
            name: "vertices"
          })],
          ks = [];
        Cs = class {
          constructor() {
            this.vertex = []
          }
        };
        return (0, ls.o)(Cs, "ThreeMfVertices"), (() => {
          const os = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ls.h)(null, ss = {
            value: Cs
          }, ts, {
            kind: "class",
            name: Cs.name,
            metadata: os
          }, null, ks), Cs = ss.value, os && Object.defineProperty(Cs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: os
          }), (0, ls.k)(Cs, ks)
        })(), Cs
      })(),
      LO = (() => {
        let ss, Cs, ts, ks, os, Es = [gP({
            ns: zO,
            name: "vertex"
          })],
          Ps = [],
          Os = [],
          zs = [],
          hs = [],
          ps = [],
          xs = [],
          Ds = [];
        Cs = class {
          constructor() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
              Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
              ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.x = (0, ls.k)(this, Os, void 0), this.y = ((0, ls.k)(this, zs), (0, ls.k)(this, hs, void 0)), this.z = ((0, ls.k)(this, ps), (0, ls.k)(this, xs, void 0)), (0, ls.k)(this, Ds), this.x = ss, this.y = Cs, this.z = ts
          }
        };
        return (0, ls.o)(Cs, "ThreeMfVertex"), (() => {
          const qs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ts = [yP({
            name: "x"
          })], ks = [yP({
            name: "y"
          })], os = [yP({
            name: "z"
          })], (0, ls.h)(null, null, ts, {
            kind: "field",
            name: "x",
            static: !1,
            private: !1,
            access: {
              has: ss => "x" in ss,
              get: ss => ss.x,
              set: (ss, Cs) => {
                ss.x = Cs
              }
            },
            metadata: qs
          }, Os, zs), (0, ls.h)(null, null, ks, {
            kind: "field",
            name: "y",
            static: !1,
            private: !1,
            access: {
              has: ss => "y" in ss,
              get: ss => ss.y,
              set: (ss, Cs) => {
                ss.y = Cs
              }
            },
            metadata: qs
          }, hs, ps), (0, ls.h)(null, null, os, {
            kind: "field",
            name: "z",
            static: !1,
            private: !1,
            access: {
              has: ss => "z" in ss,
              get: ss => ss.z,
              set: (ss, Cs) => {
                ss.z = Cs
              }
            },
            metadata: qs
          }, xs, Ds), (0, ls.h)(null, ss = {
            value: Cs
          }, Es, {
            kind: "class",
            name: Cs.name,
            metadata: qs
          }, null, Ps), Cs = ss.value, qs && Object.defineProperty(Cs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: qs
          }), (0, ls.k)(Cs, Ps)
        })(), Cs
      })(),
      gO = (() => {
        let ss, Cs, ts = [gP({
            ns: zO,
            name: "triangles"
          })],
          ks = [];
        Cs = class {
          constructor() {
            this.triangle = []
          }
        };
        return (0, ls.o)(Cs, "ThreeMfTriangles"), (() => {
          const os = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ls.h)(null, ss = {
            value: Cs
          }, ts, {
            kind: "class",
            name: Cs.name,
            metadata: os
          }, null, ks), Cs = ss.value, os && Object.defineProperty(Cs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: os
          }), (0, ls.k)(Cs, ks)
        })(), Cs
      })(),
      UO = (() => {
        let ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs = [gP({
            ns: zO,
            name: "triangle"
          })],
          ps = [],
          xs = [],
          Ds = [],
          qs = [],
          fs = [],
          Hs = [],
          Ts = [],
          Ms = [],
          ws = [],
          Xs = [],
          As = [],
          Ss = [],
          us = [],
          ns = [],
          vs = [];
        Cs = class {
          constructor(ss, Cs, ts) {
            this.v1 = (0, ls.k)(this, xs, void 0), this.v2 = ((0, ls.k)(this, Ds), (0, ls.k)(this, qs, void 0)), this.v3 = ((0, ls.k)(this, fs), (0, ls.k)(this, Hs, void 0)), this.p1 = ((0, ls.k)(this, Ts), (0, ls.k)(this, Ms, void 0)), this.p2 = ((0, ls.k)(this, ws), (0, ls.k)(this, Xs, void 0)), this.p3 = ((0, ls.k)(this, As), (0, ls.k)(this, Ss, void 0)), this.pid = ((0, ls.k)(this, us), (0, ls.k)(this, ns, void 0)), (0, ls.k)(this, vs), this.v1 = ss, this.v2 = Cs, this.v3 = ts
          }
        };
        return (0, ls.o)(Cs, "ThreeMfTriangle"), (() => {
          const Vs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ts = [yP({
            name: "v1"
          })], ks = [yP({
            name: "v2"
          })], os = [yP({
            name: "v3"
          })], Es = [yP({
            name: "p1"
          })], Ps = [yP({
            name: "p2"
          })], Os = [yP({
            name: "p3"
          })], zs = [yP({
            name: "pid"
          })], (0, ls.h)(null, null, ts, {
            kind: "field",
            name: "v1",
            static: !1,
            private: !1,
            access: {
              has: ss => "v1" in ss,
              get: ss => ss.v1,
              set: (ss, Cs) => {
                ss.v1 = Cs
              }
            },
            metadata: Vs
          }, xs, Ds), (0, ls.h)(null, null, ks, {
            kind: "field",
            name: "v2",
            static: !1,
            private: !1,
            access: {
              has: ss => "v2" in ss,
              get: ss => ss.v2,
              set: (ss, Cs) => {
                ss.v2 = Cs
              }
            },
            metadata: Vs
          }, qs, fs), (0, ls.h)(null, null, os, {
            kind: "field",
            name: "v3",
            static: !1,
            private: !1,
            access: {
              has: ss => "v3" in ss,
              get: ss => ss.v3,
              set: (ss, Cs) => {
                ss.v3 = Cs
              }
            },
            metadata: Vs
          }, Hs, Ts), (0, ls.h)(null, null, Es, {
            kind: "field",
            name: "p1",
            static: !1,
            private: !1,
            access: {
              has: ss => "p1" in ss,
              get: ss => ss.p1,
              set: (ss, Cs) => {
                ss.p1 = Cs
              }
            },
            metadata: Vs
          }, Ms, ws), (0, ls.h)(null, null, Ps, {
            kind: "field",
            name: "p2",
            static: !1,
            private: !1,
            access: {
              has: ss => "p2" in ss,
              get: ss => ss.p2,
              set: (ss, Cs) => {
                ss.p2 = Cs
              }
            },
            metadata: Vs
          }, Xs, As), (0, ls.h)(null, null, Os, {
            kind: "field",
            name: "p3",
            static: !1,
            private: !1,
            access: {
              has: ss => "p3" in ss,
              get: ss => ss.p3,
              set: (ss, Cs) => {
                ss.p3 = Cs
              }
            },
            metadata: Vs
          }, Ss, us), (0, ls.h)(null, null, zs, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: ss => "pid" in ss,
              get: ss => ss.pid,
              set: (ss, Cs) => {
                ss.pid = Cs
              }
            },
            metadata: Vs
          }, ns, vs), (0, ls.h)(null, ss = {
            value: Cs
          }, hs, {
            kind: "class",
            name: Cs.name,
            metadata: Vs
          }, null, ps), Cs = ss.value, Vs && Object.defineProperty(Cs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Vs
          }), (0, ls.k)(Cs, ps)
        })(), Cs
      })(),
      yO = (() => {
        let ss, Cs, ts = [gP({
            ns: zO,
            name: "components"
          })],
          ks = [];
        Cs = class {
          constructor() {
            this.component = []
          }
        };
        return (0, ls.o)(Cs, "ThreeMfComponents"), (() => {
          const os = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ls.h)(null, ss = {
            value: Cs
          }, ts, {
            kind: "class",
            name: Cs.name,
            metadata: os
          }, null, ks), Cs = ss.value, os && Object.defineProperty(Cs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: os
          }), (0, ls.k)(Cs, ks)
        })(), Cs
      })(),
      WO = (() => {
        let ss, Cs, ts, ks, os = [gP({
            ns: zO,
            name: "component"
          })],
          Es = [],
          Ps = [],
          Os = [],
          zs = [],
          hs = [];
        Cs = class {
          constructor(ss, Cs) {
            this.objectid = (0, ls.k)(this, Ps, void 0), this.transform = ((0, ls.k)(this, Os), (0, ls.k)(this, zs, void 0)), (0, ls.k)(this, hs), this.objectid = ss, this.transform = Cs
          }
        };
        return (0, ls.o)(Cs, "ThreeMfComponent"), (() => {
          const ps = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ts = [yP({
            name: "objectid"
          })], ks = [yP({
            name: "transform",
            formatter: GO
          })], (0, ls.h)(null, null, ts, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: ss => "objectid" in ss,
              get: ss => ss.objectid,
              set: (ss, Cs) => {
                ss.objectid = Cs
              }
            },
            metadata: ps
          }, Ps, Os), (0, ls.h)(null, null, ks, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: ss => "transform" in ss,
              get: ss => ss.transform,
              set: (ss, Cs) => {
                ss.transform = Cs
              }
            },
            metadata: ps
          }, zs, hs), (0, ls.h)(null, ss = {
            value: Cs
          }, os, {
            kind: "class",
            name: Cs.name,
            metadata: ps
          }, null, Es), Cs = ss.value, ps && Object.defineProperty(Cs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ps
          }), (0, ls.k)(Cs, Es)
        })(), Cs
      })(),
      iO = (() => {
        let ss, Cs, ts, ks = [gP({
            ns: zO,
            name: "basematerials"
          })],
          os = [],
          Es = [],
          Ps = [];
        Cs = class {
          constructor(ss) {
            this.id = (0, ls.k)(this, Es, void 0), this.base = ((0, ls.k)(this, Ps), []), this.id = ss
          }
        };
        return (0, ls.o)(Cs, "ThreeMfBaseMaterials"), (() => {
          const Os = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ts = [yP({
            name: "id"
          })], (0, ls.h)(null, null, ts, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: ss => "id" in ss,
              get: ss => ss.id,
              set: (ss, Cs) => {
                ss.id = Cs
              }
            },
            metadata: Os
          }, Es, Ps), (0, ls.h)(null, ss = {
            value: Cs
          }, ks, {
            kind: "class",
            name: Cs.name,
            metadata: Os
          }, null, os), Cs = ss.value, Os && Object.defineProperty(Cs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Os
          }), (0, ls.k)(Cs, os)
        })(), Cs
      })(),
      rO = (() => {
        let ss, Cs, ts, ks, os = [gP({
            ns: zO,
            name: "base"
          })],
          Es = [],
          Ps = [],
          Os = [],
          zs = [],
          hs = [];
        Cs = class {
          constructor(ss, Cs) {
            this.name = (0, ls.k)(this, Ps, void 0), this.displaycolor = ((0, ls.k)(this, Os), (0, ls.k)(this, zs, void 0)), (0, ls.k)(this, hs), this.name = ss, this.displaycolor = Cs
          }
        };
        return (0, ls.o)(Cs, "ThreeMfBase"), (() => {
          const ps = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ts = [yP({
            name: "name"
          })], ks = [yP({
            name: "displaycolor"
          })], (0, ls.h)(null, null, ts, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ss => "name" in ss,
              get: ss => ss.name,
              set: (ss, Cs) => {
                ss.name = Cs
              }
            },
            metadata: ps
          }, Ps, Os), (0, ls.h)(null, null, ks, {
            kind: "field",
            name: "displaycolor",
            static: !1,
            private: !1,
            access: {
              has: ss => "displaycolor" in ss,
              get: ss => ss.displaycolor,
              set: (ss, Cs) => {
                ss.displaycolor = Cs
              }
            },
            metadata: ps
          }, zs, hs), (0, ls.h)(null, ss = {
            value: Cs
          }, os, {
            kind: "class",
            name: Cs.name,
            metadata: ps
          }, null, Es), Cs = ss.value, ps && Object.defineProperty(Cs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ps
          }), (0, ls.k)(Cs, Es)
        })(), Cs
      })(),
      ZO = (() => {
        let ss, Cs, ts = [gP({
            ns: zO,
            name: "build"
          })],
          ks = [];
        Cs = class {
          constructor() {
            this.item = []
          }
        };
        return (0, ls.o)(Cs, "ThreeMfBuild"), (() => {
          const os = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ls.h)(null, ss = {
            value: Cs
          }, ts, {
            kind: "class",
            name: Cs.name,
            metadata: os
          }, null, ks), Cs = ss.value, os && Object.defineProperty(Cs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: os
          }), (0, ls.k)(Cs, ks)
        })(), Cs
      })(),
      QO = (() => {
        let ss, Cs, ts, ks, os, Es = [gP({
            ns: zO,
            name: "item"
          })],
          Ps = [],
          Os = [],
          zs = [],
          hs = [],
          ps = [],
          xs = [],
          Ds = [];
        Cs = class {
          constructor(ss, Cs, ts) {
            this.objectid = (0, ls.k)(this, Os, void 0), this.transform = ((0, ls.k)(this, zs), (0, ls.k)(this, hs, void 0)), this.partnumber = ((0, ls.k)(this, ps), (0, ls.k)(this, xs, void 0)), this.metadatagroup = (0, ls.k)(this, Ds), this.objectid = ss, this.transform = Cs, this.partnumber = ts
          }
        };
        return (0, ls.o)(Cs, "ThreeMfItem"), (() => {
          const qs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ts = [yP({
            name: "objectid"
          })], ks = [yP({
            name: "transform",
            formatter: GO
          })], os = [yP({
            name: "partnumber"
          })], (0, ls.h)(null, null, ts, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: ss => "objectid" in ss,
              get: ss => ss.objectid,
              set: (ss, Cs) => {
                ss.objectid = Cs
              }
            },
            metadata: qs
          }, Os, zs), (0, ls.h)(null, null, ks, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: ss => "transform" in ss,
              get: ss => ss.transform,
              set: (ss, Cs) => {
                ss.transform = Cs
              }
            },
            metadata: qs
          }, hs, ps), (0, ls.h)(null, null, os, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: ss => "partnumber" in ss,
              get: ss => ss.partnumber,
              set: (ss, Cs) => {
                ss.partnumber = Cs
              }
            },
            metadata: qs
          }, xs, Ds), (0, ls.h)(null, ss = {
            value: Cs
          }, Es, {
            kind: "class",
            name: Cs.name,
            metadata: qs
          }, null, Ps), Cs = ss.value, qs && Object.defineProperty(Cs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: qs
          }), (0, ls.k)(Cs, Ps)
        })(), Cs
      })();
    class JO {
      constructor(ss, Cs) {
        this._object = new cO(ss, Cs)
      }
      withName(ss) {
        return this._object.name = ss, this
      }
      withThumbnail(ss) {
        return this._object.thumbnail = ss, this
      }
      withProperty(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._object.pid = ss, this._object.id = Cs, this
      }
      build() {
        return this._object
      }
      reset(ss, Cs) {
        this._object = new cO(ss, Cs)
      }
    }
    class IO extends JO {
      constructor(ss) {
        super(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xO.model), this._object.content = new yO
      }
      withComponent(ss, Cs) {
        return this._object.content.component.push(new WO(ss, Cs)), this
      }
    }
    class YO extends JO {
      constructor(ss) {
        super(ss, xO.model)
      }
      withPostProcessHandlers(ss, Cs) {
        return this._vh = ss, this._th = Cs, this
      }
      withData(ss) {
        return this._object.content = this._buildMesh(ss), this
      }
      withMaterial(ss, Cs) {
        return this._object.pid = ss, this._object.pindex = Cs, this
      }
      _buildMesh(ss) {
        const Cs = this._buildVertices(ss.positions),
          ts = this._buildTriangle(ss.indices);
        return new KO(Cs, ts)
      }
      _buildVertices(ss) {
        const Cs = new RO;
        if (ss)
          for (let ts = 0; ts < ss.length;) {
            const ks = ss[ts++],
              os = ss[ts++],
              Es = ss[ts++];
            let Ps = new LO(ks, os, Es);
            this._vh && (Ps = this._vh(Ps)), Cs.vertex.push(Ps)
          }
        return Cs
      }
      _buildTriangle(ss) {
        const Cs = new gO;
        if (ss)
          for (let ts = 0; ts < ss.length;) {
            const ks = ss[ts++],
              os = ss[ts++],
              Es = ss[ts++];
            let Ps = new UO(ks, os, Es);
            this._th && (Ps = this._th(Ps)), Cs.triangle.push(Ps)
          }
        return Cs
      }
    }
    class dO {
      constructor(ss) {
        this._m = new iO(ss)
      }
      withColor(ss, Cs) {
        this._m.base = this._m.base ?? [];
        let ts = this._m.base.find((Cs => Cs.name.toLowerCase() === ss.toLowerCase()));
        return ts ? (ts.displaycolor = this._rgbaToHex(Cs), this) : (ts = new rO(ss, this._rgbaToHex(Cs)), this._m.base.push(ts), this)
      }
      build() {
        return this._m
      }
      _rgbaToHex(ss) {
        const Cs = ss => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(ss, 1 / 2.2)))),
          ts = Cs(ss.r).toString(16).padStart(2, "0").toUpperCase(),
          ks = Cs(ss.g).toString(16).padStart(2, "0").toUpperCase(),
          os = Cs(ss.b).toString(16).padStart(2, "0").toUpperCase();
        if ("number" === typeof ss.a) {
          return `#${ts}${ks}${os}${Math.round(Math.min(255,Math.max(0,255*ss.a))).toString(16).padStart(2,"0").toUpperCase()}`
        }
        return `#${ts}${ks}${os}`
      }
    }
    class eO {
      constructor() {
        this._model = new aO, this._objects = new Map
      }
      withMetaData(ss, Cs, ts, ks) {
        return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new FO(ss, Cs, ts, ks)), this
      }
      withMaterial(ss) {
        return ss instanceof dO && (ss = ss.build()), ss && (this._model.resources = this._model.resources ?? new bO, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(ss)), this
      }
      withMesh(ss) {
        return ss instanceof YO && (ss = ss.build()), this._model.resources = this._model.resources ?? new bO, this._model.resources.object.push(ss), this
      }
      withComponents(ss) {
        return ss instanceof IO && (ss = ss.build()), this._model.resources = this._model.resources ?? new bO, this._model.resources.object.push(ss), this
      }
      withBuild(ss, Cs, ts) {
        return this._model.build = this._model.build ?? new ZO, this._model.build.item?.push(new QO(ss, Cs, ts)), this
      }
      withUnit(ss) {
        return this._model.unit = ss, this
      }
      reset() {
        return this._model = new aO, this._objects = new Map, this
      }
      build() {
        if (!this._model.resources?.object?.length) throw new Error("Invalid state: resources MUST be defined ");
        if (!this._model.build?.item?.length) throw new Error("Invalid state: Build MUST be defined ");
        return this._model
      }
    }
    eO.KnownMetaSet = new Set(aO.KnownMeta.map((ss => ss.toLowerCase())));
    class NO {
      withContentType(ss) {
        this._cts || (this._cts = new SO);
        const Cs = this._cts.items;
        return Cs.some((Cs => Cs.ext === ss.ext && Cs.ct === ss.ct)) || Cs.push(ss), this
      }
      withRelationship(ss) {
        this._rs || (this._rs = new nO);
        const Cs = this._rs.items;
        return Cs.some((Cs => Cs.id === ss.id)) || Cs.push(ss), this.withContentType(new uO("rels", fO.Relationships)), this
      }
      withModel(ss) {
        return ss instanceof eO && (ss = ss.build()), this._m = ss, this.withContentType(new uO("model", fO.Model)), this
      }
      build() {
        if (!this._m) throw new Error("Invalid state: you Must provide at least a model.");
        const ss = `${TO}${MO}`;
        if (!this._rs) {
          const Cs = `/${ss}`;
          this.withRelationship(new vO("rel0", AO.ThreeDimModel, Cs))
        }
        return new lO(this._cts, this._rs, this._m)
      }
    }
    class mO {
      constructor(ss) {
        this._o = ss
      }
      get options() {
        return this._o
      }
      async serializeAsync(ss) {
        const Cs = await this.ensureZipLibReadyAsync();
        if (!Cs) return;
        const ts = Cs.Zip,
          ks = Cs.ZipDeflate;
        if (!ts || !ks) throw new Error("fflate Zip / ZipDeflate not available");
        const os = function(ss, Cs, ts) {
          const os = new ks(Cs, {
            level: 6
          });
          ss.add(os);
          const Es = function(ss) {
              return {
                push: (Cs, ts) => ss.push(Cs, ts)
              }
            }(os),
            Ps = new OO(Es),
            Os = new EO(Ps).dec("1.0", "UTF-8");
          new tO(Os).serialize(ts), Ps.finish()
        };
        for (var Es = arguments.length, Ps = new Array(Es > 1 ? Es - 1 : 0), Os = 1; Os < Es; Os++) Ps[Os - 1] = arguments[Os];
        const zs = this.toDocument(...Ps);
        if (!zs) return;
        const hs = new ts(ss);
        os(hs, XO, zs.contentTypes), os(hs, `${HO}${wO}`, zs.relationships), os(hs, `${TO}${MO}`, zs.model), hs.end()
      }
      toDocument() {
        const ss = (new eO).withUnit(this._o?.unit ?? pO.millimeter);
        if (this.options.metadata)
          for (const os in this.options.metadata) ss.withMetaData(os, this.options.metadata[os]);
        for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
        return (new NO).withModel(this.toModel(ss, ...ts)).build()
      }
    }
    class jO {
      static async SerializeToMemoryAsync(ss) {
        const Cs = new Array;
        let ts = 0;
        for (var ks = arguments.length, os = new Array(ks > 1 ? ks - 1 : 0), Es = 1; Es < ks; Es++) os[Es - 1] = arguments[Es];
        if (await ss.serializeAsync((function(ss, ks, os) {
            Cs.push(ks), ts += ks.length
          }), ...os), !ts) return;
        const Ps = new Uint8Array(ts);
        let Os = 0;
        for (const zs of Cs) Ps.set(zs, Os), Os += zs.length;
        return Ps
      }
    }
    class sz {}
    sz.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class Cz {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._from = ss, this._to = Cs, this._step = ts, this._i = ss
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
    class tz extends mO {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super({
          ...tz.DefaultOptions,
          ...ss
        })
      }
      toModel(ss) {
        for (var Cs = arguments.length, ts = new Array(Cs > 1 ? Cs - 1 : 0), ks = 1; ks < Cs; ks++) ts[ks - 1] = arguments[ks];
        ts = ts.filter((ss => ss instanceof qk.b || ss instanceof qs.d));
        const os = new Cz,
          Es = ss,
          Ps = new Map,
          Os = this.options.exportInstances ? [] : null;
        for (let zs = 0; zs < ts.length; zs++) {
          const ss = ts[zs];
          if (ss instanceof qs.d) {
            Os?.push(ss);
            continue
          }
          const Cs = ss.name || `mesh${zs}`,
            ks = ss.getWorldMatrix(),
            hs = this._handleBabylonTo3mfMatrixTransformToRef(ks, VO.Zero()),
            ps = ss.sK;
          if (void 0 === ps) continue;
          const xs = 1 == ps.length;
          for (let ts = 0; ts < ps.length; ts++) {
            const ks = ps[ts],
              Os = this._extractSubMesh(ss, ks);
            if (Os) {
              const ss = xs ? `${Cs}` : `${Cs}_${ts}`,
                zs = new YO(os.next()).withData(Os).withName(ss).build();
              Es.withMesh(zs), Es.withBuild(zs.id, hs), Ps.set(ks, zs)
            }
          }
        }
        if (Os && Os.length) {
          const ss = this._groupBy(Os, (ss => ss.jps));
          for (const [Cs, ts] of Array.from(ss.entries()))
            if (ts && ts.length)
              for (let ss = 0; ss < ts.length; ss++) {
                const ks = ts[ss].getWorldMatrix(),
                  os = Cs.sK;
                for (let ss = 0; ss < os.length; ss++) {
                  const Cs = os[ss],
                    ts = Ps.get(Cs);
                  ts && Es.withBuild(ts.id, this._handleBabylonTo3mfMatrixTransformToRef(ks, VO.Zero()))
                }
              }
        }
        return Es.build()
      }
      async ensureZipLibReadyAsync() {
        return this._fflateReadyPromise || (this._fflateReadyPromise = (async () => {
          const ss = globalThis;
          return ss.fflate || await os.Tools.LoadScriptAsync(sz.FFLATEUrl), ss.fflate
        })()), await this._fflateReadyPromise
      }
      _extractSubMesh(ss, Cs) {
        const ts = ss.DOs();
        if (!ts) return;
        const ks = ss.getVerticesData(tz._PositionKind);
        if (!ks) return;
        if (0 == Cs.indexStart && Cs.indexCount == ts.length) return {
          positions: ks,
          indices: ts
        };
        const os = Cs.indexStart,
          Es = new Map,
          Ps = [],
          Os = new Uint32Array(Cs.indexCount);
        for (let zs = 0; zs < Cs.indexCount; zs++) {
          const ss = ts[os + zs];
          let Cs = Es.get(ss);
          if (void 0 === Cs) {
            Cs = Es.size, Es.set(ss, Cs);
            const ts = 3 * ss;
            Ps.push(ks[ts], ks[ts + 1], ks[ts + 2])
          }
          Os[zs] = Cs
        }
        return {
          positions: new Float32Array(Ps),
          indices: Os
        }
      }
      _groupBy(ss, Cs) {
        const ts = new Map;
        for (const ks of ss) {
          const ss = Cs(ks),
            os = ts.get(ss);
          os ? os.push(ks) : ts.set(ss, [ks])
        }
        return ts
      }
      _handleBabylonTo3mfMatrixTransformToRef(ss, Cs) {
        const ts = ss.multiplyToRef(tz._R_BJS_TO_3MF, Us.b.Zero()).m;
        return Cs.values = [ts[0], ts[1], ts[2], ts[4], ts[5], ts[6], ts[8], ts[9], ts[10], ts[12], ts[13], ts[14]], Cs
      }
    }
    tz.DefaultOptions = {
      unit: pO.meter,
      exportInstances: !1
    }, tz._PositionKind = "position", tz._R_BJS_TO_3MF = Us.b.RotationX(Math.PI / 2).multiply(Us.b.Scaling(1, -1, 1))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);