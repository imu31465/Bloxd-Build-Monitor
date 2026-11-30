export const id = 270;
export const ids = [270, 275];
export const modules = {
  54692: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ks
    });
    var Ts = fs(54620),
      ws = fs(42393);
    let Ds = !1;

    function Ks() {
      Ds || (Ds = !0, ws.d.prototype._sphericalPolynomialTargetSize = 0, ws.d.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(ws.d.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Ts.e.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((ss => {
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
  39164: (ss, Qs, fs) => {
    fs.d(Qs, {
      Color3: () => Ts.d,
      e: () => Ts.e
    });
    var Ts = fs(39168);
    (0, Ts.h)()
  },
  39764: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws
    });
    var Ts = fs(39771);
    class ws {
      static GetPlanes(ss) {
        const Qs = [];
        for (let fs = 0; fs < 6; fs++) Qs.push(new Ts.c(0, 0, 0, 0));
        return ws.GetPlanesToRef(ss, Qs), Qs
      }
      static GetNearPlaneToRef(ss, Qs) {
        const fs = ss.m;
        Qs.normal.x = fs[3] + fs[2], Qs.normal.y = fs[7] + fs[6], Qs.normal.z = fs[11] + fs[10], Qs.d = fs[15] + fs[14], Qs.normalize()
      }
      static GetFarPlaneToRef(ss, Qs) {
        const fs = ss.m;
        Qs.normal.x = fs[3] - fs[2], Qs.normal.y = fs[7] - fs[6], Qs.normal.z = fs[11] - fs[10], Qs.d = fs[15] - fs[14], Qs.normalize()
      }
      static GetLeftPlaneToRef(ss, Qs) {
        const fs = ss.m;
        Qs.normal.x = fs[3] + fs[0], Qs.normal.y = fs[7] + fs[4], Qs.normal.z = fs[11] + fs[8], Qs.d = fs[15] + fs[12], Qs.normalize()
      }
      static GetRightPlaneToRef(ss, Qs) {
        const fs = ss.m;
        Qs.normal.x = fs[3] - fs[0], Qs.normal.y = fs[7] - fs[4], Qs.normal.z = fs[11] - fs[8], Qs.d = fs[15] - fs[12], Qs.normalize()
      }
      static GetTopPlaneToRef(ss, Qs) {
        const fs = ss.m;
        Qs.normal.x = fs[3] - fs[1], Qs.normal.y = fs[7] - fs[5], Qs.normal.z = fs[11] - fs[9], Qs.d = fs[15] - fs[13], Qs.normalize()
      }
      static GetBottomPlaneToRef(ss, Qs) {
        const fs = ss.m;
        Qs.normal.x = fs[3] + fs[1], Qs.normal.y = fs[7] + fs[5], Qs.normal.z = fs[11] + fs[9], Qs.d = fs[15] + fs[13], Qs.normalize()
      }
      static GetPlanesToRef(ss, Qs) {
        ws.GetNearPlaneToRef(ss, Qs[0]), ws.GetFarPlaneToRef(ss, Qs[1]), ws.GetLeftPlaneToRef(ss, Qs[2]), ws.GetRightPlaneToRef(ss, Qs[3]), ws.GetTopPlaneToRef(ss, Qs[4]), ws.GetBottomPlaneToRef(ss, Qs[5])
      }
      static IsPointInFrustum(ss, Qs) {
        for (let fs = 0; fs < 6; fs++)
          if (Qs[fs].dotCoordinate(ss) < 0) return !1;
        return !0
      }
    }
  },
  39771: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws
    });
    var Ts = fs(39049);
    class ws {
      constructor(ss, Qs, fs, ws) {
        this.normal = new Ts.m(ss, Qs, fs), this.d = ws
      }
      aDs() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new ws(this.normal.x, this.normal.y, this.normal.z, this.d)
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
        let Qs = 0;
        return 0 !== ss && (Qs = 1 / ss), this.normal.x *= Qs, this.normal.y *= Qs, this.normal.z *= Qs, this.d *= Qs, this
      }
      transform(ss) {
        const Qs = ws._TmpMatrix;
        ss.invertToRef(Qs);
        const fs = Qs.m,
          Ts = this.normal.x,
          Ds = this.normal.y,
          Ks = this.normal.z,
          ls = this.d,
          Fs = Ts * fs[0] + Ds * fs[1] + Ks * fs[2] + ls * fs[3],
          vs = Ts * fs[4] + Ds * fs[5] + Ks * fs[6] + ls * fs[7],
          Us = Ts * fs[8] + Ds * fs[9] + Ks * fs[10] + ls * fs[11],
          Hs = Ts * fs[12] + Ds * fs[13] + Ks * fs[14] + ls * fs[15];
        return new ws(Fs, vs, Us, Hs)
      }
      dotCoordinate(ss) {
        return this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z + this.d
      }
      copyFromPoints(ss, Qs, fs) {
        const Ts = Qs.x - ss.x,
          ws = Qs.y - ss.y,
          Ds = Qs.z - ss.z,
          Ks = fs.x - ss.x,
          ls = fs.y - ss.y,
          Fs = fs.z - ss.z,
          vs = ws * Fs - Ds * ls,
          Us = Ds * Ks - Ts * Fs,
          Hs = Ts * ls - ws * Ks,
          as = Math.sqrt(vs * vs + Us * Us + Hs * Hs);
        let Bs;
        return Bs = 0 !== as ? 1 / as : 0, this.normal.x = vs * Bs, this.normal.y = Us * Bs, this.normal.z = Hs * Bs, this.d = -(this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z), this
      }
      isFrontFacingTo(ss, Qs) {
        return Ts.m.Dot(this.normal, ss) <= Qs
      }
      signedDistanceTo(ss) {
        return Ts.m.Dot(ss, this.normal) + this.d
      }
      static FromArray(ss) {
        return new ws(ss[0], ss[1], ss[2], ss[3])
      }
      static FromPoints(ss, Qs, fs) {
        const Ts = new ws(0, 0, 0, 0);
        return Ts.copyFromPoints(ss, Qs, fs), Ts
      }
      static FromPositionAndNormal(ss, Qs) {
        const fs = new ws(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(ss, Qs, fs)
      }
      static FromPositionAndNormalToRef(ss, Qs, fs) {
        return fs.normal.RJ(Qs), fs.normal.normalize(), fs.d = -ss.dot(fs.normal), fs
      }
      static SignedDistanceToPlaneFromPositionAndNormal(ss, Qs, fs) {
        const ws = -(Qs.x * ss.x + Qs.y * ss.y + Qs.z * ss.z);
        return Ts.m.Dot(fs, Qs) + ws
      }
    }
    ws._TmpMatrix = Ts.c.Identity()
  },
  39044: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      Matrix: () => Ts.c,
      Quaternion: () => Ts.d,
      RegisterMathVector: () => Ts.g,
      TmpVectors: () => Ts.i,
      Vector2: () => Ts.k,
      rO: () => Ts.m,
      Vector4: () => Ts.n
    });
    var Ts = fs(39049);
    (0, Ts.g)()
  },
  40111: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts
    });
    class Ts {
      constructor(ss, Qs, fs, Ts) {
        this.x = ss, this.y = Qs, this.width = fs, this.height = Ts
      }
      toGlobal(ss, Qs) {
        return new Ts(this.x * ss, this.y * Qs, this.width * ss, this.height * Qs)
      }
      toGlobalToRef(ss, Qs, fs) {
        return fs.x = this.x * ss, fs.y = this.y * Qs, fs.width = this.width * ss, fs.height = this.height * Qs, this
      }
      clone() {
        return new Ts(this.x, this.y, this.width, this.height)
      }
    }
  },
  54620: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => vs
    });
    var Ts = fs(39049),
      ws = fs(39085),
      Ds = fs(42385),
      Ks = fs(39054),
      ls = fs(39168);
    class Fs {
      constructor(ss, Qs, fs, Ts) {
        this.name = ss, this.worldAxisForNormal = Qs, this.worldAxisForFileX = fs, this.worldAxisForFileY = Ts
      }
    }
    class vs {
      static _NearestPow2Floor(ss) {
        return ss <= 1 ? 1 : 1 << Math.floor(Math.log2(ss))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(ss) {
        if (!ss.isCube) return null;
        ss.Rm()?.tO().flushFramebuffer();
        const Qs = ss.getSize().width,
          fs = ss._sphericalPolynomialTargetSize,
          Ts = fs > 0 ? this._NearestPow2Floor(fs) : 0,
          ws = !ss.noMipmap && !0 === ss._texture?.generateMipMaps,
          Ds = Ts > 0 && Ts < Qs && ws,
          Ks = Ds ? Math.max(0, Math.round(Math.log2(Qs / Ts))) : 0,
          ls = Ds ? Math.max(1, Math.floor(Qs / Math.pow(2, Ks))) : Qs,
          Fs = ss.readPixels(0, Ks, void 0, !1),
          vs = ss.readPixels(1, Ks, void 0, !1);
        let Us, Hs;
        ss.isRenderTarget ? (Us = ss.readPixels(3, Ks, void 0, !1), Hs = ss.readPixels(2, Ks, void 0, !1)) : (Us = ss.readPixels(2, Ks, void 0, !1), Hs = ss.readPixels(3, Ks, void 0, !1));
        const as = ss.readPixels(4, Ks, void 0, !1),
          Bs = ss.readPixels(5, Ks, void 0, !1),
          Os = ss.gammaSpace,
          As = Ts > 0 && Ts < Qs && !Ds;
        return new Promise((ss => {
          Promise.all([vs, Fs, Us, Hs, as, Bs]).then((fs => {
            let [ws, Ds, Ks, Fs, vs, Us] = fs, Hs = ls;
            if (As) {
              const ss = 4;
              ws = this._DownsampleFace(ws, Qs, Ts, ss), Ds = this._DownsampleFace(Ds, Qs, Ts, ss), Ks = this._DownsampleFace(Ks, Qs, Ts, ss), Fs = this._DownsampleFace(Fs, Qs, Ts, ss), vs = this._DownsampleFace(vs, Qs, Ts, ss), Us = this._DownsampleFace(Us, Qs, Ts, ss), Hs = Ts
            }
            const as = {
              size: Hs,
              right: Ds,
              left: ws,
              up: Ks,
              down: Fs,
              front: vs,
              back: Us,
              format: 5,
              type: ws instanceof Float32Array ? 1 : 0,
              gammaSpace: Os
            };
            ss(this.ConvertCubeMapToSphericalPolynomial(as))
          }))
        }))
      }
      static _AreaElement(ss, Qs) {
        return Math.atan2(ss * Qs, Math.sqrt(ss * ss + Qs * Qs + 1))
      }
      static _DownsampleFace(ss, Qs, fs, Ts) {
        const ws = ss instanceof Float32Array ? ss : Float32Array.from(ss),
          Ds = fs * fs * Ts,
          Ks = new Float32Array(Ds),
          ls = Qs / fs,
          Fs = 1 / (ls * ls);
        for (let Us = 0; Us < fs; Us++) {
          const ss = Math.floor(Us * ls),
            Ds = Math.floor((Us + 1) * ls);
          for (let vs = 0; vs < fs; vs++) {
            const Hs = Math.floor(vs * ls),
              as = Math.floor((vs + 1) * ls),
              Bs = (Us * fs + vs) * Ts;
            for (let fs = 0; fs < Ts; fs++) {
              let ls = 0;
              for (let Ks = ss; Ks < Ds; Ks++)
                for (let ss = Hs; ss < as; ss++) ls += ws[(Ks * Qs + ss) * Ts + fs];
              Ks[Bs + fs] = ls * Fs
            }
          }
        }
        if (ss instanceof Float32Array) return Ks;
        const vs = new(0, ss.constructor)(Ds);
        for (let Us = 0; Us < Ds; Us++) vs[Us] = Ks[Us] + .5 | 0;
        return vs
      }
      static ConvertCubeMapToSphericalPolynomial(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const fs = Qs > 0 ? this._NearestPow2Floor(Qs) : 0;
        if (fs > 0 && ss.size > fs) {
          const Qs = 5 === ss.format ? 4 : 3,
            Ts = ["right", "left", "up", "down", "front", "back"],
            ws = {};
          for (const Ds of Ts) ws[Ds] = this._DownsampleFace(ss[Ds], ss.size, fs, Qs);
          ss = {
            ...ss,
            ...ws,
            size: fs
          }
        }
        const Ts = new Ds.b;
        let Fs = 0;
        const vs = 2 / ss.size,
          Us = vs,
          Hs = .5 * vs,
          as = Hs - 1;
        for (let Ds = 0; Ds < 6; Ds++) {
          const Qs = this._FileFaces[Ds],
            fs = ss[Qs.name];
          let Bs = as;
          const Os = 5 === ss.format ? 4 : 3;
          for (let Ds = 0; Ds < ss.size; Ds++) {
            let As = as;
            for (let Us = 0; Us < ss.size; Us++) {
              const as = Qs.worldAxisForFileX.scale(As).add(Qs.worldAxisForFileY.scale(Bs)).add(Qs.worldAxisForNormal);
              as.normalize();
              const Ms = this._AreaElement(As - Hs, Bs - Hs) - this._AreaElement(As - Hs, Bs + Hs) - this._AreaElement(As + Hs, Bs - Hs) + this._AreaElement(As + Hs, Bs + Hs);
              let ys = fs[Ds * ss.size * Os + Us * Os + 0],
                es = fs[Ds * ss.size * Os + Us * Os + 1],
                ns = fs[Ds * ss.size * Os + Us * Os + 2];
              isNaN(ys) && (ys = 0), isNaN(es) && (es = 0), isNaN(ns) && (ns = 0), 0 === ss.type && (ys /= 255, es /= 255, ns /= 255), ss.gammaSpace && (ys = Math.pow((0, ws.Clamp)(ys), Ks.h), es = Math.pow((0, ws.Clamp)(es), Ks.h), ns = Math.pow((0, ws.Clamp)(ns), Ks.h));
              const Ns = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const ss = Math.max(ys, es, ns);
                if (ss > Ns) {
                  const Qs = Ns / ss;
                  ys *= Qs, es *= Qs, ns *= Qs
                }
              } else ys = (0, ws.Clamp)(ys, 0, Ns), es = (0, ws.Clamp)(es, 0, Ns), ns = (0, ws.Clamp)(ns, 0, Ns);
              const cs = new ls.d(ys, es, ns);
              Ts.addLight(as, cs, Ms), Fs += Ms, As += vs
            }
            Bs += Us
          }
        }
        const Bs = 6 * (4 * Math.PI) / 6 / Fs;
        return Ts.scaleInPlace(Bs), Ts.convertIncidentRadianceToIrradiance(), Ts.convertIrradianceToLambertianRadiance(), Ds.d.FromHarmonics(Ts)
      }
    }
    vs._FileFaces = [new Fs("right", new Ts.m(1, 0, 0), new Ts.m(0, 0, -1), new Ts.m(0, -1, 0)), new Fs("left", new Ts.m(-1, 0, 0), new Ts.m(0, 0, 1), new Ts.m(0, -1, 0)), new Fs("up", new Ts.m(0, 1, 0), new Ts.m(1, 0, 0), new Ts.m(0, 0, 1)), new Fs("down", new Ts.m(0, -1, 0), new Ts.m(1, 0, 0), new Ts.m(0, 0, -1)), new Fs("front", new Ts.m(0, 0, 1), new Ts.m(1, 0, 0), new Ts.m(0, -1, 0)), new Fs("back", new Ts.m(0, 0, -1), new Ts.m(-1, 0, 0), new Ts.m(0, -1, 0))], vs.MAX_HDRI_VALUE = 4096, vs.PRESERVE_CLAMPED_COLORS = !1
  },
  54472: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ts.e,
      e: () => Ts.i
    });
    var Ts = fs(42441);
    (0, Ts.o)()
  },
  39913: (ss, Qs, fs) => {
    function Ts() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
        const Qs = 16 * Math.random() | 0;
        return ("x" === ss ? Qs : 3 & Qs | 8).toString(16)
      }))
    }
    fs.d(Qs, {
      e: () => Ts
    })
  },
  54666: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ds
    });
    var Ts = fs(54651),
      ws = fs(54669);
    class Ds {
      static ExpandRGBDTexture(ss) {
        const Qs = ss._texture;
        if (!Qs || !ss.isRGBD) return;
        const ws = Qs.tO(),
          Ds = ws.getCaps(),
          Ks = Qs.isReady;
        let ls = !1;
        Ds.textureHalfFloatRender && Ds.textureHalfFloatLinearFiltering ? (ls = !0, Qs.type = 2) : Ds.textureFloatRender && Ds.textureFloatLinearFiltering && (ls = !0, Qs.type = 1), ls && (Qs.isReady = !1, Qs._isRGBD = !1, Qs.invertY = !1);
        const Fs = async () => {
          const Ds = ws.isWebGPU,
            Ks = Ds ? 1 : 0;
          Qs.isReady = !1, Ds ? await fs.e(666).then((() => fs(65278))) : await fs.e(648).then((() => fs(65280)));
          const ls = new Ts.b("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, ws, !1, void 0, Qs.type, void 0, null, !1, void 0, Ks);
          ls.externalTextureSamplerBinding = !0;
          const Fs = ws.createRenderTargetTexture(Qs.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: Qs.samplingMode,
            type: Qs.type,
            format: 5
          });
          ls.onEffectCreatedObservable.addOnce((fs => {
            fs.executeWhenCompiled((() => {
              ls.onApply = ss => {
                ss._bindTexture("textureSampler", Qs), ss.setFloat2("scale", 1, 1)
              }, ss.Rm()?.postProcessManager.directRender([ls], Fs, !0), ws.restoreDefaultFramebuffer(), ws._releaseTexture(Qs), ls && ls.dispose(), Fs._swapAndDie(Qs), Qs.isReady = !0
            }))
          }))
        };
        ls && (Ks ? Fs() : ss.onLoadObservable.addOnce(Fs))
      }
      static async EncodeTextureToRGBD(ss, Qs) {
        let Ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return Qs.tO().isWebGPU ? await fs.e(667).then((() => fs(65294))) : await fs.e(649).then((() => fs(65292))), await (0, ws.b)("rgbdEncode", ss, Qs, Ts, 1, 5)
      }
    }
  },
  65123: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      AsyncLoop: () => Ts.e,
      RegisterTools: () => Ts.h,
      Tools: () => Ts.k,
      className: () => Ts.l
    });
    var Ts = fs(42490);
    (0, Ts.h)()
  },
  54716: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ws
    });
    class Ts {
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
        for (const Qs of this._workerInfos)
          if (Qs.idle) return this._execute(Qs, ss), !0;
        return !1
      }
      _execute(ss, Qs) {
        ss.idle = !1, ss.workerPromise.then((fs => {
          Qs(fs, (() => {
            const Qs = this._pendingActions.shift();
            Qs ? this._execute(ss, Qs) : ss.idle = !0
          }))
        }))
      }
    }
    class ws extends Ts {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ws.DefaultOptions;
        super([]), this._maxWorkers = ss, this._createWorkerAsync = Qs, this._options = fs
      }
      push(ss) {
        if (!this._executeOnIdleWorker(ss))
          if (this._workerInfos.length < this._maxWorkers) {
            const Qs = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(Qs), this._execute(Qs, ss)
          } else this._pendingActions.push(ss)
      }
      _execute(ss, Qs) {
        ss.timeoutId && (clearTimeout(ss.timeoutId), delete ss.timeoutId), super._execute(ss, ((fs, Ts) => {
          Qs(fs, (() => {
            Ts(), ss.idle && (ss.timeoutId = setTimeout((() => {
              ss.workerPromise.then((ss => {
                ss.terminate()
              }));
              const Qs = this._workerInfos.indexOf(ss); - 1 !== Qs && this._workerInfos.splice(Qs, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    ws.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  },
  65157: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      AbstractThreeMfSerializer: () => Pl,
      BVHExporter: () => tK,
      ContentTypeFileName: () => el,
      DefaultXmlSerializerFormatOptions: () => bK,
      DefaultXmlSerializerNumberOptions: () => gK,
      EXT_lights_area: () => Nw,
      EXT_mesh_gpu_instancing: () => ET,
      EXT_texture_avif: () => vK,
      EXT_texture_webp: () => DK,
      GLTF2Export: () => mT,
      GLTFData: () => vs,
      GetXmlFieldMeta: () => iK,
      GetXmlName: () => VK,
      IsQualifiedName: () => JK,
      KHR_draco_mesh_compression: () => Qw,
      KHR_interactivity: () => Bw,
      KHR_lights_punctual: () => vw,
      KHR_materials_anisotropy: () => kw,
      KHR_materials_clearcoat: () => tw,
      KHR_materials_coat: () => xw,
      KHR_materials_diffuse_roughness: () => VD,
      KHR_materials_diffuse_transmission: () => zw,
      KHR_materials_dispersion: () => Ww,
      KHR_materials_emissive_strength: () => ow,
      KHR_materials_fuzz: () => AD,
      KHR_materials_ior: () => fD,
      KHR_materials_iridescence: () => KD,
      KHR_materials_openpbr: () => gD,
      KHR_materials_sheen: () => UD,
      KHR_materials_specular: () => nD,
      KHR_materials_transmission: () => jD,
      KHR_materials_unlit: () => LD,
      KHR_materials_volume: () => rD,
      KHR_materials_volume_scatter: () => xD,
      KHR_texture_basisu: () => QK,
      KHR_texture_transform: () => RD,
      Known3mfRelationshipTypes: () => nl,
      KnownI3mfContentType: () => Bl,
      Matrix3d: () => kl,
      MatrixFormatter: () => hl,
      ModelFileName: () => Ml,
      NumberFormatter: () => RK,
      OBJExport: () => Ks,
      Object3dDirName: () => Al,
      OpenXmlContentTypesNamespace: () => Hl,
      OpenXmlRelationshipsNamespace: () => al,
      RegisterEXT_lights_area: () => jw,
      RegisterEXT_mesh_gpu_instancing: () => YT,
      RegisterEXT_texture_avif: () => HK,
      RegisterEXT_texture_webp: () => lK,
      RegisterKHR_draco_mesh_compression: () => Tw,
      RegisterKHR_interactivity: () => Aw,
      RegisterKHR_lights_punctual: () => Hw,
      RegisterKHR_materials_anisotropy: () => Zw,
      RegisterKHR_materials_clearcoat: () => rw,
      RegisterKHR_materials_coat: () => mw,
      RegisterKHR_materials_diffuse_roughness: () => zD,
      RegisterKHR_materials_diffuse_transmission: () => gw,
      RegisterKHR_materials_dispersion: () => Rw,
      RegisterKHR_materials_emissive_strength: () => sD,
      RegisterKHR_materials_fuzz: () => yD,
      RegisterKHR_materials_ior: () => wD,
      RegisterKHR_materials_iridescence: () => FD,
      RegisterKHR_materials_openpbr: () => WD,
      RegisterKHR_materials_sheen: () => aD,
      RegisterKHR_materials_specular: () => cD,
      RegisterKHR_materials_transmission: () => kD,
      RegisterKHR_materials_unlit: () => tD,
      RegisterKHR_materials_volume: () => ID,
      RegisterKHR_materials_volume_scatter: () => mD,
      RegisterKHR_texture_basisu: () => TK,
      RegisterKHR_texture_transform: () => oD,
      RelationshipDirName: () => Ol,
      RelationshipFileName: () => yl,
      ResolveFormatOptions: () => XK,
      ResolveNumberOptions: () => WK,
      STLExport: () => aK,
      ST_ObjectType: () => Ul,
      ST_Unit: () => vl,
      StringXmlWriter: () => Dl,
      ThreeDimModelNamespace: () => ll,
      ThreeMf: () => ol,
      ThreeMfBase: () => Vl,
      ThreeMfBaseMaterials: () => il,
      ThreeMfBuild: () => El,
      ThreeMfComponent: () => ml,
      ThreeMfComponents: () => ql,
      ThreeMfComponentsBuilder: () => gl,
      ThreeMfContentType: () => cl,
      ThreeMfContentTypes: () => Nl,
      ThreeMfDocument: () => Cl,
      ThreeMfDocumentBuilder: () => Rl,
      ThreeMfItem: () => zl,
      ThreeMfMaterialBuilder: () => Wl,
      ThreeMfMesh: () => rl,
      ThreeMfMeshBuilder: () => bl,
      ThreeMfMeta: () => Ll,
      ThreeMfMetadataGroup: () => dl,
      ThreeMfModel: () => Zl,
      ThreeMfModelBuilder: () => Xl,
      ThreeMfObject: () => Jl,
      ThreeMfObjectBuilder: () => Yl,
      ThreeMfRelationship: () => jl,
      ThreeMfRelationships: () => Gl,
      ThreeMfResources: () => tl,
      ThreeMfSerializer: () => QF,
      ThreeMfSerializerGlobalConfiguration: () => Sl,
      ThreeMfTriangle: () => xl,
      ThreeMfTriangles: () => pl,
      ThreeMfVertex: () => Il,
      ThreeMfVertices: () => ul,
      ToQualifiedString: () => YK,
      TokenType: () => Tl,
      TriangleSetsNamespace: () => Fl,
      USDZExportAsync: () => LK,
      Utf8XmlWriterToBytes: () => Kl,
      XmlAttr: () => qK,
      XmlBuilder: () => wl,
      XmlElem: () => mK,
      XmlIgnore: () => xK,
      XmlName: () => pK,
      XmlNameToParts: () => zK,
      XmlSerializer: () => Ql,
      _ConvertToGLTFPBRMetallicRoughness: () => Lf,
      _SolveMetallic: () => Zf,
      __IGLTFExporterExtension: () => ls
    });
    var Ts = fs(39044),
      ws = fs(65123),
      Ds = fs(42676);
    class Ks {
      static OBJ(ss, Qs, fs, Ks) {
        const ls = [];
        let Fs = 1,
          vs = 1;
        Qs && (fs || (fs = "mat"), ls.push("mtllib " + fs + ".mtl"));
        for (let Us = 0; Us < ss.length; Us++) {
          const fs = ss[Us],
            Hs = fs.name || `mesh${Us}}`;
          ls.push(`o ${Hs}`);
          let as = null;
          if (Ks) {
            const ss = fs.computeWorldMatrix(!0);
            as = new Ts.Matrix, ss.invertToRef(as), fs.bakeTransformIntoVertices(ss)
          }
          if (Qs) {
            const ss = fs.material;
            ss && ls.push("usemtl " + ss.id)
          }
          const Bs = fs.geometry;
          if (!Bs) {
            ws.Tools.Warn("No geometry is present on the mesh");
            continue
          }
          const Os = Bs.getVerticesData("position"),
            As = Bs.getVerticesData("normal"),
            Ms = Bs.getVerticesData("uv"),
            ys = Bs.BDs();
          let es = 0,
            ns = 0;
          if (!Os || !ys) {
            ws.Tools.Warn("There are no position vertices or indices on the mesh!");
            continue
          }
          const Ns = ss[0].Rm().useRightHandedSystem ? 1 : -1;
          for (let ss = 0; ss < Os.length; ss += 3) ls.push("v " + Os[ss] * Ns + " " + Os[ss + 1] + " " + Os[ss + 2]), es++;
          if (null != As)
            for (let ss = 0; ss < As.length; ss += 3) ls.push("vn " + As[ss] * Ns + " " + As[ss + 1] + " " + As[ss + 2]);
          if (null != Ms)
            for (let ss = 0; ss < Ms.length; ss += 2) ls.push("vt " + Ms[ss] + " " + Ms[ss + 1]), ns++;
          const cs = ["", "", ""],
            Gs = (fs.material || fs.Rm().defaultMaterial)._getEffectiveOrientation(fs),
            [Cs, ks] = Gs === Ds.c.ClockWiseSideOrientation ? [2, 1] : [1, 2];
          for (let ss = 0; ss < ys.length; ss += 3) {
            const Qs = [String(ys[ss] + Fs), String(ys[ss + Cs] + Fs), String(ys[ss + ks] + Fs)],
              fs = [String(ys[ss] + vs), String(ys[ss + Cs] + vs), String(ys[ss + ks] + vs)],
              Ts = Qs,
              ws = null != Ms ? fs : cs,
              Ds = null != As ? Qs : cs;
            ls.push("f " + Ts[0] + "/" + ws[0] + "/" + Ds[0] + " " + Ts[1] + "/" + ws[1] + "/" + Ds[1] + " " + Ts[2] + "/" + ws[2] + "/" + Ds[2])
          }
          Ks && as && fs.bakeTransformIntoVertices(as), Fs += es, vs += ns
        }
        return ls.join("\n")
      }
      static MTL(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mat1";
        const fs = [],
          Ts = ss.material;
        fs.push("newmtl " + Qs), fs.push("  Ns " + Ts.specularPower.toFixed(4)), fs.push("  Ni 1.5000"), fs.push("  d " + Ts.alpha.toFixed(4)), fs.push("  Tr 0.0000"), fs.push("  Tf 1.0000 1.0000 1.0000"), fs.push("  illum 2"), fs.push("  Ka " + Ts.ambientColor.r.toFixed(4) + " " + Ts.ambientColor.g.toFixed(4) + " " + Ts.ambientColor.b.toFixed(4)), fs.push("  Kd " + Ts.diffuseColor.r.toFixed(4) + " " + Ts.diffuseColor.g.toFixed(4) + " " + Ts.diffuseColor.b.toFixed(4)), fs.push("  Ks " + Ts.specularColor.r.toFixed(4) + " " + Ts.specularColor.g.toFixed(4) + " " + Ts.specularColor.b.toFixed(4)), fs.push("  Ke " + Ts.emissiveColor.r.toFixed(4) + " " + Ts.emissiveColor.g.toFixed(4) + " " + Ts.emissiveColor.b.toFixed(4));
        Ts.ambientTexture && fs.push("  map_Ka " + Ts.ambientTexture.name), Ts.diffuseTexture && fs.push("  map_Kd " + Ts.diffuseTexture.name), Ts.specularTexture && fs.push("  map_Ks " + Ts.specularTexture.name), Ts.bumpTexture && fs.push("  map_bump -imfchan z " + Ts.bumpTexture.name), Ts.opacityTexture && fs.push("  map_d " + Ts.opacityTexture.name);
        return fs.join("\n")
      }
    }
    var ls = 0,
      Fs = fs(54472);
    class vs {
      constructor() {
        this.files = {}
      }
      get glTFFiles() {
        return this.files
      }
      downloadFiles() {
        for (const ss in this.files) {
          const Qs = this.files[ss],
            fs = new Blob([Qs], {
              type: (0, Fs.c)(ss)
            });
          ws.Tools.Download(fs, ss)
        }
      }
    }
    var Us = fs(43371),
      Hs = fs(43327),
      as = fs(54458),
      Bs = fs(43335),
      Os = fs(42227),
      As = fs(39074),
      Ms = fs(39164),
      ys = fs(39085);
    const es = ys.HighestCommonFactor,
      ns = {
        ...ys,
        TwoPi: 2 * Math.PI,
        Sign: Math.sign,
        Log2: Math.log2,
        HCF: es
      };
    var Ns = fs(54669),
      cs = fs(43352),
      Gs = fs(54425),
      Cs = fs(54432),
      ks = fs(54687);
    (0, ks.RegisterDumpTools)();
    var hs = fs(42400),
      Zs = fs(42406),
      Ls = fs(40759),
      ds = fs(42498),
      ts = fs(42862),
      rs = fs(54666);
    let us = 0;
    const Is = (ss, Qs, fs, Ts) => {
        if (!ss[fs]) {
          const ws = ss.useDelayedTextureLoading;
          ss.useDelayedTextureLoading = !1;
          const Ds = ss._blockEntityCollection;
          ss._blockEntityCollection = !1;
          const Ks = ts.f.CreateFromBase64String(Qs, Ts + us++, ss, !0, !1, ts.f.BILINEAR_SAMPLINGMODE);
          ss._blockEntityCollection = Ds;
          const ls = ss.tO().getLoadedTexturesCache(),
            Fs = ls.indexOf(Ks.getInternalTexture()); - 1 !== Fs && ls.splice(Fs, 1), Ks.isRGBD = !0, Ks.wrapU = ts.f.CLAMP_ADDRESSMODE, Ks.wrapV = ts.f.CLAMP_ADDRESSMODE, ss[fs] = Ks, ss.useDelayedTextureLoading = ws, rs.c.ExpandRGBDTexture(Ks);
          const vs = ss.tO().dO.add((() => {
            Ks.isRGBD = !0;
            const Qs = ss.onBeforeRenderObservable.add((() => {
              Ks.isReady() && (ss.onBeforeRenderObservable.remove(Qs), rs.c.ExpandRGBDTexture(Ks))
            }))
          }));
          ss.sV.add((() => {
            ss.tO().dO.remove(vs)
          }))
        }
        return ss[fs]
      },
      ps = ss => Is(ss, "data:image/png;base64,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", "environmentBRDFTexture", "EnvironmentBRDFTexture"),
      xs = ss => Is(ss, "data:image/png;base64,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", "environmentFuzzBRDFTexture", "EnvironmentFuzzBRDFTexture"),
      qs = ss => Is(ss, "data:image/png;base64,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", "openPBREnvironmentBRDFTexture", "OpenPBREnvironmentBRDFTexture");
    var ms = fs(42486),
      is = fs(39049),
      Vs = fs(42534),
      Es = fs(42670),
      zs = fs(42755);
    class Ys extends Es.c {
      constructor() {
        super(...arguments), this.BRDF_V_HEIGHT_CORRELATED = !1, this.MS_BRDF_ENERGY_CONSERVATION = !1, this.SPHERICAL_HARMONICS = !1, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !1, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 0, this.CONDUCTOR_SPECULAR_MODEL = 0
      }
    }
    let gs = (() => {
      var ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs;
      let Us, Hs, as, Bs, Os, As, Ms, ys, es, ns = zs.b,
        Ns = [],
        cs = [],
        Gs = [],
        Cs = [],
        ks = [],
        Ls = [],
        ds = [],
        ts = [],
        rs = [],
        us = [],
        Is = [],
        ps = [],
        xs = [],
        qs = [],
        ms = [],
        is = [],
        Vs = [],
        Es = [];
      return ss = class extends ns {
        get useEnergyConservation() {
          return (0, hs.e)(this, Qs, "f")
        }
        set useEnergyConservation(ss) {
          (0, hs.h)(this, Qs, ss, "f")
        }
        get useSmithVisibilityHeightCorrelated() {
          return (0, hs.e)(this, fs, "f")
        }
        set useSmithVisibilityHeightCorrelated(ss) {
          (0, hs.h)(this, fs, ss, "f")
        }
        get useSphericalHarmonics() {
          return (0, hs.e)(this, Ts, "f")
        }
        set useSphericalHarmonics(ss) {
          (0, hs.h)(this, Ts, ss, "f")
        }
        get useSpecularGlossinessInputEnergyConservation() {
          return (0, hs.e)(this, ws, "f")
        }
        set useSpecularGlossinessInputEnergyConservation(ss) {
          (0, hs.h)(this, ws, ss, "f")
        }
        get mixIblRadianceWithIrradiance() {
          return (0, hs.e)(this, Ds, "f")
        }
        set mixIblRadianceWithIrradiance(ss) {
          (0, hs.h)(this, Ds, ss, "f")
        }
        get useLegacySpecularEnergyConservation() {
          return (0, hs.e)(this, Ks, "f")
        }
        set useLegacySpecularEnergyConservation(ss) {
          (0, hs.h)(this, Ks, ss, "f")
        }
        get baseDiffuseModel() {
          return (0, hs.e)(this, ls, "f")
        }
        set baseDiffuseModel(ss) {
          (0, hs.h)(this, ls, ss, "f")
        }
        get dielectricSpecularModel() {
          return (0, hs.e)(this, Fs, "f")
        }
        set dielectricSpecularModel(ss) {
          (0, hs.h)(this, Fs, ss, "f")
        }
        get conductorSpecularModel() {
          return (0, hs.e)(this, vs, "f")
        }
        set conductorSpecularModel(ss) {
          (0, hs.h)(this, vs, ss, "f")
        }
        _markAllSubMeshesAsMiscDirty() {
          this._internalMarkAllSubMeshesAsMiscDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(Us) {
          let Hs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(Us, "PBRBRDF", 90, new Ys, Hs), this._useEnergyConservation = ss.DEFAULT_USE_ENERGY_CONSERVATION, Qs.set(this, (0, hs.l)(this, Ns, ss.DEFAULT_USE_ENERGY_CONSERVATION)), this._useSmithVisibilityHeightCorrelated = ((0, hs.l)(this, cs), ss.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED), fs.set(this, (0, hs.l)(this, Gs, ss.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED)), this._useSphericalHarmonics = ((0, hs.l)(this, Cs), ss.DEFAULT_USE_SPHERICAL_HARMONICS), Ts.set(this, (0, hs.l)(this, ks, ss.DEFAULT_USE_SPHERICAL_HARMONICS)), this._useSpecularGlossinessInputEnergyConservation = ((0, hs.l)(this, Ls), ss.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION), ws.set(this, (0, hs.l)(this, ds, ss.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION)), this._mixIblRadianceWithIrradiance = ((0, hs.l)(this, ts), ss.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE), Ds.set(this, (0, hs.l)(this, rs, ss.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE)), this._useLegacySpecularEnergyConservation = ((0, hs.l)(this, us), ss.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION), Ks.set(this, (0, hs.l)(this, Is, ss.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION)), this._baseDiffuseModel = ((0, hs.l)(this, ps), ss.DEFAULT_DIFFUSE_MODEL), ls.set(this, (0, hs.l)(this, xs, ss.DEFAULT_DIFFUSE_MODEL)), this._dielectricSpecularModel = ((0, hs.l)(this, qs), ss.DEFAULT_DIELECTRIC_SPECULAR_MODEL), Fs.set(this, (0, hs.l)(this, ms, ss.DEFAULT_DIELECTRIC_SPECULAR_MODEL)), this._conductorSpecularModel = ((0, hs.l)(this, is), ss.DEFAULT_CONDUCTOR_SPECULAR_MODEL), vs.set(this, (0, hs.l)(this, Vs, ss.DEFAULT_CONDUCTOR_SPECULAR_MODEL)), this._internalMarkAllSubMeshesAsMiscDirty = (0, hs.l)(this, Es), this._internalMarkAllSubMeshesAsMiscDirty = Us._dirtyCallbacks[16], this._enable(!0)
        }
        prepareDefines(ss) {
          ss.BRDF_V_HEIGHT_CORRELATED = this._useSmithVisibilityHeightCorrelated, ss.MS_BRDF_ENERGY_CONSERVATION = this._useEnergyConservation && this._useSmithVisibilityHeightCorrelated, ss.SPHERICAL_HARMONICS = this._useSphericalHarmonics, ss.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = this._useSpecularGlossinessInputEnergyConservation, ss.MIX_IBL_RADIANCE_WITH_IRRADIANCE = this._mixIblRadianceWithIrradiance && !this._material._disableLighting, ss.LEGACY_SPECULAR_ENERGY_CONSERVATION = this._useLegacySpecularEnergyConservation, ss.BASE_DIFFUSE_MODEL = this._baseDiffuseModel, ss.DIELECTRIC_SPECULAR_MODEL = this._dielectricSpecularModel, ss.CONDUCTOR_SPECULAR_MODEL = this._conductorSpecularModel
        }
        getClassName() {
          return "PBRBRDFConfiguration"
        }
      }, Qs = new WeakMap, fs = new WeakMap, Ts = new WeakMap, ws = new WeakMap, Ds = new WeakMap, Ks = new WeakMap, ls = new WeakMap, Fs = new WeakMap, vs = new WeakMap, (() => {
        const Qs = "function" === typeof Symbol && Symbol.metadata ? Object.create(ns[Symbol.metadata] ?? null) : void 0;
        Us = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsMiscDirty")], Hs = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsMiscDirty")], as = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsMiscDirty")], Bs = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsMiscDirty")], Os = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsMiscDirty")], As = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsMiscDirty")], Ms = [(0, Zs.J)("baseDiffuseModel"), (0, Zs.h)("_markAllSubMeshesAsMiscDirty")], ys = [(0, Zs.J)("dielectricSpecularModel"), (0, Zs.h)("_markAllSubMeshesAsMiscDirty")], es = [(0, Zs.J)("conductorSpecularModel"), (0, Zs.h)("_markAllSubMeshesAsMiscDirty")], (0, hs.i)(ss, null, Us, {
          kind: "accessor",
          name: "useEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: ss => "useEnergyConservation" in ss,
            get: ss => ss.useEnergyConservation,
            set: (ss, Qs) => {
              ss.useEnergyConservation = Qs
            }
          },
          metadata: Qs
        }, Ns, cs), (0, hs.i)(ss, null, Hs, {
          kind: "accessor",
          name: "useSmithVisibilityHeightCorrelated",
          static: !1,
          private: !1,
          access: {
            has: ss => "useSmithVisibilityHeightCorrelated" in ss,
            get: ss => ss.useSmithVisibilityHeightCorrelated,
            set: (ss, Qs) => {
              ss.useSmithVisibilityHeightCorrelated = Qs
            }
          },
          metadata: Qs
        }, Gs, Cs), (0, hs.i)(ss, null, as, {
          kind: "accessor",
          name: "useSphericalHarmonics",
          static: !1,
          private: !1,
          access: {
            has: ss => "useSphericalHarmonics" in ss,
            get: ss => ss.useSphericalHarmonics,
            set: (ss, Qs) => {
              ss.useSphericalHarmonics = Qs
            }
          },
          metadata: Qs
        }, ks, Ls), (0, hs.i)(ss, null, Bs, {
          kind: "accessor",
          name: "useSpecularGlossinessInputEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: ss => "useSpecularGlossinessInputEnergyConservation" in ss,
            get: ss => ss.useSpecularGlossinessInputEnergyConservation,
            set: (ss, Qs) => {
              ss.useSpecularGlossinessInputEnergyConservation = Qs
            }
          },
          metadata: Qs
        }, ds, ts), (0, hs.i)(ss, null, Os, {
          kind: "accessor",
          name: "mixIblRadianceWithIrradiance",
          static: !1,
          private: !1,
          access: {
            has: ss => "mixIblRadianceWithIrradiance" in ss,
            get: ss => ss.mixIblRadianceWithIrradiance,
            set: (ss, Qs) => {
              ss.mixIblRadianceWithIrradiance = Qs
            }
          },
          metadata: Qs
        }, rs, us), (0, hs.i)(ss, null, As, {
          kind: "accessor",
          name: "useLegacySpecularEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: ss => "useLegacySpecularEnergyConservation" in ss,
            get: ss => ss.useLegacySpecularEnergyConservation,
            set: (ss, Qs) => {
              ss.useLegacySpecularEnergyConservation = Qs
            }
          },
          metadata: Qs
        }, Is, ps), (0, hs.i)(ss, null, Ms, {
          kind: "accessor",
          name: "baseDiffuseModel",
          static: !1,
          private: !1,
          access: {
            has: ss => "baseDiffuseModel" in ss,
            get: ss => ss.baseDiffuseModel,
            set: (ss, Qs) => {
              ss.baseDiffuseModel = Qs
            }
          },
          metadata: Qs
        }, xs, qs), (0, hs.i)(ss, null, ys, {
          kind: "accessor",
          name: "dielectricSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: ss => "dielectricSpecularModel" in ss,
            get: ss => ss.dielectricSpecularModel,
            set: (ss, Qs) => {
              ss.dielectricSpecularModel = Qs
            }
          },
          metadata: Qs
        }, ms, is), (0, hs.i)(ss, null, es, {
          kind: "accessor",
          name: "conductorSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: ss => "conductorSpecularModel" in ss,
            get: ss => ss.conductorSpecularModel,
            set: (ss, Qs) => {
              ss.conductorSpecularModel = Qs
            }
          },
          metadata: Qs
        }, Vs, Es), Qs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Qs
        })
      })(), ss.DEFAULT_USE_ENERGY_CONSERVATION = !0, ss.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED = !0, ss.DEFAULT_USE_SPHERICAL_HARMONICS = !0, ss.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION = !0, ss.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, ss.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION = !0, ss.DEFAULT_DIFFUSE_MODEL = 0, ss.DEFAULT_DIELECTRIC_SPECULAR_MODEL = 0, ss.DEFAULT_CONDUCTOR_SPECULAR_MODEL = 0, ss
    })();
    var bs = fs(42662),
      Ws = fs(39168),
      Xs = fs(42667),
      Rs = fs(42504),
      Ps = fs(42740),
      os = fs(42733),
      Ss = fs(42745),
      sQ = fs(42719);
    class QQ extends Es.c {
      constructor() {
        super(...arguments), this.CLEARCOAT = !1, this.CLEARCOAT_DEFAULTIOR = !1, this.CLEARCOAT_TEXTURE = !1, this.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this.CLEARCOAT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, this.CLEARCOAT_BUMP = !1, this.CLEARCOAT_BUMPDIRECTUV = 0, this.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, this.CLEARCOAT_REMAP_F0 = !1, this.CLEARCOAT_TINT = !1, this.CLEARCOAT_TINT_TEXTURE = !1, this.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TINT_GAMMATEXTURE = !1
      }
    }
    let fQ = (() => {
      var ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs;
      let Us, Hs, as, Bs, Os, As, Ms, ys, es, ns, Ns, cs, Gs, Cs, ks = zs.b,
        Ls = [],
        ds = [],
        ts = [],
        rs = [],
        us = [],
        Is = [],
        ps = [],
        xs = [],
        qs = [],
        ms = [],
        is = [],
        Vs = [],
        Es = [],
        Ys = [],
        gs = [],
        bs = [],
        Xs = [],
        Rs = [],
        Ps = [],
        Ss = [],
        fQ = [],
        TQ = [],
        wQ = [],
        DQ = [],
        KQ = [],
        lQ = [],
        FQ = [],
        vQ = [];
      return ss = class extends ks {
        get isEnabled() {
          return (0, hs.e)(this, Qs, "f")
        }
        set isEnabled(ss) {
          (0, hs.h)(this, Qs, ss, "f")
        }
        get indexOfRefraction() {
          return (0, hs.e)(this, fs, "f")
        }
        set indexOfRefraction(ss) {
          (0, hs.h)(this, fs, ss, "f")
        }
        get texture() {
          return (0, hs.e)(this, Ts, "f")
        }
        set texture(ss) {
          (0, hs.h)(this, Ts, ss, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, hs.e)(this, ws, "f")
        }
        set useRoughnessFromMainTexture(ss) {
          (0, hs.h)(this, ws, ss, "f")
        }
        get textureRoughness() {
          return (0, hs.e)(this, Ds, "f")
        }
        set textureRoughness(ss) {
          (0, hs.h)(this, Ds, ss, "f")
        }
        get remapF0OnInterfaceChange() {
          return (0, hs.e)(this, Ks, "f")
        }
        set remapF0OnInterfaceChange(ss) {
          (0, hs.h)(this, Ks, ss, "f")
        }
        get bumpTexture() {
          return (0, hs.e)(this, ls, "f")
        }
        set bumpTexture(ss) {
          (0, hs.h)(this, ls, ss, "f")
        }
        get isTintEnabled() {
          return (0, hs.e)(this, Fs, "f")
        }
        set isTintEnabled(ss) {
          (0, hs.h)(this, Fs, ss, "f")
        }
        get tintTexture() {
          return (0, hs.e)(this, vs, "f")
        }
        set tintTexture(ss) {
          (0, hs.h)(this, vs, ss, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(Us) {
          let Hs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(Us, "PBRClearCoat", 100, new QQ, Hs), this._isEnabled = !1, Qs.set(this, (0, hs.l)(this, Ls, !1)), this.intensity = ((0, hs.l)(this, ds), (0, hs.l)(this, ts, 1)), this.roughness = ((0, hs.l)(this, rs), (0, hs.l)(this, us, 0)), this._indexOfRefraction = ((0, hs.l)(this, Is), ss._DefaultIndexOfRefraction), fs.set(this, (0, hs.l)(this, ps, ss._DefaultIndexOfRefraction)), this._texture = ((0, hs.l)(this, xs), null), Ts.set(this, (0, hs.l)(this, qs, null)), this._useRoughnessFromMainTexture = ((0, hs.l)(this, ms), !0), ws.set(this, (0, hs.l)(this, is, !0)), this._textureRoughness = ((0, hs.l)(this, Vs), null), Ds.set(this, (0, hs.l)(this, Es, null)), this._remapF0OnInterfaceChange = ((0, hs.l)(this, Ys), !0), Ks.set(this, (0, hs.l)(this, gs, !0)), this._bumpTexture = ((0, hs.l)(this, bs), null), ls.set(this, (0, hs.l)(this, Xs, null)), this._isTintEnabled = ((0, hs.l)(this, Rs), !1), Fs.set(this, (0, hs.l)(this, Ps, !1)), this.tintColor = ((0, hs.l)(this, Ss), (0, hs.l)(this, fQ, Ws.d.White())), this.tintColorAtDistance = ((0, hs.l)(this, TQ), (0, hs.l)(this, wQ, 1)), this.tintThickness = ((0, hs.l)(this, DQ), (0, hs.l)(this, KQ, 1)), this._tintTexture = ((0, hs.l)(this, lQ), null), vs.set(this, (0, hs.l)(this, FQ, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, hs.l)(this, vQ), this._internalMarkAllSubMeshesAsTexturesDirty = Us._dirtyCallbacks[1]
        }
        isReadyForSubMesh(ss, Qs, fs) {
          if (!this._isEnabled) return !0;
          const Ts = this._material._disableBumpMap;
          if (ss._areTexturesDirty && Qs.texturesEnabled) {
            if (this._texture && os.d.ClearCoatTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && os.d.ClearCoatTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1;
            if (fs.getCaps().standardDerivatives && this._bumpTexture && os.d.ClearCoatBumpTextureEnabled && !Ts && !this._bumpTexture.isReady()) return !1;
            if (this._isTintEnabled && this._tintTexture && os.d.ClearCoatTintTextureEnabled && !this._tintTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(Qs, fs) {
          this._isEnabled ? (Qs.CLEARCOAT = !0, Qs.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, Qs.CLEARCOAT_REMAP_F0 = this._remapF0OnInterfaceChange, Qs._areTexturesDirty && fs.texturesEnabled && (this._texture && os.d.ClearCoatTextureEnabled ? (0, sQ.bb)(this._texture, Qs, "CLEARCOAT_TEXTURE") : Qs.CLEARCOAT_TEXTURE = !1, this._textureRoughness && os.d.ClearCoatTextureEnabled ? (0, sQ.bb)(this._textureRoughness, Qs, "CLEARCOAT_TEXTURE_ROUGHNESS") : Qs.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this._bumpTexture && os.d.ClearCoatBumpTextureEnabled ? (0, sQ.bb)(this._bumpTexture, Qs, "CLEARCOAT_BUMP") : Qs.CLEARCOAT_BUMP = !1, Qs.CLEARCOAT_DEFAULTIOR = this._indexOfRefraction === ss._DefaultIndexOfRefraction, this._isTintEnabled ? (Qs.CLEARCOAT_TINT = !0, this._tintTexture && os.d.ClearCoatTintTextureEnabled ? ((0, sQ.bb)(this._tintTexture, Qs, "CLEARCOAT_TINT_TEXTURE"), Qs.CLEARCOAT_TINT_GAMMATEXTURE = this._tintTexture.gammaSpace) : Qs.CLEARCOAT_TINT_TEXTURE = !1) : (Qs.CLEARCOAT_TINT = !1, Qs.CLEARCOAT_TINT_TEXTURE = !1))) : (Qs.CLEARCOAT = !1, Qs.CLEARCOAT_TEXTURE = !1, Qs.CLEARCOAT_TEXTURE_ROUGHNESS = !1, Qs.CLEARCOAT_BUMP = !1, Qs.CLEARCOAT_TINT = !1, Qs.CLEARCOAT_TINT_TEXTURE = !1, Qs.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, Qs.CLEARCOAT_DEFAULTIOR = !1, Qs.CLEARCOAT_TEXTUREDIRECTUV = 0, Qs.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, Qs.CLEARCOAT_BUMPDIRECTUV = 0, Qs.CLEARCOAT_REMAP_F0 = !1, Qs.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, Qs.CLEARCOAT_TINT_GAMMATEXTURE = !1)
        }
        bindForSubMesh(ss, Qs, fs, Ts) {
          if (!this._isEnabled) return;
          const ws = Ts.materialDefines,
            Ds = this._material.isFrozen,
            Ks = this._material._disableBumpMap,
            ls = this._material._invertNormalMapX,
            Fs = this._material._invertNormalMapY;
          if (!ss.useUbo || !Ds || !ss.isSync) {
            (this._texture || this._textureRoughness) && os.d.ClearCoatTextureEnabled && (ss.updateFloat4("vClearCoatInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, sQ.A)(this._texture, ss, "clearCoat"), this._textureRoughness && !ws.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, sQ.A)(this._textureRoughness, ss, "clearCoatRoughness")), this._bumpTexture && fs.getCaps().standardDerivatives && os.d.ClearCoatTextureEnabled && !Ks && (ss.updateFloat2("vClearCoatBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level), (0, sQ.A)(this._bumpTexture, ss, "clearCoatBump"), Qs._mirroredCameraPosition ? ss.updateFloat2("vClearCoatTangentSpaceParams", ls ? 1 : -1, Fs ? 1 : -1) : ss.updateFloat2("vClearCoatTangentSpaceParams", ls ? -1 : 1, Fs ? -1 : 1)), this._tintTexture && os.d.ClearCoatTintTextureEnabled && (ss.updateFloat2("vClearCoatTintInfos", this._tintTexture.coordinatesIndex, this._tintTexture.level), (0, sQ.A)(this._tintTexture, ss, "clearCoatTint")), ss.updateFloat2("vClearCoatParams", this.intensity, this.roughness);
            const Ts = 1 - this._indexOfRefraction,
              Ds = 1 + this._indexOfRefraction,
              vs = Math.pow(-Ts / Ds, 2),
              Us = 1 / this._indexOfRefraction;
            ss.updateFloat4("vClearCoatRefractionParams", vs, Us, Ts, Ds), this._isTintEnabled && (ss.updateFloat4("vClearCoatTintParams", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintThickness)), ss.updateFloat("clearCoatColorAtDistance", Math.max(1e-5, this.tintColorAtDistance)))
          }
          Qs.texturesEnabled && (this._texture && os.d.ClearCoatTextureEnabled && ss.setTexture("clearCoatSampler", this._texture), this._textureRoughness && !ws.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && os.d.ClearCoatTextureEnabled && ss.setTexture("clearCoatRoughnessSampler", this._textureRoughness), this._bumpTexture && fs.getCaps().standardDerivatives && os.d.ClearCoatBumpTextureEnabled && !Ks && ss.setTexture("clearCoatBumpSampler", this._bumpTexture), this._isTintEnabled && this._tintTexture && os.d.ClearCoatTintTextureEnabled && ss.setTexture("clearCoatTintSampler", this._tintTexture))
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
        addFallbacks(ss, Qs, fs) {
          return ss.CLEARCOAT_BUMP && Qs.addFallback(fs++, "CLEARCOAT_BUMP"), ss.CLEARCOAT_TINT && Qs.addFallback(fs++, "CLEARCOAT_TINT"), ss.CLEARCOAT && Qs.addFallback(fs++, "CLEARCOAT"), fs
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
      }, Qs = new WeakMap, fs = new WeakMap, Ts = new WeakMap, ws = new WeakMap, Ds = new WeakMap, Ks = new WeakMap, ls = new WeakMap, Fs = new WeakMap, vs = new WeakMap, (() => {
        const Qs = "function" === typeof Symbol && Symbol.metadata ? Object.create(ks[Symbol.metadata] ?? null) : void 0;
        Us = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Hs = [(0, Zs.J)()], as = [(0, Zs.J)()], Bs = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Os = [(0, Zs.B)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], As = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Ms = [(0, Zs.B)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], ys = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], es = [(0, Zs.B)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], ns = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Ns = [(0, Zs.p)()], cs = [(0, Zs.J)()], Gs = [(0, Zs.J)()], Cs = [(0, Zs.B)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], (0, hs.i)(ss, null, Us, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isEnabled" in ss,
            get: ss => ss.isEnabled,
            set: (ss, Qs) => {
              ss.isEnabled = Qs
            }
          },
          metadata: Qs
        }, Ls, ds), (0, hs.i)(ss, null, Bs, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: ss => "indexOfRefraction" in ss,
            get: ss => ss.indexOfRefraction,
            set: (ss, Qs) => {
              ss.indexOfRefraction = Qs
            }
          },
          metadata: Qs
        }, ps, xs), (0, hs.i)(ss, null, Os, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ss => "texture" in ss,
            get: ss => ss.texture,
            set: (ss, Qs) => {
              ss.texture = Qs
            }
          },
          metadata: Qs
        }, qs, ms), (0, hs.i)(ss, null, As, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "useRoughnessFromMainTexture" in ss,
            get: ss => ss.useRoughnessFromMainTexture,
            set: (ss, Qs) => {
              ss.useRoughnessFromMainTexture = Qs
            }
          },
          metadata: Qs
        }, is, Vs), (0, hs.i)(ss, null, Ms, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: ss => "textureRoughness" in ss,
            get: ss => ss.textureRoughness,
            set: (ss, Qs) => {
              ss.textureRoughness = Qs
            }
          },
          metadata: Qs
        }, Es, Ys), (0, hs.i)(ss, null, ys, {
          kind: "accessor",
          name: "remapF0OnInterfaceChange",
          static: !1,
          private: !1,
          access: {
            has: ss => "remapF0OnInterfaceChange" in ss,
            get: ss => ss.remapF0OnInterfaceChange,
            set: (ss, Qs) => {
              ss.remapF0OnInterfaceChange = Qs
            }
          },
          metadata: Qs
        }, gs, bs), (0, hs.i)(ss, null, es, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "bumpTexture" in ss,
            get: ss => ss.bumpTexture,
            set: (ss, Qs) => {
              ss.bumpTexture = Qs
            }
          },
          metadata: Qs
        }, Xs, Rs), (0, hs.i)(ss, null, ns, {
          kind: "accessor",
          name: "isTintEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isTintEnabled" in ss,
            get: ss => ss.isTintEnabled,
            set: (ss, Qs) => {
              ss.isTintEnabled = Qs
            }
          },
          metadata: Qs
        }, Ps, Ss), (0, hs.i)(ss, null, Cs, {
          kind: "accessor",
          name: "tintTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "tintTexture" in ss,
            get: ss => ss.tintTexture,
            set: (ss, Qs) => {
              ss.tintTexture = Qs
            }
          },
          metadata: Qs
        }, FQ, vQ), (0, hs.i)(null, null, Hs, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "intensity" in ss,
            get: ss => ss.intensity,
            set: (ss, Qs) => {
              ss.intensity = Qs
            }
          },
          metadata: Qs
        }, ts, rs), (0, hs.i)(null, null, as, {
          kind: "field",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: ss => "roughness" in ss,
            get: ss => ss.roughness,
            set: (ss, Qs) => {
              ss.roughness = Qs
            }
          },
          metadata: Qs
        }, us, Is), (0, hs.i)(null, null, Ns, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "tintColor" in ss,
            get: ss => ss.tintColor,
            set: (ss, Qs) => {
              ss.tintColor = Qs
            }
          },
          metadata: Qs
        }, fQ, TQ), (0, hs.i)(null, null, cs, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: ss => "tintColorAtDistance" in ss,
            get: ss => ss.tintColorAtDistance,
            set: (ss, Qs) => {
              ss.tintColorAtDistance = Qs
            }
          },
          metadata: Qs
        }, wQ, DQ), (0, hs.i)(null, null, Gs, {
          kind: "field",
          name: "tintThickness",
          static: !1,
          private: !1,
          access: {
            has: ss => "tintThickness" in ss,
            get: ss => ss.tintThickness,
            set: (ss, Qs) => {
              ss.tintThickness = Qs
            }
          },
          metadata: Qs
        }, KQ, lQ), Qs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Qs
        })
      })(), ss._DefaultIndexOfRefraction = 1.5, ss
    })();
    class TQ extends Es.c {
      constructor() {
        super(...arguments), this.IRIDESCENCE = !1, this.IRIDESCENCE_TEXTURE = !1, this.IRIDESCENCE_TEXTUREDIRECTUV = 0, this.IRIDESCENCE_THICKNESS_TEXTURE = !1, this.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0
      }
    }
    let wQ = (() => {
      var ss, Qs, fs, Ts;
      let ws, Ds, Ks, ls, Fs, vs, Us, Hs = zs.b,
        as = [],
        Bs = [],
        Os = [],
        As = [],
        Ms = [],
        ys = [],
        es = [],
        ns = [],
        Ns = [],
        cs = [],
        Gs = [],
        Cs = [],
        ks = [],
        Ls = [];
      return ss = class extends Hs {
        get isEnabled() {
          return (0, hs.e)(this, Qs, "f")
        }
        set isEnabled(ss) {
          (0, hs.h)(this, Qs, ss, "f")
        }
        get texture() {
          return (0, hs.e)(this, fs, "f")
        }
        set texture(ss) {
          (0, hs.h)(this, fs, ss, "f")
        }
        get thicknessTexture() {
          return (0, hs.e)(this, Ts, "f")
        }
        set thicknessTexture(ss) {
          (0, hs.h)(this, Ts, ss, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(ws) {
          let Ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(ws, "PBRIridescence", 110, new TQ, Ds), this._isEnabled = !1, Qs.set(this, (0, hs.l)(this, as, !1)), this.intensity = ((0, hs.l)(this, Bs), (0, hs.l)(this, Os, 1)), this.minimumThickness = ((0, hs.l)(this, As), (0, hs.l)(this, Ms, ss._DefaultMinimumThickness)), this.maximumThickness = ((0, hs.l)(this, ys), (0, hs.l)(this, es, ss._DefaultMaximumThickness)), this.indexOfRefraction = ((0, hs.l)(this, ns), (0, hs.l)(this, Ns, ss._DefaultIndexOfRefraction)), this._texture = ((0, hs.l)(this, cs), null), fs.set(this, (0, hs.l)(this, Gs, null)), this._thicknessTexture = ((0, hs.l)(this, Cs), null), Ts.set(this, (0, hs.l)(this, ks, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, hs.l)(this, Ls), this._internalMarkAllSubMeshesAsTexturesDirty = ws._dirtyCallbacks[1]
        }
        isReadyForSubMesh(ss, Qs) {
          if (!this._isEnabled) return !0;
          if (ss._areTexturesDirty && Qs.texturesEnabled) {
            if (this._texture && os.d.IridescenceTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._thicknessTexture && os.d.IridescenceTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(ss, Qs) {
          this._isEnabled ? (ss.IRIDESCENCE = !0, ss._areTexturesDirty && Qs.texturesEnabled && (this._texture && os.d.IridescenceTextureEnabled ? (0, sQ.bb)(this._texture, ss, "IRIDESCENCE_TEXTURE") : ss.IRIDESCENCE_TEXTURE = !1, this._thicknessTexture && os.d.IridescenceTextureEnabled ? (0, sQ.bb)(this._thicknessTexture, ss, "IRIDESCENCE_THICKNESS_TEXTURE") : ss.IRIDESCENCE_THICKNESS_TEXTURE = !1)) : (ss.IRIDESCENCE = !1, ss.IRIDESCENCE_TEXTURE = !1, ss.IRIDESCENCE_THICKNESS_TEXTURE = !1, ss.IRIDESCENCE_TEXTUREDIRECTUV = 0, ss.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0)
        }
        bindForSubMesh(ss, Qs) {
          if (!this._isEnabled) return;
          const fs = this._material.isFrozen;
          ss.useUbo && fs && ss.isSync || ((this._texture || this._thicknessTexture) && os.d.IridescenceTextureEnabled && (ss.updateFloat4("vIridescenceInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._thicknessTexture?.coordinatesIndex ?? 0, this._thicknessTexture?.level ?? 0), this._texture && (0, sQ.A)(this._texture, ss, "iridescence"), this._thicknessTexture && (0, sQ.A)(this._thicknessTexture, ss, "iridescenceThickness")), ss.updateFloat4("vIridescenceParams", this.intensity, this.indexOfRefraction, this.minimumThickness, this.maximumThickness)), Qs.texturesEnabled && (this._texture && os.d.IridescenceTextureEnabled && ss.setTexture("iridescenceSampler", this._texture), this._thicknessTexture && os.d.IridescenceTextureEnabled && ss.setTexture("iridescenceThicknessSampler", this._thicknessTexture))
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
        addFallbacks(ss, Qs, fs) {
          return ss.IRIDESCENCE && Qs.addFallback(fs++, "IRIDESCENCE"), fs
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
      }, Qs = new WeakMap, fs = new WeakMap, Ts = new WeakMap, (() => {
        const Qs = "function" === typeof Symbol && Symbol.metadata ? Object.create(Hs[Symbol.metadata] ?? null) : void 0;
        ws = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Ds = [(0, Zs.J)()], Ks = [(0, Zs.J)()], ls = [(0, Zs.J)()], Fs = [(0, Zs.J)()], vs = [(0, Zs.B)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Us = [(0, Zs.B)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], (0, hs.i)(ss, null, ws, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isEnabled" in ss,
            get: ss => ss.isEnabled,
            set: (ss, Qs) => {
              ss.isEnabled = Qs
            }
          },
          metadata: Qs
        }, as, Bs), (0, hs.i)(ss, null, vs, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ss => "texture" in ss,
            get: ss => ss.texture,
            set: (ss, Qs) => {
              ss.texture = Qs
            }
          },
          metadata: Qs
        }, Gs, Cs), (0, hs.i)(ss, null, Us, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "thicknessTexture" in ss,
            get: ss => ss.thicknessTexture,
            set: (ss, Qs) => {
              ss.thicknessTexture = Qs
            }
          },
          metadata: Qs
        }, ks, Ls), (0, hs.i)(null, null, Ds, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "intensity" in ss,
            get: ss => ss.intensity,
            set: (ss, Qs) => {
              ss.intensity = Qs
            }
          },
          metadata: Qs
        }, Os, As), (0, hs.i)(null, null, Ks, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: ss => "minimumThickness" in ss,
            get: ss => ss.minimumThickness,
            set: (ss, Qs) => {
              ss.minimumThickness = Qs
            }
          },
          metadata: Qs
        }, Ms, ys), (0, hs.i)(null, null, ls, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: ss => "maximumThickness" in ss,
            get: ss => ss.maximumThickness,
            set: (ss, Qs) => {
              ss.maximumThickness = Qs
            }
          },
          metadata: Qs
        }, es, ns), (0, hs.i)(null, null, Fs, {
          kind: "field",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: ss => "indexOfRefraction" in ss,
            get: ss => ss.indexOfRefraction,
            set: (ss, Qs) => {
              ss.indexOfRefraction = Qs
            }
          },
          metadata: Qs
        }, Ns, cs), Qs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Qs
        })
      })(), ss._DefaultMinimumThickness = 100, ss._DefaultMaximumThickness = 400, ss._DefaultIndexOfRefraction = 1.3, ss
    })();
    class DQ extends Es.c {
      constructor() {
        super(...arguments), this.ANISOTROPIC = !1, this.ANISOTROPIC_TEXTURE = !1, this.ANISOTROPIC_TEXTUREDIRECTUV = 0, this.ANISOTROPIC_LEGACY = !1, this.MAINUV1 = !1
      }
    }
    let KQ = (() => {
      var ss, Qs, fs, Ts;
      let ws, Ds, Ks, ls, Fs, vs = zs.b,
        Us = [],
        Hs = [],
        as = [],
        Bs = [],
        Os = [],
        As = [],
        Ms = [],
        ys = [],
        es = [],
        ns = [];
      return ss = class extends vs {
        get isEnabled() {
          return (0, hs.e)(this, Qs, "f")
        }
        set isEnabled(ss) {
          (0, hs.h)(this, Qs, ss, "f")
        }
        set angle(ss) {
          this.direction.x = Math.cos(ss), this.direction.y = Math.sin(ss)
        }
        get angle() {
          return Math.atan2(this.direction.y, this.direction.x)
        }
        get texture() {
          return (0, hs.e)(this, fs, "f")
        }
        set texture(ss) {
          (0, hs.h)(this, fs, ss, "f")
        }
        get legacy() {
          return (0, hs.e)(this, Ts, "f")
        }
        set legacy(ss) {
          (0, hs.h)(this, Ts, ss, "f")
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
          let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(ss, "PBRAnisotropic", 110, new DQ, ws), this._isEnabled = !1, Qs.set(this, (0, hs.l)(this, Us, !1)), this.intensity = ((0, hs.l)(this, Hs), (0, hs.l)(this, as, 1)), this.direction = ((0, hs.l)(this, Bs), (0, hs.l)(this, Os, new is.k(1, 0))), this._texture = ((0, hs.l)(this, As), null), fs.set(this, (0, hs.l)(this, Ms, null)), this._legacy = ((0, hs.l)(this, ys), !1), Ts.set(this, (0, hs.l)(this, es, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, hs.l)(this, ns), this._internalMarkAllSubMeshesAsTexturesDirty = ss._dirtyCallbacks[1], this._internalMarkAllSubMeshesAsMiscDirty = ss._dirtyCallbacks[16]
        }
        isReadyForSubMesh(ss, Qs) {
          return !this._isEnabled || !(ss._areTexturesDirty && Qs.texturesEnabled && this._texture && os.d.AnisotropicTextureEnabled && !this._texture.isReadyOrNotBlocking())
        }
        prepareDefinesBeforeAttributes(ss, Qs, fs) {
          this._isEnabled ? (ss.ANISOTROPIC = this._isEnabled, this._isEnabled && !fs.isVerticesDataPresent(Vs.n.TangentKind) && (ss._needUVs = !0, ss.MAINUV1 = !0), ss._areTexturesDirty && Qs.texturesEnabled && (this._texture && os.d.AnisotropicTextureEnabled ? (0, sQ.bb)(this._texture, ss, "ANISOTROPIC_TEXTURE") : ss.ANISOTROPIC_TEXTURE = !1), ss._areMiscDirty && (ss.ANISOTROPIC_LEGACY = this._legacy)) : (ss.ANISOTROPIC = !1, ss.ANISOTROPIC_TEXTURE = !1, ss.ANISOTROPIC_TEXTUREDIRECTUV = 0, ss.ANISOTROPIC_LEGACY = !1)
        }
        bindForSubMesh(ss, Qs) {
          if (!this._isEnabled) return;
          const fs = this._material.isFrozen;
          ss.useUbo && fs && ss.isSync || (this._texture && os.d.AnisotropicTextureEnabled && (ss.updateFloat2("vAnisotropyInfos", this._texture.coordinatesIndex, this._texture.level), (0, sQ.A)(this._texture, ss, "anisotropy")), ss.updateFloat3("vAnisotropy", this.direction.x, this.direction.y, this.intensity)), Qs.texturesEnabled && this._texture && os.d.AnisotropicTextureEnabled && ss.setTexture("anisotropySampler", this._texture)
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
        addFallbacks(ss, Qs, fs) {
          return ss.ANISOTROPIC && Qs.addFallback(fs++, "ANISOTROPIC"), fs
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
        parse(ss, Qs, fs) {
          super.parse(ss, Qs, fs), void 0 === ss.legacy && (this.legacy = !0)
        }
      }, Qs = new WeakMap, fs = new WeakMap, Ts = new WeakMap, (() => {
        const Qs = "function" === typeof Symbol && Symbol.metadata ? Object.create(vs[Symbol.metadata] ?? null) : void 0;
        ws = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Ds = [(0, Zs.J)()], Ks = [(0, Zs.D)()], ls = [(0, Zs.B)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Fs = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsMiscDirty")], (0, hs.i)(ss, null, ws, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isEnabled" in ss,
            get: ss => ss.isEnabled,
            set: (ss, Qs) => {
              ss.isEnabled = Qs
            }
          },
          metadata: Qs
        }, Us, Hs), (0, hs.i)(ss, null, ls, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ss => "texture" in ss,
            get: ss => ss.texture,
            set: (ss, Qs) => {
              ss.texture = Qs
            }
          },
          metadata: Qs
        }, Ms, ys), (0, hs.i)(ss, null, Fs, {
          kind: "accessor",
          name: "legacy",
          static: !1,
          private: !1,
          access: {
            has: ss => "legacy" in ss,
            get: ss => ss.legacy,
            set: (ss, Qs) => {
              ss.legacy = Qs
            }
          },
          metadata: Qs
        }, es, ns), (0, hs.i)(null, null, Ds, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "intensity" in ss,
            get: ss => ss.intensity,
            set: (ss, Qs) => {
              ss.intensity = Qs
            }
          },
          metadata: Qs
        }, as, Bs), (0, hs.i)(null, null, Ks, {
          kind: "field",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: ss => "direction" in ss,
            get: ss => ss.direction,
            set: (ss, Qs) => {
              ss.direction = Qs
            }
          },
          metadata: Qs
        }, Os, As), Qs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Qs
        })
      })(), ss
    })();
    class lQ extends Es.c {
      constructor() {
        super(...arguments), this.SHEEN = !1, this.SHEEN_TEXTURE = !1, this.SHEEN_GAMMATEXTURE = !1, this.SHEEN_TEXTURE_ROUGHNESS = !1, this.SHEEN_TEXTUREDIRECTUV = 0, this.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0, this.SHEEN_LINKWITHALBEDO = !1, this.SHEEN_ROUGHNESS = !1, this.SHEEN_ALBEDOSCALING = !1, this.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1
      }
    }
    let FQ = (() => {
      var ss, Qs, fs, Ts, ws, Ds, Ks, ls;
      let Fs, vs, Us, Hs, as, Bs, Os, As, Ms, ys = zs.b,
        es = [],
        ns = [],
        Ns = [],
        cs = [],
        Gs = [],
        Cs = [],
        ks = [],
        Ls = [],
        ds = [],
        ts = [],
        rs = [],
        us = [],
        Is = [],
        ps = [],
        xs = [],
        qs = [],
        ms = [],
        is = [];
      return ss = class extends ys {
        get isEnabled() {
          return (0, hs.e)(this, Qs, "f")
        }
        set isEnabled(ss) {
          (0, hs.h)(this, Qs, ss, "f")
        }
        get linkSheenWithAlbedo() {
          return (0, hs.e)(this, fs, "f")
        }
        set linkSheenWithAlbedo(ss) {
          (0, hs.h)(this, fs, ss, "f")
        }
        get texture() {
          return (0, hs.e)(this, Ts, "f")
        }
        set texture(ss) {
          (0, hs.h)(this, Ts, ss, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, hs.e)(this, ws, "f")
        }
        set useRoughnessFromMainTexture(ss) {
          (0, hs.h)(this, ws, ss, "f")
        }
        get roughness() {
          return (0, hs.e)(this, Ds, "f")
        }
        set roughness(ss) {
          (0, hs.h)(this, Ds, ss, "f")
        }
        get textureRoughness() {
          return (0, hs.e)(this, Ks, "f")
        }
        set textureRoughness(ss) {
          (0, hs.h)(this, Ks, ss, "f")
        }
        get albedoScaling() {
          return (0, hs.e)(this, ls, "f")
        }
        set albedoScaling(ss) {
          (0, hs.h)(this, ls, ss, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(ss) {
          let Fs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(ss, "Sheen", 120, new lQ, Fs), this._isEnabled = !1, Qs.set(this, (0, hs.l)(this, es, !1)), this._linkSheenWithAlbedo = ((0, hs.l)(this, ns), !1), fs.set(this, (0, hs.l)(this, Ns, !1)), this.intensity = ((0, hs.l)(this, cs), (0, hs.l)(this, Gs, 1)), this.color = ((0, hs.l)(this, Cs), (0, hs.l)(this, ks, Ws.d.White())), this._texture = ((0, hs.l)(this, Ls), null), Ts.set(this, (0, hs.l)(this, ds, null)), this._useRoughnessFromMainTexture = ((0, hs.l)(this, ts), !0), ws.set(this, (0, hs.l)(this, rs, !0)), this._roughness = ((0, hs.l)(this, us), null), Ds.set(this, (0, hs.l)(this, Is, null)), this._textureRoughness = ((0, hs.l)(this, ps), null), Ks.set(this, (0, hs.l)(this, xs, null)), this._albedoScaling = ((0, hs.l)(this, qs), !1), ls.set(this, (0, hs.l)(this, ms, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, hs.l)(this, is), this._internalMarkAllSubMeshesAsTexturesDirty = ss._dirtyCallbacks[1]
        }
        isReadyForSubMesh(ss, Qs) {
          if (!this._isEnabled) return !0;
          if (ss._areTexturesDirty && Qs.texturesEnabled) {
            if (this._texture && os.d.SheenTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && os.d.SheenTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(ss, Qs) {
          this._isEnabled ? (ss.SHEEN = !0, ss.SHEEN_LINKWITHALBEDO = this._linkSheenWithAlbedo, ss.SHEEN_ROUGHNESS = null !== this._roughness, ss.SHEEN_ALBEDOSCALING = this._albedoScaling, ss.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, ss._areTexturesDirty && Qs.texturesEnabled && (this._texture && os.d.SheenTextureEnabled ? ((0, sQ.bb)(this._texture, ss, "SHEEN_TEXTURE"), ss.SHEEN_GAMMATEXTURE = this._texture.gammaSpace) : ss.SHEEN_TEXTURE = !1, this._textureRoughness && os.d.SheenTextureEnabled ? (0, sQ.bb)(this._textureRoughness, ss, "SHEEN_TEXTURE_ROUGHNESS") : ss.SHEEN_TEXTURE_ROUGHNESS = !1)) : (ss.SHEEN = !1, ss.SHEEN_TEXTURE = !1, ss.SHEEN_TEXTURE_ROUGHNESS = !1, ss.SHEEN_LINKWITHALBEDO = !1, ss.SHEEN_ROUGHNESS = !1, ss.SHEEN_ALBEDOSCALING = !1, ss.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, ss.SHEEN_GAMMATEXTURE = !1, ss.SHEEN_TEXTUREDIRECTUV = 0, ss.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0)
        }
        bindForSubMesh(ss, Qs, fs, Ts) {
          if (!this._isEnabled) return;
          const ws = Ts.materialDefines,
            Ds = this._material.isFrozen;
          ss.useUbo && Ds && ss.isSync || ((this._texture || this._textureRoughness) && os.d.SheenTextureEnabled && (ss.updateFloat4("vSheenInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, sQ.A)(this._texture, ss, "sheen"), this._textureRoughness && !ws.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, sQ.A)(this._textureRoughness, ss, "sheenRoughness")), ss.updateFloat4("vSheenColor", this.color.r, this.color.g, this.color.b, this.intensity), null !== this._roughness && ss.updateFloat("vSheenRoughness", this._roughness)), Qs.texturesEnabled && (this._texture && os.d.SheenTextureEnabled && ss.setTexture("sheenSampler", this._texture), this._textureRoughness && !ws.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && os.d.SheenTextureEnabled && ss.setTexture("sheenRoughnessSampler", this._textureRoughness))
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
        addFallbacks(ss, Qs, fs) {
          return ss.SHEEN && Qs.addFallback(fs++, "SHEEN"), fs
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
      }, Qs = new WeakMap, fs = new WeakMap, Ts = new WeakMap, ws = new WeakMap, Ds = new WeakMap, Ks = new WeakMap, ls = new WeakMap, (() => {
        const Qs = "function" === typeof Symbol && Symbol.metadata ? Object.create(ys[Symbol.metadata] ?? null) : void 0;
        Fs = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], vs = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Us = [(0, Zs.J)()], Hs = [(0, Zs.p)()], as = [(0, Zs.B)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Bs = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Os = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], As = [(0, Zs.B)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Ms = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], (0, hs.i)(ss, null, Fs, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isEnabled" in ss,
            get: ss => ss.isEnabled,
            set: (ss, Qs) => {
              ss.isEnabled = Qs
            }
          },
          metadata: Qs
        }, es, ns), (0, hs.i)(ss, null, vs, {
          kind: "accessor",
          name: "linkSheenWithAlbedo",
          static: !1,
          private: !1,
          access: {
            has: ss => "linkSheenWithAlbedo" in ss,
            get: ss => ss.linkSheenWithAlbedo,
            set: (ss, Qs) => {
              ss.linkSheenWithAlbedo = Qs
            }
          },
          metadata: Qs
        }, Ns, cs), (0, hs.i)(ss, null, as, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ss => "texture" in ss,
            get: ss => ss.texture,
            set: (ss, Qs) => {
              ss.texture = Qs
            }
          },
          metadata: Qs
        }, ds, ts), (0, hs.i)(ss, null, Bs, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "useRoughnessFromMainTexture" in ss,
            get: ss => ss.useRoughnessFromMainTexture,
            set: (ss, Qs) => {
              ss.useRoughnessFromMainTexture = Qs
            }
          },
          metadata: Qs
        }, rs, us), (0, hs.i)(ss, null, Os, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: ss => "roughness" in ss,
            get: ss => ss.roughness,
            set: (ss, Qs) => {
              ss.roughness = Qs
            }
          },
          metadata: Qs
        }, Is, ps), (0, hs.i)(ss, null, As, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: ss => "textureRoughness" in ss,
            get: ss => ss.textureRoughness,
            set: (ss, Qs) => {
              ss.textureRoughness = Qs
            }
          },
          metadata: Qs
        }, xs, qs), (0, hs.i)(ss, null, Ms, {
          kind: "accessor",
          name: "albedoScaling",
          static: !1,
          private: !1,
          access: {
            has: ss => "albedoScaling" in ss,
            get: ss => ss.albedoScaling,
            set: (ss, Qs) => {
              ss.albedoScaling = Qs
            }
          },
          metadata: Qs
        }, ms, is), (0, hs.i)(null, null, Us, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "intensity" in ss,
            get: ss => ss.intensity,
            set: (ss, Qs) => {
              ss.intensity = Qs
            }
          },
          metadata: Qs
        }, Gs, Cs), (0, hs.i)(null, null, Hs, {
          kind: "field",
          name: "color",
          static: !1,
          private: !1,
          access: {
            has: ss => "color" in ss,
            get: ss => ss.color,
            set: (ss, Qs) => {
              ss.color = Qs
            }
          },
          metadata: Qs
        }, ks, Ls), Qs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Qs
        })
      })(), ss
    })();
    class vQ extends Es.c {
      constructor() {
        super(...arguments), this.SUBSURFACE = !1, this.SS_REFRACTION = !1, this.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_TRANSLUCENCY = !1, this.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_SCATTERING = !1, this.SS_DISPERSION = !1, this.SS_THICKNESSANDMASK_TEXTURE = !1, this.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, this.SS_HAS_THICKNESS = !1, this.SS_REFRACTIONINTENSITY_TEXTURE = !1, this.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, this.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, this.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, this.SS_REFRACTIONMAP_3D = !1, this.SS_REFRACTIONMAP_OPPOSITEZ = !1, this.SS_LODINREFRACTIONALPHA = !1, this.SS_GAMMAREFRACTION = !1, this.SS_RGBDREFRACTION = !1, this.SS_LINEARSPECULARREFRACTION = !1, this.SS_LINKREFRACTIONTOTRANSPARENCY = !1, this.SS_ALBEDOFORREFRACTIONTINT = !1, this.SS_ALBEDOFORTRANSLUCENCYTINT = !1, this.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.SS_USE_THICKNESS_AS_DEPTH = !1, this.SS_USE_GLTF_TEXTURES = !1, this.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1, this.SS_TRANSLUCENCY_LEGACY = !1
      }
    }
    let UQ = (() => {
      var ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us, Hs, as, Bs, Os, As, Ms;
      let ys, es, ns, Ns, cs, Gs, Cs, ks, Ls, ds, ts, rs, us, Is, ps, xs, qs, ms, Vs, Es, Ys, gs, bs, Xs, Rs, Ps, Ss, QQ, fQ, TQ, wQ = zs.b,
        DQ = [],
        KQ = [],
        lQ = [],
        FQ = [],
        UQ = [],
        HQ = [],
        aQ = [],
        BQ = [],
        OQ = [],
        AQ = [],
        MQ = [],
        yQ = [],
        eQ = [],
        nQ = [],
        NQ = [],
        cQ = [],
        GQ = [],
        jQ = [],
        CQ = [],
        kQ = [],
        hQ = [],
        ZQ = [],
        LQ = [],
        dQ = [],
        tQ = [],
        JQ = [],
        rQ = [],
        uQ = [],
        IQ = [],
        pQ = [],
        xQ = [],
        qQ = [],
        mQ = [],
        iQ = [],
        VQ = [],
        EQ = [],
        zQ = [],
        YQ = [],
        gQ = [],
        bQ = [],
        WQ = [],
        XQ = [],
        RQ = [],
        PQ = [],
        oQ = [],
        SQ = [],
        sf = [],
        Qf = [],
        ff = [],
        Tf = [],
        wf = [],
        Df = [],
        Kf = [],
        lf = [],
        Ff = [],
        vf = [],
        Uf = [],
        Hf = [],
        af = [],
        Bf = [];
      return ss = class extends wQ {
        get isRefractionEnabled() {
          return (0, hs.e)(this, Qs, "f")
        }
        set isRefractionEnabled(ss) {
          (0, hs.h)(this, Qs, ss, "f")
        }
        get isTranslucencyEnabled() {
          return (0, hs.e)(this, fs, "f")
        }
        set isTranslucencyEnabled(ss) {
          (0, hs.h)(this, fs, ss, "f")
        }
        get isDispersionEnabled() {
          return (0, hs.e)(this, Ts, "f")
        }
        set isDispersionEnabled(ss) {
          (0, hs.h)(this, Ts, ss, "f")
        }
        get isScatteringEnabled() {
          return (0, hs.e)(this, ws, "f")
        }
        set isScatteringEnabled(ss) {
          (0, hs.h)(this, ws, ss, "f")
        }
        get scatteringDiffusionProfile() {
          return this._scene.subSurfaceConfiguration ? this._scene.subSurfaceConfiguration.ssDiffusionProfileColors[this._scatteringDiffusionProfileIndex] : null
        }
        set scatteringDiffusionProfile(ss) {
          this._scene.enableSubSurfaceForPrePass() && ss && (this._scatteringDiffusionProfileIndex = this._scene.subSurfaceConfiguration.addDiffusionProfile(ss))
        }
        get useAlbedoToTintRefraction() {
          return (0, hs.e)(this, Ds, "f")
        }
        set useAlbedoToTintRefraction(ss) {
          (0, hs.h)(this, Ds, ss, "f")
        }
        get useAlbedoToTintTranslucency() {
          return (0, hs.e)(this, Ks, "f")
        }
        set useAlbedoToTintTranslucency(ss) {
          (0, hs.h)(this, Ks, ss, "f")
        }
        get thicknessTexture() {
          return (0, hs.e)(this, ls, "f")
        }
        set thicknessTexture(ss) {
          (0, hs.h)(this, ls, ss, "f")
        }
        get refractionTexture() {
          return (0, hs.e)(this, Fs, "f")
        }
        set refractionTexture(ss) {
          (0, hs.h)(this, Fs, ss, "f")
        }
        get indexOfRefraction() {
          return (0, hs.e)(this, vs, "f")
        }
        set indexOfRefraction(ss) {
          (0, hs.h)(this, vs, ss, "f")
        }
        get volumeIndexOfRefraction() {
          return this._volumeIndexOfRefraction >= 1 ? this._volumeIndexOfRefraction : this._indexOfRefraction
        }
        set volumeIndexOfRefraction(ss) {
          const Qs = ss >= 1 ? ss : -1;
          this._volumeIndexOfRefraction !== Qs && (this._volumeIndexOfRefraction = Qs, this._markAllSubMeshesAsTexturesDirty())
        }
        get invertRefractionY() {
          return (0, hs.e)(this, Us, "f")
        }
        set invertRefractionY(ss) {
          (0, hs.h)(this, Us, ss, "f")
        }
        get linkRefractionWithTransparency() {
          return (0, hs.e)(this, Hs, "f")
        }
        set linkRefractionWithTransparency(ss) {
          (0, hs.h)(this, Hs, ss, "f")
        }
        get useMaskFromThicknessTexture() {
          return (0, hs.e)(this, as, "f")
        }
        set useMaskFromThicknessTexture(ss) {
          (0, hs.h)(this, as, ss, "f")
        }
        get refractionIntensityTexture() {
          return (0, hs.e)(this, Bs, "f")
        }
        set refractionIntensityTexture(ss) {
          (0, hs.h)(this, Bs, ss, "f")
        }
        get translucencyIntensityTexture() {
          return (0, hs.e)(this, Os, "f")
        }
        set translucencyIntensityTexture(ss) {
          (0, hs.h)(this, Os, ss, "f")
        }
        get translucencyColorTexture() {
          return (0, hs.e)(this, As, "f")
        }
        set translucencyColorTexture(ss) {
          (0, hs.h)(this, As, ss, "f")
        }
        get useGltfStyleTextures() {
          return (0, hs.e)(this, Ms, "f")
        }
        set useGltfStyleTextures(ss) {
          (0, hs.h)(this, Ms, ss, "f")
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
        constructor(ys) {
          let es = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(ys, "PBRSubSurface", 130, new vQ, es), this._isRefractionEnabled = !1, Qs.set(this, (0, hs.l)(this, DQ, !1)), this._isTranslucencyEnabled = ((0, hs.l)(this, KQ), !1), fs.set(this, (0, hs.l)(this, lQ, !1)), this._isDispersionEnabled = ((0, hs.l)(this, FQ), !1), Ts.set(this, (0, hs.l)(this, UQ, !1)), this._isScatteringEnabled = ((0, hs.l)(this, HQ), !1), ws.set(this, (0, hs.l)(this, aQ, !1)), this._scatteringDiffusionProfileIndex = ((0, hs.l)(this, BQ), (0, hs.l)(this, OQ, 0)), this.refractionIntensity = ((0, hs.l)(this, AQ), (0, hs.l)(this, MQ, 1)), this.translucencyIntensity = ((0, hs.l)(this, yQ), (0, hs.l)(this, eQ, 1)), this._useAlbedoToTintRefraction = ((0, hs.l)(this, nQ), !1), Ds.set(this, (0, hs.l)(this, NQ, !1)), this._useAlbedoToTintTranslucency = ((0, hs.l)(this, cQ), !1), Ks.set(this, (0, hs.l)(this, GQ, !1)), this._thicknessTexture = ((0, hs.l)(this, jQ), null), ls.set(this, (0, hs.l)(this, CQ, null)), this._refractionTexture = ((0, hs.l)(this, kQ), null), Fs.set(this, (0, hs.l)(this, hQ, null)), this._indexOfRefraction = ((0, hs.l)(this, ZQ), 1.5), vs.set(this, (0, hs.l)(this, LQ, 1.5)), this._volumeIndexOfRefraction = ((0, hs.l)(this, dQ), (0, hs.l)(this, tQ, -1)), this._invertRefractionY = ((0, hs.l)(this, JQ), !1), Us.set(this, (0, hs.l)(this, rQ, !1)), this._linkRefractionWithTransparency = ((0, hs.l)(this, uQ), !1), Hs.set(this, (0, hs.l)(this, IQ, !1)), this.minimumThickness = ((0, hs.l)(this, pQ), (0, hs.l)(this, xQ, 0)), this.maximumThickness = ((0, hs.l)(this, qQ), (0, hs.l)(this, mQ, 1)), this.useThicknessAsDepth = ((0, hs.l)(this, iQ), (0, hs.l)(this, VQ, !1)), this.tintColor = ((0, hs.l)(this, EQ), (0, hs.l)(this, zQ, Ws.d.White())), this.tintColorAtDistance = ((0, hs.l)(this, YQ), (0, hs.l)(this, gQ, 1)), this.dispersion = ((0, hs.l)(this, bQ), (0, hs.l)(this, WQ, 0)), this.diffusionDistance = ((0, hs.l)(this, XQ), (0, hs.l)(this, RQ, Ws.d.White())), this._useMaskFromThicknessTexture = ((0, hs.l)(this, PQ), !1), as.set(this, (0, hs.l)(this, oQ, !1)), this._refractionIntensityTexture = ((0, hs.l)(this, SQ), null), Bs.set(this, (0, hs.l)(this, sf, null)), this._translucencyIntensityTexture = ((0, hs.l)(this, Qf), null), Os.set(this, (0, hs.l)(this, ff, null)), this.translucencyColor = ((0, hs.l)(this, Tf), (0, hs.l)(this, wf, null)), this._translucencyColorTexture = ((0, hs.l)(this, Df), null), As.set(this, (0, hs.l)(this, Kf, null)), this._useGltfStyleTextures = ((0, hs.l)(this, lf), !0), Ms.set(this, (0, hs.l)(this, Ff, !0)), this.applyAlbedoAfterSubSurface = ((0, hs.l)(this, vf), (0, hs.l)(this, Uf, ss.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE)), this.legacyTranslucency = ((0, hs.l)(this, Hf), (0, hs.l)(this, af, ss.DEFAULT_LEGACY_TRANSLUCENCY)), this._scene = (0, hs.l)(this, Bf), this._scene = ys.Rm(), this.registerForExtraEvents = !0, this._internalMarkAllSubMeshesAsTexturesDirty = ys._dirtyCallbacks[1], this._internalMarkScenePrePassDirty = ys._dirtyCallbacks[32]
        }
        isReadyForSubMesh(ss, Qs) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return !0;
          if (ss._areTexturesDirty && Qs.texturesEnabled) {
            if (this._thicknessTexture && os.d.ThicknessTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1;
            if (this._refractionIntensityTexture && os.d.RefractionIntensityTextureEnabled && !this._refractionIntensityTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyColorTexture && os.d.TranslucencyColorTextureEnabled && !this._translucencyColorTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyIntensityTexture && os.d.TranslucencyIntensityTextureEnabled && !this._translucencyIntensityTexture.isReadyOrNotBlocking()) return !1;
            const ss = this._getRefractionTexture(Qs);
            if (ss && os.d.RefractionTextureEnabled && !ss.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(ss, Qs) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return ss.SUBSURFACE = !1, ss.SS_DISPERSION = !1, ss.SS_TRANSLUCENCY = !1, ss.SS_SCATTERING = !1, ss.SS_REFRACTION = !1, ss.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, ss.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, ss.SS_THICKNESSANDMASK_TEXTURE = !1, ss.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, ss.SS_HAS_THICKNESS = !1, ss.SS_REFRACTIONINTENSITY_TEXTURE = !1, ss.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, ss.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, ss.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, ss.SS_REFRACTIONMAP_3D = !1, ss.SS_REFRACTIONMAP_OPPOSITEZ = !1, ss.SS_LODINREFRACTIONALPHA = !1, ss.SS_GAMMAREFRACTION = !1, ss.SS_RGBDREFRACTION = !1, ss.SS_LINEARSPECULARREFRACTION = !1, ss.SS_LINKREFRACTIONTOTRANSPARENCY = !1, ss.SS_ALBEDOFORREFRACTIONTINT = !1, ss.SS_ALBEDOFORTRANSLUCENCYTINT = !1, ss.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, ss.SS_USE_THICKNESS_AS_DEPTH = !1, ss.SS_USE_GLTF_TEXTURES = !1, ss.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, ss.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, ss.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, void(ss.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1);
          if (ss._areTexturesDirty) {
            if (ss.SUBSURFACE = !0, ss.SS_DISPERSION = this._isDispersionEnabled, ss.SS_TRANSLUCENCY = this._isTranslucencyEnabled, ss.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, ss.SS_TRANSLUCENCY_LEGACY = this.legacyTranslucency, ss.SS_SCATTERING = this._isScatteringEnabled, ss.SS_THICKNESSANDMASK_TEXTURE = !1, ss.SS_REFRACTIONINTENSITY_TEXTURE = !1, ss.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, ss.SS_HAS_THICKNESS = !1, ss.SS_USE_GLTF_TEXTURES = !1, ss.SS_REFRACTION = !1, ss.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, ss.SS_REFRACTIONMAP_3D = !1, ss.SS_GAMMAREFRACTION = !1, ss.SS_RGBDREFRACTION = !1, ss.SS_LINEARSPECULARREFRACTION = !1, ss.SS_REFRACTIONMAP_OPPOSITEZ = !1, ss.SS_LODINREFRACTIONALPHA = !1, ss.SS_LINKREFRACTIONTOTRANSPARENCY = !1, ss.SS_ALBEDOFORREFRACTIONTINT = !1, ss.SS_ALBEDOFORTRANSLUCENCYTINT = !1, ss.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, ss.SS_USE_THICKNESS_AS_DEPTH = !1, ss.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, ss.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = this.applyAlbedoAfterSubSurface, ss._areTexturesDirty && Qs.texturesEnabled && (this._thicknessTexture && os.d.ThicknessTextureEnabled && (0, sQ.bb)(this._thicknessTexture, ss, "SS_THICKNESSANDMASK_TEXTURE"), this._refractionIntensityTexture && os.d.RefractionIntensityTextureEnabled && (0, sQ.bb)(this._refractionIntensityTexture, ss, "SS_REFRACTIONINTENSITY_TEXTURE"), this._translucencyIntensityTexture && os.d.TranslucencyIntensityTextureEnabled && (0, sQ.bb)(this._translucencyIntensityTexture, ss, "SS_TRANSLUCENCYINTENSITY_TEXTURE"), this._translucencyColorTexture && os.d.TranslucencyColorTextureEnabled && ((0, sQ.bb)(this._translucencyColorTexture, ss, "SS_TRANSLUCENCYCOLOR_TEXTURE"), ss.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = this._translucencyColorTexture.gammaSpace)), ss.SS_HAS_THICKNESS = this.maximumThickness - this.minimumThickness !== 0, ss.SS_USE_GLTF_TEXTURES = this._useGltfStyleTextures, ss.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._refractionIntensityTexture, ss.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._translucencyIntensityTexture, this._isRefractionEnabled && Qs.texturesEnabled) {
              const fs = this._getRefractionTexture(Qs);
              fs && os.d.RefractionTextureEnabled && (ss.SS_REFRACTION = !0, ss.SS_REFRACTIONMAP_3D = fs.isCube, ss.SS_GAMMAREFRACTION = fs.gammaSpace, ss.SS_RGBDREFRACTION = fs.isRGBD, ss.SS_LINEARSPECULARREFRACTION = fs.linearSpecularLOD, ss.SS_REFRACTIONMAP_OPPOSITEZ = this._scene.useRightHandedSystem && fs.isCube ? !fs.invertZ : fs.invertZ, ss.SS_LODINREFRACTIONALPHA = fs.lodLevelInAlpha, ss.SS_LINKREFRACTIONTOTRANSPARENCY = this._linkRefractionWithTransparency, ss.SS_ALBEDOFORREFRACTIONTINT = this._useAlbedoToTintRefraction, ss.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = fs.isCube && fs.boundingBoxSize, ss.SS_USE_THICKNESS_AS_DEPTH = this.useThicknessAsDepth)
            }
            this._isTranslucencyEnabled && (ss.SS_ALBEDOFORTRANSLUCENCYTINT = this._useAlbedoToTintTranslucency)
          }
        }
        hardBindForSubMesh(ss, Qs, fs, Ts) {
          if (this._isRefractionEnabled || this._isTranslucencyEnabled || this._isScatteringEnabled)
            if (0 === this.maximumThickness && 0 === this.minimumThickness) ss.updateFloat2("vThicknessParam", 0, 0);
            else {
              Ts.getRenderingMesh().getWorldMatrix().decompose(is.i.rO[0]);
              const Qs = Math.max(Math.abs(is.i.rO[0].x), Math.abs(is.i.rO[0].y), Math.abs(is.i.rO[0].z));
              ss.updateFloat2("vThicknessParam", this.minimumThickness * Qs, (this.maximumThickness - this.minimumThickness) * Qs)
            }
        }
        bindForSubMesh(ss, Qs, fs, Ts) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return;
          const ws = Ts.materialDefines,
            Ds = this._material.isFrozen,
            Ks = this._material.realTimeFiltering,
            ls = ws.LODBASEDMICROSFURACE,
            Fs = this._getRefractionTexture(Qs);
          if (!ss.useUbo || !Ds || !ss.isSync) {
            if (this._thicknessTexture && os.d.ThicknessTextureEnabled && (ss.updateFloat2("vThicknessInfos", this._thicknessTexture.coordinatesIndex, this._thicknessTexture.level), (0, sQ.A)(this._thicknessTexture, ss, "thickness")), this._refractionIntensityTexture && os.d.RefractionIntensityTextureEnabled && ws.SS_REFRACTIONINTENSITY_TEXTURE && (ss.updateFloat2("vRefractionIntensityInfos", this._refractionIntensityTexture.coordinatesIndex, this._refractionIntensityTexture.level), (0, sQ.A)(this._refractionIntensityTexture, ss, "refractionIntensity")), this._translucencyColorTexture && os.d.TranslucencyColorTextureEnabled && ws.SS_TRANSLUCENCYCOLOR_TEXTURE && (ss.updateFloat2("vTranslucencyColorInfos", this._translucencyColorTexture.coordinatesIndex, this._translucencyColorTexture.level), (0, sQ.A)(this._translucencyColorTexture, ss, "translucencyColor")), this._translucencyIntensityTexture && os.d.TranslucencyIntensityTextureEnabled && ws.SS_TRANSLUCENCYINTENSITY_TEXTURE && (ss.updateFloat2("vTranslucencyIntensityInfos", this._translucencyIntensityTexture.coordinatesIndex, this._translucencyIntensityTexture.level), (0, sQ.A)(this._translucencyIntensityTexture, ss, "translucencyIntensity")), Fs && os.d.RefractionTextureEnabled) {
              ss.JQs("refractionMatrix", Fs.getRefractionTextureMatrix());
              let Qs = 1;
              Fs.isCube || Fs.depth && (Qs = Fs.depth);
              const fs = Fs.getSize().width,
                Ts = this.volumeIndexOfRefraction;
              if (ss.updateFloat4("vRefractionInfos", Fs.level, 1 / Ts, Qs, this._invertRefractionY ? -1 : 1), ss.updateFloat4("vRefractionMicrosurfaceInfos", fs, Fs.lodGenerationScale, Fs.lodGenerationOffset, 1 / this.indexOfRefraction), Ks && ss.updateFloat2("vRefractionFilteringInfo", fs, Math.log2(fs)), Fs.boundingBoxSize) {
                const Qs = Fs;
                ss.updateVector3("vRefractionPosition", Qs.boundingBoxPosition), ss.updateVector3("vRefractionSize", Qs.boundingBoxSize)
              }
            }
            this._isScatteringEnabled && ss.updateFloat("scatteringDiffusionProfile", this._scatteringDiffusionProfileIndex), ss.updateColor3("vDiffusionDistance", this.diffusionDistance), ss.updateFloat4("vTintColor", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintColorAtDistance)), ss.updateColor4("vTranslucencyColor", this.translucencyColor ?? this.tintColor, 0), ss.updateFloat3("vSubSurfaceIntensity", this.refractionIntensity, this.translucencyIntensity, 0), ss.updateFloat("dispersion", this.dispersion)
          }
          Qs.texturesEnabled && (this._thicknessTexture && os.d.ThicknessTextureEnabled && ss.setTexture("thicknessSampler", this._thicknessTexture), this._refractionIntensityTexture && os.d.RefractionIntensityTextureEnabled && ws.SS_REFRACTIONINTENSITY_TEXTURE && ss.setTexture("refractionIntensitySampler", this._refractionIntensityTexture), this._translucencyIntensityTexture && os.d.TranslucencyIntensityTextureEnabled && ws.SS_TRANSLUCENCYINTENSITY_TEXTURE && ss.setTexture("translucencyIntensitySampler", this._translucencyIntensityTexture), this._translucencyColorTexture && os.d.TranslucencyColorTextureEnabled && ws.SS_TRANSLUCENCYCOLOR_TEXTURE && ss.setTexture("translucencyColorSampler", this._translucencyColorTexture), Fs && os.d.RefractionTextureEnabled && (ls ? ss.setTexture("refractionSampler", Fs) : (ss.setTexture("refractionSampler", Fs._lodTextureMid || Fs), ss.setTexture("refractionSamplerLow", Fs._lodTextureLow || Fs), ss.setTexture("refractionSamplerHigh", Fs._lodTextureHigh || Fs))))
        }
        _getRefractionTexture(ss) {
          return this._refractionTexture ? this._refractionTexture : this._isRefractionEnabled ? ss.environmentTexture : null
        }
        get disableAlphaBlending() {
          return this._isRefractionEnabled && this._linkRefractionWithTransparency
        }
        fillRenderTargetTextures(ss) {
          os.d.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && ss.push(this._refractionTexture)
        }
        hasTexture(ss) {
          return this._thicknessTexture === ss || (this._refractionTexture === ss || (this._refractionIntensityTexture === ss || (this._translucencyIntensityTexture === ss || this._translucencyColorTexture === ss)))
        }
        hasRenderTargetTextures() {
          return !!(os.d.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget)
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
        addFallbacks(ss, Qs, fs) {
          return ss.SS_SCATTERING && Qs.addFallback(fs++, "SS_SCATTERING"), ss.SS_TRANSLUCENCY && Qs.addFallback(fs++, "SS_TRANSLUCENCY"), fs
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
      }, Qs = new WeakMap, fs = new WeakMap, Ts = new WeakMap, ws = new WeakMap, Ds = new WeakMap, Ks = new WeakMap, ls = new WeakMap, Fs = new WeakMap, vs = new WeakMap, Us = new WeakMap, Hs = new WeakMap, as = new WeakMap, Bs = new WeakMap, Os = new WeakMap, As = new WeakMap, Ms = new WeakMap, (() => {
        const Qs = "function" === typeof Symbol && Symbol.metadata ? Object.create(wQ[Symbol.metadata] ?? null) : void 0;
        ys = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], es = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], ns = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Ns = [(0, Zs.J)(), (0, Zs.h)("_markScenePrePassDirty")], cs = [(0, Zs.J)()], Gs = [(0, Zs.J)()], Cs = [(0, Zs.J)()], ks = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Ls = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], ds = [(0, Zs.B)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], ts = [(0, Zs.B)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], rs = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], us = [(0, Zs.J)()], Is = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], ps = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], xs = [(0, Zs.J)()], qs = [(0, Zs.J)()], ms = [(0, Zs.J)()], Vs = [(0, Zs.p)()], Es = [(0, Zs.J)()], Ys = [(0, Zs.J)()], gs = [(0, Zs.p)()], bs = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Xs = [(0, Zs.B)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Rs = [(0, Zs.B)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Ps = [(0, Zs.p)()], Ss = [(0, Zs.B)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], QQ = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], fQ = [(0, Zs.J)()], TQ = [(0, Zs.J)()], (0, hs.i)(ss, null, ys, {
          kind: "accessor",
          name: "isRefractionEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isRefractionEnabled" in ss,
            get: ss => ss.isRefractionEnabled,
            set: (ss, Qs) => {
              ss.isRefractionEnabled = Qs
            }
          },
          metadata: Qs
        }, DQ, KQ), (0, hs.i)(ss, null, es, {
          kind: "accessor",
          name: "isTranslucencyEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isTranslucencyEnabled" in ss,
            get: ss => ss.isTranslucencyEnabled,
            set: (ss, Qs) => {
              ss.isTranslucencyEnabled = Qs
            }
          },
          metadata: Qs
        }, lQ, FQ), (0, hs.i)(ss, null, ns, {
          kind: "accessor",
          name: "isDispersionEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isDispersionEnabled" in ss,
            get: ss => ss.isDispersionEnabled,
            set: (ss, Qs) => {
              ss.isDispersionEnabled = Qs
            }
          },
          metadata: Qs
        }, UQ, HQ), (0, hs.i)(ss, null, Ns, {
          kind: "accessor",
          name: "isScatteringEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isScatteringEnabled" in ss,
            get: ss => ss.isScatteringEnabled,
            set: (ss, Qs) => {
              ss.isScatteringEnabled = Qs
            }
          },
          metadata: Qs
        }, aQ, BQ), (0, hs.i)(ss, null, ks, {
          kind: "accessor",
          name: "useAlbedoToTintRefraction",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAlbedoToTintRefraction" in ss,
            get: ss => ss.useAlbedoToTintRefraction,
            set: (ss, Qs) => {
              ss.useAlbedoToTintRefraction = Qs
            }
          },
          metadata: Qs
        }, NQ, cQ), (0, hs.i)(ss, null, Ls, {
          kind: "accessor",
          name: "useAlbedoToTintTranslucency",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAlbedoToTintTranslucency" in ss,
            get: ss => ss.useAlbedoToTintTranslucency,
            set: (ss, Qs) => {
              ss.useAlbedoToTintTranslucency = Qs
            }
          },
          metadata: Qs
        }, GQ, jQ), (0, hs.i)(ss, null, ds, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "thicknessTexture" in ss,
            get: ss => ss.thicknessTexture,
            set: (ss, Qs) => {
              ss.thicknessTexture = Qs
            }
          },
          metadata: Qs
        }, CQ, kQ), (0, hs.i)(ss, null, ts, {
          kind: "accessor",
          name: "refractionTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "refractionTexture" in ss,
            get: ss => ss.refractionTexture,
            set: (ss, Qs) => {
              ss.refractionTexture = Qs
            }
          },
          metadata: Qs
        }, hQ, ZQ), (0, hs.i)(ss, null, rs, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: ss => "indexOfRefraction" in ss,
            get: ss => ss.indexOfRefraction,
            set: (ss, Qs) => {
              ss.indexOfRefraction = Qs
            }
          },
          metadata: Qs
        }, LQ, dQ), (0, hs.i)(ss, null, Is, {
          kind: "accessor",
          name: "invertRefractionY",
          static: !1,
          private: !1,
          access: {
            has: ss => "invertRefractionY" in ss,
            get: ss => ss.invertRefractionY,
            set: (ss, Qs) => {
              ss.invertRefractionY = Qs
            }
          },
          metadata: Qs
        }, rQ, uQ), (0, hs.i)(ss, null, ps, {
          kind: "accessor",
          name: "linkRefractionWithTransparency",
          static: !1,
          private: !1,
          access: {
            has: ss => "linkRefractionWithTransparency" in ss,
            get: ss => ss.linkRefractionWithTransparency,
            set: (ss, Qs) => {
              ss.linkRefractionWithTransparency = Qs
            }
          },
          metadata: Qs
        }, IQ, pQ), (0, hs.i)(ss, null, bs, {
          kind: "accessor",
          name: "useMaskFromThicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "useMaskFromThicknessTexture" in ss,
            get: ss => ss.useMaskFromThicknessTexture,
            set: (ss, Qs) => {
              ss.useMaskFromThicknessTexture = Qs
            }
          },
          metadata: Qs
        }, oQ, SQ), (0, hs.i)(ss, null, Xs, {
          kind: "accessor",
          name: "refractionIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "refractionIntensityTexture" in ss,
            get: ss => ss.refractionIntensityTexture,
            set: (ss, Qs) => {
              ss.refractionIntensityTexture = Qs
            }
          },
          metadata: Qs
        }, sf, Qf), (0, hs.i)(ss, null, Rs, {
          kind: "accessor",
          name: "translucencyIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "translucencyIntensityTexture" in ss,
            get: ss => ss.translucencyIntensityTexture,
            set: (ss, Qs) => {
              ss.translucencyIntensityTexture = Qs
            }
          },
          metadata: Qs
        }, ff, Tf), (0, hs.i)(ss, null, Ss, {
          kind: "accessor",
          name: "translucencyColorTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "translucencyColorTexture" in ss,
            get: ss => ss.translucencyColorTexture,
            set: (ss, Qs) => {
              ss.translucencyColorTexture = Qs
            }
          },
          metadata: Qs
        }, Kf, lf), (0, hs.i)(ss, null, QQ, {
          kind: "accessor",
          name: "useGltfStyleTextures",
          static: !1,
          private: !1,
          access: {
            has: ss => "useGltfStyleTextures" in ss,
            get: ss => ss.useGltfStyleTextures,
            set: (ss, Qs) => {
              ss.useGltfStyleTextures = Qs
            }
          },
          metadata: Qs
        }, Ff, vf), (0, hs.i)(null, null, cs, {
          kind: "field",
          name: "_scatteringDiffusionProfileIndex",
          static: !1,
          private: !1,
          access: {
            has: ss => "_scatteringDiffusionProfileIndex" in ss,
            get: ss => ss._scatteringDiffusionProfileIndex,
            set: (ss, Qs) => {
              ss._scatteringDiffusionProfileIndex = Qs
            }
          },
          metadata: Qs
        }, OQ, AQ), (0, hs.i)(null, null, Gs, {
          kind: "field",
          name: "refractionIntensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "refractionIntensity" in ss,
            get: ss => ss.refractionIntensity,
            set: (ss, Qs) => {
              ss.refractionIntensity = Qs
            }
          },
          metadata: Qs
        }, MQ, yQ), (0, hs.i)(null, null, Cs, {
          kind: "field",
          name: "translucencyIntensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "translucencyIntensity" in ss,
            get: ss => ss.translucencyIntensity,
            set: (ss, Qs) => {
              ss.translucencyIntensity = Qs
            }
          },
          metadata: Qs
        }, eQ, nQ), (0, hs.i)(null, null, us, {
          kind: "field",
          name: "_volumeIndexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: ss => "_volumeIndexOfRefraction" in ss,
            get: ss => ss._volumeIndexOfRefraction,
            set: (ss, Qs) => {
              ss._volumeIndexOfRefraction = Qs
            }
          },
          metadata: Qs
        }, tQ, JQ), (0, hs.i)(null, null, xs, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: ss => "minimumThickness" in ss,
            get: ss => ss.minimumThickness,
            set: (ss, Qs) => {
              ss.minimumThickness = Qs
            }
          },
          metadata: Qs
        }, xQ, qQ), (0, hs.i)(null, null, qs, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: ss => "maximumThickness" in ss,
            get: ss => ss.maximumThickness,
            set: (ss, Qs) => {
              ss.maximumThickness = Qs
            }
          },
          metadata: Qs
        }, mQ, iQ), (0, hs.i)(null, null, ms, {
          kind: "field",
          name: "useThicknessAsDepth",
          static: !1,
          private: !1,
          access: {
            has: ss => "useThicknessAsDepth" in ss,
            get: ss => ss.useThicknessAsDepth,
            set: (ss, Qs) => {
              ss.useThicknessAsDepth = Qs
            }
          },
          metadata: Qs
        }, VQ, EQ), (0, hs.i)(null, null, Vs, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "tintColor" in ss,
            get: ss => ss.tintColor,
            set: (ss, Qs) => {
              ss.tintColor = Qs
            }
          },
          metadata: Qs
        }, zQ, YQ), (0, hs.i)(null, null, Es, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: ss => "tintColorAtDistance" in ss,
            get: ss => ss.tintColorAtDistance,
            set: (ss, Qs) => {
              ss.tintColorAtDistance = Qs
            }
          },
          metadata: Qs
        }, gQ, bQ), (0, hs.i)(null, null, Ys, {
          kind: "field",
          name: "dispersion",
          static: !1,
          private: !1,
          access: {
            has: ss => "dispersion" in ss,
            get: ss => ss.dispersion,
            set: (ss, Qs) => {
              ss.dispersion = Qs
            }
          },
          metadata: Qs
        }, WQ, XQ), (0, hs.i)(null, null, gs, {
          kind: "field",
          name: "diffusionDistance",
          static: !1,
          private: !1,
          access: {
            has: ss => "diffusionDistance" in ss,
            get: ss => ss.diffusionDistance,
            set: (ss, Qs) => {
              ss.diffusionDistance = Qs
            }
          },
          metadata: Qs
        }, RQ, PQ), (0, hs.i)(null, null, Ps, {
          kind: "field",
          name: "translucencyColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "translucencyColor" in ss,
            get: ss => ss.translucencyColor,
            set: (ss, Qs) => {
              ss.translucencyColor = Qs
            }
          },
          metadata: Qs
        }, wf, Df), (0, hs.i)(null, null, fQ, {
          kind: "field",
          name: "applyAlbedoAfterSubSurface",
          static: !1,
          private: !1,
          access: {
            has: ss => "applyAlbedoAfterSubSurface" in ss,
            get: ss => ss.applyAlbedoAfterSubSurface,
            set: (ss, Qs) => {
              ss.applyAlbedoAfterSubSurface = Qs
            }
          },
          metadata: Qs
        }, Uf, Hf), (0, hs.i)(null, null, TQ, {
          kind: "field",
          name: "legacyTranslucency",
          static: !1,
          private: !1,
          access: {
            has: ss => "legacyTranslucency" in ss,
            get: ss => ss.legacyTranslucency,
            set: (ss, Qs) => {
              ss.legacyTranslucency = Qs
            }
          },
          metadata: Qs
        }, af, Bf), Qs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Qs
        })
      })(), ss.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE = !1, ss.DEFAULT_LEGACY_TRANSLUCENCY = !1, ss
    })();
    var HQ = fs(42752),
      aQ = fs(42728),
      BQ = fs(42761),
      OQ = fs(42764),
      AQ = fs(42767),
      MQ = fs(42774),
      yQ = fs(42776),
      eQ = fs(42778),
      nQ = fs(42282);
    const NQ = {
      effect: null,
      subMesh: null
    };
    class cQ extends((0, yQ.c)((0, MQ.b)(Es.c))) {}
    class GQ extends((0, Xs.i)(cQ)) {
      constructor(ss) {
        super(ss), this.PBR = !0, this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.ALBEDO = !1, this.GAMMAALBEDO = !1, this.ALBEDODIRECTUV = 0, this.VERTEXCOLOR = !1, this.BASE_WEIGHT = !1, this.BASE_WEIGHTDIRECTUV = 0, this.BASE_DIFFUSE_ROUGHNESS = !1, this.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.AMBIENTINGRAYSCALE = !1, this.OPACITY = !1, this.VERTEXALPHA = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHAFROMALBEDO = !1, this.ALPHATESTVALUE = "0.5", this.SPECULAROVERALPHA = !1, this.RADIANCEOVERALPHA = !1, this.ALPHAFRESNEL = !1, this.LINEARALPHAFRESNEL = !1, this.PREMULTIPLYALPHA = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.GAMMAEMISSIVE = !1, this.REFLECTIVITY = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.MICROSURFACEFROMREFLECTIVITYMAP = !1, this.MICROSURFACEAUTOMATIC = !1, this.LODBASEDMICROSFURACE = !1, this.MICROSURFACEMAP = !1, this.MICROSURFACEMAPDIRECTUV = 0, this.METALLICWORKFLOW = !1, this.ROUGHNESSSTOREINMETALMAPALPHA = !1, this.ROUGHNESSSTOREINMETALMAPGREEN = !1, this.METALLNESSSTOREINMETALMAPBLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.METALLIC_REFLECTANCE = !1, this.METALLIC_REFLECTANCE_GAMMA = !1, this.METALLIC_REFLECTANCEDIRECTUV = 0, this.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = !1, this.REFLECTANCE = !1, this.REFLECTANCE_GAMMA = !1, this.REFLECTANCEDIRECTUV = 0, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.NORMAL = !1, this.TANGENT = !1, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.USELIGHTMAPASSHADOWMAP = !1, this.GAMMALIGHTMAP = !1, this.RGBDLIGHTMAP = !1, this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1, this.LINEARSPECULARREFLECTION = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.PBR = !0, this.NORMALXYSCALE = !0
      }
    }
    class jQ extends((0, eQ.d)(Ps.c)) {}
    let CQ = (() => {
      var ss, Qs;
      let Ts, ws = jQ,
        Ks = [],
        ls = [];
      return ss = class extends ws {
        get realTimeFiltering() {
          return this._realTimeFiltering
        }
        set realTimeFiltering(ss) {
          this._realTimeFiltering = ss, this.VTs(1)
        }
        get realTimeFilteringQuality() {
          return this._realTimeFilteringQuality
        }
        set realTimeFilteringQuality(ss) {
          this._realTimeFilteringQuality = ss, this.VTs(1)
        }
        get canRenderToMRT() {
          return !0
        }
        get debugMode() {
          return (0, hs.e)(this, Qs, "f")
        }
        set debugMode(ss) {
          (0, hs.h)(this, Qs, ss, "f")
        }
        constructor(fs, Ts) {
          super(fs, Ts, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || ss.ForceGLSL), this._directIntensity = 1, this._emissiveIntensity = 1, this._environmentIntensity = 1, this._specularIntensity = 1, this._lightingInfos = new is.n(this._directIntensity, this._emissiveIntensity, this._environmentIntensity, this._specularIntensity), this._disableBumpMap = !1, this._albedoTexture = null, this._baseWeightTexture = null, this._baseDiffuseRoughnessTexture = null, this._ambientTexture = null, this._ambientTextureStrength = 1, this._ambientTextureImpactOnAnalyticalLights = ss.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, this._opacityTexture = null, this._reflectionTexture = null, this._emissiveTexture = null, this._reflectivityTexture = null, this._metallicTexture = null, this._metallic = null, this._roughness = null, this._metallicF0Factor = 1, this._metallicReflectanceColor = Ws.d.White(), this._useOnlyMetallicFromMetallicReflectanceTexture = !1, this._metallicReflectanceTexture = null, this._reflectanceTexture = null, this._microSurfaceTexture = null, this._bumpTexture = null, this._lightmapTexture = null, this._ambientColor = new Ws.d(0, 0, 0), this._albedoColor = new Ws.d(1, 1, 1), this._baseWeight = 1, this._baseDiffuseRoughness = null, this._reflectivityColor = new Ws.d(1, 1, 1), this._reflectionColor = new Ws.d(1, 1, 1), this._emissiveColor = new Ws.d(0, 0, 0), this._microSurface = .9, this._useLightmapAsShadowmap = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromAlbedoTexture = !1, this._useSpecularOverAlpha = !0, this._useMicroSurfaceFromReflectivityMapAlpha = !1, this._useRoughnessFromMetallicTextureAlpha = !0, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallnessFromMetallicTextureBlue = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useAmbientInGrayScale = !1, this._useAutoMicroSurfaceFromReflectivityMap = !1, this._lightFalloff = ss.LIGHTFALLOFF_PHYSICAL, this._useRadianceOverAlpha = !0, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new ds.g(16), this._globalAmbientColor = new Ws.d(0, 0, 0), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, Qs.set(this, (0, hs.l)(this, Ks, 0)), this.debugLimit = ((0, hs.l)(this, ls), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this.brdf = new gs(this), this.clearCoat = new fQ(this), this.iridescence = new wQ(this), this.anisotropy = new KQ(this), this.sheen = new FQ(this), this.subSurface = new UQ(this), this.detailMap = new HQ.b(this), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), os.d.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = ps(this.Rm()), this.prePassConfiguration = new bs.d
        }
        get hasRenderTargetTextures() {
          return !!(os.d.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures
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
        isReadyForSubMesh(ss, Qs, fs) {
          this._uniformBufferLayoutBuilt || this.buildUniformLayout();
          const Ts = Qs._drawWrapper;
          if (Ts.effect && this.isFrozen && Ts._wasPreviouslyReady && Ts._wasPreviouslyUsingInstances === fs) return !0;
          Qs.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), Qs.materialDefines = new GQ(this._eventInfo.defineNames));
          const ws = Qs.materialDefines;
          if (this._isReadyForSubMesh(Qs)) return !0;
          const Ds = this.Rm(),
            Ks = Ds.tO();
          if (ws._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, Ds.texturesEnabled)) {
            if (this._albedoTexture && os.d.DiffuseTextureEnabled && !this._albedoTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseWeightTexture && os.d.BaseWeightTextureEnabled && !this._baseWeightTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseDiffuseRoughnessTexture && os.d.BaseDiffuseRoughnessTextureEnabled && !this._baseDiffuseRoughnessTexture.isReadyOrNotBlocking()) return !1;
            if (this._ambientTexture && os.d.AmbientTextureEnabled && !this._ambientTexture.isReadyOrNotBlocking()) return !1;
            if (this._opacityTexture && os.d.OpacityTextureEnabled && !this._opacityTexture.isReadyOrNotBlocking()) return !1;
            const ss = this._getReflectionTexture();
            if (ss && os.d.ReflectionTextureEnabled) {
              if (!ss.isReadyOrNotBlocking()) return !1;
              if (ss.irradianceTexture) {
                if (!ss.irradianceTexture.isReadyOrNotBlocking()) return !1
              } else if (!ss.sphericalPolynomial && ss.getInternalTexture()?._sphericalPolynomialPromise) return !1
            }
            if (this._lightmapTexture && os.d.LightmapTextureEnabled && !this._lightmapTexture.isReadyOrNotBlocking()) return !1;
            if (this._emissiveTexture && os.d.EmissiveTextureEnabled && !this._emissiveTexture.isReadyOrNotBlocking()) return !1;
            if (os.d.SpecularTextureEnabled) {
              if (this._metallicTexture) {
                if (!this._metallicTexture.isReadyOrNotBlocking()) return !1
              } else if (this._reflectivityTexture && !this._reflectivityTexture.isReadyOrNotBlocking()) return !1;
              if (this._metallicReflectanceTexture && !this._metallicReflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._reflectanceTexture && !this._reflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._microSurfaceTexture && !this._microSurfaceTexture.isReadyOrNotBlocking()) return !1
            }
            if (Ks.getCaps().standardDerivatives && this._bumpTexture && os.d.BumpTextureEnabled && !this._disableBumpMap && !this._bumpTexture.isReady()) return !1;
            if (this._environmentBRDFTexture && os.d.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1
          }
          if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = ws, this._eventInfo.subMesh = Qs, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
          if (ws._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
          if (ws.AREALIGHTUSED || ws.CLUSTLIGHT_BATCH)
            for (let Hs = 0; Hs < ss.lightSources.length; Hs++)
              if (!ss.lightSources[Hs]._isReady()) return !1;
          if (Ks.getCaps().standardDerivatives || ss.isVerticesDataPresent(Vs.n.NormalKind) || (ss.createNormals(!0), Ls.e.Warn("PBRMaterial: Normals have been created for the mesh: " + ss.name)), !(0, sQ.c)(Ds, ss, this._maxSimultaneousLights, this._disableLighting)) return !1;
          const ls = Qs.effect,
            Fs = ws._areLightsDisposed,
            vs = this._prepareEffect(ss, Qs.getRenderingMesh(), ws, this.onCompiled, this.onError, fs, null);
          let Us = !1;
          if (vs)
            if (this._onEffectCreatedObservable && (NQ.effect = vs, NQ.subMesh = Qs, this._onEffectCreatedObservable.notifyObservers(NQ)), this.allowShaderHotSwapping && ls && !vs.isReady()) {
              if (ws.markAsUnprocessed(), Us = this.isFrozen, Fs) return ws._areLightsDisposed = !0, !1
            } else Ds.resetCachedMaterial(), Qs.setEffect(vs, ws, this._materialContext);
          return !(!Qs.effect || !Qs.effect.isReady()) && (ws._renderId = Ds.getRenderId(), Ts._wasPreviouslyReady = !Us, Ts._wasPreviouslyUsingInstances = !!fs, this._checkScenePerformancePriority(), !0)
        }
        isMetallicWorkflow() {
          return !(null == this._metallic && null == this._roughness && !this._metallicTexture)
        }
        _prepareEffect(Qs, fs, Ts) {
          let ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            Ds = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            Ks = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            ls = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
          if (this._prepareDefines(Qs, fs, Ts, Ks, ls), !Ts.isDirty) return null;
          Ts.markAsProcessed();
          const Fs = this.Rm().tO(),
            vs = new Ss.e;
          let Us = 0;
          Ts.USESPHERICALINVERTEX && vs.addFallback(Us++, "USESPHERICALINVERTEX"), Ts.FOG && vs.addFallback(Us, "FOG"), Ts.SPECULARAA && vs.addFallback(Us, "SPECULARAA"), Ts.POINTSIZE && vs.addFallback(Us, "POINTSIZE"), Ts.LOGARITHMICDEPTH && vs.addFallback(Us, "LOGARITHMICDEPTH"), Ts.PARALLAX && vs.addFallback(Us, "PARALLAX"), Ts.PARALLAX_RHS && vs.addFallback(Us, "PARALLAX_RHS"), Ts.PARALLAXOCCLUSION && vs.addFallback(Us++, "PARALLAXOCCLUSION"), Ts.ENVIRONMENTBRDF && vs.addFallback(Us++, "ENVIRONMENTBRDF"), Ts.TANGENT && vs.addFallback(Us++, "TANGENT"), Ts.BUMP && vs.addFallback(Us++, "BUMP"), Us = (0, sQ.B)(Ts, vs, this._maxSimultaneousLights, Us), Ts.SPECULARTERM && vs.addFallback(Us++, "SPECULARTERM"), Ts.USESPHERICALFROMREFLECTIONMAP && vs.addFallback(Us++, "USESPHERICALFROMREFLECTIONMAP"), Ts.USEIRRADIANCEMAP && vs.addFallback(Us++, "USEIRRADIANCEMAP"), Ts.LIGHTMAP && vs.addFallback(Us++, "LIGHTMAP"), Ts.NORMAL && vs.addFallback(Us++, "NORMAL"), Ts.AMBIENT && vs.addFallback(Us++, "AMBIENT"), Ts.EMISSIVE && vs.addFallback(Us++, "EMISSIVE"), Ts.VERTEXCOLOR && vs.addFallback(Us++, "VERTEXCOLOR"), Ts.MORPHTARGETS && vs.addFallback(Us++, "MORPHTARGETS"), Ts.MULTIVIEW && vs.addFallback(0, "MULTIVIEW");
          const Hs = [Vs.n.PositionKind];
          Ts.NORMAL && Hs.push(Vs.n.NormalKind), Ts.TANGENT && Hs.push(Vs.n.TangentKind);
          for (let ss = 1; ss <= 6; ++ss) Ts["UV" + ss] && Hs.push(`uv${1===ss?"":ss}`);
          Ts.VERTEXCOLOR && Hs.push(Vs.n.ColorKind), (0, sQ.I)(Hs, Qs, Ts, vs), (0, sQ.K)(Hs, Ts), (0, sQ.L)(Hs, Qs, Ts), (0, sQ.E)(Hs, Qs, Ts);
          let as = "pbr";
          const Bs = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vAlbedoColor", "baseWeight", "baseDiffuseRoughness", "vReflectivityColor", "vMetallicReflectanceFactors", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vAlbedoInfos", "vBaseWeightInfos", "vBaseDiffuseRoughnessInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vReflectivityInfos", "vMetallicReflectanceInfos", "vReflectanceInfos", "vMicroSurfaceSamplerInfos", "vBumpInfos", "vLightmapInfos", "mBones", "albedoMatrix", "baseWeightMatrix", "baseDiffuseRoughnessMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "reflectivityMatrix", "normalMatrix", "microSurfaceSamplerMatrix", "bumpMatrix", "lightmapMatrix", "metallicReflectanceMatrix", "reflectanceMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
            Os = ["albedoSampler", "baseWeightSampler", "baseDiffuseRoughnessSampler", "reflectivitySampler", "ambientSampler", "emissiveSampler", "bumpSampler", "lightmapSampler", "opacitySampler", "microSurfaceSampler", "environmentBrdfSampler", "boneSampler", "metallicReflectanceSampler", "reflectanceSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
          (0, sQ.sb)(Bs, Os, !0);
          const As = ["Material", "Scene", "Mesh"],
            Ms = {
              maxSimultaneousLights: this._maxSimultaneousLights,
              maxSimultaneousMorphTargets: Ts.NUM_MORPH_INFLUENCERS
            };
          if (this._eventInfo.fallbacks = vs, this._eventInfo.fallbackRank = Us, this._eventInfo.defines = Ts, this._eventInfo.uniforms = Bs, this._eventInfo.attributes = Hs, this._eventInfo.samplers = Os, this._eventInfo.uniformBuffersNames = As, this._eventInfo.customCode = void 0, this._eventInfo.mesh = Qs, this._eventInfo.indexParameters = Ms, this._callbackPluginEventGeneric(128, this._eventInfo), AQ.e.AddUniformsAndSamplers(Bs, Os), bs.d.AddUniforms(Bs), bs.d.AddSamplers(Os), (0, aQ.b)(Bs), this._useVertexPulling) {
            const ss = fs?.geometry;
            ss && (this._vertexPullingMetadata = (0, BQ.c)(ss), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ss, Qs) => {
              Bs.push(`vp_${Qs}_info`)
            })))
          } else this._vertexPullingMetadata = null;
          Rs.d && (Rs.d.PrepareUniforms(Bs, Ts), Rs.d.PrepareSamplers(Os, Ts)), (0, sQ.vb)({
            uniformsNames: Bs,
            uniformBuffersNames: As,
            samplers: Os,
            defines: Ts,
            maxSimultaneousLights: this._maxSimultaneousLights,
            shaderLanguage: this._shaderLanguage
          });
          const ys = {};
          this.customShaderNameResolve && (as = this.customShaderNameResolve(as, Bs, As, Os, Ts, Hs, ys));
          const es = Ts.toString(),
            ns = Fs.createEffect(as, {
              attributes: Hs,
              uniformsNames: Bs,
              uniformBuffersNames: As,
              samplers: Os,
              defines: es,
              fallbacks: vs,
              onCompiled: ws,
              onError: Ds,
              indexParameters: Ms,
              processFinalCode: ys.processFinalCode,
              processCodeAfterIncludes: this._eventInfo.customCode,
              multiTarget: Ts.PREPASS,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: ss._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, Fs);
          return this._eventInfo.customCode = void 0, ns
        }
        _prepareDefines(Qs, fs, Ts) {
          let ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            Ds = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
          const Ks = fs.hasThinInstances,
            ls = this.Rm(),
            Fs = ls.tO();
          (0, sQ.Z)(ls, Qs, Ts, !0, this._maxSimultaneousLights, this._disableLighting), Ts._needNormals = !0, (0, sQ.ib)(ls, Ts);
          const vs = this.needAlphaBlendingForMesh(Qs) && this.Rm().useOrderIndependentTransparency;
          if ((0, sQ.mb)(ls, Ts, this.canRenderToMRT && !vs), (0, sQ.jb)(ls, Ts, vs), AQ.e.PrepareDefines(Fs.currentRenderPassId, Qs, Ts), Ts.METALLICWORKFLOW = this.isMetallicWorkflow(), Ts._areTexturesDirty) {
            Ts._needUVs = !1;
            for (let ss = 1; ss <= 6; ++ss) Ts["MAINUV" + ss] = !1;
            if (ls.texturesEnabled) {
              Ts.ALBEDODIRECTUV = 0, Ts.BASE_WEIGHTDIRECTUV = 0, Ts.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, Ts.AMBIENTDIRECTUV = 0, Ts.OPACITYDIRECTUV = 0, Ts.EMISSIVEDIRECTUV = 0, Ts.REFLECTIVITYDIRECTUV = 0, Ts.MICROSURFACEMAPDIRECTUV = 0, Ts.METALLIC_REFLECTANCEDIRECTUV = 0, Ts.REFLECTANCEDIRECTUV = 0, Ts.BUMPDIRECTUV = 0, Ts.LIGHTMAPDIRECTUV = 0, Fs.getCaps().textureLOD && (Ts.LODBASEDMICROSFURACE = !0), this._albedoTexture && os.d.DiffuseTextureEnabled ? ((0, sQ.bb)(this._albedoTexture, Ts, "ALBEDO"), Ts.GAMMAALBEDO = this._albedoTexture.gammaSpace) : Ts.ALBEDO = !1, this._baseWeightTexture && os.d.BaseWeightTextureEnabled ? (0, sQ.bb)(this._baseWeightTexture, Ts, "BASE_WEIGHT") : Ts.BASE_WEIGHT = !1, this._baseDiffuseRoughnessTexture && os.d.BaseDiffuseRoughnessTextureEnabled ? (0, sQ.bb)(this._baseDiffuseRoughnessTexture, Ts, "BASE_DIFFUSE_ROUGHNESS") : Ts.BASE_DIFFUSE_ROUGHNESS = !1, this._ambientTexture && os.d.AmbientTextureEnabled ? ((0, sQ.bb)(this._ambientTexture, Ts, "AMBIENT"), Ts.AMBIENTINGRAYSCALE = this._useAmbientInGrayScale) : Ts.AMBIENT = !1, this._opacityTexture && os.d.OpacityTextureEnabled ? ((0, sQ.bb)(this._opacityTexture, Ts, "OPACITY"), Ts.OPACITYRGB = this._opacityTexture.getAlphaFromRGB) : Ts.OPACITY = !1;
              const ss = this._getReflectionTexture(),
                Qs = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || Fs.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
              (0, sQ.W)(ls, ss, Ts, this.realTimeFiltering, this.realTimeFilteringQuality, !Qs), this._lightmapTexture && os.d.LightmapTextureEnabled ? ((0, sQ.bb)(this._lightmapTexture, Ts, "LIGHTMAP"), Ts.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, Ts.GAMMALIGHTMAP = this._lightmapTexture.gammaSpace, Ts.RGBDLIGHTMAP = this._lightmapTexture.isRGBD) : Ts.LIGHTMAP = !1, this._emissiveTexture && os.d.EmissiveTextureEnabled ? ((0, sQ.bb)(this._emissiveTexture, Ts, "EMISSIVE"), Ts.GAMMAEMISSIVE = this._emissiveTexture.gammaSpace) : Ts.EMISSIVE = !1, os.d.SpecularTextureEnabled ? (this._metallicTexture ? ((0, sQ.bb)(this._metallicTexture, Ts, "REFLECTIVITY"), Ts.ROUGHNESSSTOREINMETALMAPALPHA = this._useRoughnessFromMetallicTextureAlpha, Ts.ROUGHNESSSTOREINMETALMAPGREEN = !this._useRoughnessFromMetallicTextureAlpha && this._useRoughnessFromMetallicTextureGreen, Ts.METALLNESSSTOREINMETALMAPBLUE = this._useMetallnessFromMetallicTextureBlue, Ts.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed, Ts.REFLECTIVITY_GAMMA = !1) : this._reflectivityTexture ? ((0, sQ.bb)(this._reflectivityTexture, Ts, "REFLECTIVITY"), Ts.MICROSURFACEFROMREFLECTIVITYMAP = this._useMicroSurfaceFromReflectivityMapAlpha, Ts.MICROSURFACEAUTOMATIC = this._useAutoMicroSurfaceFromReflectivityMap, Ts.REFLECTIVITY_GAMMA = this._reflectivityTexture.gammaSpace) : Ts.REFLECTIVITY = !1, this._metallicReflectanceTexture || this._reflectanceTexture ? (Ts.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = this._useOnlyMetallicFromMetallicReflectanceTexture, this._metallicReflectanceTexture ? ((0, sQ.bb)(this._metallicReflectanceTexture, Ts, "METALLIC_REFLECTANCE"), Ts.METALLIC_REFLECTANCE_GAMMA = this._metallicReflectanceTexture.gammaSpace) : Ts.METALLIC_REFLECTANCE = !1, this._reflectanceTexture && (!this._metallicReflectanceTexture || this._metallicReflectanceTexture && this._useOnlyMetallicFromMetallicReflectanceTexture) ? ((0, sQ.bb)(this._reflectanceTexture, Ts, "REFLECTANCE"), Ts.REFLECTANCE_GAMMA = this._reflectanceTexture.gammaSpace) : Ts.REFLECTANCE = !1) : (Ts.METALLIC_REFLECTANCE = !1, Ts.REFLECTANCE = !1), this._microSurfaceTexture ? (0, sQ.bb)(this._microSurfaceTexture, Ts, "MICROSURFACEMAP") : Ts.MICROSURFACEMAP = !1) : (Ts.REFLECTIVITY = !1, Ts.MICROSURFACEMAP = !1), Fs.getCaps().standardDerivatives && this._bumpTexture && os.d.BumpTextureEnabled && !this._disableBumpMap ? ((0, sQ.bb)(this._bumpTexture, Ts, "BUMP"), this._useParallax && this._albedoTexture && os.d.DiffuseTextureEnabled ? (Ts.PARALLAX = !0, Ts.PARALLAX_RHS = ls.useRightHandedSystem, Ts.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : Ts.PARALLAX = !1, Ts.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (Ts.BUMP = !1, Ts.PARALLAX = !1, Ts.PARALLAX_RHS = !1, Ts.PARALLAXOCCLUSION = !1, Ts.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && os.d.ReflectionTextureEnabled ? (Ts.ENVIRONMENTBRDF = !0, Ts.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (Ts.ENVIRONMENTBRDF = !1, Ts.ENVIRONMENTBRDF_RGBD = !1), this._shouldUseAlphaFromAlbedoTexture() ? Ts.ALPHAFROMALBEDO = !0 : Ts.ALPHAFROMALBEDO = !1
            }
            Ts.SPECULAROVERALPHA = this._useSpecularOverAlpha, this._lightFalloff === ss.LIGHTFALLOFF_STANDARD ? (Ts.USEPHYSICALLIGHTFALLOFF = !1, Ts.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === ss.LIGHTFALLOFF_GLTF ? (Ts.USEPHYSICALLIGHTFALLOFF = !1, Ts.USEGLTFLIGHTFALLOFF = !0) : (Ts.USEPHYSICALLIGHTFALLOFF = !0, Ts.USEGLTFLIGHTFALLOFF = !1), Ts.RADIANCEOVERALPHA = this._useRadianceOverAlpha, !this.backFaceCulling && this._twoSidedLighting ? Ts.TWOSIDEDLIGHTING = !0 : Ts.TWOSIDEDLIGHTING = !1, Ts.MIRRORED = !!ls._mirroredCameraPosition, Ts.SPECULARAA = Fs.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
          }(Ts._areTexturesDirty || Ts._areMiscDirty) && (Ts.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, Ts.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, Ts.ALPHABLEND = this.needAlphaBlendingForMesh(Qs), Ts.ALPHAFRESNEL = this._useAlphaFresnel || this._useLinearAlphaFresnel, Ts.LINEARALPHAFRESNEL = this._useLinearAlphaFresnel), Ts._areTexturesDirty && (Ts.TEXTURE_REPETITION_MODE = Fs.version > 1 || Fs.isWebGPU ? this.textureRepetitionMode : 0), Ts._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(Ts), Ts.FORCENORMALFORWARD = this._forceNormalForward, Ts.RADIANCEOCCLUSION = this._useRadianceOcclusion, Ts.HORIZONOCCLUSION = this._useHorizonOcclusion, Ts._areMiscDirty && ((0, sQ.eb)(Qs, ls, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(Qs), Ts, this._applyDecalMapAfterDetailMap, this._useVertexPulling, fs, this._isVertexOutputInvariant), Ts.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !Qs.isVerticesDataPresent(Vs.n.NormalKind), Ts.DEBUGMODE = this._debugMode), (0, sQ.U)(ls, Fs, this, Ts, !!ws, Ds, Ks), this._eventInfo.defines = Ts, this._eventInfo.mesh = Qs, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, sQ.S)(Qs, Ts, !0, !0, !0, this._transparencyMode !== ss.PBRMATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
        }
        forceCompilation(ss, Qs, fs) {
          const Ts = {
            clipPlane: !1,
            useInstances: !1,
            ...fs
          };
          this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
          (() => {
            if (this._breakShaderLoadedCheck) return;
            const fs = new GQ(this._eventInfo.defineNames),
              ws = this._prepareEffect(ss, ss, fs, void 0, void 0, Ts.useInstances, Ts.clipPlane);
            this._onEffectCreatedObservable && (NQ.effect = ws, NQ.subMesh = null, this._onEffectCreatedObservable.notifyObservers(NQ)), ws.isReady() ? Qs && Qs(this) : ws.onCompileObservable.add((() => {
              Qs && Qs(this)
            }))
          })()
        }
        buildUniformLayout() {
          const ss = this._uniformBuffer;
          ss.addUniform("vAlbedoInfos", 2), ss.addUniform("vBaseWeightInfos", 2), ss.addUniform("vBaseDiffuseRoughnessInfos", 2), ss.addUniform("vAmbientInfos", 4), ss.addUniform("vOpacityInfos", 2), ss.addUniform("vEmissiveInfos", 2), ss.addUniform("vLightmapInfos", 2), ss.addUniform("vReflectivityInfos", 3), ss.addUniform("vMicroSurfaceSamplerInfos", 2), ss.addUniform("vBumpInfos", 3), ss.addUniform("albedoMatrix", 16), ss.addUniform("baseWeightMatrix", 16), ss.addUniform("baseDiffuseRoughnessMatrix", 16), ss.addUniform("ambientMatrix", 16), ss.addUniform("opacityMatrix", 16), ss.addUniform("emissiveMatrix", 16), ss.addUniform("lightmapMatrix", 16), ss.addUniform("reflectivityMatrix", 16), ss.addUniform("microSurfaceSamplerMatrix", 16), ss.addUniform("bumpMatrix", 16), ss.addUniform("vTangentSpaceParams", 2), ss.addUniform("vAlbedoColor", 4), ss.addUniform("baseWeight", 1), ss.addUniform("baseDiffuseRoughness", 1), ss.addUniform("vLightingIntensity", 4), ss.addUniform("pointSize", 1), ss.addUniform("vReflectivityColor", 4), ss.addUniform("vEmissiveColor", 3), ss.addUniform("vAmbientColor", 3), ss.addUniform("vDebugMode", 2), ss.addUniform("vMetallicReflectanceFactors", 4), ss.addUniform("vMetallicReflectanceInfos", 2), ss.addUniform("metallicReflectanceMatrix", 16), ss.addUniform("vReflectanceInfos", 2), ss.addUniform("reflectanceMatrix", 16), ss.addUniform("cameraInfo", 4), ss.addUniform("vTextureRepetitionHexTilingParams", 4), (0, sQ.ob)(ss, !0, !0, !0, !0, !0), super.buildUniformLayout()
        }
        bindForSubMesh(ss, Qs, fs) {
          const Ts = this.Rm(),
            ws = fs.materialDefines;
          if (!ws) return;
          const Ds = fs.effect;
          if (!Ds) return;
          this._activeEffect = Ds, Qs.getMeshUniformBuffer().bindToEffect(Ds, "Mesh"), Qs.transferToEffect(ss);
          const Ks = Ts.tO();
          this._uniformBuffer.bindToEffect(Ds, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, Ts, Qs, ss, this.isFrozen), AQ.e.Bind(Ks.currentRenderPassId, this._activeEffect, Qs, ss, this);
          const ls = Ts.activeCamera;
          ls ? this._uniformBuffer.updateFloat4("cameraInfo", ls.minZ, ls.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
          const Fs = this.textureRepetitionHexTilingParams;
          this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", Fs[0], Fs[1], Fs[2], Fs[3]), this._eventInfo.subMesh = fs, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), ws.OBJECTSPACE_NORMALMAP && (ss.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
          const vs = this._mustRebind(Ts, Ds, fs, Qs.visibility),
            Us = Ks._features.needToAlwaysBindUniformBuffers;
          (0, sQ.e)(Qs, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, BQ.b)(this._activeEffect, this._vertexPullingMetadata);
          let Hs = null;
          const as = this._uniformBuffer;
          if (vs) {
            if (this.bindViewProjection(Ds), Hs = this._getReflectionTexture(), !as.useUbo || !this.isFrozen || !as.isSync || fs._drawWrapper._forceRebindOnNextCall) {
              if (Ts.texturesEnabled && (this._albedoTexture && os.d.DiffuseTextureEnabled && (as.updateFloat2("vAlbedoInfos", this._albedoTexture.coordinatesIndex, this._albedoTexture.level), (0, sQ.A)(this._albedoTexture, as, "albedo")), this._baseWeightTexture && os.d.BaseWeightTextureEnabled && (as.updateFloat2("vBaseWeightInfos", this._baseWeightTexture.coordinatesIndex, this._baseWeightTexture.level), (0, sQ.A)(this._baseWeightTexture, as, "baseWeight")), this._baseDiffuseRoughnessTexture && os.d.BaseDiffuseRoughnessTextureEnabled && (as.updateFloat2("vBaseDiffuseRoughnessInfos", this._baseDiffuseRoughnessTexture.coordinatesIndex, this._baseDiffuseRoughnessTexture.level), (0, sQ.A)(this._baseDiffuseRoughnessTexture, as, "baseDiffuseRoughness")), this._ambientTexture && os.d.AmbientTextureEnabled && (as.updateFloat4("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level, this._ambientTextureStrength, this._ambientTextureImpactOnAnalyticalLights), (0, sQ.A)(this._ambientTexture, as, "ambient")), this._opacityTexture && os.d.OpacityTextureEnabled && (as.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, sQ.A)(this._opacityTexture, as, "opacity")), this._emissiveTexture && os.d.EmissiveTextureEnabled && (as.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, sQ.A)(this._emissiveTexture, as, "emissive")), this._lightmapTexture && os.d.LightmapTextureEnabled && (as.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, sQ.A)(this._lightmapTexture, as, "lightmap")), os.d.SpecularTextureEnabled && (this._metallicTexture ? (as.updateFloat3("vReflectivityInfos", this._metallicTexture.coordinatesIndex, this._metallicTexture.level, this._ambientTextureStrength), (0, sQ.A)(this._metallicTexture, as, "reflectivity")) : this._reflectivityTexture && (as.updateFloat3("vReflectivityInfos", this._reflectivityTexture.coordinatesIndex, this._reflectivityTexture.level, 1), (0, sQ.A)(this._reflectivityTexture, as, "reflectivity")), this._metallicReflectanceTexture && (as.updateFloat2("vMetallicReflectanceInfos", this._metallicReflectanceTexture.coordinatesIndex, this._metallicReflectanceTexture.level), (0, sQ.A)(this._metallicReflectanceTexture, as, "metallicReflectance")), this._reflectanceTexture && ws.REFLECTANCE && (as.updateFloat2("vReflectanceInfos", this._reflectanceTexture.coordinatesIndex, this._reflectanceTexture.level), (0, sQ.A)(this._reflectanceTexture, as, "reflectance")), this._microSurfaceTexture && (as.updateFloat2("vMicroSurfaceSamplerInfos", this._microSurfaceTexture.coordinatesIndex, this._microSurfaceTexture.level), (0, sQ.A)(this._microSurfaceTexture, as, "microSurfaceSampler"))), this._bumpTexture && Ks.getCaps().standardDerivatives && os.d.BumpTextureEnabled && !this._disableBumpMap && (as.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level, this._parallaxScaleBias), (0, sQ.A)(this._bumpTexture, as, "bump"), Ts._mirroredCameraPosition ? as.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : as.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, sQ.l)(Ts, ws, as, this._reflectionColor, Hs, this.realTimeFiltering, !0, !0, !0, !0, !0)), this.pointsCloud && as.updateFloat("pointSize", this.pointSize), ws.METALLICWORKFLOW) {
                Ws.l.Color4[0].r = void 0 === this._metallic || null === this._metallic ? 1 : this._metallic, Ws.l.Color4[0].g = void 0 === this._roughness || null === this._roughness ? 1 : this._roughness;
                const ss = this.subSurface?._indexOfRefraction ?? 1.5,
                  Qs = 1;
                Ws.l.Color4[0].b = ss;
                const fs = Math.pow((ss - Qs) / (ss + Qs), 2);
                Ws.l.Color4[0].a = fs, as.updateDirectColor4("vReflectivityColor", Ws.l.Color4[0]), as.updateColor4("vMetallicReflectanceFactors", this._metallicReflectanceColor, this._metallicF0Factor)
              } else as.updateColor4("vReflectivityColor", this._reflectivityColor, this._microSurface);
              as.updateColor3("vEmissiveColor", os.d.EmissiveTextureEnabled ? this._emissiveColor : Ws.d.BlackReadOnly), !ws.SS_REFRACTION && this.subSurface?._linkRefractionWithTransparency ? as.updateColor4("vAlbedoColor", this._albedoColor, 1) : as.updateColor4("vAlbedoColor", this._albedoColor, this.alpha), as.updateFloat("baseWeight", this._baseWeight), as.updateFloat("baseDiffuseRoughness", this._baseDiffuseRoughness || 0), this._lightingInfos.x = this._directIntensity, this._lightingInfos.y = this._emissiveIntensity, this._lightingInfos.z = this._environmentIntensity * Ts.environmentIntensity, this._lightingInfos.w = this._specularIntensity, as.updateVector4("vLightingIntensity", this._lightingInfos), Ts.ambientColor.multiplyToRef(this._ambientColor, this._globalAmbientColor), as.updateColor3("vAmbientColor", this._globalAmbientColor), as.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
            }
            Ts.texturesEnabled && (this._albedoTexture && os.d.DiffuseTextureEnabled && as.setTexture("albedoSampler", this._albedoTexture), this._baseWeightTexture && os.d.BaseWeightTextureEnabled && as.setTexture("baseWeightSampler", this._baseWeightTexture), this._baseDiffuseRoughnessTexture && os.d.BaseDiffuseRoughnessTextureEnabled && as.setTexture("baseDiffuseRoughnessSampler", this._baseDiffuseRoughnessTexture), this._ambientTexture && os.d.AmbientTextureEnabled && as.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && os.d.OpacityTextureEnabled && as.setTexture("opacitySampler", this._opacityTexture), (0, sQ.p)(Ts, ws, as, Hs, this.realTimeFiltering), ws.ENVIRONMENTBRDF && as.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), this._emissiveTexture && os.d.EmissiveTextureEnabled && as.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && os.d.LightmapTextureEnabled && as.setTexture("lightmapSampler", this._lightmapTexture), os.d.SpecularTextureEnabled && (this._metallicTexture ? as.setTexture("reflectivitySampler", this._metallicTexture) : this._reflectivityTexture && as.setTexture("reflectivitySampler", this._reflectivityTexture), this._metallicReflectanceTexture && as.setTexture("metallicReflectanceSampler", this._metallicReflectanceTexture), this._reflectanceTexture && ws.REFLECTANCE && as.setTexture("reflectanceSampler", this._reflectanceTexture), this._microSurfaceTexture && as.setTexture("microSurfaceSampler", this._microSurfaceTexture)), this._bumpTexture && Ks.getCaps().standardDerivatives && os.d.BumpTextureEnabled && !this._disableBumpMap && as.setTexture("bumpSampler", this._bumpTexture)), this.Rm().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(Qs) && this.Rm().depthPeelingRenderer.bind(Ds), this._eventInfo.subMesh = fs, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, aQ.e)(this._activeEffect, this, Ts), this.bindEyePosition(Ds)
          } else Us && (this._needToBindSceneUbo = !0);
          !vs && this.isFrozen && !Us || !Ts.lightsEnabled || this._disableLighting || (0, sQ.r)(Ts, Qs, this._activeEffect, ws, this._maxSimultaneousLights), !vs && this.isFrozen || ((Ts.fogEnabled && Qs.applyFog && Ts.fogMode !== ms.d.FOGMODE_NONE || Hs || this.subSurface.refractionTexture || Qs.receiveShadows || ws.PREPASS || ws.CLUSTLIGHT_BATCH) && this.bindView(Ds), (0, sQ.h)(Ts, Qs, this._activeEffect, !0), ws.NUM_MORPH_INFLUENCERS && (0, sQ.v)(Qs, this._activeEffect), ws.BAKED_VERTEX_ANIMATION_TEXTURE && Qs.bakedVertexAnimationManager?.bind(Ds, ws.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, sQ.t)(ws, this._activeEffect, Ts)), this._afterBind(Qs, this._activeEffect, fs), as.update()
        }
        getAnimatables() {
          const ss = super.getAnimatables();
          return this._albedoTexture && this._albedoTexture.animations && this._albedoTexture.animations.length > 0 && ss.push(this._albedoTexture), this._baseWeightTexture && this._baseWeightTexture.animations && this._baseWeightTexture.animations.length > 0 && ss.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && this._baseDiffuseRoughnessTexture.animations && this._baseDiffuseRoughnessTexture.animations.length > 0 && ss.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && ss.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && ss.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && ss.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && ss.push(this._emissiveTexture), this._metallicTexture && this._metallicTexture.animations && this._metallicTexture.animations.length > 0 ? ss.push(this._metallicTexture) : this._reflectivityTexture && this._reflectivityTexture.animations && this._reflectivityTexture.animations.length > 0 && ss.push(this._reflectivityTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && ss.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && ss.push(this._lightmapTexture), this._metallicReflectanceTexture && this._metallicReflectanceTexture.animations && this._metallicReflectanceTexture.animations.length > 0 && ss.push(this._metallicReflectanceTexture), this._reflectanceTexture && this._reflectanceTexture.animations && this._reflectanceTexture.animations.length > 0 && ss.push(this._reflectanceTexture), this._microSurfaceTexture && this._microSurfaceTexture.animations && this._microSurfaceTexture.animations.length > 0 && ss.push(this._microSurfaceTexture), ss
        }
        _getReflectionTexture() {
          return this._reflectionTexture ? this._reflectionTexture : this.Rm().environmentTexture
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
          const ss = this.Rm().enableSubSurfaceForPrePass();
          return ss && (ss.enabled = !0), !0
        }
        dispose(ss, Qs) {
          this._breakShaderLoadedCheck = !0, Qs && (this._environmentBRDFTexture && this.Rm().environmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._albedoTexture?.dispose(), this._baseWeightTexture?.dispose(), this._baseDiffuseRoughnessTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._metallicTexture?.dispose(), this._reflectivityTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._metallicReflectanceTexture?.dispose(), this._reflectanceTexture?.dispose(), this._microSurfaceTexture?.dispose()), this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(ss, Qs)
        }
      }, Qs = new WeakMap, (() => {
        const Qs = "function" === typeof Symbol && Symbol.metadata ? Object.create(ws[Symbol.metadata] ?? null) : void 0;
        Ts = [(0, Zs.h)("_markAllSubMeshesAsMiscDirty")], (0, hs.i)(ss, null, Ts, {
          kind: "accessor",
          name: "debugMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "debugMode" in ss,
            get: ss => ss.debugMode,
            set: (ss, Qs) => {
              ss.debugMode = Qs
            }
          },
          metadata: Qs
        }, Ks, ls), Qs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Qs
        })
      })(), ss.PBRMATERIAL_OPAQUE = Ds.c.MATERIAL_OPAQUE, ss.PBRMATERIAL_ALPHATEST = Ds.c.MATERIAL_ALPHATEST, ss.PBRMATERIAL_ALPHABLEND = Ds.c.MATERIAL_ALPHABLEND, ss.PBRMATERIAL_ALPHATESTANDBLEND = Ds.c.MATERIAL_ALPHATESTANDBLEND, ss.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = 0, ss.LIGHTFALLOFF_PHYSICAL = 0, ss.LIGHTFALLOFF_GLTF = 1, ss.LIGHTFALLOFF_STANDARD = 2, ss.ForceGLSL = !1, ss._ShaderLoader = new OQ.e((() => [Promise.all([fs.e(641), fs.e(652)]).then((() => fs(65397))), Promise.all([fs.e(646), fs.e(642), fs.e(703), fs.e(655), fs.e(702)]).then((() => fs(65413)))]), (() => [Promise.all([fs.e(660), fs.e(662), fs.e(669)]).then((() => fs(65482))), Promise.all([fs.e(660), fs.e(663), fs.e(706), fs.e(673), fs.e(705)]).then((() => fs(65500)))])), ss
    })();
    Object.getOwnPropertyDescriptor(CQ.prototype, "decalMap") || Object.defineProperty(CQ.prototype, "decalMap", (0, nQ.f)("PBRBaseMaterial", "decalMap")), (0, fs(54692).e)();
    var kQ = fs(42422);
    var hQ = fs(42490),
      ZQ = fs(54671),
      LQ = fs(42234),
      dQ = fs(42244),
      tQ = fs(42341);
    let JQ = !1;
    const rQ = new Ws.e,
      uQ = new Ws.e;
    class IQ extends ZQ.c {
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
          for (let Qs = 0; Qs < this._textures.length; Qs++) this._textures[Qs].wrapU = ss
      }
      set wrapV(ss) {
        if (this._textures)
          for (let Qs = 0; Qs < this._textures.length; Qs++) this._textures[Qs].wrapV = ss
      }
      constructor(ss, Qs, fs, Ts, ws, Ds) {
        const Ks = !(!ws || !ws.generateMipMaps) && ws.generateMipMaps,
          ls = !(!ws || !ws.generateDepthTexture) && ws.generateDepthTexture,
          Fs = ws && ws.depthTextureFormat ? ws.depthTextureFormat : 15,
          vs = !ws || void 0 === ws.doNotChangeAspectRatio || ws.doNotChangeAspectRatio,
          Us = !(!ws || !ws.drawOnlyOnFirstAttachmentByDefault) && ws.drawOnlyOnFirstAttachmentByDefault;
        if (super(ss, Qs, Ts, Ks, vs, void 0, void 0, void 0, void 0, void 0, void 0, void 0, !0), JQ || (JQ = !0, dQ.ThinEngine.prototype.restoreSingleAttachment = function() {
            const ss = this._gl;
            this.bindAttachments([ss.BACK])
          }, dQ.ThinEngine.prototype.restoreSingleAttachmentForRenderTarget = function() {
            const ss = this._gl;
            this.bindAttachments([ss.COLOR_ATTACHMENT0])
          }, dQ.ThinEngine.prototype.buildTextureLayout = function(ss) {
            let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const fs = this._gl,
              Ts = [];
            if (Qs) Ts.push(fs.BACK);
            else
              for (let ws = 0; ws < ss.length; ws++) ss[ws] ? Ts.push(fs["COLOR_ATTACHMENT" + ws]) : Ts.push(fs.NONE);
            return Ts
          }, dQ.ThinEngine.prototype.bindAttachments = function(ss) {
            const Qs = this._gl,
              fs = this._currentRenderTarget?.textures;
            if (this._integerMRTAttachmentsMask = 0, fs)
              for (let Ts = 0; Ts < ss.length; Ts++) ss[Ts] !== Qs.NONE && fs[Ts] && (0, tQ.f)(fs[Ts].format) && (this._integerMRTAttachmentsMask |= 1 << Ts);
            Qs.drawBuffers(ss)
          }, dQ.ThinEngine.prototype.clearAttachments = function(ss, Qs, fs, Ts) {
            let ws = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
            const Ks = this._currentRenderTarget?.textures;
            let ls = !1;
            if (fs && ss && Ks)
              for (let Fs = 0; Fs < Qs.length; Fs++) {
                const ss = Ks[Fs];
                if (Qs[Fs] !== this._gl.NONE && ss && (0, tQ.f)(ss.format)) {
                  if (this._webGLVersion < 2) throw new Error("ThinEngine.clearAttachments: integer MRT attachments require WebGL2");
                  ls = !0;
                  break
                }
              }
            if (!ls || !ss || !Ks) return this.bindAttachments(Qs), void this.clear(ss, fs, Ts, ws, Ds);
            this.bindAttachments(Qs), this._applyColorWriteState();
            for (let Fs = 0; Fs < Qs.length; Fs++) {
              const fs = Ks[Fs];
              if (Qs[Fs] !== this._gl.NONE && fs) {
                let Qs = ss;
                if ((0, tQ.f)(fs.format)) {
                  const Ts = (0, tQ.i)(fs.type);
                  Qs = Ts ? rQ : uQ;
                  const ws = Ts ? 255 : 1;
                  Qs.r = Math.round(ss.r * ws), Qs.g = Math.round(ss.g * ws), Qs.b = Math.round(ss.b * ws), Qs.a = Math.round(ss.a * ws)
                }
                this._clearColorAttachment(Fs, Qs, fs.format, fs.type)
              }
            }
            if (Ts || ws) {
              const ss = this._integerMRTAttachmentsMask;
              this._integerMRTAttachmentsMask = 0;
              try {
                this.clear(null, !1, Ts, ws, Ds)
              } finally {
                this._integerMRTAttachmentsMask = ss
              }
            }
          }, dQ.ThinEngine.prototype.unBindMultiColorAttachmentFramebuffer = function(ss) {
            let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              fs = arguments.length > 2 ? arguments[2] : void 0;
            this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, ss.disableAutomaticMSAAResolve || this.resolveMultiFramebuffer(ss), Qs || this.generateMipMapsMultiFramebuffer(ss), fs && (ss._MSAAFramebuffer && this._bindUnboundFramebuffer(ss._framebuffer), fs()), this._bindUnboundFramebuffer(null)
          }, dQ.ThinEngine.prototype.createMultipleRenderTarget = function(ss, Qs) {
            let fs, Ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              ws = !1,
              Ds = !0,
              Ks = !1,
              ls = !1,
              Fs = 1,
              vs = 1,
              Us = [],
              Hs = [],
              as = [],
              Bs = [],
              Os = [],
              As = [],
              Ms = [],
              ys = [],
              es = [],
              ns = !1;
            const Ns = this._createHardwareRenderTargetWrapper(!0, !1, ss);
            void 0 !== Qs && (ws = void 0 !== Qs.generateMipMaps && Qs.generateMipMaps, Ds = void 0 === Qs.generateDepthBuffer || Qs.generateDepthBuffer, Ks = void 0 !== Qs.generateStencilBuffer && Qs.generateStencilBuffer, ls = void 0 !== Qs.generateDepthTexture && Qs.generateDepthTexture, Fs = Qs.Tvs ?? 1, vs = Qs.samples ?? vs, Us = Qs.types || Us, Hs = Qs.samplingModes || Hs, as = Qs.useSRGBBuffers || as, Bs = Qs.formats || Bs, Os = Qs.targetTypes || Os, As = Qs.faceIndex || As, Ms = Qs.layerIndex || Ms, ys = Qs.layerCounts || ys, es = Qs.labels || es, ns = Qs.dontCreateTextures ?? !1, this.DA > 1 && (13 === Qs.depthTextureFormat || 17 === Qs.depthTextureFormat || 16 === Qs.depthTextureFormat || 14 === Qs.depthTextureFormat || 18 === Qs.depthTextureFormat) && (fs = Qs.depthTextureFormat)), void 0 === fs && (fs = Ks ? 13 : 14);
            const cs = this._gl,
              Gs = this._currentFramebuffer,
              Cs = cs.createFramebuffer();
            this._bindUnboundFramebuffer(Cs);
            const ks = ss.width ?? ss,
              hs = ss.height ?? ss,
              Zs = [],
              ds = [],
              ts = this.DA > 1 && (13 === fs || 17 === fs || 18 === fs);
            Ns.label = Qs?.label ?? "MultiRenderTargetWrapper", Ns._framebuffer = Cs, Ns._generateDepthBuffer = ls || Ds, Ns._generateStencilBuffer = ls ? ts : Ks, Ns._depthStencilBuffer = this._setupFramebufferDepthAttachments(Ns._generateStencilBuffer, Ns._generateDepthBuffer, ks, hs, 1, fs), Ns._attachments = ds;
            for (let rs = 0; rs < Fs; rs++) {
              let ss = Hs[rs] || 3,
                Qs = Us[rs] || 0,
                fs = as[rs] || !1;
              const Ts = Bs[rs] || 5,
                Ds = Os[rs] || 3553,
                Ks = ys[rs] ?? 1;
              (1 !== Qs || this._caps.textureFloatLinearFiltering) && (2 !== Qs || this._caps.textureHalfFloatLinearFiltering) || (ss = 1);
              const ls = this._getSamplingParameters(ss, ws);
              1 !== Qs || this._caps.textureFloat || (Qs = 0, Ls.e.Warn("Float textures are not supported. Render target forced to TEXTURETYPE_UNSIGNED_BYTE type")), fs = fs && this._caps.supportSRGBBuffers && (this.DA > 1 || this.isWebGPU);
              const Fs = this.DA > 1,
                vs = cs[Fs ? "COLOR_ATTACHMENT" + rs : "COLOR_ATTACHMENT" + rs + "_WEBGL"];
              if (ds.push(vs), -1 === Ds || ns) continue;
              const As = new LQ.c(this, 6);
              Zs[rs] = As, cs.activeTexture(cs["TEXTURE" + rs]), cs.bindTexture(Ds, As._hardwareTexture.underlyingResource), cs.texParameteri(Ds, cs.TEXTURE_MAG_FILTER, ls.mag), cs.texParameteri(Ds, cs.TEXTURE_MIN_FILTER, ls.min), cs.texParameteri(Ds, cs.TEXTURE_WRAP_S, cs.CLAMP_TO_EDGE), cs.texParameteri(Ds, cs.TEXTURE_WRAP_T, cs.CLAMP_TO_EDGE);
              const Ms = this._getRGBABufferInternalSizedFormat(Qs, Ts, fs),
                Gs = this._getInternalFormat(Ts),
                Cs = this._getWebGLTextureType(Qs);
              if (!Fs || 35866 !== Ds && 32879 !== Ds)
                if (34067 === Ds) {
                  for (let ss = 0; ss < 6; ss++) cs.texImage2D(cs.TEXTURE_CUBE_MAP_POSITIVE_X + ss, 0, Ms, ks, hs, 0, Gs, Cs, null);
                  As.isCube = !0
                } else cs.texImage2D(cs.TEXTURE_2D, 0, Ms, ks, hs, 0, Gs, Cs, null);
              else 35866 === Ds ? As.is2DArray = !0 : As.is3D = !0, As.baseDepth = As.depth = Ks, cs.texImage3D(Ds, 0, Ms, ks, hs, Ks, 0, Gs, Cs, null);
              ws && cs.generateMipmap(Ds), this._bindTextureDirectly(Ds, null), As.baseWidth = ks, As.baseHeight = hs, As.width = ks, As.height = hs, As.isReady = !0, As.samples = 1, As.generateMipMaps = ws, As.samplingMode = ss, As.type = Qs, As._useSRGBBuffer = fs, As.format = Ts, As.label = es[rs] ?? Ns.label + "-Texture" + rs, this._internalTexturesCache.push(As)
            }
            if (ls && this._caps.depthTextureExtension && !ns) {
              const ss = new LQ.c(this, 14);
              let Qs = 5,
                Ts = cs.DEPTH_COMPONENT16,
                Ds = cs.DEPTH_COMPONENT,
                Ks = cs.UNSIGNED_SHORT,
                ls = cs.DEPTH_ATTACHMENT;
              this.DA < 2 ? Ts = cs.DEPTH_COMPONENT : 14 === fs ? (Qs = 1, Ks = cs.FLOAT, Ts = cs.DEPTH_COMPONENT32F) : 18 === fs ? (Qs = 0, Ks = cs.FLOAT_32_UNSIGNED_INT_24_8_REV, Ts = cs.DEPTH32F_STENCIL8, Ds = cs.DEPTH_STENCIL, ls = cs.DEPTH_STENCIL_ATTACHMENT) : 16 === fs ? (Qs = 0, Ks = cs.UNSIGNED_INT, Ts = cs.DEPTH_COMPONENT24, ls = cs.DEPTH_ATTACHMENT) : 13 !== fs && 17 !== fs || (Qs = 12, Ks = cs.UNSIGNED_INT_24_8, Ts = cs.DEPTH24_STENCIL8, Ds = cs.DEPTH_STENCIL, ls = cs.DEPTH_STENCIL_ATTACHMENT), this._bindTextureDirectly(cs.TEXTURE_2D, ss, !0), cs.texParameteri(cs.TEXTURE_2D, cs.TEXTURE_MAG_FILTER, cs.NEAREST), cs.texParameteri(cs.TEXTURE_2D, cs.TEXTURE_MIN_FILTER, cs.NEAREST), cs.texParameteri(cs.TEXTURE_2D, cs.TEXTURE_WRAP_S, cs.CLAMP_TO_EDGE), cs.texParameteri(cs.TEXTURE_2D, cs.TEXTURE_WRAP_T, cs.CLAMP_TO_EDGE), cs.texImage2D(cs.TEXTURE_2D, 0, Ts, ks, hs, 0, Ds, Ks, null), cs.framebufferTexture2D(cs.FRAMEBUFFER, ls, cs.TEXTURE_2D, ss._hardwareTexture.underlyingResource, 0), this._bindTextureDirectly(cs.TEXTURE_2D, null), Ns._depthStencilTexture = ss, Ns._depthStencilTextureWithStencil = ts, ss.baseWidth = ks, ss.baseHeight = hs, ss.width = ks, ss.height = hs, ss.isReady = !0, ss.samples = 1, ss.generateMipMaps = ws, ss.samplingMode = 1, ss.format = fs, ss.type = Qs, ss.label = Ns.label + "-DepthStencil", Zs[Fs] = ss, this._internalTexturesCache.push(ss)
            }
            if (Ns.setTextures(Zs), Ts && cs.drawBuffers(ds), this._bindUnboundFramebuffer(Gs), Ns.setLayerAndFaceIndices(Ms, As), this.resetTextureCache(), ns) {
              if (vs > 1) {
                const ss = cs.createFramebuffer();
                if (!ss) throw new Error("Unable to create multi sampled framebuffer");
                Ns._samples = vs, Ns._MSAAFramebuffer = ss, Fs > 0 && Ts && (this._bindUnboundFramebuffer(ss), cs.drawBuffers(ds), this._bindUnboundFramebuffer(Gs))
              }
            } else this.updateMultipleRenderTargetTextureSampleCount(Ns, vs, Ts);
            return Ns
          }, dQ.ThinEngine.prototype.updateMultipleRenderTargetTextureSampleCount = function(ss, Qs) {
            let fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (this.DA < 2 || !ss) return 1;
            if (ss.samples === Qs) return Qs;
            const Ts = this._gl;
            Qs = Math.min(Qs, this.getCaps().maxMSAASamples), ss._depthStencilBuffer && (Ts.deleteRenderbuffer(ss._depthStencilBuffer), ss._depthStencilBuffer = null), ss._MSAAFramebuffer && (Ts.deleteFramebuffer(ss._MSAAFramebuffer), ss._MSAAFramebuffer = null);
            const ws = ss._attachments.length;
            for (let Ks = 0; Ks < ws; Ks++) {
              const Qs = ss.textures[Ks]._hardwareTexture;
              Qs?.releaseMSAARenderBuffers()
            }
            if (Qs > 1 && "function" === typeof Ts.renderbufferStorageMultisample) {
              const Ds = Ts.createFramebuffer();
              if (!Ds) throw new Error("Unable to create multi sampled framebuffer");
              ss._MSAAFramebuffer = Ds, this._bindUnboundFramebuffer(Ds);
              const Ks = [];
              for (let fs = 0; fs < ws; fs++) {
                const ws = ss.textures[fs],
                  Ds = ws._hardwareTexture,
                  ls = Ts[this.DA > 1 ? "COLOR_ATTACHMENT" + fs : "COLOR_ATTACHMENT" + fs + "_WEBGL"],
                  Fs = this._createRenderBuffer(ws.width, ws.height, Qs, -1, this._getRGBABufferInternalSizedFormat(ws.type, ws.format, ws._useSRGBBuffer), ls);
                if (!Fs) throw new Error("Unable to create multi sampled framebuffer");
                Ds.addMSAARenderBuffer(Fs), ws.samples = Qs, Ks.push(ls)
              }
              fs && Ts.drawBuffers(Ks)
            } else this._bindUnboundFramebuffer(ss._framebuffer);
            const Ds = ss._depthStencilTexture ? ss._depthStencilTexture.format : void 0;
            return ss._depthStencilBuffer = this._setupFramebufferDepthAttachments(ss._generateStencilBuffer, ss._generateDepthBuffer, ss.width, ss.height, Qs, Ds), this._bindUnboundFramebuffer(null), ss._samples = Qs, Qs
          }, dQ.ThinEngine.prototype.generateMipMapsMultiFramebuffer = function(ss) {
            const Qs = ss,
              fs = this._gl;
            if (Qs.isMulti)
              for (let Ts = 0; Ts < Qs._attachments.length; Ts++) {
                const ss = Qs.textures[Ts];
                !ss?.generateMipMaps || ss?.isCube || ss?.is3D || (this._bindTextureDirectly(fs.TEXTURE_2D, ss, !0), fs.generateMipmap(fs.TEXTURE_2D), this._bindTextureDirectly(fs.TEXTURE_2D, null))
              }
          }, dQ.ThinEngine.prototype.resolveMultiFramebuffer = function(ss) {
            const Qs = ss,
              fs = this._gl;
            if (!Qs._MSAAFramebuffer || !Qs.isMulti) return;
            let Ts = Qs.resolveMSAAColors ? fs.COLOR_BUFFER_BIT : 0;
            Ts |= Qs._generateDepthBuffer && Qs.resolveMSAADepth ? fs.DEPTH_BUFFER_BIT : 0, Ts |= Qs._generateStencilBuffer && Qs.resolveMSAAStencil ? fs.STENCIL_BUFFER_BIT : 0;
            const ws = Qs._attachments,
              Ds = ws.length;
            fs.bindFramebuffer(fs.READ_FRAMEBUFFER, Qs._MSAAFramebuffer), fs.bindFramebuffer(fs.DRAW_FRAMEBUFFER, Qs._framebuffer);
            for (let Ks = 0; Ks < Ds; Ks++) {
              const ss = Qs.textures[Ks];
              for (let Qs = 0; Qs < Ds; Qs++) ws[Qs] = fs.NONE;
              ws[Ks] = fs[this.DA > 1 ? "COLOR_ATTACHMENT" + Ks : "COLOR_ATTACHMENT" + Ks + "_WEBGL"], fs.readBuffer(ws[Ks]), fs.drawBuffers(ws), fs.blitFramebuffer(0, 0, ss.width, ss.height, 0, 0, ss.width, ss.height, Ts, fs.NEAREST)
            }
            for (let Ks = 0; Ks < Ds; Ks++) ws[Ks] = fs[this.DA > 1 ? "COLOR_ATTACHMENT" + Ks : "COLOR_ATTACHMENT" + Ks + "_WEBGL"];
            fs.drawBuffers(ws), fs.bindFramebuffer(this._gl.FRAMEBUFFER, Qs._MSAAFramebuffer)
          }), !this.isSupported) return void this.dispose();
        this._textureNames = Ds;
        const Hs = [],
          as = [],
          Bs = [],
          Os = [],
          As = [],
          Ms = [],
          ys = [],
          es = [];
        this._initTypes(fs, Hs, as, Bs, Os, As, Ms, ys, es, ws);
        const ns = !ws || void 0 === ws.generateDepthBuffer || ws.generateDepthBuffer,
          Ns = !(!ws || void 0 === ws.generateStencilBuffer) && ws.generateStencilBuffer,
          cs = ws && ws.samples ? ws.samples : 1;
        this._multiRenderTargetOptions = {
          samplingModes: as,
          generateMipMaps: Ks,
          generateDepthBuffer: ns,
          generateStencilBuffer: Ns,
          generateDepthTexture: ls,
          depthTextureFormat: Fs,
          types: Hs,
          Tvs: fs,
          useSRGBBuffers: Bs,
          samples: cs,
          formats: Os,
          targetTypes: As,
          faceIndex: Ms,
          layerIndex: ys,
          layerCounts: es,
          labels: Ds,
          label: ss
        }, this._count = fs, this._drawOnlyOnFirstAttachmentByDefault = Us, fs > 0 && (this._createInternalTextures(), this._createTextures(Ds))
      }
      _initTypes(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs) {
        for (let Us = 0; Us < ss; Us++) vs && vs.types && void 0 !== vs.types[Us] ? Qs.push(vs.types[Us]) : Qs.push(vs && vs.defaultType ? vs.defaultType : 0), vs && vs.samplingModes && void 0 !== vs.samplingModes[Us] ? fs.push(vs.samplingModes[Us]) : fs.push(ts.f.BILINEAR_SAMPLINGMODE), vs && vs.useSRGBBuffers && void 0 !== vs.useSRGBBuffers[Us] ? Ts.push(vs.useSRGBBuffers[Us]) : Ts.push(!1), vs && vs.formats && void 0 !== vs.formats[Us] ? ws.push(vs.formats[Us]) : ws.push(5), vs && vs.targetTypes && void 0 !== vs.targetTypes[Us] ? Ds.push(vs.targetTypes[Us]) : Ds.push(3553), vs && vs.faceIndex && void 0 !== vs.faceIndex[Us] ? Ks.push(vs.faceIndex[Us]) : Ks.push(0), vs && vs.layerIndex && void 0 !== vs.layerIndex[Us] ? ls.push(vs.layerIndex[Us]) : ls.push(0), vs && vs.layerCounts && void 0 !== vs.layerCounts[Us] ? Fs.push(vs.layerCounts[Us]) : Fs.push(1)
      }
      _createInternaTextureIndexMapping() {
        const ss = {},
          Qs = [];
        if (!this._renderTarget) return Qs;
        const fs = this._renderTarget.textures;
        for (let Ts = 0; Ts < fs.length; Ts++) {
          const ws = fs[Ts];
          if (!ws) continue;
          const Ds = ss[ws.uniqueId];
          void 0 !== Ds ? Qs[Ts] = Ds : ss[ws.uniqueId] = Ts
        }
        return Qs
      }
      _rebuild() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          fs = arguments.length > 2 ? arguments[2] : void 0;
        if (this._count < 1 || ss) return;
        const Ts = this._createInternaTextureIndexMapping();
        this.releaseInternalTextures(), this._createInternalTextures(), Qs && (this._releaseTextures(), this._createTextures(fs));
        const ws = this._renderTarget.textures;
        for (let Ds = 0; Ds < ws.length; Ds++) {
          const ss = this._textures[Ds];
          void 0 !== Ts[Ds] && this._renderTarget.setTexture(ws[Ts[Ds]], Ds), ss._texture = ws[Ds], ss._texture && (ss._noMipmap = !ss._texture.useMipMaps, ss._useSRGBBuffer = ss._texture._useSRGBBuffer)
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
        const Qs = this._renderTarget.textures;
        this._textures = [];
        for (let fs = 0; fs < Qs.length; fs++) {
          const Ts = new ts.f(null, this.Rm());
          ss?.[fs] && (Ts.name = ss[fs]), Ts._texture = Qs[fs], Ts._texture && (Ts._noMipmap = !Ts._texture.useMipMaps, Ts._useSRGBBuffer = Ts._texture._useSRGBBuffer), this._textures.push(Ts)
        }
      }
      setInternalTexture(ss, Qs) {
        let fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this.renderTarget && (0 === Qs && (this._texture = ss), this.renderTarget.setTexture(ss, Qs, fs), this.textures[Qs] || (this.textures[Qs] = new ts.f(null, this.Rm()), this.textures[Qs].name = this._textureNames?.[Qs] ?? this.textures[Qs].name), this.textures[Qs]._texture = ss, this.textures[Qs]._noMipmap = !ss.useMipMaps, this.textures[Qs]._useSRGBBuffer = ss._useSRGBBuffer, this._count = this.renderTarget.textures ? this.renderTarget.textures.length : 0, this._multiRenderTargetOptions.types && (this._multiRenderTargetOptions.types[Qs] = ss.type), this._multiRenderTargetOptions.samplingModes && (this._multiRenderTargetOptions.samplingModes[Qs] = ss.samplingMode), this._multiRenderTargetOptions.useSRGBBuffers && (this._multiRenderTargetOptions.useSRGBBuffers[Qs] = ss._useSRGBBuffer), this._multiRenderTargetOptions.targetTypes && -1 !== this._multiRenderTargetOptions.targetTypes[Qs])) {
          let fs;
          fs = ss.is2DArray ? 35866 : ss.isCube ? 34067 : ss.is3D ? 32879 : 3553, this._multiRenderTargetOptions.targetTypes[Qs] = fs
        }
      }
      setLayerAndFaceIndex(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        this.textures[ss] && this.renderTarget && (this._multiRenderTargetOptions.layerIndex && (this._multiRenderTargetOptions.layerIndex[ss] = Qs), this._multiRenderTargetOptions.faceIndex && (this._multiRenderTargetOptions.faceIndex[ss] = fs), this.renderTarget.setLayerAndFaceIndex(ss, Qs, fs))
      }
      setLayerAndFaceIndices(ss, Qs) {
        this.renderTarget && (this._multiRenderTargetOptions.layerIndex = ss, this._multiRenderTargetOptions.faceIndex = Qs, this.renderTarget.setLayerAndFaceIndices(ss, Qs))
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
      updateCount(ss, Qs, fs) {
        this._multiRenderTargetOptions.Tvs = ss, this._count = ss;
        const Ts = [],
          ws = [],
          Ds = [],
          Ks = [],
          ls = [],
          Fs = [],
          vs = [],
          Us = [];
        this._textureNames = fs, this._initTypes(ss, Ts, ws, Ds, Ks, ls, Fs, vs, Us, Qs), this._multiRenderTargetOptions.types = Ts, this._multiRenderTargetOptions.samplingModes = ws, this._multiRenderTargetOptions.useSRGBBuffers = Ds, this._multiRenderTargetOptions.formats = Ks, this._multiRenderTargetOptions.targetTypes = ls, this._multiRenderTargetOptions.faceIndex = Fs, this._multiRenderTargetOptions.layerIndex = vs, this._multiRenderTargetOptions.layerCounts = Us, this._multiRenderTargetOptions.labels = fs, this._rebuild(!1, !0, fs)
      }
      _unbindFrameBuffer(ss, Qs) {
        this._renderTarget && ss.unBindMultiColorAttachmentFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(Qs)
        }))
      }
      dispose() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._releaseTextures(), ss ? this._texture = null : this.releaseInternalTextures(), super.dispose()
      }
      releaseInternalTextures() {
        const ss = this._renderTarget?.textures;
        if (ss) {
          for (let Qs = ss.length - 1; Qs >= 0; Qs--) this._textures[Qs]._texture = null;
          this._renderTarget?.dispose(), this._renderTarget = null
        }
      }
    }
    var pQ = fs(42559);
    class xQ {
      constructor(ss) {
        this.name = pQ.b.NAME_GEOMETRYBUFFERRENDERER, this.qA = ss
      }
      register() {
        this.qA._gatherRenderTargetsStage.registerStep(pQ.b.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER, this, this._gatherRenderTargets)
      }
      rebuild() {}
      dispose() {}
      _gatherRenderTargets(ss) {
        this.qA._geometryBufferRenderer && ss.push(this.qA._geometryBufferRenderer.getGBuffer())
      }
    }
    let qQ = !1;
    var mQ;
    ! function(ss) {
      ss[ss.Small = 0] = "Small", ss[ss.Medium = 1] = "Medium", ss[ss.Large = 2] = "Large", ss[ss.ExtraLarge = 3] = "ExtraLarge"
    }(mQ || (mQ = {}));
    const iQ = ["diffuseSampler", "bumpSampler", "reflectivitySampler", "albedoSampler", "morphTargets", "boneSampler", "transmissionWeightSampler", "subsurfaceWeightSampler", "iblShadowSampler"],
      VQ = ["world", "mBones", "viewProjection", "diffuseMatrix", "alphaCutOff", "view", "previousWorld", "previousViewProjection", "mPreviousBones", "bumpMatrix", "reflectivityMatrix", "albedoMatrix", "reflectivityColor", "albedoColor", "reflectionMatrix", "vTransmissionWeight", "vSubsurfaceWeight", "vEyePosition", "vTransmissionScatterAnisotropy", "vSubsurfaceScatterAnisotropy", "shadowTextureSize", "metallic", "glossiness", "vTangentSpaceParams", "vBumpInfos", "morphTargetInfluences", "morphTargetCount", "morphTargetTextureInfo", "morphTargetTextureIndices", "boneTextureInfo", "objectId", "meshBlendTag"];
    class EQ {
      get renderTransparentMeshes() {
        return this._renderTransparentMeshes
      }
      set renderTransparentMeshes(ss) {
        if (ss && this._enableMeshBlendTag && !this._scene.tO().getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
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
      _forceTextureType(ss, Qs) {
        ss === EQ.POSITION_TEXTURE_TYPE ? (this._positionIndex = Qs, this._enablePosition = !0) : ss === EQ.VELOCITY_TEXTURE_TYPE ? (this._velocityIndex = Qs, this._enableVelocity = !0) : ss === EQ.VELOCITY_LINEAR_TEXTURE_TYPE ? (this._velocityLinearIndex = Qs, this._enableVelocityLinear = !0) : ss === EQ.REFLECTIVITY_TEXTURE_TYPE ? (this._reflectivityIndex = Qs, this._enableReflectivity = !0) : ss === EQ.DEPTH_TEXTURE_TYPE ? (this._depthIndex = Qs, this._enableDepth = !0) : ss === EQ.NORMAL_TEXTURE_TYPE ? (this._normalIndex = Qs, this._enableNormal = !0) : ss === EQ.SCREENSPACE_DEPTH_TEXTURE_TYPE ? (this._screenspaceDepthIndex = Qs, this._enableScreenspaceDepth = !0) : ss === EQ.IRRADIANCE_TEXTURE_TYPE ? (this._irradianceIndex = Qs, this._enableIrradiance = !0) : ss === EQ.OBJECT_ID_TEXTURE_TYPE ? (this._objectIdIndex = Qs, this._enableObjectId = !0) : ss === EQ.MESH_BLEND_TAG_TEXTURE_TYPE && (this._meshBlendTagIndex = Qs, this._enableMeshBlendTag = !0)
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
          case EQ.POSITION_TEXTURE_TYPE:
            return this._positionIndex;
          case EQ.VELOCITY_TEXTURE_TYPE:
            return this._velocityIndex;
          case EQ.VELOCITY_LINEAR_TEXTURE_TYPE:
            return this._velocityLinearIndex;
          case EQ.REFLECTIVITY_TEXTURE_TYPE:
            return this._reflectivityIndex;
          case EQ.DEPTH_TEXTURE_TYPE:
            return this._depthIndex;
          case EQ.NORMAL_TEXTURE_TYPE:
            return this._normalIndex;
          case EQ.SCREENSPACE_DEPTH_TEXTURE_TYPE:
            return this._screenspaceDepthIndex;
          case EQ.IRRADIANCE_TEXTURE_TYPE:
            return this._irradianceIndex;
          case EQ.OBJECT_ID_TEXTURE_TYPE:
            return this._objectIdIndex;
          case EQ.MESH_BLEND_TAG_TEXTURE_TYPE:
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
          const ss = this._scene.tO(),
            Qs = Math.min(ss.getCaps().maxDrawBuffers ?? 1, 8),
            fs = this._assignRenderTargetIndices()[0] + 1;
          if (ss.getCaps().drawBuffersExtension && fs > Qs) throw new Error(`GeometryBufferRenderer: ${fs} color attachments were requested, but this engine supports at most ${Qs}`)
        }
        this._enableObjectId = ss, ss || (this._objectIdIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableMeshBlendingTag() {
        return this._enableMeshBlendTag
      }
      set enableMeshBlendingTag(ss) {
        if (this._enableMeshBlendTag !== ss) {
          if (ss) {
            const ss = this._scene.tO();
            if (! function(ss) {
                return "NATIVE" !== ss.shaderPlatformName && (ss.isWebGPU || 2 === ss.DA)
              }(ss)) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require WebGL2 or WebGPU");
            if (this.renderTransparentMeshes && !ss.isWebGPU && !ss.getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
            if (this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: mesh-blending tag textures are not supported when linked to the PrePassRenderer");
            if (1 !== this.samples) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
            if (!this._enableMeshBlendTag) {
              const Qs = Math.min(ss.getCaps().maxDrawBuffers ?? 1, 8),
                fs = this._assignRenderTargetIndices()[0] + 1;
              if (ss.getCaps().drawBuffersExtension && fs > Qs) throw new Error(`GeometryBufferRenderer: ${fs} color attachments were requested, but this engine supports at most ${Qs}`)
            }
          }
          this._enableMeshBlendTag = ss, ss || (this._meshBlendTagIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
        }
      }
      get qA() {
        return this._scene
      }
      get ratio() {
        return "object" === typeof this._ratioOrDimensions ? 1 : this._ratioOrDimensions
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 15,
          Ts = arguments.length > 3 ? arguments[3] : void 0;
        var ws;
        this._previousTransformationMatrices = {}, this._previousBonesTransformationMatrices = {}, this.excludedSkinnedMeshesFromVelocity = [], this._renderTransparentMeshes = !0, this.generateNormalsInWorldSpace = !1, this._normalsAreUnsigned = !1, this._resizeObserver = null, this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableReflectivity = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._clearColor = new Ws.e(0, 0, 0, 0), this._clearDepthColor = new Ws.e(0, 0, 0, 1), this._positionIndex = -1, this._velocityIndex = -1, this._velocityLinearIndex = -1, this._reflectivityIndex = -1, this._depthIndex = -1, this._normalIndex = -1, this._screenspaceDepthIndex = -1, this._irradianceIndex = -1, this._objectIdIndex = -1, this._meshBlendTagIndex = -1, this._linkedWithPrePass = !1, this.generateIrradianceWithScatterMask = !1, this.useSpecificClearForDepthTexture = !1, this._shaderLanguage = 0, this._shadersLoaded = !1, this._scene = ss, this._ratioOrDimensions = Qs, this._useUbo = ss.tO().supportsUniformBuffers, this._depthFormat = fs, this._textureTypesAndFormats = Ts || {}, this._initShaderSourceAsync(), ws = EQ, qQ || (qQ = !0, Object.defineProperty(ms.d.prototype, "geometryBufferRenderer", {
          get: function() {
            return this._geometryBufferRenderer
          },
          set: function(ss) {
            ss && ss.isSupported && (this._geometryBufferRenderer = ss)
          },
          enumerable: !0,
          configurable: !0
        }), ms.d.prototype.enableGeometryBufferRenderer = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 15,
            fs = arguments.length > 2 ? arguments[2] : void 0;
          return this._geometryBufferRenderer || (this._geometryBufferRenderer = new ws(this, ss, Qs, fs), this._geometryBufferRenderer.isSupported || (this._geometryBufferRenderer = null)), this._geometryBufferRenderer
        }, ms.d.prototype.disableGeometryBufferRenderer = function() {
          this._geometryBufferRenderer && (this._geometryBufferRenderer.dispose(), this._geometryBufferRenderer = null)
        }, ws._SceneComponentInitialization = ss => {
          let Qs = ss._getComponent(pQ.b.NAME_GEOMETRYBUFFERRENDERER);
          Qs || (Qs = new xQ(ss), ss.sDs(Qs))
        }), EQ._SceneComponentInitialization(this._scene), this._createRenderTargets()
      }
      async _initShaderSourceAsync() {
        this._scene.tO().isWebGPU && !EQ.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([fs.e(661).then((() => fs(65666))), Promise.all([fs.e(660), fs.e(672)]).then((() => fs(65668)))])) : await Promise.all([fs.e(644).then((() => fs(65671))), fs.e(643).then((() => fs(65673)))]), this._shadersLoaded = !0
      }
      isReady(ss, Qs) {
        if (!this._shadersLoaded) return !1;
        const fs = ss.pO();
        if (fs && fs.disableDepthWrite) return !1;
        if (function(ss) {
            return ss._isGaussianSplatting || "GaussianSplattingMesh" === (Qs = ss.getClassName()) || "GaussianSplattingStream" === Qs;
            var Qs
          }(ss.getMesh())) return !1;
        const Ts = [],
          ws = [Vs.n.PositionKind],
          Ds = ss.getMesh();
        Ds.isVerticesDataPresent(Vs.n.NormalKind) && (Ts.push("#define HAS_NORMAL_ATTRIBUTE"), ws.push(Vs.n.NormalKind));
        let Ks = !1,
          ls = !1;
        if (fs) {
          let ss = !1;
          if (fs.needAlphaTestingForMesh(Ds) && fs.getAlphaTestTexture() && (Ts.push("#define ALPHATEST"), Ts.push(`#define ALPHATEST_UV${fs.getAlphaTestTexture().coordinatesIndex+1}`), ss = !0), (fs.bumpTexture || fs.normalTexture || fs.geometryNormalTexture) && os.d.BumpTextureEnabled) {
            const Qs = fs.bumpTexture || fs.normalTexture || fs.geometryNormalTexture;
            Ts.push("#define BUMP"), Ts.push(`#define BUMP_UV${Qs.coordinatesIndex+1}`), ss = !0
          }
          if (this._enableReflectivity) {
            let Qs = !1;
            if ("PBRMetallicRoughnessMaterial" === fs.getClassName()) fs.metallicRoughnessTexture && (Ts.push("#define ORMTEXTURE"), Ts.push(`#define REFLECTIVITY_UV${fs.metallicRoughnessTexture.coordinatesIndex+1}`), Ts.push("#define METALLICWORKFLOW"), ss = !0, Qs = !0), null != fs.metallic && (Ts.push("#define METALLIC"), Ts.push("#define METALLICWORKFLOW"), Qs = !0), null != fs.roughness && (Ts.push("#define ROUGHNESS"), Ts.push("#define METALLICWORKFLOW"), Qs = !0), Qs && (fs.baseTexture && (Ts.push("#define ALBEDOTEXTURE"), Ts.push(`#define ALBEDO_UV${fs.baseTexture.coordinatesIndex+1}`), fs.baseTexture.gammaSpace && Ts.push("#define GAMMAALBEDO"), ss = !0), fs.baseColor && Ts.push("#define ALBEDOCOLOR"));
            else if ("PBRSpecularGlossinessMaterial" === fs.getClassName()) fs.specularGlossinessTexture ? (Ts.push("#define SPECULARGLOSSINESSTEXTURE"), Ts.push(`#define REFLECTIVITY_UV${fs.specularGlossinessTexture.coordinatesIndex+1}`), ss = !0, fs.specularGlossinessTexture.gammaSpace && Ts.push("#define GAMMAREFLECTIVITYTEXTURE")) : fs.specularColor && Ts.push("#define REFLECTIVITYCOLOR"), null != fs.glossiness && Ts.push("#define GLOSSINESS");
            else if ("PBRMaterial" === fs.getClassName()) fs.metallicTexture && (Ts.push("#define ORMTEXTURE"), Ts.push(`#define REFLECTIVITY_UV${fs.metallicTexture.coordinatesIndex+1}`), Ts.push("#define METALLICWORKFLOW"), ss = !0, Qs = !0), null != fs.metallic && (Ts.push("#define METALLIC"), Ts.push("#define METALLICWORKFLOW"), Qs = !0), null != fs.roughness && (Ts.push("#define ROUGHNESS"), Ts.push("#define METALLICWORKFLOW"), Qs = !0), Qs ? (fs.albedoTexture && (Ts.push("#define ALBEDOTEXTURE"), Ts.push(`#define ALBEDO_UV${fs.albedoTexture.coordinatesIndex+1}`), fs.albedoTexture.gammaSpace && Ts.push("#define GAMMAALBEDO"), ss = !0), fs.albedoColor && Ts.push("#define ALBEDOCOLOR")) : (fs.reflectivityTexture ? (Ts.push("#define SPECULARGLOSSINESSTEXTURE"), Ts.push(`#define REFLECTIVITY_UV${fs.reflectivityTexture.coordinatesIndex+1}`), fs.reflectivityTexture.gammaSpace && Ts.push("#define GAMMAREFLECTIVITYTEXTURE"), ss = !0) : fs.reflectivityColor && Ts.push("#define REFLECTIVITYCOLOR"), null != fs.microSurface && Ts.push("#define GLOSSINESS"));
            else if ("StandardMaterial" === fs.getClassName()) fs.specularTexture && (Ts.push("#define REFLECTIVITYTEXTURE"), Ts.push(`#define REFLECTIVITY_UV${fs.specularTexture.coordinatesIndex+1}`), fs.specularTexture.gammaSpace && Ts.push("#define GAMMAREFLECTIVITYTEXTURE"), ss = !0), fs.specularColor && Ts.push("#define REFLECTIVITYCOLOR");
            else if ("OpenPBRMaterial" === fs.getClassName()) {
              const Qs = fs;
              Ts.push("#define METALLIC"), Ts.push("#define ROUGHNESS"), Qs._useRoughnessFromMetallicTextureGreen && Qs.baseMetalnessTexture ? (Ts.push("#define ORMTEXTURE"), Ts.push(`#define REFLECTIVITY_UV${Qs.baseMetalnessTexture.coordinatesIndex+1}`), ss = !0) : Qs.baseMetalnessTexture ? (Ts.push("#define METALLIC_TEXTURE"), Ts.push(`#define METALLIC_UV${Qs.baseMetalnessTexture.coordinatesIndex+1}`), ss = !0) : Qs.specularRoughnessTexture && (Ts.push("#define ROUGHNESS_TEXTURE"), Ts.push(`#define ROUGHNESS_UV${Qs.specularRoughnessTexture.coordinatesIndex+1}`), ss = !0), Qs.baseColorTexture && (Ts.push("#define ALBEDOTEXTURE"), Ts.push(`#define ALBEDO_UV${Qs.baseColorTexture.coordinatesIndex+1}`), Qs.baseColorTexture.gammaSpace && Ts.push("#define GAMMAALBEDO"), ss = !0), Qs.baseColor && Ts.push("#define ALBEDOCOLOR")
            }
          }
          if (this._enableIrradiance && this.generateIrradianceWithScatterMask && (Ts.push("#define IRRADIANCE_SCATTER_MASK"), "OpenPBRMaterial" === fs.getClassName())) {
            const Qs = fs;
            Qs.subsurfaceWeight > 0 && Qs.subsurfaceWeightTexture && (Ts.push("#define SUBSURFACE_WEIGHT"), Ts.push(`#define SUBSURFACEWEIGHT_UV${Qs.subsurfaceWeightTexture.coordinatesIndex+1}`), ss = !0), Qs.transmissionWeight > 0 && Qs.transmissionWeightTexture && (Ts.push("#define TRANSMISSION_WEIGHT"), Ts.push(`#define TRANSMISSIONWEIGHT_UV${Qs.transmissionWeightTexture.coordinatesIndex+1}`), ss = !0)
          }
          ss && (Ts.push("#define NEED_UV"), Ds.isVerticesDataPresent(Vs.n.UVKind) && (ws.push(Vs.n.UVKind), Ts.push("#define UV1"), Ks = !0), Ds.isVerticesDataPresent(Vs.n.UV2Kind) && (ws.push(Vs.n.UV2Kind), Ts.push("#define UV2"), ls = !0))
        }
        if (this._enableDepth && (Ts.push("#define DEPTH"), Ts.push("#define DEPTH_INDEX " + this._depthIndex)), this._enableNormal && (Ts.push("#define NORMAL"), Ts.push("#define NORMAL_INDEX " + this._normalIndex)), this._enablePosition && (Ts.push("#define POSITION"), Ts.push("#define POSITION_INDEX " + this._positionIndex)), this._enableVelocity && (Ts.push("#define VELOCITY"), Ts.push("#define VELOCITY_INDEX " + this._velocityIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(Ds) && Ts.push("#define BONES_VELOCITY_ENABLED")), this._enableVelocityLinear && (Ts.push("#define VELOCITY_LINEAR"), Ts.push("#define VELOCITY_LINEAR_INDEX " + this._velocityLinearIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(Ds) && Ts.push("#define BONES_VELOCITY_ENABLED")), this._enableReflectivity && (Ts.push("#define REFLECTIVITY"), Ts.push("#define REFLECTIVITY_INDEX " + this._reflectivityIndex)), this._enableScreenspaceDepth && -1 !== this._screenspaceDepthIndex && (Ts.push("#define SCREENSPACE_DEPTH_INDEX " + this._screenspaceDepthIndex), Ts.push("#define SCREENSPACE_DEPTH")), this._enableIrradiance && -1 !== this._irradianceIndex) {
          Ts.push("#define IRRADIANCE_INDEX " + this._irradianceIndex), Ts.push("#define IRRADIANCE");
          const ss = this._scene;
          if (ss.environmentTexture) {
            const Qs = {};
            let ws = !1,
              Ds = 0;
            "OpenPBRMaterial" !== fs.getClassName() && "StandardMaterial" !== fs.getClassName() && "PBRMetallicRoughnessMaterial" !== fs.getClassName() && "PBRSpecularGlossinessMaterial" !== fs.getClassName() && "PBRMaterial" !== fs.getClassName() || (ws = !!fs.realtimeFiltering, Ds = fs.realtimeFilteringQuality || 0), (0, sQ.W)(ss, ss.environmentTexture, Qs, ws, Ds, !0);
            for (const ss in Qs) Qs[ss] && Ts.push("#define " + ss);
            Qs.USEIRRADIANCEMAP || Ts.push("#define SPHERICAL_HARMONICS");
            const Ks = ss.postProcessRenderPipelineManager.supportedPipelines.find((ss => "IBLShadowsRenderPipeline" === ss.getClassName()));
            if (Ks) {
              const ss = Ks;
              ss._getAccumulatedTexture() && (Ts.push("#define IBL_SHADOW_TEXTURE"), ss.coloredShadows && Ts.push("#define COLORED_IBL_SHADOWS"))
            }
          }
        }
        this._enableObjectId && (Ts.push("#define OBJECT_ID"), Ts.push("#define OBJECT_ID_INDEX " + this._objectIdIndex)), this._enableMeshBlendTag && (Ts.push("#define MESH_BLEND_TAG"), Ts.push("#define MESH_BLEND_TAG_INDEX " + this._meshBlendTagIndex)), this.generateNormalsInWorldSpace && Ts.push("#define NORMAL_WORLDSPACE"), this._normalsAreUnsigned && Ts.push("#define ENCODE_NORMAL"), Ds.useBones && Ds.computeBonesUsingShaders && Ds.skeleton ? (ws.push(Vs.n.MatricesIndicesKind), ws.push(Vs.n.MatricesWeightsKind), Ds.numBoneInfluencers > 4 && (ws.push(Vs.n.MatricesIndicesExtraKind), ws.push(Vs.n.MatricesWeightsExtraKind)), Ts.push("#define NUM_BONE_INFLUENCERS " + Ds.numBoneInfluencers), Ts.push("#define BONETEXTURE " + Ds.skeleton.isUsingTextureForMatrices), Ts.push("#define BonesPerMesh " + (Ds.skeleton.bones.length + 1))) : (Ts.push("#define NUM_BONE_INFLUENCERS 0"), Ts.push("#define BONETEXTURE false"), Ts.push("#define BonesPerMesh 0"));
        const Fs = Ds.morphTargetManager ? (0, sQ.O)(Ds.morphTargetManager, Ts, ws, Ds, !0, !0, !1, Ks, ls, !1) : 0;
        Qs && (Ts.push("#define INSTANCES"), (0, sQ.xb)(ws, this._enableVelocity || this._enableVelocityLinear), ss.getRenderingMesh().hasThinInstances && Ts.push("#define THIN_INSTANCES")), this._linkedWithPrePass ? Ts.push("#define SCENE_MRT_COUNT " + this._attachmentsFromPrePass.length) : Ts.push("#define SCENE_MRT_COUNT " + this._multiRenderTarget.textures.length), (0, aQ.i)(fs, this._scene, Ts);
        const vs = this._scene.tO(),
          Us = ss._getDrawWrapper(void 0, !0),
          Hs = Us.defines,
          as = Ts.join("\n");
        return Hs !== as && Us.setEffect(vs.createEffect("geometry", {
          attributes: ws,
          uniformsNames: VQ,
          samplers: iQ,
          defines: as,
          onCompiled: null,
          fallbacks: null,
          onError: null,
          uniformBuffersNames: ["Scene"],
          indexParameters: {
            buffersCount: this._multiRenderTarget.textures.length - 1,
            maxSimultaneousMorphTargets: Fs
          },
          shaderLanguage: this.shaderLanguage
        }, vs), as), Us.effect.isReady()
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
          this._scene.tO().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null
        }
        this._multiRenderTarget?.renderTarget && this.qA.tO()._currentRenderTarget === this._multiRenderTarget.renderTarget && this.qA.tO().unBindFramebuffer(this._multiRenderTarget?.renderTarget), this.getGBuffer().dispose()
      }
      _assignRenderTargetIndices() {
        const ss = [],
          Qs = [];
        let fs = 0;
        return this._enableDepth && (this._depthIndex = fs, fs++, ss.push("gBuffer_Depth"), Qs.push(this._textureTypesAndFormats[EQ.DEPTH_TEXTURE_TYPE])), this._enableNormal && (this._normalIndex = fs, fs++, ss.push("gBuffer_Normal"), Qs.push(this._textureTypesAndFormats[EQ.NORMAL_TEXTURE_TYPE])), this._enablePosition && (this._positionIndex = fs, fs++, ss.push("gBuffer_Position"), Qs.push(this._textureTypesAndFormats[EQ.POSITION_TEXTURE_TYPE])), this._enableVelocity && (this._velocityIndex = fs, fs++, ss.push("gBuffer_Velocity"), Qs.push(this._textureTypesAndFormats[EQ.VELOCITY_TEXTURE_TYPE])), this._enableVelocityLinear && (this._velocityLinearIndex = fs, fs++, ss.push("gBuffer_VelocityLinear"), Qs.push(this._textureTypesAndFormats[EQ.VELOCITY_LINEAR_TEXTURE_TYPE])), this._enableReflectivity && (this._reflectivityIndex = fs, fs++, ss.push("gBuffer_Reflectivity"), Qs.push(this._textureTypesAndFormats[EQ.REFLECTIVITY_TEXTURE_TYPE])), this._enableScreenspaceDepth && (this._screenspaceDepthIndex = fs, fs++, ss.push("gBuffer_ScreenspaceDepth"), Qs.push(this._textureTypesAndFormats[EQ.SCREENSPACE_DEPTH_TEXTURE_TYPE])), this._enableIrradiance && (this._irradianceIndex = fs, fs++, ss.push("gBuffer_Irradiance"), Qs.push(this._textureTypesAndFormats[EQ.IRRADIANCE_TEXTURE_TYPE])), this._enableObjectId && (this._objectIdIndex = fs, fs++, ss.push("gBuffer_ObjectId"), Qs.push({
          textureType: 0,
          textureFormat: 5,
          samplingMode: 1
        })), this._enableMeshBlendTag && (this._meshBlendTagIndex = fs, fs++, ss.push("gBuffer_MeshBlendTag"), Qs.push({
          textureType: 0,
          textureFormat: 8,
          samplingMode: 1
        })), [fs, ss, Qs]
      }
      _createRenderTargets() {
        const ss = this._scene.tO(),
          [Qs, fs, Ts] = this._assignRenderTargetIndices(),
          ws = Math.min(ss.getCaps().maxDrawBuffers ?? 1, 8);
        if (ss.getCaps().drawBuffersExtension && Qs > ws) throw new Error(`GeometryBufferRenderer: ${Qs} color attachments were requested, but this engine supports at most ${ws}`);
        let Ks = 0;
        ss._caps.textureFloat && ss._caps.textureFloatLinearFiltering ? Ks = 1 : ss._caps.textureHalfFloat && ss._caps.textureHalfFloatLinearFiltering && (Ks = 2);
        const ls = this._getRenderTargetDimensions(),
          Fs = [],
          vs = [],
          Us = [];
        for (const Ds of Ts) Ds ? (Fs.push(Ds.textureType), vs.push(Ds.textureFormat), Us.push(Ds.samplingMode ?? 2)) : (Fs.push(Ks), vs.push(5), Us.push(2));
        if (this._normalsAreUnsigned = 11 === Fs[EQ.NORMAL_TEXTURE_TYPE] || 13 === Fs[EQ.NORMAL_TEXTURE_TYPE], this._multiRenderTarget = new IQ("gBuffer", ls, Qs, this._scene, {
            generateMipMaps: !1,
            generateDepthTexture: !0,
            types: Fs,
            formats: vs,
            samplingModes: Us,
            depthTextureFormat: this._depthFormat
          }, fs.concat("gBuffer_DepthBuffer")), !this.isSupported) return;
        this._multiRenderTarget.wrapU = ts.f.CLAMP_ADDRESSMODE, this._multiRenderTarget.wrapV = ts.f.CLAMP_ADDRESSMODE, this._multiRenderTarget.refreshRate = 1, this._multiRenderTarget.renderParticles = !1, this._multiRenderTarget.renderList = null;
        const Hs = [!0],
          as = [!1],
          Bs = [!0];
        for (let Ds = 1; Ds < Qs; ++Ds) Hs.push(!0), Bs.push(!1), as.push(!0);
        const Os = ss.buildTextureLayout(Hs),
          As = ss.buildTextureLayout(as),
          Ms = ss.buildTextureLayout(Bs);
        this._multiRenderTarget.onClearObservable.add((ss => {
          const Qs = this.useSpecificClearForDepthTexture ? As : Os;
          ss.clearAttachments(this._clearColor, Qs, !0, !0, !0), this.useSpecificClearForDepthTexture && ss.clearAttachments(this._clearDepthColor, Ms, !0, !1, !1), ss.bindAttachments(Os)
        })), this._resizeObserver = ss.onResizeObservable.add((() => {
          this._multiRenderTarget && this._multiRenderTarget.resize(this._getRenderTargetDimensions())
        }));
        const ys = ss => {
          const Qs = ss.getRenderingMesh(),
            fs = ss.getEffectiveMesh(),
            Ts = this._scene,
            ws = Ts.tO(),
            Ks = ss.pO();
          if (!Ks) return;
          if (fs._internalAbstractMeshDataInfo._isActiveIntermediate = !1, (this._enableVelocity || this._enableVelocityLinear) && !this._previousTransformationMatrices[fs.uniqueId] && (this._previousTransformationMatrices[fs.uniqueId] = {
              tH: is.c.Identity(),
              viewProjection: Ts.getTransformMatrix()
            }, Qs.skeleton)) {
            const ss = Qs.skeleton.getTransformMatrices(Qs);
            this._previousBonesTransformationMatrices[Qs.uniqueId] = this._copyBonesTransformationMatrices(ss, new Float32Array(ss.length))
          }
          const ls = Qs._getInstancesRenderList(ss._id, !!ss.getReplacementMesh());
          if (ls.mustReturn) return;
          const Fs = ws.getCaps().instancedArrays && (null !== ls.visibleInstances[ss._id] || Qs.hasThinInstances),
            vs = fs.getWorldMatrix();
          if (this.isReady(ss, Fs)) {
            const Us = ss._getDrawWrapper();
            if (!Us) return;
            const Hs = Us.effect;
            let as;
            ws.enableEffect(Us), Fs || Qs._bind(ss, Hs, Ks.fillMode), this._useUbo ? ((0, sQ.x)(Hs, this._scene.getSceneUniformBuffer()), this._scene.finalizeSceneUbo()) : (Hs.setMatrix("viewProjection", Ts.getTransformMatrix()), Hs.setMatrix("view", Ts.getViewMatrix()), this._scene.bindEyePosition(Hs, "vEyePosition"));
            if (Qs._instanceDataStorage.isFrozen || !Ks.backFaceCulling && null === Ks.sideOrientation) as = Qs._effectiveSideOrientation;
            else {
              const ss = fs._getWorldMatrixDeterminant();
              as = Ks._getEffectiveOrientation(Qs), ss < 0 && (as = as === Ds.c.ClockWiseSideOrientation ? Ds.c.CounterClockWiseSideOrientation : Ds.c.ClockWiseSideOrientation)
            }
            if (Ks._preBind(Us, as), Ks.needAlphaTestingForMesh(fs)) {
              const ss = Ks.getAlphaTestTexture();
              ss && (Hs.setTexture("diffuseSampler", ss), Hs.setMatrix("diffuseMatrix", ss.getTextureMatrix()), Hs.setFloat("alphaCutOff", Ks.alphaCutOff ?? .4))
            }
            if ((Ks.bumpTexture || Ks.normalTexture || Ks.geometryNormalTexture) && Ts.tO().getCaps().standardDerivatives && os.d.BumpTextureEnabled) {
              const ss = Ks.bumpTexture || Ks.normalTexture || Ks.geometryNormalTexture;
              Hs.setFloat3("vBumpInfos", ss.coordinatesIndex, 1 / ss.level, Ks.parallaxScaleBias), Hs.setMatrix("bumpMatrix", ss.getTextureMatrix()), Hs.setTexture("bumpSampler", ss), Hs.setFloat2("vTangentSpaceParams", Ks.invertNormalMapX ? -1 : 1, Ks.invertNormalMapY ? -1 : 1)
            }
            if (this._enableReflectivity)
              if ("PBRMetallicRoughnessMaterial" === Ks.getClassName()) null !== Ks.metallicRoughnessTexture && (Hs.setTexture("reflectivitySampler", Ks.metallicRoughnessTexture), Hs.setMatrix("reflectivityMatrix", Ks.metallicRoughnessTexture.getTextureMatrix())), null !== Ks.metallic && Hs.setFloat("metallic", Ks.metallic), null !== Ks.roughness && Hs.setFloat("glossiness", 1 - Ks.roughness), null !== Ks.baseTexture && (Hs.setTexture("albedoSampler", Ks.baseTexture), Hs.setMatrix("albedoMatrix", Ks.baseTexture.getTextureMatrix())), null !== Ks.baseColor && Hs.setColor3("albedoColor", Ks.baseColor);
              else if ("PBRSpecularGlossinessMaterial" === Ks.getClassName()) null !== Ks.specularGlossinessTexture ? (Hs.setTexture("reflectivitySampler", Ks.specularGlossinessTexture), Hs.setMatrix("reflectivityMatrix", Ks.specularGlossinessTexture.getTextureMatrix())) : null !== Ks.specularColor && Hs.setColor3("reflectivityColor", Ks.specularColor), null !== Ks.glossiness && Hs.setFloat("glossiness", Ks.glossiness);
            else if ("PBRMaterial" === Ks.getClassName()) null !== Ks.metallicTexture && (Hs.setTexture("reflectivitySampler", Ks.metallicTexture), Hs.setMatrix("reflectivityMatrix", Ks.metallicTexture.getTextureMatrix())), null !== Ks.metallic && Hs.setFloat("metallic", Ks.metallic), null !== Ks.roughness && Hs.setFloat("glossiness", 1 - Ks.roughness), null !== Ks.roughness || null !== Ks.metallic || null !== Ks.metallicTexture ? (null !== Ks.albedoTexture && (Hs.setTexture("albedoSampler", Ks.albedoTexture), Hs.setMatrix("albedoMatrix", Ks.albedoTexture.getTextureMatrix())), null !== Ks.albedoColor && Hs.setColor3("albedoColor", Ks.albedoColor)) : (null !== Ks.reflectivityTexture ? (Hs.setTexture("reflectivitySampler", Ks.reflectivityTexture), Hs.setMatrix("reflectivityMatrix", Ks.reflectivityTexture.getTextureMatrix())) : null !== Ks.reflectivityColor && Hs.setColor3("reflectivityColor", Ks.reflectivityColor), null !== Ks.microSurface && Hs.setFloat("glossiness", Ks.microSurface));
            else if ("StandardMaterial" === Ks.getClassName()) null !== Ks.specularTexture && (Hs.setTexture("reflectivitySampler", Ks.specularTexture), Hs.setMatrix("reflectivityMatrix", Ks.specularTexture.getTextureMatrix())), null !== Ks.specularColor && Hs.setColor3("reflectivityColor", Ks.specularColor);
            else if ("OpenPBRMaterial" === Ks.getClassName()) {
              const ss = Ks;
              ss._useRoughnessFromMetallicTextureGreen && ss.baseMetalnessTexture ? (Hs.setTexture("reflectivitySampler", ss.baseMetalnessTexture), Hs.setMatrix("reflectivityMatrix", ss.baseMetalnessTexture.getTextureMatrix())) : ss.baseMetalnessTexture ? (Hs.setTexture("metallicSampler", ss.baseMetalnessTexture), Hs.setMatrix("metallicMatrix", ss.baseMetalnessTexture.getTextureMatrix())) : ss.specularRoughnessTexture && (Hs.setTexture("roughnessSampler", ss.specularRoughnessTexture), Hs.setMatrix("roughnessMatrix", ss.specularRoughnessTexture.getTextureMatrix())), Hs.setFloat("metallic", ss.baseMetalness), Hs.setFloat("glossiness", 1 - ss.specularRoughness), null !== ss.baseColorTexture && (Hs.setTexture("albedoSampler", ss.baseColorTexture), Hs.setMatrix("albedoMatrix", ss.baseColorTexture.getTextureMatrix())), null !== ss.baseColor && Hs.setColor3("albedoColor", ss.baseColor)
            }
            if (this._enableIrradiance && Ts.environmentTexture) {
              const ss = Ts.environmentTexture,
                Qs = Ts.postProcessRenderPipelineManager.supportedPipelines.find((ss => "IBLShadowsRenderPipeline" === ss.getClassName()));
              if (Qs) {
                const ss = Qs._getAccumulatedTexture();
                ss && (Hs.setTexture("iblShadowSampler", ss), Hs.setFloat2("shadowTextureSize", ss.getSize().width, ss.getSize().height))
              }
              if (Hs.setMatrix("reflectionMatrix", ss.getReflectionTextureMatrix()), Hs.setFloat2("vReflectionInfos", ss.level * Ts.iblIntensity, 0), Hs.setTexture("reflectionSampler", ss), ss.irradianceTexture && (Hs.setTexture("irradianceSampler", ss.irradianceTexture), ss.irradianceTexture._dominantDirection && Hs.setVector3("vReflectionDominantDirection", ss.irradianceTexture._dominantDirection)), ss.sphericalPolynomial) {
                const Qs = ss.sphericalPolynomial;
                if (Qs.preScaledHarmonics) {
                  const ss = Qs.preScaledHarmonics;
                  Hs.setVector3("vSphericalL00", ss.l00), Hs.setVector3("vSphericalL1_1", ss.l1_1), Hs.setVector3("vSphericalL10", ss.l10), Hs.setVector3("vSphericalL11", ss.l11), Hs.setVector3("vSphericalL2_2", ss.l2_2), Hs.setVector3("vSphericalL2_1", ss.l2_1), Hs.setVector3("vSphericalL20", ss.l20), Hs.setVector3("vSphericalL21", ss.l21), Hs.setVector3("vSphericalL22", ss.l22)
                } else Hs.setFloat3("vSphericalX", Qs.x.x, Qs.x.y, Qs.x.z), Hs.setFloat3("vSphericalY", Qs.y.x, Qs.y.y, Qs.y.z), Hs.setFloat3("vSphericalZ", Qs.z.x, Qs.z.y, Qs.z.z), Hs.setFloat3("vSphericalXX_ZZ", Qs.xx.x - Qs.zz.x, Qs.xx.y - Qs.zz.y, Qs.xx.z - Qs.zz.z), Hs.setFloat3("vSphericalYY_ZZ", Qs.yy.x - Qs.zz.x, Qs.yy.y - Qs.zz.y, Qs.yy.z - Qs.zz.z), Hs.setFloat3("vSphericalZZ", Qs.zz.x, Qs.zz.y, Qs.zz.z), Hs.setFloat3("vSphericalXY", Qs.xy.x, Qs.xy.y, Qs.xy.z), Hs.setFloat3("vSphericalYZ", Qs.yz.x, Qs.yz.y, Qs.yz.z), Hs.setFloat3("vSphericalZX", Qs.zx.x, Qs.zx.y, Qs.zx.z)
              }
              if (this.generateIrradianceWithScatterMask && "OpenPBRMaterial" === Ks.getClassName()) {
                const ss = Ks;
                Hs.setFloat("vSubsurfaceWeight", ss.subsurfaceWeight), ss.subsurfaceWeightTexture && (Hs.setTexture("subsurfaceWeightSampler", ss.subsurfaceWeightTexture), Hs.setMatrix("subsurfaceWeightMatrix", ss.subsurfaceWeightTexture.getTextureMatrix())), Hs.setFloat("vTransmissionWeight", ss.transmissionWeight), ss.transmissionWeightTexture && (Hs.setTexture("transmissionWeightSampler", ss.transmissionWeightTexture), Hs.setMatrix("transmissionWeightMatrix", ss.transmissionWeightTexture.getTextureMatrix())), Hs.setFloat("vTransmissionScatterAnisotropy", ss.transmissionScatterAnisotropy), Hs.setFloat("vSubsurfaceScatterAnisotropy", ss.subsurfaceScatterAnisotropy)
              }
            }
            if ((0, aQ.e)(Hs, Ks, this._scene), Qs.useBones && Qs.computeBonesUsingShaders && Qs.skeleton) {
              const ss = Qs.skeleton;
              if (ss.isUsingTextureForMatrices && Hs.getUniformIndex("boneTextureInfo") > -1) {
                const fs = ss.getTransformMatrixTexture(Qs);
                Hs.setTexture("boneSampler", fs), Hs.setFloat2("boneTextureInfo", ss._textureWidth, ss._textureHeight)
              } else Hs.setMatrices("mBones", Qs.skeleton.getTransformMatrices(Qs));
              (this._enableVelocity || this._enableVelocityLinear) && Hs.setMatrices("mPreviousBones", this._previousBonesTransformationMatrices[Qs.uniqueId])
            }
            if ((0, sQ.v)(Qs, Hs), Qs.morphTargetManager && Qs.morphTargetManager.isUsingTextureForTargets && Qs.morphTargetManager._bind(Hs), (this._enableVelocity || this._enableVelocityLinear) && (Hs.setMatrix("previousWorld", this._previousTransformationMatrices[fs.uniqueId].tH), Hs.setMatrix("previousViewProjection", this._previousTransformationMatrices[fs.uniqueId].viewProjection)), this._enableObjectId) {
              let ss = Qs.uniqueId;
              if (this.objectIdProvider) ss = (0, AQ.k)(Qs, this.objectIdProvider);
              else if (ss > 16777215) throw new Error(`Invalid geometry object ID ${ss} for mesh "${Qs.name}". Object IDs must be integers between 0 and 0xFFFFFF.`);
              Hs.setFloat("objectId", ss)
            }
            if (this._enableMeshBlendTag) {
              const ss = this.meshBlendTagProvider ? (0, AQ.i)(Qs, this.meshBlendTagProvider) : Qs.meshBlendingTag;
              Hs.setInt("meshBlendTag", ss)
            }
            Fs && Qs.hasThinInstances && Hs.setMatrix("world", vs), Qs._processRendering(fs, ss, Hs, Ks.fillMode, ls, Fs, ((ss, Qs) => {
              ss || Hs.setMatrix("world", Qs)
            }))
          }(this._enableVelocity || this._enableVelocityLinear) && (this._previousTransformationMatrices[fs.uniqueId].tH = vs.clone(), this._previousTransformationMatrices[fs.uniqueId].viewProjection = this._scene.getTransformMatrix().clone(), Qs.skeleton && this._copyBonesTransformationMatrices(Qs.skeleton.getTransformMatrices(Qs), this._previousBonesTransformationMatrices[fs.uniqueId]))
        };
        this._multiRenderTarget.customIsReadyFunction = (Qs, fs, Ts) => {
          if ((Ts || 0 === fs) && Qs.Zk)
            for (let ws = 0; ws < Qs.Zk.length; ++ws) {
              const fs = Qs.Zk[ws],
                Ts = fs.pO(),
                Ds = fs.getRenderingMesh();
              if (!Ts) continue;
              const Ks = Ds._getInstancesRenderList(fs._id, !!fs.getReplacementMesh()),
                ls = ss.getCaps().instancedArrays && (null !== Ks.visibleInstances[fs._id] || Ds.hasThinInstances);
              if (!this.isReady(fs, ls)) return !1
            }
          return !0
        }, this._multiRenderTarget.customRenderFunction = (Qs, fs, Ts, ws) => {
          let Ds;
          if (this._linkedWithPrePass) {
            if (!this._prePassRenderer.enabled) return;
            this._scene.tO().bindAttachments(this._attachmentsFromPrePass)
          }
          if (ws.length) {
            for (ss.setColorWrite(!1), Ds = 0; Ds < ws.length; Ds++) ys(ws.data[Ds]);
            ss.setColorWrite(!0)
          }
          for (Ds = 0; Ds < Qs.length; Ds++) ys(Qs.data[Ds]);
          for (ss.setDepthWrite(!1), Ds = 0; Ds < fs.length; Ds++) ys(fs.data[Ds]);
          if (this.renderTransparentMeshes)
            for (Ds = 0; Ds < Ts.length; Ds++) ys(Ts.data[Ds]);
          ss.setDepthWrite(!0)
        }
      }
      _getRenderTargetDimensions() {
        if ("object" === typeof this._ratioOrDimensions) return {
          width: Math.max(1, Math.floor(this._ratioOrDimensions.width)),
          height: Math.max(1, Math.floor(this._ratioOrDimensions.height))
        };
        const ss = this._scene.tO();
        return {
          width: Math.max(1, Math.floor(ss.getRenderWidth() * this._ratioOrDimensions)),
          height: Math.max(1, Math.floor(ss.getRenderHeight() * this._ratioOrDimensions))
        }
      }
      _copyBonesTransformationMatrices(ss, Qs) {
        for (let fs = 0; fs < ss.length; fs++) Qs[fs] = ss[fs];
        return Qs
      }
    }
    EQ.ForceGLSL = !1, EQ.DEPTH_TEXTURE_TYPE = 0, EQ.NORMAL_TEXTURE_TYPE = 1, EQ.POSITION_TEXTURE_TYPE = 2, EQ.VELOCITY_TEXTURE_TYPE = 3, EQ.REFLECTIVITY_TEXTURE_TYPE = 4, EQ.SCREENSPACE_DEPTH_TEXTURE_TYPE = 5, EQ.VELOCITY_LINEAR_TEXTURE_TYPE = 6, EQ.IRRADIANCE_TEXTURE_TYPE = 7, EQ.OBJECT_ID_TEXTURE_TYPE = 8, EQ.MESH_BLEND_TAG_TEXTURE_TYPE = 9, EQ._SceneComponentInitialization = ss => {
      throw (0, nQ.i)("GeometryBufferRendererSceneComponent")
    };
    var zQ = fs(39095);
    const YQ = {
      effect: null,
      subMesh: null
    };

    function gQ(ss) {
      if ("number" === typeof ss) return 1;
      if (ss instanceof is.k) return 2;
      if (ss instanceof is.m || ss instanceof Ws.d) return 3;
      if (ss instanceof is.n || ss instanceof Ws.e) return 4;
      throw new Error("Unsupported OpenPBR property type.")
    }
    class bQ {
      populateVectorFromLinkedProperties(ss) {
        const Qs = gQ(ss);
        for (const fs in this.linkedProperties) {
          const ss = this.linkedProperties[fs],
            Ts = ss.numComponents;
          if (Qs < Ts || ss.targetUniformComponentOffset > Qs - Ts) return void(1 == Ts ? Ls.e.Error(`Float property ${ss.name} has an offset that is too large.`) : Ls.e.Error(`Vector${Ts} property ${ss.name} won't fit in Vector${Qs} or has an offset that is too large.`));
          "number" === typeof ss.value ? bQ._tmpArray[ss.targetUniformComponentOffset] = ss.value : ss.value.toArray(bQ._tmpArray, ss.targetUniformComponentOffset)
        }
        ss.sH(bQ._tmpArray)
      }
      constructor(ss, Qs) {
        this.linkedProperties = {}, this.firstLinkedKey = "", this.name = ss, this.numComponents = Qs
      }
    }
    bQ._tmpArray = [0, 0, 0, 0];
    class WQ {
      constructor(ss, Qs, fs, Ts) {
        let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          Ds = arguments.length > 5 ? arguments[5] : void 0;
        this.targetUniformComponentNum = 4, this.targetUniformComponentOffset = 0, this.name = ss, this.targetUniformName = fs, this.defaultValue = Qs, this.value = Qs, this.targetUniformComponentNum = Ts, this.targetUniformComponentOffset = ws, this.requiredDefine = Ds
      }
      get numComponents() {
        return "number" === typeof this.defaultValue ? 1 : gQ(this.defaultValue)
      }
    }
    class XQ {
      get samplerName() {
        return this.samplerPrefix + "Sampler"
      }
      get samplerInfoName() {
        return "v" + this.samplerPrefix.charAt(0).toUpperCase() + this.samplerPrefix.slice(1) + "Infos"
      }
      get samplerMatrixName() {
        return this.samplerPrefix + "Matrix"
      }
      constructor(ss, Qs, fs) {
        this.value = null, this.samplerPrefix = "", this.textureDefine = "", this.name = ss, this.samplerPrefix = Qs, this.textureDefine = fs
      }
    }
    class RQ extends((0, yQ.c)((0, MQ.b)(Es.c))) {}
    class PQ extends(function(ss) {
      return class extends ss {
        constructor() {
          super(...arguments), this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1
        }
      }
    }(RQ)) {}
    class oQ extends((0, Xs.i)(PQ)) {
      constructor(ss) {
        super(ss), this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.LIGHTCOUNT = 0, this.VERTEXCOLOR = !1, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.VERTEXALPHA = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHA_FROM_BASE_COLOR_TEXTURE = !1, this.ALPHATESTVALUE = "0.5", this.PREMULTIPLYALPHA = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.LODBASEDMICROSFURACE = !0, this.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = !1, this.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.SPECULAR_WEIGHT_IN_ALPHA = !1, this.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = !1, this.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = !1, this.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.USE_GLTF_STYLE_ANISOTROPY = !1, this.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = !1, this.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = !1, this.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = !1, this.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = !1, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.FUZZENVIRONMENTBRDF = !1, this.NORMAL = !1, this.TANGENT = !1, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.ANISOTROPIC = !1, this.ANISOTROPIC_OPENPBR = !0, this.ANISOTROPIC_BASE = !1, this.ANISOTROPIC_COAT = !1, this.FUZZ_IBL_SAMPLES = 6, this.REFRACTION_HIGH_QUALITY_BLUR = !1, this.FUZZ = !1, this.THIN_FILM = !1, this.IRIDESCENCE = !1, this.DISPERSION = !1, this.SCATTERING = !1, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !1, this.SSS_SAMPLE_COUNT = 16, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !1, this.TRANSMISSION_SLAB = !1, this.TRANSMISSION_SLAB_VOLUME = !1, this.SUBSURFACE_SLAB = !1, this.GEOMETRY_THIN_WALLED = !1, this.REFRACTED_BACKGROUND = !1, this.REFRACTED_LIGHTS = !1, this.REFRACTED_ENVIRONMENT = !1, this.REFRACTED_ENVIRONMENT_OPPOSITEZ = !1, this.REFRACTED_ENVIRONMENT_LOCAL_CUBE = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.BRDF_V_HEIGHT_CORRELATED = !0, this.MS_BRDF_ENERGY_CONSERVATION = !0, this.SPHERICAL_HARMONICS = !0, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !0, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 1, this.CONDUCTOR_SPECULAR_MODEL = 1, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.NORMALXYSCALE = !0
      }
    }
    class SQ extends((0, eQ.d)(Ps.c)) {}
    let sf = (() => {
        var ss, Qs, Ts, ws, Ks, ls, Fs, vs, Us, Hs, as, Bs, Os, As, Ms, ys, es, ns, Ns, cs, Gs, Cs, ks, rs, us, Is, ps, ms, Es, zs, Ys, gs, Xs, Ps, QQ, fQ, TQ, wQ, DQ, KQ, lQ, FQ, vQ, UQ, HQ, MQ, yQ, eQ, nQ, NQ, cQ, GQ, jQ, CQ, ZQ, LQ, dQ, tQ, JQ, rQ, uQ, IQ, pQ, xQ, qQ, mQ, iQ, VQ, zQ, gQ, RQ, PQ, sf, Qf, ff, Tf, wf, Df, Kf, lf, Ff, vf, Uf, Hf, af, Bf, Of, Af, Mf, yf, ef, nf, Nf, Gf, jf, Cf, kf, hf, Zf, Lf, df, tf, Jf;
        let rf, uf, If, pf, xf, qf, mf, Vf, Ef, zf, Yf, gf, bf, Wf, Xf, Rf, Pf, of, Sf, sT, QT, fT, TT, wT, DT, KT, lT, FT, vT, UT, HT, aT, BT, OT, AT, MT, yT, eT, nT, NT, cT, GT, jT, CT, kT, hT, ZT, LT, dT, tT, JT, rT, uT, IT, pT, xT, qT, mT, iT, VT, ET, zT, YT, gT, bT, WT, XT, RT, PT, oT, ST, sw, Qw, fw, Tw, ww, Dw, Kw, lw, Fw, vw, Uw, Hw, aw, Bw, Ow, Aw, Mw, yw, ew, nw, Nw, Gw, jw, Cw, kw, hw, Zw, Lw, dw, tw, Jw, rw, uw, Iw, pw = SQ,
          xw = [],
          qw = [],
          mw = [],
          iw = [],
          Vw = [],
          Ew = [],
          zw = [],
          Yw = [],
          gw = [],
          bw = [],
          Ww = [],
          Xw = [],
          Rw = [],
          Pw = [],
          ow = [],
          Sw = [],
          sD = [],
          QD = [],
          fD = [],
          TD = [],
          wD = [],
          DD = [],
          KD = [],
          lD = [],
          FD = [],
          vD = [],
          UD = [],
          HD = [],
          aD = [],
          BD = [],
          OD = [],
          AD = [],
          MD = [],
          yD = [],
          eD = [],
          nD = [],
          ND = [],
          cD = [],
          GD = [],
          jD = [],
          CD = [],
          kD = [],
          hD = [],
          ZD = [],
          LD = [],
          dD = [],
          tD = [],
          JD = [],
          rD = [],
          uD = [],
          ID = [],
          pD = [],
          xD = [],
          qD = [],
          mD = [],
          iD = [],
          VD = [],
          ED = [],
          zD = [],
          YD = [],
          gD = [],
          bD = [],
          WD = [],
          XD = [],
          RD = [],
          PD = [],
          oD = [],
          SD = [],
          sK = [],
          QK = [],
          fK = [],
          TK = [],
          wK = [],
          DK = [],
          KK = [],
          lK = [],
          FK = [],
          vK = [],
          UK = [],
          HK = [],
          aK = [],
          BK = [],
          OK = [],
          AK = [],
          MK = [],
          yK = [],
          eK = [],
          nK = [],
          NK = [],
          cK = [],
          GK = [],
          jK = [],
          CK = [],
          kK = [],
          hK = [],
          ZK = [],
          LK = [],
          dK = [],
          tK = [],
          JK = [],
          rK = [],
          uK = [],
          IK = [],
          pK = [],
          xK = [],
          qK = [],
          mK = [],
          iK = [],
          VK = [],
          EK = [],
          zK = [],
          YK = [],
          gK = [],
          bK = [],
          WK = [],
          XK = [],
          RK = [],
          PK = [],
          oK = [],
          SK = [],
          sl = [],
          Ql = [],
          fl = [],
          Tl = [],
          wl = [],
          Dl = [],
          Kl = [],
          ll = [],
          Fl = [],
          vl = [],
          Ul = [],
          Hl = [],
          al = [],
          Bl = [],
          Ol = [],
          Al = [],
          Ml = [],
          yl = [],
          el = [],
          nl = [],
          Nl = [],
          cl = [],
          Gl = [],
          jl = [],
          Cl = [],
          kl = [],
          hl = [],
          Zl = [],
          Ll = [],
          dl = [],
          tl = [],
          Jl = [],
          rl = [],
          ul = [],
          Il = [],
          pl = [],
          xl = [],
          ql = [],
          ml = [],
          il = [],
          Vl = [],
          El = [],
          zl = [],
          Yl = [],
          gl = [],
          bl = [],
          Wl = [],
          Xl = [],
          Rl = [],
          Pl = [],
          ol = [],
          Sl = [],
          sF = [],
          QF = [],
          fF = [],
          TF = [],
          wF = [],
          DF = [],
          KF = [],
          lF = [],
          FF = [],
          vF = [],
          UF = [],
          HF = [],
          aF = [],
          BF = [],
          OF = [],
          AF = [],
          MF = [],
          yF = [],
          eF = [],
          nF = [],
          NF = [],
          cF = [],
          GF = [],
          jF = [],
          CF = [],
          kF = [],
          hF = [],
          ZF = [],
          LF = [],
          dF = [],
          tF = [],
          JF = [],
          rF = [];
        return ss = class extends pw {
          get baseWeight() {
            return (0, hs.e)(this, Qs, "f")
          }
          set baseWeight(ss) {
            (0, hs.h)(this, Qs, ss, "f")
          }
          get baseWeightTexture() {
            return (0, hs.e)(this, Ts, "f")
          }
          set baseWeightTexture(ss) {
            (0, hs.h)(this, Ts, ss, "f")
          }
          get baseColor() {
            return (0, hs.e)(this, ws, "f")
          }
          set baseColor(ss) {
            (0, hs.h)(this, ws, ss, "f")
          }
          get baseColorTexture() {
            return (0, hs.e)(this, Ks, "f")
          }
          set baseColorTexture(ss) {
            (0, hs.h)(this, Ks, ss, "f")
          }
          get baseDiffuseRoughness() {
            return (0, hs.e)(this, ls, "f")
          }
          set baseDiffuseRoughness(ss) {
            (0, hs.h)(this, ls, ss, "f")
          }
          get baseDiffuseRoughnessTexture() {
            return (0, hs.e)(this, Fs, "f")
          }
          set baseDiffuseRoughnessTexture(ss) {
            (0, hs.h)(this, Fs, ss, "f")
          }
          get baseMetalness() {
            return (0, hs.e)(this, vs, "f")
          }
          set baseMetalness(ss) {
            (0, hs.h)(this, vs, ss, "f")
          }
          get baseMetalnessTexture() {
            return (0, hs.e)(this, Us, "f")
          }
          set baseMetalnessTexture(ss) {
            (0, hs.h)(this, Us, ss, "f")
          }
          get specularWeight() {
            return (0, hs.e)(this, Hs, "f")
          }
          set specularWeight(ss) {
            (0, hs.h)(this, Hs, ss, "f")
          }
          get specularWeightTexture() {
            return (0, hs.e)(this, as, "f")
          }
          set specularWeightTexture(ss) {
            (0, hs.h)(this, as, ss, "f")
          }
          get specularColor() {
            return (0, hs.e)(this, Bs, "f")
          }
          set specularColor(ss) {
            (0, hs.h)(this, Bs, ss, "f")
          }
          get specularColorTexture() {
            return (0, hs.e)(this, Os, "f")
          }
          set specularColorTexture(ss) {
            (0, hs.h)(this, Os, ss, "f")
          }
          get specularRoughness() {
            return (0, hs.e)(this, As, "f")
          }
          set specularRoughness(ss) {
            (0, hs.h)(this, As, ss, "f")
          }
          get specularRoughnessTexture() {
            return (0, hs.e)(this, Ms, "f")
          }
          set specularRoughnessTexture(ss) {
            (0, hs.h)(this, Ms, ss, "f")
          }
          get specularRoughnessAnisotropy() {
            return (0, hs.e)(this, ys, "f")
          }
          set specularRoughnessAnisotropy(ss) {
            (0, hs.h)(this, ys, ss, "f")
          }
          get specularRoughnessAnisotropyTexture() {
            return (0, hs.e)(this, es, "f")
          }
          set specularRoughnessAnisotropyTexture(ss) {
            (0, hs.h)(this, es, ss, "f")
          }
          get specularIor() {
            return (0, hs.e)(this, ns, "f")
          }
          set specularIor(ss) {
            (0, hs.h)(this, ns, ss, "f")
          }
          get transmissionWeight() {
            return (0, hs.e)(this, Ns, "f")
          }
          set transmissionWeight(ss) {
            (0, hs.h)(this, Ns, ss, "f")
          }
          get transmissionWeightTexture() {
            return (0, hs.e)(this, cs, "f")
          }
          set transmissionWeightTexture(ss) {
            (0, hs.h)(this, cs, ss, "f")
          }
          get transmissionColor() {
            return (0, hs.e)(this, Gs, "f")
          }
          set transmissionColor(ss) {
            (0, hs.h)(this, Gs, ss, "f")
          }
          get transmissionColorTexture() {
            return (0, hs.e)(this, Cs, "f")
          }
          set transmissionColorTexture(ss) {
            (0, hs.h)(this, Cs, ss, "f")
          }
          get transmissionDepth() {
            return (0, hs.e)(this, ks, "f")
          }
          set transmissionDepth(ss) {
            (0, hs.h)(this, ks, ss, "f")
          }
          get transmissionDepthTexture() {
            return (0, hs.e)(this, rs, "f")
          }
          set transmissionDepthTexture(ss) {
            (0, hs.h)(this, rs, ss, "f")
          }
          get transmissionScatter() {
            return (0, hs.e)(this, us, "f")
          }
          set transmissionScatter(ss) {
            (0, hs.h)(this, us, ss, "f")
          }
          get transmissionScatterTexture() {
            return (0, hs.e)(this, Is, "f")
          }
          set transmissionScatterTexture(ss) {
            (0, hs.h)(this, Is, ss, "f")
          }
          get transmissionScatterAnisotropy() {
            return (0, hs.e)(this, ps, "f")
          }
          set transmissionScatterAnisotropy(ss) {
            (0, hs.h)(this, ps, ss, "f")
          }
          get transmissionDispersionScale() {
            return (0, hs.e)(this, ms, "f")
          }
          set transmissionDispersionScale(ss) {
            (0, hs.h)(this, ms, ss, "f")
          }
          get transmissionDispersionScaleTexture() {
            return (0, hs.e)(this, Es, "f")
          }
          set transmissionDispersionScaleTexture(ss) {
            (0, hs.h)(this, Es, ss, "f")
          }
          get transmissionDispersionAbbeNumber() {
            return (0, hs.e)(this, zs, "f")
          }
          set transmissionDispersionAbbeNumber(ss) {
            (0, hs.h)(this, zs, ss, "f")
          }
          get subsurfaceWeight() {
            return (0, hs.e)(this, Ys, "f")
          }
          set subsurfaceWeight(ss) {
            (0, hs.h)(this, Ys, ss, "f")
          }
          get subsurfaceWeightTexture() {
            return (0, hs.e)(this, gs, "f")
          }
          set subsurfaceWeightTexture(ss) {
            (0, hs.h)(this, gs, ss, "f")
          }
          get subsurfaceColor() {
            return (0, hs.e)(this, Xs, "f")
          }
          set subsurfaceColor(ss) {
            (0, hs.h)(this, Xs, ss, "f")
          }
          get subsurfaceColorTexture() {
            return (0, hs.e)(this, Ps, "f")
          }
          set subsurfaceColorTexture(ss) {
            (0, hs.h)(this, Ps, ss, "f")
          }
          get subsurfaceRadius() {
            return (0, hs.e)(this, QQ, "f")
          }
          set subsurfaceRadius(ss) {
            (0, hs.h)(this, QQ, ss, "f")
          }
          get subsurfaceRadiusScale() {
            return (0, hs.e)(this, fQ, "f")
          }
          set subsurfaceRadiusScale(ss) {
            (0, hs.h)(this, fQ, ss, "f")
          }
          get subsurfaceRadiusScaleTexture() {
            return (0, hs.e)(this, TQ, "f")
          }
          set subsurfaceRadiusScaleTexture(ss) {
            (0, hs.h)(this, TQ, ss, "f")
          }
          get subsurfaceScatterAnisotropy() {
            return (0, hs.e)(this, wQ, "f")
          }
          set subsurfaceScatterAnisotropy(ss) {
            (0, hs.h)(this, wQ, ss, "f")
          }
          get coatWeight() {
            return (0, hs.e)(this, DQ, "f")
          }
          set coatWeight(ss) {
            (0, hs.h)(this, DQ, ss, "f")
          }
          get coatWeightTexture() {
            return (0, hs.e)(this, KQ, "f")
          }
          set coatWeightTexture(ss) {
            (0, hs.h)(this, KQ, ss, "f")
          }
          get coatColor() {
            return (0, hs.e)(this, lQ, "f")
          }
          set coatColor(ss) {
            (0, hs.h)(this, lQ, ss, "f")
          }
          get coatColorTexture() {
            return (0, hs.e)(this, FQ, "f")
          }
          set coatColorTexture(ss) {
            (0, hs.h)(this, FQ, ss, "f")
          }
          get coatRoughness() {
            return (0, hs.e)(this, vQ, "f")
          }
          set coatRoughness(ss) {
            (0, hs.h)(this, vQ, ss, "f")
          }
          get coatRoughnessTexture() {
            return (0, hs.e)(this, UQ, "f")
          }
          set coatRoughnessTexture(ss) {
            (0, hs.h)(this, UQ, ss, "f")
          }
          get coatRoughnessAnisotropy() {
            return (0, hs.e)(this, HQ, "f")
          }
          set coatRoughnessAnisotropy(ss) {
            (0, hs.h)(this, HQ, ss, "f")
          }
          get coatRoughnessAnisotropyTexture() {
            return (0, hs.e)(this, MQ, "f")
          }
          set coatRoughnessAnisotropyTexture(ss) {
            (0, hs.h)(this, MQ, ss, "f")
          }
          get coatIor() {
            return (0, hs.e)(this, yQ, "f")
          }
          set coatIor(ss) {
            (0, hs.h)(this, yQ, ss, "f")
          }
          get coatDarkening() {
            return (0, hs.e)(this, eQ, "f")
          }
          set coatDarkening(ss) {
            (0, hs.h)(this, eQ, ss, "f")
          }
          get coatDarkeningTexture() {
            return (0, hs.e)(this, nQ, "f")
          }
          set coatDarkeningTexture(ss) {
            (0, hs.h)(this, nQ, ss, "f")
          }
          get fuzzWeight() {
            return (0, hs.e)(this, NQ, "f")
          }
          set fuzzWeight(ss) {
            (0, hs.h)(this, NQ, ss, "f")
          }
          get fuzzWeightTexture() {
            return (0, hs.e)(this, cQ, "f")
          }
          set fuzzWeightTexture(ss) {
            (0, hs.h)(this, cQ, ss, "f")
          }
          get fuzzColor() {
            return (0, hs.e)(this, GQ, "f")
          }
          set fuzzColor(ss) {
            (0, hs.h)(this, GQ, ss, "f")
          }
          get fuzzColorTexture() {
            return (0, hs.e)(this, jQ, "f")
          }
          set fuzzColorTexture(ss) {
            (0, hs.h)(this, jQ, ss, "f")
          }
          get fuzzRoughness() {
            return (0, hs.e)(this, CQ, "f")
          }
          set fuzzRoughness(ss) {
            (0, hs.h)(this, CQ, ss, "f")
          }
          get fuzzRoughnessTexture() {
            return (0, hs.e)(this, ZQ, "f")
          }
          set fuzzRoughnessTexture(ss) {
            (0, hs.h)(this, ZQ, ss, "f")
          }
          get geometryThinWalled() {
            return (0, hs.e)(this, LQ, "f")
          }
          set geometryThinWalled(ss) {
            (0, hs.h)(this, LQ, ss, "f")
          }
          get geometryNormalTexture() {
            return (0, hs.e)(this, dQ, "f")
          }
          set geometryNormalTexture(ss) {
            (0, hs.h)(this, dQ, ss, "f")
          }
          get geometryTangent() {
            return (0, hs.e)(this, tQ, "f")
          }
          set geometryTangent(ss) {
            (0, hs.h)(this, tQ, ss, "f")
          }
          get geometryTangentAngle() {
            return Math.atan2(this.geometryTangent.y, this.geometryTangent.x)
          }
          set geometryTangentAngle(ss) {
            this.geometryTangent = new is.k(Math.cos(ss), Math.sin(ss))
          }
          get geometryTangentTexture() {
            return (0, hs.e)(this, JQ, "f")
          }
          set geometryTangentTexture(ss) {
            (0, hs.h)(this, JQ, ss, "f")
          }
          get geometryCoatNormalTexture() {
            return (0, hs.e)(this, rQ, "f")
          }
          set geometryCoatNormalTexture(ss) {
            (0, hs.h)(this, rQ, ss, "f")
          }
          get geometryCoatTangent() {
            return (0, hs.e)(this, uQ, "f")
          }
          set geometryCoatTangent(ss) {
            (0, hs.h)(this, uQ, ss, "f")
          }
          get geometryCoatTangentAngle() {
            return Math.atan2(this.geometryCoatTangent.y, this.geometryCoatTangent.x)
          }
          set geometryCoatTangentAngle(ss) {
            this.geometryCoatTangent = new is.k(Math.cos(ss), Math.sin(ss))
          }
          get geometryCoatTangentTexture() {
            return (0, hs.e)(this, IQ, "f")
          }
          set geometryCoatTangentTexture(ss) {
            (0, hs.h)(this, IQ, ss, "f")
          }
          get geometryOpacity() {
            return (0, hs.e)(this, pQ, "f")
          }
          set geometryOpacity(ss) {
            (0, hs.h)(this, pQ, ss, "f")
          }
          get geometryOpacityTexture() {
            return (0, hs.e)(this, xQ, "f")
          }
          set geometryOpacityTexture(ss) {
            (0, hs.h)(this, xQ, ss, "f")
          }
          get geometryThickness() {
            return (0, hs.e)(this, qQ, "f")
          }
          set geometryThickness(ss) {
            (0, hs.h)(this, qQ, ss, "f")
          }
          get geometryThicknessTexture() {
            return (0, hs.e)(this, mQ, "f")
          }
          set geometryThicknessTexture(ss) {
            (0, hs.h)(this, mQ, ss, "f")
          }
          get emissionLuminance() {
            return (0, hs.e)(this, iQ, "f")
          }
          set emissionLuminance(ss) {
            (0, hs.h)(this, iQ, ss, "f")
          }
          get emissionColor() {
            return (0, hs.e)(this, VQ, "f")
          }
          set emissionColor(ss) {
            (0, hs.h)(this, VQ, ss, "f")
          }
          get emissionColorTexture() {
            return (0, hs.e)(this, zQ, "f")
          }
          set emissionColorTexture(ss) {
            (0, hs.h)(this, zQ, ss, "f")
          }
          get thinFilmWeight() {
            return (0, hs.e)(this, gQ, "f")
          }
          set thinFilmWeight(ss) {
            (0, hs.h)(this, gQ, ss, "f")
          }
          get thinFilmWeightTexture() {
            return (0, hs.e)(this, RQ, "f")
          }
          set thinFilmWeightTexture(ss) {
            (0, hs.h)(this, RQ, ss, "f")
          }
          get thinFilmThickness() {
            return (0, hs.e)(this, PQ, "f")
          }
          set thinFilmThickness(ss) {
            (0, hs.h)(this, PQ, ss, "f")
          }
          get thinFilmThicknessMin() {
            return (0, hs.e)(this, sf, "f")
          }
          set thinFilmThicknessMin(ss) {
            (0, hs.h)(this, sf, ss, "f")
          }
          get thinFilmThicknessTexture() {
            return (0, hs.e)(this, Qf, "f")
          }
          set thinFilmThicknessTexture(ss) {
            (0, hs.h)(this, Qf, ss, "f")
          }
          get thinFilmIor() {
            return (0, hs.e)(this, ff, "f")
          }
          set thinFilmIor(ss) {
            (0, hs.h)(this, ff, ss, "f")
          }
          get ambientOcclusionTexture() {
            return (0, hs.e)(this, Tf, "f")
          }
          set ambientOcclusionTexture(ss) {
            (0, hs.h)(this, Tf, ss, "f")
          }
          get sssQuality() {
            return this._sssQuality
          }
          set sssQuality(ss) {
            this._sssQuality !== ss && (this._sssQuality = ss, this.VTs(1))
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
            return (0, hs.e)(this, wf, "f")
          }
          set directIntensity(ss) {
            (0, hs.h)(this, wf, ss, "f")
          }
          get environmentIntensity() {
            return (0, hs.e)(this, Df, "f")
          }
          set environmentIntensity(ss) {
            (0, hs.h)(this, Df, ss, "f")
          }
          get useSpecularWeightFromTextureAlpha() {
            return (0, hs.e)(this, Kf, "f")
          }
          set useSpecularWeightFromTextureAlpha(ss) {
            (0, hs.h)(this, Kf, ss, "f")
          }
          get forceAlphaTest() {
            return (0, hs.e)(this, lf, "f")
          }
          set forceAlphaTest(ss) {
            (0, hs.h)(this, lf, ss, "f")
          }
          get alphaCutOff() {
            return (0, hs.e)(this, Ff, "f")
          }
          set alphaCutOff(ss) {
            (0, hs.h)(this, Ff, ss, "f")
          }
          get useAmbientOcclusionFromMetallicTextureRed() {
            return (0, hs.e)(this, vf, "f")
          }
          set useAmbientOcclusionFromMetallicTextureRed(ss) {
            (0, hs.h)(this, vf, ss, "f")
          }
          get useAmbientInGrayScale() {
            return (0, hs.e)(this, Uf, "f")
          }
          set useAmbientInGrayScale(ss) {
            (0, hs.h)(this, Uf, ss, "f")
          }
          get hasTransparency() {
            return this.subsurfaceWeight > 0 || this.transmissionWeight > 0
          }
          get hasScattering() {
            return this.transmissionWeight > 0 && this.transmissionDepth > 0 && !this.transmissionScatter.equals(Ws.d.BlackReadOnly) || this.subsurfaceWeight > 0
          }
          get usePhysicalLightFalloff() {
            return this._lightFalloff === Ds.c.LIGHTFALLOFF_PHYSICAL
          }
          set usePhysicalLightFalloff(ss) {
            ss !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = ss ? Ds.c.LIGHTFALLOFF_PHYSICAL : Ds.c.LIGHTFALLOFF_STANDARD)
          }
          get useGLTFLightFalloff() {
            return this._lightFalloff === Ds.c.LIGHTFALLOFF_GLTF
          }
          set useGLTFLightFalloff(ss) {
            ss !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = ss ? Ds.c.LIGHTFALLOFF_GLTF : Ds.c.LIGHTFALLOFF_STANDARD)
          }
          get useObjectSpaceNormalMap() {
            return (0, hs.e)(this, Hf, "f")
          }
          set useObjectSpaceNormalMap(ss) {
            (0, hs.h)(this, Hf, ss, "f")
          }
          get useParallax() {
            return (0, hs.e)(this, af, "f")
          }
          set useParallax(ss) {
            (0, hs.h)(this, af, ss, "f")
          }
          get useParallaxOcclusion() {
            return (0, hs.e)(this, Bf, "f")
          }
          set useParallaxOcclusion(ss) {
            (0, hs.h)(this, Bf, ss, "f")
          }
          get parallaxScaleBias() {
            return (0, hs.e)(this, Of, "f")
          }
          set parallaxScaleBias(ss) {
            (0, hs.h)(this, Of, ss, "f")
          }
          get disableLighting() {
            return (0, hs.e)(this, Af, "f")
          }
          set disableLighting(ss) {
            (0, hs.h)(this, Af, ss, "f")
          }
          get forceIrradianceInFragment() {
            return (0, hs.e)(this, Mf, "f")
          }
          set forceIrradianceInFragment(ss) {
            (0, hs.h)(this, Mf, ss, "f")
          }
          get maxSimultaneousLights() {
            return (0, hs.e)(this, yf, "f")
          }
          set maxSimultaneousLights(ss) {
            (0, hs.h)(this, yf, ss, "f")
          }
          get invertNormalMapX() {
            return (0, hs.e)(this, ef, "f")
          }
          set invertNormalMapX(ss) {
            (0, hs.h)(this, ef, ss, "f")
          }
          get invertNormalMapY() {
            return (0, hs.e)(this, nf, "f")
          }
          set invertNormalMapY(ss) {
            (0, hs.h)(this, nf, ss, "f")
          }
          get twoSidedLighting() {
            return (0, hs.e)(this, Nf, "f")
          }
          set twoSidedLighting(ss) {
            (0, hs.h)(this, Nf, ss, "f")
          }
          get useAlphaFresnel() {
            return (0, hs.e)(this, Gf, "f")
          }
          set useAlphaFresnel(ss) {
            (0, hs.h)(this, Gf, ss, "f")
          }
          get useLinearAlphaFresnel() {
            return (0, hs.e)(this, jf, "f")
          }
          set useLinearAlphaFresnel(ss) {
            (0, hs.h)(this, jf, ss, "f")
          }
          get environmentBRDFTexture() {
            return (0, hs.e)(this, Cf, "f")
          }
          set environmentBRDFTexture(ss) {
            (0, hs.h)(this, Cf, ss, "f")
          }
          get forceNormalForward() {
            return (0, hs.e)(this, kf, "f")
          }
          set forceNormalForward(ss) {
            (0, hs.h)(this, kf, ss, "f")
          }
          get enableSpecularAntiAliasing() {
            return (0, hs.e)(this, hf, "f")
          }
          set enableSpecularAntiAliasing(ss) {
            (0, hs.h)(this, hf, ss, "f")
          }
          get useHorizonOcclusion() {
            return (0, hs.e)(this, Zf, "f")
          }
          set useHorizonOcclusion(ss) {
            (0, hs.h)(this, Zf, ss, "f")
          }
          get useRadianceOcclusion() {
            return (0, hs.e)(this, Lf, "f")
          }
          set useRadianceOcclusion(ss) {
            (0, hs.h)(this, Lf, ss, "f")
          }
          get unlit() {
            return (0, hs.e)(this, df, "f")
          }
          set unlit(ss) {
            (0, hs.h)(this, df, ss, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, hs.e)(this, tf, "f")
          }
          set applyDecalMapAfterDetailMap(ss) {
            (0, hs.h)(this, tf, ss, "f")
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
            this._refractionHighQualityBlur !== ss && (this._refractionHighQualityBlur = ss, this.VTs(1))
          }
          get realTimeFiltering() {
            return this._realTimeFiltering
          }
          set realTimeFiltering(ss) {
            this._realTimeFiltering = ss, this.VTs(1)
          }
          get realTimeFilteringQuality() {
            return this._realTimeFilteringQuality
          }
          set realTimeFilteringQuality(ss) {
            this._realTimeFilteringQuality = ss, this.VTs(1)
          }
          get fuzzSampleNumber() {
            return this._fuzzSampleNumber
          }
          set fuzzSampleNumber(ss) {
            this._fuzzSampleNumber = ss, this.VTs(1)
          }
          get canRenderToMRT() {
            return !0
          }
          get debugMode() {
            return (0, hs.e)(this, Jf, "f")
          }
          set debugMode(ss) {
            (0, hs.h)(this, Jf, ss, "f")
          }
          constructor(fs, Zs) {
            super(fs, Zs, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || ss.ForceGLSL), Qs.set(this, ((0, hs.l)(this, xw), (0, hs.l)(this, qw, void 0))), this._baseWeight = ((0, hs.l)(this, mw), new WQ("base_weight", 1, "vBaseWeight", 1)), Ts.set(this, (0, hs.l)(this, iw, void 0)), this._baseWeightTexture = ((0, hs.l)(this, Vw), new XQ("base_weight", "baseWeight", "BASE_WEIGHT")), ws.set(this, (0, hs.l)(this, Ew, void 0)), this._baseColor = ((0, hs.l)(this, zw), new WQ("base_color", Ws.d.White(), "vBaseColor", 4)), Ks.set(this, (0, hs.l)(this, Yw, void 0)), this._baseColorTexture = ((0, hs.l)(this, gw), new XQ("base_color", "baseColor", "BASE_COLOR")), ls.set(this, (0, hs.l)(this, bw, void 0)), this._baseDiffuseRoughness = ((0, hs.l)(this, Ww), new WQ("base_diffuse_roughness", 0, "vBaseDiffuseRoughness", 1)), Fs.set(this, (0, hs.l)(this, Xw, void 0)), this._baseDiffuseRoughnessTexture = ((0, hs.l)(this, Rw), new XQ("base_diffuse_roughness", "baseDiffuseRoughness", "BASE_DIFFUSE_ROUGHNESS")), vs.set(this, (0, hs.l)(this, Pw, void 0)), this._baseMetalness = ((0, hs.l)(this, ow), new WQ("base_metalness", 0, "vReflectanceInfo", 4, 0)), Us.set(this, (0, hs.l)(this, Sw, void 0)), this._baseMetalnessTexture = ((0, hs.l)(this, sD), new XQ("base_metalness", "baseMetalness", "BASE_METALNESS")), Hs.set(this, (0, hs.l)(this, QD, void 0)), this._specularWeight = ((0, hs.l)(this, fD), new WQ("specular_weight", 1, "vReflectanceInfo", 4, 3)), as.set(this, (0, hs.l)(this, TD, void 0)), this._specularWeightTexture = ((0, hs.l)(this, wD), new XQ("specular_weight", "specularWeight", "SPECULAR_WEIGHT")), Bs.set(this, (0, hs.l)(this, DD, void 0)), this._specularColor = ((0, hs.l)(this, KD), new WQ("specular_color", Ws.d.White(), "vSpecularColor", 4)), Os.set(this, (0, hs.l)(this, lD, void 0)), this._specularColorTexture = ((0, hs.l)(this, FD), new XQ("specular_color", "specularColor", "SPECULAR_COLOR")), As.set(this, (0, hs.l)(this, vD, void 0)), this._specularRoughness = ((0, hs.l)(this, UD), new WQ("specular_roughness", .3, "vReflectanceInfo", 4, 1)), Ms.set(this, (0, hs.l)(this, HD, void 0)), this._specularRoughnessTexture = ((0, hs.l)(this, aD), new XQ("specular_roughness", "specularRoughness", "SPECULAR_ROUGHNESS")), ys.set(this, (0, hs.l)(this, BD, void 0)), this._specularRoughnessAnisotropy = ((0, hs.l)(this, OD), new WQ("specular_roughness_anisotropy", 0, "vSpecularAnisotropy", 3, 2)), es.set(this, (0, hs.l)(this, AD, void 0)), this._specularRoughnessAnisotropyTexture = ((0, hs.l)(this, MD), new XQ("specular_roughness_anisotropy", "specularRoughnessAnisotropy", "SPECULAR_ROUGHNESS_ANISOTROPY")), ns.set(this, (0, hs.l)(this, yD, void 0)), this._specularIor = ((0, hs.l)(this, eD), new WQ("specular_ior", 1.5, "vReflectanceInfo", 4, 2)), Ns.set(this, (0, hs.l)(this, nD, void 0)), this._transmissionWeight = ((0, hs.l)(this, ND), new WQ("transmission_weight", 0, "vTransmissionWeight", 1)), cs.set(this, (0, hs.l)(this, cD, void 0)), this._transmissionWeightTexture = ((0, hs.l)(this, GD), new XQ("transmission_weight", "transmissionWeight", "TRANSMISSION_WEIGHT")), Gs.set(this, (0, hs.l)(this, jD, void 0)), this._transmissionColor = ((0, hs.l)(this, CD), new WQ("transmission_color", Ws.d.White(), "vTransmissionColor", 3, 0)), Cs.set(this, (0, hs.l)(this, kD, void 0)), this._transmissionColorTexture = ((0, hs.l)(this, hD), new XQ("transmission_color", "transmissionColor", "TRANSMISSION_COLOR")), ks.set(this, (0, hs.l)(this, ZD, void 0)), this._transmissionDepth = ((0, hs.l)(this, LD), new WQ("transmission_depth", 0, "vTransmissionDepth", 1, 0)), rs.set(this, (0, hs.l)(this, dD, void 0)), this._transmissionDepthTexture = ((0, hs.l)(this, tD), new XQ("transmission_depth", "transmissionDepth", "TRANSMISSION_DEPTH")), us.set(this, (0, hs.l)(this, JD, void 0)), this._transmissionScatter = ((0, hs.l)(this, rD), new WQ("transmission_scatter", Ws.d.Black(), "vTransmissionScatter", 3, 0)), Is.set(this, (0, hs.l)(this, uD, void 0)), this._transmissionScatterTexture = ((0, hs.l)(this, ID), new XQ("transmission_scatter", "transmissionScatter", "TRANSMISSION_SCATTER")), ps.set(this, (0, hs.l)(this, pD, void 0)), this._transmissionScatterAnisotropy = ((0, hs.l)(this, xD), new WQ("transmission_scatter_anisotropy", 0, "vTransmissionScatterAnisotropy", 1, 0)), ms.set(this, (0, hs.l)(this, qD, void 0)), this._transmissionDispersionScale = ((0, hs.l)(this, mD), new WQ("transmission_dispersion_scale", 0, "vTransmissionDispersionScale", 1, 0)), Es.set(this, (0, hs.l)(this, iD, void 0)), this._transmissionDispersionScaleTexture = ((0, hs.l)(this, VD), new XQ("transmission_dispersion_scale", "transmissionDispersionScale", "TRANSMISSION_DISPERSION_SCALE")), zs.set(this, (0, hs.l)(this, ED, void 0)), this._transmissionDispersionAbbeNumber = ((0, hs.l)(this, zD), new WQ("transmission_dispersion_abbe_number", 20, "vTransmissionDispersionAbbeNumber", 1, 0)), Ys.set(this, (0, hs.l)(this, YD, void 0)), this._subsurfaceWeight = ((0, hs.l)(this, gD), new WQ("subsurface_weight", 0, "vSubsurfaceWeight", 1, 0, "SUBSURFACE_SLAB")), gs.set(this, (0, hs.l)(this, bD, void 0)), this._subsurfaceWeightTexture = ((0, hs.l)(this, WD), new XQ("subsurface_weight", "subsurfaceWeight", "SUBSURFACE_WEIGHT")), Xs.set(this, (0, hs.l)(this, XD, void 0)), this._subsurfaceColor = ((0, hs.l)(this, RD), new WQ("subsurface_color", new Ws.d(.8, .8, .8), "vSubsurfaceColor", 3, 0, "SUBSURFACE_SLAB")), Ps.set(this, (0, hs.l)(this, PD, void 0)), this._subsurfaceColorTexture = ((0, hs.l)(this, oD), new XQ("subsurface_color", "subsurfaceColor", "SUBSURFACE_COLOR")), QQ.set(this, (0, hs.l)(this, SD, void 0)), this._subsurfaceRadius = ((0, hs.l)(this, sK), new WQ("subsurface_radius", .1, "vSubsurfaceRadius", 1, 0, "SUBSURFACE_SLAB")), fQ.set(this, (0, hs.l)(this, QK, void 0)), this._subsurfaceRadiusScale = ((0, hs.l)(this, fK), new WQ("subsurface_radius_scale", new Ws.d(1, .5, .25), "vSubsurfaceRadiusScale", 3, 0, "SUBSURFACE_SLAB")), TQ.set(this, (0, hs.l)(this, TK, void 0)), this._subsurfaceRadiusScaleTexture = ((0, hs.l)(this, wK), new XQ("subsurface_radius_scale", "subsurfaceRadiusScale", "SUBSURFACE_RADIUS_SCALE")), wQ.set(this, (0, hs.l)(this, DK, void 0)), this._subsurfaceScatterAnisotropy = ((0, hs.l)(this, KK), new WQ("subsurface_scatter_anisotropy", 0, "vSubsurfaceScatterAnisotropy", 1, 0, "SUBSURFACE_SLAB")), DQ.set(this, (0, hs.l)(this, lK, void 0)), this._coatWeight = ((0, hs.l)(this, FK), new WQ("coat_weight", 0, "vCoatWeight", 1, 0)), KQ.set(this, (0, hs.l)(this, vK, void 0)), this._coatWeightTexture = ((0, hs.l)(this, UK), new XQ("coat_weight", "coatWeight", "COAT_WEIGHT")), lQ.set(this, (0, hs.l)(this, HK, void 0)), this._coatColor = ((0, hs.l)(this, aK), new WQ("coat_color", Ws.d.White(), "vCoatColor", 3, 0)), FQ.set(this, (0, hs.l)(this, BK, void 0)), this._coatColorTexture = ((0, hs.l)(this, OK), new XQ("coat_color", "coatColor", "COAT_COLOR")), vQ.set(this, (0, hs.l)(this, AK, void 0)), this._coatRoughness = ((0, hs.l)(this, MK), new WQ("coat_roughness", 0, "vCoatRoughness", 1, 0)), UQ.set(this, (0, hs.l)(this, yK, void 0)), this._coatRoughnessTexture = ((0, hs.l)(this, eK), new XQ("coat_roughness", "coatRoughness", "COAT_ROUGHNESS")), HQ.set(this, (0, hs.l)(this, nK, void 0)), this._coatRoughnessAnisotropy = ((0, hs.l)(this, NK), new WQ("coat_roughness_anisotropy", 0, "vCoatRoughnessAnisotropy", 1)), MQ.set(this, (0, hs.l)(this, cK, void 0)), this._coatRoughnessAnisotropyTexture = ((0, hs.l)(this, GK), new XQ("coat_roughness_anisotropy", "coatRoughnessAnisotropy", "COAT_ROUGHNESS_ANISOTROPY")), yQ.set(this, (0, hs.l)(this, jK, void 0)), this._coatIor = ((0, hs.l)(this, CK), new WQ("coat_ior", 1.5, "vCoatIor", 1, 0)), eQ.set(this, (0, hs.l)(this, kK, void 0)), this._coatDarkening = ((0, hs.l)(this, hK), new WQ("coat_darkening", 1, "vCoatDarkening", 1, 0)), nQ.set(this, (0, hs.l)(this, ZK, void 0)), this._coatDarkeningTexture = ((0, hs.l)(this, LK), new XQ("coat_darkening", "coatDarkening", "COAT_DARKENING")), this.useCoatRoughnessFromWeightTexture = !1, NQ.set(this, (0, hs.l)(this, dK, void 0)), this._fuzzWeight = ((0, hs.l)(this, tK), new WQ("fuzz_weight", 0, "vFuzzWeight", 1, 0)), cQ.set(this, (0, hs.l)(this, JK, void 0)), this._fuzzWeightTexture = ((0, hs.l)(this, rK), new XQ("fuzz_weight", "fuzzWeight", "FUZZ_WEIGHT")), GQ.set(this, (0, hs.l)(this, uK, void 0)), this._fuzzColor = ((0, hs.l)(this, IK), new WQ("fuzz_color", Ws.d.White(), "vFuzzColor", 3, 0)), jQ.set(this, (0, hs.l)(this, pK, void 0)), this._fuzzColorTexture = ((0, hs.l)(this, xK), new XQ("fuzz_color", "fuzzColor", "FUZZ_COLOR")), CQ.set(this, (0, hs.l)(this, qK, void 0)), this._fuzzRoughness = ((0, hs.l)(this, mK), new WQ("fuzz_roughness", .5, "vFuzzRoughness", 1, 0)), ZQ.set(this, (0, hs.l)(this, iK, void 0)), this._fuzzRoughnessTexture = ((0, hs.l)(this, VK), new XQ("fuzz_roughness", "fuzzRoughness", "FUZZ_ROUGHNESS")), LQ.set(this, (0, hs.l)(this, EK, void 0)), this._geometryThinWalled = ((0, hs.l)(this, zK), new WQ("geometry_thin_walled", 0, "vGeometryThinWalled", 1, 0)), dQ.set(this, (0, hs.l)(this, YK, void 0)), this._geometryNormalTexture = ((0, hs.l)(this, gK), new XQ("geometry_normal", "geometryNormal", "GEOMETRY_NORMAL")), tQ.set(this, (0, hs.l)(this, bK, void 0)), this._geometryTangent = ((0, hs.l)(this, WK), new WQ("geometry_tangent", new is.k(1, 0), "vSpecularAnisotropy", 3, 0)), JQ.set(this, (0, hs.l)(this, XK, void 0)), this._geometryTangentTexture = ((0, hs.l)(this, RK), new XQ("geometry_tangent", "geometryTangent", "GEOMETRY_TANGENT")), rQ.set(this, (0, hs.l)(this, PK, void 0)), this._geometryCoatNormalTexture = ((0, hs.l)(this, oK), new XQ("geometry_coat_normal", "geometryCoatNormal", "GEOMETRY_COAT_NORMAL")), uQ.set(this, (0, hs.l)(this, SK, void 0)), this._geometryCoatTangent = ((0, hs.l)(this, sl), new WQ("geometry_coat_tangent", new is.k(1, 0), "vGeometryCoatTangent", 2, 0)), IQ.set(this, (0, hs.l)(this, Ql, void 0)), this._geometryCoatTangentTexture = ((0, hs.l)(this, fl), new XQ("geometry_coat_tangent", "geometryCoatTangent", "GEOMETRY_COAT_TANGENT")), pQ.set(this, (0, hs.l)(this, Tl, void 0)), this._geometryOpacity = ((0, hs.l)(this, wl), new WQ("geometry_opacity", 1, "vBaseColor", 4, 3)), xQ.set(this, (0, hs.l)(this, Dl, void 0)), this._geometryOpacityTexture = ((0, hs.l)(this, Kl), new XQ("geometry_opacity", "geometryOpacity", "GEOMETRY_OPACITY")), qQ.set(this, (0, hs.l)(this, ll, void 0)), this._geometryThickness = ((0, hs.l)(this, Fl), new WQ("geometry_thickness", 0, "vGeometryThickness", 1, 0)), mQ.set(this, (0, hs.l)(this, vl, void 0)), this._geometryThicknessTexture = ((0, hs.l)(this, Ul), new XQ("geometry_thickness", "geometryThickness", "GEOMETRY_THICKNESS")), iQ.set(this, (0, hs.l)(this, Hl, void 0)), this._emissionLuminance = ((0, hs.l)(this, al), new WQ("emission_luminance", 1, "vLightingIntensity", 4, 1)), VQ.set(this, (0, hs.l)(this, Bl, void 0)), this._emissionColor = ((0, hs.l)(this, Ol), new WQ("emission_color", Ws.d.Black(), "vEmissionColor", 3)), zQ.set(this, (0, hs.l)(this, Al, void 0)), this._emissionColorTexture = ((0, hs.l)(this, Ml), new XQ("emission_color", "emissionColor", "EMISSION_COLOR")), gQ.set(this, (0, hs.l)(this, yl, void 0)), this._thinFilmWeight = ((0, hs.l)(this, el), new WQ("thin_film_weight", 0, "vThinFilmWeight", 1, 0)), RQ.set(this, (0, hs.l)(this, nl, void 0)), this._thinFilmWeightTexture = ((0, hs.l)(this, Nl), new XQ("thin_film_weight", "thinFilmWeight", "THIN_FILM_WEIGHT")), PQ.set(this, (0, hs.l)(this, cl, void 0)), this._thinFilmThickness = ((0, hs.l)(this, Gl), new WQ("thin_film_thickness", .5, "vThinFilmThickness", 2, 0)), sf.set(this, (0, hs.l)(this, jl, void 0)), this._thinFilmThicknessMin = ((0, hs.l)(this, Cl), new WQ("thin_film_thickness_min", 0, "vThinFilmThickness", 2, 1)), Qf.set(this, (0, hs.l)(this, kl, void 0)), this._thinFilmThicknessTexture = ((0, hs.l)(this, hl), new XQ("thin_film_thickness", "thinFilmThickness", "THIN_FILM_THICKNESS")), ff.set(this, (0, hs.l)(this, Zl, void 0)), this._thinFilmIor = ((0, hs.l)(this, Ll), new WQ("thin_film_ior", 1.4, "vThinFilmIor", 1, 0)), Tf.set(this, (0, hs.l)(this, dl, void 0)), this._ambientOcclusionTexture = ((0, hs.l)(this, tl), new XQ("ambient_occlusion", "ambientOcclusion", "AMBIENT_OCCLUSION")), this._sssQuality = ss.SSS_QUALITY_MEDIUM, this._sssIrradianceTexture = null, this._sssDepthTexture = null, this._uniformsList = {}, this._uniformsArray = [], this._samplersList = {}, this._samplerDefines = {}, wf.set(this, (0, hs.l)(this, Jl, 1)), Df.set(this, ((0, hs.l)(this, rl), (0, hs.l)(this, ul, 1))), Kf.set(this, ((0, hs.l)(this, Il), (0, hs.l)(this, pl, !1))), lf.set(this, ((0, hs.l)(this, xl), (0, hs.l)(this, ql, !1))), Ff.set(this, ((0, hs.l)(this, ml), (0, hs.l)(this, il, .4))), vf.set(this, ((0, hs.l)(this, Vl), (0, hs.l)(this, El, !1))), Uf.set(this, ((0, hs.l)(this, zl), (0, hs.l)(this, Yl, !1))), Hf.set(this, ((0, hs.l)(this, gl), (0, hs.l)(this, bl, !1))), af.set(this, ((0, hs.l)(this, Wl), (0, hs.l)(this, Xl, !1))), Bf.set(this, ((0, hs.l)(this, Rl), (0, hs.l)(this, Pl, !1))), Of.set(this, ((0, hs.l)(this, ol), (0, hs.l)(this, Sl, .05))), Af.set(this, ((0, hs.l)(this, sF), (0, hs.l)(this, QF, !1))), Mf.set(this, ((0, hs.l)(this, fF), (0, hs.l)(this, TF, !1))), yf.set(this, ((0, hs.l)(this, wF), (0, hs.l)(this, DF, 4))), ef.set(this, ((0, hs.l)(this, KF), (0, hs.l)(this, lF, !1))), nf.set(this, ((0, hs.l)(this, FF), (0, hs.l)(this, vF, !1))), Nf.set(this, ((0, hs.l)(this, UF), (0, hs.l)(this, HF, !1))), Gf.set(this, ((0, hs.l)(this, aF), (0, hs.l)(this, BF, !1))), jf.set(this, ((0, hs.l)(this, OF), (0, hs.l)(this, AF, !1))), Cf.set(this, ((0, hs.l)(this, MF), (0, hs.l)(this, yF, null))), kf.set(this, ((0, hs.l)(this, eF), (0, hs.l)(this, nF, !1))), hf.set(this, ((0, hs.l)(this, NF), (0, hs.l)(this, cF, !1))), Zf.set(this, ((0, hs.l)(this, GF), (0, hs.l)(this, jF, !0))), Lf.set(this, ((0, hs.l)(this, CF), (0, hs.l)(this, kF, !0))), df.set(this, ((0, hs.l)(this, hF), (0, hs.l)(this, ZF, !1))), tf.set(this, ((0, hs.l)(this, LF), (0, hs.l)(this, dF, !1))), this._lightingInfos = ((0, hs.l)(this, tF), new is.n(this.directIntensity, 1, this.environmentIntensity, 1)), this._radianceTexture = null, this._useSpecularWeightFromAlpha = !1, this._useSpecularWeightFromSpecularColorTexture = !1, this._useSpecularRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessFromGreenChannel = !1, this._useGltfStyleAnisotropy = !1, this._useFuzzRoughnessFromTextureAlpha = !1, this._useSubsurfaceWeightFromTextureAlpha = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromBaseColorTexture = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallicFromMetallicTextureBlue = !1, this._useThinFilmThicknessFromTextureGreen = !1, this._useGeometryThicknessFromGreenChannel = !1, this._lightFalloff = Ds.c.LIGHTFALLOFF_PHYSICAL, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._environmentFuzzBRDFTexture = null, this._backgroundRefractionTexture = null, this._refractionHighQualityBlur = !0, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._fuzzSampleNumber = 4, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new ds.g(16), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, Jf.set(this, (0, hs.l)(this, JF, 0)), this.debugLimit = ((0, hs.l)(this, rF), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this._transparencyMode = Ds.c.MATERIAL_OPAQUE, this.Rm() && !this.Rm()?.tO().isWebGPU && this.Rm().tO().DA < 2 && Ls.e.Error("OpenPBRMaterial: WebGL 2.0 or above is required for this material."), ss._noiseTextures[this.Rm().uniqueId] || (ss._noiseTextures[this.Rm().uniqueId] = new ts.f(hQ.k.GetAssetUrl("https://assets.babylonjs.com/core/blue_noise/blue_noise_rgb.png"), this.Rm(), !1, !0, 1), this.Rm().sV.addOnce((() => {
              ss._noiseTextures[this.Rm().uniqueId]?.dispose(), delete ss._noiseTextures[this.Rm().uniqueId]
            }))), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), os.d.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget && this._renderTargets.push(this._radianceTexture), os.d.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget && this._renderTargets.push(this._backgroundRefractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = qs(this.Rm()), this._environmentFuzzBRDFTexture = xs(this.Rm()), this.prePassConfiguration = new bs.d, this._propertyList = {};
            for (const ss of Object.getOwnPropertyNames(this)) {
              const Qs = this[ss];
              Qs instanceof WQ && (this._propertyList[ss] = Qs)
            }
            Object.keys(this._propertyList).forEach((ss => {
              const Qs = this._propertyList[ss];
              let fs = this._uniformsList[Qs.targetUniformName];
              fs ? fs.numComponents !== Qs.targetUniformComponentNum ? Ls.e.Error(`Uniform ${Qs.targetUniformName} already exists of size ${fs.numComponents}, but trying to set it to ${Qs.targetUniformComponentNum}.`) : fs.requiredDefine !== Qs.requiredDefine && (fs.requiredDefine = void 0) : (fs = new bQ(Qs.targetUniformName, Qs.targetUniformComponentNum), fs.requiredDefine = Qs.requiredDefine, this._uniformsList[Qs.targetUniformName] = fs), "" === fs.firstLinkedKey && (fs.firstLinkedKey = Qs.name), fs.linkedProperties[Qs.name] = Qs
            })), this._uniformsArray = Object.values(this._uniformsList), this._samplersList = {};
            for (const ss of Object.getOwnPropertyNames(this)) {
              const Qs = this[ss];
              Qs instanceof XQ && (this._samplersList[ss] = Qs)
            }
            for (const ss in this._samplersList) {
              const Qs = this._samplersList[ss].textureDefine;
              this._samplerDefines[Qs] = {
                type: "boolean",
                default: !1
              }, this._samplerDefines[Qs + "DIRECTUV"] = {
                type: "number",
                default: 0
              }, this._samplerDefines[Qs + "_GAMMA"] = {
                type: "boolean",
                default: !1
              }
            }
            this._baseWeight, this._baseWeightTexture, this._baseColor, this._baseColorTexture, this._baseDiffuseRoughness, this._baseDiffuseRoughnessTexture, this._baseMetalness, this._baseMetalnessTexture, this._specularWeight, this._specularWeightTexture, this._specularColor, this._specularColorTexture, this._specularRoughness, this._specularIor, this._specularRoughnessTexture, this._specularRoughnessAnisotropy, this._specularRoughnessAnisotropyTexture, this._transmissionWeight, this._transmissionWeightTexture, this._transmissionColor, this._transmissionColorTexture, this._transmissionDepth, this._transmissionDepthTexture, this._transmissionScatter, this._transmissionScatterTexture, this._transmissionScatterAnisotropy, this._transmissionDispersionScale, this._transmissionDispersionScaleTexture, this._transmissionDispersionAbbeNumber, this._subsurfaceWeight, this._subsurfaceWeightTexture, this._subsurfaceColor, this._subsurfaceColorTexture, this._subsurfaceRadius, this._subsurfaceRadiusScale, this._subsurfaceRadiusScaleTexture, this._subsurfaceScatterAnisotropy, this._coatWeight, this._coatWeightTexture, this._coatColor, this._coatColorTexture, this._coatRoughness, this._coatRoughnessTexture, this._coatRoughnessAnisotropy, this._coatRoughnessAnisotropyTexture, this._coatIor, this._coatDarkening, this._coatDarkeningTexture, this._fuzzWeight, this._fuzzWeightTexture, this._fuzzColor, this._fuzzColorTexture, this._fuzzRoughness, this._fuzzRoughnessTexture, this._geometryThinWalled, this._geometryNormalTexture, this._geometryTangent, this._geometryTangentTexture, this._geometryCoatNormalTexture, this._geometryCoatTangent, this._geometryCoatTangentTexture, this._geometryOpacity, this._geometryOpacityTexture, this._geometryThickness, this._geometryThicknessTexture, this._thinFilmWeight, this._thinFilmWeightTexture, this._thinFilmThickness, this._thinFilmThicknessMin, this._thinFilmThicknessTexture, this._thinFilmIor, this._emissionLuminance, this._emissionColor, this._emissionColorTexture, this._ambientOcclusionTexture
          }
          get hasRenderTargetTextures() {
            return !!(os.d.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget) || (!!(os.d.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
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
            return this._hasAlphaChannel() && this._transparencyMode !== Ds.c.MATERIAL_OPAQUE && !this.geometryOpacityTexture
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
          clone(Qs) {
            let fs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              Ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const ws = kQ.e.Clone((() => new ss(Qs, this.Rm())), this, {
              cloneTexturesOnlyOnce: fs
            });
            return ws.id = Qs, ws.name = Qs, this.stencil.copyTo(ws.stencil), this._clonePlugins(ws, Ts), ws
          }
          serialize() {
            const ss = super.serialize();
            return ss.customType = "BABYLON.OpenPBRMaterial", ss
          }
          static Parse(Qs, fs, Ts) {
            const ws = kQ.e.Parse((() => new ss(Qs.name, fs)), Qs, fs, Ts);
            return Qs.stencil && ws.stencil.parse(Qs.stencil, fs, Ts), Ds.c._ParsePlugins(Qs, ws, fs, Ts), ws
          }
          forceCompilation(ss, Qs, fs) {
            const Ts = {
              clipPlane: !1,
              useInstances: !1,
              ...fs
            };
            this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
            (() => {
              if (this._breakShaderLoadedCheck) return;
              const fs = new oQ({
                  ...this._eventInfo.defineNames || {},
                  ...this._samplerDefines || {}
                }),
                ws = this._prepareEffect(ss, ss, fs, void 0, void 0, Ts.useInstances, Ts.clipPlane);
              this._onEffectCreatedObservable && (YQ.effect = ws, YQ.subMesh = null, this._onEffectCreatedObservable.notifyObservers(YQ)), ws.isReady() ? Qs && Qs(this) : ws.onCompileObservable.add((() => {
                Qs && Qs(this)
              }))
            })()
          }
          isReadyForSubMesh(Qs, fs, Ts) {
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const ws = fs._drawWrapper;
            if (ws.effect && this.isFrozen && ws._wasPreviouslyReady && ws._wasPreviouslyUsingInstances === Ts) return !0;
            fs.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), fs.materialDefines = new oQ({
              ...this._eventInfo.defineNames || {},
              ...this._samplerDefines || {}
            }));
            const Ds = fs.materialDefines;
            if (this._isReadyForSubMesh(fs)) return !0;
            const Ks = this.Rm(),
              ls = Ks.tO();
            if (Ds._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, Ks.texturesEnabled)) {
              for (const ss in this._samplersList) {
                const Qs = this._samplersList[ss];
                if (Qs.value && !Qs.value.isReadyOrNotBlocking()) return !1
              }
              const Qs = this._getRadianceTexture();
              if (Qs && os.d.ReflectionTextureEnabled) {
                if (!Qs.isReadyOrNotBlocking()) return !1;
                if (Qs.irradianceTexture) {
                  if (!Qs.irradianceTexture.isReadyOrNotBlocking()) return !1
                } else if (!Qs.sphericalPolynomial && Qs.getInternalTexture()?._sphericalPolynomialPromise) return !1
              }
              if (this._environmentBRDFTexture && os.d.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1;
              if (this._environmentFuzzBRDFTexture && os.d.ReflectionTextureEnabled && !this._environmentFuzzBRDFTexture.isReady()) return !1;
              if (this._backgroundRefractionTexture && os.d.RefractionTextureEnabled && !this._backgroundRefractionTexture.isReadyOrNotBlocking()) return !1;
              if (ss._noiseTextures[Ks.uniqueId] && !ss._noiseTextures[Ks.uniqueId].isReady()) return !1;
              if (this._sssIrradianceTexture && this._sssDepthTexture) {
                if (!this._sssIrradianceTexture.isReady()) return !1;
                if (!this._sssDepthTexture.isReady()) return !1
              }
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = Ds, this._eventInfo.subMesh = fs, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (Ds._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
            if (Ds.AREALIGHTUSED)
              for (let ss = 0; ss < Qs.lightSources.length; ss++)
                if (!Qs.lightSources[ss]._isReady()) return !1;
            if (ls.getCaps().standardDerivatives || Qs.isVerticesDataPresent(Vs.n.NormalKind) || (Qs.createNormals(!0), Ls.e.Warn("OpenPBRMaterial: Normals have been created for the mesh: " + Qs.name)), !(0, sQ.c)(Ks, Qs, this._maxSimultaneousLights, this._disableLighting)) return !1;
            const Fs = fs.effect,
              vs = Ds._areLightsDisposed,
              Us = this._prepareEffect(Qs, fs.getRenderingMesh(), Ds, this.onCompiled, this.onError, Ts, null);
            let Hs = !1;
            if (Us)
              if (this._onEffectCreatedObservable && (YQ.effect = Us, YQ.subMesh = fs, this._onEffectCreatedObservable.notifyObservers(YQ)), this.allowShaderHotSwapping && Fs && !Us.isReady()) {
                if (Ds.markAsUnprocessed(), Hs = this.isFrozen, vs) return Ds._areLightsDisposed = !0, !1
              } else Ks.resetCachedMaterial(), fs.setEffect(Us, Ds, this._materialContext);
            return !(!fs.effect || !fs.effect.isReady()) && (Ds._renderId = Ks.getRenderId(), ws._wasPreviouslyReady = !Hs, ws._wasPreviouslyUsingInstances = !!Ts, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const ss = this._uniformBuffer;
            ss.addUniform("vTangentSpaceParams", 2), ss.addUniform("vLightingIntensity", 4), ss.addUniform("pointSize", 1), ss.addUniform("vDebugMode", 2), ss.addUniform("renderTargetSize", 2), ss.addUniform("cameraInfo", 4), ss.addUniform("vTextureRepetitionHexTilingParams", 4), ss.addUniform("backgroundRefractionMatrix", 16), ss.addUniform("vBackgroundRefractionInfos", 3), (0, sQ.ob)(ss, !0, !0, !0, !0, !0), Object.values(this._uniformsList).forEach((Qs => {
              ss.addUniform(Qs.name, Qs.numComponents)
            })), Object.values(this._samplersList).forEach((Qs => {
              ss.addUniform(Qs.samplerInfoName, 2), ss.addUniform(Qs.samplerMatrixName, 16)
            })), super.buildUniformLayout()
          }
          bindPropertiesForSubMesh(ss, Qs, fs, Ts) {
            if (0 === this.geometryThickness) ss.updateFloat("vGeometryThickness", 0);
            else {
              Ts.getRenderingMesh().getWorldMatrix().decompose(is.i.rO[0]);
              const Qs = Math.max(Math.abs(is.i.rO[0].x), Math.abs(is.i.rO[0].y), Math.abs(is.i.rO[0].z));
              ss.updateFloat("vGeometryThickness", this.geometryThickness * Qs)
            }
          }
          bindForSubMesh(Qs, fs, Ts) {
            const ws = this.Rm(),
              Ds = Ts.materialDefines;
            if (!Ds) return;
            const Ks = Ts.effect;
            if (!Ks) return;
            this._activeEffect = Ks, fs.getMeshUniformBuffer().bindToEffect(Ks, "Mesh"), fs.transferToEffect(Qs);
            const ls = ws.tO();
            this._uniformBuffer.bindToEffect(Ks, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, ws, fs, Qs, this.isFrozen), AQ.e.Bind(ls.currentRenderPassId, this._activeEffect, fs, Qs, this);
            const Fs = ws.activeCamera;
            Fs ? this._uniformBuffer.updateFloat4("cameraInfo", Fs.minZ, Fs.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const vs = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", vs[0], vs[1], vs[2], vs[3]), this._eventInfo.subMesh = Ts, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), Ds.OBJECTSPACE_NORMALMAP && (Qs.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const Us = this._mustRebind(ws, Ks, Ts, fs.visibility),
              Hs = ls._features.needToAlwaysBindUniformBuffers;
            (0, sQ.e)(fs, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, BQ.b)(this._activeEffect, this._vertexPullingMetadata);
            const as = this._uniformBuffer;
            if (Us) {
              this.bindViewProjection(Ks);
              const Qs = this._getRadianceTexture();
              if (!as.useUbo || !this.isFrozen || !as.isSync || Ts._drawWrapper._forceRebindOnNextCall) {
                if (ws.texturesEnabled) {
                  for (const ss in this._samplersList) {
                    const Qs = this._samplersList[ss];
                    Qs.value && (as.updateFloat2(Qs.samplerInfoName, Qs.value.coordinatesIndex, Qs.value.level), (0, sQ.A)(Qs.value, as, Qs.samplerPrefix))
                  }(this.geometryNormalTexture || this.geometryCoatNormalTexture) && (ws._mirroredCameraPosition ? as.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : as.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, sQ.l)(ws, Ds, as, Ws.d.White(), Qs, this.realTimeFiltering, !0, !0, !0, !0, !0)
                }
                this.pointsCloud && as.updateFloat("pointSize", this.pointSize);
                const ss = this._uniformsArray;
                for (let Qs = 0, fs = ss.length; Qs < fs; Qs++) {
                  const fs = ss[Qs];
                  (void 0 === fs.requiredDefine || Ds[fs.requiredDefine]) && (4 === fs.numComponents ? (fs.populateVectorFromLinkedProperties(is.i.Vector4[0]), as.updateVector4(fs.name, is.i.Vector4[0])) : 3 === fs.numComponents ? (fs.populateVectorFromLinkedProperties(is.i.rO[0]), as.updateVector3(fs.name, is.i.rO[0])) : 2 === fs.numComponents ? (fs.populateVectorFromLinkedProperties(is.i.Vector2[0]), as.updateFloat2(fs.name, is.i.Vector2[0].x, is.i.Vector2[0].y)) : 1 === fs.numComponents && as.updateFloat(fs.name, fs.linkedProperties[fs.firstLinkedKey].value))
                }
                this._lightingInfos.x = this.directIntensity, this._lightingInfos.y = this.emissionLuminance, this._lightingInfos.z = this.environmentIntensity * ws.environmentIntensity, this._lightingInfos.w = 1, as.updateVector4("vLightingIntensity", this._lightingInfos), as.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
              }
              if (ws.texturesEnabled) {
                for (const ss in this._samplersList) {
                  const Qs = this._samplersList[ss];
                  Qs.value && as.setTexture(Qs.samplerName, Qs.value)
                }
                if ((0, sQ.p)(ws, Ds, as, Qs, this.realTimeFiltering), Ds.ENVIRONMENTBRDF && as.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), Ds.FUZZENVIRONMENTBRDF && as.setTexture("environmentFuzzBrdfSampler", this._environmentFuzzBRDFTexture), Ds.REFRACTED_BACKGROUND && (as.setTexture("backgroundRefractionSampler", this._backgroundRefractionTexture), as.JQs("backgroundRefractionMatrix", this._backgroundRefractionTexture.getReflectionTextureMatrix()), is.i.rO[1].set(Math.log2(this._backgroundRefractionTexture.getSize().width), 0, 0), as.updateVector3("vBackgroundRefractionInfos", is.i.rO[1])), (Ds.ANISOTROPIC || Ds.FUZZ || Ds.REFRACTED_BACKGROUND || Ds.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && as.setTexture("blueNoiseSampler", ss._noiseTextures[this.Rm().uniqueId]), Ds.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && this.sssIrradianceTexture && this.sssDepthTexture) {
                  const ss = this.sssIrradianceTexture.getSize().width,
                    Qs = this.sssIrradianceTexture.getSize().height;
                  as.setTexture("sceneIrradianceSampler", this.sssIrradianceTexture), as.setTexture("sceneDepthSampler", this.sssDepthTexture), as.updateFloat2("renderTargetSize", ss, Qs)
                }
              }
              this.Rm().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(fs) && this.Rm().depthPeelingRenderer.bind(Ks), this._eventInfo.subMesh = Ts, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, aQ.e)(this._activeEffect, this, ws), this.bindEyePosition(Ks)
            } else Hs && (this._needToBindSceneUbo = !0);
            this.bindPropertiesForSubMesh(this._uniformBuffer, ws, ws.tO(), Ts), !Us && this.isFrozen && !Hs || !ws.lightsEnabled || this._disableLighting || (0, sQ.r)(ws, fs, this._activeEffect, Ds, this._maxSimultaneousLights), !Us && this.isFrozen || (this.bindView(Ks), (0, sQ.h)(ws, fs, this._activeEffect, !0), Ds.NUM_MORPH_INFLUENCERS && (0, sQ.v)(fs, this._activeEffect), Ds.BAKED_VERTEX_ANIMATION_TEXTURE && fs.bakedVertexAnimationManager?.bind(Ks, Ds.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, sQ.t)(Ds, this._activeEffect, ws)), this._afterBind(fs, this._activeEffect, Ts), as.update()
          }
          getAnimatables() {
            const ss = super.getAnimatables();
            for (const Qs in this._samplersList) {
              const fs = this._samplersList[Qs];
              fs.value && fs.value.animations && fs.value.animations.length > 0 && ss.push(fs.value)
            }
            return this._radianceTexture && this._radianceTexture.animations && this._radianceTexture.animations.length > 0 && ss.push(this._radianceTexture), ss
          }
          getActiveTextures() {
            const ss = super.getActiveTextures();
            for (const Qs in this._samplersList) {
              const fs = this._samplersList[Qs];
              fs.value && ss.push(fs.value)
            }
            return this._radianceTexture && ss.push(this._radianceTexture), ss
          }
          hasTexture(ss) {
            if (super.hasTexture(ss)) return !0;
            for (const Qs in this._samplersList) {
              if (this._samplersList[Qs].value === ss) return !0
            }
            return this._radianceTexture === ss
          }
          setPrePassRenderer() {
            return !1
          }
          dispose(ss, Qs) {
            if (this._breakShaderLoadedCheck = !0, Qs) {
              this._environmentBRDFTexture && this.Rm().openPBREnvironmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._environmentFuzzBRDFTexture && this.Rm().environmentFuzzBRDFTexture !== this._environmentFuzzBRDFTexture && this._environmentFuzzBRDFTexture.dispose(), this._backgroundRefractionTexture = null;
              for (const ss in this._samplersList) {
                const Qs = this._samplersList[ss];
                Qs.value?.dispose()
              }
              this._radianceTexture?.dispose()
            }
            this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(ss, Qs)
          }
          _getRadianceTexture() {
            return this._radianceTexture ? this._radianceTexture : this.Rm().environmentTexture
          }
          _prepareEffect(Qs, fs, Ts) {
            let ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              Ds = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              Ks = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              ls = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
            if (this._prepareDefines(Qs, fs, Ts, Ks, ls), !Ts.isDirty) return null;
            Ts.markAsProcessed();
            const Fs = this.Rm().tO(),
              vs = new Ss.e;
            let Us = 0;
            Ts.USESPHERICALINVERTEX && vs.addFallback(Us++, "USESPHERICALINVERTEX"), Ts.FOG && vs.addFallback(Us, "FOG"), Ts.SPECULARAA && vs.addFallback(Us, "SPECULARAA"), Ts.POINTSIZE && vs.addFallback(Us, "POINTSIZE"), Ts.LOGARITHMICDEPTH && vs.addFallback(Us, "LOGARITHMICDEPTH"), Ts.PARALLAX && vs.addFallback(Us, "PARALLAX"), Ts.PARALLAX_RHS && vs.addFallback(Us, "PARALLAX_RHS"), Ts.PARALLAXOCCLUSION && vs.addFallback(Us++, "PARALLAXOCCLUSION"), Ts.ENVIRONMENTBRDF && vs.addFallback(Us++, "ENVIRONMENTBRDF"), Ts.TANGENT && vs.addFallback(Us++, "TANGENT"), Us = (0, sQ.B)(Ts, vs, this._maxSimultaneousLights, Us), Ts.SPECULARTERM && vs.addFallback(Us++, "SPECULARTERM"), Ts.USESPHERICALFROMREFLECTIONMAP && vs.addFallback(Us++, "USESPHERICALFROMREFLECTIONMAP"), Ts.USEIRRADIANCEMAP && vs.addFallback(Us++, "USEIRRADIANCEMAP"), Ts.NORMAL && vs.addFallback(Us++, "NORMAL"), Ts.VERTEXCOLOR && vs.addFallback(Us++, "VERTEXCOLOR"), Ts.MORPHTARGETS && vs.addFallback(Us++, "MORPHTARGETS"), Ts.MULTIVIEW && vs.addFallback(0, "MULTIVIEW");
            const Hs = [Vs.n.PositionKind];
            Ts.NORMAL && Hs.push(Vs.n.NormalKind), Ts.TANGENT && Hs.push(Vs.n.TangentKind);
            for (let ss = 1; ss <= 6; ++ss) Ts["UV" + ss] && Hs.push(`uv${1===ss?"":ss}`);
            Ts.VERTEXCOLOR && Hs.push(Vs.n.ColorKind), (0, sQ.I)(Hs, Qs, Ts, vs), (0, sQ.K)(Hs, Ts), (0, sQ.L)(Hs, Qs, Ts), (0, sQ.E)(Hs, Qs, Ts);
            let as = "openpbr";
            const Bs = ["world", "view", "viewProjection", "projection", "vEyePosition", "inverseProjection", "renderTargetSize", "vLightsType", "visibility", "vFogInfos", "vFogColor", "pointSize", "mBones", "normalMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams", "backgroundRefractionMatrix", "vBackgroundRefractionInfos"];
            for (const ss in this._uniformsList) Bs.push(ss);
            const Os = ["environmentBrdfSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
            Ts.FUZZENVIRONMENTBRDF && Os.push("environmentFuzzBrdfSampler"), Ts.REFRACTED_BACKGROUND && Os.push("backgroundRefractionSampler"), (Ts.ANISOTROPIC || Ts.FUZZ || Ts.REFRACTED_BACKGROUND || Ts.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && Os.push("blueNoiseSampler"), Ts.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && (Os.push("sceneIrradianceSampler"), Os.push("sceneDepthSampler"));
            for (const ss in this._samplersList) {
              const Qs = this._samplersList[ss];
              Os.push(Qs.samplerName), Bs.push(Qs.samplerInfoName), Bs.push(Qs.samplerMatrixName)
            }(0, sQ.sb)(Bs, Os, !0);
            const As = ["Material", "Scene", "Mesh"],
              Ms = {
                maxSimultaneousLights: this._maxSimultaneousLights,
                maxSimultaneousMorphTargets: Ts.NUM_MORPH_INFLUENCERS
              };
            if (this._eventInfo.fallbacks = vs, this._eventInfo.fallbackRank = Us, this._eventInfo.defines = Ts, this._eventInfo.uniforms = Bs, this._eventInfo.attributes = Hs, this._eventInfo.samplers = Os, this._eventInfo.uniformBuffersNames = As, this._eventInfo.customCode = void 0, this._eventInfo.mesh = Qs, this._eventInfo.indexParameters = Ms, this._callbackPluginEventGeneric(128, this._eventInfo), AQ.e.AddUniformsAndSamplers(Bs, Os), bs.d.AddUniforms(Bs), bs.d.AddSamplers(Os), (0, aQ.b)(Bs), this._useVertexPulling) {
              const ss = fs?.geometry;
              ss && (this._vertexPullingMetadata = (0, BQ.c)(ss), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ss, Qs) => {
                Bs.push(`vp_${Qs}_info`)
              })))
            } else this._vertexPullingMetadata = null;
            Rs.d && (Rs.d.PrepareUniforms(Bs, Ts), Rs.d.PrepareSamplers(Os, Ts)), (0, sQ.vb)({
              uniformsNames: Bs,
              uniformBuffersNames: As,
              samplers: Os,
              defines: Ts,
              maxSimultaneousLights: this._maxSimultaneousLights,
              shaderLanguage: this._shaderLanguage
            });
            const ys = {};
            this.customShaderNameResolve && (as = this.customShaderNameResolve(as, Bs, As, Os, Ts, Hs, ys));
            const es = Ts.toString(),
              ns = Fs.createEffect(as, {
                attributes: Hs,
                uniformsNames: Bs,
                uniformBuffersNames: As,
                samplers: Os,
                defines: es,
                fallbacks: vs,
                onCompiled: ws,
                onError: Ds,
                indexParameters: Ms,
                processFinalCode: ys.processFinalCode,
                processCodeAfterIncludes: this._eventInfo.customCode,
                multiTarget: Ts.PREPASS,
                shaderLanguage: this._shaderLanguage,
                extraInitializationsAsync: ss._ShaderLoader.getLoadCallback(this._shaderLanguage)
              }, Fs);
            return this._eventInfo.customCode = void 0, ns
          }
          _prepareDefines(Qs, fs, Ts) {
            let ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              Ks = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
            const ls = fs.hasThinInstances,
              Fs = this.Rm(),
              vs = Fs.tO();
            (0, sQ.Z)(Fs, Qs, Ts, !0, this._maxSimultaneousLights, this._disableLighting), Ts._needNormals = !0, (0, sQ.ib)(Fs, Ts);
            const Us = this.needAlphaBlendingForMesh(Qs) && this.Rm().useOrderIndependentTransparency;
            if ((0, sQ.mb)(Fs, Ts, this.canRenderToMRT && !Us), (0, sQ.jb)(Fs, Ts, Us), AQ.e.PrepareDefines(vs.currentRenderPassId, Qs, Ts), Ts._areTexturesDirty) {
              Ts._needUVs = !1;
              for (let ss = 1; ss <= 6; ++ss) Ts["MAINUV" + ss] = !1;
              if (Fs.texturesEnabled) {
                for (const fs in this._samplersList) {
                  const ss = this._samplersList[fs];
                  ss.value ? ((0, sQ.bb)(ss.value, Ts, ss.textureDefine), Ts[ss.textureDefine + "_GAMMA"] = ss.value.gammaSpace) : Ts[ss.textureDefine] = !1
                }
                const ss = this._getRadianceTexture(),
                  Qs = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || vs.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
                if ((0, sQ.W)(Fs, ss, Ts, this.realTimeFiltering, this.realTimeFilteringQuality, !Qs), this._baseMetalnessTexture && (Ts.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed), Ts.SPECULAR_WEIGHT_IN_ALPHA = this._useSpecularWeightFromAlpha, Ts.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = this._useSpecularWeightFromSpecularColorTexture, Ts.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useSpecularRoughnessAnisotropyFromTangentTexture, Ts.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useCoatRoughnessAnisotropyFromTangentTexture, Ts.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = this._useCoatRoughnessFromGreenChannel, Ts.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = this._useRoughnessFromMetallicTextureGreen, Ts.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = this._useFuzzRoughnessFromTextureAlpha, Ts.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = this._useSubsurfaceWeightFromTextureAlpha, Ts.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = this._useMetallicFromMetallicTextureBlue, Ts.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = this._useThinFilmThicknessFromTextureGreen, Ts.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = this._useGeometryThicknessFromGreenChannel, this.geometryNormalTexture ? (this._useParallax && this.baseColorTexture && os.d.DiffuseTextureEnabled ? (Ts.PARALLAX = !0, Ts.PARALLAX_RHS = Fs.useRightHandedSystem, Ts.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : Ts.PARALLAX = !1, Ts.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (Ts.PARALLAX = !1, Ts.PARALLAX_RHS = !1, Ts.PARALLAXOCCLUSION = !1, Ts.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && os.d.ReflectionTextureEnabled ? (Ts.ENVIRONMENTBRDF = !0, Ts.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (Ts.ENVIRONMENTBRDF = !1, Ts.ENVIRONMENTBRDF_RGBD = !1), this._environmentFuzzBRDFTexture ? Ts.FUZZENVIRONMENTBRDF = !0 : Ts.FUZZENVIRONMENTBRDF = !1, this.hasTransparency) {
                  Ts.REFRACTED_BACKGROUND = !!this._backgroundRefractionTexture && os.d.RefractionTextureEnabled, Ts.REFRACTION_HIGH_QUALITY_BLUR = this._refractionHighQualityBlur, Ts.REFRACTED_LIGHTS = !0;
                  const ss = this._getRadianceTexture();
                  ss ? (Ts.REFRACTED_ENVIRONMENT = os.d.RefractionTextureEnabled, Ts.REFRACTED_ENVIRONMENT_OPPOSITEZ = this.Rm().useRightHandedSystem ? !ss.invertZ : ss.invertZ, Ts.REFRACTED_ENVIRONMENT_LOCAL_CUBE = ss.isCube && ss.boundingBoxSize) : Ts.REFRACTED_ENVIRONMENT = !1
                } else Ts.REFRACTED_BACKGROUND = !1, Ts.REFRACTED_LIGHTS = !1, Ts.REFRACTED_ENVIRONMENT = !1;
                this._shouldUseAlphaFromBaseColorTexture() ? Ts.ALPHA_FROM_BASE_COLOR_TEXTURE = !0 : Ts.ALPHA_FROM_BASE_COLOR_TEXTURE = !1
              }
              this._lightFalloff === Ds.c.LIGHTFALLOFF_STANDARD ? (Ts.USEPHYSICALLIGHTFALLOFF = !1, Ts.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === Ds.c.LIGHTFALLOFF_GLTF ? (Ts.USEPHYSICALLIGHTFALLOFF = !1, Ts.USEGLTFLIGHTFALLOFF = !0) : (Ts.USEPHYSICALLIGHTFALLOFF = !0, Ts.USEGLTFLIGHTFALLOFF = !1), !this.backFaceCulling && this._twoSidedLighting ? Ts.TWOSIDEDLIGHTING = !0 : Ts.TWOSIDEDLIGHTING = !1, Ts.MIRRORED = !!Fs._mirroredCameraPosition, Ts.SPECULARAA = vs.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
            }(Ts._areTexturesDirty || Ts._areMiscDirty) && (Ts.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, Ts.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, Ts.ALPHABLEND = this.needAlphaBlendingForMesh(Qs)), Ts._areTexturesDirty && (Ts.TEXTURE_REPETITION_MODE = vs.version > 1 || vs.isWebGPU ? this.textureRepetitionMode : 0), Ts._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(Ts), Ts.FORCENORMALFORWARD = this._forceNormalForward, Ts.RADIANCEOCCLUSION = this._useRadianceOcclusion, Ts.HORIZONOCCLUSION = this._useHorizonOcclusion, (this.specularRoughnessAnisotropy > 0 || this.coatRoughnessAnisotropy > 0) && ss._noiseTextures[Fs.uniqueId] && os.d.ReflectionTextureEnabled ? (Ts.ANISOTROPIC = !0, Qs.isVerticesDataPresent(Vs.n.TangentKind) || (Ts._needUVs = !0, Ts.MAINUV1 = !0), this._useGltfStyleAnisotropy && (Ts.USE_GLTF_STYLE_ANISOTROPY = !0), Ts.ANISOTROPIC_BASE = this.specularRoughnessAnisotropy > 0, Ts.ANISOTROPIC_COAT = this.coatRoughnessAnisotropy > 0) : (Ts.ANISOTROPIC = !1, Ts.USE_GLTF_STYLE_ANISOTROPY = !1, Ts.ANISOTROPIC_BASE = !1, Ts.ANISOTROPIC_COAT = !1), Ts.THIN_FILM = this.thinFilmWeight > 0, Ts.IRIDESCENCE = this.thinFilmWeight > 0, Ts.DISPERSION = this.transmissionDispersionScale > 0, Ts.SCATTERING = this.hasScattering;
            if (Ts.SSS_SAMPLE_COUNT = [8, 16, 32][this._sssQuality] ?? 16, Ts.TRANSMISSION_SLAB = this.transmissionWeight > 0, Ts.TRANSMISSION_SLAB_VOLUME = this.transmissionWeight > 0 && this.transmissionDepth > 0, Ts.SUBSURFACE_SLAB = this.subsurfaceWeight > 0, !Ts.PREPASS && (Ts.SUBSURFACE_SLAB || Ts.TRANSMISSION_SLAB_VOLUME)) {
              let ss = !1;
              if (!this.sssIrradianceTexture && Fs.geometryBufferRenderer) {
                const Qs = Fs.geometryBufferRenderer.getTextureIndex(EQ.IRRADIANCE_TEXTURE_TYPE);
                this.sssIrradianceTexture = Fs.geometryBufferRenderer.getGBuffer().textures[Qs], ss = !0
              }
              if (!this.sssDepthTexture && Fs.geometryBufferRenderer) {
                const Qs = Fs.geometryBufferRenderer.getTextureIndex(EQ.SCREENSPACE_DEPTH_TEXTURE_TYPE);
                this.sssDepthTexture = Fs.geometryBufferRenderer.getGBuffer().textures[Qs], ss = !0
              }
              this.sssIrradianceTexture && this.sssDepthTexture && (Ts.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !0, ss && (Ts.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !0))
            }
            Ts.FUZZ = this.fuzzWeight > 0 && os.d.ReflectionTextureEnabled, Ts.GEOMETRY_THIN_WALLED = 0 != this.geometryThinWalled, Ts.FUZZ ? (Qs.isVerticesDataPresent(Vs.n.TangentKind) || (Ts._needUVs = !0, Ts.MAINUV1 = !0), this._environmentFuzzBRDFTexture = xs(this.Rm()), Ts.FUZZ_IBL_SAMPLES = this.fuzzSampleNumber) : (this._environmentFuzzBRDFTexture = null, Ts.FUZZENVIRONMENTBRDF = !1, Ts.FUZZ_IBL_SAMPLES = 0), Ts._areMiscDirty && ((0, sQ.eb)(Qs, Fs, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(Qs), Ts, this._applyDecalMapAfterDetailMap, this._useVertexPulling, fs, this._isVertexOutputInvariant), Ts.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !Qs.isVerticesDataPresent(Vs.n.NormalKind), Ts.DEBUGMODE = this._debugMode), (0, sQ.U)(Fs, vs, this, Ts, !!ws, Ks, ls), this._eventInfo.defines = Ts, this._eventInfo.mesh = Qs, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, sQ.S)(Qs, Ts, !0, !0, !0, this._transparencyMode !== Ds.c.MATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
          }
        }, Qs = new WeakMap, Ts = new WeakMap, ws = new WeakMap, Ks = new WeakMap, ls = new WeakMap, Fs = new WeakMap, vs = new WeakMap, Us = new WeakMap, Hs = new WeakMap, as = new WeakMap, Bs = new WeakMap, Os = new WeakMap, As = new WeakMap, Ms = new WeakMap, ys = new WeakMap, es = new WeakMap, ns = new WeakMap, Ns = new WeakMap, cs = new WeakMap, Gs = new WeakMap, Cs = new WeakMap, ks = new WeakMap, rs = new WeakMap, us = new WeakMap, Is = new WeakMap, ps = new WeakMap, ms = new WeakMap, Es = new WeakMap, zs = new WeakMap, Ys = new WeakMap, gs = new WeakMap, Xs = new WeakMap, Ps = new WeakMap, QQ = new WeakMap, fQ = new WeakMap, TQ = new WeakMap, wQ = new WeakMap, DQ = new WeakMap, KQ = new WeakMap, lQ = new WeakMap, FQ = new WeakMap, vQ = new WeakMap, UQ = new WeakMap, HQ = new WeakMap, MQ = new WeakMap, yQ = new WeakMap, eQ = new WeakMap, nQ = new WeakMap, NQ = new WeakMap, cQ = new WeakMap, GQ = new WeakMap, jQ = new WeakMap, CQ = new WeakMap, ZQ = new WeakMap, LQ = new WeakMap, dQ = new WeakMap, tQ = new WeakMap, JQ = new WeakMap, rQ = new WeakMap, uQ = new WeakMap, IQ = new WeakMap, pQ = new WeakMap, xQ = new WeakMap, qQ = new WeakMap, mQ = new WeakMap, iQ = new WeakMap, VQ = new WeakMap, zQ = new WeakMap, gQ = new WeakMap, RQ = new WeakMap, PQ = new WeakMap, sf = new WeakMap, Qf = new WeakMap, ff = new WeakMap, Tf = new WeakMap, wf = new WeakMap, Df = new WeakMap, Kf = new WeakMap, lf = new WeakMap, Ff = new WeakMap, vf = new WeakMap, Uf = new WeakMap, Hf = new WeakMap, af = new WeakMap, Bf = new WeakMap, Of = new WeakMap, Af = new WeakMap, Mf = new WeakMap, yf = new WeakMap, ef = new WeakMap, nf = new WeakMap, Nf = new WeakMap, Gf = new WeakMap, jf = new WeakMap, Cf = new WeakMap, kf = new WeakMap, hf = new WeakMap, Zf = new WeakMap, Lf = new WeakMap, df = new WeakMap, tf = new WeakMap, Jf = new WeakMap, (() => {
          const Qs = "function" === typeof Symbol && Symbol.metadata ? Object.create(pw[Symbol.metadata] ?? null) : void 0;
          rf = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], uf = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], If = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], pf = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], xf = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], qf = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], mf = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], Vf = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], Ef = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], zf = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], Yf = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], gf = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], bf = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], Wf = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], Xf = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], Rf = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], Pf = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], of = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], Sf = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], sT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], QT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], fT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], TT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], wT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], DT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], KT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], lT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], FT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], vT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], UT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], HT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], aT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], BT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], OT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], AT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], MT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], yT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], eT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], nT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], NT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], cT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], GT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], jT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], CT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], kT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], hT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], ZT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], LT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], dT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], tT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], JT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], rT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], uT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], IT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], pT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], xT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], qT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], mT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], iT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], VT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], ET = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], zT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], YT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], gT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], bT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], WT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], XT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], RT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], PT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], oT = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], ST = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], sw = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], Qw = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], fw = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], Tw = [(0, Zs.d)("_markAllSubMeshesAsTexturesDirty")], ww = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Dw = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Kw = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], lw = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesAndMiscDirty")], Fw = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesAndMiscDirty")], vw = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Uw = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Hw = [(0, Zs.J)()], aw = [(0, Zs.J)()], Bw = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Ow = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Aw = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Mw = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], yw = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsLightsDirty")], ew = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], nw = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsLightsDirty")], Nw = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Gw = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], jw = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Cw = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], kw = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], hw = [(0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Zw = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Lw = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], dw = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], tw = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Jw = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsMiscDirty")], rw = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsMiscDirty")], uw = [(0, Zs.h)("_markAllSubMeshesAsMiscDirty")], Iw = [(0, Zs.J)()], (0, hs.i)(ss, null, rf, {
            kind: "accessor",
            name: "baseWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseWeight" in ss,
              get: ss => ss.baseWeight,
              set: (ss, Qs) => {
                ss.baseWeight = Qs
              }
            },
            metadata: Qs
          }, qw, mw), (0, hs.i)(ss, null, uf, {
            kind: "accessor",
            name: "baseWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseWeightTexture" in ss,
              get: ss => ss.baseWeightTexture,
              set: (ss, Qs) => {
                ss.baseWeightTexture = Qs
              }
            },
            metadata: Qs
          }, iw, Vw), (0, hs.i)(ss, null, If, {
            kind: "accessor",
            name: "baseColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseColor" in ss,
              get: ss => ss.baseColor,
              set: (ss, Qs) => {
                ss.baseColor = Qs
              }
            },
            metadata: Qs
          }, Ew, zw), (0, hs.i)(ss, null, pf, {
            kind: "accessor",
            name: "baseColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseColorTexture" in ss,
              get: ss => ss.baseColorTexture,
              set: (ss, Qs) => {
                ss.baseColorTexture = Qs
              }
            },
            metadata: Qs
          }, Yw, gw), (0, hs.i)(ss, null, xf, {
            kind: "accessor",
            name: "baseDiffuseRoughness",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseDiffuseRoughness" in ss,
              get: ss => ss.baseDiffuseRoughness,
              set: (ss, Qs) => {
                ss.baseDiffuseRoughness = Qs
              }
            },
            metadata: Qs
          }, bw, Ww), (0, hs.i)(ss, null, qf, {
            kind: "accessor",
            name: "baseDiffuseRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseDiffuseRoughnessTexture" in ss,
              get: ss => ss.baseDiffuseRoughnessTexture,
              set: (ss, Qs) => {
                ss.baseDiffuseRoughnessTexture = Qs
              }
            },
            metadata: Qs
          }, Xw, Rw), (0, hs.i)(ss, null, mf, {
            kind: "accessor",
            name: "baseMetalness",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseMetalness" in ss,
              get: ss => ss.baseMetalness,
              set: (ss, Qs) => {
                ss.baseMetalness = Qs
              }
            },
            metadata: Qs
          }, Pw, ow), (0, hs.i)(ss, null, Vf, {
            kind: "accessor",
            name: "baseMetalnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseMetalnessTexture" in ss,
              get: ss => ss.baseMetalnessTexture,
              set: (ss, Qs) => {
                ss.baseMetalnessTexture = Qs
              }
            },
            metadata: Qs
          }, Sw, sD), (0, hs.i)(ss, null, Ef, {
            kind: "accessor",
            name: "specularWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularWeight" in ss,
              get: ss => ss.specularWeight,
              set: (ss, Qs) => {
                ss.specularWeight = Qs
              }
            },
            metadata: Qs
          }, QD, fD), (0, hs.i)(ss, null, zf, {
            kind: "accessor",
            name: "specularWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularWeightTexture" in ss,
              get: ss => ss.specularWeightTexture,
              set: (ss, Qs) => {
                ss.specularWeightTexture = Qs
              }
            },
            metadata: Qs
          }, TD, wD), (0, hs.i)(ss, null, Yf, {
            kind: "accessor",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularColor" in ss,
              get: ss => ss.specularColor,
              set: (ss, Qs) => {
                ss.specularColor = Qs
              }
            },
            metadata: Qs
          }, DD, KD), (0, hs.i)(ss, null, gf, {
            kind: "accessor",
            name: "specularColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularColorTexture" in ss,
              get: ss => ss.specularColorTexture,
              set: (ss, Qs) => {
                ss.specularColorTexture = Qs
              }
            },
            metadata: Qs
          }, lD, FD), (0, hs.i)(ss, null, bf, {
            kind: "accessor",
            name: "specularRoughness",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularRoughness" in ss,
              get: ss => ss.specularRoughness,
              set: (ss, Qs) => {
                ss.specularRoughness = Qs
              }
            },
            metadata: Qs
          }, vD, UD), (0, hs.i)(ss, null, Wf, {
            kind: "accessor",
            name: "specularRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularRoughnessTexture" in ss,
              get: ss => ss.specularRoughnessTexture,
              set: (ss, Qs) => {
                ss.specularRoughnessTexture = Qs
              }
            },
            metadata: Qs
          }, HD, aD), (0, hs.i)(ss, null, Xf, {
            kind: "accessor",
            name: "specularRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularRoughnessAnisotropy" in ss,
              get: ss => ss.specularRoughnessAnisotropy,
              set: (ss, Qs) => {
                ss.specularRoughnessAnisotropy = Qs
              }
            },
            metadata: Qs
          }, BD, OD), (0, hs.i)(ss, null, Rf, {
            kind: "accessor",
            name: "specularRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularRoughnessAnisotropyTexture" in ss,
              get: ss => ss.specularRoughnessAnisotropyTexture,
              set: (ss, Qs) => {
                ss.specularRoughnessAnisotropyTexture = Qs
              }
            },
            metadata: Qs
          }, AD, MD), (0, hs.i)(ss, null, Pf, {
            kind: "accessor",
            name: "specularIor",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularIor" in ss,
              get: ss => ss.specularIor,
              set: (ss, Qs) => {
                ss.specularIor = Qs
              }
            },
            metadata: Qs
          }, yD, eD), (0, hs.i)(ss, null, of, {
            kind: "accessor",
            name: "transmissionWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionWeight" in ss,
              get: ss => ss.transmissionWeight,
              set: (ss, Qs) => {
                ss.transmissionWeight = Qs
              }
            },
            metadata: Qs
          }, nD, ND), (0, hs.i)(ss, null, Sf, {
            kind: "accessor",
            name: "transmissionWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionWeightTexture" in ss,
              get: ss => ss.transmissionWeightTexture,
              set: (ss, Qs) => {
                ss.transmissionWeightTexture = Qs
              }
            },
            metadata: Qs
          }, cD, GD), (0, hs.i)(ss, null, sT, {
            kind: "accessor",
            name: "transmissionColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionColor" in ss,
              get: ss => ss.transmissionColor,
              set: (ss, Qs) => {
                ss.transmissionColor = Qs
              }
            },
            metadata: Qs
          }, jD, CD), (0, hs.i)(ss, null, QT, {
            kind: "accessor",
            name: "transmissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionColorTexture" in ss,
              get: ss => ss.transmissionColorTexture,
              set: (ss, Qs) => {
                ss.transmissionColorTexture = Qs
              }
            },
            metadata: Qs
          }, kD, hD), (0, hs.i)(ss, null, fT, {
            kind: "accessor",
            name: "transmissionDepth",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionDepth" in ss,
              get: ss => ss.transmissionDepth,
              set: (ss, Qs) => {
                ss.transmissionDepth = Qs
              }
            },
            metadata: Qs
          }, ZD, LD), (0, hs.i)(ss, null, TT, {
            kind: "accessor",
            name: "transmissionDepthTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionDepthTexture" in ss,
              get: ss => ss.transmissionDepthTexture,
              set: (ss, Qs) => {
                ss.transmissionDepthTexture = Qs
              }
            },
            metadata: Qs
          }, dD, tD), (0, hs.i)(ss, null, wT, {
            kind: "accessor",
            name: "transmissionScatter",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionScatter" in ss,
              get: ss => ss.transmissionScatter,
              set: (ss, Qs) => {
                ss.transmissionScatter = Qs
              }
            },
            metadata: Qs
          }, JD, rD), (0, hs.i)(ss, null, DT, {
            kind: "accessor",
            name: "transmissionScatterTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionScatterTexture" in ss,
              get: ss => ss.transmissionScatterTexture,
              set: (ss, Qs) => {
                ss.transmissionScatterTexture = Qs
              }
            },
            metadata: Qs
          }, uD, ID), (0, hs.i)(ss, null, KT, {
            kind: "accessor",
            name: "transmissionScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionScatterAnisotropy" in ss,
              get: ss => ss.transmissionScatterAnisotropy,
              set: (ss, Qs) => {
                ss.transmissionScatterAnisotropy = Qs
              }
            },
            metadata: Qs
          }, pD, xD), (0, hs.i)(ss, null, lT, {
            kind: "accessor",
            name: "transmissionDispersionScale",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionDispersionScale" in ss,
              get: ss => ss.transmissionDispersionScale,
              set: (ss, Qs) => {
                ss.transmissionDispersionScale = Qs
              }
            },
            metadata: Qs
          }, qD, mD), (0, hs.i)(ss, null, FT, {
            kind: "accessor",
            name: "transmissionDispersionScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionDispersionScaleTexture" in ss,
              get: ss => ss.transmissionDispersionScaleTexture,
              set: (ss, Qs) => {
                ss.transmissionDispersionScaleTexture = Qs
              }
            },
            metadata: Qs
          }, iD, VD), (0, hs.i)(ss, null, vT, {
            kind: "accessor",
            name: "transmissionDispersionAbbeNumber",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionDispersionAbbeNumber" in ss,
              get: ss => ss.transmissionDispersionAbbeNumber,
              set: (ss, Qs) => {
                ss.transmissionDispersionAbbeNumber = Qs
              }
            },
            metadata: Qs
          }, ED, zD), (0, hs.i)(ss, null, UT, {
            kind: "accessor",
            name: "subsurfaceWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceWeight" in ss,
              get: ss => ss.subsurfaceWeight,
              set: (ss, Qs) => {
                ss.subsurfaceWeight = Qs
              }
            },
            metadata: Qs
          }, YD, gD), (0, hs.i)(ss, null, HT, {
            kind: "accessor",
            name: "subsurfaceWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceWeightTexture" in ss,
              get: ss => ss.subsurfaceWeightTexture,
              set: (ss, Qs) => {
                ss.subsurfaceWeightTexture = Qs
              }
            },
            metadata: Qs
          }, bD, WD), (0, hs.i)(ss, null, aT, {
            kind: "accessor",
            name: "subsurfaceColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceColor" in ss,
              get: ss => ss.subsurfaceColor,
              set: (ss, Qs) => {
                ss.subsurfaceColor = Qs
              }
            },
            metadata: Qs
          }, XD, RD), (0, hs.i)(ss, null, BT, {
            kind: "accessor",
            name: "subsurfaceColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceColorTexture" in ss,
              get: ss => ss.subsurfaceColorTexture,
              set: (ss, Qs) => {
                ss.subsurfaceColorTexture = Qs
              }
            },
            metadata: Qs
          }, PD, oD), (0, hs.i)(ss, null, OT, {
            kind: "accessor",
            name: "subsurfaceRadius",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceRadius" in ss,
              get: ss => ss.subsurfaceRadius,
              set: (ss, Qs) => {
                ss.subsurfaceRadius = Qs
              }
            },
            metadata: Qs
          }, SD, sK), (0, hs.i)(ss, null, AT, {
            kind: "accessor",
            name: "subsurfaceRadiusScale",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceRadiusScale" in ss,
              get: ss => ss.subsurfaceRadiusScale,
              set: (ss, Qs) => {
                ss.subsurfaceRadiusScale = Qs
              }
            },
            metadata: Qs
          }, QK, fK), (0, hs.i)(ss, null, MT, {
            kind: "accessor",
            name: "subsurfaceRadiusScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceRadiusScaleTexture" in ss,
              get: ss => ss.subsurfaceRadiusScaleTexture,
              set: (ss, Qs) => {
                ss.subsurfaceRadiusScaleTexture = Qs
              }
            },
            metadata: Qs
          }, TK, wK), (0, hs.i)(ss, null, yT, {
            kind: "accessor",
            name: "subsurfaceScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceScatterAnisotropy" in ss,
              get: ss => ss.subsurfaceScatterAnisotropy,
              set: (ss, Qs) => {
                ss.subsurfaceScatterAnisotropy = Qs
              }
            },
            metadata: Qs
          }, DK, KK), (0, hs.i)(ss, null, eT, {
            kind: "accessor",
            name: "coatWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatWeight" in ss,
              get: ss => ss.coatWeight,
              set: (ss, Qs) => {
                ss.coatWeight = Qs
              }
            },
            metadata: Qs
          }, lK, FK), (0, hs.i)(ss, null, nT, {
            kind: "accessor",
            name: "coatWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatWeightTexture" in ss,
              get: ss => ss.coatWeightTexture,
              set: (ss, Qs) => {
                ss.coatWeightTexture = Qs
              }
            },
            metadata: Qs
          }, vK, UK), (0, hs.i)(ss, null, NT, {
            kind: "accessor",
            name: "coatColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatColor" in ss,
              get: ss => ss.coatColor,
              set: (ss, Qs) => {
                ss.coatColor = Qs
              }
            },
            metadata: Qs
          }, HK, aK), (0, hs.i)(ss, null, cT, {
            kind: "accessor",
            name: "coatColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatColorTexture" in ss,
              get: ss => ss.coatColorTexture,
              set: (ss, Qs) => {
                ss.coatColorTexture = Qs
              }
            },
            metadata: Qs
          }, BK, OK), (0, hs.i)(ss, null, GT, {
            kind: "accessor",
            name: "coatRoughness",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatRoughness" in ss,
              get: ss => ss.coatRoughness,
              set: (ss, Qs) => {
                ss.coatRoughness = Qs
              }
            },
            metadata: Qs
          }, AK, MK), (0, hs.i)(ss, null, jT, {
            kind: "accessor",
            name: "coatRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatRoughnessTexture" in ss,
              get: ss => ss.coatRoughnessTexture,
              set: (ss, Qs) => {
                ss.coatRoughnessTexture = Qs
              }
            },
            metadata: Qs
          }, yK, eK), (0, hs.i)(ss, null, CT, {
            kind: "accessor",
            name: "coatRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatRoughnessAnisotropy" in ss,
              get: ss => ss.coatRoughnessAnisotropy,
              set: (ss, Qs) => {
                ss.coatRoughnessAnisotropy = Qs
              }
            },
            metadata: Qs
          }, nK, NK), (0, hs.i)(ss, null, kT, {
            kind: "accessor",
            name: "coatRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatRoughnessAnisotropyTexture" in ss,
              get: ss => ss.coatRoughnessAnisotropyTexture,
              set: (ss, Qs) => {
                ss.coatRoughnessAnisotropyTexture = Qs
              }
            },
            metadata: Qs
          }, cK, GK), (0, hs.i)(ss, null, hT, {
            kind: "accessor",
            name: "coatIor",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatIor" in ss,
              get: ss => ss.coatIor,
              set: (ss, Qs) => {
                ss.coatIor = Qs
              }
            },
            metadata: Qs
          }, jK, CK), (0, hs.i)(ss, null, ZT, {
            kind: "accessor",
            name: "coatDarkening",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatDarkening" in ss,
              get: ss => ss.coatDarkening,
              set: (ss, Qs) => {
                ss.coatDarkening = Qs
              }
            },
            metadata: Qs
          }, kK, hK), (0, hs.i)(ss, null, LT, {
            kind: "accessor",
            name: "coatDarkeningTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatDarkeningTexture" in ss,
              get: ss => ss.coatDarkeningTexture,
              set: (ss, Qs) => {
                ss.coatDarkeningTexture = Qs
              }
            },
            metadata: Qs
          }, ZK, LK), (0, hs.i)(ss, null, dT, {
            kind: "accessor",
            name: "fuzzWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "fuzzWeight" in ss,
              get: ss => ss.fuzzWeight,
              set: (ss, Qs) => {
                ss.fuzzWeight = Qs
              }
            },
            metadata: Qs
          }, dK, tK), (0, hs.i)(ss, null, tT, {
            kind: "accessor",
            name: "fuzzWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "fuzzWeightTexture" in ss,
              get: ss => ss.fuzzWeightTexture,
              set: (ss, Qs) => {
                ss.fuzzWeightTexture = Qs
              }
            },
            metadata: Qs
          }, JK, rK), (0, hs.i)(ss, null, JT, {
            kind: "accessor",
            name: "fuzzColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "fuzzColor" in ss,
              get: ss => ss.fuzzColor,
              set: (ss, Qs) => {
                ss.fuzzColor = Qs
              }
            },
            metadata: Qs
          }, uK, IK), (0, hs.i)(ss, null, rT, {
            kind: "accessor",
            name: "fuzzColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "fuzzColorTexture" in ss,
              get: ss => ss.fuzzColorTexture,
              set: (ss, Qs) => {
                ss.fuzzColorTexture = Qs
              }
            },
            metadata: Qs
          }, pK, xK), (0, hs.i)(ss, null, uT, {
            kind: "accessor",
            name: "fuzzRoughness",
            static: !1,
            private: !1,
            access: {
              has: ss => "fuzzRoughness" in ss,
              get: ss => ss.fuzzRoughness,
              set: (ss, Qs) => {
                ss.fuzzRoughness = Qs
              }
            },
            metadata: Qs
          }, qK, mK), (0, hs.i)(ss, null, IT, {
            kind: "accessor",
            name: "fuzzRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "fuzzRoughnessTexture" in ss,
              get: ss => ss.fuzzRoughnessTexture,
              set: (ss, Qs) => {
                ss.fuzzRoughnessTexture = Qs
              }
            },
            metadata: Qs
          }, iK, VK), (0, hs.i)(ss, null, pT, {
            kind: "accessor",
            name: "geometryThinWalled",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryThinWalled" in ss,
              get: ss => ss.geometryThinWalled,
              set: (ss, Qs) => {
                ss.geometryThinWalled = Qs
              }
            },
            metadata: Qs
          }, EK, zK), (0, hs.i)(ss, null, xT, {
            kind: "accessor",
            name: "geometryNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryNormalTexture" in ss,
              get: ss => ss.geometryNormalTexture,
              set: (ss, Qs) => {
                ss.geometryNormalTexture = Qs
              }
            },
            metadata: Qs
          }, YK, gK), (0, hs.i)(ss, null, qT, {
            kind: "accessor",
            name: "geometryTangent",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryTangent" in ss,
              get: ss => ss.geometryTangent,
              set: (ss, Qs) => {
                ss.geometryTangent = Qs
              }
            },
            metadata: Qs
          }, bK, WK), (0, hs.i)(ss, null, mT, {
            kind: "accessor",
            name: "geometryTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryTangentTexture" in ss,
              get: ss => ss.geometryTangentTexture,
              set: (ss, Qs) => {
                ss.geometryTangentTexture = Qs
              }
            },
            metadata: Qs
          }, XK, RK), (0, hs.i)(ss, null, iT, {
            kind: "accessor",
            name: "geometryCoatNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryCoatNormalTexture" in ss,
              get: ss => ss.geometryCoatNormalTexture,
              set: (ss, Qs) => {
                ss.geometryCoatNormalTexture = Qs
              }
            },
            metadata: Qs
          }, PK, oK), (0, hs.i)(ss, null, VT, {
            kind: "accessor",
            name: "geometryCoatTangent",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryCoatTangent" in ss,
              get: ss => ss.geometryCoatTangent,
              set: (ss, Qs) => {
                ss.geometryCoatTangent = Qs
              }
            },
            metadata: Qs
          }, SK, sl), (0, hs.i)(ss, null, ET, {
            kind: "accessor",
            name: "geometryCoatTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryCoatTangentTexture" in ss,
              get: ss => ss.geometryCoatTangentTexture,
              set: (ss, Qs) => {
                ss.geometryCoatTangentTexture = Qs
              }
            },
            metadata: Qs
          }, Ql, fl), (0, hs.i)(ss, null, zT, {
            kind: "accessor",
            name: "geometryOpacity",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryOpacity" in ss,
              get: ss => ss.geometryOpacity,
              set: (ss, Qs) => {
                ss.geometryOpacity = Qs
              }
            },
            metadata: Qs
          }, Tl, wl), (0, hs.i)(ss, null, YT, {
            kind: "accessor",
            name: "geometryOpacityTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryOpacityTexture" in ss,
              get: ss => ss.geometryOpacityTexture,
              set: (ss, Qs) => {
                ss.geometryOpacityTexture = Qs
              }
            },
            metadata: Qs
          }, Dl, Kl), (0, hs.i)(ss, null, gT, {
            kind: "accessor",
            name: "geometryThickness",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryThickness" in ss,
              get: ss => ss.geometryThickness,
              set: (ss, Qs) => {
                ss.geometryThickness = Qs
              }
            },
            metadata: Qs
          }, ll, Fl), (0, hs.i)(ss, null, bT, {
            kind: "accessor",
            name: "geometryThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryThicknessTexture" in ss,
              get: ss => ss.geometryThicknessTexture,
              set: (ss, Qs) => {
                ss.geometryThicknessTexture = Qs
              }
            },
            metadata: Qs
          }, vl, Ul), (0, hs.i)(ss, null, WT, {
            kind: "accessor",
            name: "emissionLuminance",
            static: !1,
            private: !1,
            access: {
              has: ss => "emissionLuminance" in ss,
              get: ss => ss.emissionLuminance,
              set: (ss, Qs) => {
                ss.emissionLuminance = Qs
              }
            },
            metadata: Qs
          }, Hl, al), (0, hs.i)(ss, null, XT, {
            kind: "accessor",
            name: "emissionColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "emissionColor" in ss,
              get: ss => ss.emissionColor,
              set: (ss, Qs) => {
                ss.emissionColor = Qs
              }
            },
            metadata: Qs
          }, Bl, Ol), (0, hs.i)(ss, null, RT, {
            kind: "accessor",
            name: "emissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "emissionColorTexture" in ss,
              get: ss => ss.emissionColorTexture,
              set: (ss, Qs) => {
                ss.emissionColorTexture = Qs
              }
            },
            metadata: Qs
          }, Al, Ml), (0, hs.i)(ss, null, PT, {
            kind: "accessor",
            name: "thinFilmWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "thinFilmWeight" in ss,
              get: ss => ss.thinFilmWeight,
              set: (ss, Qs) => {
                ss.thinFilmWeight = Qs
              }
            },
            metadata: Qs
          }, yl, el), (0, hs.i)(ss, null, oT, {
            kind: "accessor",
            name: "thinFilmWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "thinFilmWeightTexture" in ss,
              get: ss => ss.thinFilmWeightTexture,
              set: (ss, Qs) => {
                ss.thinFilmWeightTexture = Qs
              }
            },
            metadata: Qs
          }, nl, Nl), (0, hs.i)(ss, null, ST, {
            kind: "accessor",
            name: "thinFilmThickness",
            static: !1,
            private: !1,
            access: {
              has: ss => "thinFilmThickness" in ss,
              get: ss => ss.thinFilmThickness,
              set: (ss, Qs) => {
                ss.thinFilmThickness = Qs
              }
            },
            metadata: Qs
          }, cl, Gl), (0, hs.i)(ss, null, sw, {
            kind: "accessor",
            name: "thinFilmThicknessMin",
            static: !1,
            private: !1,
            access: {
              has: ss => "thinFilmThicknessMin" in ss,
              get: ss => ss.thinFilmThicknessMin,
              set: (ss, Qs) => {
                ss.thinFilmThicknessMin = Qs
              }
            },
            metadata: Qs
          }, jl, Cl), (0, hs.i)(ss, null, Qw, {
            kind: "accessor",
            name: "thinFilmThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "thinFilmThicknessTexture" in ss,
              get: ss => ss.thinFilmThicknessTexture,
              set: (ss, Qs) => {
                ss.thinFilmThicknessTexture = Qs
              }
            },
            metadata: Qs
          }, kl, hl), (0, hs.i)(ss, null, fw, {
            kind: "accessor",
            name: "thinFilmIor",
            static: !1,
            private: !1,
            access: {
              has: ss => "thinFilmIor" in ss,
              get: ss => ss.thinFilmIor,
              set: (ss, Qs) => {
                ss.thinFilmIor = Qs
              }
            },
            metadata: Qs
          }, Zl, Ll), (0, hs.i)(ss, null, Tw, {
            kind: "accessor",
            name: "ambientOcclusionTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "ambientOcclusionTexture" in ss,
              get: ss => ss.ambientOcclusionTexture,
              set: (ss, Qs) => {
                ss.ambientOcclusionTexture = Qs
              }
            },
            metadata: Qs
          }, dl, tl), (0, hs.i)(ss, null, ww, {
            kind: "accessor",
            name: "directIntensity",
            static: !1,
            private: !1,
            access: {
              has: ss => "directIntensity" in ss,
              get: ss => ss.directIntensity,
              set: (ss, Qs) => {
                ss.directIntensity = Qs
              }
            },
            metadata: Qs
          }, Jl, rl), (0, hs.i)(ss, null, Dw, {
            kind: "accessor",
            name: "environmentIntensity",
            static: !1,
            private: !1,
            access: {
              has: ss => "environmentIntensity" in ss,
              get: ss => ss.environmentIntensity,
              set: (ss, Qs) => {
                ss.environmentIntensity = Qs
              }
            },
            metadata: Qs
          }, ul, Il), (0, hs.i)(ss, null, Kw, {
            kind: "accessor",
            name: "useSpecularWeightFromTextureAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "useSpecularWeightFromTextureAlpha" in ss,
              get: ss => ss.useSpecularWeightFromTextureAlpha,
              set: (ss, Qs) => {
                ss.useSpecularWeightFromTextureAlpha = Qs
              }
            },
            metadata: Qs
          }, pl, xl), (0, hs.i)(ss, null, lw, {
            kind: "accessor",
            name: "forceAlphaTest",
            static: !1,
            private: !1,
            access: {
              has: ss => "forceAlphaTest" in ss,
              get: ss => ss.forceAlphaTest,
              set: (ss, Qs) => {
                ss.forceAlphaTest = Qs
              }
            },
            metadata: Qs
          }, ql, ml), (0, hs.i)(ss, null, Fw, {
            kind: "accessor",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: ss => "alphaCutOff" in ss,
              get: ss => ss.alphaCutOff,
              set: (ss, Qs) => {
                ss.alphaCutOff = Qs
              }
            },
            metadata: Qs
          }, il, Vl), (0, hs.i)(ss, null, vw, {
            kind: "accessor",
            name: "useAmbientOcclusionFromMetallicTextureRed",
            static: !1,
            private: !1,
            access: {
              has: ss => "useAmbientOcclusionFromMetallicTextureRed" in ss,
              get: ss => ss.useAmbientOcclusionFromMetallicTextureRed,
              set: (ss, Qs) => {
                ss.useAmbientOcclusionFromMetallicTextureRed = Qs
              }
            },
            metadata: Qs
          }, El, zl), (0, hs.i)(ss, null, Uw, {
            kind: "accessor",
            name: "useAmbientInGrayScale",
            static: !1,
            private: !1,
            access: {
              has: ss => "useAmbientInGrayScale" in ss,
              get: ss => ss.useAmbientInGrayScale,
              set: (ss, Qs) => {
                ss.useAmbientInGrayScale = Qs
              }
            },
            metadata: Qs
          }, Yl, gl), (0, hs.i)(ss, null, Hw, {
            kind: "getter",
            name: "usePhysicalLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: ss => "usePhysicalLightFalloff" in ss,
              get: ss => ss.usePhysicalLightFalloff
            },
            metadata: Qs
          }, null, xw), (0, hs.i)(ss, null, aw, {
            kind: "getter",
            name: "useGLTFLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: ss => "useGLTFLightFalloff" in ss,
              get: ss => ss.useGLTFLightFalloff
            },
            metadata: Qs
          }, null, xw), (0, hs.i)(ss, null, Bw, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: ss => "useObjectSpaceNormalMap" in ss,
              get: ss => ss.useObjectSpaceNormalMap,
              set: (ss, Qs) => {
                ss.useObjectSpaceNormalMap = Qs
              }
            },
            metadata: Qs
          }, bl, Wl), (0, hs.i)(ss, null, Ow, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: ss => "useParallax" in ss,
              get: ss => ss.useParallax,
              set: (ss, Qs) => {
                ss.useParallax = Qs
              }
            },
            metadata: Qs
          }, Xl, Rl), (0, hs.i)(ss, null, Aw, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ss => "useParallaxOcclusion" in ss,
              get: ss => ss.useParallaxOcclusion,
              set: (ss, Qs) => {
                ss.useParallaxOcclusion = Qs
              }
            },
            metadata: Qs
          }, Pl, ol), (0, hs.i)(ss, null, Mw, {
            kind: "accessor",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: ss => "parallaxScaleBias" in ss,
              get: ss => ss.parallaxScaleBias,
              set: (ss, Qs) => {
                ss.parallaxScaleBias = Qs
              }
            },
            metadata: Qs
          }, Sl, sF), (0, hs.i)(ss, null, yw, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: ss => "disableLighting" in ss,
              get: ss => ss.disableLighting,
              set: (ss, Qs) => {
                ss.disableLighting = Qs
              }
            },
            metadata: Qs
          }, QF, fF), (0, hs.i)(ss, null, ew, {
            kind: "accessor",
            name: "forceIrradianceInFragment",
            static: !1,
            private: !1,
            access: {
              has: ss => "forceIrradianceInFragment" in ss,
              get: ss => ss.forceIrradianceInFragment,
              set: (ss, Qs) => {
                ss.forceIrradianceInFragment = Qs
              }
            },
            metadata: Qs
          }, TF, wF), (0, hs.i)(ss, null, nw, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: ss => "maxSimultaneousLights" in ss,
              get: ss => ss.maxSimultaneousLights,
              set: (ss, Qs) => {
                ss.maxSimultaneousLights = Qs
              }
            },
            metadata: Qs
          }, DF, KF), (0, hs.i)(ss, null, Nw, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: ss => "invertNormalMapX" in ss,
              get: ss => ss.invertNormalMapX,
              set: (ss, Qs) => {
                ss.invertNormalMapX = Qs
              }
            },
            metadata: Qs
          }, lF, FF), (0, hs.i)(ss, null, Gw, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: ss => "invertNormalMapY" in ss,
              get: ss => ss.invertNormalMapY,
              set: (ss, Qs) => {
                ss.invertNormalMapY = Qs
              }
            },
            metadata: Qs
          }, vF, UF), (0, hs.i)(ss, null, jw, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: ss => "twoSidedLighting" in ss,
              get: ss => ss.twoSidedLighting,
              set: (ss, Qs) => {
                ss.twoSidedLighting = Qs
              }
            },
            metadata: Qs
          }, HF, aF), (0, hs.i)(ss, null, Cw, {
            kind: "accessor",
            name: "useAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: ss => "useAlphaFresnel" in ss,
              get: ss => ss.useAlphaFresnel,
              set: (ss, Qs) => {
                ss.useAlphaFresnel = Qs
              }
            },
            metadata: Qs
          }, BF, OF), (0, hs.i)(ss, null, kw, {
            kind: "accessor",
            name: "useLinearAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: ss => "useLinearAlphaFresnel" in ss,
              get: ss => ss.useLinearAlphaFresnel,
              set: (ss, Qs) => {
                ss.useLinearAlphaFresnel = Qs
              }
            },
            metadata: Qs
          }, AF, MF), (0, hs.i)(ss, null, hw, {
            kind: "accessor",
            name: "environmentBRDFTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "environmentBRDFTexture" in ss,
              get: ss => ss.environmentBRDFTexture,
              set: (ss, Qs) => {
                ss.environmentBRDFTexture = Qs
              }
            },
            metadata: Qs
          }, yF, eF), (0, hs.i)(ss, null, Zw, {
            kind: "accessor",
            name: "forceNormalForward",
            static: !1,
            private: !1,
            access: {
              has: ss => "forceNormalForward" in ss,
              get: ss => ss.forceNormalForward,
              set: (ss, Qs) => {
                ss.forceNormalForward = Qs
              }
            },
            metadata: Qs
          }, nF, NF), (0, hs.i)(ss, null, Lw, {
            kind: "accessor",
            name: "enableSpecularAntiAliasing",
            static: !1,
            private: !1,
            access: {
              has: ss => "enableSpecularAntiAliasing" in ss,
              get: ss => ss.enableSpecularAntiAliasing,
              set: (ss, Qs) => {
                ss.enableSpecularAntiAliasing = Qs
              }
            },
            metadata: Qs
          }, cF, GF), (0, hs.i)(ss, null, dw, {
            kind: "accessor",
            name: "useHorizonOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ss => "useHorizonOcclusion" in ss,
              get: ss => ss.useHorizonOcclusion,
              set: (ss, Qs) => {
                ss.useHorizonOcclusion = Qs
              }
            },
            metadata: Qs
          }, jF, CF), (0, hs.i)(ss, null, tw, {
            kind: "accessor",
            name: "useRadianceOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ss => "useRadianceOcclusion" in ss,
              get: ss => ss.useRadianceOcclusion,
              set: (ss, Qs) => {
                ss.useRadianceOcclusion = Qs
              }
            },
            metadata: Qs
          }, kF, hF), (0, hs.i)(ss, null, Jw, {
            kind: "accessor",
            name: "unlit",
            static: !1,
            private: !1,
            access: {
              has: ss => "unlit" in ss,
              get: ss => ss.unlit,
              set: (ss, Qs) => {
                ss.unlit = Qs
              }
            },
            metadata: Qs
          }, ZF, LF), (0, hs.i)(ss, null, rw, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: ss => "applyDecalMapAfterDetailMap" in ss,
              get: ss => ss.applyDecalMapAfterDetailMap,
              set: (ss, Qs) => {
                ss.applyDecalMapAfterDetailMap = Qs
              }
            },
            metadata: Qs
          }, dF, tF), (0, hs.i)(ss, null, uw, {
            kind: "accessor",
            name: "debugMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "debugMode" in ss,
              get: ss => ss.debugMode,
              set: (ss, Qs) => {
                ss.debugMode = Qs
              }
            },
            metadata: Qs
          }, JF, rF), (0, hs.i)(ss, null, Iw, {
            kind: "getter",
            name: "transparencyMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "transparencyMode" in ss,
              get: ss => ss.transparencyMode
            },
            metadata: Qs
          }, null, xw), Qs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Qs
          })
        })(), ss.SSS_QUALITY_LOW = 0, ss.SSS_QUALITY_MEDIUM = 1, ss.SSS_QUALITY_HIGH = 2, ss._noiseTextures = {}, ss.ForceGLSL = !1, ss._ShaderLoader = new OQ.e((() => [Promise.all([fs.e(641), fs.e(704)]).then((() => fs(65584))), Promise.all([fs.e(646), fs.e(642), fs.e(703), fs.e(708)]).then((() => fs(65596)))]), (() => [Promise.all([fs.e(660), fs.e(662), fs.e(707)]).then((() => fs(65626))), Promise.all([fs.e(660), fs.e(663), fs.e(706), fs.e(709)]).then((() => fs(65640)))])), ss
      })(),
      Qf = !1;
    Qf || (Qf = !0, (0, Rs.g)(), (0, zQ.h)("BABYLON.OpenPBRMaterial", sf));
    var ff = fs(39081);
    class Tf {
      constructor(ss) {
        this.name = pQ.b.NAME_PROCEDURALTEXTURE, this.qA = ss
      }
      register() {
        this.qA._beforeClearStage.registerStep(pQ.b.STEP_BEFORECLEAR_PROCEDURALTEXTURE, this, this._beforeClear)
      }
      rebuild() {}
      dispose() {}
      _beforeClear() {
        if (this.qA.proceduralTexturesEnabled) {
          hQ.k.StartPerformanceCounter("Procedural textures", this.qA.proceduralTextures.length > 0);
          for (let ss = 0; ss < this.qA.proceduralTextures.length; ss++) {
            const Qs = this.qA.proceduralTextures[ss];
            Qs._shouldRender() && Qs.render()
          }
          hQ.k.EndPerformanceCounter("Procedural textures", this.qA.proceduralTextures.length > 0)
        }
      }
    }
    var wf = fs(42714);
    let Df = (() => {
      var ss;
      let Qs, Ts, ws, Ks, ls, Fs = ts.f,
        vs = [],
        Us = [],
        Hs = [],
        as = [],
        Bs = [],
        Os = [],
        Ms = [],
        ys = [],
        es = [];
      return ss = class extends Fs {
        get shaderLanguage() {
          return this._shaderLanguage
        }
        constructor(ss, Qs, fs, Ts) {
          let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            Ds = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            Ks = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
            ls = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          super(null, Ts, !Ds), this.isEnabled = ((0, hs.l)(this, vs), (0, hs.l)(this, Us, !0)), this.autoClear = ((0, hs.l)(this, Hs), (0, hs.l)(this, as, !0)), this.onGenerated = (0, hs.l)(this, Bs), this.onGeneratedObservable = new ff.e, this.onBeforeGenerationObservable = new ff.e, this.nodeMaterialSource = null, this.defines = "", this._generateMipMaps = (0, hs.l)(this, Os, void 0), this._drawWrapper = (0, hs.l)(this, Ms), this._textures = {}, this._size = (0, hs.l)(this, ys, void 0), this._textureType = (0, hs.l)(this, es), this._currentRefreshId = -1, this._frameId = -1, this._refreshRate = 1, this._vertexBuffers = {}, this._uniforms = new Array, this._samplers = new Array, this._floats = {}, this._ints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors4 = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._matrices = {}, this._fallbackTextureUsed = !1, this._cachedDefines = null, this._contentUpdateId = -1, this._rtWrapper = null, null === ws || ws instanceof ts.f ? (this._options = {}, this._fallbackTexture = ws) : (this._options = ws, this._fallbackTexture = ws.fallbackTexture ?? null), this._shaderLanguage = this._options.shaderLanguage ?? 0;
          let Fs = (Ts = this.Rm() || As.c.LastCreatedScene)._getComponent(pQ.b.NAME_PROCEDURALTEXTURE);
          Fs || (Fs = new Tf(Ts), Ts.sDs(Fs)), this._options.skipSceneRegistration || Ts.proceduralTextures.push(this), this._fullEngine = Ts.tO(), this.name = ss, this.isRenderTarget = !0, this._size = Qs, this._textureType = ls, this._generateMipMaps = Ds, this._drawWrapper = new wf.d(this._fullEngine), this.setFragment(fs);
          const ns = this._createRtWrapper(Ks, Qs, Ds, ls);
          this._texture = ns.texture;
          const Ns = [];
          Ns.push(1, 1), Ns.push(-1, 1), Ns.push(-1, -1), Ns.push(1, -1), this._vertexBuffers[Vs.n.PositionKind] = new Vs.n(this._fullEngine, Ns, Vs.n.PositionKind, !1, !1, 2), this._createIndexBuffer()
        }
        _createRtWrapper(ss, Qs, fs, Ts) {
          return ss ? (this._rtWrapper = this._fullEngine.createRenderTargetCubeTexture(Qs, {
            generateMipMaps: fs,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: Ts,
            ...this._options
          }), this.setFloat("face", 0)) : (this._rtWrapper = this._fullEngine.createRenderTargetTexture(Qs, {
            generateMipMaps: fs,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: Ts,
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
            Qs = [];
          Qs.push(0), Qs.push(1), Qs.push(2), Qs.push(0), Qs.push(2), Qs.push(3), this._indexBuffer = ss.createIndexBuffer(Qs)
        }
        _rebuild() {
          const ss = this._vertexBuffers[Vs.n.PositionKind];
          ss && ss._rebuild(), this._createIndexBuffer(), this.refreshRate === ZQ.c.REFRESHRATE_RENDER_ONCE && (this.refreshRate = ZQ.c.REFRESHRATE_RENDER_ONCE)
        }
        reset() {
          this._drawWrapper.effect?.dispose(), this._drawWrapper.effect = null, this._cachedDefines = null
        }
        _getDefines() {
          return this.defines
        }
        executeWhenReady(ss) {
          if (this.isReady()) return void ss(this);
          const Qs = this.getEffect();
          Qs && Qs.executeWhenCompiled((() => {
            ss(this)
          }))
        }
        isReady() {
          const ss = this._fullEngine;
          if (this.nodeMaterialSource) return this._drawWrapper.effect?.isReady() ?? !1;
          if (!this._fragment) return !1;
          if (this._fallbackTextureUsed) return !0;
          if (!this._texture) return !1;
          const Qs = this._getDefines();
          if (this._drawWrapper.effect && Qs === this._cachedDefines && this._drawWrapper.effect.isReady()) return !0;
          const Ts = {
            vertex: "procedural",
            fragmentElement: this._fragment.fragmentElement,
            fragmentSource: this._fragment.fragmentSource,
            fragment: "string" === typeof this._fragment ? this._fragment : void 0
          };
          return this._cachedDefines !== Qs && (this._cachedDefines = Qs, this._drawWrapper.effect = ss.createEffect(Ts, [Vs.n.PositionKind], this._uniforms, this._samplers, Qs, void 0, void 0, (() => {
            this._rtWrapper?.dispose(), this._rtWrapper = this._texture = null, this._fallbackTexture && (this._texture = this._fallbackTexture._texture, this._texture && this._texture.incrementReferences()), this._fallbackTextureUsed = !0
          }), void 0, this._shaderLanguage, (async () => {
            this._options.extraInitializationsAsync ? 1 === this.shaderLanguage ? await Promise.all([fs.e(712).then((() => fs(65691))), this._options.extraInitializationsAsync()]) : await Promise.all([fs.e(713).then((() => fs(65700))), this._options.extraInitializationsAsync()]) : 1 === this.shaderLanguage ? await fs.e(712).then((() => fs(65691))) : await fs.e(713).then((() => fs(65700)))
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
        resize(ss, Qs) {
          if (this._fallbackTextureUsed || !this._rtWrapper || !this._texture) return;
          const fs = this._texture.isCube;
          this._rtWrapper.dispose();
          const Ts = this._createRtWrapper(fs, ss, Qs, this._textureType);
          this._texture = Ts.texture, this._size = ss, this._generateMipMaps = Qs
        }
        _checkUniform(ss) {
          -1 === this._uniforms.indexOf(ss) && this._uniforms.push(ss)
        }
        setTexture(ss, Qs) {
          return -1 === this._samplers.indexOf(ss) && this._samplers.push(ss), this._textures[ss] = Qs, this
        }
        setFloat(ss, Qs) {
          return this._checkUniform(ss), this._floats[ss] = Qs, this
        }
        setInt(ss, Qs) {
          return this._checkUniform(ss), this._ints[ss] = Qs, this
        }
        setFloats(ss, Qs) {
          return this._checkUniform(ss), this._floatsArrays[ss] = Qs, this
        }
        setColor3(ss, Qs) {
          return this._checkUniform(ss), this._colors3[ss] = Qs, this
        }
        setColor4(ss, Qs) {
          return this._checkUniform(ss), this._colors4[ss] = Qs, this
        }
        setVector2(ss, Qs) {
          return this._checkUniform(ss), this._vectors2[ss] = Qs, this
        }
        setVector3(ss, Qs) {
          return this._checkUniform(ss), this._vectors3[ss] = Qs, this
        }
        setVector4(ss, Qs) {
          return this._checkUniform(ss), this._vectors4[ss] = Qs, this
        }
        setMatrix(ss, Qs) {
          return this._checkUniform(ss), this._matrices[ss] = Qs, this
        }
        render(ss) {
          const Qs = this.Rm();
          if (!Qs) return;
          const fs = this._fullEngine;
          if (fs.enableEffect(this._drawWrapper), this.onBeforeGenerationObservable.notifyObservers(this), fs.setState(!1), !this.nodeMaterialSource) {
            for (const ss in this._textures) this._drawWrapper.effect.setTexture(ss, this._textures[ss]);
            for (const ss in this._ints) this._drawWrapper.effect.setInt(ss, this._ints[ss]);
            for (const ss in this._floats) this._drawWrapper.effect.setFloat(ss, this._floats[ss]);
            for (const ss in this._floatsArrays) this._drawWrapper.effect.setArray(ss, this._floatsArrays[ss]);
            for (const ss in this._colors3) this._drawWrapper.effect.setColor3(ss, this._colors3[ss]);
            for (const ss in this._colors4) {
              const Qs = this._colors4[ss];
              this._drawWrapper.effect.setFloat4(ss, Qs.r, Qs.g, Qs.b, Qs.a)
            }
            for (const ss in this._vectors2) this._drawWrapper.effect.setVector2(ss, this._vectors2[ss]);
            for (const ss in this._vectors3) this._drawWrapper.effect.setVector3(ss, this._vectors3[ss]);
            for (const ss in this._vectors4) this._drawWrapper.effect.setVector4(ss, this._vectors4[ss]);
            for (const ss in this._matrices) this._drawWrapper.effect.setMatrix(ss, this._matrices[ss])
          }
          if (!this._texture || !this._rtWrapper) return;
          fs._enableGPUDebugMarkers && fs._debugPushGroup?.(`procedural texture generation for ${this.name}`);
          const Ts = fs.currentViewport;
          if (this.isCube)
            for (let ws = 0; ws < 6; ws++) fs.bindFramebuffer(this._rtWrapper, ws, void 0, void 0, !0), fs.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._drawWrapper.effect.setFloat("face", ws), this.autoClear && fs.clear(Qs.clearColor, !0, !1, !1), fs.drawElementsType(Ds.c.TriangleFillMode, 0, 6), fs.unBindFramebuffer(this._rtWrapper, !0);
          else {
            let ss = 1;
            this._rtWrapper.is3D ? ss = this._rtWrapper.depth : this._rtWrapper.is2DArray && (ss = this._rtWrapper.layers);
            for (let Ts = 0; Ts < ss; Ts++) {
              if (fs.bindFramebuffer(this._rtWrapper, 0, void 0, void 0, !0, 0, Ts), fs.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._rtWrapper.is3D || this._rtWrapper.is2DArray) {
                this._drawWrapper.effect?.setFloat("layer", 1 !== ss ? Ts / (ss - 1) : 0), this._drawWrapper.effect?.setInt("layerNum", Ts);
                for (const ss in this._textures) this._drawWrapper.effect.setTexture(ss, this._textures[ss])
              }
              this.autoClear && fs.clear(Qs.clearColor, !0, !1, !1), fs.drawElementsType(Ds.c.TriangleFillMode, 0, 6), fs.unBindFramebuffer(this._rtWrapper, !this._generateMipMaps)
            }
          }
          Ts && fs.setViewport(Ts), this.isCube && fs.generateMipMapsForCubemap(this._texture, !0), fs._enableGPUDebugMarkers && fs._debugPopGroup?.(), this.onGenerated && this.onGenerated(), this.onGeneratedObservable.notifyObservers(this)
        }
        clone() {
          const Qs = this.getSize(),
            fs = new ss(this.name, Qs.width, this._fragment, this.Rm(), this._fallbackTexture, this._generateMipMaps);
          return fs.hasAlpha = this.hasAlpha, fs.level = this.level, fs.coordinatesMode = this.coordinatesMode, fs
        }
        dispose() {
          const ss = this.Rm();
          if (!ss) return;
          const Qs = ss.proceduralTextures.indexOf(this);
          Qs >= 0 && ss.proceduralTextures.splice(Qs, 1);
          const fs = this._vertexBuffers[Vs.n.PositionKind];
          fs && (fs.dispose(), this._vertexBuffers[Vs.n.PositionKind] = null), this._indexBuffer && this._fullEngine._releaseBuffer(this._indexBuffer) && (this._indexBuffer = null), this.onGeneratedObservable.clear(), this.onBeforeGenerationObservable.clear(), super.dispose()
        }
      }, (() => {
        const fs = "function" === typeof Symbol && Symbol.metadata ? Object.create(Fs[Symbol.metadata] ?? null) : void 0;
        Qs = [(0, Zs.J)()], Ts = [(0, Zs.J)()], ws = [(0, Zs.J)()], Ks = [(0, Zs.J)()], ls = [(0, Zs.J)()], (0, hs.i)(ss, null, ls, {
          kind: "getter",
          name: "refreshRate",
          static: !1,
          private: !1,
          access: {
            has: ss => "refreshRate" in ss,
            get: ss => ss.refreshRate
          },
          metadata: fs
        }, null, vs), (0, hs.i)(null, null, Qs, {
          kind: "field",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isEnabled" in ss,
            get: ss => ss.isEnabled,
            set: (ss, Qs) => {
              ss.isEnabled = Qs
            }
          },
          metadata: fs
        }, Us, Hs), (0, hs.i)(null, null, Ts, {
          kind: "field",
          name: "autoClear",
          static: !1,
          private: !1,
          access: {
            has: ss => "autoClear" in ss,
            get: ss => ss.autoClear,
            set: (ss, Qs) => {
              ss.autoClear = Qs
            }
          },
          metadata: fs
        }, as, Bs), (0, hs.i)(null, null, ws, {
          kind: "field",
          name: "_generateMipMaps",
          static: !1,
          private: !1,
          access: {
            has: ss => "_generateMipMaps" in ss,
            get: ss => ss._generateMipMaps,
            set: (ss, Qs) => {
              ss._generateMipMaps = Qs
            }
          },
          metadata: fs
        }, Os, Ms), (0, hs.i)(null, null, Ks, {
          kind: "field",
          name: "_size",
          static: !1,
          private: !1,
          access: {
            has: ss => "_size" in ss,
            get: ss => ss._size,
            set: (ss, Qs) => {
              ss._size = Qs
            }
          },
          metadata: fs
        }, ys, es), fs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: fs
        })
      })(), ss
    })();

    function Kf(ss) {
      return "texture" in ss
    }

    function lf(ss) {
      return "value" in ss
    }
    async function Ff(ss, Qs, Ts) {
      const ws = [Qs.red, Qs.green, Qs.blue, Qs.alpha],
        Ds = [],
        Ks = [];
      for (let fs = 0; fs < 4; fs++) {
        const ss = ws[fs];
        if (ss)
          if (Kf(ss)) {
            if (ss.sourceChannel < 0 || ss.sourceChannel > 3) throw new Error("Source channel must be between 0 and 3 (R, G, B, A)");
            let Qs = Ds.indexOf(ss.texture); - 1 === Qs && (Qs = Ds.length, Ds.push(ss.texture)), Ks[fs] = Qs
          } else {
            if (!lf(ss)) throw new Error("Invalid channel input configuration");
            if (ss.value < 0 || ss.value > 1) throw new Error("Constant value must be between 0.0 and 1.0");
            Ks[fs] = -1
          }
        else Ks[fs] = -1
      }
      let ls = Qs.outputSize;
      if (!ls && Ds.length > 0) {
        let ss = 0;
        for (const Qs of Ds) {
          const fs = Qs.getSize(),
            Ts = Math.max(fs.width, fs.height);
          Ts > ss && (ss = Ts, ls = fs.width === fs.height ? ss : fs)
        }
      }
      ls = ls || 512;
      const Fs = [],
        vs = new Set;
      for (let fs = 0; fs < 4; fs++) {
        const ss = ws[fs],
          Qs = ["RED", "GREEN", "BLUE", "ALPHA"][fs];
        if (ss && Kf(ss)) {
          Fs.push(`${Qs}_FROM_TEXTURE`);
          const ss = Ks[fs];
          vs.add(ss)
        }
      }
      vs.forEach((ss => {
        Fs.push(`USE_TEXTURE${ss}`)
      }));
      const Us = {
          type: 2,
          format: 5,
          samplingMode: 1,
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          shaderLanguage: Ts.tO().isWebGPU ? 1 : 0,
          extraInitializationsAsync: async () => {
            Ts.tO().isWebGPU ? await Promise.all([fs.e(710).then((() => fs(65679)))]) : await Promise.all([fs.e(711).then((() => fs(65684)))])
          },
          skipSceneRegistration: !0
        },
        Hs = new Df(ss, ls, "textureMerger", Ts, Us);
      Hs.refreshRate = -1, Hs.defines = Fs.length > 0 ? "#define " + Fs.join("\n#define ") + "\n" : "";
      for (let fs = 0; fs < Ds.length; fs++) as = Ds[fs], (Bs = Hs).uOffset = as.uOffset, Bs.vOffset = as.vOffset, Bs.uScale = as.uScale, Bs.vScale = as.vScale, Bs.uAng = as.uAng, Bs.vAng = as.vAng, Bs.wAng = as.wAng, Bs.uRotationCenter = as.uRotationCenter, Bs.vRotationCenter = as.vRotationCenter, Hs.setTexture(`inputTexture${fs}`, Ds[fs]);
      var as, Bs;
      for (let fs = 0; fs < 4; fs++) {
        const ss = ws[fs],
          Qs = ["red", "green", "blue", "alpha"][fs];
        if (ss && Kf(ss)) {
          const Ts = Ks[fs];
          Hs.setInt(`${Qs}TextureIndex`, Ts), Hs.setInt(`${Qs}SourceChannel`, ss.sourceChannel)
        } else {
          let Ts;
          Ts = ss && lf(ss) ? ss.value : 3 === fs ? 1 : 0, Hs.setFloat(`${Qs}ConstantValue`, Ts)
        }
      }
      return await new Promise(((ss, Qs) => {
        Hs.executeWhenReady((() => {
          try {
            Hs.render(), ss(Hs)
          } catch (fs) {
            Qs(fs instanceof Error ? fs : new Error(String(fs)))
          }
        }))
      }))
    }

    function vf(ss, Qs) {
      return {
        texture: ss,
        sourceChannel: Qs
      }
    }

    function Uf(ss) {
      return {
        value: ss
      }
    }

    function Hf(ss, Qs, fs, Ts) {
      return {
        red: ss,
        green: Qs,
        blue: fs,
        alpha: Ts
      }
    }
    var af = fs(42229),
      Bf = fs(42320),
      Of = fs(39066),
      Af = fs(42377),
      Mf = fs(42313);
    class yf {
      constructor() {
        this.renderWidth = 512, this.renderHeight = 256, this.textureSize = 512, this.deterministicLockstep = !1, this.lockstepMaxSteps = 4
      }
    }
    class ef extends af.b {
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
        return !!this._options?.enableMultiview || this.DA > 1 && !this.disableUniformBuffers
      }
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new yf;
        super(null), void 0 === ss.deterministicLockstep && (ss.deterministicLockstep = !1), void 0 !== ss.timeStep && (this._timeStep = ss.timeStep), void 0 === ss.lockstepMaxSteps && (ss.lockstepMaxSteps = 4), this._options = ss, Of.c.SetMatrixPrecision(!!ss.useHighPrecisionMatrix), this._caps = {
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
        }, ss.renderingCanvas && (this._renderingCanvas = ss.renderingCanvas), Ls.e.Log(`Babylon.js v${af.b.Version} - Null engine`);
        const Qs = "undefined" !== typeof self ? self : "undefined" !== typeof global ? global : window;
        "undefined" === typeof URL && (Qs.URL = {
          createObjectURL: function() {},
          revokeObjectURL: function() {}
        }), "undefined" === typeof Blob && (Qs.Blob = function() {})
      }
      createVertexBuffer(ss) {
        const Qs = new Bf.b;
        return Qs.references = 1, Qs
      }
      createIndexBuffer(ss) {
        const Qs = new Bf.b;
        return Qs.references = 1, Qs
      }
      clear(ss, Qs, fs) {}
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._options.renderWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._options.renderHeight
      }
      setViewport(ss, Qs, fs) {
        this._cachedViewport = ss
      }
      createUniformBuffer(ss) {
        const Qs = new Bf.b;
        return Qs.references = 1, Qs.gH = ss instanceof Array ? ss.length * Float32Array.BYTES_PER_ELEMENT : ss.byteLength, Qs
      }
      createDynamicUniformBuffer(ss) {
        return this.createUniformBuffer(ss)
      }
      updateUniformBuffer(ss, Qs, fs, Ts) {}
      bindUniformBufferBase(ss, Qs, fs) {}
      bindUniformBlock(ss, Qs, fs) {}
      createShaderProgram(ss, Qs, fs, Ts, ws) {
        return {
          __SPECTOR_rebuildProgram: null
        }
      }
      getUniforms(ss, Qs) {
        return []
      }
      getAttributes(ss, Qs) {
        return []
      }
      bindSamplers(ss) {
        this._currentEffect = null
      }
      enableEffect(ss) {
        ss = null !== ss && (0, Mf.d)(ss) ? ss.effect : ss, this._currentEffect = ss, ss && (ss.onBind && ss.onBind(ss), ss._onBindObservable && ss._onBindObservable.notifyObservers(ss))
      }
      setStateCullFaceType(ss, Qs) {}
      setState(ss) {}
      setIntArray(ss, Qs) {
        return !0
      }
      setIntArray2(ss, Qs) {
        return !0
      }
      setIntArray3(ss, Qs) {
        return !0
      }
      setIntArray4(ss, Qs) {
        return !0
      }
      setFloatArray(ss, Qs) {
        return !0
      }
      setFloatArray2(ss, Qs) {
        return !0
      }
      setFloatArray3(ss, Qs) {
        return !0
      }
      setFloatArray4(ss, Qs) {
        return !0
      }
      setArray(ss, Qs) {
        return !0
      }
      setArray2(ss, Qs) {
        return !0
      }
      setArray3(ss, Qs) {
        return !0
      }
      setArray4(ss, Qs) {
        return !0
      }
      setMatrices(ss, Qs) {
        return !0
      }
      setMatrix3x3(ss, Qs) {
        return !0
      }
      setMatrix2x2(ss, Qs) {
        return !0
      }
      setFloat(ss, Qs) {
        return !0
      }
      setFloat2(ss, Qs, fs) {
        return !0
      }
      setFloat3(ss, Qs, fs, Ts) {
        return !0
      }
      setBool(ss, Qs) {
        return !0
      }
      setFloat4(ss, Qs, fs, Ts, ws) {
        return !0
      }
      setAlphaMode(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._alphaMode[fs] !== ss && (this.alphaState.setAlphaBlend(0 !== ss, 0), Qs || this.setDepthWrite(0 === ss), this._alphaMode[fs] = ss)
      }
      bindBuffers(ss, Qs, fs) {}
      wipeCaches(ss) {
        this.preventCacheWipeBetweenFrames || (this.resetTextureCache(), this._currentEffect = null, ss && (this._currentProgram = null, this._stencilStateComposer.reset(), this.depthCullingState.reset(), this.alphaState.reset()), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null)
      }
      draw(ss, Qs, fs, Ts) {}
      drawElementsType(ss, Qs, fs, Ts) {}
      drawArraysType(ss, Qs, fs, Ts) {}
      _createTexture() {
        return {}
      }
      _releaseTexture(ss) {}
      createTexture(ss, Qs, fs, Ts) {
        let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Ks = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          ls = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
        const Fs = new LQ.c(this, 1),
          vs = String(ss);
        return Fs.url = vs, Fs.generateMipMaps = !Qs, Fs.samplingMode = ws, Fs.invertY = fs, Fs.baseWidth = this._options.textureSize, Fs.baseHeight = this._options.textureSize, Fs.width = this._options.textureSize, Fs.height = this._options.textureSize, ls && (Fs.format = ls), Ks && (Fs._buffer = Ks), Fs.isReady = !0, Ds && setTimeout((() => {
          Ds(Fs)
        })), this._internalTexturesCache.push(Fs), Fs
      }
      _createHardwareRenderTargetWrapper(ss, Qs, fs) {
        const Ts = new Af.d(ss, Qs, fs, this);
        return this._renderTargetWrapperCache.push(Ts), Ts
      }
      createRenderTargetTexture(ss, Qs) {
        const fs = this._createHardwareRenderTargetWrapper(!1, !1, ss),
          Ts = {};
        void 0 !== Qs && "object" === typeof Qs ? (Ts.generateMipMaps = Qs.generateMipMaps, Ts.generateDepthBuffer = void 0 === Qs.generateDepthBuffer || Qs.generateDepthBuffer, Ts.generateStencilBuffer = Ts.generateDepthBuffer && Qs.generateStencilBuffer, Ts.type = void 0 === Qs.type ? 0 : Qs.type, Ts.samplingMode = void 0 === Qs.samplingMode ? 3 : Qs.samplingMode) : (Ts.generateMipMaps = Qs, Ts.generateDepthBuffer = !0, Ts.generateStencilBuffer = !1, Ts.type = 0, Ts.samplingMode = 3);
        const ws = new LQ.c(this, 5);
        fs.setTexture(ws);
        const Ds = ss.width || ss,
          Ks = ss.height || ss;
        return fs._generateDepthBuffer = Ts.generateDepthBuffer, fs._generateStencilBuffer = !!Ts.generateStencilBuffer, ws.baseWidth = Ds, ws.baseHeight = Ks, ws.width = Ds, ws.height = Ks, ws.isReady = !0, ws.samples = 1, ws.generateMipMaps = !!Ts.generateMipMaps, ws.samplingMode = Ts.samplingMode, ws.type = Ts.type, this._internalTexturesCache.push(ws), fs
      }
      createMultiviewRenderTargetTexture(ss, Qs) {
        if (!this.getCaps().multiview) throw new Error("Multiview is not supported");
        const fs = this._createHardwareRenderTargetWrapper(!1, !1, {
            width: ss,
            height: Qs
          }),
          Ts = new LQ.c(this, 5, !0);
        return Ts.baseWidth = ss, Ts.baseHeight = Qs, Ts.width = ss, Ts.height = Qs, Ts.isMultiview = !0, Ts.isReady = !0, Ts.format = 5, Ts.samples = 1, fs.setTextures(Ts), fs
      }
      bindMultiviewFramebuffer(ss) {
        this.bindFramebuffer(ss, void 0, void 0, void 0, !0)
      }
      createRenderTargetCubeTexture(ss, Qs) {
        const fs = this._createHardwareRenderTargetWrapper(!1, !0, ss),
          Ts = {
            generateMipMaps: !0,
            generateDepthBuffer: !0,
            generateStencilBuffer: !1,
            type: 0,
            samplingMode: 3,
            format: 5,
            ...Qs
          };
        Ts.generateStencilBuffer = Ts.generateDepthBuffer && Ts.generateStencilBuffer, (1 !== Ts.type || this._caps.textureFloatLinearFiltering) && (2 !== Ts.type || this._caps.textureHalfFloatLinearFiltering) || (Ts.samplingMode = 1), fs._generateDepthBuffer = Ts.generateDepthBuffer, fs._generateStencilBuffer = !!Ts.generateStencilBuffer;
        const ws = new LQ.c(this, 5);
        return ws.baseWidth = ss, ws.baseHeight = ss, ws.width = ss, ws.height = ss, ws.isReady = !0, ws.isCube = !0, ws.samples = 1, ws.generateMipMaps = !!Ts.generateMipMaps, ws.samplingMode = Ts.samplingMode, ws.type = Ts.type, this._internalTexturesCache.push(ws), fs
      }
      updateTextureSamplingMode(ss, Qs) {
        Qs.samplingMode = ss
      }
      createRawTexture(ss, Qs, fs, Ts, ws, Ds, Ks) {
        let ls = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          Fs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          vs = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const Us = new LQ.c(this, 3);
        return Us.baseWidth = Qs, Us.baseHeight = fs, Us.width = Qs, Us.height = fs, Us.format = Ts, Us.generateMipMaps = ws, Us.samplingMode = Ks, Us.invertY = Ds, Us._compression = ls, Us.type = Fs, Us._useSRGBBuffer = vs, this._doNotHandleContextLost || (Us._bufferView = ss), Us
      }
      updateRawTexture(ss, Qs, fs, Ts) {
        let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Ks = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        ss && (ss._bufferView = Qs, ss.format = fs, ss.invertY = Ts, ss._compression = ws, ss.type = Ds, ss._useSRGBBuffer = Ks)
      }
      bindFramebuffer(ss, Qs, fs, Ts, ws) {
        this._currentRenderTarget && this.unBindFramebuffer(this._currentRenderTarget), this._currentRenderTarget = ss, this._currentFramebuffer = null, this._cachedViewport && !ws && this.setViewport(this._cachedViewport, fs, Ts)
      }
      unBindFramebuffer(ss) {
        let Qs = arguments.length > 2 ? arguments[2] : void 0;
        this._currentRenderTarget = null, Qs && Qs(), this._currentFramebuffer = null
      }
      createDynamicVertexBuffer(ss) {
        const Qs = new Bf.b;
        return Qs.references = 1, Qs.gH = 1, Qs
      }
      updateDynamicTexture(ss, Qs, fs) {}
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
      updateDynamicIndexBuffer(ss, Qs) {}
      updateDynamicVertexBuffer(ss, Qs, fs, Ts) {}
      _bindTextureDirectly(ss, Qs) {
        return this._boundTexturesCache[this._activeChannel] !== Qs && (this._boundTexturesCache[this._activeChannel] = Qs, !0)
      }
      _bindTexture(ss, Qs) {
        ss < 0 || this._bindTextureDirectly(0, Qs)
      }
      _deleteBuffer(ss) {}
      releaseEffects() {}
      displayLoadingUI() {}
      hideLoadingUI() {}
      set loadingUIText(ss) {}
      flushFramebuffer() {}
      _uploadCompressedDataToTextureDirectly(ss, Qs, fs, Ts, ws) {}
      _uploadDataToTextureDirectly(ss, Qs) {}
      _uploadArrayBufferViewToTexture(ss, Qs) {}
      _uploadImageToTexture(ss, Qs) {}
    }
    fs(42434), fs(42478), fs(42428);
    async function nf(ss) {
      const Qs = ss.getInternalTexture();
      if (!Qs || 1 !== Qs.source) return null;
      if (Qs.invertY) {
        const Qs = ss.Rm()?.tO();
        if (!(Qs instanceof ef)) return null
      }
      const fs = Qs._buffer;
      let Ts, Ds = ss.mimeType;
      try {
        fs ? ArrayBuffer.isView(fs) ? Ts = fs.buffer.slice(fs.byteOffset, fs.byteOffset + fs.byteLength) : fs instanceof ArrayBuffer ? Ts = fs : fs instanceof Blob ? (Ts = await fs.arrayBuffer(), Ds = fs.type || Ds) : "string" === typeof fs ? (Ts = await ws.Tools.LoadFileAsync(fs), Ds = (0, Fs.c)(fs) || Ds) : "undefined" !== typeof HTMLImageElement && fs instanceof HTMLImageElement && (Ts = await ws.Tools.LoadFileAsync(fs.src), Ds = (0, Fs.c)(fs.src) || Ds) : (Ts = await ws.Tools.LoadFileAsync(Qs.url), Ds = (0, Fs.c)(Qs.url) || Ds)
      } catch {
        return null
      }
      if (Ts && !Ds && Qs.url) {
        const ss = Qs.url.match(/^data:([^;,]+)/);
        Ds = ss ? ss[1] : (0, Fs.c)(Qs.url)
      }
      return Ts && Ds ? {
        data: Ts,
        mimeType: Ds
      } : null
    }
    const Nf = 1e-6,
      Gf = new Ms.Color3(.04, .04, .04),
      jf = 1024,
      Cf = Ms.Color3.White(),
      kf = Ms.Color3.BlackReadOnly;

    function hf(ss) {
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

    function Zf(ss, Qs, fs) {
      if (Qs < Gf.r) return 0;
      const Ts = Gf.r,
        ws = ss * fs / (1 - Gf.r) + Qs - 2 * Gf.r,
        Ds = ws * ws - 4 * Ts * (Gf.r - Qs);
      return ns.Clamp((-ws + Math.sqrt(Ds)) / (2 * Ts), 0, 1)
    }

    function Lf(ss) {
      const Qs = ss.diffuseColor.toLinearSpace(ss.Rm().tO().useExactSrgbConversions).scale(.5),
        fs = ss.alpha,
        Ts = function(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new is.k(0, 1),
            fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new is.k(0, .1),
            Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new is.k(0, .1),
            ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new is.k(1300, .1);
          return function(ss, Qs, fs, Ts, ws) {
            return (1 - ss) * (1 - ss) * (1 - ss) * Qs + 3 * (1 - ss) * (1 - ss) * ss * fs + 3 * (1 - ss) * ss * ss * Ts + ss * ss * ss * ws
          }(Math.pow(ss / ws.x, .333333), Qs.y, fs.y, Ts.y, ws.y)
        }(ns.Clamp(ss.specularPower, 0, jf));
      return {
        baseColorFactor: [Qs.r, Qs.g, Qs.b, fs],
        metallicFactor: 0,
        roughnessFactor: Ts
      }
    }

    function df(ss, Qs) {
      Qs.needAlphaBlending() ? ss.alphaMode = "BLEND" : Qs.needAlphaTesting() && (ss.alphaMode = "MASK", ss.alphaCutoff = Qs.alphaCutOff)
    }

    function tf(ss, Qs, fs) {
      const Ts = new Uint8Array(ss * Qs * 4);
      for (let ws = 0; ws < Ts.length; ws += 4) Ts[ws] = Ts[ws + 1] = Ts[ws + 2] = Ts[ws + 3] = 255;
      return Gs.c.CreateRGBATexture(Ts, ss, Qs, fs)
    }

    function Jf(ss) {
      if (ss instanceof Uint8Array) {
        const Qs = ss.length,
          fs = new Float32Array(ss.length);
        for (let Ts = 0; Ts < Qs; ++Ts) fs[Ts] = ss[Ts] / 255;
        return fs
      }
      if (ss instanceof Float32Array) return ss;
      throw new Error("Unsupported pixel format!")
    }
    class rf {
      constructor(ss) {
        this._exporter = ss, this._textureMap = new Map, this._internalTextureToImage = {}
      }
      getTextureInfo(ss) {
        return ss ? this._textureMap.get(ss.uniqueId) ?? null : null
      }
      async exportStandardMaterialAsync(ss, Qs) {
        const fs = Lf(ss),
          Ts = {
            name: ss.name
          };
        if (null == ss.backFaceCulling || ss.backFaceCulling || (ss.twoSidedLighting || ws.Tools.Warn(ss.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), Ts.doubleSided = !0), Qs) {
          const Qs = [],
            ws = ss.diffuseTexture;
          ws && Qs.push(this.exportTextureAsync(ws).then((ss => {
            ss && (fs.baseColorTexture = ss)
          })));
          const Ds = ss.bumpTexture;
          Ds && Qs.push(this.exportTextureAsync(Ds).then((ss => {
            ss && (Ts.normalTexture = ss, 1 !== Ds.level && (Ts.normalTexture.scale = Ds.level))
          })));
          const Ks = ss.emissiveTexture;
          Ks && (Ts.emissiveFactor = [1, 1, 1], Qs.push(this.exportTextureAsync(Ks).then((ss => {
            ss && (Ts.emissiveTexture = ss)
          }))));
          const ls = ss.ambientTexture;
          ls && Qs.push(this.exportTextureAsync(ls).then((ss => {
            if (ss) {
              const Qs = {
                index: ss.index
              };
              Ts.occlusionTexture = Qs
            }
          }))), Qs.length > 0 && (this._exporter._materialNeedsUVsSet.add(ss), await Promise.all(Qs))
        }(ss.alpha < 1 || ss.opacityTexture) && (ss.alphaMode === Cs.b.ALPHA_COMBINE ? Ts.alphaMode = "BLEND" : ws.Tools.Warn(ss.name + ": glTF 2.0 does not support alpha mode: " + ss.alphaMode.toString())), ss.emissiveColor && !ss.emissiveColor.equalsWithEpsilon(kf, Nf) && (Ts.emissiveFactor = ss.emissiveColor.aDs()), Ts.pbrMetallicRoughness = fs, df(Ts, ss), await this._finishMaterialAsync(Ts, ss);
        const Ds = this._exporter._materials;
        return Ds.push(Ts), Ds.length - 1
      }
      async _finishMaterialAsync(ss, Qs) {
        const fs = await this._exporter._extensionsPostExportMaterialAdditionalTexturesAsync("exportMaterial", ss, Qs),
          Ts = [];
        for (const ws of fs) Ts.push(this.exportTextureAsync(ws));
        await Promise.all(Ts), await this._exporter._extensionsPostExportMaterialAsync("exportMaterial", ss, Qs)
      }
      _resizeTexturesToSameDimensions(ss, Qs, fs) {
        const Ts = ss ? ss.getSize() : {
            width: 0,
            height: 0
          },
          ws = Qs ? Qs.getSize() : {
            width: 0,
            height: 0
          };
        let Ds, Ks;
        return Ts.width < ws.width ? (Ds = ss && ss instanceof cs.b ? Ns.g.CreateResizedCopy(ss, ws.width, ws.height, !0) : tf(ws.width, ws.height, fs), Ks = Qs) : Ts.width > ws.width ? (Ks = Qs && Qs instanceof cs.b ? Ns.g.CreateResizedCopy(Qs, Ts.width, Ts.height, !0) : tf(Ts.width, Ts.height, fs), Ds = ss) : (Ds = ss, Ks = Qs), {
          texture1: Ds,
          texture2: Ks
        }
      }
      async _convertSpecularGlossinessTexturesToMetallicRoughnessAsync(ss, Qs, fs) {
        const Ts = new Array;
        if (!ss && !Qs) return await Promise.reject("diffuse and specular glossiness textures are not defined!");
        const ws = ss ? ss.Rm() : Qs ? Qs.Rm() : null;
        if (ws) {
          const Ds = this._resizeTexturesToSameDimensions(ss, Qs, ws),
            Ks = Ds.texture1?.getSize();
          let ls, Fs;
          const vs = Ks.width,
            Us = Ks.height,
            Hs = await Ds.texture1.readPixels(),
            as = await Ds.texture2.readPixels();
          if (!Hs) return await Promise.reject("Failed to retrieve pixels from diffuse texture!");
          if (ls = Jf(Hs), !as) return await Promise.reject("Failed to retrieve pixels from specular glossiness texture!");
          Fs = Jf(as);
          const Bs = Fs.byteLength,
            Os = new Uint8Array(Bs),
            As = new Uint8Array(Bs),
            ys = 4,
            es = new Ms.Color3(0, 0, 0);
          let ns = 0,
            Ns = 0;
          for (let ss = 0; ss < Us; ++ss)
            for (let Qs = 0; Qs < vs; ++Qs) {
              const Ts = (vs * ss + Qs) * ys,
                Ks = {
                  diffuseColor: new Ms.Color3(ls[Ts], ls[Ts + 1], ls[Ts + 2]).toLinearSpace(ws.tO().useExactSrgbConversions).multiply(fs.diffuseColor),
                  specularColor: new Ms.Color3(Fs[Ts], Fs[Ts + 1], Fs[Ts + 2]).toLinearSpace(ws.tO().useExactSrgbConversions).multiply(fs.specularColor),
                  glossiness: Fs[Ts + 3] * fs.glossiness
                },
                Us = this._convertSpecularGlossinessToMetallicRoughness(Ks);
              es.r = Math.max(es.r, Us.baseColor.r), es.g = Math.max(es.g, Us.baseColor.g), es.b = Math.max(es.b, Us.baseColor.b), ns = Math.max(ns, Us.metallic), Ns = Math.max(Ns, Us.roughness), As[Ts] = 255 * Us.baseColor.r, As[Ts + 1] = 255 * Us.baseColor.g, As[Ts + 2] = 255 * Us.baseColor.b, As[Ts + 3] = Ds.texture1.hasAlpha ? 255 * ls[Ts + 3] : 255, Os[Ts] = 0, Os[Ts + 1] = 255 * Us.roughness, Os[Ts + 2] = 255 * Us.metallic, Os[Ts + 3] = 255
            }
          const cs = {
            baseColor: es,
            metallic: ns,
            roughness: Ns
          };
          let Gs = !1,
            Cs = !1;
          for (let ss = 0; ss < Us; ++ss)
            for (let Qs = 0; Qs < vs; ++Qs) {
              const fs = (vs * ss + Qs) * ys;
              As[fs] /= cs.baseColor.r > Nf ? cs.baseColor.r : 1, As[fs + 1] /= cs.baseColor.g > Nf ? cs.baseColor.g : 1, As[fs + 2] /= cs.baseColor.b > Nf ? cs.baseColor.b : 1;
              const Ts = Ms.Color3.FromInts(As[fs], As[fs + 1], As[fs + 2]).toGammaSpace(ws.tO().useExactSrgbConversions);
              As[fs] = 255 * Ts.r, As[fs + 1] = 255 * Ts.g, As[fs + 2] = 255 * Ts.b, Ts.equalsWithEpsilon(Cf, Nf) || (Cs = !0), Os[fs + 1] /= cs.roughness > Nf ? cs.roughness : 1, Os[fs + 2] /= cs.metallic > Nf ? cs.metallic : 1;
              Ms.Color3.FromInts(255, Os[fs + 1], Os[fs + 2]).equalsWithEpsilon(Cf, Nf) || (Gs = !0)
            }
          return Gs && Ts.push((0, ks.EncodeImageAsync)(Os, vs, Us).then((ss => {
            cs.metallicRoughnessTextureData = ss
          }))), Cs && Ts.push((0, ks.EncodeImageAsync)(As, vs, Us).then((ss => {
            cs.baseColorTextureData = ss
          }))), await Promise.all(Ts).then((() => cs))
        }
        return await Promise.reject("_ConvertSpecularGlossinessTexturesToMetallicRoughness: Scene from textures is missing!")
      }
      _convertSpecularGlossinessToMetallicRoughness(ss) {
        const Qs = this._getPerceivedBrightness(ss.diffuseColor),
          fs = this._getPerceivedBrightness(ss.specularColor),
          Ts = 1 - this._getMaxComponent(ss.specularColor),
          ws = Zf(Qs, fs, Ts),
          Ds = ss.diffuseColor.scale(Ts / (1 - Gf.r) / Math.max(1 - ws, Nf)),
          Ks = ss.specularColor.subtract(Gf.scale(1 - ws)).scale(1 / Math.max(ws, Nf));
        let ls = Ms.Color3.Lerp(Ds, Ks, ws * ws);
        ls = ls.clampToRef(0, 1, ls);
        return {
          baseColor: ls,
          metallic: ws,
          roughness: 1 - ss.glossiness
        }
      }
      _getPerceivedBrightness(ss) {
        return Math.sqrt(.299 * ss.r * ss.r + .587 * ss.g * ss.g + .114 * ss.b * ss.b)
      }
      _getMaxComponent(ss) {
        return Math.max(ss.r, Math.max(ss.g, ss.b))
      }
      async _convertMetalRoughFactorsToMetallicRoughnessAsync(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs) {
        const vs = [],
          Us = {
            baseColor: ss,
            metallic: Qs,
            roughness: fs
          };
        if (Fs)
          if (Ks instanceof sf) {
            if (Ks.geometryOpacityTexture) {
              const ss = Ts && Ts.getInternalTexture() ? Ts.getInternalTexture().uniqueId : 0,
                Qs = Ks.geometryOpacityTexture && Ks.geometryOpacityTexture.getInternalTexture() ? Ks.geometryOpacityTexture.getInternalTexture().uniqueId : 0,
                fs = Number(`${ss}${Qs}`),
                ws = this._textureMap.get(fs);
              ws ? ls.baseColorTexture = ws : vs.push(Ff("baseColorOpacityTexture", Hf(Ts ? vf(Ts, 0) : Uf(1), Ts ? vf(Ts, 1) : Uf(1), Ts ? vf(Ts, 2) : Uf(1), vf(Ks.geometryOpacityTexture, 0)), Ks.Rm()).then((async ss => {
                const Qs = await this.exportTextureAsync(ss, fs);
                Qs && (ls.baseColorTexture = Qs)
              })))
            } else Ts && vs.push(this.exportTextureAsync(Ts).then((ss => {
              ss && (ls.baseColorTexture = ss)
            })));
            if (Ks._useMetallicFromMetallicTextureBlue && ws) vs.push(this.exportTextureAsync(ws).then((ss => {
              ss && (ls.metallicRoughnessTexture = ss)
            })));
            else if (Ds || ws) {
              const ss = ws && ws.getInternalTexture() ? ws.getInternalTexture().uniqueId : 0,
                Qs = Ds && Ds.getInternalTexture() ? Ds.getInternalTexture().uniqueId : 0,
                fs = Number(`${ss}${Qs}`),
                Ts = this._textureMap.get(fs);
              Ts ? ls.metallicRoughnessTexture = Ts : vs.push(Ff("MetalRoughTexture", Hf(Ks.ambientOcclusionTexture ? vf(Ks.ambientOcclusionTexture, 0) : Uf(1), Ds ? vf(Ds, 0) : Uf(1), ws ? vf(ws, 0) : Uf(1)), Ks.Rm()).then((async ss => {
                const Qs = await this.exportTextureAsync(ss, fs);
                Qs && (ls.metallicRoughnessTexture = Qs)
              })))
            }
          } else Ts && vs.push(this.exportTextureAsync(Ts).then((ss => {
            ss && (ls.baseColorTexture = ss)
          }))), ws && vs.push(this.exportTextureAsync(ws).then((ss => {
            ss && (ls.metallicRoughnessTexture = ss)
          })));
        return vs.length > 0 && (this._exporter._materialNeedsUVsSet.add(Ks), await Promise.all(vs)), Us
      }
      _getTextureSampler(ss) {
        const Qs = {};
        if (!ss || !(ss instanceof cs.b)) return Qs;
        const fs = this._getGLTFTextureWrapMode(ss.wrapU);
        10497 !== fs && (Qs.wrapS = fs);
        const Ts = this._getGLTFTextureWrapMode(ss.wrapV);
        switch (10497 !== Ts && (Qs.wrapT = Ts), ss.samplingMode) {
          case cs.b.LINEAR_LINEAR:
            Qs.magFilter = 9729, Qs.minFilter = 9729;
            break;
          case cs.b.LINEAR_NEAREST:
            Qs.magFilter = 9729, Qs.minFilter = 9728;
            break;
          case cs.b.NEAREST_LINEAR:
            Qs.magFilter = 9728, Qs.minFilter = 9729;
            break;
          case cs.b.NEAREST_LINEAR_MIPLINEAR:
            Qs.magFilter = 9728, Qs.minFilter = 9987;
            break;
          case cs.b.NEAREST_NEAREST:
            Qs.magFilter = 9728, Qs.minFilter = 9728;
            break;
          case cs.b.NEAREST_LINEAR_MIPNEAREST:
            Qs.magFilter = 9728, Qs.minFilter = 9985;
            break;
          case cs.b.LINEAR_NEAREST_MIPNEAREST:
            Qs.magFilter = 9729, Qs.minFilter = 9984;
            break;
          case cs.b.LINEAR_NEAREST_MIPLINEAR:
            Qs.magFilter = 9729, Qs.minFilter = 9986;
            break;
          case cs.b.NEAREST_NEAREST_MIPLINEAR:
            Qs.magFilter = 9728, Qs.minFilter = 9986;
            break;
          case cs.b.LINEAR_LINEAR_MIPLINEAR:
            Qs.magFilter = 9729, Qs.minFilter = 9987;
            break;
          case cs.b.LINEAR_LINEAR_MIPNEAREST:
            Qs.magFilter = 9729, Qs.minFilter = 9985;
            break;
          case cs.b.NEAREST_NEAREST_MIPNEAREST:
            Qs.magFilter = 9728, Qs.minFilter = 9984
        }
        return Qs
      }
      _getGLTFTextureWrapMode(ss) {
        switch (ss) {
          case cs.b.WRAP_ADDRESSMODE:
            return 10497;
          case cs.b.CLAMP_ADDRESSMODE:
            return 33071;
          case cs.b.MIRROR_ADDRESSMODE:
            return 33648;
          default:
            return ws.Tools.Error(`Unsupported Texture Wrap Mode ${ss}!`), 10497
        }
      }
      async _convertSpecGlossFactorsToMetallicRoughnessAsync(ss, Qs, fs) {
        const Ts = {
            diffuseColor: ss._albedoColor,
            specularColor: ss._reflectivityColor,
            glossiness: ss._microSurface
          },
          ws = ss._albedoTexture,
          Ds = ss._reflectivityTexture,
          Ks = ss._useMicroSurfaceFromReflectivityMapAlpha;
        if (Ds && !Ks) return await Promise.reject("_ConvertPBRMaterial: Glossiness values not included in the reflectivity texture are currently not supported");
        if ((ws || Ds) && fs) {
          this._exporter._materialNeedsUVsSet.add(ss);
          const fs = this._exportTextureSampler(ws || Ds),
            Ks = await this._convertSpecularGlossinessTexturesToMetallicRoughnessAsync(ws, Ds, Ts),
            ls = this._exporter._textures;
          if (Ks.baseColorTextureData) {
            const ss = await this._exportImageAsync(`baseColor${ls.length}`, Ks.baseColorTextureData);
            Qs.baseColorTexture = this._exportTextureInfo(ss, fs, ws?.coordinatesIndex)
          }
          if (Ks.metallicRoughnessTextureData) {
            const ss = await this._exportImageAsync(`metallicRoughness${ls.length}`, Ks.metallicRoughnessTextureData);
            Qs.metallicRoughnessTexture = this._exportTextureInfo(ss, fs, Ds?.coordinatesIndex)
          }
          return Ks
        }
        return this._convertSpecularGlossinessToMetallicRoughness(Ts)
      }
      async exportPBRMaterialAsync(ss, Qs) {
        const fs = {},
          Ts = {
            name: ss.name
          },
          ws = ss.isMetallicWorkflow();
        if (ws) {
          const Qs = ss._albedoColor,
            Ts = ss.alpha;
          Qs && (fs.baseColorFactor = [Qs.r, Qs.g, Qs.b, Ts])
        }
        const Ds = ws ? await this._convertMetalRoughFactorsToMetallicRoughnessAsync(ss._albedoColor, ss._metallic, ss._roughness, ss._albedoTexture, ss._metallicTexture, ss._metallicTexture, ss, fs, Qs) : await this._convertSpecGlossFactorsToMetallicRoughnessAsync(ss, fs, Qs);
        await this._setMetallicRoughnessPbrMaterialAsync(Ds, ss, Ts, fs, Qs), await this._finishMaterialAsync(Ts, ss);
        const Ks = this._exporter._materials;
        return Ks.push(Ts), Ks.length - 1
      }
      async _setMetallicRoughnessPbrMaterialAsync(ss, Qs, fs, Ts, Ds) {
        if (df(fs, Qs), ss.baseColor.equalsWithEpsilon(Cf, Nf) && ns.WithinEpsilon(Qs.alpha, 1, Nf) || (Ts.baseColorFactor = [ss.baseColor.r, ss.baseColor.g, ss.baseColor.b, Qs.alpha]), null != ss.metallic && 1 !== ss.metallic && (Ts.metallicFactor = ss.metallic), null != ss.roughness && 1 !== ss.roughness && (Ts.roughnessFactor = ss.roughness), null == Qs.backFaceCulling || Qs.backFaceCulling || (Qs._twoSidedLighting || ws.Tools.Warn(Qs.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), fs.doubleSided = !0), Ds) {
          const ss = [],
            ws = Qs instanceof CQ ? Qs._bumpTexture : Qs.geometryNormalTexture;
          ws && ss.push(this.exportTextureAsync(ws).then((ss => {
            ss && (fs.normalTexture = ss, 1 !== ws.level && (fs.normalTexture.scale = ws.level))
          })));
          const Ds = Qs instanceof CQ ? Qs._ambientTexture : Qs.ambientOcclusionTexture;
          Ds && ss.push(new Promise((async ss => {
            if (Qs instanceof sf && Ts.metallicRoughnessTexture) {
              const Qs = this._exportTextureSampler(Ds),
                fs = this._exporter._textures[Ts.metallicRoughnessTexture.index].source,
                ws = this._exportTextureInfo(fs, Qs, Ds.coordinatesIndex);
              return this._textureMap.set(Ds.uniqueId, ws), this._exporter._extensionsPostExportTextures("exporter", ws, Ds), ss(ws)
            }
            return ss(await this.exportTextureAsync(Ds))
          })).then((async ss => {
            if (ss) {
              const Ts = {
                index: ss.index,
                texCoord: ss.texCoord,
                extensions: ss.extensions
              };
              fs.occlusionTexture = Ts, Ts.strength = Qs instanceof CQ ? Qs._ambientTextureStrength : Qs.ambientOcclusionTexture.level
            }
          })));
          const Ks = Qs instanceof CQ ? Qs._emissiveTexture : Qs.emissionColorTexture;
          Ks && ss.push(this.exportTextureAsync(Ks).then((ss => {
            ss && (fs.emissiveTexture = ss)
          }))), ss.length > 0 && (this._exporter._materialNeedsUVsSet.add(Qs), await Promise.all(ss))
        }
        const Ks = Qs instanceof CQ ? Qs._emissiveColor : Qs.emissionColor;
        Ks.equalsWithEpsilon(kf, Nf) || (fs.emissiveFactor = Ks.aDs()), fs.pbrMetallicRoughness = Ts
      }
      async exportOpenPBRMaterialAsync(ss, Qs) {
        const fs = {},
          Ts = {
            name: ss.name
          },
          ws = ss.baseColor,
          Ds = ss.geometryOpacity;
        ws && (fs.baseColorFactor = [ws.r, ws.g, ws.b, Ds]);
        const Ks = await this._convertMetalRoughFactorsToMetallicRoughnessAsync(ss.baseColor, ss.baseMetalness, ss.specularRoughness, ss.baseColorTexture, ss.baseMetalnessTexture, ss.specularRoughnessTexture, ss, fs, Qs);
        await this._setMetallicRoughnessPbrMaterialAsync(Ks, ss, Ts, fs, Qs), await this._finishMaterialAsync(Ts, ss);
        const ls = this._exporter._materials;
        return ls.push(Ts), ls.length - 1
      }
      async exportTextureAsync(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          fs = this._textureMap.get(Qs ?? ss.uniqueId);
        if (fs) return fs;
        const Ts = this._exportTextureSampler(ss),
          ws = await this._exportTextureImageAsync(ss);
        return fs = this._exportTextureInfo(ws, Ts, ss.coordinatesIndex), this._textureMap.set(Qs ?? ss.uniqueId, fs), this._exporter._extensionsPostExportTextures("exporter", fs, ss), fs
      }
      async _exportTextureImageAsync(ss) {
        const Qs = ss.mimeType ?? "none",
          fs = this._internalTextureToImage,
          Ts = ss.getInternalTexture().uniqueId;
        fs[Ts] = fs[Ts] || {};
        let Ds = fs[Ts][Qs];
        return void 0 === Ds && (Ds = (async () => {
          const fs = await nf(ss);
          if (fs && hf(fs.mimeType) && ("none" === Qs || fs.mimeType === Qs)) return await this._exportImageAsync(ss.name, new Blob([fs.data], {
            type: fs.mimeType
          }));
          let Ts = "image/png";
          "none" !== Qs && (hf(Qs) ? Ts = Qs : (Ts = "image/png", ws.Tools.Warn(`Unsupported media type: ${Qs}. Exporting texture as PNG.`)));
          const Ds = ss.getSize(),
            Ks = await (0, Ns.c)(ss),
            ls = await (0, ks.EncodeImageAsync)(Ks, Ds.width, Ds.height, Ts);
          return await this._exportImageAsync(ss.name, ls)
        })(), fs[Ts][Qs] = Ds), await Ds
      }
      async _exportImageAsync(ss, Qs) {
        const fs = this._exporter._images;
        let Ts;
        if (this._exporter._shouldUseGlb) {
          Ts = {
            name: ss,
            mimeType: Qs.type,
            bufferView: void 0
          };
          const fs = await Qs.arrayBuffer(),
            ws = this._exporter._bufferManager.createBufferView(new Uint8Array(fs));
          this._exporter._bufferManager.setBufferView(Ts, ws)
        } else {
          const Ds = ss.replace(/\.\/|\/|\.\\|\\/g, "_"),
            Ks = function(ss) {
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
            }(Qs.type);
          let ls = Ds + Ks;
          fs.some((ss => ss.uri === ls)) && (ls = `${Ds}_${ws.Tools.RandomId()}${Ks}`), Ts = {
            name: ss,
            uri: ls
          }, this._exporter._imageData[ls] = Qs
        }
        return fs.push(Ts), fs.length - 1
      }
      _exportTextureInfo(ss, Qs, fs) {
        const Ts = this._exporter._textures;
        let ws = Ts.findIndex((fs => fs.sampler == Qs && fs.source === ss)); - 1 === ws && (ws = Ts.length, Ts.push({
          source: ss,
          sampler: Qs
        }));
        const Ds = {
          index: ws
        };
        return fs && (Ds.texCoord = fs), Ds
      }
      _exportTextureSampler(ss) {
        const Qs = this._getTextureSampler(ss),
          fs = this._exporter._samplers,
          Ts = fs.findIndex((ss => ss.minFilter === Qs.minFilter && ss.magFilter === Qs.magFilter && ss.wrapS === Qs.wrapS && ss.wrapT === Qs.wrapT));
        return -1 !== Ts ? Ts : (fs.push(Qs), fs.length - 1)
      }
    }
    var uf = fs(42466),
      If = fs(42587);
    (0, If.d)();
    var pf = fs(39054);
    const xf = Ts.Matrix.Compose(new Ts.rO(-1, 1, 1), Ts.Quaternion.Identity(), Ts.rO.Zero());

    function qf(ss, Qs) {
      if (!(ss instanceof Hs.e)) return !1;
      if (Qs) {
        if (!ss.getWorldMatrix().equalsWithEpsilon(Ts.Matrix.IdentityReadOnly, pf.e)) return !1
      } else {
        if (!ss.getWorldMatrix().multiplyToRef(xf, Ts.TmpVectors.Matrix[0]).equalsWithEpsilon(Ts.Matrix.IdentityReadOnly, pf.e)) return !1
      }
      return !(ss instanceof as.b && ss.geometry)
    }
    const mf = Ts.rO.ZeroReadOnly,
      Vf = Ts.Quaternion.Identity(),
      Ef = Ts.rO.OneReadOnly,
      zf = new Ts.rO(-1, 1, 1);

    function Yf(ss, Qs) {
      const {
        byteOffset: fs,
        byteStride: Ts,
        type: ws,
        normalized: Ds
      } = ss, Ks = ss.getSize(), ls = Qs.reduce(((ss, Qs) => Qs.getTotalVertices() > ss ? Qs.getTotalVertices() : ss), -Number.MAX_VALUE);
      return {
        byteOffset: fs,
        byteStride: Ts,
        componentCount: Ks,
        type: ws,
        count: ls * Ks,
        normalized: Ds,
        totalVertices: ls,
        kind: ss.getKind()
      }
    }

    function gf(ss) {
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

    function bf(ss) {
      switch (ss) {
        case Us.c.PositionKind:
        case Us.c.NormalKind:
        case Us.c.TangentKind:
        case Us.c.ColorKind:
        case Us.c.MatricesIndicesKind:
        case Us.c.MatricesIndicesExtraKind:
        case Us.c.MatricesWeightsKind:
        case Us.c.MatricesWeightsExtraKind:
        case Us.c.UVKind:
        case Us.c.UV2Kind:
        case Us.c.UV3Kind:
        case Us.c.UV4Kind:
        case Us.c.UV5Kind:
        case Us.c.UV6Kind:
          return !0
      }
      return !1
    }

    function Wf(ss) {
      const Qs = Math.sqrt(ss.x * ss.x + ss.y * ss.y + ss.z * ss.z);
      Qs > 0 && (ss.x /= Qs, ss.y /= Qs, ss.z /= Qs)
    }

    function Xf(ss) {
      return ss.x *= -1, ss
    }

    function Rf(ss) {
      if (ss.x * ss.x + ss.y * ss.y > .5) {
        const Qs = Math.abs(ss.x),
          fs = Math.abs(ss.y);
        if (Qs > fs) {
          const fs = Math.sign(ss.x);
          ss.x = Qs, ss.y *= -fs, ss.z *= -fs, ss.w *= fs
        } else {
          const Qs = Math.sign(ss.y);
          ss.x *= -Qs, ss.y = fs, ss.z *= Qs, ss.w *= -Qs
        }
      } else {
        const Qs = Math.abs(ss.z),
          fs = Math.abs(ss.w);
        if (Qs > fs) {
          const fs = Math.sign(ss.z);
          ss.x *= -fs, ss.y *= fs, ss.z = Qs, ss.w *= -fs
        } else {
          const Qs = Math.sign(ss.w);
          ss.x *= Qs, ss.y *= -Qs, ss.z *= -Qs, ss.w = fs
        }
      }
      return ss
    }

    function Pf(ss) {
      ss.WQs(-ss.z, ss.w, ss.x, -ss.y)
    }

    function of(ss, Qs) {
      const fs = Ts.rO.FromArrayToRef(Qs.translation || [0, 0, 0], 0, Ts.TmpVectors.rO[0]),
        ws = Ts.Quaternion.FromArrayToRef(Qs.rotation || [0, 0, 0, 1], 0, Ts.TmpVectors.Quaternion[0]),
        Ds = Ts.Matrix.ComposeToRef(Ef, ws, fs, Ts.TmpVectors.Matrix[0]),
        Ks = Ts.rO.FromArrayToRef(ss.translation || [0, 0, 0], 0, Ts.TmpVectors.rO[2]),
        ls = Ts.Quaternion.FromArrayToRef(ss.rotation || [0, 0, 0, 1], 0, Ts.TmpVectors.Quaternion[1]),
        Fs = Ts.Matrix.ComposeToRef(Ef, ls, Ks, Ts.TmpVectors.Matrix[1]);
      Ds.multiplyToRef(Fs, Fs), Fs.decompose(void 0, ws, fs), fs.equalsWithEpsilon(mf, pf.e) ? delete Qs.translation : Qs.translation = fs.aDs(), ws.equalsWithEpsilon(Vf, pf.e) ? delete Qs.rotation : Qs.rotation = ws.aDs(), Qs.scale && delete Qs.scale
    }

    function Sf(ss, Qs) {
      if (!(Qs instanceof Hs.e)) return !1;
      if (!(1 === Qs.getChildren().length && 0 === ss.getChildren().length && ss.parent === Qs)) return !1;
      const fs = ss.Rm(),
        Ts = ss instanceof If.f && !fs.useRightHandedSystem ? zf : Ef;
      return !!Qs.cH.equalsWithEpsilon(Ts, pf.e) || (Ls.e.Warn(`Cannot collapse node ${ss.name} into parent node ${Qs.name} with modified scaling.`), !1)
    }

    function sT(ss) {
      if (ss instanceof Array) {
        const Qs = new Float32Array(ss);
        return new Uint8Array(Qs.buffer, Qs.byteOffset, Qs.byteLength)
      }
      return ArrayBuffer.isView(ss) ? new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength) : new Uint8Array(ss)
    }

    function QT(ss, Qs) {
      for (const [fs, Ts] of Object.entries(ss)) {
        const ws = Qs[fs];
        (Array.isArray(Ts) && Array.isArray(ws) && fT(Ts, ws) || Ts === ws) && delete ss[fs]
      }
      return ss
    }

    function fT(ss, Qs) {
      return ss.length === Qs.length && ss.every(((ss, fs) => ss === Qs[fs]))
    }
    const TT = new Map([
      [Int8Array, (ss, Qs, fs) => ss.setInt8(Qs, fs)],
      [Uint8Array, (ss, Qs, fs) => ss.setUint8(Qs, fs)],
      [Uint8ClampedArray, (ss, Qs, fs) => ss.setUint8(Qs, fs)],
      [Int16Array, (ss, Qs, fs) => ss.setInt16(Qs, fs, !0)],
      [Uint16Array, (ss, Qs, fs) => ss.setUint16(Qs, fs, !0)],
      [Int32Array, (ss, Qs, fs) => ss.setInt32(Qs, fs, !0)],
      [Uint32Array, (ss, Qs, fs) => ss.setUint32(Qs, fs, !0)],
      [Float32Array, (ss, Qs, fs) => ss.setFloat32(Qs, fs, !0)],
      [Float64Array, (ss, Qs, fs) => ss.setFloat64(Qs, fs, !0)]
    ]);
    class wT {
      writeTypedArray(ss) {
        this._checkGrowBuffer(ss.byteLength);
        const Qs = TT.get(ss.constructor);
        for (let fs = 0; fs < ss.length; fs++) Qs(this._dataView, this._byteOffset, ss[fs]), this._byteOffset += ss.BYTES_PER_ELEMENT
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
        const Qs = this.byteOffset + ss;
        if (Qs > this._data.byteLength) {
          const ss = new Uint8Array(2 * Qs);
          ss.set(this._data), this._data = ss, this._dataView = new DataView(this._data.buffer)
        }
      }
    }

    function DT(ss) {
      return ss % 4 === 0 ? 4 : ss % 2 === 0 ? 2 : 1
    }
    class KT {
      constructor() {
        this._bufferViewToData = new Map, this._bufferViewToProperties = new Map, this._accessorToBufferView = new Map
      }
      generateBinary(ss) {
        let Qs = 0;
        this._bufferViewToData.forEach((ss => {
          Qs += ss.byteLength
        }));
        const fs = new wT(Qs),
          Ts = Array.from(this._bufferViewToData.keys()).sort(((ss, Qs) => DT(Qs.byteLength) - DT(ss.byteLength)));
        for (const ws of Ts) {
          ws.byteOffset = fs.byteOffset, ss.push(ws);
          const Qs = ss.length - 1,
            Ts = this.getPropertiesWithBufferView(ws);
          for (const ss of Ts) ss.bufferView = Qs;
          fs.writeTypedArray(this._bufferViewToData.get(ws)), this._bufferViewToData.delete(ws)
        }
        return fs.getOutputData()
      }
      createBufferView(ss, Qs) {
        const fs = {
          buffer: 0,
          byteOffset: void 0,
          byteLength: ss.byteLength,
          byteStride: Qs
        };
        return this._bufferViewToData.set(fs, ss), fs
      }
      createAccessor(ss, Qs, fs, Ts, ws, Ds, Ks) {
        this._verifyBufferView(ss);
        const ls = {
          bufferView: void 0,
          componentType: fs,
          count: Ts,
          type: Qs,
          min: Ds?.min,
          max: Ds?.max,
          normalized: Ks,
          byteOffset: ws
        };
        return this.setBufferView(ls, ss), this._accessorToBufferView.set(ls, ss), ls
      }
      setBufferView(ss, Qs) {
        this._verifyBufferView(Qs);
        this.getPropertiesWithBufferView(Qs).push(ss)
      }
      removeBufferView(ss) {
        const Qs = this.getPropertiesWithBufferView(ss);
        for (const fs of Qs) void 0 !== fs.bufferView && delete fs.bufferView;
        this._bufferViewToData.delete(ss), this._bufferViewToProperties.delete(ss), this._accessorToBufferView.forEach(((Qs, fs) => {
          Qs === ss && (void 0 !== fs.byteOffset && delete fs.byteOffset, this._accessorToBufferView.delete(fs))
        }))
      }
      getBufferView(ss) {
        const Qs = this._accessorToBufferView.get(ss);
        return this._verifyBufferView(Qs), Qs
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
    var lT = fs(42593);
    (0, lT.c)();
    var FT = fs(42842);
    (0, FT.f)();
    var vT = fs(42650),
      UT = fs(43321);
    (0, UT.f)();
    let HT = (() => {
      var ss;
      let Qs, fs, Ts = [],
        ws = [],
        Ds = [],
        Ks = [];
      return ss = class {
        get influence() {
          return this._influence
        }
        set influence(ss) {
          if (this._influence === ss) return;
          const Qs = this._influence;
          this._influence = ss, this.onInfluenceChanged.hasObservers() && this.onInfluenceChanged.notifyObservers(0 === Qs || 0 === ss)
        }
        get animationPropertiesOverride() {
          return !this._animationPropertiesOverride && this._scene ? this._scene.animationPropertiesOverride : this._animationPropertiesOverride
        }
        set animationPropertiesOverride(ss) {
          this._animationPropertiesOverride = ss
        }
        constructor(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            ls = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
          this.name = ss, this.animations = [], this._positions = null, this._normals = null, this._tangents = null, this._uvs = null, this._uv2s = null, this._colors = null, this._uniqueId = 0, this.onInfluenceChanged = new ff.e, this._onDataLayoutChanged = new ff.e, this.id = (0, hs.l)(this, Ts, void 0), this.morphTargetManager = ((0, hs.l)(this, ws), (0, hs.l)(this, Ds, null)), this._animationPropertiesOverride = ((0, hs.l)(this, Ks), null), this.id = ss, this.morphTargetManager = ls, this._scene = fs || As.c.LastCreatedScene, this.influence = Qs, this._scene && (this._uniqueId = this._scene.getUniqueId())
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
        wvs(ss) {
          const Qs = this.hasPositions;
          this._positions = ss, Qs !== this.hasPositions && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getPositions() {
          return this._positions
        }
        setNormals(ss) {
          const Qs = this.hasNormals;
          this._normals = ss, Qs !== this.hasNormals && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getNormals() {
          return this._normals
        }
        setTangents(ss) {
          const Qs = this.hasTangents;
          this._tangents = ss, Qs !== this.hasTangents && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getTangents() {
          return this._tangents
        }
        setUVs(ss) {
          const Qs = this.hasUVs;
          this._uvs = ss, Qs !== this.hasUVs && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUVs() {
          return this._uvs
        }
        setUV2s(ss) {
          const Qs = this.hasUV2s;
          this._uv2s = ss, Qs !== this.hasUV2s && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUV2s() {
          return this._uv2s
        }
        setColors(ss) {
          const Qs = this.hasColors;
          this._colors = ss, Qs !== this.hasColors && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getColors() {
          return this._colors
        }
        clone() {
          const Qs = kQ.e.Clone((() => new ss(this.name, this.influence, this._scene, this.morphTargetManager)), this);
          return Qs._positions = this._positions, Qs._normals = this._normals, Qs._tangents = this._tangents, Qs._uvs = this._uvs, Qs._uv2s = this._uv2s, Qs._colors = this._colors, Qs
        }
        serialize() {
          const ss = {};
          return ss.name = this.name, ss.influence = this.influence, null != this.id && (ss.id = this.id), ss.uniqueId = this.uniqueId, ss.positions = Array.prototype.slice.call(this.getPositions()), this.hasNormals && (ss.normals = Array.prototype.slice.call(this.getNormals())), this.hasTangents && (ss.tangents = Array.prototype.slice.call(this.getTangents())), this.hasUVs && (ss.uvs = Array.prototype.slice.call(this.getUVs())), this.hasUV2s && (ss.uv2s = Array.prototype.slice.call(this.getUV2s())), this.hasColors && (ss.colors = Array.prototype.slice.call(this.getColors())), kQ.e.AppendSerializedAnimations(this, ss), ss
        }
        getClassName() {
          return "MorphTarget"
        }
        static Parse(Qs, fs) {
          let Ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
          const ws = new ss(Qs.name, Qs.influence, fs, Ts);
          if (ws.wvs(Qs.positions), null != Qs.id && (ws.id = Qs.id), Qs.normals && ws.setNormals(Qs.normals), Qs.tangents && ws.setTangents(Qs.tangents), Qs.uvs && ws.setUVs(Qs.uvs), Qs.uv2s && ws.setUV2s(Qs.uv2s), Qs.colors && ws.setColors(Qs.colors), Qs.animations) {
            for (let ss = 0; ss < Qs.animations.length; ss++) {
              const fs = Qs.animations[ss],
                Ts = (0, zQ.d)("BABYLON.Animation");
              Ts && ws.animations.push(Ts.Parse(fs))
            }
            Qs.autoAnimate && fs && fs.beginAnimation(ws, Qs.autoAnimateFrom, Qs.autoAnimateTo, Qs.autoAnimateLoop, Qs.autoAnimateSpeed || 1)
          }
          return ws
        }
        static FromMesh(Qs, fs, Ts) {
          fs || (fs = Qs.name);
          const ws = new ss(fs, Ts, Qs.Rm(), Qs.morphTargetManager);
          return ws.wvs(Qs.getVerticesData(Vs.n.PositionKind)), Qs.isVerticesDataPresent(Vs.n.NormalKind) && ws.setNormals(Qs.getVerticesData(Vs.n.NormalKind)), Qs.isVerticesDataPresent(Vs.n.TangentKind) && ws.setTangents(Qs.getVerticesData(Vs.n.TangentKind)), Qs.isVerticesDataPresent(Vs.n.UVKind) && ws.setUVs(Qs.getVerticesData(Vs.n.UVKind)), Qs.isVerticesDataPresent(Vs.n.UV2Kind) && ws.setUV2s(Qs.getVerticesData(Vs.n.UV2Kind)), Qs.isVerticesDataPresent(Vs.n.ColorKind) && ws.setColors(Qs.getVerticesData(Vs.n.ColorKind)), ws
        }
      }, (() => {
        const ls = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Qs = [(0, Zs.J)()], fs = [(0, Zs.J)()], (0, hs.i)(null, null, Qs, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: ss => "id" in ss,
            get: ss => ss.id,
            set: (ss, Qs) => {
              ss.id = Qs
            }
          },
          metadata: ls
        }, Ts, ws), (0, hs.i)(null, null, fs, {
          kind: "field",
          name: "morphTargetManager",
          static: !1,
          private: !1,
          access: {
            has: ss => "morphTargetManager" in ss,
            get: ss => ss.morphTargetManager,
            set: (ss, Qs) => {
              ss.morphTargetManager = Qs
            }
          },
          metadata: ls
        }, Ds, Ks), ls && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ls
        })
      })(), ss
    })();
    var aT, BT = fs(43375),
      OT = fs(42644);
    ! function(ss) {
      ss[ss.INTANGENT = 0] = "INTANGENT", ss[ss.OUTTANGENT = 1] = "OUTTANGENT"
    }(aT || (aT = {}));
    class AT {
      static _IsTransformable(ss) {
        return ss && (ss instanceof Hs.e || ss instanceof lT.b || ss instanceof OT.c)
      }
      static _CreateNodeAnimation(ss, Qs, fs, Ts, Ds) {
        if (this._IsTransformable(ss)) {
          const Ks = [],
            ls = [],
            Fs = Qs.getKeys(),
            vs = AT._CalculateMinMaxKeyFrames(Fs),
            Us = AT._DeduceInterpolation(Fs, fs, Ts),
            Hs = Us.interpolationType,
            as = Us.shouldBakeAnimation;
          if (as ? AT._CreateBakedAnimation(ss, Qs, fs, vs.min, vs.max, Qs.framePerSecond, Ds, Ks, ls, vs, Ts) : "LINEAR" === Hs || "STEP" === Hs ? AT._CreateLinearOrStepAnimation(ss, Qs, fs, Ks, ls, Ts) : "CUBICSPLINE" === Hs ? AT._CreateCubicSplineAnimation(ss, Qs, fs, Ks, ls, Ts) : AT._CreateBakedAnimation(ss, Qs, fs, vs.min, vs.max, Qs.framePerSecond, Ds, Ks, ls, vs, Ts), Ks.length && ls.length) {
            return {
              inputs: Ks,
              outputs: ls,
              samplerInterpolation: Hs,
              inputsMin: as ? vs.min : ws.Tools.FloatRound(vs.min / Qs.framePerSecond),
              inputsMax: as ? vs.max : ws.Tools.FloatRound(vs.max / Qs.framePerSecond)
            }
          }
        }
        return null
      }
      static _DeduceAnimationInfo(ss) {
        let Qs = null,
          fs = "VEC3",
          Ts = !1;
        const Ds = ss.targetProperty.split(".");
        switch (Ds[0]) {
          case "cH":
            Qs = "scale";
            break;
          case "position":
            Qs = "translation";
            break;
          case "rotation":
            fs = "VEC4", Qs = "rotation";
            break;
          case "rotationQuaternion":
            fs = "VEC4", Ts = !0, Qs = "rotation";
            break;
          case "influence":
            fs = "SCALAR", Qs = "weights";
            break;
          default:
            ws.Tools.Error(`Unsupported animatable property ${Ds[0]}`)
        }
        return Qs ? {
          animationChannelTargetPath: Qs,
          dataAccessorType: fs,
          useQuaternion: Ts
        } : (ws.Tools.Error("animation channel target path and data accessor type could be deduced"), null)
      }
      static _CreateNodeAnimationFromNodeAnimations(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us) {
        let Hs;
        if (AT._IsTransformable(ss) && ss.animations)
          for (const as of ss.animations) {
            if (Us && !Us(as)) continue;
            const ws = AT._DeduceAnimationInfo(as);
            ws && (Hs = {
              name: as.name,
              samplers: [],
              channels: []
            }, AT._AddAnimation(`${as.name}`, as.hasRunningRuntimeAnimations ? Qs : Hs, ss, as, ws.dataAccessorType, ws.animationChannelTargetPath, Ts, Ds, Ks, ls, ws.useQuaternion, Fs, vs), Hs.samplers.length && Hs.channels.length && fs.push(Hs))
          }
      }
      static _CreateMorphTargetAnimationFromMorphTargetAnimations(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us) {
        let Hs;
        if (ss instanceof BT.d) {
          const ws = ss.morphTargetManager;
          if (ws)
            for (let as = 0; as < ws.numTargets; ++as) {
              const Bs = ws.getTarget(as);
              for (const Os of Bs.animations) {
                if (Us && !Us(Os)) continue;
                const Bs = new UT.c(`${Os.name}`, "influence", Os.framePerSecond, Os.dataType, Os.CD, Os.enableBlending),
                  As = [],
                  Ms = Os.getKeys();
                for (let ss = 0; ss < Ms.length; ++ss) {
                  const Qs = Ms[ss];
                  for (let ss = 0; ss < ws.numTargets; ++ss) ss == as ? As.push(Qs) : As.push({
                    frame: Qs.frame,
                    value: 0
                  })
                }
                Bs.setKeys(As, !0);
                const ys = AT._DeduceAnimationInfo(Bs);
                ys && (Hs = {
                  name: Bs.name,
                  samplers: [],
                  channels: []
                }, AT._AddAnimation(Os.name, Os.hasRunningRuntimeAnimations ? Qs : Hs, ss, Bs, ys.dataAccessorType, ys.animationChannelTargetPath, Ts, Ds, Ks, ls, ys.useQuaternion, Fs, vs, ws.numTargets), Hs.samplers.length && Hs.channels.length && fs.push(Hs))
              }
            }
        }
      }
      static _CreateNodeAndMorphAnimationFromAnimationGroups(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs) {
        let Us;
        if (ss.animationGroups) {
          const Hs = ss.animationGroups;
          for (const as of Hs) {
            const Hs = new Map,
              Bs = new Map,
              Os = new Set,
              As = as.to - as.from;
            Us = {
              name: as.name,
              channels: [],
              samplers: []
            };
            for (let Qs = 0; Qs < as.targetedAnimations.length; ++Qs) {
              const vs = as.targetedAnimations[Qs],
                As = vs.target,
                Ms = vs.animation;
              if (Fs && !Fs(Ms)) continue;
              const ys = ls.has(As);
              if (this._IsTransformable(As) || 1 === As.length && this._IsTransformable(As[0])) {
                const ss = AT._DeduceAnimationInfo(vs.animation);
                if (ss) {
                  const Qs = this._IsTransformable(As) ? As : this._IsTransformable(As[0]) ? As[0] : null;
                  Qs && AT._AddAnimation(`${Ms.name}`, Us, Qs, Ms, ss.dataAccessorType, ss.animationChannelTargetPath, fs, Ts, ws, Ds, ss.useQuaternion, Ks, ys)
                }
              } else if (As instanceof HT || 1 === As.length && As[0] instanceof HT) {
                if (AT._DeduceAnimationInfo(vs.animation)) {
                  const Qs = As instanceof HT ? As : As[0];
                  if (Qs) {
                    const fs = ss.morphTargetManagers.find((ss => {
                      for (let fs = 0; fs < ss.numTargets; ++fs)
                        if (ss.getTarget(fs) === Qs) return !0;
                      return !1
                    }));
                    if (fs) {
                      const Ts = ss.meshes.find((ss => ss.morphTargetManager === fs));
                      Ts && (Hs.has(Ts) || Hs.set(Ts, new Map), Hs.get(Ts)?.set(Qs, Ms), Os.add(Ts), Bs.set(Ts, Ms))
                    }
                  }
                }
              }
            }
            Os.forEach((ss => {
              const Qs = ss.morphTargetManager;
              let ls = null;
              const Fs = [],
                vs = Bs.get(ss).getKeys(),
                Os = vs.length;
              for (let fs = 0; fs < Os; ++fs)
                for (let Ts = 0; Ts < Qs.numTargets; ++Ts) {
                  const ws = Qs.getTarget(Ts),
                    Ds = Hs.get(ss);
                  if (Ds) {
                    const Qs = Ds.get(ws);
                    Qs ? (ls || (ls = new UT.c(`${as.name}_${ss.name}_MorphWeightAnimation`, "influence", Qs.framePerSecond, UT.c.ANIMATIONTYPE_FLOAT, Qs.CD, Qs.enableBlending)), Fs.push(Qs.getKeys()[fs])) : Fs.push({
                      frame: as.from + As / Os * fs,
                      value: ws.influence,
                      inTangent: vs[0].inTangent ? 0 : void 0,
                      outTangent: vs[0].outTangent ? 0 : void 0
                    })
                  }
                }
              ls.setKeys(Fs, !0);
              const Ms = AT._DeduceAnimationInfo(ls);
              Ms && AT._AddAnimation(`${as.name}_${ss.name}_MorphWeightAnimation`, Us, ss, ls, Ms.dataAccessorType, Ms.animationChannelTargetPath, fs, Ts, ws, Ds, Ms.useQuaternion, Ks, !1, Qs?.numTargets)
            })), Us.channels.length && Us.samplers.length && (vs?.set(as, Qs.length), Qs.push(Us))
          }
        }
      }
      static _AddAnimation(ss, Qs, fs, ws, Ds, Ks, ls, Fs, vs, Us, Hs, as, Bs, Os) {
        const As = AT._CreateNodeAnimation(fs, ws, Ks, Hs, as);
        let Ms, ys, es, ns, Ns, cs;
        if (As) {
          if (Os) {
            let ss, Qs = 0;
            const fs = [];
            for (; As.inputs.length > 0;) ss = As.inputs.shift(), Qs % Os == 0 && fs.push(ss), Qs++;
            As.inputs = fs
          }
          const ss = ls.get(fs),
            ws = new Float32Array(As.inputs);
          Ms = Fs.createBufferView(ws), ys = Fs.createAccessor(Ms, "SCALAR", 5126, As.inputs.length, void 0, {
            min: [As.inputsMin],
            max: [As.inputsMax]
          }), Us.push(ys), es = Us.length - 1;
          const vs = new Ts.Quaternion,
            Hs = new Ts.rO,
            as = new Ts.rO,
            Gs = fs instanceof lT.b,
            Cs = gf(Ds),
            ks = new Float32Array(As.outputs.length * Cs);
          As.outputs.forEach((function(ss, Qs) {
            let fs = ss;
            switch (Ks) {
              case "translation":
                Bs && (Ts.rO.FromArrayToRef(ss, 0, as), Xf(as), as.toArray(fs));
                break;
              case "rotation":
                4 === ss.length ? Ts.Quaternion.FromArrayToRef(ss, 0, vs) : (fs = new Array(4), Ts.rO.FromArrayToRef(ss, 0, Hs), Ts.Quaternion.FromEulerVectorToRef(Hs, vs)), Bs && (Rf(vs), Gs && Pf(vs)), vs.toArray(fs)
            }
            ks.set(fs, Qs * Cs)
          })), Ms = Fs.createBufferView(ks), ys = Fs.createAccessor(Ms, Ds, 5126, As.outputs.length), Us.push(ys), ns = Us.length - 1, Ns = {
            interpolation: As.samplerInterpolation,
            input: es,
            output: ns
          }, Qs.samplers.push(Ns), cs = {
            sampler: Qs.samplers.length - 1,
            target: {
              node: ss,
              path: Ks
            }
          }, Qs.channels.push(cs)
        }
      }
      static _CreateBakedAnimation(ss, Qs, fs, Ds, Ks, ls, Fs, vs, Us, Hs, as) {
        let Bs;
        const Os = Ts.Quaternion.Identity();
        let As, Ms, ys, es, ns, Ns = null,
          cs = null;
        Hs.min = ws.Tools.FloatRound(Ds / ls);
        const Gs = Qs.getKeys();
        for (let Ts = 0, Cs = Gs.length; Ts < Cs; ++Ts) {
          if (Ms = Gs[Ts], Ts + 1 < Cs)
            if (ys = Gs[Ts + 1], Ms.value.equals && Ms.value.equals(ys.value) || Ms.value === ys.value) {
              if (0 !== Ts) continue;
              ns = Ms.frame
            } else ns = ys.frame;
          else {
            if (es = Gs[Ts - 1], Ms.value.equals && Ms.value.equals(es.value) || Ms.value === es.value) continue;
            ns = Ks
          }
          if (ns)
            for (let Ts = Ms.frame; Ts <= ns; Ts += Fs) {
              if (As = ws.Tools.FloatRound(Ts / ls), As === Ns) continue;
              Ns = As, cs = As;
              const Ds = {
                key: 0,
                repeatCount: 0,
                CD: Qs.CD
              };
              Bs = Qs._interpolate(Ts, Ds), AT._SetInterpolatedValue(ss, Bs, As, Qs, fs, Os, vs, Us, as)
            }
        }
        cs && (Hs.max = cs)
      }
      static _ConvertFactorToVector3OrQuaternion(ss, Qs, fs, Ds, Ks) {
        const ls = AT._GetBasePositionRotationOrScale(Qs, Ds, Ks),
          Fs = fs.targetProperty.split("."),
          vs = Fs ? Fs[1] : "",
          Us = Ks ? Ts.Quaternion.FromArray(ls).normalize() : Ts.rO.FromArray(ls);
        switch (vs) {
          case "x":
          case "y":
          case "z":
            Us[vs] = ss;
            break;
          case "w":
            Us.w = ss;
            break;
          default:
            ws.Tools.Error(`glTFAnimation: Unsupported component name "${vs}"!`)
        }
        return Us
      }
      static _SetInterpolatedValue(ss, Qs, fs, ws, Ds, Ks, ls, Fs, vs) {
        let Us;
        ls.push(fs), "weights" !== Ds ? (ws.dataType === UT.c.ANIMATIONTYPE_FLOAT && (Qs = this._ConvertFactorToVector3OrQuaternion(Qs, ss, ws, Ds, vs)), "rotation" === Ds ? (vs ? Ks = Qs : (Us = Qs, Ts.Quaternion.RotationYawPitchRollToRef(Us.y, Us.x, Us.z, Ks)), Fs.push(Ks.aDs())) : (Us = Qs, Fs.push(Us.aDs()))) : Fs.push([Qs])
      }
      static _CreateLinearOrStepAnimation(ss, Qs, fs, Ts, ws, Ds) {
        for (const Ks of Qs.getKeys()) Ts.push(Ks.frame / Qs.framePerSecond), AT._AddKeyframeValue(Ks, Qs, ws, fs, ss, Ds)
      }
      static _CreateCubicSplineAnimation(ss, Qs, fs, Ts, ws, Ds) {
        Qs.getKeys().forEach((function(Ks) {
          Ts.push(Ks.frame / Qs.framePerSecond), AT._AddSplineTangent(aT.INTANGENT, ws, fs, "CUBICSPLINE", Ks, Ds), AT._AddKeyframeValue(Ks, Qs, ws, fs, ss, Ds), AT._AddSplineTangent(aT.OUTTANGENT, ws, fs, "CUBICSPLINE", Ks, Ds)
        }))
      }
      static _GetBasePositionRotationOrScale(ss, Qs, fs) {
        let ws;
        if ("rotation" === Qs)
          if (fs) {
            ws = (ss.rotationQuaternion ?? Ts.Quaternion.Identity()).aDs()
          } else {
            ws = (ss.rotation ?? Ts.rO.Zero()).aDs()
          }
        else if ("translation" === Qs) {
          ws = (ss.position ?? Ts.rO.Zero()).aDs()
        } else {
          ws = (ss.cH ?? Ts.rO.One()).aDs()
        }
        return ws
      }
      static _AddKeyframeValue(ss, Qs, fs, Ds, Ks, ls) {
        let Fs;
        const vs = Qs.dataType;
        if (vs === UT.c.ANIMATIONTYPE_VECTOR3) {
          let Qs = ss.value.aDs();
          if ("rotation" === Ds) {
            const ss = Ts.rO.FromArray(Qs);
            Qs = Ts.Quaternion.RotationYawPitchRoll(ss.y, ss.x, ss.z).aDs()
          }
          fs.push(Qs)
        } else if (vs === UT.c.ANIMATIONTYPE_FLOAT) {
          if ("weights" === Ds) fs.push([ss.value]);
          else if (Fs = this._ConvertFactorToVector3OrQuaternion(ss.value, Ks, Qs, Ds, ls), Fs) {
            if ("rotation" === Ds) {
              const ss = ls ? Fs : Ts.Quaternion.RotationYawPitchRoll(Fs.y, Fs.x, Fs.z).normalize();
              fs.push(ss.aDs())
            }
            fs.push(Fs.aDs())
          }
        } else vs === UT.c.ANIMATIONTYPE_QUATERNION ? fs.push(ss.value.normalize().aDs()) : ws.Tools.Error("glTFAnimation: Unsupported key frame values for animation!")
      }
      static _DeduceInterpolation(ss, Qs, fs) {
        let Ts, ws, Ds = !1;
        if ("rotation" === Qs && !fs) return {
          interpolationType: "LINEAR",
          shouldBakeAnimation: !0
        };
        for (let Ks = 0, ls = ss.length; Ks < ls; ++Ks)
          if (ws = ss[Ks], ws.inTangent || ws.outTangent)
            if (Ts) {
              if ("CUBICSPLINE" !== Ts) {
                Ts = "LINEAR", Ds = !0;
                break
              }
            } else Ts = "CUBICSPLINE";
        else if (Ts) {
          if ("CUBICSPLINE" === Ts || ws.interpolation && 1 === ws.interpolation && "STEP" !== Ts) {
            Ts = "LINEAR", Ds = !0;
            break
          }
        } else Ts = ws.interpolation && 1 === ws.interpolation ? "STEP" : "LINEAR";
        return Ts || (Ts = "LINEAR"), {
          interpolationType: Ts,
          shouldBakeAnimation: Ds
        }
      }
      static _AddSplineTangent(ss, Qs, fs, ws, Ds, Ks) {
        let ls;
        const Fs = ss === aT.INTANGENT ? Ds.inTangent : Ds.outTangent;
        if ("CUBICSPLINE" === ws) {
          if ("rotation" === fs)
            if (Fs)
              if (Ks) ls = Fs.aDs();
              else {
                const ss = Fs;
                ls = Ts.Quaternion.RotationYawPitchRoll(ss.y, ss.x, ss.z).aDs()
              }
          else ls = [0, 0, 0, 0];
          else ls = "weights" === fs ? Fs ? [Fs] : [0] : Fs ? Fs.aDs() : [0, 0, 0];
          Qs.push(ls)
        }
      }
      static _CalculateMinMaxKeyFrames(ss) {
        let Qs = 1 / 0,
          fs = -1 / 0;
        return ss.forEach((function(ss) {
          Qs = Math.min(Qs, ss.frame), fs = Math.max(fs, ss.frame)
        })), {
          min: Qs,
          max: fs
        }
      }
    }

    function MT(ss, Qs, fs, Ds, Ks, ls) {
      const Fs = {
          attributes: {},
          influence: ss.influence,
          name: ss.name
        },
        vs = Qs.geometry;
      if (!vs) return ws.Tools.Warn("Attempted to export morph target data from a mesh without geometry. This should not happen."), Fs;
      const Hs = ls ? -1 : 1,
        as = Ts.rO.Zero();
      let Bs, Os;
      if (ss.hasPositions) {
        const Ds = ss.getPositions(),
          ls = vs.getVerticesData(Us.c.PositionKind);
        if (ls) {
          const ss = new Float32Array(ls.length),
            Qs = [1 / 0, 1 / 0, 1 / 0],
            ws = [-1 / 0, -1 / 0, -1 / 0];
          Os = ls.length / 3, Bs = 0;
          for (let fs = Bs; fs < Os; ++fs) {
            const Ks = Ts.rO.FromArray(ls, 3 * fs);
            Ts.rO.FromArray(Ds, 3 * fs).subtractToRef(Ks, as), as.x *= Hs, Qs[0] = Math.min(Qs[0], as.x), ws[0] = Math.max(ws[0], as.x), Qs[1] = Math.min(Qs[1], as.y), ws[1] = Math.max(ws[1], as.y), Qs[2] = Math.min(Qs[2], as.z), ws[2] = Math.max(ws[2], as.z), ss[3 * fs] = as.x, ss[3 * fs + 1] = as.y, ss[3 * fs + 2] = as.z
          }
          const vs = fs.createBufferView(ss, 12),
            Us = fs.createAccessor(vs, "VEC3", 5126, Ds.length / 3, 0, {
              min: Qs,
              max: ws
            });
          Ks.push(Us), Fs.attributes.POSITION = Ks.length - 1
        } else ws.Tools.Warn(`Morph target positions for mesh ${Qs.name} were not exported. Mesh does not have position vertex data`)
      }
      if (ss.hasNormals) {
        const Ds = ss.getNormals(),
          ls = vs.getVerticesData(Us.c.NormalKind);
        if (ls) {
          const ss = new Float32Array(ls.length);
          Os = ls.length / 3, Bs = 0;
          for (let fs = Bs; fs < Os; ++fs) {
            const Qs = Ts.rO.FromArray(ls, 3 * fs).normalize();
            Ts.rO.FromArray(Ds, 3 * fs).normalize().subtractToRef(Qs, as), ss[3 * fs] = as.x * Hs, ss[3 * fs + 1] = as.y, ss[3 * fs + 2] = as.z
          }
          const Qs = fs.createBufferView(ss, 12),
            ws = fs.createAccessor(Qs, "VEC3", 5126, Ds.length / 3, 0);
          Ks.push(ws), Fs.attributes.NORMAL = Ks.length - 1
        } else ws.Tools.Warn(`Morph target normals for mesh ${Qs.name} were not exported. Mesh does not have normals vertex data`)
      }
      if (ss.hasTangents) {
        const Ds = ss.getTangents(),
          ls = vs.getVerticesData(Us.c.TangentKind);
        if (ls) {
          Os = ls.length / 4;
          const ss = new Float32Array(3 * Os);
          Bs = 0;
          for (let fs = Bs; fs < Os; ++fs) {
            const Qs = Ts.rO.FromArray(ls, 4 * fs);
            Wf(Qs);
            const ws = Ts.rO.FromArray(Ds, 3 * fs);
            Wf(ws), ws.subtractToRef(Qs, as), ss[3 * fs] = as.x * Hs, ss[3 * fs + 1] = as.y, ss[3 * fs + 2] = as.z
          }
          const Qs = fs.createBufferView(ss, 12),
            ws = fs.createAccessor(Qs, "VEC3", 5126, Os, 0);
          Ks.push(ws), Fs.attributes.TANGENT = Ks.length - 1
        } else ws.Tools.Warn(`Morph target tangents for mesh ${Qs.name} were not exported. Mesh does not have tangents vertex data`)
      }
      if (ss.hasColors) {
        const Ds = ss.getColors(),
          ls = vs.getVerticesData(Us.c.ColorKind),
          Hs = vs.getVertexBuffer(Us.c.ColorKind);
        if (ls && Hs) {
          const ss = Hs.getSize();
          Os = ls.length / ss;
          const Qs = new Float32Array(Os * ss);
          Bs = 0;
          for (let fs = Bs; fs < Os; ++fs)
            if (3 === ss) {
              const ws = Ts.rO.FromArray(ls, fs * ss);
              Ts.rO.FromArray(Ds, fs * ss).subtractToRef(ws, as), Qs[3 * fs] = as.x, Qs[3 * fs + 1] = as.y, Qs[3 * fs + 2] = as.z
            } else if (4 === ss) {
            const ws = new Ts.Vector4,
              Ks = Ts.Vector4.FromArray(ls, fs * ss);
            Ts.Vector4.FromArray(Ds, fs * ss).subtractToRef(Ks, ws), Qs[4 * fs] = ws.x, Qs[4 * fs + 1] = ws.y, Qs[4 * fs + 2] = ws.z, Qs[4 * fs + 3] = ws.w
          } else ws.Tools.Warn(`Unsupported number of components for color attribute: ${ss}`);
          const vs = fs.createBufferView(Qs, 4 * ss),
            Us = fs.createAccessor(vs, 3 === ss ? "VEC3" : "VEC4", 5126, Os, 0);
          Ks.push(Us), Fs.attributes.COLOR_0 = Ks.length - 1
        } else ws.Tools.Warn(`Morph target colors for mesh ${Qs.name} were not exported. Mesh does not have colors vertex data`)
      }
      return Fs
    }
    var yT = fs(54414);
    class eT {}
    eT.DEFAULT_COLOR = Ws.d.White(), eT.DEFAULT_WIDTH_ATTENUATED = 1, eT.DEFAULT_WIDTH = .1;
    var nT = fs(43314);
    class NT {
      constructor(ss) {
        this._paths = [], this._tempPaths = [], this._holes = [], this._resolution = ss
      }
      moveTo(ss, Qs) {
        this._currentPath = new nT.f(ss, Qs), this._tempPaths.push(this._currentPath)
      }
      lineTo(ss, Qs) {
        this._currentPath.addLineTo(ss, Qs)
      }
      quadraticCurveTo(ss, Qs, fs, Ts) {
        this._currentPath.addQuadraticCurveTo(ss, Qs, fs, Ts, this._resolution)
      }
      bezierCurveTo(ss, Qs, fs, Ts, ws, Ds) {
        this._currentPath.addBezierCurveTo(ss, Qs, fs, Ts, ws, Ds, this._resolution)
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

    function cT(ss, Qs, fs, Ts, ws, Ds) {
      const Ks = Ds.glyphs[ss] || Ds.glyphs["?"];
      if (!Ks) return null;
      const ls = new NT(ws);
      if (Ks.o) {
        const ss = Ks.o.split(" ");
        for (let ws = 0, Ds = ss.length; ws < Ds;) {
          switch (ss[ws++]) {
            case "m": {
              const Ds = parseInt(ss[ws++]) * Qs + fs,
                Ks = parseInt(ss[ws++]) * Qs + Ts;
              ls.moveTo(Ds, Ks);
              break
            }
            case "l": {
              const Ds = parseInt(ss[ws++]) * Qs + fs,
                Ks = parseInt(ss[ws++]) * Qs + Ts;
              ls.lineTo(Ds, Ks);
              break
            }
            case "q": {
              const Ds = parseInt(ss[ws++]) * Qs + fs,
                Ks = parseInt(ss[ws++]) * Qs + Ts,
                Fs = parseInt(ss[ws++]) * Qs + fs,
                vs = parseInt(ss[ws++]) * Qs + Ts;
              ls.quadraticCurveTo(Fs, vs, Ds, Ks);
              break
            }
            case "b": {
              const Ds = parseInt(ss[ws++]) * Qs + fs,
                Ks = parseInt(ss[ws++]) * Qs + Ts,
                Fs = parseInt(ss[ws++]) * Qs + fs,
                vs = parseInt(ss[ws++]) * Qs + Ts,
                Us = parseInt(ss[ws++]) * Qs + fs,
                Hs = parseInt(ss[ws++]) * Qs + Ts;
              ls.bezierCurveTo(Fs, vs, Us, Hs, Ds, Ks);
              break
            }
          }
        }
      }
      return ls.extractHoles(), {
        offsetX: Ks.ha * Qs,
        shapePath: ls
      }
    }

    function GT(ss, Qs, fs, Ts) {
      const ws = Array.from(ss),
        Ds = Qs / Ts.resolution,
        Ks = (Ts.boundingBox.yMax - Ts.boundingBox.yMin + Ts.underlineThickness) * Ds,
        ls = [];
      let Fs = 0,
        vs = 0;
      for (let Us = 0; Us < ws.length; Us++) {
        const ss = ws[Us];
        if ("\n" === ss) Fs = 0, vs -= Ks;
        else {
          const Qs = cT(ss, Ds, Fs, vs, fs, Ts);
          Qs && (Fs += Qs.offsetX, ls.push(Qs.shapePath))
        }
      }
      return ls
    }
    class jT {
      static ConvertPoints(ss, Qs) {
        if (ss.length && Array.isArray(ss) && "number" === typeof ss[0]) return [ss];
        if (ss.length && Array.isArray(ss[0]) && "number" === typeof ss[0][0]) return ss;
        if (ss.length && !Array.isArray(ss[0]) && ss[0] instanceof is.m) {
          const Qs = [];
          for (let fs = 0; fs < ss.length; fs++) {
            const Ts = ss[fs];
            Qs.push(Ts.x, Ts.y, Ts.z)
          }
          return [Qs]
        }
        if (ss.length > 0 && Array.isArray(ss[0]) && ss[0].length > 0 && ss[0][0] instanceof is.m) {
          const Qs = [],
            fs = ss;
          for (const ss of fs) Qs.push(ss.flatMap((ss => [ss.x, ss.y, ss.z])));
          return Qs
        }
        if (ss instanceof Float32Array) {
          if (Qs?.floatArrayStride) {
            const fs = [],
              Ts = 3 * Qs.floatArrayStride;
            for (let Qs = 0; Qs < ss.length; Qs += Ts) {
              const ws = new Array(Ts);
              for (let fs = 0; fs < Ts; fs++) ws[fs] = ss[Qs + fs];
              fs.push(ws)
            }
            return fs
          }
          return [Array.from(ss)]
        }
        if (ss.length && ss[0] instanceof Float32Array) {
          const Qs = [];
          for (const fs of ss) Qs.push(Array.from(fs));
          return Qs
        }
        return []
      }
      static OmitZeroLengthPredicate(ss, Qs, fs) {
        const Ts = [];
        return Qs.subtract(ss).lengthSquared() > 0 && Ts.push([ss, Qs]), fs.subtract(Qs).lengthSquared() > 0 && Ts.push([Qs, fs]), ss.subtract(fs).lengthSquared() > 0 && Ts.push([fs, ss]), 0 === Ts.length ? null : Ts
      }
      static OmitDuplicatesPredicate(ss, Qs, fs, Ts) {
        const ws = [];
        return jT._SearchInPoints(ss, Qs, Ts) || ws.push([ss, Qs]), jT._SearchInPoints(Qs, fs, Ts) || ws.push([Qs, fs]), jT._SearchInPoints(fs, ss, Ts) || ws.push([fs, ss]), 0 === ws.length ? null : ws
      }
      static _SearchInPoints(ss, Qs, fs) {
        for (const Ts of fs)
          for (let fs = 0; fs < Ts.length; fs++)
            if (Ts[fs]?.equals(ss) && (Ts[fs + 1]?.equals(Qs) || Ts[fs - 1]?.equals(Qs))) return !0;
        return !1
      }
      static MeshesToLines(ss, Qs) {
        const fs = [];
        for (let Ts = 0; Ts < ss.length; Ts++) {
          const ws = ss[Ts],
            Ds = ws.getVerticesData(Vs.n.PositionKind),
            Ks = ws.BDs();
          if (Ds && Ks)
            for (let ss = 0, ls = 0; ss < Ks.length; ss++) {
              const Fs = 3 * Ks[ls++],
                vs = 3 * Ks[ls++],
                Us = 3 * Ks[ls++],
                Hs = new is.m(Ds[Fs], Ds[Fs + 1], Ds[Fs + 2]),
                as = new is.m(Ds[vs], Ds[vs + 1], Ds[vs + 2]),
                Bs = new is.m(Ds[Us], Ds[Us + 1], Ds[Us + 2]);
              if (Qs) {
                const ls = Qs(Hs, as, Bs, fs, ss, Fs, ws, Ts, Ds, Ks);
                if (ls)
                  for (const ss of ls) fs.push(ss)
              } else fs.push([Hs, as], [as, Bs], [Bs, Hs])
            }
        }
        return fs
      }
      static ToVector3Array(ss) {
        if (Array.isArray(ss[0])) {
          const Qs = [],
            fs = ss;
          for (const ss of fs) {
            const fs = [];
            for (let Qs = 0; Qs < ss.length; Qs += 3) fs.push(new is.m(ss[Qs], ss[Qs + 1], ss[Qs + 2]));
            Qs.push(fs)
          }
          return Qs
        }
        const Qs = ss,
          fs = [];
        for (let Ts = 0; Ts < Qs.length; Ts += 3) fs.push(new is.m(Qs[Ts], Qs[Ts + 1], Qs[Ts + 2]));
        return fs
      }
      static ToNumberArray(ss) {
        return ss.flatMap((ss => [ss.x, ss.y, ss.z]))
      }
      static GetPointsCountInfo(ss) {
        const Qs = new Array(ss.length);
        let fs = 0;
        for (let Ts = ss.length; Ts--;) Qs[Ts] = ss[Ts].length / 3, fs += Qs[Ts];
        return {
          total: fs,
          counts: Qs
        }
      }
      static GetLineLength(ss) {
        if (0 === ss.length) return 0;
        let Qs;
        Qs = "number" === typeof ss[0] ? jT.ToVector3Array(ss) : ss;
        const fs = is.i.rO[0];
        let Ts = 0;
        for (let ws = 0; ws < Qs.length - 1; ws++) {
          const ss = Qs[ws];
          Ts += Qs[ws + 1].subtractToRef(ss, fs).length()
        }
        return Ts
      }
      static GetLineLengthArray(ss, Qs) {
        const fs = Qs ? new Float32Array(Qs, 0, ss.length / 3) : new Float32Array(ss.length / 3);
        let Ts = 0;
        for (let ws = 0, Ds = ss.length / 3 - 1; ws < Ds; ws++) {
          let Qs = ss[3 * ws + 0],
            Ds = ss[3 * ws + 1],
            Ks = ss[3 * ws + 2];
          Qs -= ss[3 * ws + 3], Ds -= ss[3 * ws + 4], Ks -= ss[3 * ws + 5];
          Ts += Math.sqrt(Qs * Qs + Ds * Ds + Ks * Ks), fs[ws + 1] = Ts
        }
        return fs
      }
      static SegmentizeSegmentByCount(ss, Qs, fs) {
        const Ts = [],
          ws = Qs.subtract(ss),
          Ds = is.i.rO[0];
        Ds.yQs(fs);
        const Ks = is.i.rO[1];
        ws.divideToRef(Ds, Ks);
        let ls = ss.clone();
        Ts.push(ls);
        for (let Fs = 0; Fs < fs; Fs++) ls = ls.clone(), Ts.push(ls.addInPlace(Ks));
        return Ts
      }
      static SegmentizeLineBySegmentLength(ss, Qs) {
        const fs = ss[0] instanceof is.m ? jT.GetLineSegments(ss) : "number" === typeof ss[0] ? jT.GetLineSegments(jT.ToVector3Array(ss)) : ss,
          Ts = [];
        for (const ws of fs)
          if (ws.length > Qs) {
            const ss = jT.SegmentizeSegmentByCount(ws.point1, ws.point2, Math.ceil(ws.length / Qs));
            for (const Qs of ss) Ts.push(Qs)
          } else Ts.push(ws.point1), Ts.push(ws.point2);
        return Ts
      }
      static SegmentizeLineBySegmentCount(ss, Qs) {
        const fs = "number" === typeof ss[0] ? jT.ToVector3Array(ss) : ss,
          Ts = jT.GetLineLength(fs) / Qs;
        return jT.SegmentizeLineBySegmentLength(fs, Ts)
      }
      static GetLineSegments(ss) {
        const Qs = [];
        for (let fs = 0; fs < ss.length - 1; fs++) {
          const Ts = ss[fs],
            ws = ss[fs + 1],
            Ds = ws.subtract(Ts).length();
          Qs.push({
            point1: Ts,
            point2: ws,
            length: Ds
          })
        }
        return Qs
      }
      static GetMinMaxSegmentLength(ss) {
        const Qs = jT.GetLineSegments(ss).sort((ss => ss.length));
        return {
          min: Qs[0].length,
          max: Qs[Qs.length - 1].length
        }
      }
      static GetPositionOnLineByVisibility(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const ws = Qs * fs;
        let Ds = 0,
          Ks = 0;
        const ls = ss.length;
        for (let vs = 0; vs < ls; vs++) {
          if (ws <= Ds + ss[vs].length) {
            Ks = vs;
            break
          }
          Ds += ss[vs].length
        }
        const Fs = (ws - Ds) / ss[Ks].length;
        return ss[Ks].point2.subtractToRef(ss[Ks].point1, is.i.rO[0]), is.i.rO[0].scaleToRef(Fs, is.i.rO[1]), Ts || is.i.rO[1].addInPlace(ss[Ks].point1), is.i.rO[1].clone()
      }
      static GetCircleLinePoints(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss,
          ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2 * Math.PI / Qs;
        const Ds = [];
        for (let Ks = 0; Ks <= Qs; Ks++) Ds.push(new is.m(Math.cos(Ks * ws) * ss, Math.sin(Ks * ws) * Ts, fs));
        return Ds
      }
      static GetBezierLinePoints(ss, Qs, fs, Ts) {
        return nT.c.CreateQuadraticBezier(ss, Qs, fs, Ts).getPoints().flatMap((ss => [ss.x, ss.y, ss.z]))
      }
      static GetArrowCap(ss, Qs, fs, Ts, ws) {
        let Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Ks = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        return {
          points: [ss.clone(), ss.add(Qs.multiplyByFloats(fs, fs, fs))],
          widths: [Ts, ws, Ds, Ks]
        }
      }
      static GetPointsFromText(ss, Qs, fs, Ts) {
        let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          Ds = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        const Ks = [],
          ls = GT(ss, Qs, fs, Ts);
        for (const Fs of ls) {
          for (const ss of Fs.paths) {
            const Qs = [],
              fs = ss.getPoints();
            for (const ss of fs) Qs.push(ss.x, ss.y, ws);
            Ks.push(Qs)
          }
          if (Ds)
            for (const ss of Fs.holes) {
              const Qs = [],
                fs = ss.getPoints();
              for (const ss of fs) Qs.push(ss.x, ss.y, ws);
              Ks.push(Qs)
            }
        }
        return Ks
      }
      static Color3toRGBAUint8(ss) {
        const Qs = new Uint8Array(4 * ss.length);
        for (let fs = 0, Ts = 0; fs < ss.length; fs++) Qs[Ts++] = 255 * ss[fs].r, Qs[Ts++] = 255 * ss[fs].g, Qs[Ts++] = 255 * ss[fs].b, Qs[Ts++] = 255;
        return Qs
      }
      static CreateColorsTexture(ss, Qs, fs, Ts) {
        const ws = Ts.tO().getCaps().maxTextureSize ?? 1,
          Ds = Qs.length > ws ? ws : Qs.length,
          Ks = Math.ceil(Qs.length / ws);
        Ks > 1 && (Qs = [...Qs, ...Array(Ds * Ks - Qs.length).fill(Qs[0])]);
        const ls = jT.Color3toRGBAUint8(Qs),
          Fs = new Gs.c(ls, Ds, Ks, af.b.TEXTUREFORMAT_RGBA, Ts, !1, !0, fs);
        return Fs.name = ss, Fs
      }
      static PrepareEmptyColorsTexture(ss) {
        if (!eT.EmptyColorsTexture) {
          const Qs = new Uint8Array(4);
          eT.EmptyColorsTexture = new Gs.c(Qs, 1, 1, af.b.TEXTUREFORMAT_RGBA, ss, !1, !1, Gs.c.NEAREST_NEAREST), eT.EmptyColorsTexture.name = "grlEmptyColorsTexture", eT.EmptyColorsTexture.sV.addOnce((() => {
            eT.EmptyColorsTexture = null
          }))
        }
        return eT.EmptyColorsTexture
      }
      static DisposeEmptyColorsTexture() {
        eT.EmptyColorsTexture?.dispose(), eT.EmptyColorsTexture = null
      }
      static BooleanToNumber(ss) {
        return ss ? 1 : 0
      }
    }
    class CT extends Es.c {
      constructor() {
        super(...arguments), this.GREASED_LINE_HAS_COLOR = !1, this.GREASED_LINE_SIZE_ATTENUATION = !1, this.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = !1, this.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = !1, this.GREASED_LINE_CAMERA_FACING = !0, this.GREASED_LINE_USE_OFFSETS = !1
      }
    }
    class kT extends zs.b {
      isCompatible(ss) {
        return !0
      }
      constructor(ss, Qs, fs) {
        fs = fs || {
          color: eT.DEFAULT_COLOR
        };
        const Ts = new CT;
        Ts.GREASED_LINE_HAS_COLOR = !!fs.color && !fs.useColors, Ts.GREASED_LINE_SIZE_ATTENUATION = fs.sizeAttenuation ?? !1, Ts.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === fs.colorDistributionType, Ts.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = (Qs ?? ss.Rm()).useRightHandedSystem, Ts.GREASED_LINE_CAMERA_FACING = fs.cameraFacing ?? !0, super(ss, kT.GREASED_LINE_MATERIAL_NAME, 200, Ts, !0, !0), this.colorsTexture = null, this._forceGLSL = !1, this._forceGLSL = fs?.forceGLSL || kT.ForceGLSL, this._scene = Qs ?? ss.Rm(), this._engine = this._scene.tO(), this._cameraFacing = fs.cameraFacing ?? !0, this.visibility = fs.visibility ?? 1, this.useDash = fs.useDash ?? !1, this.dashRatio = fs.dashRatio ?? .5, this.dashOffset = fs.dashOffset ?? 0, this.width = fs.width ? fs.width : fs.sizeAttenuation ? eT.DEFAULT_WIDTH_ATTENUATED : eT.DEFAULT_WIDTH, this._sizeAttenuation = fs.sizeAttenuation ?? !1, this.colorMode = fs.colorMode ?? 0, this._color = fs.color ?? null, this.useColors = fs.useColors ?? !1, this._colorsDistributionType = fs.colorDistributionType ?? 0, this.colorsSampling = fs.colorsSampling ?? Gs.c.NEAREST_NEAREST, this._colors = fs.colors ?? null, this.dashCount = fs.dashCount ?? 1, this.resolution = fs.resolution ?? new is.k(this._engine.getRenderWidth(), this._engine.getRenderHeight()), fs.colorsTexture ? this.colorsTexture = fs.colorsTexture : this._colors ? this.colorsTexture = jT.CreateColorsTexture(`${ss.name}-colors-texture`, this._colors, this.colorsSampling, this._scene) : (this._color = this._color ?? eT.DEFAULT_COLOR, jT.PrepareEmptyColorsTexture(this._scene)), this._engine.sV.add((() => {
          jT.DisposeEmptyColorsTexture()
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
        const Qs = [{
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
        return this._cameraFacing && Qs.push({
          name: "grl_projection",
          size: 16,
          type: "mat4"
        }, {
          name: "grl_aspect_resolution_lineWidth",
          size: 4,
          type: "vec4"
        }), 1 === ss && Qs.push({
          name: "viewProjection",
          size: 16,
          type: "mat4"
        }), {
          ubo: Qs,
          vertex: this._cameraFacing && this._isGLSL(ss) ? "\n                    uniform vec4 grl_aspect_resolution_lineWidth;\n                    uniform mat4 grl_projection;\n    " : "",
          fragment: this._isGLSL(ss) ? "\n                    uniform vec4 grl_dashOptions;\n                    uniform vec2 grl_textureSize;\n                    uniform vec4 grl_colorMode_visibility_colorsWidth_useColors;\n                    uniform vec3 grl_singleColor;\n    " : ""
        }
      }
      get isEnabled() {
        return !0
      }
      bindForSubMesh(ss) {
        if (this._cameraFacing) {
          ss.JQs("grl_projection", this._scene.getProjectionMatrix()), this._isGLSL(this._material.shaderLanguage) || ss.JQs("viewProjection", this._scene.getTransformMatrix());
          const Qs = is.i.Vector4[0];
          Qs.x = this._aspect, Qs.y = this._resolution.x, Qs.z = this._resolution.y, Qs.w = this.width, ss.updateVector4("grl_aspect_resolution_lineWidth", Qs)
        }
        const Qs = is.i.Vector4[0];
        Qs.x = jT.BooleanToNumber(this.useDash), Qs.y = this._dashArray, Qs.z = this.dashOffset, Qs.w = this.dashRatio, ss.updateVector4("grl_dashOptions", Qs);
        const fs = is.i.Vector4[1];
        fs.x = this.colorMode, fs.y = this.visibility, fs.z = this.colorsTexture ? this.colorsTexture.getSize().width : 0, fs.w = jT.BooleanToNumber(this.useColors), ss.updateVector4("grl_colorMode_visibility_colorsWidth_useColors", fs), this._color && ss.updateColor3("grl_singleColor", this._color);
        const Ts = this.colorsTexture ?? eT.EmptyColorsTexture;
        ss.setTexture("grl_colors", Ts), ss.updateFloat2("grl_textureSize", Ts?.getSize().width ?? 1, Ts?.getSize().height ?? 1)
      }
      prepareDefines(ss, Qs, fs) {
        ss.GREASED_LINE_HAS_COLOR = !!this.color && !this.useColors, ss.GREASED_LINE_SIZE_ATTENUATION = this._sizeAttenuation, ss.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === this._colorsDistributionType, ss.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = Qs.useRightHandedSystem, ss.GREASED_LINE_CAMERA_FACING = this._cameraFacing, ss.GREASED_LINE_USE_OFFSETS = !!fs.offsets
      }
      getClassName() {
        return kT.GREASED_LINE_MATERIAL_NAME
      }
      getCustomCode(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._isGLSL(Qs) ? function(ss, Qs) {
          if ("vertex" === ss) {
            const ss = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute float grl_widths;\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute vec3 grl_offsets;\n                #endif\n                attribute float grl_colorPointers;\n                varying float grlCounters;\n                varying float grlColorPointer;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute vec4 grl_previousAndSide;\n                    attribute vec4 grl_nextAndCounters;\n\n                    vec2 grlFix( vec4 i, float aspect ) {\n                        vec2 res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute vec3 grl_slopes;\n                    attribute float grl_counters;\n                #endif\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    vec3 grlPositionOffset = grl_offsets;\n                #else\n                    vec3 grlPositionOffset = vec3(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (grl_slopes * grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                grlColorPointer = grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    float grlAspect = grl_aspect_resolution_lineWidth.x;\n                    float grlBaseWidth = grl_aspect_resolution_lineWidth.w;\n\n                    vec3 grlPrevious = grl_previousAndSide.xyz;\n                    float grlSide = grl_previousAndSide.w;\n\n                    vec3 grlNext = grl_nextAndCounters.xyz;\n                    grlCounters = grl_nextAndCounters.w;\n                    float grlWidth = grlBaseWidth * grl_widths;\n                    \n                    vec3 worldDir = normalize(grlNext - grlPrevious);\n                    vec3 nearPosition = positionUpdated + (worldDir * 0.01);\n                    mat4 grlMatrix = viewProjection * finalWorld;\n                    vec4 grlFinalPosition = grlMatrix * vec4(positionUpdated , 1.0);\n                    vec4 screenNearPos = grlMatrix * vec4(nearPosition, 1.0);\n                    vec2 grlLinePosition = grlFix(grlFinalPosition, grlAspect);\n                    vec2 grlLineNearPosition = grlFix(screenNearPos, grlAspect);\n                    vec2 grlDir = normalize(grlLineNearPosition - grlLinePosition);\n\n                    vec4 grlNormal = vec4(-grlDir.y, grlDir.x, 0., 1.);\n\n                    #ifdef GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM\n                        grlNormal.xy *= -.5 * grlWidth;\n                    #else\n                        grlNormal.xy *= .5 * grlWidth;\n                    #endif\n\n                    grlNormal *= grl_projection;\n\n                    #ifdef GREASED_LINE_SIZE_ATTENUATION\n                        grlNormal.xy *= grlFinalPosition.w;\n                        grlNormal.xy /= (vec4(grl_aspect_resolution_lineWidth.yz, 0., 1.) * grl_projection).xy;\n                    #endif\n\n                    grlFinalPosition.xy += grlNormal.xy * grlSide;\n                    gl_Position = grlFinalPosition;\n\n                    vPositionW = vec3(grlFinalPosition);\n                #else\n                    grlCounters = grl_counters;\n                #endif\n                "
            };
            return Qs && (ss["!gl_Position\\=viewProjection\\*worldPos;"] = "//"), ss
          }
          return "fragment" === ss ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying float grlCounters;\n                    varying float grlColorPointer;\n                    uniform sampler2D grl_colors;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    float grlColorMode = grl_colorMode_visibility_colorsWidth_useColors.x;\n                    float grlVisibility = grl_colorMode_visibility_colorsWidth_useColors.y;\n                    float grlColorsWidth = grl_colorMode_visibility_colorsWidth_useColors.z;\n                    float grlUseColors = grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    float grlUseDash = grl_dashOptions.x;\n                    float grlDashArray = grl_dashOptions.y;\n                    float grlDashOffset = grl_dashOptions.z;\n                    float grlDashRatio = grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(grlCounters, grlVisibility);\n                    if(grlFinalColor.a == 0.) discard;\n\n                    if(grlUseDash == 1.){\n                        grlFinalColor.a *= ceil(mod(grlCounters + grlDashOffset, grlDashArray) - (grlDashArray * grlDashRatio));\n                        if (grlFinalColor.a == 0.) discard;\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor.rgb = grl_singleColor;\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor.rgb += grl_singleColor;\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor.rgb *= grl_singleColor;\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                vec4 grlColor = texture2D(grl_colors, vec2(grlCounters, 0.), 0.);\n                            #else\n                                vec2 lookup = vec2(fract(grlColorPointer / grl_textureSize.x), 1.0 - floor(grlColorPointer / grl_textureSize.x) / max(grl_textureSize.y - 1.0, 1.0));\n                                vec4 grlColor = texture2D(grl_colors, lookup, 0.0);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n                "
          } : null
        }(ss, this._cameraFacing) : function(ss, Qs) {
          if ("vertex" === ss) {
            const ss = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute grl_widths: f32;\n                attribute grl_colorPointers: f32;\n                varying grlCounters: f32;\n                varying grlColorPointer: f32;\n\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute grl_offsets: vec3f;   \n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute grl_previousAndSide : vec4f;\n                    attribute grl_nextAndCounters : vec4f;\n\n                    fn grlFix(i: vec4f, aspect: f32) -> vec2f {\n                        var res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute grl_slopes: f32;\n                    attribute grl_counters: f32;\n                #endif\n\n\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    var grlPositionOffset: vec3f = input.grl_offsets;\n                #else\n                    var grlPositionOffset = vec3f(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (input.grl_slopes * input.grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                vertexOutputs.grlColorPointer = input.grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    let grlAspect: f32 = uniforms.grl_aspect_resolution_lineWidth.x;\n                    let grlBaseWidth: f32 = uniforms.grl_aspect_resolution_lineWidth.w;\n\n                    let grlPrevious: vec3f = input.grl_previousAndSide.xyz;\n                    let grlSide: f32 = input.grl_previousAndSide.w;\n\n                    let grlNext: vec3f = input.grl_nextAndCounters.xyz;\n                    vertexOutputs.grlCounters = input.grl_nextAndCounters.w;\n\n                    let grlWidth: f32 = grlBaseWidth * input.grl_widths;\n\n                    let worldDir: vec3f = normalize(grlNext - grlPrevious);\n                    let nearPosition: vec3f = positionUpdated + (worldDir * 0.01);\n                    let grlMatrix: mat4x4f = uniforms.viewProjection * finalWorld;\n                    let grlFinalPosition: vec4f = grlMatrix * vec4f(positionUpdated, 1.0); \n                    let screenNearPos: vec4f = grlMatrix * vec4(nearPosition, 1.0);\n                    let grlLinePosition: vec2f = grlFix(grlFinalPosition, grlAspect);\n                    let grlLineNearPosition: vec2f = grlFix(screenNearPos, grlAspect);\n                    let grlDir: vec2f = normalize(grlLineNearPosition - grlLinePosition);\n\n                    var grlNormal: vec4f = vec4f(-grlDir.y, grlDir.x, 0.0, 1.0);\n\n                    let grlHalfWidth: f32 = 0.5 * grlWidth;\n                    #if defined(GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM)\n                        grlNormal.x *= -grlHalfWidth;\n                        grlNormal.y *= -grlHalfWidth;\n                    #else\n                        grlNormal.x *= grlHalfWidth;\n                        grlNormal.y *= grlHalfWidth;\n                    #endif\n\n                    grlNormal *= uniforms.grl_projection;\n\n                    #if defined(GREASED_LINE_SIZE_ATTENUATION)\n                        grlNormal.x *= grlFinalPosition.w;\n                        grlNormal.y *= grlFinalPosition.w;\n\n                        let pr = vec4f(uniforms.grl_aspect_resolution_lineWidth.yz, 0.0, 1.0) * uniforms.grl_projection;\n                        grlNormal.x /= pr.x;\n                        grlNormal.y /= pr.y;\n                    #endif\n\n                    vertexOutputs.position = vec4f(grlFinalPosition.xy + grlNormal.xy * grlSide, grlFinalPosition.z, grlFinalPosition.w);\n                    vertexOutputs.vPositionW = vertexOutputs.position.xyz;\n                \n                #else\n                    vertexOutputs.grlCounters = input.grl_counters;\n                #endif\n                "
            };
            return Qs && (ss["!vertexOutputs\\.position\\s=\\sscene\\.viewProjection\\s\\*\\sworldPos;"] = "//"), ss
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
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Ts = this._colors?.length ?? 0;
        if (this._colors = ss, null !== ss && 0 !== ss.length) {
          if (!Qs || fs)
            if (this.colorsTexture && Ts === ss.length && !fs) {
              const Qs = jT.Color3toRGBAUint8(ss);
              this.colorsTexture.update(Qs)
            } else this.colorsTexture?.dispose(), this.colorsTexture = jT.CreateColorsTexture(`${this._material.name}-colors-texture`, ss, this.colorsSampling, this._scene)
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
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        null === this._color && null !== ss || null !== this._color && null === ss ? (this._color = ss, Qs || this.markAllDefinesAsDirty()) : this._color = ss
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
          Qs = {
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
        return this._colors && (Qs.colors = this._colors), this._color && (Qs.color = this._color), ss.greasedLineMaterialOptions = Qs, ss
      }
      parse(ss, Qs, fs) {
        super.parse(ss, Qs, fs);
        const Ts = ss.greasedLineMaterialOptions;
        this.colorsTexture?.dispose(), Ts.color && this.setColor(Ts.color, !0), Ts.colorDistributionType && (this.colorsDistributionType = Ts.colorDistributionType), Ts.colors && (this.colors = Ts.colors), Ts.colorsSampling && (this.colorsSampling = Ts.colorsSampling), Ts.colorMode && (this.colorMode = Ts.colorMode), Ts.useColors && (this.useColors = Ts.useColors), Ts.visibility && (this.visibility = Ts.visibility), Ts.useDash && (this.useDash = Ts.useDash), Ts.dashCount && (this.dashCount = Ts.dashCount), Ts.dashRatio && (this.dashRatio = Ts.dashRatio), Ts.dashOffset && (this.dashOffset = Ts.dashOffset), Ts.width && (this.width = Ts.width), Ts.sizeAttenuation && (this.sizeAttenuation = Ts.sizeAttenuation), Ts.resolution && (this.resolution = Ts.resolution), this.colors ? this.colorsTexture = jT.CreateColorsTexture(`${this._material.name}-colors-texture`, this.colors, this.colorsSampling, Qs) : jT.PrepareEmptyColorsTexture(Qs), this.markAllDefinesAsDirty()
      }
      copyTo(ss) {
        const Qs = ss;
        Qs.colorsTexture?.dispose(), this._colors && (Qs.colorsTexture = jT.CreateColorsTexture(`${Qs._material.name}-colors-texture`, this._colors, Qs.colorsSampling, this._scene)), Qs.setColor(this.color, !0), Qs.colorsDistributionType = this.colorsDistributionType, Qs.colorsSampling = this.colorsSampling, Qs.colorMode = this.colorMode, Qs.useColors = this.useColors, Qs.visibility = this.visibility, Qs.useDash = this.useDash, Qs.dashCount = this.dashCount, Qs.dashRatio = this.dashRatio, Qs.dashOffset = this.dashOffset, Qs.width = this.width, Qs.sizeAttenuation = this.sizeAttenuation, Qs.resolution = this.resolution, Qs.markAllDefinesAsDirty()
      }
      _isGLSL(ss) {
        return 0 === ss || this._forceGLSL
      }
    }
    kT.GREASED_LINE_MATERIAL_NAME = "GreasedLinePluginMaterial", kT.ForceGLSL = !1;
    var hT = fs(42789),
      ZT = fs(42802),
      LT = fs(40750),
      dT = fs(42853),
      tT = fs(42238);
    class JT extends dT.t {
      constructor(ss, Qs, Ts) {
        const ws = Qs.tO(),
          Ds = ws.isWebGPU && !(Ts.forceGLSL || JT.ForceGLSL),
          Ks = ["COLOR_DISTRIBUTION_TYPE_LINE 1.", "COLOR_DISTRIBUTION_TYPE_SEGMENT 0.", "COLOR_MODE_SET 0.", "COLOR_MODE_ADD 1.", "COLOR_MODE_MULTIPLY 2."];
        Qs.useRightHandedSystem && Ks.push("GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM");
        const ls = ["position", "grl_widths", "grl_offsets", "grl_colorPointers"];
        Ts.cameraFacing ? (Ks.push("GREASED_LINE_CAMERA_FACING"), ls.push("grl_previousAndSide", "grl_nextAndCounters")) : (ls.push("grl_slopes"), ls.push("grl_counters"));
        const Fs = ["grlColorsWidth", "grlUseColors", "grlWidth", "grlColor", "grl_colorModeAndColorDistributionType", "grlResolution", "grlAspect", "grlAizeAttenuation", "grlDashArray", "grlDashOffset", "grlDashRatio", "grlUseDash", "grlVisibility", "grlColors"];
        if (Ds || Fs.push("world", "viewProjection", "view", "projection"), super(ss, Qs, {
            vertex: "greasedLine",
            fragment: "greasedLine"
          }, {
            uniformBuffers: Ds ? ["Scene", "Mesh"] : void 0,
            attributes: ls,
            uniforms: Fs,
            samplers: Ds ? [] : ["grlColors"],
            defines: Ks,
            extraInitializationsAsync: async () => {
              Ds ? await Promise.all([fs.e(658).then((() => fs(65709))), fs.e(714).then((() => fs(65711)))]) : await Promise.all([fs.e(651).then((() => fs(65713))), fs.e(715).then((() => fs(65722)))])
            },
            shaderLanguage: Ds ? 1 : 0
          }), this._color = Ws.d.White(), this._colorsDistributionType = 0, this._colorsTexture = null, Ts = Ts || {
            color: eT.DEFAULT_COLOR
          }, this.visibility = Ts.visibility ?? 1, this.useDash = Ts.useDash ?? !1, this.dashRatio = Ts.dashRatio ?? .5, this.dashOffset = Ts.dashOffset ?? 0, this.dashCount = Ts.dashCount ?? 1, this.width = Ts.width ? Ts.width : Ts.sizeAttenuation && Ts.cameraFacing ? eT.DEFAULT_WIDTH_ATTENUATED : eT.DEFAULT_WIDTH, this.sizeAttenuation = Ts.sizeAttenuation ?? !1, this.color = Ts.color ?? Ws.d.White(), this.useColors = Ts.useColors ?? !1, this.colorsDistributionType = Ts.colorDistributionType ?? 0, this.colorsSampling = Ts.colorsSampling ?? Gs.c.NEAREST_NEAREST, this.colorMode = Ts.colorMode ?? 0, this._colors = Ts.colors ?? null, this._cameraFacing = Ts.cameraFacing ?? !0, this.resolution = Ts.resolution ?? new is.k(ws.getRenderWidth(), ws.getRenderHeight()), Ts.colorsTexture ? this.colorsTexture = Ts.colorsTexture : this._colors ? this.colorsTexture = jT.CreateColorsTexture(`${this.name}-colors-texture`, this._colors, this.colorsSampling, Qs) : (this._color = this._color ?? eT.DEFAULT_COLOR, this.colorsTexture = jT.PrepareEmptyColorsTexture(Qs)), Ds) {
          const ss = new tT.b;
          ss.setParameters(), ss.samplingMode = this.colorsSampling, this.setTextureSampler("grlColorsSampler", ss)
        }
        ws.sV.add((() => {
          jT.DisposeEmptyColorsTexture()
        }))
      }
      dispose() {
        this._colorsTexture && this._colorsTexture !== eT.EmptyColorsTexture && this._colorsTexture.dispose(), super.dispose()
      }
      _setColorModeAndColorDistributionType() {
        this.setVector2("grl_colorModeAndColorDistributionType", new is.k(this._colorMode, this._colorsDistributionType))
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
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Ts = this._colors?.length ?? 0;
        if (this._colors = ss, null !== ss && 0 !== ss.length) {
          if (!Qs || fs)
            if (this._colorsTexture && Ts === ss.length && !fs) {
              const Qs = jT.Color3toRGBAUint8(ss);
              this._colorsTexture.update(Qs)
            } else this._colorsTexture && this._colorsTexture !== eT.EmptyColorsTexture && this._colorsTexture.dispose(), this.colorsTexture = jT.CreateColorsTexture(`${this.name}-colors-texture`, ss, this.colorsSampling, this.Rm())
        } else {
          this._colorsTexture && this._colorsTexture !== eT.EmptyColorsTexture && this._colorsTexture.dispose();
          const ss = this.Rm();
          ss && (this.colorsTexture = jT.PrepareEmptyColorsTexture(ss))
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
        this._useColors = ss, this.setFloat("grlUseColors", jT.BooleanToNumber(ss))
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
        this._useDash = ss, this.setFloat("grlUseDash", jT.BooleanToNumber(ss))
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
        this._sizeAttenuation = ss, this.setFloat("grlSizeAttenuation", jT.BooleanToNumber(ss))
      }
      get color() {
        return this._color
      }
      set color(ss) {
        this.setColor(ss)
      }
      setColor(ss) {
        ss = ss ?? eT.DEFAULT_COLOR, this._color = ss, this.setColor3("grlColor", ss)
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
          Qs = {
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
        return this._colors && (Qs.colors = this._colors), ss.greasedLineMaterialOptions = Qs, ss
      }
      parse(ss, Qs, fs) {
        const Ts = ss.greasedLineMaterialOptions;
        this._colorsTexture?.dispose(), Ts.color && (this.color = Ts.color), Ts.colorDistributionType && (this.colorsDistributionType = Ts.colorDistributionType), Ts.colorsSampling && (this.colorsSampling = Ts.colorsSampling), Ts.colorMode && (this.colorMode = Ts.colorMode), Ts.useColors && (this.useColors = Ts.useColors), Ts.visibility && (this.visibility = Ts.visibility), Ts.useDash && (this.useDash = Ts.useDash), Ts.dashCount && (this.dashCount = Ts.dashCount), Ts.dashRatio && (this.dashRatio = Ts.dashRatio), Ts.dashOffset && (this.dashOffset = Ts.dashOffset), Ts.width && (this.width = Ts.width), Ts.sizeAttenuation && (this.sizeAttenuation = Ts.sizeAttenuation), Ts.resolution && (this.resolution = Ts.resolution), Ts.colors ? this.colorsTexture = jT.CreateColorsTexture(`${this.name}-colors-texture`, Ts.colors, this.colorsSampling, this.Rm()) : this.colorsTexture = jT.PrepareEmptyColorsTexture(Qs), this._cameraFacing = Ts.cameraFacing ?? !0, this.setDefine("GREASED_LINE_CAMERA_FACING", this._cameraFacing)
      }
    }
    var rT, uT, IT;
    JT.ForceGLSL = !1,
      function(ss) {
        ss[ss.POINTS_MODE_POINTS = 0] = "POINTS_MODE_POINTS", ss[ss.POINTS_MODE_PATHS = 1] = "POINTS_MODE_PATHS"
      }(rT || (rT = {})),
      function(ss) {
        ss[ss.FACES_MODE_SINGLE_SIDED = 0] = "FACES_MODE_SINGLE_SIDED", ss[ss.FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING = 1] = "FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING", ss[ss.FACES_MODE_DOUBLE_SIDED = 2] = "FACES_MODE_DOUBLE_SIDED"
      }(uT || (uT = {})),
      function(ss) {
        ss[ss.AUTO_DIRECTIONS_FROM_FIRST_SEGMENT = 0] = "AUTO_DIRECTIONS_FROM_FIRST_SEGMENT", ss[ss.AUTO_DIRECTIONS_FROM_ALL_SEGMENTS = 1] = "AUTO_DIRECTIONS_FROM_ALL_SEGMENTS", ss[ss.AUTO_DIRECTIONS_ENHANCED = 2] = "AUTO_DIRECTIONS_ENHANCED", ss[ss.AUTO_DIRECTIONS_FACE_TO = 3] = "AUTO_DIRECTIONS_FACE_TO", ss[ss.AUTO_DIRECTIONS_NONE = 99] = "AUTO_DIRECTIONS_NONE"
      }(IT || (IT = {}));
    class pT extends hT.d {
      constructor(ss, Qs, fs) {
        super(ss, Qs, null, null, !1, !1), this.name = ss, this._options = fs, this._lazy = !1, this._updatable = !1, this._engine = Qs.tO(), this._lazy = fs.lazy ?? !1, this._updatable = fs.updatable ?? !1, this._vertexPositions = [], this._indices = [], this._uvs = [], this._points = [], this._colorPointers = fs.colorPointers ?? [], this._widths = fs.widths ?? new Array(fs.points.length).fill(1)
      }
      getClassName() {
        return "GreasedLineMesh"
      }
      _updateWidthsWithValue(ss) {
        let Qs = 0;
        for (const Ts of this._points) Qs += Ts.length;
        const fs = Qs / 3 * 2 - this._widths.length;
        for (let Ts = 0; Ts < fs; Ts++) this._widths.push(ss)
      }
      updateLazy() {
        this._setPoints(this._points), this._options.colorPointers || this._updateColorPointers(), this._createVertexBuffers(this._options.ribbonOptions?.smoothShading), !this.IO && this.refreshBoundingInfo(), this.greasedLineMaterial?.updateLazy()
      }
      addPoints(ss, Qs) {
        for (const fs of ss) this._points.push(fs);
        this._lazy || this.setPoints(this._points, Qs)
      }
      dispose(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super.dispose(ss, Qs)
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
        this.material instanceof JT && this.material.setDefine("GREASED_LINE_USE_OFFSETS", ss?.length > 0), this._offsets = ss, this._offsetsBuffer ? this._offsetsBuffer.update(ss) : this._createOffsetsBuffer(ss)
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
        if (this.material && this.material instanceof JT) return this.material;
        const ss = this.material?.pluginManager?.getPlugin(kT.GREASED_LINE_MATERIAL_NAME);
        return ss || void 0
      }
      get points() {
        const ss = [];
        return LT.e.DeepCopy(this._points, ss), ss
      }
      setPoints(ss, Qs) {
        this._points = jT.ConvertPoints(ss, Qs?.pointsOptions ?? this._options.pointsOptions), this._updateWidths(), Qs?.colorPointers || this._updateColorPointers(), this._setPoints(this._points, Qs)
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
        const Qs = new ZT.d;
        return Qs.positions = this._vertexPositions, Qs.indices = this._indices, Qs.uvs = this._uvs, ss && (Qs.normals = [], ZT.d.ComputeNormals(this._vertexPositions, this._indices, Qs.normals)), Qs.applyToMesh(this, this._options.updatable), Qs
      }
      _createOffsetsBuffer(ss) {
        const Qs = this._scene.tO(),
          fs = new Vs.c(Qs, ss, this._updatable, 3);
        this.setVerticesBuffer(fs.createVertexBuffer("grl_offsets", 0, 3)), this._offsetsBuffer = fs
      }
    }
    class xT {
      constructor(ss, Qs) {
        this._indicesAccessorMap = new Map, this._vertexBufferViewMap = new Map, this._vertexAccessorMap = new Map, this._remappedBufferView = new Map, this._meshMorphTargetMap = new Map, this._vertexMapColorAlpha = new Map, this._exportedNodes = new Set, this._meshMap = new Map, this.convertedToRightHandedBuffers = new Map, this.convertToRightHanded = ss, this.wasAddedByNoopNode = Qs
      }
      getIndicesAccessor(ss, Qs, fs, Ts, ws) {
        return this._indicesAccessorMap.get(ss)?.get(Qs)?.get(fs)?.get(Ts)?.get(ws)
      }
      setIndicesAccessor(ss, Qs, fs, Ts, ws, Ds) {
        let Ks = this._indicesAccessorMap.get(ss);
        Ks || (Ks = new Map, this._indicesAccessorMap.set(ss, Ks));
        let ls = Ks.get(Qs);
        ls || (ls = new Map, Ks.set(Qs, ls));
        let Fs = ls.get(fs);
        Fs || (Fs = new Map, ls.set(fs, Fs));
        let vs = Fs.get(Ts);
        vs || (vs = new Map, Fs.set(Ts, vs)), vs.set(ws, Ds)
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
      setVertexBufferView(ss, Qs) {
        this._vertexBufferViewMap.set(ss, Qs)
      }
      setRemappedBufferView(ss, Qs, fs) {
        this._remappedBufferView.set(ss, new Map), this._remappedBufferView.get(ss).set(Qs, fs)
      }
      getRemappedBufferView(ss, Qs) {
        return this._remappedBufferView.get(ss)?.get(Qs)
      }
      getVertexAccessor(ss, Qs, fs) {
        return this._vertexAccessorMap.get(ss)?.get(Qs)?.get(fs)
      }
      setVertexAccessor(ss, Qs, fs, Ts) {
        let ws = this._vertexAccessorMap.get(ss);
        ws || (ws = new Map, this._vertexAccessorMap.set(ss, ws));
        let Ds = ws.get(Qs);
        Ds || (Ds = new Map, ws.set(Qs, Ds)), Ds.set(fs, Ts)
      }
      hasVertexColorAlpha(ss) {
        return this._vertexMapColorAlpha.get(ss) || !1
      }
      setHasVertexColorAlpha(ss, Qs) {
        return this._vertexMapColorAlpha.set(ss, Qs)
      }
      getMesh(ss) {
        return this._meshMap.get(ss)
      }
      setMesh(ss, Qs) {
        this._meshMap.set(ss, Qs)
      }
      bindMorphDataToMesh(ss, Qs) {
        const fs = this._meshMorphTargetMap.get(ss) || [];
        this._meshMorphTargetMap.set(ss, fs), -1 === fs.indexOf(Qs) && fs.push(Qs)
      }
      getMorphTargetsFromMesh(ss) {
        return this._meshMorphTargetMap.get(ss)
      }
    }
    class qT {
      _ApplyExtension(ss, Qs, fs, Ts) {
        if (fs >= Qs.length) return Promise.resolve(ss);
        const ws = Ts(Qs[fs], ss);
        return ws ? ws.then((async ss => ss ? await this._ApplyExtension(ss, Qs, fs + 1, Ts) : null)) : this._ApplyExtension(ss, Qs, fs + 1, Ts)
      }
      _ApplyExtensions(ss, Qs) {
        const fs = [];
        for (const Ts of qT._ExtensionNames) fs.push(this._extensions[Ts]);
        return this._ApplyExtension(ss, fs, 0, Qs)
      }
      _extensionsPostExportNodeAsync(ss, Qs, fs, Ts, ws) {
        return this._ApplyExtensions(Qs, ((Qs, Ds) => Qs.postExportNodeAsync && Qs.postExportNodeAsync(ss, Ds, fs, Ts, ws, this._bufferManager)))
      }
      _extensionsPostExportMaterialAsync(ss, Qs, fs) {
        return this._ApplyExtensions(Qs, ((Qs, Ts) => Qs.postExportMaterialAsync && Qs.postExportMaterialAsync(ss, Ts, fs)))
      }
      async _extensionsPostExportMaterialAdditionalTexturesAsync(ss, Qs, fs) {
        const Ts = [];
        return await Promise.all(qT._ExtensionNames.map((async ws => {
          const Ds = this._extensions[ws];
          if (Ds.postExportMaterialAdditionalTexturesAsync) {
            const ws = await Ds.postExportMaterialAdditionalTexturesAsync(ss, Qs, fs);
            Ts.push(...ws)
          }
        }))), Ts
      }
      _extensionsPostExportTextures(ss, Qs, fs) {
        for (const Ts of qT._ExtensionNames) {
          const ws = this._extensions[Ts];
          ws.postExportTexture && ws.postExportTexture(ss, Qs, fs)
        }
      }
      _extensionsPostExportMeshPrimitive(ss) {
        for (const Qs of qT._ExtensionNames) {
          const fs = this._extensions[Qs];
          fs.postExportMeshPrimitive && fs.postExportMeshPrimitive(ss, this._bufferManager, this._accessors)
        }
      }
      async _extensionsPreGenerateBinaryAsync() {
        for (const ss of qT._ExtensionNames) {
          const Qs = this._extensions[ss];
          Qs.preGenerateBinaryAsync && await Qs.preGenerateBinaryAsync(this._bufferManager)
        }
      }
      _forEachExtensions(ss) {
        for (const Qs of qT._ExtensionNames) {
          const fs = this._extensions[Qs];
          fs.enabled && ss(fs)
        }
      }
      _extensionsOnExporting() {
        this._forEachExtensions((ss => {
          var Qs, fs, Ts;
          ss.wasUsed && ((Qs = this._glTF).extensionsUsed || (Qs.extensionsUsed = []), -1 === this._glTF.extensionsUsed.indexOf(ss.name) && this._glTF.extensionsUsed.push(ss.name), ss.required && ((fs = this._glTF).extensionsRequired || (fs.extensionsRequired = []), -1 === this._glTF.extensionsRequired.indexOf(ss.name) && this._glTF.extensionsRequired.push(ss.name)), (Ts = this._glTF).extensions || (Ts.extensions = {}), ss.onExporting && ss.onExporting())
        }))
      }
      _loadExtensions() {
        for (const ss of qT._ExtensionNames) {
          const Qs = qT._ExtensionFactories[ss](this);
          this._extensions[ss] = Qs
        }
      }
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : As.c.LastCreatedScene,
          Qs = arguments.length > 1 ? arguments[1] : void 0;
        if (this._glTF = {
            asset: {
              generator: `Babylon.js v${Os.e.Version}`,
              version: "2.0"
            }
          }, this._animations = [], this._accessors = [], this._bufferViews = [], this._cameras = [], this._images = [], this._materials = [], this._meshes = [], this._nodes = [], this._samplers = [], this._scenes = [], this._skins = [], this._textures = [], this._imageData = {}, this._shouldUseGlb = !1, this._materialExporter = new rf(this), this._extensions = {}, this._bufferManager = new KT, this._shouldExportNodeMap = new Map, this._nodeMap = new Map, this._animationGroupMap = new Map, this._materialMap = new Map, this._camerasMap = new Map, this._nodesCameraMap = new Map, this._skinMap = new Map, this._nodesSkinMap = new Map, this._materialNeedsUVsSet = new Set, !ss) throw new Error("No scene available to export");
        this._babylonScene = ss, this._options = {
          shouldExportNode: () => !0,
          shouldExportAnimation: () => !0,
          metadataSelector: ss => ss?.Mq?.extras,
          animationSampleRate: 1 / 60,
          exportWithoutWaitingForScene: !1,
          exportUnusedUVs: !1,
          removeNoopRootNodes: !0,
          includeCoordinateSystemConversionNodes: !1,
          meshCompressionMethod: "None",
          khrInteractivity: void 0,
          ...Qs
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
      static RegisterExtension(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        qT.UnregisterExtension(ss) && ws.Tools.Warn(`Extension with the name ${ss} already exists`), qT._ExtensionFactories[ss] = Qs;
        const Ts = fs ?? 0;
        qT._ExtensionOrders[ss] = Ts;
        let Ds = qT._ExtensionNames.length;
        for (let ws = 0; ws < qT._ExtensionNames.length; ws++) {
          const ss = qT._ExtensionNames[ws];
          if (Ts < qT._ExtensionOrders[ss]) {
            Ds = ws;
            break
          }
        }
        qT._ExtensionNames.splice(Ds, 0, ss)
      }
      static UnregisterExtension(ss) {
        if (!qT._ExtensionFactories[ss]) return !1;
        delete qT._ExtensionFactories[ss], delete qT._ExtensionOrders[ss];
        const Qs = qT._ExtensionNames.indexOf(ss);
        return -1 !== Qs && qT._ExtensionNames.splice(Qs, 1), !0
      }
      _generateJSON(ss, Qs, fs) {
        const Ts = {
          byteLength: ss
        };
        return Ts.byteLength && (this._glTF.buffers = [Ts]), this._nodes && this._nodes.length && (this._glTF.nodes = this._nodes), this._meshes && this._meshes.length && (this._glTF.meshes = this._meshes), this._scenes && this._scenes.length && (this._glTF.scenes = this._scenes, this._glTF.qA = 0), this._cameras && this._cameras.length && (this._glTF.cameras = this._cameras), this._bufferViews && this._bufferViews.length && (this._glTF.bufferViews = this._bufferViews), this._accessors && this._accessors.length && (this._glTF.accessors = this._accessors), this._animations && this._animations.length && (this._glTF.animations = this._animations), this._materials && this._materials.length && (this._glTF.materials = this._materials), this._textures && this._textures.length && (this._glTF.textures = this._textures), this._samplers && this._samplers.length && (this._glTF.samplers = this._samplers), this._skins && this._skins.length && (this._glTF.skins = this._skins), this._images && this._images.length && (this._glTF.images = this._images), this._shouldUseGlb || (Ts.uri = Qs + ".bin"), fs ? JSON.stringify(this._glTF, null, 2) : JSON.stringify(this._glTF)
      }
      async generateGLTFAsync(ss) {
        const Qs = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const fs = this._generateJSON(Qs.byteLength, ss, !0),
          Ts = new Blob([Qs], {
            type: "application/octet-stream"
          }),
          ws = ss + ".gltf",
          Ds = ss + ".bin",
          Ks = new vs;
        if (Ks.files[ws] = fs, Ks.files[Ds] = Ts, this._imageData)
          for (const ls in this._imageData) Ks.files[ls] = this._imageData[ls];
        return Ks
      }
      async _generateBinaryAsync() {
        return await this._exportSceneAsync(), await this._extensionsPreGenerateBinaryAsync(), this._bufferManager.generateBinary(this._bufferViews)
      }
      _getPadding(ss) {
        const Qs = ss % 4;
        return 0 === Qs ? Qs : 4 - Qs
      }
      async generateGLBAsync(ss) {
        this._shouldUseGlb = !0;
        const Qs = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const fs = this._generateJSON(Qs.byteLength),
          Ts = ss + ".glb";
        let ws, Ds = fs.length;
        if ("undefined" !== typeof TextEncoder) {
          ws = (new TextEncoder).encode(fs), Ds = ws.length
        }
        const Ks = this._getPadding(Ds),
          ls = this._getPadding(Qs.byteLength),
          Fs = 28 + Ds + Ks + Qs.byteLength + ls,
          Us = new wT(Fs);
        if (Us.writeUInt32(1179937895), Us.writeUInt32(2), Us.writeUInt32(Fs), Us.writeUInt32(Ds + Ks), Us.writeUInt32(1313821514), ws) Us.writeTypedArray(ws);
        else {
          const ss = "_".charCodeAt(0);
          for (let Qs = 0; Qs < Ds; ++Qs) {
            const Ts = fs.charCodeAt(Qs);
            Ts != fs.codePointAt(Qs) ? Us.writeUInt8(ss) : Us.writeUInt8(Ts)
          }
        }
        for (let vs = 0; vs < Ks; ++vs) Us.writeUInt8(32);
        Us.writeUInt32(Qs.byteLength + ls), Us.writeUInt32(5130562), Us.writeTypedArray(Qs);
        for (let vs = 0; vs < ls; ++vs) Us.writeUInt8(0);
        const Hs = new vs;
        return Hs.files[Ts] = new Blob([Us.getOutputData()], {
          type: "application/octet-stream"
        }), Hs
      }
      _setNodeTransformation(ss, Qs, fs) {
        if (Qs.getPivotPoint().equalsWithEpsilon(mf, pf.e) || ws.Tools.Warn("Pivot points are not supported in the glTF serializer"), !Qs.position.equalsWithEpsilon(mf, pf.e)) {
          const ws = Ts.TmpVectors.rO[0].RJ(Qs.position);
          fs && Xf(ws), ss.translation = ws.aDs()
        }
        Qs.cH.equalsWithEpsilon(Ef, pf.e) || (ss.scale = Qs.cH.aDs());
        const Ds = Qs.rotationQuaternion?.clone() || Ts.Quaternion.FromEulerAngles(Qs.rotation.x, Qs.rotation.y, Qs.rotation.z);
        Ds.equalsWithEpsilon(Vf, pf.e) || (fs && Rf(Ds), ss.rotation = Ds.normalize().aDs())
      }
      _setCameraTransformation(ss, Qs, fs) {
        const ws = Ts.TmpVectors.rO[0],
          Ds = Ts.TmpVectors.Quaternion[0],
          Ks = Qs.getWorldMatrix();
        if (Qs.parent) {
          const ss = Qs.parent.getWorldMatrix().invertToRef(Ts.TmpVectors.Matrix[0]);
          Ks.multiplyToRef(ss, Ts.TmpVectors.Matrix[1]).decompose(void 0, Ds, ws)
        } else Ks.decompose(void 0, Ds, ws);
        ws.equalsWithEpsilon(mf, pf.e) || (fs && Xf(ws), ss.translation = ws.aDs()), fs && Rf(Ds), this._babylonScene.useRightHandedSystem || Pf(Ds), Ds.equalsWithEpsilon(Vf, pf.e) || (ss.rotation = Ds.aDs())
      }
      _listAvailableCameras() {
        for (const ss of this._babylonScene.cameras) {
          const Qs = {
            type: ss.mode === lT.b.PERSPECTIVE_CAMERA ? "perspective" : "orthographic"
          };
          if (ss.name && (Qs.name = ss.name), "perspective" === Qs.type) Qs.perspective = {
            aspectRatio: ss.tO().getAspectRatio(ss),
            yfov: ss.fovMode === lT.b.FOVMODE_VERTICAL_FIXED ? ss.fov : ss.fov * ss.tO().getAspectRatio(ss),
            znear: ss.minZ,
            zfar: ss.maxZ
          };
          else if ("orthographic" === Qs.type) {
            const fs = ss.orthoLeft && ss.orthoRight ? .5 * (ss.orthoRight - ss.orthoLeft) : .5 * ss.tO().getRenderWidth(),
              Ts = ss.orthoBottom && ss.orthoTop ? .5 * (ss.orthoTop - ss.orthoBottom) : .5 * ss.tO().getRenderHeight();
            Qs.orthographic = {
              xmag: fs,
              ymag: Ts,
              znear: ss.minZ,
              zfar: ss.maxZ
            }
          }
          this._camerasMap.set(ss, Qs)
        }
      }
      _exportAndAssignCameras() {
        const ss = Array.from(this._camerasMap.values());
        for (const Qs of ss) {
          const ss = this._nodesCameraMap.get(Qs);
          if (void 0 !== ss) {
            this._cameras.push(Qs);
            for (const Qs of ss) Qs.camera = this._cameras.length - 1
          }
        }
      }
      _listAvailableSkeletons() {
        for (const ss of this._babylonScene.skeletons) {
          if (ss.bones.length <= 0) continue;
          const Qs = {
            joints: []
          };
          this._skinMap.set(ss, Qs)
        }
      }
      _exportAndAssignSkeletons(ss) {
        for (const fs of this._babylonScene.skeletons) {
          if (fs.bones.length <= 0) continue;
          const Ds = this._skinMap.get(fs);
          if (void 0 == Ds) continue;
          const Ks = {};
          let ls = -1;
          for (let ss = 0; ss < fs.bones.length; ++ss) {
            const Qs = fs.bones[ss],
              Ts = Qs.getIndex() ?? ss; - 1 !== Ts && (Ks[Ts] = Qs, Ts > ls && (ls = Ts))
          }
          const Fs = [];
          for (let fs = 0; fs <= ls; ++fs) {
            const ls = Ks[fs],
              vs = ls.getTransformNode(),
              Us = vs ? this._nodeMap.get(vs) : void 0;
            if (void 0 === Us) {
              ws.Tools.Warn("Exporting a bone without a linked transform node is currently unsupported.");
              continue
            }
            Ds.joints.push(Us);
            const Hs = ls.getAbsoluteInverseBindMatrix().clone();
            ss.has(vs) && (Qs = Hs, xf.invertToRef(Ts.TmpVectors.Matrix[0]).multiplyToRef(Qs, Qs).multiplyToRef(xf, Qs)), Fs.push(Hs)
          }
          const vs = this._nodesSkinMap.get(Ds);
          if (Ds.joints.length > 0 && void 0 !== vs) {
            const ss = new Float32Array(16 * Fs.length);
            Fs.forEach(((Qs, fs) => {
              ss.set(Qs.m, 16 * fs)
            }));
            const Qs = this._bufferManager.createBufferView(ss);
            this._accessors.push(this._bufferManager.createAccessor(Qs, "MAT4", 5126, Fs.length)), Ds.inverseBindMatrices = this._accessors.length - 1, this._skins.push(Ds);
            const fs = this._skins.length - 1;
            for (const Ts of vs) Ts.skin = fs
          }
        }
        var Qs
      }
      async _exportSceneAsync() {
        const ss = {
          nodes: []
        };
        if (this._babylonScene.metadata) {
          const Qs = this._options.metadataSelector(this._babylonScene.metadata);
          Qs && (ss.extras = Qs)
        }
        const Qs = new Array,
          fs = new Array,
          Ts = new Array,
          ws = this._options.removeNoopRootNodes && !this._options.khrInteractivity;
        let Ds;
        if (ws && !this._options.includeCoordinateSystemConversionNodes)
          for (const vs of this._babylonScene.animationGroups)
            for (const ss of vs.targetedAnimations) {
              const Qs = ss.target;
              Qs instanceof Hs.e && !Qs.parent && (Ds ?? (Ds = new Set)).add(Qs)
            }
        for (const vs of this._babylonScene.rootNodes) {
          const ss = vs.animations,
            Ks = !!ss && ss.length > 0 || Ds?.has(vs);
          ws && !this._options.includeCoordinateSystemConversionNodes && qf(vs, this._babylonScene.useRightHandedSystem) && !Ks ? Ts.push(...vs.getChildren()) : this._babylonScene.useRightHandedSystem ? Qs.push(vs) : fs.push(vs)
        }
        this._listAvailableCameras(), this._listAvailableSkeletons();
        const Ks = new xT(!0, !1);
        ss.nodes.push(...await this._exportNodesAsync(fs, Ks));
        const ls = new xT(!1, !1);
        ss.nodes.push(...await this._exportNodesAsync(Qs, ls));
        const Fs = new xT(!1, !0);
        ss.nodes.push(...await this._exportNodesAsync(Ts, Fs)), ss.nodes.length && this._scenes.push(ss), this._exportAndAssignCameras(), this._exportAndAssignSkeletons(Ks.getNodesSet()), this._babylonScene.animationGroups.length && AT._CreateNodeAndMorphAnimationFromAnimationGroups(this._babylonScene, this._animations, this._nodeMap, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, Ks.getNodesSet(), this._options.shouldExportAnimation, this._animationGroupMap)
      }
      _getNodeIndex(ss) {
        return this._nodeMap.get(ss)
      }
      _getAnimationIndex(ss) {
        return this._animationGroupMap.get(ss)
      }
      _getCameraIndex(ss) {
        const Qs = this._camerasMap.get(ss);
        if (!Qs) return;
        const fs = this._cameras.indexOf(Qs);
        return fs >= 0 ? fs : void 0
      }
      _getMaterialIndex(ss) {
        return this._materialMap.get(ss)
      }
      _getRootIndex(ss, Qs) {
        switch (ss) {
          case "nodes":
            return this._getNodeIndex(Qs);
          case "animations":
            return this._getAnimationIndex(Qs);
          case "cameras":
            return this._getCameraIndex(Qs);
          case "materials":
            return this._getMaterialIndex(Qs);
          case "meshes": {
            const ss = this._getNodeIndex(Qs);
            return void 0 === ss ? void 0 : this._nodes[ss]?.mesh
          }
          case "textures":
            return this._materialExporter.getTextureInfo(Qs)?.index;
          case "images": {
            const ss = this._materialExporter.getTextureInfo(Qs)?.index;
            if (void 0 === ss) return;
            const fs = this._textures[ss];
            for (const Qs of ["KHR_texture_basisu", "EXT_texture_webp", "EXT_texture_avif"]) {
              const ss = fs?.extensions?.[Qs]?.source;
              if ("number" === typeof ss) return ss
            }
            return fs?.source
          }
          case "samplers": {
            const ss = this._materialExporter.getTextureInfo(Qs)?.index;
            return void 0 === ss ? void 0 : this._textures[ss]?.sampler
          }
          case "skins": {
            const ss = this._skinMap.get(Qs),
              fs = ss ? this._skins.indexOf(ss) : -1;
            return fs >= 0 ? fs : void 0
          }
          case "scenes":
            return Qs === this._babylonScene && this._scenes.length > 0 ? 0 : void 0
        }
      }
      _setNodeExtension(ss, Qs, fs) {
        const Ts = this._nodes[ss];
        if (!Ts) throw new Error(`Cannot write ${Qs}: glTF node ${ss} does not exist.`);
        Ts.extensions || (Ts.extensions = {}), Ts.extensions[Qs] = fs
      }
      _shouldExportNode(ss) {
        let Qs = this._shouldExportNodeMap.get(ss);
        return void 0 === Qs && (Qs = this._options.shouldExportNode(ss), this._shouldExportNodeMap.set(ss, Qs)), Qs
      }
      async _exportNodesAsync(ss, Qs) {
        const fs = new Array;
        this._exportBuffers(ss, Qs);
        for (const Ts of ss) await this._exportNodeAsync(Ts, fs, Qs);
        return fs
      }
      _collectBuffers(ss, Qs, fs, Ts, ws) {
        if (this._shouldExportNode(ss) && ss instanceof as.b && ss.geometry) {
          const Ds = ss.geometry.getVertexBuffers();
          if (Ds)
            for (const Ts in Ds) {
              if (!bf(Ts)) continue;
              const Ks = Ds[Ts];
              ws.setHasVertexColorAlpha(Ks, ss.hasVertexAlpha);
              const ls = Ks._buffer,
                Fs = Qs.get(ls) || [];
              Qs.set(ls, Fs), -1 === Fs.indexOf(Ks) && Fs.push(Ks);
              const vs = fs.get(Ks) || [];
              fs.set(Ks, vs), -1 === vs.indexOf(ss) && vs.push(ss)
            }
          const Ks = ss.morphTargetManager;
          if (Ks)
            for (let Qs = 0; Qs < Ks.numTargets; Qs++) {
              const fs = Ks.getTarget(Qs),
                ws = Ts.get(fs) || [];
              Ts.set(fs, ws), -1 === ws.indexOf(ss) && ws.push(ss)
            }
        }
        for (const Ds of ss.getChildren()) this._collectBuffers(Ds, Qs, fs, Ts, ws)
      }
      _exportBuffers(ss, Qs) {
        const fs = new Map,
          Ts = new Map,
          ws = new Map;
        for (const ls of ss) this._collectBuffers(ls, fs, Ts, ws, Qs);
        const Ds = Array.from(fs.keys());
        for (const ls of Ds) {
          const ss = ls.getData();
          if (!ss) throw new Error("Buffer data is not available");
          const ws = fs.get(ls);
          if (!ws) continue;
          const Ds = ws[0].byteStride;
          if (ws.some((ss => ss.byteStride !== Ds))) throw new Error("Vertex buffers pointing to the same buffer must have the same byte stride");
          const Ks = sT(ss).slice();
          for (const Qs of ws) {
            const ss = Ts.get(Qs),
              {
                byteOffset: fs,
                byteStride: ws,
                componentCount: Ds,
                type: ls,
                count: Fs,
                normalized: vs,
                kind: Hs
              } = Yf(Qs, ss);
            switch (Hs) {
              case Us.c.NormalKind:
              case Us.c.TangentKind:
                (0, uf.j)(Ks, fs, ws, Ds, ls, Fs, vs, (ss => {
                  const Qs = Math.sqrt(ss[0] * ss[0] + ss[1] * ss[1] + ss[2] * ss[2]);
                  if (Qs > 0) {
                    const fs = 1 / Qs;
                    ss[0] *= fs, ss[1] *= fs, ss[2] *= fs
                  }
                }));
                break;
              case Us.c.ColorKind: {
                const Qs = ss.filter((ss => ss.material instanceof vT.StandardMaterial || null == ss.material)).length;
                if (0 == Qs) break;
                if (Qs != ss.length) {
                  Ls.e.Warn("Not converting vertex color space, as buffer is shared by StandardMaterials and other material types. Results may look incorrect.");
                  break
                }
                ls == Us.c.UNSIGNED_BYTE && Ls.e.Warn("Converting uint8 vertex colors to linear space. Results may look incorrect.");
                const Ts = new Ms.Color3,
                  Hs = new Ms.e,
                  as = this._babylonScene.tO().useExactSrgbConversions;
                (0, uf.j)(Ks, fs, ws, Ds, ls, Fs, vs, (ss => {
                  3 === ss.length ? (Ts.sH(ss, 0), Ts.toLinearSpaceToRef(Ts, as), Ts.toArray(ss, 0)) : (Hs.sH(ss, 0), Hs.toLinearSpaceToRef(Hs, as), Hs.toArray(ss, 0))
                }))
              }
            }
          }
          if (Qs.convertToRightHanded) {
            for (const ss of ws) {
              const Qs = Ts.get(ss),
                {
                  byteOffset: fs,
                  byteStride: ws,
                  componentCount: Ds,
                  type: ls,
                  count: Fs,
                  normalized: vs,
                  kind: Hs
                } = Yf(ss, Qs);
              switch (Hs) {
                case Us.c.PositionKind:
                case Us.c.NormalKind:
                case Us.c.TangentKind:
                  (0, uf.j)(Ks, fs, ws, Ds, ls, Fs, vs, (ss => {
                    ss[0] = -ss[0]
                  }))
              }
            }
            Qs.convertedToRightHandedBuffers.set(ls, Ks)
          }
          const Fs = this._bufferManager.createBufferView(Ks, Ds);
          Qs.setVertexBufferView(ls, Fs);
          const vs = new Map;
          for (const Qs of ws) {
            const ss = Ts.get(Qs),
              {
                kind: fs,
                totalVertices: ws
              } = Yf(Qs, ss);
            switch (fs) {
              case Us.c.MatricesIndicesKind:
              case Us.c.MatricesIndicesExtraKind:
                if (Qs.type == Us.c.FLOAT) {
                  const ss = Qs.getFloatData(ws);
                  null !== ss && vs.set(Qs, ss)
                }
            }
          }
          0 !== vs.size && Ls.e.Warn("Joint indices conversion needed: some joint indices are stored as floats in Babylon but GLTF requires UNSIGNED BYTES. We will perform the conversion but this might lead to unused data in the buffer.");
          const Hs = Array.from(vs.keys());
          for (const fs of Hs) {
            const ss = vs.get(fs);
            if (!ss) continue;
            const Ts = ss.some((ss => ss >= 256)),
              ws = new(Ts ? Uint16Array : Uint8Array)(ss.length);
            for (let Qs = 0; Qs < ss.length; Qs++) ws[Qs] = ss[Qs];
            const Ds = this._bufferManager.createBufferView(ws, 4 * (Ts ? 2 : 1));
            Qs.setRemappedBufferView(ls, fs, Ds)
          }
        }
        const Ks = Array.from(ws.keys());
        for (const ls of Ks) {
          const ss = ws.get(ls);
          if (!ss) continue;
          const fs = MT(ls, ss[0], this._bufferManager, this._bufferViews, this._accessors, Qs.convertToRightHanded);
          for (const Ts of ss) Qs.bindMorphDataToMesh(Ts, fs)
        }
      }
      async _exportNodeAsync(ss, Qs, fs) {
        let Ts = this._nodeMap.get(ss);
        if (void 0 !== Ts) return void(Qs.includes(Ts) || Qs.push(Ts));
        const ws = await this._createNodeAsync(ss, fs);
        if (ws) {
          Ts = this._nodes.length, this._nodes.push(ws), this._nodeMap.set(ss, Ts), fs.pushExportedNode(ss), Qs.push(Ts);
          const Ds = {
              name: "runtime animations",
              channels: [],
              samplers: []
            },
            Ks = [];
          this._babylonScene.animationGroups.length || (AT._CreateMorphTargetAnimationFromMorphTargetAnimations(ss, Ds, Ks, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, fs.convertToRightHanded, this._options.shouldExportAnimation), ss.animations.length && AT._CreateNodeAnimationFromNodeAnimations(ss, Ds, Ks, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, fs.convertToRightHanded, this._options.shouldExportAnimation)), Ds.channels.length && Ds.samplers.length && this._animations.push(Ds), Ks.forEach((ss => {
            ss.channels.length && ss.samplers.length && this._animations.push(ss)
          }))
        }
        const Ds = ws ? [] : Qs;
        for (const Ks of ss.getChildren()) await this._exportNodeAsync(Ks, Ds, fs);
        ws && Ds.length && (ws.children = Ds)
      }
      async _createNodeAsync(ss, Qs) {
        if (!this._shouldExportNode(ss)) return null;
        const fs = {};
        if (ss.name && (fs.name = ss.name), ss.metadata) {
          const Qs = this._options.metadataSelector(ss.metadata);
          Qs && (fs.extras = Qs)
        }
        if (ss instanceof Hs.e && (this._setNodeTransformation(fs, ss, Qs.convertToRightHanded), ss instanceof as.b)) {
          const Ts = ss instanceof Bs.c ? ss.zFs : ss;
          if (Ts.Zk && Ts.Zk.length > 0 && (fs.mesh = await this._exportMeshAsync(Ts, Qs)), ss.skeleton) {
            const Qs = this._skinMap.get(ss.skeleton);
            void 0 !== Qs && (void 0 === this._nodesSkinMap.get(Qs) && this._nodesSkinMap.set(Qs, []), this._nodesSkinMap.get(Qs)?.push(fs))
          }
        }
        if (ss instanceof If.f) {
          const Ts = this._camerasMap.get(ss);
          if (Ts) {
            void 0 === this._nodesCameraMap.get(Ts) && this._nodesCameraMap.set(Ts, []), this._setCameraTransformation(fs, ss, Qs.convertToRightHanded);
            const ws = ss.parent;
            if (null !== ws && Sf(ss, ws)) {
              const ss = this._nodeMap.get(ws);
              if (void 0 !== ss) {
                const Qs = this._nodes[ss];
                return of(fs, Qs), this._nodesCameraMap.get(Ts)?.push(Qs), null
              }
            }
            this._nodesCameraMap.get(Ts)?.push(fs)
          }
        }
        return await this._extensionsPostExportNodeAsync("exportNodeAsync", fs, ss, this._nodeMap, Qs.convertToRightHanded) ? fs : (Ls.e.Warn(`Not exporting node ${ss.name}`), null)
      }
      _exportIndices(ss, Qs, fs, Ts, ws, Ks, ls, Fs, vs) {
        let Us = null;
        vs.mode = function(ss) {
          switch (ss) {
            case Ds.c.TriangleFillMode:
              return 4;
            case Ds.c.TriangleStripDrawMode:
              return 5;
            case Ds.c.TriangleFanDrawMode:
              return 6;
            case Ds.c.PointListDrawMode:
            case Ds.c.PointFillMode:
              return 0;
            case Ds.c.LineLoopDrawMode:
              return 2;
            case Ds.c.LineListDrawMode:
              return 1;
            case Ds.c.LineStripDrawMode:
              return 3
          }
          throw new Error(`Unknown fill mode: ${ss}`)
        }(Ks);
        const Hs = ls !== Ds.c.CounterClockWiseSideOrientation && function(ss) {
          switch (ss) {
            case Ds.c.TriangleFillMode:
            case Ds.c.TriangleStripDrawMode:
            case Ds.c.TriangleFanDrawMode:
              return !0
          }
          return !1
        }(Ks);
        if (Hs) {
          if (Ks === Ds.c.TriangleStripDrawMode || Ks === Ds.c.TriangleFanDrawMode) throw new Error("Triangle strip/fan fill mode is not implemented");
          const ls = Qs ? new Uint32Array(Ts) : new Uint16Array(Ts);
          if (ss)
            for (let Qs = 0; Qs + 2 < Ts; Qs += 3) ls[Qs] = ss[fs + Qs] + ws, ls[Qs + 1] = ss[fs + Qs + 2] + ws, ls[Qs + 2] = ss[fs + Qs + 1] + ws;
          else
            for (let ss = 0; ss + 2 < Ts; ss += 3) ls[ss] = ss, ls[ss + 1] = ss + 2, ls[ss + 2] = ss + 1;
          Us = ls
        } else if (ss && 0 !== ws) {
          const Ds = Qs ? new Uint32Array(Ts) : new Uint16Array(Ts);
          for (let Qs = 0; Qs < Ts; Qs++) Ds[Qs] = ss[fs + Qs] + ws;
          Us = Ds
        } else ss && (Us = function(ss, Qs, fs, Ts) {
          let ws = ss;
          return 0 === Qs && fs === ss.length || (ws = Array.isArray(ss) ? ss.slice(Qs, Qs + fs) : ss.subarray(Qs, Qs + fs)), ws instanceof Int32Array ? new Uint32Array(ws.buffer, ws.byteOffset, ws.length) : Array.isArray(ws) ? Ts ? new Uint32Array(ws) : new Uint16Array(ws) : ws
        }(ss, fs, Ts, Qs));
        if (Us) {
          let Ds = Fs.getIndicesAccessor(ss, fs, Ts, ws, Hs);
          if (void 0 === Ds) {
            const Ks = this._bufferManager.createBufferView(Us),
              ls = Qs ? 5125 : 5123;
            this._accessors.push(this._bufferManager.createAccessor(Ks, "SCALAR", ls, Ts, 0)), Ds = this._accessors.length - 1, Fs.setIndicesAccessor(ss, fs, Ts, ws, Hs, Ds)
          }
          vs.indices = Ds
        }
      }
      _exportVertexBuffer(ss, Qs, fs, Ts, ws, Ds) {
        const Ks = ss.getKind();
        if (!bf(Ks)) return;
        if (Ks.startsWith("uv") && !this._options.exportUnusedUVs && (!Qs || !this._materialNeedsUVsSet.has(Qs))) return;
        let ls = ws.getVertexAccessor(ss, fs, Ts);
        if (void 0 === ls) {
          const Qs = ws.convertedToRightHandedBuffers.get(ss._buffer) || ss._buffer.getData(),
            Ds = Ks === Us.c.PositionKind ? function(ss, Qs, fs, Ts) {
              const {
                byteOffset: ws,
                byteStride: Ds,
                type: Ks,
                normalized: ls
              } = Qs, Fs = Qs.getSize(), vs = new Array(Fs).fill(1 / 0), Us = new Array(Fs).fill(-1 / 0);
              return (0, uf.j)(ss, ws + fs * Ds, Ds, Fs, Ks, Ts * Fs, ls, (ss => {
                for (let Qs = 0; Qs < Fs; Qs++) vs[Qs] = Math.min(vs[Qs], ss[Qs]), Us[Qs] = Math.max(Us[Qs], ss[Qs])
              })), {
                min: vs,
                max: Us
              }
            }(Qs, ss, fs, Ts) : void 0,
            Fs = (Ks === Us.c.MatricesIndicesKind || Ks === Us.c.MatricesIndicesExtraKind) && ss.type === Us.c.FLOAT,
            vs = Fs ? Us.c.UNSIGNED_BYTE : ss.type,
            Hs = Fs ? void 0 : ss.normalized,
            as = Fs ? ws.getRemappedBufferView(ss._buffer, ss) : ws.getVertexBufferView(ss._buffer),
            Bs = ss.byteOffset + fs * ss.byteStride;
          this._accessors.push(this._bufferManager.createAccessor(as, function(ss, Qs) {
            if (ss == Us.c.ColorKind) return Qs ? "VEC4" : "VEC3";
            switch (ss) {
              case Us.c.PositionKind:
              case Us.c.NormalKind:
                return "VEC3";
              case Us.c.TangentKind:
              case Us.c.MatricesIndicesKind:
              case Us.c.MatricesIndicesExtraKind:
              case Us.c.MatricesWeightsKind:
              case Us.c.MatricesWeightsExtraKind:
                return "VEC4";
              case Us.c.UVKind:
              case Us.c.UV2Kind:
              case Us.c.UV3Kind:
              case Us.c.UV4Kind:
              case Us.c.UV5Kind:
              case Us.c.UV6Kind:
                return "VEC2"
            }
            throw new Error(`Unknown kind ${ss}`)
          }(Ks, ws.hasVertexColorAlpha(ss)), vs, Ts, Bs, Ds, Hs)), ls = this._accessors.length - 1, ws.setVertexAccessor(ss, fs, Ts, ls)
        }
        Ds.attributes[function(ss) {
          switch (ss) {
            case Us.c.PositionKind:
              return "POSITION";
            case Us.c.NormalKind:
              return "NORMAL";
            case Us.c.TangentKind:
              return "TANGENT";
            case Us.c.ColorKind:
              return "COLOR_0";
            case Us.c.UVKind:
              return "TEXCOORD_0";
            case Us.c.UV2Kind:
              return "TEXCOORD_1";
            case Us.c.UV3Kind:
              return "TEXCOORD_2";
            case Us.c.UV4Kind:
              return "TEXCOORD_3";
            case Us.c.UV5Kind:
              return "TEXCOORD_4";
            case Us.c.UV6Kind:
              return "TEXCOORD_5";
            case Us.c.MatricesIndicesKind:
              return "JOINTS_0";
            case Us.c.MatricesIndicesExtraKind:
              return "JOINTS_1";
            case Us.c.MatricesWeightsKind:
              return "WEIGHTS_0";
            case Us.c.MatricesWeightsExtraKind:
              return "WEIGHTS_1"
          }
          throw new Error(`Unknown kind: ${ss}`)
        }(Ks)] = ls
      }
      async _exportMaterialAsync(ss, Qs, fs, Ts) {
        let ws = this._materialMap.get(ss);
        if (void 0 === ws) {
          const Ts = Qs && Object.keys(Qs).some((ss => ss.startsWith("uv")));
          if ((ss = ss instanceof FT.c ? ss.zQs[fs.materialIndex] : ss) instanceof CQ) ws = await this._materialExporter.exportPBRMaterialAsync(ss, Ts);
          else if (ss instanceof vT.StandardMaterial) ws = await this._materialExporter.exportStandardMaterialAsync(ss, Ts);
          else {
            if (!(ss instanceof sf)) return void Ls.e.Warn(`Unsupported material '${ss.name}' with type ${ss.getClassName()}`);
            ws = await this._materialExporter.exportOpenPBRMaterialAsync(ss, Ts)
          }
          this._materialMap.set(ss, ws)
        }
        Ts.material = ws
      }
      async _exportMeshAsync(ss, Qs) {
        let fs = Qs.getMesh(ss);
        if (void 0 !== fs) return fs;
        const Ts = {
          primitives: []
        };
        fs = this._meshes.length, this._meshes.push(Ts), Qs.setMesh(ss, fs);
        const ws = ss.isUnIndexed ? null : ss.BDs(),
          Ks = ss.geometry?.getVertexBuffers(),
          ls = Qs.getMorphTargetsFromMesh(ss),
          Fs = ss instanceof yT.c,
          vs = ss instanceof pT,
          Us = ss.Zk;
        if (Ks && Us && Us.length > 0)
          for (const Hs of Us) {
            const fs = {
                attributes: {}
              },
              Us = Hs.pO() || this._babylonScene.defaultMaterial;
            if (vs) {
              const Qs = {
                  name: Us.name
                },
                Ts = ss,
                ws = Ms.Color3.White(),
                Ds = Ts.material?.alpha ?? 1,
                Ks = Ts.greasedLineMaterial?.color ?? ws;
              (!Ks.equalsWithEpsilon(ws, pf.e) || Ds < 1) && (Qs.pbrMetallicRoughness = {
                baseColorFactor: [...Ks.aDs(), Ds]
              }), this._materials.push(Qs), fs.material = this._materials.length - 1
            } else if (Fs) {
              const Qs = {
                  name: Us.name
                },
                Ts = ss;
              (!Ts.color.equalsWithEpsilon(Ms.Color3.White(), pf.e) || Ts.alpha < 1) && (Qs.pbrMetallicRoughness = {
                baseColorFactor: [...Ts.color.aDs(), Ts.alpha]
              }), this._materials.push(Qs), fs.material = this._materials.length - 1
            } else await this._exportMaterialAsync(Us, Ks, Hs, fs);
            const as = Fs || vs ? Ds.c.LineListDrawMode : ss.overrideRenderingFillMode ?? Us.fillMode;
            let Bs = Us._getEffectiveOrientation(ss);
            Qs.wasAddedByNoopNode && !ss.Rm().useRightHandedSystem && (Bs = Bs === Ds.c.ClockWiseSideOrientation ? Ds.c.CounterClockWiseSideOrientation : Ds.c.ClockWiseSideOrientation), this._exportIndices(ws, ws ? (0, uf.d)(ws, Hs.indexCount, Hs.indexStart, Hs.verticesStart) : Hs.verticesCount > 65535, ws ? Hs.indexStart : Hs.verticesStart, ws ? Hs.indexCount : Hs.verticesCount, -Hs.verticesStart, as, Bs, Qs, fs);
            for (const ss of Object.values(Ks)) this._exportVertexBuffer(ss, Us, Hs.verticesStart, Hs.verticesCount, Qs, fs);
            if (ls) {
              fs.targets = [];
              for (const ss of ls) fs.targets.push(ss.attributes)
            }
            Ts.primitives.push(fs), this._extensionsPostExportMeshPrimitive(fs)
          }
        if (ls) {
          Ts.weights = [], Ts.extras || (Ts.extras = {}), Ts.extras.targetNames = [];
          for (const ss of ls) Ts.weights.push(ss.influence), Ts.extras.targetNames.push(ss.name)
        }
        return fs
      }
    }
    qT._ExtensionNames = new Array, qT._ExtensionFactories = {}, qT._ExtensionOrders = {};
    class mT {
      static async GLTFAsync(ss, Qs, fs) {
        fs && fs.exportWithoutWaitingForScene || await ss.whenReadyAsync();
        const Ts = new qT(ss, fs),
          ws = await Ts.generateGLTFAsync(Qs.replace(/\.[^/.]+$/, ""));
        return Ts.dispose(), ws
      }
      static async GLBAsync(ss, Qs, fs) {
        fs && fs.exportWithoutWaitingForScene || await ss.whenReadyAsync();
        const Ts = new qT(ss, fs),
          ws = await Ts.generateGLBAsync(Qs.replace(/\.[^/.]+$/, ""));
        return Ts.dispose(), ws
      }
    }
    const iT = "EXT_mesh_gpu_instancing";

    function VT(ss, Qs) {
      const fs = new Float32Array(3 * Qs);
      for (let Ts = 0; Ts < Qs; Ts++) fs[3 * Ts + 0] = ss[4 * Ts + 0], fs[3 * Ts + 1] = ss[4 * Ts + 1], fs[3 * Ts + 2] = ss[4 * Ts + 2];
      return fs
    }
    class ET {
      constructor(ss) {
        this.name = iT, this.enabled = !0, this.required = !1, this._instanceColorWarned = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportNodeAsync(ss, Qs, fs, Ts, ws, Ds) {
        return await new Promise((ss => {
          if (Qs && fs instanceof hT.d && fs.hasThinInstances && this._exporter) {
            this._wasUsed = !0;
            const ss = is.m.Zero(),
              Ts = is.d.Identity(),
              Ks = is.m.One(),
              ls = fs.thinInstanceGetWorldMatrices(),
              Fs = is.i.rO[2],
              vs = is.i.Quaternion[1],
              Us = is.i.rO[3];
            let Hs = !1,
              as = !1,
              Bs = !1;
            const Os = new Float32Array(3 * fs.CQs),
              As = new Float32Array(4 * fs.CQs),
              Ms = new Float32Array(3 * fs.CQs);
            let ys = 0;
            for (const Qs of ls) Qs.decompose(Us, vs, Fs), ws && (Xf(Fs), Rf(vs)), Os.set(Fs.aDs(), 3 * ys), As.set(vs.normalize().aDs(), 4 * ys), Ms.set(Us.aDs(), 3 * ys), Hs = Hs || !Fs.equalsWithEpsilon(ss), as = as || !vs.equalsWithEpsilon(Ts), Bs = Bs || !Us.equalsWithEpsilon(Ks), ys++;
            const es = {
              attributes: {}
            };
            Hs && (es.attributes.TRANSLATION = this._buildAccessor(Os, "VEC3", fs.CQs, Ds)), as && (es.attributes.ROTATION = this._buildAccessor(As, "VEC4", fs.CQs, Ds)), Bs && (es.attributes.SCALE = this._buildAccessor(Ms, "VEC3", fs.CQs, Ds));
            let ns = fs._userThinInstanceBuffersStorage?.data?.instanceColor;
            if (ns) {
              const ss = fs.CQs,
                Qs = "VEC3";
              fs.hasVertexAlpha && ns.length === 4 * ss ? (this._instanceColorWarned || (Ls.e.Warn("EXT_mesh_gpu_instancing: Exporting instance colors as RGB, alpha channel of instance color is not exported"), this._instanceColorWarned = !0), ns = VT(ns, ss)) : ns.length === 4 * ss && (ns = VT(ns, ss)), ns.length === 3 * ss && (es.attributes._COLOR_0 = this._buildAccessor(ns, Qs, ss, Ds))
            }
            Qs.extensions = Qs.extensions || {}, Qs.extensions[iT] = es
          }
          ss(Qs)
        }))
      }
      _buildAccessor(ss, Qs, fs, Ts) {
        const ws = Ts.createBufferView(ss),
          Ds = Ts.createAccessor(ws, Qs, 5126, fs);
        return this._exporter._accessors.push(Ds), this._exporter._accessors.length - 1
      }
    }
    let zT = !1;

    function YT() {
      zT || (zT = !0, qT.RegisterExtension(iT, (ss => new ET(ss))))
    }
    fs(42871);
    YT();
    var gT = fs(54716);

    function bT(ss, Qs, fs, Ts) {
      const ws = ss;
      let Ds = null,
        Ks = null,
        ls = null,
        Fs = null;
      const vs = {},
        Us = Qs.find((ss => "POSITION" === ss.dracoName));
      if (!Us) throw new Error("Draco: Missing position attribute for encoding.");
      if (!fs) {
        const ss = Us.data.length / Us.size;
        fs = new(ss > 65535 ? Uint32Array : Uint16Array)(ss);
        for (let Qs = 0; Qs < ss; Qs++) fs[Qs] = Qs
      }
      try {
        Ds = new ws.Encoder, Ks = new ws.MeshBuilder, ls = new ws.Mesh, Ks.AddFacesToMesh(ls, fs.length / 3, fs);
        const ss = new Map([
          [Float32Array, (ss, Qs, fs, Ts, ws, Ds) => ss.AddFloatAttribute(Qs, fs, Ts, ws, Ds)],
          [Uint32Array, (ss, Qs, fs, Ts, ws, Ds) => ss.AddUInt32Attribute(Qs, fs, Ts, ws, Ds)],
          [Uint16Array, (ss, Qs, fs, Ts, ws, Ds) => ss.AddUInt16Attribute(Qs, fs, Ts, ws, Ds)],
          [Uint8Array, (ss, Qs, fs, Ts, ws, Ds) => ss.AddUInt8Attribute(Qs, fs, Ts, ws, Ds)],
          [Int32Array, (ss, Qs, fs, Ts, ws, Ds) => ss.AddInt32Attribute(Qs, fs, Ts, ws, Ds)],
          [Int16Array, (ss, Qs, fs, Ts, ws, Ds) => ss.AddInt16Attribute(Qs, fs, Ts, ws, Ds)],
          [Int8Array, (ss, Qs, fs, Ts, ws, Ds) => ss.AddInt8Attribute(Qs, fs, Ts, ws, Ds)]
        ]);
        for (const fs of Qs) {
          fs.data instanceof Uint8ClampedArray && (fs.data = new Uint8Array(fs.data));
          const Qs = ss.get(fs.data.constructor),
            Fs = fs.data.length / fs.size;
          vs[fs.kind] = Qs(Ks, ls, ws[fs.dracoName], Fs, fs.size, fs.data), Ts.quantizationBits && Ts.quantizationBits[fs.dracoName] && Ds.SetAttributeQuantization(ws[fs.dracoName], Ts.quantizationBits[fs.dracoName])
        }
        Ts.method && Ds.SetEncodingMethod(ws[Ts.method]), void 0 !== Ts.encodeSpeed && void 0 !== Ts.decodeSpeed && Ds.SetSpeedOptions(Ts.encodeSpeed, Ts.decodeSpeed), Fs = new ws.DracoInt8Array;
        const Us = Ds.EncodeMeshToDracoBuffer(ls, Fs);
        if (Us <= 0) throw new Error("Draco: Failed to encode.");
        const Hs = new Int8Array(Us);
        for (let Qs = 0; Qs < Us; Qs++) Hs[Qs] = Fs.GetValue(Qs);
        return {
          data: Hs,
          attributeIds: vs
        }
      } finally {
        ls && ws.destroy(ls), Ks && ws.destroy(Ks), Ds && ws.destroy(Ds), Fs && ws.destroy(Fs)
      }
    }

    function WT() {
      let ss;
      onmessage = Qs => {
        const fs = Qs.data;
        switch (fs.id) {
          case "init": {
            fs.url && importScripts(fs.url);
            const Qs = fs.wasmBinary ? {
              wasmBinary: fs.wasmBinary
            } : {};
            ss = DracoEncoderModule(Qs), postMessage({
              id: "initDone"
            });
            break
          }
          case "encodeMesh":
            if (!ss) throw new Error("Draco: Encoder module is not available.");
            ss.then((ss => {
              const Qs = bT(ss, fs.attributes, fs.indices, fs.options);
              postMessage({
                id: "encodeMeshSuccess",
                encodedMeshData: Qs
              }, Qs ? [Qs.data.buffer] : void 0)
            })).catch((ss => {
              postMessage({
                id: "encodeMeshError",
                errorMessage: ss.message
              })
            }))
        }
      }
    }
    class XT {
      constructor(ss) {
        if (ss.workerPool) return void(this._workerPoolPromise = Promise.resolve(ss.workerPool));
        const Qs = ss.wasmBinary,
          fs = ss.numWorkers ?? ("object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1),
          Ts = fs && "function" === typeof Worker && "function" === typeof URL,
          ws = Ts || !ss.jsModule,
          Ds = ss.wasmUrl && ss.wasmBinaryUrl && "object" === typeof WebAssembly ? {
            url: ws ? hQ.k.GetBabylonScriptURL(ss.wasmUrl, !0) : "",
            wasmBinaryPromise: Qs ? Promise.resolve(Qs) : hQ.k.LoadFileAsync(hQ.k.GetBabylonScriptURL(ss.wasmBinaryUrl, !0))
          } : {
            url: ws ? hQ.k.GetBabylonScriptURL(ss.fallbackUrl) : "",
            wasmBinaryPromise: Promise.resolve(void 0)
          };
        Ts ? this._workerPoolPromise = Ds.wasmBinaryPromise.then((ss => {
          const Qs = this._getWorkerContent(),
            Ts = URL.createObjectURL(new Blob([Qs], {
              type: "application/javascript"
            }));
          return new gT.b(fs, (() => async function(ss, Qs, fs) {
            return await new Promise(((Ts, ws) => {
              const Ds = Qs => {
                  ss.removeEventListener("error", Ds), ss.removeEventListener("message", Ks), ws(Qs)
                },
                Ks = Qs => {
                  "initDone" === Qs.data.id && (ss.removeEventListener("error", Ds), ss.removeEventListener("message", Ks), Ts(ss))
                };
              if (ss.addEventListener("error", Ds), ss.addEventListener("message", Ks), Qs) {
                const Ts = Qs.slice(0);
                ss.postMessage({
                  id: "init",
                  url: fs,
                  wasmBinary: Ts
                }, [Ts])
              } else ss.postMessage({
                id: "init",
                url: fs
              })
            }))
          }(new Worker(Ts), ss, Ds.url)))
        })) : this._modulePromise = Ds.wasmBinaryPromise.then((async Qs => {
          if (!this._isModuleAvailable() && !ss.jsModule) {
            if (!Ds.url) throw new Error("Draco codec module is not available");
            await hQ.k.LoadBabylonScriptAsync(Ds.url)
          }
          return await this._createModuleAsync(Qs, ss.jsModule)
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

    function RT() {
      const ss = ss => !!ss && "object" === typeof ss;
      for (var Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
      return fs.reduce(((Qs, fs) => {
        const Ts = Object.keys(fs);
        for (const ws of Ts) {
          const Ts = Qs[ws],
            Ds = fs[ws];
          Array.isArray(Ts) && Array.isArray(Ds) ? Qs[ws] = Ts.concat(Ds) : ss(Ts) && ss(Ds) ? Qs[ws] = RT(Ts, Ds) : Qs[ws] = Ds
        }
        return Qs
      }), {})
    }

    function PT(ss) {
      return ss === Vs.n.PositionKind ? "POSITION" : ss === Vs.n.NormalKind ? "NORMAL" : ss === Vs.n.ColorKind ? "COLOR" : ss.startsWith(Vs.n.UVKind) ? "TEX_COORD" : "GENERIC"
    }
    const oT = {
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
    class ST extends XT {
      static get DefaultAvailable() {
        return !!((ss = ST.DefaultConfiguration).wasmUrl && (ss.wasmBinary || ss.wasmBinaryUrl) && "object" === typeof WebAssembly || ss.fallbackUrl);
        var ss
      }
      static get Default() {
        return ST._Default ?? (ST._Default = new ST), ST._Default
      }
      static ResetDefault(ss) {
        ST._Default && (ss || ST._Default.dispose(), ST._Default = null)
      }
      _isModuleAvailable() {
        return "undefined" !== typeof DracoEncoderModule
      }
      async _createModuleAsync(ss, Qs) {
        return {
          module: await (Qs || DracoEncoderModule)({
            wasmBinary: ss
          })
        }
      }
      _getWorkerContent() {
        return `${bT}(${WT})()`
      }
      constructor() {
        super(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ST.DefaultConfiguration)
      }
      async _encodeAsync(ss, Qs, fs) {
        const Ts = fs ? RT(oT, fs) : oT;
        if (this._workerPoolPromise) {
          const fs = await this._workerPoolPromise;
          return await new Promise(((ws, Ds) => {
            fs.push(((fs, Ks) => {
              const ls = ss => {
                  fs.removeEventListener("error", ls), fs.removeEventListener("message", Fs), Ds(ss), Ks()
                },
                Fs = ss => {
                  "encodeMeshSuccess" === ss.data.id ? (fs.removeEventListener("error", ls), fs.removeEventListener("message", Fs), ws(ss.data.encodedMeshData), Ks()) : "encodeMeshError" === ss.data.id && (fs.removeEventListener("error", ls), fs.removeEventListener("message", Fs), Ds(new Error(ss.data.errorMessage)), Ks())
                };
              fs.addEventListener("error", ls), fs.addEventListener("message", Fs);
              const vs = [];
              for (const Qs of ss) vs.push(Qs.data.buffer);
              Qs && vs.push(Qs.buffer), fs.postMessage({
                id: "encodeMesh",
                attributes: ss,
                indices: Qs,
                options: Ts
              }, vs)
            }))
          }))
        }
        if (this._modulePromise) {
          return bT((await this._modulePromise).module, ss, Qs, Ts)
        }
        throw new Error("Draco: Encoder module is not available")
      }
      async encodeMeshAsync(ss, Qs) {
        if (0 == ss.getTotalVertices()) throw new Error("Draco: Cannot encode geometry with no vertices.");
        ss instanceof hT.d && ss.morphTargetManager && "MESH_EDGEBREAKER_ENCODING" === Qs?.method && (Ls.e.Warn("Draco: Cannot use EDGEBREAKER encoding method with morph targets. Falling back to SEQUENTIAL method."), Qs.method = "MESH_SEQUENTIAL_ENCODING");
        const fs = function(ss) {
            let Qs = ss.BDs(void 0, !0);
            return !Qs || Qs instanceof Uint32Array || Qs instanceof Uint16Array || (Qs = ((0, uf.d)(Qs, Qs.length) ? Uint32Array : Uint16Array).from(Qs)), Qs
          }(ss),
          Ts = function(ss, Qs) {
            const fs = [];
            for (const Ts of ss.getVerticesDataKinds()) {
              if (Qs?.includes(Ts)) {
                if (Ts === Vs.n.PositionKind) throw new Error("Draco: Cannot exclude position attribute from encoding.");
                continue
              }
              const ws = ss.getVertexBuffer(Ts),
                Ds = ws.getSize(),
                Ks = (0, uf.r)(ws.getData(), Ds, ws.type, ws.byteOffset, ws.byteStride, ss.getTotalVertices(), !0);
              fs.push({
                kind: Ts,
                dracoName: PT(Ts),
                size: Ds,
                data: Ks
              })
            }
            return fs
          }(ss, Qs?.excludedAttributes);
        return await this._encodeAsync(Ts, fs, Qs)
      }
    }
    ST.DefaultConfiguration = {
      wasmUrl: `${hQ.k._DefaultCdnUrl}/draco_encoder_wasm_wrapper.js`,
      wasmBinaryUrl: `${hQ.k._DefaultCdnUrl}/draco_encoder.wasm`,
      fallbackUrl: `${hQ.k._DefaultCdnUrl}/draco_encoder.js`
    }, ST._Default = null;
    const sw = "KHR_draco_mesh_compression";
    class Qw {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(ss) {
        this.name = sw, this.required = !0, this._bufferViewsUsed = new Set, this._accessorsUsed = new Set, this._encodePromises = [], this._wasUsed = !1, this.enabled = "Draco" === ss.options.meshCompressionMethod && ST.DefaultAvailable
      }
      dispose() {}
      postExportMeshPrimitive(ss, Qs, fs) {
        if (!this.enabled) return;
        if (4 !== ss.mode && 5 !== ss.mode) return void Ls.e.Warn("Cannot compress primitive with mode " + ss.mode + ".");
        const Ts = [],
          ws = [];
        let Ds = null;
        if (void 0 !== ss.indices) {
          const Ks = fs[ss.indices],
            ls = Qs.getBufferView(Ks);
          Ds = Qs.getData(ls).slice(), Ts.push(ls), ws.push(Ks)
        }
        const Ks = [];
        for (const [Us, Hs] of Object.entries(ss.attributes)) {
          const ss = fs[Hs],
            Ds = Qs.getBufferView(ss),
            Fs = gf(ss.type),
            vs = (0, uf.r)(Qs.getData(Ds), Fs, ss.componentType, ss.byteOffset || 0, Ds.byteStride || (0, uf.p)(ss.componentType) * Fs, ss.count, !0);
          Ks.push({
            kind: Us,
            dracoName: (ls = Us, "POSITION" === ls ? "POSITION" : "NORMAL" === ls ? "NORMAL" : ls.startsWith("COLOR") ? "COLOR" : ls.startsWith("TEXCOORD") ? "TEX_COORD" : "GENERIC"),
            size: gf(ss.type),
            data: vs
          }), Ts.push(Ds), ws.push(ss)
        }
        var ls;
        const Fs = {
            method: ss.targets ? "MESH_SEQUENTIAL_ENCODING" : "MESH_EDGEBREAKER_ENCODING"
          },
          vs = ST.Default._encodeAsync(Ks, Ds, Fs).then((fs => {
            const Ds = {
                bufferView: -1,
                attributes: fs.attributeIds
              },
              Ks = Qs.createBufferView(fs.data);
            Qs.setBufferView(Ds, Ks);
            for (const ss of Ts) this._bufferViewsUsed.add(ss);
            for (const ss of ws) this._accessorsUsed.add(ss);
            ss.extensions || (ss.extensions = {}), ss.extensions[sw] = Ds
          })).catch((ss => {
            Ls.e.Error("KHR_draco_mesh_compression: Failed to export Draco-encoded primitive. Resulting glTF may be invalid. " + ss.message)
          }));
        this._encodePromises.push(vs), this._wasUsed = !0
      }
      async preGenerateBinaryAsync(ss) {
        this.enabled && (await Promise.all(this._encodePromises), this._bufferViewsUsed.forEach((Qs => {
          ss.getPropertiesWithBufferView(Qs).every((ss => this._accessorsUsed.has(ss))) && ss.removeBufferView(Qs)
        })), this._bufferViewsUsed.clear(), this._accessorsUsed.clear())
      }
    }
    let fw = !1;

    function Tw() {
      fw || (fw = !0, qT.RegisterExtension(sw, (ss => new Qw(ss))))
    }
    Tw();
    var ww = fs(54411);
    const Dw = "KHR_lights_punctual",
      Kw = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        range: Number.MAX_VALUE
      },
      lw = {
        innerConeAngle: 0,
        outerConeAngle: Math.PI / 4
      },
      Fw = is.m.Backward();
    class vw {
      constructor(ss) {
        this.name = Dw, this.enabled = !0, this.required = !1, this._exporter = ss
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[Dw] = this._lights
      }
      async postExportNodeAsync(ss, Qs, fs, Ts, ws) {
        return await new Promise((Ds => {
          if (!(fs instanceof OT.c)) return void Ds(Qs);
          const Ks = fs.getTypeID() == OT.c.LIGHTTYPEID_POINTLIGHT ? "point" : fs.getTypeID() == OT.c.LIGHTTYPEID_DIRECTIONALLIGHT ? "directional" : fs.getTypeID() == OT.c.LIGHTTYPEID_SPOTLIGHT ? "spot" : null;
          if (!Ks || !(fs instanceof ww.b)) return Ls.e.Warn(`${ss}: Light ${fs.name} is not supported in ${Dw}`), void Ds(Qs);
          if (fs.falloffType !== OT.c.FALLOFF_GLTF && Ls.e.Warn(`${ss}: Light falloff for ${fs.name} does not match the ${Dw} specification!`), !fs.position.Dvs(0, 0, 0)) {
            const ss = is.i.rO[0].RJ(fs.position);
            ws && Xf(ss), Qs.translation = ss.aDs()
          }
          if ("point" !== Ks) {
            const ss = fs.direction.normalizeToRef(is.i.rO[0]);
            ws && Xf(ss);
            const Ts = is.d.FromUnitVectorsToRef(Fw, ss, is.i.Quaternion[0]);
            is.d.IsIdentity(Ts) || (Qs.rotation = Ts.aDs())
          }
          const ls = {
            type: Ks,
            name: fs.name,
            color: fs.diffuse.aDs(),
            intensity: fs.intensity,
            range: fs.range
          };
          if (QT(ls, Kw), "spot" === Ks) {
            const ss = fs;
            ls.spot = {
              innerConeAngle: ss.innerAngle / 2,
              outerConeAngle: ss.angle / 2
            }, QT(ls.spot, lw)
          }
          this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(ls);
          const Fs = {
              light: this._lights.lights.length - 1
            },
            vs = fs.parent;
          if (vs && Sf(fs, vs)) {
            const ss = Ts.get(vs);
            if (ss) {
              const fs = this._exporter._nodes[ss];
              return of(Qs, fs), fs.extensions || (fs.extensions = {}), fs.extensions[Dw] = Fs, void Ds(null)
            }
          }
          Qs.extensions || (Qs.extensions = {}), Qs.extensions[Dw] = Fs, Ds(Qs)
        }))
      }
    }
    let Uw = !1;

    function Hw() {
      Uw || (Uw = !0, qT.RegisterExtension(Dw, (ss => new vw(ss))))
    }
    Hw();
    const aw = "KHR_interactivity";
    class Bw {
      constructor(ss) {
        this._exporter = ss, this.name = aw, this.enabled = !!ss.options.khrInteractivity, this.required = ss.options.khrInteractivity?.required ?? !1
      }
      dispose() {
        this._exporter = null
      }
      get wasUsed() {
        return this.enabled
      }
      onExporting() {
        var ss, Qs, fs;
        const Ts = this._exporter.options.khrInteractivity;
        if (!Ts) return;
        const ws = Ts.build({
          getNodeCount: () => this._exporter._nodes.length,
          getNodeIndex: ss => this._exporter._getNodeIndex(ss),
          getAnimationIndex: ss => this._exporter._getAnimationIndex(ss),
          getCameraIndex: ss => this._exporter._getCameraIndex(ss),
          getMaterialIndex: ss => this._exporter._getMaterialIndex(ss),
          getRootIndex: (ss, Qs) => this._exporter._getRootIndex(ss, Qs),
          setNodeExtension: (ss, Qs, fs) => this._exporter._setNodeExtension(ss, Qs, fs)
        });
        this._exporter._glTF.extensions[aw] = ws;
        for (const Ds of Ts.additionalExtensionsUsed)(ss = this._exporter._glTF).extensionsUsed || (ss.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(Ds) && this._exporter._glTF.extensionsUsed.push(Ds);
        for (const Ds of Ts.additionalExtensionsRequired)(Qs = this._exporter._glTF).extensionsUsed || (Qs.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(Ds) && this._exporter._glTF.extensionsUsed.push(Ds), (fs = this._exporter._glTF).extensionsRequired || (fs.extensionsRequired = []), -1 === this._exporter._glTF.extensionsRequired.indexOf(Ds) && this._exporter._glTF.extensionsRequired.push(Ds)
      }
    }
    let Ow = !1;

    function Aw() {
      Ow || (Ow = !0, qT.RegisterExtension(aw, (ss => new Bw(ss)), 200))
    }
    Aw();
    const Mw = "EXT_lights_area",
      yw = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        size: 1
      },
      ew = {
        aspect: 1
      },
      nw = is.m.Backward();
    class Nw {
      constructor(ss) {
        this.name = Mw, this.enabled = !0, this.required = !1, this._exporter = ss
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[Mw] = this._lights
      }
      async postExportNodeAsync(ss, Qs, fs, Ts, ws) {
        return await new Promise((Ds => {
          if (!(fs instanceof OT.c)) return void Ds(Qs);
          const Ks = fs.getTypeID() == OT.c.LIGHTTYPEID_RECT_AREALIGHT ? "rect" : null;
          if (!Ks) return Ls.e.Warn(`${ss}: Light ${fs.name} is not supported in ${Mw}`), void Ds(Qs);
          const ls = fs;
          if (ls.falloffType !== OT.c.FALLOFF_GLTF && Ls.e.Warn(`${ss}: Light falloff for ${fs.name} does not match the ${Mw} specification!`), !ls.position.Dvs(0, 0, 0)) {
            const ss = is.i.rO[0].RJ(ls.position);
            ws && Xf(ss), Qs.translation = ss.aDs()
          }
          const Fs = is.m.Forward();
          ws && Xf(Fs);
          const vs = is.d.FromUnitVectorsToRef(nw, Fs, is.i.Quaternion[0]);
          is.d.IsIdentity(vs) || (Qs.rotation = vs.aDs());
          const Us = {
            type: Ks,
            name: ls.name,
            color: ls.diffuse.aDs(),
            intensity: ls.intensity,
            size: ls.height,
            rect: {
              aspect: ls.width / ls.height
            }
          };
          QT(Us, yw), Us.rect && QT(Us.rect, ew), this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(Us);
          const Hs = {
              light: this._lights.lights.length - 1
            },
            as = fs.parent;
          if (as && Sf(ls, as)) {
            const ss = Ts.get(as);
            if (ss) {
              const fs = this._exporter._nodes[ss];
              return of(Qs, fs), fs.extensions || (fs.extensions = {}), fs.extensions[Mw] = Hs, void Ds(null)
            }
          }
          Qs.extensions || (Qs.extensions = {}), Qs.extensions[Mw] = Hs, Ds(Qs)
        }))
      }
    }
    let Gw = !1;

    function jw() {
      Gw || (Gw = !0, qT.RegisterExtension(Mw, (ss => new Nw(ss))))
    }
    jw();
    const Cw = "KHR_materials_anisotropy";
    class kw {
      constructor(ss) {
        this.name = Cw, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._anisoTexturesMap = {}, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, Qs, fs) {
        const Ts = [];
        if (fs instanceof CQ) {
          if (fs.anisotropy.isEnabled && !fs.anisotropy.legacy) return fs.anisotropy.texture && Ts.push(fs.anisotropy.texture), Ts
        } else if (fs instanceof sf && fs.specularRoughnessAnisotropy > 0) {
          const ss = function(ss) {
            const Qs = ss.specularRoughnessAnisotropyTexture,
              fs = ss.geometryTangentTexture;
            return `${Qs&&Qs.getInternalTexture()?Qs.getInternalTexture().uniqueId:"NoStrength"}_${fs&&fs.getInternalTexture()?fs.getInternalTexture().uniqueId:"NoTangent"}`
          }(fs);
          if (this._anisoTexturesMap[ss]) Ts.push(this._anisoTexturesMap[ss]);
          else {
            const Qs = await async function(ss) {
              const Qs = ss.Rm(),
                fs = ss.specularRoughnessAnisotropyTexture,
                Ts = ss.geometryTangentTexture;
              return fs || Ts ? await Ff("AnisotropyTexture", Hf(Ts ? vf(Ts, 0) : Uf(1), Ts ? vf(Ts, 1) : Uf(0), fs ? vf(fs, 0) : Uf(1)), Qs) : null
            }(fs);
            Qs && (Ts.push(Qs), this._anisoTexturesMap[ss] = Qs)
          }
          return Ts
        }
        return []
      }
      postExportMaterialAsync(ss, Qs, fs) {
        return new Promise((ss => {
          var Ts;
          if (fs instanceof CQ) {
            if (!fs.anisotropy.isEnabled || fs.anisotropy.legacy) return void ss(Qs);
            this._wasUsed = !0, Qs.extensions = Qs.extensions || {};
            const Ts = this._exporter._materialExporter.getTextureInfo(fs.anisotropy.texture),
              ws = {
                anisotropyStrength: fs.anisotropy.intensity,
                anisotropyRotation: fs.anisotropy.angle,
                anisotropyTexture: Ts ?? void 0
              };
            null !== ws.anisotropyTexture && this._exporter._materialNeedsUVsSet.add(fs), Qs.extensions[Cw] = ws
          } else if (fs instanceof sf && fs.specularRoughnessAnisotropy > 0) {
            this._wasUsed = !0, Qs.extensions = Qs.extensions || {};
            let ws = fs.specularRoughnessTexture;
            fs._useRoughnessFromMetallicTextureGreen && (ws = fs.baseMetalnessTexture);
            const Ds = this._anisoTexturesMap[fs.id];
            if (!ws && !Ds) {
              let Ts = fs.specularRoughness,
                ws = fs.specularRoughnessAnisotropy;
              if (!fs._useGltfStyleAnisotropy) {
                const ss = function(ss, Qs) {
                  const fs = ss * ss,
                    Ts = fs * Math.sqrt(2 / (1 + (1 - Qs) * (1 - Qs))),
                    ws = (1 - Qs) * Ts;
                  return {
                    newBaseRoughness: Math.sqrt(ws),
                    newAnisotropyStrength: Math.min(Math.sqrt((Ts - fs) / Math.max(1 - fs, 1e-4)), 1)
                  }
                }(fs.specularRoughness, fs.specularRoughnessAnisotropy);
                Ts = ss.newBaseRoughness, ws = ss.newAnisotropyStrength
              }
              Qs.pbrMetallicRoughness && (Qs.pbrMetallicRoughness.roughnessFactor = Ts);
              const Ds = {
                anisotropyStrength: ws,
                anisotropyRotation: fs.geometryTangentAngle + .5 * Math.PI,
                anisotropyTexture: void 0
              };
              return Qs.extensions[Cw] = Ds, ss(Qs)
            }
            const Ks = Ds ? this._exporter._materialExporter.getTextureInfo(Ds) : null,
              ls = {
                anisotropyStrength: fs.specularRoughnessAnisotropy,
                anisotropyRotation: fs.geometryTangentAngle,
                anisotropyTexture: Ks || void 0,
                extensions: {}
              };
            fs._useGltfStyleAnisotropy || (Qs.extensions.KHR_materials_openpbr = {}, (Ts = this._exporter._glTF).extensionsUsed || (Ts.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr")), this._exporter._materialNeedsUVsSet.add(fs), Qs.extensions[Cw] = ls
          }
          ss(Qs)
        }))
      }
    }
    let hw = !1;

    function Zw() {
      hw || (hw = !0, qT.RegisterExtension(Cw, (ss => new kw(ss))))
    }
    Zw();
    const Lw = "KHR_materials_clearcoat";

    function dw(ss, Qs) {
      const fs = new ts.f(Qs.name, Qs.Rm());
      return fs._texture = ss, fs.coordinatesIndex = Qs.coordinatesIndex, Qs instanceof ts.f && (fs.uOffset = Qs.uOffset, fs.vOffset = Qs.vOffset, fs.uScale = Qs.uScale, fs.vScale = Qs.vScale, fs.wAng = Qs.wAng), fs.wrapU = Qs.wrapU, fs.wrapV = Qs.wrapV, fs
    }
    class tw {
      constructor(ss) {
        this.name = Lw, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = ss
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
      async postExportMaterialAdditionalTexturesAsync(ss, Qs, fs) {
        const Ts = [];
        if (fs instanceof CQ) {
          if (fs.clearCoat.isEnabled) return fs.clearCoat.texture && Ts.push(fs.clearCoat.texture), !fs.clearCoat.useRoughnessFromMainTexture && fs.clearCoat.textureRoughness && Ts.push(fs.clearCoat.textureRoughness), fs.clearCoat.bumpTexture && Ts.push(fs.clearCoat.bumpTexture), Ts
        } else if (fs instanceof sf && fs.coatWeight > 0) {
          let ss = !1;
          if (fs.coatWeightTexture ? fs.coatRoughnessTexture ? fs._useCoatRoughnessFromGreenChannel && fs.coatWeightTexture.getInternalTexture() === fs.coatRoughnessTexture.getInternalTexture() ? (Ts.push(fs.coatWeightTexture), Ts.push(fs.coatRoughnessTexture)) : ss = !0 : Ts.push(fs.coatWeightTexture) : fs.coatRoughnessTexture && (fs._useCoatRoughnessFromGreenChannel ? Ts.push(fs.coatRoughnessTexture) : ss = !0), ss) {
            const ss = function(ss) {
              const Qs = ss.coatWeightTexture,
                fs = Qs && Qs.getInternalTexture() ? Qs.getInternalTexture().uniqueId : "NoCoat",
                Ts = ss.coatRoughnessTexture;
              return `${fs}_${Ts&&Ts.getInternalTexture()?Ts.getInternalTexture().uniqueId:"NoRoughness"}`
            }(fs);
            if (!this._cachedInternalTexturesMap[ss]) {
              const Qs = await async function(ss) {
                const Qs = ss.Rm(),
                  fs = ss.coatWeightTexture,
                  Ts = ss.coatRoughnessTexture;
                return fs || Ts ? (await Ff("CoatTexture", Hf(fs ? vf(fs, 0) : Uf(1), Ts ? vf(Ts, ss._useCoatRoughnessFromGreenChannel ? 1 : 0) : Uf(1)), Qs)).getInternalTexture() : null
              }(fs);
              Qs && (this._cachedInternalTexturesMap[ss] = Qs)
            }
            this._cachedInternalTexturesMap[ss] && (fs.coatWeightTexture && (this._mergedTexturesMap[fs.coatWeightTexture.uniqueId] = dw(this._cachedInternalTexturesMap[ss], fs.coatWeightTexture), Ts.push(this._mergedTexturesMap[fs.coatWeightTexture.uniqueId])), fs.coatRoughnessTexture && (this._mergedTexturesMap[fs.coatRoughnessTexture.uniqueId] = dw(this._cachedInternalTexturesMap[ss], fs.coatRoughnessTexture), Ts.push(this._mergedTexturesMap[fs.coatRoughnessTexture.uniqueId])))
          }
          return fs.geometryCoatNormalTexture && Ts.push(fs.geometryCoatNormalTexture), Ts
        }
        return []
      }
      postExportMaterialAsync(ss, Qs, fs) {
        return new Promise((ss => {
          if (fs instanceof CQ) {
            if (!fs.clearCoat.isEnabled) return void ss(Qs);
            this._wasUsed = !0, Qs.extensions = Qs.extensions || {};
            const Ts = this._exporter._materialExporter.getTextureInfo(fs.clearCoat.texture);
            let ws;
            ws = fs.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(fs.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(fs.clearCoat.textureRoughness), fs.clearCoat.isTintEnabled && hQ.k.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${fs.name}`), fs.clearCoat.remapF0OnInterfaceChange && hQ.k.Warn(`Clear Color F0 remapping is not supported for glTF export. Ignoring for: ${fs.name}`);
            const Ds = this._exporter._materialExporter.getTextureInfo(fs.clearCoat.bumpTexture),
              Ks = {
                clearcoatFactor: fs.clearCoat.intensity,
                clearcoatTexture: Ts ?? void 0,
                clearcoatRoughnessFactor: fs.clearCoat.roughness,
                clearcoatRoughnessTexture: ws ?? void 0,
                clearcoatNormalTexture: Ds ?? void 0
              };
            null === Ks.clearcoatTexture && null === Ks.clearcoatRoughnessTexture && null === Ks.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(fs), Qs.extensions[Lw] = Ks
          } else if (fs instanceof sf) {
            if (0 == fs.coatWeight) return void ss(Qs);
            let Ts, ws, Ds, Ks;
            this._wasUsed = !0, Qs.extensions = Qs.extensions || {}, fs.coatWeightTexture && (Ts = this._mergedTexturesMap[fs.coatWeightTexture.uniqueId], ws = this._exporter._materialExporter.getTextureInfo(Ts)), fs.coatRoughnessTexture && (Ds = this._mergedTexturesMap[fs.coatRoughnessTexture.uniqueId], Ks = this._exporter._materialExporter.getTextureInfo(Ds)), fs.coatColorTexture && hQ.k.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${fs.name}`);
            const ls = this._exporter._materialExporter.getTextureInfo(fs.geometryCoatNormalTexture),
              Fs = {
                clearcoatFactor: fs.coatWeight,
                clearcoatTexture: ws ?? void 0,
                clearcoatRoughnessFactor: fs.coatRoughness,
                clearcoatRoughnessTexture: Ks ?? void 0,
                clearcoatNormalTexture: ls ?? void 0
              };
            null === Fs.clearcoatTexture && null === Fs.clearcoatRoughnessTexture && null === Fs.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(fs), Qs.extensions[Lw] = Fs
          }
          ss(Qs)
        }))
      }
    }
    let Jw = !1;

    function rw() {
      Jw || (Jw = !0, qT.RegisterExtension(Lw, (ss => new tw(ss))))
    }
    rw();
    const uw = "KHR_materials_coat";

    function Iw(ss) {
      const Qs = ss.coatRoughnessAnisotropyTexture,
        fs = ss.geometryCoatTangentTexture;
      return `${Qs&&Qs.getInternalTexture()?Qs.getInternalTexture().uniqueId:"NoStrength"}_${fs&&fs.getInternalTexture()?fs.getInternalTexture().uniqueId:"NoTangent"}`
    }

    function pw(ss, Qs) {
      const fs = new ts.f(Qs.name, Qs.Rm());
      return fs._texture = ss, fs.coordinatesIndex = Qs.coordinatesIndex, Qs instanceof ts.f && (fs.uOffset = Qs.uOffset, fs.vOffset = Qs.vOffset, fs.uScale = Qs.uScale, fs.vScale = Qs.vScale, fs.wAng = Qs.wAng), fs.wrapU = Qs.wrapU, fs.wrapV = Qs.wrapV, fs
    }
    class xw {
      constructor(ss) {
        this.name = uw, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = ss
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
      async postExportMaterialAdditionalTexturesAsync(ss, Qs, fs) {
        const Ts = [];
        if (fs instanceof CQ) {
          if (fs.clearCoat.isEnabled) return fs.clearCoat.texture && Ts.push(fs.clearCoat.texture), !fs.clearCoat.useRoughnessFromMainTexture && fs.clearCoat.textureRoughness && Ts.push(fs.clearCoat.textureRoughness), fs.clearCoat.bumpTexture && Ts.push(fs.clearCoat.bumpTexture), fs.clearCoat.tintTexture && Ts.push(fs.clearCoat.tintTexture), Ts
        } else if (fs instanceof sf && fs.coatWeight > 0) {
          let ss = !1;
          if (fs.coatWeightTexture ? fs.coatRoughnessTexture ? fs._useCoatRoughnessFromGreenChannel && fs.coatWeightTexture.getInternalTexture() === fs.coatRoughnessTexture.getInternalTexture() ? (Ts.push(fs.coatWeightTexture), Ts.push(fs.coatRoughnessTexture)) : ss = !0 : Ts.push(fs.coatWeightTexture) : fs.coatRoughnessTexture && (fs._useCoatRoughnessFromGreenChannel ? Ts.push(fs.coatRoughnessTexture) : ss = !0), ss) {
            const ss = function(ss) {
              const Qs = ss.coatWeightTexture,
                fs = Qs && Qs.getInternalTexture() ? Qs.getInternalTexture().uniqueId : "NoCoat",
                Ts = ss.coatRoughnessTexture;
              return `${fs}_${Ts&&Ts.getInternalTexture()?Ts.getInternalTexture().uniqueId:"NoRoughness"}`
            }(fs);
            if (!this._cachedInternalTexturesMap[ss]) {
              const Qs = await async function(ss) {
                const Qs = ss.Rm(),
                  fs = ss.coatWeightTexture,
                  Ts = ss.coatRoughnessTexture;
                return fs || Ts ? (await Ff("CoatTexture", Hf(fs ? vf(fs, 0) : Uf(1), Ts ? vf(Ts, ss._useCoatRoughnessFromGreenChannel ? 1 : 0) : Uf(1)), Qs)).getInternalTexture() : null
              }(fs);
              Qs && (this._cachedInternalTexturesMap[ss] = Qs)
            }
            this._cachedInternalTexturesMap[ss] && (fs.coatWeightTexture && (this._mergedTexturesMap[fs.coatWeightTexture.uniqueId] = pw(this._cachedInternalTexturesMap[ss], fs.coatWeightTexture), Ts.push(this._mergedTexturesMap[fs.coatWeightTexture.uniqueId])), fs.coatRoughnessTexture && (this._mergedTexturesMap[fs.coatRoughnessTexture.uniqueId] = pw(this._cachedInternalTexturesMap[ss], fs.coatRoughnessTexture), Ts.push(this._mergedTexturesMap[fs.coatRoughnessTexture.uniqueId])))
          }
          if (fs.geometryCoatNormalTexture && Ts.push(fs.geometryCoatNormalTexture), fs.coatColorTexture && Ts.push(fs.coatColorTexture), fs.coatRoughnessAnisotropy > 0) {
            const ss = Iw(fs);
            if (this._mergedTexturesMap[ss]) Ts.push(this._mergedTexturesMap[ss]);
            else {
              const Qs = await async function(ss) {
                const Qs = ss.Rm(),
                  fs = ss.coatRoughnessAnisotropyTexture,
                  Ts = ss.geometryCoatTangentTexture;
                return fs || Ts ? await Ff("AnisotropyTexture", Hf(Ts ? vf(Ts, 0) : Uf(1), Ts ? vf(Ts, 1) : Uf(0), fs ? vf(fs, 0) : Uf(1)), Qs) : null
              }(fs);
              Qs && (Ts.push(Qs), this._mergedTexturesMap[ss] = Qs)
            }
            return Ts
          }
          return Ts
        }
        return []
      }
      postExportMaterialAsync(ss, Qs, fs) {
        return new Promise((ss => {
          var Ts;
          if (fs instanceof CQ) {
            if (!fs.clearCoat.isEnabled) return void ss(Qs);
            this._wasUsed = !0, Qs.extensions = Qs.extensions || {};
            const Ts = this._exporter._materialExporter.getTextureInfo(fs.clearCoat.texture);
            let ws, Ds;
            ws = fs.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(fs.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(fs.clearCoat.textureRoughness), fs.clearCoat.isTintEnabled && (Ds = this._exporter._materialExporter.getTextureInfo(fs.clearCoat.tintTexture));
            const Ks = this._exporter._materialExporter.getTextureInfo(fs.clearCoat.bumpTexture),
              ls = fs.clearCoat.indexOfRefraction,
              Fs = {
                coatFactor: fs.clearCoat.intensity,
                coatTexture: Ts ?? void 0,
                coatRoughnessFactor: fs.clearCoat.roughness,
                coatRoughnessTexture: ws ?? void 0,
                coatNormalTexture: Ks ?? void 0,
                coatColorFactor: fs.clearCoat.tintColor.aDs(),
                coatColorTexture: Ds ?? void 0,
                coatIor: 1.5 !== ls ? ls : void 0
              };
            null === Fs.coatTexture && null === Fs.coatRoughnessTexture && null === Fs.coatRoughnessTexture && null === Fs.coatColorTexture || this._exporter._materialNeedsUVsSet.add(fs), Qs.extensions[uw] = Fs
          } else if (fs instanceof sf) {
            if (0 == fs.coatWeight) return void ss(Qs);
            let ws, Ds, Ks, ls;
            this._wasUsed = !0, Qs.extensions = Qs.extensions || {}, fs.coatWeightTexture && (ws = this._mergedTexturesMap[fs.coatWeightTexture.uniqueId] ? this._mergedTexturesMap[fs.coatWeightTexture.uniqueId] : fs.coatWeightTexture, Ds = this._exporter._materialExporter.getTextureInfo(ws)), fs.coatRoughnessTexture && (Ks = this._mergedTexturesMap[fs.coatRoughnessTexture.uniqueId] ? this._mergedTexturesMap[fs.coatRoughnessTexture.uniqueId] : fs.coatRoughnessTexture, ls = this._exporter._materialExporter.getTextureInfo(Ks));
            const Fs = this._exporter._materialExporter.getTextureInfo(fs.geometryCoatNormalTexture),
              vs = this._exporter._materialExporter.getTextureInfo(fs.coatColorTexture),
              Us = fs.coatIor,
              Hs = fs.coatDarkening,
              as = fs.coatRoughnessTexture,
              Bs = Iw(fs),
              Os = this._mergedTexturesMap[Bs];
            let As, Ms = 0,
              ys = 0;
            if (fs.coatRoughnessAnisotropy > 0) {
              if (as || Os) {
                const ss = Os ? this._exporter._materialExporter.getTextureInfo(Os) : null;
                Ms = fs.coatRoughnessAnisotropy, ys = fs.geometryCoatTangentAngle, As = ss || void 0
              } else {
                let ss = fs.coatRoughness,
                  Ts = fs.coatRoughnessAnisotropy;
                if (!fs._useGltfStyleAnisotropy) {
                  const Qs = function(ss, Qs) {
                    const fs = ss * ss,
                      Ts = fs * Math.sqrt(2 / (1 + (1 - Qs) * (1 - Qs))),
                      ws = (1 - Qs) * Ts;
                    return {
                      newBaseRoughness: Math.sqrt(ws),
                      newAnisotropyStrength: Math.min(Math.sqrt((Ts - fs) / Math.max(1 - fs, 1e-4)), 1)
                    }
                  }(fs.coatRoughness, fs.coatRoughnessAnisotropy);
                  ss = Qs.newBaseRoughness, Ts = Qs.newAnisotropyStrength
                }
                Qs.pbrMetallicRoughness && (Qs.pbrMetallicRoughness.roughnessFactor = ss), Ms = Ts, ys = fs.geometryCoatTangentAngle + .5 * Math.PI, As = void 0
              }
              fs._useGltfStyleAnisotropy || (Qs.extensions.KHR_materials_openpbr = {}, (Ts = this._exporter._glTF).extensionsUsed || (Ts.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr"))
            }
            const es = {
              coatFactor: fs.coatWeight,
              coatTexture: Ds ?? void 0,
              coatRoughnessFactor: fs.coatRoughness,
              coatRoughnessTexture: ls ?? void 0,
              coatNormalTexture: Fs ?? void 0,
              coatColorFactor: fs.coatColor.aDs(),
              coatColorTexture: vs ?? void 0,
              coatIor: 1.5 !== Us ? Us : void 0,
              coatDarkeningFactor: 1 !== Hs ? Hs : void 0,
              coatAnisotropyRotation: ys,
              coatAnisotropyStrength: Ms,
              coatAnisotropyTexture: As
            };
            null === es.coatTexture && null === es.coatRoughnessTexture && null === es.coatRoughnessTexture && null === es.coatAnisotropyTexture && null === es.coatColorTexture || this._exporter._materialNeedsUVsSet.add(fs), Qs.extensions[uw] = es
          }
          ss(Qs)
        }))
      }
    }
    let qw = !1;

    function mw() {
      qw || (qw = !0, qT.RegisterExtension(uw, (ss => new xw(ss))))
    }
    mw();
    let iw = (() => {
      var ss, Qs, fs, Ts, ws, Ks, ls, Fs, vs, Us, Hs, as, Bs, Os, As, Ms, ys, es, ns, Ns, cs, Gs, Cs, ks, Ls, ds, ts, rs, us, Is, xs, qs, ms, is, Vs, Es, zs, Ys, gs, bs, Xs, Rs, Ps, os, Ss, sQ, QQ, fQ, TQ, wQ, DQ, KQ, lQ, FQ, vQ, UQ, HQ, aQ, BQ, OQ, AQ, MQ, yQ, eQ, nQ, NQ, cQ;
      let GQ, jQ, hQ, ZQ, LQ, dQ, tQ, JQ, rQ, uQ, IQ, pQ, xQ, qQ, mQ, iQ, VQ, EQ, zQ, YQ, gQ, bQ, WQ, XQ, RQ, PQ, oQ, SQ, sf, Qf, ff, Tf, wf, Df, Kf, lf, Ff, vf, Uf, Hf, af, Bf, Of, Af, Mf, yf, ef, nf, Nf, Gf, jf, Cf, kf, hf, Zf, Lf, df, tf, Jf, rf, uf, If, pf, xf, qf, mf, Vf, Ef, zf = CQ,
        Yf = [],
        gf = [],
        bf = [],
        Wf = [],
        Xf = [],
        Rf = [],
        Pf = [],
        of = [],
        Sf = [],
        sT = [],
        QT = [],
        fT = [],
        TT = [],
        wT = [],
        DT = [],
        KT = [],
        lT = [],
        FT = [],
        vT = [],
        UT = [],
        HT = [],
        aT = [],
        BT = [],
        OT = [],
        AT = [],
        MT = [],
        yT = [],
        eT = [],
        nT = [],
        NT = [],
        cT = [],
        GT = [],
        jT = [],
        CT = [],
        kT = [],
        hT = [],
        ZT = [],
        LT = [],
        dT = [],
        tT = [],
        JT = [],
        rT = [],
        uT = [],
        IT = [],
        pT = [],
        xT = [],
        qT = [],
        mT = [],
        iT = [],
        VT = [],
        ET = [],
        zT = [],
        YT = [],
        gT = [],
        bT = [],
        WT = [],
        XT = [],
        RT = [],
        PT = [],
        oT = [],
        ST = [],
        sw = [],
        Qw = [],
        fw = [],
        Tw = [],
        ww = [],
        Dw = [],
        Kw = [],
        lw = [],
        Fw = [],
        vw = [],
        Uw = [],
        Hw = [],
        aw = [],
        Bw = [],
        Ow = [],
        Aw = [],
        Mw = [],
        yw = [],
        ew = [],
        nw = [],
        Nw = [],
        Gw = [],
        jw = [],
        Cw = [],
        kw = [],
        hw = [],
        Zw = [],
        Lw = [],
        dw = [],
        tw = [],
        Jw = [],
        rw = [],
        uw = [],
        Iw = [],
        pw = [],
        xw = [],
        qw = [],
        mw = [],
        iw = [],
        Vw = [],
        Ew = [],
        zw = [],
        Yw = [],
        gw = [],
        bw = [],
        Ww = [],
        Xw = [],
        Rw = [],
        Pw = [],
        ow = [],
        Sw = [],
        sD = [],
        QD = [],
        fD = [],
        TD = [],
        wD = [],
        DD = [],
        KD = [],
        lD = [],
        FD = [],
        vD = [],
        UD = [],
        HD = [],
        aD = [],
        BD = [],
        OD = [],
        AD = [],
        MD = [],
        yD = [],
        eD = [],
        nD = [],
        ND = [];
      return ss = class extends zf {
        get directIntensity() {
          return (0, hs.e)(this, Qs, "f")
        }
        set directIntensity(ss) {
          (0, hs.h)(this, Qs, ss, "f")
        }
        get emissiveIntensity() {
          return (0, hs.e)(this, fs, "f")
        }
        set emissiveIntensity(ss) {
          (0, hs.h)(this, fs, ss, "f")
        }
        get environmentIntensity() {
          return (0, hs.e)(this, Ts, "f")
        }
        set environmentIntensity(ss) {
          (0, hs.h)(this, Ts, ss, "f")
        }
        get specularIntensity() {
          return (0, hs.e)(this, ws, "f")
        }
        set specularIntensity(ss) {
          (0, hs.h)(this, ws, ss, "f")
        }
        get disableBumpMap() {
          return (0, hs.e)(this, Ks, "f")
        }
        set disableBumpMap(ss) {
          (0, hs.h)(this, Ks, ss, "f")
        }
        get albedoTexture() {
          return (0, hs.e)(this, ls, "f")
        }
        set albedoTexture(ss) {
          (0, hs.h)(this, ls, ss, "f")
        }
        get baseWeightTexture() {
          return (0, hs.e)(this, Fs, "f")
        }
        set baseWeightTexture(ss) {
          (0, hs.h)(this, Fs, ss, "f")
        }
        get baseDiffuseRoughnessTexture() {
          return (0, hs.e)(this, vs, "f")
        }
        set baseDiffuseRoughnessTexture(ss) {
          (0, hs.h)(this, vs, ss, "f")
        }
        get ambientTexture() {
          return (0, hs.e)(this, Us, "f")
        }
        set ambientTexture(ss) {
          (0, hs.h)(this, Us, ss, "f")
        }
        get ambientTextureStrength() {
          return (0, hs.e)(this, Hs, "f")
        }
        set ambientTextureStrength(ss) {
          (0, hs.h)(this, Hs, ss, "f")
        }
        get ambientTextureImpactOnAnalyticalLights() {
          return (0, hs.e)(this, as, "f")
        }
        set ambientTextureImpactOnAnalyticalLights(ss) {
          (0, hs.h)(this, as, ss, "f")
        }
        get opacityTexture() {
          return (0, hs.e)(this, Bs, "f")
        }
        set opacityTexture(ss) {
          (0, hs.h)(this, Bs, ss, "f")
        }
        get reflectionTexture() {
          return (0, hs.e)(this, Os, "f")
        }
        set reflectionTexture(ss) {
          (0, hs.h)(this, Os, ss, "f")
        }
        get emissiveTexture() {
          return (0, hs.e)(this, As, "f")
        }
        set emissiveTexture(ss) {
          (0, hs.h)(this, As, ss, "f")
        }
        get reflectivityTexture() {
          return (0, hs.e)(this, Ms, "f")
        }
        set reflectivityTexture(ss) {
          (0, hs.h)(this, Ms, ss, "f")
        }
        get metallicTexture() {
          return (0, hs.e)(this, ys, "f")
        }
        set metallicTexture(ss) {
          (0, hs.h)(this, ys, ss, "f")
        }
        get metallic() {
          return (0, hs.e)(this, es, "f")
        }
        set metallic(ss) {
          (0, hs.h)(this, es, ss, "f")
        }
        get roughness() {
          return (0, hs.e)(this, ns, "f")
        }
        set roughness(ss) {
          (0, hs.h)(this, ns, ss, "f")
        }
        get metallicF0Factor() {
          return (0, hs.e)(this, Ns, "f")
        }
        set metallicF0Factor(ss) {
          (0, hs.h)(this, Ns, ss, "f")
        }
        get metallicReflectanceColor() {
          return (0, hs.e)(this, cs, "f")
        }
        set metallicReflectanceColor(ss) {
          (0, hs.h)(this, cs, ss, "f")
        }
        get useOnlyMetallicFromMetallicReflectanceTexture() {
          return (0, hs.e)(this, Gs, "f")
        }
        set useOnlyMetallicFromMetallicReflectanceTexture(ss) {
          (0, hs.h)(this, Gs, ss, "f")
        }
        get metallicReflectanceTexture() {
          return (0, hs.e)(this, Cs, "f")
        }
        set metallicReflectanceTexture(ss) {
          (0, hs.h)(this, Cs, ss, "f")
        }
        get reflectanceTexture() {
          return (0, hs.e)(this, ks, "f")
        }
        set reflectanceTexture(ss) {
          (0, hs.h)(this, ks, ss, "f")
        }
        get microSurfaceTexture() {
          return (0, hs.e)(this, Ls, "f")
        }
        set microSurfaceTexture(ss) {
          (0, hs.h)(this, Ls, ss, "f")
        }
        get bumpTexture() {
          return (0, hs.e)(this, ds, "f")
        }
        set bumpTexture(ss) {
          (0, hs.h)(this, ds, ss, "f")
        }
        get lightmapTexture() {
          return (0, hs.e)(this, ts, "f")
        }
        set lightmapTexture(ss) {
          (0, hs.h)(this, ts, ss, "f")
        }
        get refractionTexture() {
          return this.subSurface.refractionTexture
        }
        set refractionTexture(ss) {
          this.subSurface.refractionTexture = ss, ss ? this.subSurface.isRefractionEnabled = !0 : this.subSurface.linkRefractionWithTransparency || (this.subSurface.isRefractionEnabled = !1)
        }
        get ambientColor() {
          return (0, hs.e)(this, rs, "f")
        }
        set ambientColor(ss) {
          (0, hs.h)(this, rs, ss, "f")
        }
        get albedoColor() {
          return (0, hs.e)(this, us, "f")
        }
        set albedoColor(ss) {
          (0, hs.h)(this, us, ss, "f")
        }
        get baseWeight() {
          return (0, hs.e)(this, Is, "f")
        }
        set baseWeight(ss) {
          (0, hs.h)(this, Is, ss, "f")
        }
        get baseDiffuseRoughness() {
          return (0, hs.e)(this, xs, "f")
        }
        set baseDiffuseRoughness(ss) {
          (0, hs.h)(this, xs, ss, "f")
        }
        get reflectivityColor() {
          return (0, hs.e)(this, qs, "f")
        }
        set reflectivityColor(ss) {
          (0, hs.h)(this, qs, ss, "f")
        }
        get reflectionColor() {
          return (0, hs.e)(this, ms, "f")
        }
        set reflectionColor(ss) {
          (0, hs.h)(this, ms, ss, "f")
        }
        get emissiveColor() {
          return (0, hs.e)(this, is, "f")
        }
        set emissiveColor(ss) {
          (0, hs.h)(this, is, ss, "f")
        }
        get microSurface() {
          return (0, hs.e)(this, Vs, "f")
        }
        set microSurface(ss) {
          (0, hs.h)(this, Vs, ss, "f")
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
          return (0, hs.e)(this, Es, "f")
        }
        set useLightmapAsShadowmap(ss) {
          (0, hs.h)(this, Es, ss, "f")
        }
        get useAlphaFromAlbedoTexture() {
          return (0, hs.e)(this, zs, "f")
        }
        set useAlphaFromAlbedoTexture(ss) {
          (0, hs.h)(this, zs, ss, "f")
        }
        get forceAlphaTest() {
          return (0, hs.e)(this, Ys, "f")
        }
        set forceAlphaTest(ss) {
          (0, hs.h)(this, Ys, ss, "f")
        }
        get alphaCutOff() {
          return (0, hs.e)(this, gs, "f")
        }
        set alphaCutOff(ss) {
          (0, hs.h)(this, gs, ss, "f")
        }
        get useSpecularOverAlpha() {
          return (0, hs.e)(this, bs, "f")
        }
        set useSpecularOverAlpha(ss) {
          (0, hs.h)(this, bs, ss, "f")
        }
        get useMicroSurfaceFromReflectivityMapAlpha() {
          return (0, hs.e)(this, Xs, "f")
        }
        set useMicroSurfaceFromReflectivityMapAlpha(ss) {
          (0, hs.h)(this, Xs, ss, "f")
        }
        get useRoughnessFromMetallicTextureAlpha() {
          return (0, hs.e)(this, Rs, "f")
        }
        set useRoughnessFromMetallicTextureAlpha(ss) {
          (0, hs.h)(this, Rs, ss, "f")
        }
        get useRoughnessFromMetallicTextureGreen() {
          return (0, hs.e)(this, Ps, "f")
        }
        set useRoughnessFromMetallicTextureGreen(ss) {
          (0, hs.h)(this, Ps, ss, "f")
        }
        get useMetallnessFromMetallicTextureBlue() {
          return (0, hs.e)(this, os, "f")
        }
        set useMetallnessFromMetallicTextureBlue(ss) {
          (0, hs.h)(this, os, ss, "f")
        }
        get useAmbientOcclusionFromMetallicTextureRed() {
          return (0, hs.e)(this, Ss, "f")
        }
        set useAmbientOcclusionFromMetallicTextureRed(ss) {
          (0, hs.h)(this, Ss, ss, "f")
        }
        get useAmbientInGrayScale() {
          return (0, hs.e)(this, sQ, "f")
        }
        set useAmbientInGrayScale(ss) {
          (0, hs.h)(this, sQ, ss, "f")
        }
        get useAutoMicroSurfaceFromReflectivityMap() {
          return (0, hs.e)(this, QQ, "f")
        }
        set useAutoMicroSurfaceFromReflectivityMap(ss) {
          (0, hs.h)(this, QQ, ss, "f")
        }
        get usePhysicalLightFalloff() {
          return this._lightFalloff === CQ.LIGHTFALLOFF_PHYSICAL
        }
        set usePhysicalLightFalloff(ss) {
          ss !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = ss ? CQ.LIGHTFALLOFF_PHYSICAL : CQ.LIGHTFALLOFF_STANDARD)
        }
        get useGLTFLightFalloff() {
          return this._lightFalloff === CQ.LIGHTFALLOFF_GLTF
        }
        set useGLTFLightFalloff(ss) {
          ss !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = ss ? CQ.LIGHTFALLOFF_GLTF : CQ.LIGHTFALLOFF_STANDARD)
        }
        get useRadianceOverAlpha() {
          return (0, hs.e)(this, fQ, "f")
        }
        set useRadianceOverAlpha(ss) {
          (0, hs.h)(this, fQ, ss, "f")
        }
        get useObjectSpaceNormalMap() {
          return (0, hs.e)(this, TQ, "f")
        }
        set useObjectSpaceNormalMap(ss) {
          (0, hs.h)(this, TQ, ss, "f")
        }
        get useParallax() {
          return (0, hs.e)(this, wQ, "f")
        }
        set useParallax(ss) {
          (0, hs.h)(this, wQ, ss, "f")
        }
        get useParallaxOcclusion() {
          return (0, hs.e)(this, DQ, "f")
        }
        set useParallaxOcclusion(ss) {
          (0, hs.h)(this, DQ, ss, "f")
        }
        get parallaxScaleBias() {
          return (0, hs.e)(this, KQ, "f")
        }
        set parallaxScaleBias(ss) {
          (0, hs.h)(this, KQ, ss, "f")
        }
        get disableLighting() {
          return (0, hs.e)(this, lQ, "f")
        }
        set disableLighting(ss) {
          (0, hs.h)(this, lQ, ss, "f")
        }
        get forceIrradianceInFragment() {
          return (0, hs.e)(this, FQ, "f")
        }
        set forceIrradianceInFragment(ss) {
          (0, hs.h)(this, FQ, ss, "f")
        }
        get maxSimultaneousLights() {
          return (0, hs.e)(this, vQ, "f")
        }
        set maxSimultaneousLights(ss) {
          (0, hs.h)(this, vQ, ss, "f")
        }
        get invertNormalMapX() {
          return (0, hs.e)(this, UQ, "f")
        }
        set invertNormalMapX(ss) {
          (0, hs.h)(this, UQ, ss, "f")
        }
        get invertNormalMapY() {
          return (0, hs.e)(this, HQ, "f")
        }
        set invertNormalMapY(ss) {
          (0, hs.h)(this, HQ, ss, "f")
        }
        get twoSidedLighting() {
          return (0, hs.e)(this, aQ, "f")
        }
        set twoSidedLighting(ss) {
          (0, hs.h)(this, aQ, ss, "f")
        }
        get useAlphaFresnel() {
          return (0, hs.e)(this, BQ, "f")
        }
        set useAlphaFresnel(ss) {
          (0, hs.h)(this, BQ, ss, "f")
        }
        get useLinearAlphaFresnel() {
          return (0, hs.e)(this, OQ, "f")
        }
        set useLinearAlphaFresnel(ss) {
          (0, hs.h)(this, OQ, ss, "f")
        }
        get environmentBRDFTexture() {
          return (0, hs.e)(this, AQ, "f")
        }
        set environmentBRDFTexture(ss) {
          (0, hs.h)(this, AQ, ss, "f")
        }
        get forceNormalForward() {
          return (0, hs.e)(this, MQ, "f")
        }
        set forceNormalForward(ss) {
          (0, hs.h)(this, MQ, ss, "f")
        }
        get enableSpecularAntiAliasing() {
          return (0, hs.e)(this, yQ, "f")
        }
        set enableSpecularAntiAliasing(ss) {
          (0, hs.h)(this, yQ, ss, "f")
        }
        get useHorizonOcclusion() {
          return (0, hs.e)(this, eQ, "f")
        }
        set useHorizonOcclusion(ss) {
          (0, hs.h)(this, eQ, ss, "f")
        }
        get useRadianceOcclusion() {
          return (0, hs.e)(this, nQ, "f")
        }
        set useRadianceOcclusion(ss) {
          (0, hs.h)(this, nQ, ss, "f")
        }
        get unlit() {
          return (0, hs.e)(this, NQ, "f")
        }
        set unlit(ss) {
          (0, hs.h)(this, NQ, ss, "f")
        }
        get applyDecalMapAfterDetailMap() {
          return (0, hs.e)(this, cQ, "f")
        }
        set applyDecalMapAfterDetailMap(ss) {
          (0, hs.h)(this, cQ, ss, "f")
        }
        constructor(Ds, Zs) {
          super(Ds, Zs, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), Qs.set(this, ((0, hs.l)(this, Yf), (0, hs.l)(this, gf, 1))), fs.set(this, ((0, hs.l)(this, bf), (0, hs.l)(this, Wf, 1))), Ts.set(this, ((0, hs.l)(this, Xf), (0, hs.l)(this, Rf, 1))), ws.set(this, ((0, hs.l)(this, Pf), (0, hs.l)(this, of, 1))), Ks.set(this, ((0, hs.l)(this, Sf), (0, hs.l)(this, sT, !1))), ls.set(this, ((0, hs.l)(this, QT), (0, hs.l)(this, fT, void 0))), Fs.set(this, ((0, hs.l)(this, TT), (0, hs.l)(this, wT, void 0))), vs.set(this, ((0, hs.l)(this, DT), (0, hs.l)(this, KT, void 0))), Us.set(this, ((0, hs.l)(this, lT), (0, hs.l)(this, FT, void 0))), Hs.set(this, ((0, hs.l)(this, vT), (0, hs.l)(this, UT, 1))), as.set(this, ((0, hs.l)(this, HT), (0, hs.l)(this, aT, ss.DEFAULT_AO_ON_ANALYTICAL_LIGHTS))), Bs.set(this, ((0, hs.l)(this, BT), (0, hs.l)(this, OT, void 0))), Os.set(this, ((0, hs.l)(this, AT), (0, hs.l)(this, MT, void 0))), As.set(this, ((0, hs.l)(this, yT), (0, hs.l)(this, eT, void 0))), Ms.set(this, ((0, hs.l)(this, nT), (0, hs.l)(this, NT, void 0))), ys.set(this, ((0, hs.l)(this, cT), (0, hs.l)(this, GT, void 0))), es.set(this, ((0, hs.l)(this, jT), (0, hs.l)(this, CT, void 0))), ns.set(this, ((0, hs.l)(this, kT), (0, hs.l)(this, hT, void 0))), Ns.set(this, ((0, hs.l)(this, ZT), (0, hs.l)(this, LT, 1))), cs.set(this, ((0, hs.l)(this, dT), (0, hs.l)(this, tT, Ws.d.White()))), Gs.set(this, ((0, hs.l)(this, JT), (0, hs.l)(this, rT, !1))), Cs.set(this, ((0, hs.l)(this, uT), (0, hs.l)(this, IT, void 0))), ks.set(this, ((0, hs.l)(this, pT), (0, hs.l)(this, xT, void 0))), Ls.set(this, ((0, hs.l)(this, qT), (0, hs.l)(this, mT, void 0))), ds.set(this, ((0, hs.l)(this, iT), (0, hs.l)(this, VT, void 0))), ts.set(this, ((0, hs.l)(this, ET), (0, hs.l)(this, zT, void 0))), rs.set(this, ((0, hs.l)(this, YT), (0, hs.l)(this, gT, new Ws.d(0, 0, 0)))), us.set(this, ((0, hs.l)(this, bT), (0, hs.l)(this, WT, new Ws.d(1, 1, 1)))), Is.set(this, ((0, hs.l)(this, XT), (0, hs.l)(this, RT, 1))), xs.set(this, ((0, hs.l)(this, PT), (0, hs.l)(this, oT, void 0))), qs.set(this, ((0, hs.l)(this, ST), (0, hs.l)(this, sw, new Ws.d(1, 1, 1)))), ms.set(this, ((0, hs.l)(this, Qw), (0, hs.l)(this, fw, new Ws.d(1, 1, 1)))), is.set(this, ((0, hs.l)(this, Tw), (0, hs.l)(this, ww, new Ws.d(0, 0, 0)))), Vs.set(this, ((0, hs.l)(this, Dw), (0, hs.l)(this, Kw, 1))), Es.set(this, ((0, hs.l)(this, lw), (0, hs.l)(this, Fw, !1))), zs.set(this, ((0, hs.l)(this, vw), (0, hs.l)(this, Uw, !1))), Ys.set(this, ((0, hs.l)(this, Hw), (0, hs.l)(this, aw, !1))), gs.set(this, ((0, hs.l)(this, Bw), (0, hs.l)(this, Ow, .4))), bs.set(this, ((0, hs.l)(this, Aw), (0, hs.l)(this, Mw, !0))), Xs.set(this, ((0, hs.l)(this, yw), (0, hs.l)(this, ew, !1))), Rs.set(this, ((0, hs.l)(this, nw), (0, hs.l)(this, Nw, !0))), Ps.set(this, ((0, hs.l)(this, Gw), (0, hs.l)(this, jw, !1))), os.set(this, ((0, hs.l)(this, Cw), (0, hs.l)(this, kw, !1))), Ss.set(this, ((0, hs.l)(this, hw), (0, hs.l)(this, Zw, !1))), sQ.set(this, ((0, hs.l)(this, Lw), (0, hs.l)(this, dw, !1))), QQ.set(this, ((0, hs.l)(this, tw), (0, hs.l)(this, Jw, !1))), fQ.set(this, ((0, hs.l)(this, rw), (0, hs.l)(this, uw, !0))), TQ.set(this, ((0, hs.l)(this, Iw), (0, hs.l)(this, pw, !1))), wQ.set(this, ((0, hs.l)(this, xw), (0, hs.l)(this, qw, !1))), DQ.set(this, ((0, hs.l)(this, mw), (0, hs.l)(this, iw, !1))), KQ.set(this, ((0, hs.l)(this, Vw), (0, hs.l)(this, Ew, .05))), lQ.set(this, ((0, hs.l)(this, zw), (0, hs.l)(this, Yw, !1))), FQ.set(this, ((0, hs.l)(this, gw), (0, hs.l)(this, bw, !1))), vQ.set(this, ((0, hs.l)(this, Ww), (0, hs.l)(this, Xw, 4))), UQ.set(this, ((0, hs.l)(this, Rw), (0, hs.l)(this, Pw, !1))), HQ.set(this, ((0, hs.l)(this, ow), (0, hs.l)(this, Sw, !1))), aQ.set(this, ((0, hs.l)(this, sD), (0, hs.l)(this, QD, !1))), BQ.set(this, ((0, hs.l)(this, fD), (0, hs.l)(this, TD, !1))), OQ.set(this, ((0, hs.l)(this, wD), (0, hs.l)(this, DD, !1))), AQ.set(this, ((0, hs.l)(this, KD), (0, hs.l)(this, lD, null))), MQ.set(this, ((0, hs.l)(this, FD), (0, hs.l)(this, vD, !1))), yQ.set(this, ((0, hs.l)(this, UD), (0, hs.l)(this, HD, !1))), eQ.set(this, ((0, hs.l)(this, aD), (0, hs.l)(this, BD, !0))), nQ.set(this, ((0, hs.l)(this, OD), (0, hs.l)(this, AD, !0))), NQ.set(this, ((0, hs.l)(this, MD), (0, hs.l)(this, yD, !1))), cQ.set(this, ((0, hs.l)(this, eD), (0, hs.l)(this, nD, !1))), (0, hs.l)(this, ND), this._environmentBRDFTexture = ps(this.Rm())
        }
        getClassName() {
          return "PBRMaterial"
        }
        clone(Qs) {
          let fs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const ws = kQ.e.Clone((() => new ss(Qs, this.Rm())), this, {
            cloneTexturesOnlyOnce: fs
          });
          return ws.id = Qs, ws.name = Qs, this.stencil.copyTo(ws.stencil), this._clonePlugins(ws, Ts), ws
        }
        serialize() {
          const ss = super.serialize();
          return ss.customType = "BABYLON.PBRMaterial", ss
        }
        static Parse(Qs, fs, Ts) {
          const ws = kQ.e.Parse((() => new ss(Qs.name, fs)), Qs, fs, Ts);
          return Qs.stencil && ws.stencil.parse(Qs.stencil, fs, Ts), Ds.c._ParsePlugins(Qs, ws, fs, Ts), Qs.clearCoat && ws.clearCoat.parse(Qs.clearCoat, fs, Ts), Qs.anisotropy && ws.anisotropy.parse(Qs.anisotropy, fs, Ts), Qs.brdf && ws.brdf.parse(Qs.brdf, fs, Ts), Qs.sheen && ws.sheen.parse(Qs.sheen, fs, Ts), Qs.subSurface && ws.subSurface.parse(Qs.subSurface, fs, Ts), Qs.iridescence && ws.iridescence.parse(Qs.iridescence, fs, Ts), ws
        }
      }, Qs = new WeakMap, fs = new WeakMap, Ts = new WeakMap, ws = new WeakMap, Ks = new WeakMap, ls = new WeakMap, Fs = new WeakMap, vs = new WeakMap, Us = new WeakMap, Hs = new WeakMap, as = new WeakMap, Bs = new WeakMap, Os = new WeakMap, As = new WeakMap, Ms = new WeakMap, ys = new WeakMap, es = new WeakMap, ns = new WeakMap, Ns = new WeakMap, cs = new WeakMap, Gs = new WeakMap, Cs = new WeakMap, ks = new WeakMap, Ls = new WeakMap, ds = new WeakMap, ts = new WeakMap, rs = new WeakMap, us = new WeakMap, Is = new WeakMap, xs = new WeakMap, qs = new WeakMap, ms = new WeakMap, is = new WeakMap, Vs = new WeakMap, Es = new WeakMap, zs = new WeakMap, Ys = new WeakMap, gs = new WeakMap, bs = new WeakMap, Xs = new WeakMap, Rs = new WeakMap, Ps = new WeakMap, os = new WeakMap, Ss = new WeakMap, sQ = new WeakMap, QQ = new WeakMap, fQ = new WeakMap, TQ = new WeakMap, wQ = new WeakMap, DQ = new WeakMap, KQ = new WeakMap, lQ = new WeakMap, FQ = new WeakMap, vQ = new WeakMap, UQ = new WeakMap, HQ = new WeakMap, aQ = new WeakMap, BQ = new WeakMap, OQ = new WeakMap, AQ = new WeakMap, MQ = new WeakMap, yQ = new WeakMap, eQ = new WeakMap, nQ = new WeakMap, NQ = new WeakMap, cQ = new WeakMap, (() => {
        const Qs = "function" === typeof Symbol && Symbol.metadata ? Object.create(zf[Symbol.metadata] ?? null) : void 0;
        GQ = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], jQ = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], hQ = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], ZQ = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], LQ = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], dQ = [(0, Zs.B)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], tQ = [(0, Zs.B)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], JQ = [(0, Zs.B)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], rQ = [(0, Zs.B)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], uQ = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], IQ = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], pQ = [(0, Zs.B)(), (0, Zs.h)("_markAllSubMeshesAsTexturesAndMiscDirty")], xQ = [(0, Zs.B)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], qQ = [(0, Zs.B)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], mQ = [(0, Zs.B)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], iQ = [(0, Zs.B)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], VQ = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], EQ = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], zQ = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], YQ = [(0, Zs.p)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], gQ = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], bQ = [(0, Zs.B)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], WQ = [(0, Zs.B)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], XQ = [(0, Zs.B)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], RQ = [(0, Zs.B)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], PQ = [(0, Zs.B)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty", null)], oQ = [(0, Zs.p)("ambient"), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], SQ = [(0, Zs.p)("albedo"), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], sf = [(0, Zs.J)("baseWeight"), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Qf = [(0, Zs.J)("baseDiffuseRoughness"), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], ff = [(0, Zs.p)("reflectivity"), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Tf = [(0, Zs.p)("reflection"), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], wf = [(0, Zs.p)("emissive"), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Df = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Kf = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], lf = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesAndMiscDirty")], Ff = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesAndMiscDirty")], vf = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesAndMiscDirty")], Uf = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Hf = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], af = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Bf = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Of = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Af = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Mf = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], yf = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], ef = [(0, Zs.J)()], nf = [(0, Zs.J)()], Nf = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Gf = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], jf = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Cf = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], kf = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], hf = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsLightsDirty")], Zf = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Lf = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsLightsDirty")], df = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], tf = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Jf = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], rf = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], uf = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], If = [(0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], pf = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], xf = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], qf = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], mf = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsTexturesDirty")], Vf = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsMiscDirty")], Ef = [(0, Zs.J)(), (0, Zs.h)("_markAllSubMeshesAsMiscDirty")], (0, hs.i)(ss, null, GQ, {
          kind: "accessor",
          name: "directIntensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "directIntensity" in ss,
            get: ss => ss.directIntensity,
            set: (ss, Qs) => {
              ss.directIntensity = Qs
            }
          },
          metadata: Qs
        }, gf, bf), (0, hs.i)(ss, null, jQ, {
          kind: "accessor",
          name: "emissiveIntensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "emissiveIntensity" in ss,
            get: ss => ss.emissiveIntensity,
            set: (ss, Qs) => {
              ss.emissiveIntensity = Qs
            }
          },
          metadata: Qs
        }, Wf, Xf), (0, hs.i)(ss, null, hQ, {
          kind: "accessor",
          name: "environmentIntensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "environmentIntensity" in ss,
            get: ss => ss.environmentIntensity,
            set: (ss, Qs) => {
              ss.environmentIntensity = Qs
            }
          },
          metadata: Qs
        }, Rf, Pf), (0, hs.i)(ss, null, ZQ, {
          kind: "accessor",
          name: "specularIntensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "specularIntensity" in ss,
            get: ss => ss.specularIntensity,
            set: (ss, Qs) => {
              ss.specularIntensity = Qs
            }
          },
          metadata: Qs
        }, of, Sf), (0, hs.i)(ss, null, LQ, {
          kind: "accessor",
          name: "disableBumpMap",
          static: !1,
          private: !1,
          access: {
            has: ss => "disableBumpMap" in ss,
            get: ss => ss.disableBumpMap,
            set: (ss, Qs) => {
              ss.disableBumpMap = Qs
            }
          },
          metadata: Qs
        }, sT, QT), (0, hs.i)(ss, null, dQ, {
          kind: "accessor",
          name: "albedoTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "albedoTexture" in ss,
            get: ss => ss.albedoTexture,
            set: (ss, Qs) => {
              ss.albedoTexture = Qs
            }
          },
          metadata: Qs
        }, fT, TT), (0, hs.i)(ss, null, tQ, {
          kind: "accessor",
          name: "baseWeightTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "baseWeightTexture" in ss,
            get: ss => ss.baseWeightTexture,
            set: (ss, Qs) => {
              ss.baseWeightTexture = Qs
            }
          },
          metadata: Qs
        }, wT, DT), (0, hs.i)(ss, null, JQ, {
          kind: "accessor",
          name: "baseDiffuseRoughnessTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "baseDiffuseRoughnessTexture" in ss,
            get: ss => ss.baseDiffuseRoughnessTexture,
            set: (ss, Qs) => {
              ss.baseDiffuseRoughnessTexture = Qs
            }
          },
          metadata: Qs
        }, KT, lT), (0, hs.i)(ss, null, rQ, {
          kind: "accessor",
          name: "ambientTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "ambientTexture" in ss,
            get: ss => ss.ambientTexture,
            set: (ss, Qs) => {
              ss.ambientTexture = Qs
            }
          },
          metadata: Qs
        }, FT, vT), (0, hs.i)(ss, null, uQ, {
          kind: "accessor",
          name: "ambientTextureStrength",
          static: !1,
          private: !1,
          access: {
            has: ss => "ambientTextureStrength" in ss,
            get: ss => ss.ambientTextureStrength,
            set: (ss, Qs) => {
              ss.ambientTextureStrength = Qs
            }
          },
          metadata: Qs
        }, UT, HT), (0, hs.i)(ss, null, IQ, {
          kind: "accessor",
          name: "ambientTextureImpactOnAnalyticalLights",
          static: !1,
          private: !1,
          access: {
            has: ss => "ambientTextureImpactOnAnalyticalLights" in ss,
            get: ss => ss.ambientTextureImpactOnAnalyticalLights,
            set: (ss, Qs) => {
              ss.ambientTextureImpactOnAnalyticalLights = Qs
            }
          },
          metadata: Qs
        }, aT, BT), (0, hs.i)(ss, null, pQ, {
          kind: "accessor",
          name: "opacityTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "opacityTexture" in ss,
            get: ss => ss.opacityTexture,
            set: (ss, Qs) => {
              ss.opacityTexture = Qs
            }
          },
          metadata: Qs
        }, OT, AT), (0, hs.i)(ss, null, xQ, {
          kind: "accessor",
          name: "reflectionTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "reflectionTexture" in ss,
            get: ss => ss.reflectionTexture,
            set: (ss, Qs) => {
              ss.reflectionTexture = Qs
            }
          },
          metadata: Qs
        }, MT, yT), (0, hs.i)(ss, null, qQ, {
          kind: "accessor",
          name: "emissiveTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "emissiveTexture" in ss,
            get: ss => ss.emissiveTexture,
            set: (ss, Qs) => {
              ss.emissiveTexture = Qs
            }
          },
          metadata: Qs
        }, eT, nT), (0, hs.i)(ss, null, mQ, {
          kind: "accessor",
          name: "reflectivityTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "reflectivityTexture" in ss,
            get: ss => ss.reflectivityTexture,
            set: (ss, Qs) => {
              ss.reflectivityTexture = Qs
            }
          },
          metadata: Qs
        }, NT, cT), (0, hs.i)(ss, null, iQ, {
          kind: "accessor",
          name: "metallicTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "metallicTexture" in ss,
            get: ss => ss.metallicTexture,
            set: (ss, Qs) => {
              ss.metallicTexture = Qs
            }
          },
          metadata: Qs
        }, GT, jT), (0, hs.i)(ss, null, VQ, {
          kind: "accessor",
          name: "metallic",
          static: !1,
          private: !1,
          access: {
            has: ss => "metallic" in ss,
            get: ss => ss.metallic,
            set: (ss, Qs) => {
              ss.metallic = Qs
            }
          },
          metadata: Qs
        }, CT, kT), (0, hs.i)(ss, null, EQ, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: ss => "roughness" in ss,
            get: ss => ss.roughness,
            set: (ss, Qs) => {
              ss.roughness = Qs
            }
          },
          metadata: Qs
        }, hT, ZT), (0, hs.i)(ss, null, zQ, {
          kind: "accessor",
          name: "metallicF0Factor",
          static: !1,
          private: !1,
          access: {
            has: ss => "metallicF0Factor" in ss,
            get: ss => ss.metallicF0Factor,
            set: (ss, Qs) => {
              ss.metallicF0Factor = Qs
            }
          },
          metadata: Qs
        }, LT, dT), (0, hs.i)(ss, null, YQ, {
          kind: "accessor",
          name: "metallicReflectanceColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "metallicReflectanceColor" in ss,
            get: ss => ss.metallicReflectanceColor,
            set: (ss, Qs) => {
              ss.metallicReflectanceColor = Qs
            }
          },
          metadata: Qs
        }, tT, JT), (0, hs.i)(ss, null, gQ, {
          kind: "accessor",
          name: "useOnlyMetallicFromMetallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "useOnlyMetallicFromMetallicReflectanceTexture" in ss,
            get: ss => ss.useOnlyMetallicFromMetallicReflectanceTexture,
            set: (ss, Qs) => {
              ss.useOnlyMetallicFromMetallicReflectanceTexture = Qs
            }
          },
          metadata: Qs
        }, rT, uT), (0, hs.i)(ss, null, bQ, {
          kind: "accessor",
          name: "metallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "metallicReflectanceTexture" in ss,
            get: ss => ss.metallicReflectanceTexture,
            set: (ss, Qs) => {
              ss.metallicReflectanceTexture = Qs
            }
          },
          metadata: Qs
        }, IT, pT), (0, hs.i)(ss, null, WQ, {
          kind: "accessor",
          name: "reflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "reflectanceTexture" in ss,
            get: ss => ss.reflectanceTexture,
            set: (ss, Qs) => {
              ss.reflectanceTexture = Qs
            }
          },
          metadata: Qs
        }, xT, qT), (0, hs.i)(ss, null, XQ, {
          kind: "accessor",
          name: "microSurfaceTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "microSurfaceTexture" in ss,
            get: ss => ss.microSurfaceTexture,
            set: (ss, Qs) => {
              ss.microSurfaceTexture = Qs
            }
          },
          metadata: Qs
        }, mT, iT), (0, hs.i)(ss, null, RQ, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "bumpTexture" in ss,
            get: ss => ss.bumpTexture,
            set: (ss, Qs) => {
              ss.bumpTexture = Qs
            }
          },
          metadata: Qs
        }, VT, ET), (0, hs.i)(ss, null, PQ, {
          kind: "accessor",
          name: "lightmapTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "lightmapTexture" in ss,
            get: ss => ss.lightmapTexture,
            set: (ss, Qs) => {
              ss.lightmapTexture = Qs
            }
          },
          metadata: Qs
        }, zT, YT), (0, hs.i)(ss, null, oQ, {
          kind: "accessor",
          name: "ambientColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "ambientColor" in ss,
            get: ss => ss.ambientColor,
            set: (ss, Qs) => {
              ss.ambientColor = Qs
            }
          },
          metadata: Qs
        }, gT, bT), (0, hs.i)(ss, null, SQ, {
          kind: "accessor",
          name: "albedoColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "albedoColor" in ss,
            get: ss => ss.albedoColor,
            set: (ss, Qs) => {
              ss.albedoColor = Qs
            }
          },
          metadata: Qs
        }, WT, XT), (0, hs.i)(ss, null, sf, {
          kind: "accessor",
          name: "baseWeight",
          static: !1,
          private: !1,
          access: {
            has: ss => "baseWeight" in ss,
            get: ss => ss.baseWeight,
            set: (ss, Qs) => {
              ss.baseWeight = Qs
            }
          },
          metadata: Qs
        }, RT, PT), (0, hs.i)(ss, null, Qf, {
          kind: "accessor",
          name: "baseDiffuseRoughness",
          static: !1,
          private: !1,
          access: {
            has: ss => "baseDiffuseRoughness" in ss,
            get: ss => ss.baseDiffuseRoughness,
            set: (ss, Qs) => {
              ss.baseDiffuseRoughness = Qs
            }
          },
          metadata: Qs
        }, oT, ST), (0, hs.i)(ss, null, ff, {
          kind: "accessor",
          name: "reflectivityColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "reflectivityColor" in ss,
            get: ss => ss.reflectivityColor,
            set: (ss, Qs) => {
              ss.reflectivityColor = Qs
            }
          },
          metadata: Qs
        }, sw, Qw), (0, hs.i)(ss, null, Tf, {
          kind: "accessor",
          name: "reflectionColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "reflectionColor" in ss,
            get: ss => ss.reflectionColor,
            set: (ss, Qs) => {
              ss.reflectionColor = Qs
            }
          },
          metadata: Qs
        }, fw, Tw), (0, hs.i)(ss, null, wf, {
          kind: "accessor",
          name: "emissiveColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "emissiveColor" in ss,
            get: ss => ss.emissiveColor,
            set: (ss, Qs) => {
              ss.emissiveColor = Qs
            }
          },
          metadata: Qs
        }, ww, Dw), (0, hs.i)(ss, null, Df, {
          kind: "accessor",
          name: "microSurface",
          static: !1,
          private: !1,
          access: {
            has: ss => "microSurface" in ss,
            get: ss => ss.microSurface,
            set: (ss, Qs) => {
              ss.microSurface = Qs
            }
          },
          metadata: Qs
        }, Kw, lw), (0, hs.i)(ss, null, Kf, {
          kind: "accessor",
          name: "useLightmapAsShadowmap",
          static: !1,
          private: !1,
          access: {
            has: ss => "useLightmapAsShadowmap" in ss,
            get: ss => ss.useLightmapAsShadowmap,
            set: (ss, Qs) => {
              ss.useLightmapAsShadowmap = Qs
            }
          },
          metadata: Qs
        }, Fw, vw), (0, hs.i)(ss, null, lf, {
          kind: "accessor",
          name: "useAlphaFromAlbedoTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAlphaFromAlbedoTexture" in ss,
            get: ss => ss.useAlphaFromAlbedoTexture,
            set: (ss, Qs) => {
              ss.useAlphaFromAlbedoTexture = Qs
            }
          },
          metadata: Qs
        }, Uw, Hw), (0, hs.i)(ss, null, Ff, {
          kind: "accessor",
          name: "forceAlphaTest",
          static: !1,
          private: !1,
          access: {
            has: ss => "forceAlphaTest" in ss,
            get: ss => ss.forceAlphaTest,
            set: (ss, Qs) => {
              ss.forceAlphaTest = Qs
            }
          },
          metadata: Qs
        }, aw, Bw), (0, hs.i)(ss, null, vf, {
          kind: "accessor",
          name: "alphaCutOff",
          static: !1,
          private: !1,
          access: {
            has: ss => "alphaCutOff" in ss,
            get: ss => ss.alphaCutOff,
            set: (ss, Qs) => {
              ss.alphaCutOff = Qs
            }
          },
          metadata: Qs
        }, Ow, Aw), (0, hs.i)(ss, null, Uf, {
          kind: "accessor",
          name: "useSpecularOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "useSpecularOverAlpha" in ss,
            get: ss => ss.useSpecularOverAlpha,
            set: (ss, Qs) => {
              ss.useSpecularOverAlpha = Qs
            }
          },
          metadata: Qs
        }, Mw, yw), (0, hs.i)(ss, null, Hf, {
          kind: "accessor",
          name: "useMicroSurfaceFromReflectivityMapAlpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "useMicroSurfaceFromReflectivityMapAlpha" in ss,
            get: ss => ss.useMicroSurfaceFromReflectivityMapAlpha,
            set: (ss, Qs) => {
              ss.useMicroSurfaceFromReflectivityMapAlpha = Qs
            }
          },
          metadata: Qs
        }, ew, nw), (0, hs.i)(ss, null, af, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureAlpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "useRoughnessFromMetallicTextureAlpha" in ss,
            get: ss => ss.useRoughnessFromMetallicTextureAlpha,
            set: (ss, Qs) => {
              ss.useRoughnessFromMetallicTextureAlpha = Qs
            }
          },
          metadata: Qs
        }, Nw, Gw), (0, hs.i)(ss, null, Bf, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureGreen",
          static: !1,
          private: !1,
          access: {
            has: ss => "useRoughnessFromMetallicTextureGreen" in ss,
            get: ss => ss.useRoughnessFromMetallicTextureGreen,
            set: (ss, Qs) => {
              ss.useRoughnessFromMetallicTextureGreen = Qs
            }
          },
          metadata: Qs
        }, jw, Cw), (0, hs.i)(ss, null, Of, {
          kind: "accessor",
          name: "useMetallnessFromMetallicTextureBlue",
          static: !1,
          private: !1,
          access: {
            has: ss => "useMetallnessFromMetallicTextureBlue" in ss,
            get: ss => ss.useMetallnessFromMetallicTextureBlue,
            set: (ss, Qs) => {
              ss.useMetallnessFromMetallicTextureBlue = Qs
            }
          },
          metadata: Qs
        }, kw, hw), (0, hs.i)(ss, null, Af, {
          kind: "accessor",
          name: "useAmbientOcclusionFromMetallicTextureRed",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAmbientOcclusionFromMetallicTextureRed" in ss,
            get: ss => ss.useAmbientOcclusionFromMetallicTextureRed,
            set: (ss, Qs) => {
              ss.useAmbientOcclusionFromMetallicTextureRed = Qs
            }
          },
          metadata: Qs
        }, Zw, Lw), (0, hs.i)(ss, null, Mf, {
          kind: "accessor",
          name: "useAmbientInGrayScale",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAmbientInGrayScale" in ss,
            get: ss => ss.useAmbientInGrayScale,
            set: (ss, Qs) => {
              ss.useAmbientInGrayScale = Qs
            }
          },
          metadata: Qs
        }, dw, tw), (0, hs.i)(ss, null, yf, {
          kind: "accessor",
          name: "useAutoMicroSurfaceFromReflectivityMap",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAutoMicroSurfaceFromReflectivityMap" in ss,
            get: ss => ss.useAutoMicroSurfaceFromReflectivityMap,
            set: (ss, Qs) => {
              ss.useAutoMicroSurfaceFromReflectivityMap = Qs
            }
          },
          metadata: Qs
        }, Jw, rw), (0, hs.i)(ss, null, ef, {
          kind: "getter",
          name: "usePhysicalLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: ss => "usePhysicalLightFalloff" in ss,
            get: ss => ss.usePhysicalLightFalloff
          },
          metadata: Qs
        }, null, Yf), (0, hs.i)(ss, null, nf, {
          kind: "getter",
          name: "useGLTFLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: ss => "useGLTFLightFalloff" in ss,
            get: ss => ss.useGLTFLightFalloff
          },
          metadata: Qs
        }, null, Yf), (0, hs.i)(ss, null, Nf, {
          kind: "accessor",
          name: "useRadianceOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "useRadianceOverAlpha" in ss,
            get: ss => ss.useRadianceOverAlpha,
            set: (ss, Qs) => {
              ss.useRadianceOverAlpha = Qs
            }
          },
          metadata: Qs
        }, uw, Iw), (0, hs.i)(ss, null, Gf, {
          kind: "accessor",
          name: "useObjectSpaceNormalMap",
          static: !1,
          private: !1,
          access: {
            has: ss => "useObjectSpaceNormalMap" in ss,
            get: ss => ss.useObjectSpaceNormalMap,
            set: (ss, Qs) => {
              ss.useObjectSpaceNormalMap = Qs
            }
          },
          metadata: Qs
        }, pw, xw), (0, hs.i)(ss, null, jf, {
          kind: "accessor",
          name: "useParallax",
          static: !1,
          private: !1,
          access: {
            has: ss => "useParallax" in ss,
            get: ss => ss.useParallax,
            set: (ss, Qs) => {
              ss.useParallax = Qs
            }
          },
          metadata: Qs
        }, qw, mw), (0, hs.i)(ss, null, Cf, {
          kind: "accessor",
          name: "useParallaxOcclusion",
          static: !1,
          private: !1,
          access: {
            has: ss => "useParallaxOcclusion" in ss,
            get: ss => ss.useParallaxOcclusion,
            set: (ss, Qs) => {
              ss.useParallaxOcclusion = Qs
            }
          },
          metadata: Qs
        }, iw, Vw), (0, hs.i)(ss, null, kf, {
          kind: "accessor",
          name: "parallaxScaleBias",
          static: !1,
          private: !1,
          access: {
            has: ss => "parallaxScaleBias" in ss,
            get: ss => ss.parallaxScaleBias,
            set: (ss, Qs) => {
              ss.parallaxScaleBias = Qs
            }
          },
          metadata: Qs
        }, Ew, zw), (0, hs.i)(ss, null, hf, {
          kind: "accessor",
          name: "disableLighting",
          static: !1,
          private: !1,
          access: {
            has: ss => "disableLighting" in ss,
            get: ss => ss.disableLighting,
            set: (ss, Qs) => {
              ss.disableLighting = Qs
            }
          },
          metadata: Qs
        }, Yw, gw), (0, hs.i)(ss, null, Zf, {
          kind: "accessor",
          name: "forceIrradianceInFragment",
          static: !1,
          private: !1,
          access: {
            has: ss => "forceIrradianceInFragment" in ss,
            get: ss => ss.forceIrradianceInFragment,
            set: (ss, Qs) => {
              ss.forceIrradianceInFragment = Qs
            }
          },
          metadata: Qs
        }, bw, Ww), (0, hs.i)(ss, null, Lf, {
          kind: "accessor",
          name: "maxSimultaneousLights",
          static: !1,
          private: !1,
          access: {
            has: ss => "maxSimultaneousLights" in ss,
            get: ss => ss.maxSimultaneousLights,
            set: (ss, Qs) => {
              ss.maxSimultaneousLights = Qs
            }
          },
          metadata: Qs
        }, Xw, Rw), (0, hs.i)(ss, null, df, {
          kind: "accessor",
          name: "invertNormalMapX",
          static: !1,
          private: !1,
          access: {
            has: ss => "invertNormalMapX" in ss,
            get: ss => ss.invertNormalMapX,
            set: (ss, Qs) => {
              ss.invertNormalMapX = Qs
            }
          },
          metadata: Qs
        }, Pw, ow), (0, hs.i)(ss, null, tf, {
          kind: "accessor",
          name: "invertNormalMapY",
          static: !1,
          private: !1,
          access: {
            has: ss => "invertNormalMapY" in ss,
            get: ss => ss.invertNormalMapY,
            set: (ss, Qs) => {
              ss.invertNormalMapY = Qs
            }
          },
          metadata: Qs
        }, Sw, sD), (0, hs.i)(ss, null, Jf, {
          kind: "accessor",
          name: "twoSidedLighting",
          static: !1,
          private: !1,
          access: {
            has: ss => "twoSidedLighting" in ss,
            get: ss => ss.twoSidedLighting,
            set: (ss, Qs) => {
              ss.twoSidedLighting = Qs
            }
          },
          metadata: Qs
        }, QD, fD), (0, hs.i)(ss, null, rf, {
          kind: "accessor",
          name: "useAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAlphaFresnel" in ss,
            get: ss => ss.useAlphaFresnel,
            set: (ss, Qs) => {
              ss.useAlphaFresnel = Qs
            }
          },
          metadata: Qs
        }, TD, wD), (0, hs.i)(ss, null, uf, {
          kind: "accessor",
          name: "useLinearAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: ss => "useLinearAlphaFresnel" in ss,
            get: ss => ss.useLinearAlphaFresnel,
            set: (ss, Qs) => {
              ss.useLinearAlphaFresnel = Qs
            }
          },
          metadata: Qs
        }, DD, KD), (0, hs.i)(ss, null, If, {
          kind: "accessor",
          name: "environmentBRDFTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "environmentBRDFTexture" in ss,
            get: ss => ss.environmentBRDFTexture,
            set: (ss, Qs) => {
              ss.environmentBRDFTexture = Qs
            }
          },
          metadata: Qs
        }, lD, FD), (0, hs.i)(ss, null, pf, {
          kind: "accessor",
          name: "forceNormalForward",
          static: !1,
          private: !1,
          access: {
            has: ss => "forceNormalForward" in ss,
            get: ss => ss.forceNormalForward,
            set: (ss, Qs) => {
              ss.forceNormalForward = Qs
            }
          },
          metadata: Qs
        }, vD, UD), (0, hs.i)(ss, null, xf, {
          kind: "accessor",
          name: "enableSpecularAntiAliasing",
          static: !1,
          private: !1,
          access: {
            has: ss => "enableSpecularAntiAliasing" in ss,
            get: ss => ss.enableSpecularAntiAliasing,
            set: (ss, Qs) => {
              ss.enableSpecularAntiAliasing = Qs
            }
          },
          metadata: Qs
        }, HD, aD), (0, hs.i)(ss, null, qf, {
          kind: "accessor",
          name: "useHorizonOcclusion",
          static: !1,
          private: !1,
          access: {
            has: ss => "useHorizonOcclusion" in ss,
            get: ss => ss.useHorizonOcclusion,
            set: (ss, Qs) => {
              ss.useHorizonOcclusion = Qs
            }
          },
          metadata: Qs
        }, BD, OD), (0, hs.i)(ss, null, mf, {
          kind: "accessor",
          name: "useRadianceOcclusion",
          static: !1,
          private: !1,
          access: {
            has: ss => "useRadianceOcclusion" in ss,
            get: ss => ss.useRadianceOcclusion,
            set: (ss, Qs) => {
              ss.useRadianceOcclusion = Qs
            }
          },
          metadata: Qs
        }, AD, MD), (0, hs.i)(ss, null, Vf, {
          kind: "accessor",
          name: "unlit",
          static: !1,
          private: !1,
          access: {
            has: ss => "unlit" in ss,
            get: ss => ss.unlit,
            set: (ss, Qs) => {
              ss.unlit = Qs
            }
          },
          metadata: Qs
        }, yD, eD), (0, hs.i)(ss, null, Ef, {
          kind: "accessor",
          name: "applyDecalMapAfterDetailMap",
          static: !1,
          private: !1,
          access: {
            has: ss => "applyDecalMapAfterDetailMap" in ss,
            get: ss => ss.applyDecalMapAfterDetailMap,
            set: (ss, Qs) => {
              ss.applyDecalMapAfterDetailMap = Qs
            }
          },
          metadata: Qs
        }, nD, ND), Qs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Qs
        })
      })(), ss.PBRMATERIAL_OPAQUE = CQ.PBRMATERIAL_OPAQUE, ss.PBRMATERIAL_ALPHATEST = CQ.PBRMATERIAL_ALPHATEST, ss.PBRMATERIAL_ALPHABLEND = CQ.PBRMATERIAL_ALPHABLEND, ss.PBRMATERIAL_ALPHATESTANDBLEND = CQ.PBRMATERIAL_ALPHATESTANDBLEND, ss.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = CQ.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, ss
    })();
    const Vw = "KHR_materials_diffuse_transmission";

    function Ew(ss, Qs) {
      const fs = Qs.subSurface;
      let Ts = null;
      return fs.translucencyIntensityTexture ? Ts = fs.translucencyIntensityTexture : fs.thicknessTexture && fs.useMaskFromThicknessTexture && (Ts = fs.thicknessTexture), Ts && !fs.useGltfStyleTextures ? (Ls.e.Warn(`${ss}: Translucency intensity texture is not supported when useGltfStyleTextures = false. Ignoring for: ${Qs.name}`, 1), null) : Ts
    }
    class zw {
      constructor(ss) {
        this.name = Vw, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, Qs, fs) {
        const Ts = [];
        if (fs instanceof iw && this._isExtensionEnabled(fs)) {
          const Qs = Ew(ss, fs);
          return Qs && Ts.push(Qs), fs.subSurface.translucencyColorTexture && Ts.push(fs.subSurface.translucencyColorTexture), Ts
        }
        return Ts
      }
      _isExtensionEnabled(ss) {
        if (ss.unlit) return !1;
        const Qs = ss.subSurface;
        return !!Qs.isTranslucencyEnabled && (!ss.unlit && !Qs.useAlbedoToTintTranslucency && Qs.useGltfStyleTextures && 1 === Qs.volumeIndexOfRefraction && 0 === Qs.minimumThickness && 0 === Qs.maximumThickness)
      }
      postExportMaterialAsync(ss, Qs, fs) {
        return new Promise((Ts => {
          if (fs instanceof iw && this._isExtensionEnabled(fs)) {
            this._wasUsed = !0;
            const Ts = fs.subSurface,
              ws = Ew(ss, fs),
              Ds = 0 == Ts.translucencyIntensity ? void 0 : Ts.translucencyIntensity,
              Ks = this._exporter._materialExporter.getTextureInfo(ws) ?? void 0,
              ls = !Ts.translucencyColor || Ts.translucencyColor.equalsFloats(1, 1, 1) ? void 0 : Ts.translucencyColor.aDs(),
              Fs = this._exporter._materialExporter.getTextureInfo(Ts.translucencyColorTexture) ?? void 0,
              vs = {
                diffuseTransmissionFactor: Ds,
                diffuseTransmissionTexture: Ks,
                diffuseTransmissionColorFactor: ls,
                diffuseTransmissionColorTexture: Fs
              };
            (Ks || Fs) && this._exporter._materialNeedsUVsSet.add(fs), Qs.extensions = Qs.extensions || {}, Qs.extensions[Vw] = vs
          }
          Ts(Qs)
        }))
      }
    }
    let Yw = !1;

    function gw() {
      Yw || (Yw = !0, qT.RegisterExtension(Vw, (ss => new zw(ss))))
    }
    gw();
    const bw = "KHR_materials_dispersion";
    class Ww {
      constructor() {
        this.name = bw, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(ss) {
        if (ss.unlit) return !1;
        const Qs = ss.subSurface;
        return !(!Qs.isRefractionEnabled && !Qs.isDispersionEnabled)
      }
      postExportMaterialAsync(ss, Qs, fs) {
        return new Promise((ss => {
          if (fs instanceof iw && this._isExtensionEnabled(fs)) {
            this._wasUsed = !0;
            const ss = {
              dispersion: fs.subSurface.dispersion
            };
            Qs.extensions = Qs.extensions || {}, Qs.extensions[bw] = ss
          }
          ss(Qs)
        }))
      }
    }
    let Xw = !1;

    function Rw() {
      Xw || (Xw = !0, qT.RegisterExtension(bw, (() => new Ww)))
    }
    Rw();
    const Pw = "KHR_materials_emissive_strength";
    class ow {
      constructor() {
        this.name = Pw, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAsync(ss, Qs, fs) {
        return await new Promise((ss => {
          if (!(fs instanceof iw)) return ss(Qs);
          const Ts = fs.emissiveColor.scale(fs.emissiveIntensity),
            ws = Math.max(...Ts.aDs());
          if (ws > 1) {
            Qs.emissiveFactor = Ts.scale(1 / ws).aDs(), this._wasUsed = !0;
            const ss = {
              emissiveStrength: ws
            };
            Qs.extensions || (Qs.extensions = {}), Qs.extensions[Pw] = ss
          } else Qs.emissiveFactor = Ts.aDs();
          return ss(Qs)
        }))
      }
    }
    let Sw = !1;

    function sD() {
      Sw || (Sw = !0, qT.RegisterExtension(Pw, (() => new ow)))
    }
    sD();
    const QD = "KHR_materials_ior";
    class fD {
      constructor() {
        this.name = QD, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(ss) {
        return !ss.unlit && (ss instanceof sf ? 1.5 != ss.specularIor : ss instanceof iw && (void 0 != ss.indexOfRefraction && 1.5 != ss.indexOfRefraction))
      }
      postExportMaterialAsync(ss, Qs, fs) {
        return new Promise((ss => {
          if (fs instanceof iw && this._isExtensionEnabled(fs)) {
            this._wasUsed = !0;
            const ss = {
              ior: fs.indexOfRefraction
            };
            Qs.extensions = Qs.extensions || {}, Qs.extensions[QD] = ss
          } else if (fs instanceof sf && this._isExtensionEnabled(fs)) {
            this._wasUsed = !0;
            const ss = {
              ior: fs.specularIor
            };
            Qs.extensions = Qs.extensions || {}, Qs.extensions[QD] = ss
          }
          ss(Qs)
        }))
      }
    }
    let TD = !1;

    function wD() {
      TD || (TD = !0, qT.RegisterExtension(QD, (() => new fD)))
    }
    wD();
    const DD = "KHR_materials_iridescence";
    class KD {
      constructor(ss) {
        this.name = DD, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, Qs, fs) {
        const Ts = [];
        if (fs instanceof CQ) {
          if (fs.iridescence.isEnabled) return fs.iridescence.texture && Ts.push(fs.iridescence.texture), fs.iridescence.thicknessTexture && fs.iridescence.thicknessTexture !== fs.iridescence.texture && Ts.push(fs.iridescence.thicknessTexture), Ts
        } else if (fs instanceof sf && fs.thinFilmWeight > 0) return fs.thinFilmWeightTexture && Ts.push(fs.thinFilmWeightTexture), fs.thinFilmThicknessTexture && fs.thinFilmThicknessTexture !== fs.thinFilmWeightTexture && Ts.push(fs.thinFilmThicknessTexture), Ts;
        return []
      }
      postExportMaterialAsync(ss, Qs, fs) {
        return new Promise((ss => {
          if (fs instanceof CQ) {
            if (!fs.iridescence.isEnabled) return void ss(Qs);
            this._wasUsed = !0, Qs.extensions = Qs.extensions || {};
            const Ts = this._exporter._materialExporter.getTextureInfo(fs.iridescence.texture),
              ws = this._exporter._materialExporter.getTextureInfo(fs.iridescence.thicknessTexture),
              Ds = {
                iridescenceFactor: fs.iridescence.intensity,
                iridescenceIor: fs.iridescence.indexOfRefraction,
                iridescenceThicknessMinimum: fs.iridescence.minimumThickness,
                iridescenceThicknessMaximum: fs.iridescence.maximumThickness,
                iridescenceTexture: Ts ?? void 0,
                iridescenceThicknessTexture: ws ?? void 0
              };
            null === Ds.iridescenceTexture && null === Ds.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(fs), Qs.extensions[DD] = Ds
          } else if (fs instanceof sf) {
            if (fs.thinFilmWeight <= 0) return void ss(Qs);
            this._wasUsed = !0, Qs.extensions = Qs.extensions || {};
            const Ts = this._exporter._materialExporter.getTextureInfo(fs.thinFilmWeightTexture),
              ws = this._exporter._materialExporter.getTextureInfo(fs.thinFilmThicknessTexture),
              Ds = {
                iridescenceFactor: fs.thinFilmWeight,
                iridescenceIor: fs.thinFilmIor,
                iridescenceThicknessMinimum: 1e3 * fs.thinFilmThicknessMin,
                iridescenceThicknessMaximum: 1e3 * fs.thinFilmThickness,
                iridescenceTexture: Ts ?? void 0,
                iridescenceThicknessTexture: ws ?? void 0
              };
            null === Ds.iridescenceTexture && null === Ds.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(fs), Qs.extensions[DD] = Ds
          }
          ss(Qs)
        }))
      }
    }
    let lD = !1;

    function FD() {
      lD || (lD = !0, qT.RegisterExtension(DD, (ss => new KD(ss))))
    }
    FD();
    const vD = "KHR_materials_sheen";
    class UD {
      constructor(ss) {
        this.name = vD, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, Qs, fs) {
        return fs instanceof iw && fs.sheen.isEnabled && fs.sheen.texture ? [fs.sheen.texture] : []
      }
      async postExportMaterialAsync(ss, Qs, fs) {
        return await new Promise((ss => {
          if (fs instanceof iw) {
            if (!fs.sheen.isEnabled) return void ss(Qs);
            this._wasUsed = !0, null == Qs.extensions && (Qs.extensions = {});
            const Ts = {
              sheenColorFactor: fs.sheen.color.aDs(),
              sheenRoughnessFactor: fs.sheen.roughness ?? 0
            };
            null === Ts.sheenColorTexture && null === Ts.sheenRoughnessTexture || this._exporter._materialNeedsUVsSet.add(fs), fs.sheen.texture && (Ts.sheenColorTexture = this._exporter._materialExporter.getTextureInfo(fs.sheen.texture) ?? void 0), fs.sheen.textureRoughness && !fs.sheen.useRoughnessFromMainTexture ? Ts.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(fs.sheen.textureRoughness) ?? void 0 : fs.sheen.texture && fs.sheen.useRoughnessFromMainTexture && (Ts.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(fs.sheen.texture) ?? void 0), Qs.extensions[vD] = Ts
          }
          ss(Qs)
        }))
      }
    }
    let HD = !1;

    function aD() {
      HD || (HD = !0, qT.RegisterExtension(vD, (ss => new UD(ss))))
    }
    aD();
    const BD = "KHR_materials_fuzz";

    function OD(ss, Qs) {
      const fs = new ts.f(Qs.name, Qs.Rm());
      return fs._texture = ss, fs.coordinatesIndex = Qs.coordinatesIndex, Qs instanceof ts.f && (fs.uOffset = Qs.uOffset, fs.vOffset = Qs.vOffset, fs.uScale = Qs.uScale, fs.vScale = Qs.vScale, fs.wAng = Qs.wAng), fs.wrapU = Qs.wrapU, fs.wrapV = Qs.wrapV, fs
    }
    class AD {
      constructor(ss) {
        this.name = BD, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = ss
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
      async postExportMaterialAdditionalTexturesAsync(ss, Qs, fs) {
        if (fs instanceof sf) {
          const ss = [];
          if (fs.fuzzWeight > 0) {
            fs.fuzzWeightTexture && ss.push(fs.fuzzWeightTexture);
            let Qs = !1;
            if (fs.fuzzRoughnessTexture && (fs._useFuzzRoughnessFromTextureAlpha ? ss.push(fs.fuzzRoughnessTexture) : Qs = !0), fs.fuzzColorTexture && !Qs && ss.push(fs.fuzzColorTexture), Qs) {
              const Qs = function(ss) {
                const Qs = ss.fuzzColorTexture,
                  fs = Qs && Qs.getInternalTexture() ? Qs.getInternalTexture().uniqueId : "NoFuzzColor",
                  Ts = ss.fuzzRoughnessTexture;
                return `FuzzColor_${fs}_FuzzRoughness_${Ts&&Ts.getInternalTexture()?Ts.getInternalTexture().uniqueId:"NoFuzzRoughness"}`
              }(fs);
              if (!this._cachedInternalTexturesMap[Qs]) {
                const ss = await async function(ss) {
                  const Qs = ss.Rm(),
                    fs = ss.fuzzColorTexture,
                    Ts = ss.fuzzRoughnessTexture;
                  return fs || Ts ? (await Ff("FuzzTexture", Hf(fs ? vf(fs, 0) : Uf(1), fs ? vf(fs, 1) : Uf(1), fs ? vf(fs, 2) : Uf(1), Ts ? vf(Ts, ss._useFuzzRoughnessFromTextureAlpha ? 3 : 0) : Uf(1)), Qs)).getInternalTexture() : null
                }(fs);
                ss && (this._cachedInternalTexturesMap[Qs] = ss)
              }
              this._cachedInternalTexturesMap[Qs] && (fs.fuzzColorTexture && (this._mergedTexturesMap[fs.fuzzColorTexture.uniqueId] = OD(this._cachedInternalTexturesMap[Qs], fs.fuzzColorTexture), ss.push(this._mergedTexturesMap[fs.fuzzColorTexture.uniqueId])), fs.fuzzRoughnessTexture && (this._mergedTexturesMap[fs.fuzzRoughnessTexture.uniqueId] = OD(this._cachedInternalTexturesMap[Qs], fs.fuzzRoughnessTexture), ss.push(this._mergedTexturesMap[fs.fuzzRoughnessTexture.uniqueId])))
            }
          }
          return ss
        }
        return []
      }
      async postExportMaterialAsync(ss, Qs, fs) {
        return await new Promise((ss => {
          if (fs instanceof sf) {
            if (0 == fs.fuzzWeight) return void ss(Qs);
            this._wasUsed = !0, null == Qs.extensions && (Qs.extensions = {});
            const Ts = {
              fuzzFactor: fs.fuzzWeight,
              fuzzColorFactor: fs.fuzzColor.aDs(),
              fuzzRoughnessFactor: fs.fuzzRoughness
            };
            let ws, Ds;
            fs.fuzzWeightTexture && (Ts.fuzzTexture = this._exporter._materialExporter.getTextureInfo(fs.fuzzWeightTexture) ?? void 0), fs.fuzzColorTexture && (ws = this._mergedTexturesMap[fs.fuzzColorTexture.uniqueId] ? this._mergedTexturesMap[fs.fuzzColorTexture.uniqueId] : fs.fuzzColorTexture, Ts.fuzzColorTexture = this._exporter._materialExporter.getTextureInfo(ws) ?? void 0), fs.fuzzRoughnessTexture && (Ds = this._mergedTexturesMap[fs.fuzzRoughnessTexture.uniqueId] ? this._mergedTexturesMap[fs.fuzzRoughnessTexture.uniqueId] : fs.fuzzRoughnessTexture, Ts.fuzzRoughnessTexture = this._exporter._materialExporter.getTextureInfo(Ds) ?? void 0), null === Ts.fuzzColorTexture && null === Ts.fuzzRoughnessTexture || this._exporter._materialNeedsUVsSet.add(fs), Qs.extensions[BD] = Ts
          }
          ss(Qs)
        }))
      }
    }
    let MD = !1;

    function yD() {
      MD || (MD = !0, qT.RegisterExtension(BD, (ss => new AD(ss))))
    }
    yD();
    const eD = "KHR_materials_specular";
    class nD {
      constructor(ss) {
        this.name = eD, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, Qs, fs) {
        const Ts = [];
        return fs instanceof iw && this._isExtensionEnabled(fs) ? (fs.metallicReflectanceTexture && Ts.push(fs.metallicReflectanceTexture), fs.reflectanceTexture && Ts.push(fs.reflectanceTexture), Ts) : Ts
      }
      _isExtensionEnabled(ss) {
        return !ss.unlit && (void 0 != ss.metallicF0Factor && 1 != ss.metallicF0Factor || void 0 != ss.metallicReflectanceColor && !ss.metallicReflectanceColor.equalsFloats(1, 1, 1) || this._hasTexturesExtension(ss))
      }
      _hasTexturesExtension(ss) {
        return null != ss.metallicReflectanceTexture || null != ss.reflectanceTexture
      }
      postExportMaterialAsync(ss, Qs, fs) {
        return new Promise((ss => {
          var Ts;
          if (fs instanceof iw && this._isExtensionEnabled(fs)) {
            this._wasUsed = !0, Qs.extensions = Qs.extensions || {};
            const ss = this._exporter._materialExporter.getTextureInfo(fs.metallicReflectanceTexture) ?? void 0,
              Ts = this._exporter._materialExporter.getTextureInfo(fs.reflectanceTexture) ?? void 0,
              ws = {
                specularFactor: 1 == fs.metallicF0Factor ? void 0 : fs.metallicF0Factor,
                specularTexture: ss,
                specularColorFactor: fs.metallicReflectanceColor.equalsFloats(1, 1, 1) ? void 0 : fs.metallicReflectanceColor.aDs(),
                specularColorTexture: Ts
              };
            this._hasTexturesExtension(fs) && this._exporter._materialNeedsUVsSet.add(fs), Qs.extensions[eD] = ws
          } else if (fs instanceof sf) {
            Qs.extensions = Qs.extensions || {};
            const ws = this._exporter._materialExporter.getTextureInfo(fs.specularWeightTexture) ?? void 0,
              Ds = this._exporter._materialExporter.getTextureInfo(fs.specularColorTexture) ?? void 0,
              Ks = 1 == fs.specularWeight ? void 0 : fs.specularWeight,
              ls = fs.specularColor.equalsFloats(1, 1, 1) ? void 0 : fs.specularColor.aDs();
            if (!Ds && !ws && void 0 === Ks && void 0 === ls) return ss(Qs);
            this._wasUsed = !0;
            const Fs = {
                specularEdgeColorEnabled: !0
              },
              vs = {
                specularFactor: Ks,
                specularTexture: ws,
                specularColorFactor: ls,
                specularColorTexture: Ds,
                extensions: {}
              };
            vs.extensions.EXT_materials_specular_edge_color = Fs, (Ts = this._exporter._glTF).extensionsUsed || (Ts.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("EXT_materials_specular_edge_color") && this._exporter._glTF.extensionsUsed.push("EXT_materials_specular_edge_color"), (ws || Ds) && this._exporter._materialNeedsUVsSet.add(fs), Qs.extensions[eD] = vs
          }
          ss(Qs)
        }))
      }
    }
    let ND = !1;

    function cD() {
      ND || (ND = !0, qT.RegisterExtension(eD, (ss => new nD(ss))))
    }
    cD();
    const GD = "KHR_materials_transmission";
    class jD {
      constructor(ss) {
        this.name = GD, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, Qs, fs) {
        const Ts = [];
        if (fs instanceof iw) {
          if (this._isExtensionEnabled(fs)) return fs.subSurface.refractionIntensityTexture && fs.subSurface.useGltfStyleTextures && Ts.push(fs.subSurface.refractionIntensityTexture), Ts
        } else fs instanceof sf && (fs.transmissionWeight > 0 && fs.transmissionWeightTexture && (Ts.push(fs.transmissionWeightTexture), fs.transmissionColorTexture && Ts.push(fs.transmissionColorTexture)), fs.subsurfaceWeight > 0 && fs.subsurfaceWeightTexture && Ts.push(fs.subsurfaceWeightTexture));
        return Ts
      }
      _isExtensionEnabled(ss) {
        if (ss instanceof sf && !ss.unlit) return ss.transmissionWeight > 0 || ss.subsurfaceWeight > 0;
        if (ss instanceof iw && !ss.unlit) {
          const Qs = ss.subSurface;
          return Qs.isRefractionEnabled && void 0 != Qs.refractionIntensity && 0 != Qs.refractionIntensity || null != Qs.refractionIntensityTexture && Qs.useGltfStyleTextures
        }
        return !1
      }
      async postExportMaterialAsync(ss, Qs, fs) {
        if (!this._isExtensionEnabled(fs)) return Qs;
        if (fs instanceof iw) {
          this._wasUsed = !0;
          const Ts = fs.subSurface,
            ws = {
              transmissionFactor: 0 === Ts.refractionIntensity ? void 0 : Ts.refractionIntensity
            };
          if (Ts.refractionIntensityTexture)
            if (Ts.useGltfStyleTextures) {
              this._exporter._materialNeedsUVsSet.add(fs);
              const ss = this._exporter._materialExporter.getTextureInfo(Ts.refractionIntensityTexture);
              ss && (ws.transmissionTexture = ss)
            } else Ls.e.Warn(`${ss}: Exporting a subsurface refraction intensity texture without \`useGltfStyleTextures\` is not supported`);
          Qs.extensions || (Qs.extensions = {}), Qs.extensions[GD] = ws
        } else if (fs instanceof sf) {
          this._wasUsed = !0;
          const ss = {
            transmissionFactor: (1 - fs.transmissionWeight) * fs.subsurfaceWeight + fs.transmissionWeight
          };
          if (fs.transmissionWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(fs);
            const Qs = this._exporter._materialExporter.getTextureInfo(fs.transmissionWeightTexture);
            Qs && (ss.transmissionTexture = Qs)
          } else if (fs.subsurfaceWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(fs);
            const Qs = this._exporter._materialExporter.getTextureInfo(fs.subsurfaceWeightTexture);
            Qs && (ss.transmissionTexture = Qs)
          }
          if (0 == fs.transmissionDepth && (!fs.transmissionColor.equals(Ws.d.White()) || fs.transmissionColorTexture) && Qs.pbrMetallicRoughness && (Qs.pbrMetallicRoughness.baseColorFactor || (Qs.pbrMetallicRoughness.baseColorFactor = [1, 1, 1, 1]), Qs.pbrMetallicRoughness.baseColorFactor[0] *= fs.transmissionColor.r, Qs.pbrMetallicRoughness.baseColorFactor[1] *= fs.transmissionColor.g, Qs.pbrMetallicRoughness.baseColorFactor[2] *= fs.transmissionColor.b, fs.transmissionColorTexture && !Qs.pbrMetallicRoughness.baseColorTexture)) {
            const ss = this._exporter._materialExporter.getTextureInfo(fs.transmissionColorTexture);
            ss && (Qs.pbrMetallicRoughness.baseColorTexture = ss, this._exporter._materialNeedsUVsSet.add(fs))
          }
          Qs.extensions || (Qs.extensions = {}), Qs.extensions[GD] = ss
        }
        return Qs
      }
    }
    let CD = !1;

    function kD() {
      CD || (CD = !0, qT.RegisterExtension(GD, (ss => new jD(ss))))
    }
    kD();
    var hD = fs(42653);
    const ZD = "KHR_materials_unlit";
    class LD {
      constructor() {
        this.name = ZD, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      get wasUsed() {
        return this._wasUsed
      }
      dispose() {}
      postExportMaterialAsync(ss, Qs, fs) {
        return new Promise((ss => {
          let Ts = !1;
          fs instanceof iw ? Ts = fs.unlit : fs instanceof hD.g && (Ts = fs.disableLighting), Ts && (this._wasUsed = !0, null == Qs.extensions && (Qs.extensions = {}), Qs.extensions[ZD] = {}), ss(Qs)
        }))
      }
    }
    let dD = !1;

    function tD() {
      dD || (dD = !0, qT.RegisterExtension(ZD, (() => new LD)))
    }
    tD();
    const JD = "KHR_materials_volume";
    class rD {
      constructor(ss) {
        this.name = JD, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, Qs, fs) {
        const Ts = [];
        if (fs instanceof iw) {
          if (this._isExtensionEnabled(fs)) return fs.subSurface.thicknessTexture && Ts.push(fs.subSurface.thicknessTexture), Ts
        } else fs instanceof sf && (fs.transmissionWeight > 0 || fs.subsurfaceWeight > 0) && fs.geometryThicknessTexture && Ts.push(fs.geometryThicknessTexture);
        return Ts
      }
      _isExtensionEnabled(ss) {
        if (ss.unlit) return !1;
        const Qs = ss.subSurface;
        return !(!Qs.isRefractionEnabled && !Qs.isTranslucencyEnabled) && (void 0 != Qs.maximumThickness && 0 != Qs.maximumThickness || void 0 != Qs.tintColorAtDistance && Qs.tintColorAtDistance != Number.POSITIVE_INFINITY || void 0 != Qs.tintColor && Qs.tintColor != Ws.d.White() || this._hasTexturesExtension(ss))
      }
      _hasTexturesExtension(ss) {
        return null != ss.subSurface.thicknessTexture
      }
      postExportMaterialAsync(ss, Qs, fs) {
        return new Promise((ss => {
          if (fs instanceof iw && this._isExtensionEnabled(fs)) {
            this._wasUsed = !0;
            const ss = fs.subSurface,
              Ts = {
                thicknessFactor: 0 == ss.maximumThickness ? void 0 : ss.maximumThickness,
                thicknessTexture: this._exporter._materialExporter.getTextureInfo(ss.thicknessTexture) ?? void 0,
                attenuationDistance: ss.tintColorAtDistance == Number.POSITIVE_INFINITY ? void 0 : ss.tintColorAtDistance,
                attenuationColor: ss.tintColor.equalsFloats(1, 1, 1) ? void 0 : ss.tintColor.aDs()
              };
            this._hasTexturesExtension(fs) && this._exporter._materialNeedsUVsSet.add(fs), Qs.extensions = Qs.extensions || {}, Qs.extensions[JD] = Ts
          } else if (fs instanceof sf) {
            const ss = fs.transmissionWeight > 0 && !fs.geometryThinWalled,
              Ts = fs.subsurfaceWeight > 0 && !fs.geometryThinWalled;
            if (ss || Ts) {
              this._wasUsed = !0;
              const ws = fs.geometryThickness,
                Ds = this._exporter._materialExporter.getTextureInfo(fs.geometryThicknessTexture) ?? void 0;
              let Ks;
              Ds && this._exporter._materialNeedsUVsSet.add(fs);
              const ls = Ws.d.White().aDs();
              if (ss && fs.transmissionDepth > 0) {
                const ss = 1 / fs.transmissionDepth;
                let Qs = new is.m(-Math.log(fs.transmissionColor.r) * ss, -Math.log(fs.transmissionColor.g) * ss, -Math.log(fs.transmissionColor.b) * ss);
                const Ts = new is.m(fs.transmissionScatter.r * ss, fs.transmissionScatter.g * ss, fs.transmissionScatter.b * ss),
                  ws = Qs.subtract(Ts),
                  Ds = Math.min(ws.x, ws.y, ws.z);
                Ds < 0 && (ws.x = ws.x - Ds, ws.y = ws.y - Ds, ws.z = ws.z - Ds), Qs = ws.add(Ts);
                Ks = 1 / Math.max(Qs.x, Qs.y, Qs.z), ls[0] = Math.exp(-Qs.x * Ks), ls[1] = Math.exp(-Qs.y * Ks), ls[2] = Math.exp(-Qs.z * Ks)
              } else Ks = Number.MAX_VALUE, ls[0] = 1, ls[1] = 1, ls[2] = 1;
              let Fs = 1;
              const vs = Ws.d.White().aDs();
              if (Ts) {
                const ss = fs.subsurfaceRadius,
                  Qs = fs.subsurfaceRadiusScale,
                  Ts = new is.m(Qs.r, Qs.g, Qs.b).multiplyByFloats(ss, ss, ss),
                  ws = new is.m(1 / Math.max(Ts.x, 1e-6), 1 / Math.max(Ts.y, 1e-6), 1 / Math.max(Ts.z, 1e-6));
                Fs = 1 / Math.max(ws.x, ws.y, ws.z), vs[0] = Math.exp(-ws.x * Fs), vs[1] = Math.exp(-ws.y * Fs), vs[2] = Math.exp(-ws.z * Fs)
              }
              const Us = (1 - fs.transmissionWeight) * fs.subsurfaceWeight,
                Hs = Us + fs.transmissionWeight,
                as = 1 / Math.max(Hs, 1e-6),
                Bs = fs.transmissionWeight * as,
                Os = Us * as,
                As = ls.map(((ss, Qs) => ss * Bs + vs[Qs] * Os)),
                Ms = {
                  thicknessFactor: ws,
                  thicknessTexture: Ds,
                  attenuationDistance: Ks * Bs + Fs * Os,
                  attenuationColor: As
                };
              Qs.extensions = Qs.extensions || {}, Qs.extensions[JD] = Ms
            }
          }
          ss(Qs)
        }))
      }
    }
    let uD = !1;

    function ID() {
      uD || (uD = !0, qT.RegisterExtension(JD, (ss => new rD(ss))))
    }
    ID();
    const pD = "KHR_materials_volume_scatter";
    class xD {
      constructor(ss) {
        this.name = pD, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, Qs, fs) {
        const Ts = [];
        return fs instanceof sf && (fs.transmissionWeight > 0 && fs.transmissionScatterTexture && Ts.push(fs.transmissionScatterTexture), fs.subsurfaceWeight > 0 && fs.subsurfaceColorTexture && Ts.push(fs.subsurfaceColorTexture)), Ts
      }
      _isExtensionEnabled(ss) {
        if (ss.unlit) return !1;
        const Qs = ss.transmissionWeight > 0 && !ss.geometryThinWalled && ss.transmissionDepth > 0 && !ss.transmissionScatter.equals(Ws.d.Black()),
          fs = ss.subsurfaceWeight > 0 && !ss.geometryThinWalled;
        return !(!Qs && !fs)
      }
      postExportMaterialAsync(ss, Qs, fs) {
        return new Promise((ss => {
          if (fs instanceof sf && this._isExtensionEnabled(fs)) {
            this._wasUsed = !0;
            let ss = is.m.Zero(),
              Ts = 0;
            if (fs.transmissionWeight > 0) {
              ss = function(ss) {
                const Qs = new is.m(Math.sqrt(1 - ss.x), Math.sqrt(1 - ss.y), Math.sqrt(1 - ss.z)),
                  fs = new is.m(1, 1, 1),
                  Ts = fs.subtract(Qs),
                  ws = fs.subtract(new is.m(.139, .139, .139).multiplyInPlace(Qs)),
                  Ds = fs.add(new is.m(1.17, 1.17, 1.17).multiplyInPlace(Qs));
                return Ts.multiplyInPlace(ws).divideInPlace(Ds)
              }(new is.m(fs.transmissionScatter.r, fs.transmissionScatter.g, fs.transmissionScatter.b)), Ts = fs.transmissionScatterAnisotropy
            }
            const ws = is.m.Zero();
            let Ds = 0;
            fs.subsurfaceWeight > 0 && (ws.set(fs.subsurfaceColor.r, fs.subsurfaceColor.g, fs.subsurfaceColor.b), Ds = fs.subsurfaceScatterAnisotropy);
            const Ks = (1 - fs.transmissionWeight) * fs.subsurfaceWeight,
              ls = Ks + fs.transmissionWeight,
              Fs = 1 / Math.max(ls, 1e-6),
              vs = fs.transmissionWeight * Fs,
              Us = Ks * Fs,
              Hs = {
                multiscatterColorFactor: ss.multiplyByFloats(vs, vs, vs).addInPlace(ws.multiplyByFloats(Us, Us, Us)).aDs(),
                scatterAnisotropy: Ts * vs + Ds * Us
              };
            if (fs.subsurfaceWeight > 0 && fs.subsurfaceColorTexture) {
              this._exporter._materialNeedsUVsSet.add(fs);
              const ss = this._exporter._materialExporter.getTextureInfo(fs.subsurfaceColorTexture);
              ss && (Hs.multiscatterColorTexture = ss)
            } else if (fs.transmissionWeight > 0 && fs.transmissionScatterTexture) {
              this._exporter._materialNeedsUVsSet.add(fs);
              const ss = this._exporter._materialExporter.getTextureInfo(fs.transmissionScatterTexture);
              ss && (Hs.multiscatterColorTexture = ss)
            }
            Qs.extensions = Qs.extensions || {}, Qs.extensions[pD] = Hs
          }
          ss(Qs)
        }))
      }
    }
    let qD = !1;

    function mD() {
      qD || (qD = !0, qT.RegisterExtension(pD, (ss => new xD(ss)), 101))
    }
    mD();
    const iD = "KHR_materials_diffuse_roughness";
    class VD {
      constructor(ss) {
        this.name = iD, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, Qs, fs) {
        const Ts = [];
        if (fs instanceof CQ) {
          if (fs._baseDiffuseRoughness) return fs._baseDiffuseRoughnessTexture && Ts.push(fs._baseDiffuseRoughnessTexture), Ts
        } else if (fs instanceof sf && fs.baseDiffuseRoughness) return fs.baseDiffuseRoughnessTexture && Ts.push(fs.baseDiffuseRoughnessTexture), Ts;
        return []
      }
      postExportMaterialAsync(ss, Qs, fs) {
        return new Promise((ss => {
          let Ts = null,
            ws = null;
          if (fs instanceof CQ ? (Ts = fs._baseDiffuseRoughness, ws = fs._baseDiffuseRoughnessTexture) : fs instanceof sf && (Ts = fs.baseDiffuseRoughness, ws = fs.baseDiffuseRoughnessTexture), !Ts) return void ss(Qs);
          this._wasUsed = !0, Qs.extensions = Qs.extensions || {};
          const Ds = {
            diffuseRoughnessFactor: Ts,
            diffuseRoughnessTexture: this._exporter._materialExporter.getTextureInfo(ws) ?? void 0
          };
          null !== Ds.diffuseRoughnessTexture && this._exporter._materialNeedsUVsSet.add(fs), Qs.extensions[iD] = Ds, ss(Qs)
        }))
      }
    }
    let ED = !1;

    function zD() {
      ED || (ED = !0, qT.RegisterExtension(iD, (ss => new VD(ss))))
    }
    zD();
    const YD = "KHR_materials_openpbr";
    class gD {
      constructor() {
        this.name = YD, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportMaterialAsync(ss, Qs, fs) {
        return new Promise((ss => {
          fs instanceof sf && (this._wasUsed = !0, Qs.extensions = Qs.extensions || {}, Qs.extensions[YD] = {}), ss(Qs)
        }))
      }
    }
    let bD = !1;

    function WD() {
      bD || (bD = !0, qT.RegisterExtension(YD, (() => new gD)))
    }
    WD();
    const XD = "KHR_texture_transform";
    class RD {
      constructor() {
        this.name = XD, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportTexture(ss, Qs, fs) {
        if (fs.Rm() || hQ.k.Warn(`${ss}: "scene" is not defined for Babylon texture ${fs.name}!`), (0 !== fs.uAng || 0 !== fs.vAng) && (hQ.k.Warn(`${ss}: Texture ${fs.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== fs.uRotationCenter || 0 !== fs.vRotationCenter)) return;
        const Ts = {};
        let ws = !1;
        if (0 === fs.uOffset && 0 === fs.vOffset || (Ts.offset = [fs.uOffset, fs.vOffset], ws = !0), 1 === fs.uScale && 1 === fs.vScale || (Ts.scale = [fs.uScale, fs.vScale], ws = !0), 0 !== fs.wAng) {
          if (0 !== fs.uRotationCenter || 0 !== fs.vRotationCenter) {
            if (fs.homogeneousRotationInUVTransform && fs.uScale !== fs.vScale) return void hQ.k.Warn(`${ss}: Texture ${fs.name} with homogenousRotationInUVTransform, non-uniform scaling, and non-zero rotation cannot be exported with ${XD}.`);
            hQ.k.Warn(`${ss}: Texture ${fs.name} with non-origin rotation center will be exported using an adjusted offset with ${XD}.`), Ts.offset = function(ss) {
              const {
                uOffset: Qs,
                vOffset: fs,
                uRotationCenter: Ts,
                vRotationCenter: ws,
                uScale: Ds,
                vScale: Ks,
                wAng: ls
              } = ss, Fs = Math.cos(ls), vs = Math.sin(ls), Us = Ts * Ds, Hs = ws * Ks;
              return [Qs + (Us * (1 - Fs) + Hs * vs), fs + (Hs * (1 - Fs) - Us * vs)]
            }(fs)
          }
          Ts.rotation = -fs.wAng, ws = !0
        }
        0 !== fs.coordinatesIndex && (Ts.texCoord = fs.coordinatesIndex, ws = !0), ws && (this._wasUsed = !0, Qs.extensions || (Qs.extensions = {}), Qs.extensions[XD] = Ts)
      }
    }
    let PD = !1;

    function oD() {
      PD || (PD = !0, qT.RegisterExtension(XD, (() => new RD)))
    }
    oD();
    var SD = fs(42441);
    const sK = "KHR_texture_basisu";
    class QK {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(ss) {
        this.name = sK, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      postExportTexture(ss, Qs) {
        const fs = this._exporter._textures[Qs.index],
          Ts = fs.source;
        if (void 0 === Ts) return;
        const ws = this._exporter._images[Ts];
        "image/ktx2" === (ws.mimeType || (0, SD.e)(ws.uri)) && (fs.source = void 0, fs.extensions || (fs.extensions = {}), fs.extensions[sK] = {
          source: Ts
        }, this._wasUsed = !0)
      }
    }
    let fK = !1;

    function TK() {
      fK || (fK = !0, qT.RegisterExtension(sK, (ss => new QK(ss))))
    }
    TK();
    const wK = "EXT_texture_webp";
    class DK {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(ss) {
        this.name = wK, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      postExportTexture(ss, Qs) {
        const fs = this._exporter._textures[Qs.index],
          Ts = fs.source;
        if (void 0 === Ts) return;
        const ws = this._exporter._images[Ts];
        "image/webp" === (ws.mimeType || (0, SD.e)(ws.uri)) && (fs.source = void 0, fs.extensions || (fs.extensions = {}), fs.extensions[wK] = {
          source: Ts
        }, this._wasUsed = !0)
      }
    }
    let KK = !1;

    function lK() {
      KK || (KK = !0, qT.RegisterExtension(wK, (ss => new DK(ss))))
    }
    lK();
    const FK = "EXT_texture_avif";
    class vK {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(ss) {
        this.name = FK, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      postExportTexture(ss, Qs) {
        const fs = this._exporter._textures[Qs.index],
          Ts = fs.source;
        if (void 0 === Ts) return;
        const ws = this._exporter._images[Ts];
        "image/avif" === (ws.mimeType || (0, SD.e)(ws.uri)) && (fs.source = void 0, fs.extensions || (fs.extensions = {}), fs.extensions[FK] = {
          source: Ts
        }, this._wasUsed = !0)
      }
    }
    let UK = !1;

    function HK() {
      UK || (UK = !0, qT.RegisterExtension(FK, (ss => new vK(ss))))
    }
    HK();
    class aK {
      static CreateSTL(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
          ws = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Ds = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ks = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          ls = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Fs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        const vs = function(ss, Qs, fs) {
            const ws = [3 * ss[fs], 3 * ss[fs + 1], 3 * ss[fs + 2]],
              Ds = [new Ts.rO(Qs[ws[0]], Qs[ws[0] + 2], Qs[ws[0] + 1]), new Ts.rO(Qs[ws[1]], Qs[ws[1] + 2], Qs[ws[1] + 1]), new Ts.rO(Qs[ws[2]], Qs[ws[2] + 2], Qs[ws[2] + 1])],
              Ks = Ds[0].subtract(Ds[1]),
              ls = Ds[2].subtract(Ds[1]);
            return {
              v: Ds,
              n: Ts.rO.Cross(ls, Ks).normalize()
            }
          },
          Hs = function(ss, Qs, fs, Ts) {
            return Qs = as(ss, Qs, fs.x, Ts), Qs = as(ss, Qs, fs.y, Ts), as(ss, Qs, fs.z, Ts)
          },
          as = function(ss, Qs, fs, Ts) {
            return ss.setFloat32(Qs, fs, Ts), Qs + 4
          },
          Os = function(ss) {
            if (ls) {
              let Qs = ss;
              ss instanceof Bs.c && (Qs = ss.zFs);
              const fs = Qs.getVerticesData(Us.c.PositionKind, !0, !0);
              if (!fs) return [];
              const ws = Ts.rO.Zero();
              let Ds;
              for (Ds = 0; Ds < fs.length; Ds += 3) Ts.rO.TransformCoordinatesFromFloatsToRef(fs[Ds], fs[Ds + 1], fs[Ds + 2], ss.computeWorldMatrix(!0), ws).toArray(fs, Ds);
              return fs
            }
            return ss.getVerticesData(Us.c.PositionKind) || []
          };
        ls && (Ks = !0);
        let As = "",
          Ms = 0,
          ys = 0;
        if (ws) {
          for (let fs = 0; fs < ss.length; fs++) {
            const Qs = ss[fs].BDs();
            Ms += Qs ? Qs.length / 3 : 0
          }
          const Qs = new ArrayBuffer(84 + 50 * Ms);
          As = new DataView(Qs), ys += 80, As.setUint32(ys, Ms, Ds), ys += 4
        } else Fs || (As = "solid stlmesh\r\n");
        for (let Ts = 0; Ts < ss.length; Ts++) {
          const Qs = ss[Ts];
          !ws && Fs && (As += "solid " + Qs.name + "\r\n"), !Ks && Qs instanceof BT.d && Qs.bakeCurrentTransformIntoVertices();
          const fs = Os(Qs),
            ls = Qs.BDs() || [];
          for (let ss = 0; ss < ls.length; ss += 3) {
            const Qs = vs(ls, fs, ss);
            ws ? (ys = Hs(As, ys, Qs.n, Ds), ys = Hs(As, ys, Qs.v[0], Ds), ys = Hs(As, ys, Qs.v[1], Ds), ys = Hs(As, ys, Qs.v[2], Ds), ys += 2) : (As += "\tfacet normal " + Qs.n.x + " " + Qs.n.y + " " + Qs.n.z + "\r\n", As += "\t\touter loop\r\n", As += "\t\t\tvertex " + Qs.v[0].x + " " + Qs.v[0].y + " " + Qs.v[0].z + "\r\n", As += "\t\t\tvertex " + Qs.v[1].x + " " + Qs.v[1].y + " " + Qs.v[1].z + "\r\n", As += "\t\t\tvertex " + Qs.v[2].x + " " + Qs.v[2].y + " " + Qs.v[2].z + "\r\n", As += "\t\tendloop\r\n", As += "\tendfacet\r\n")
          }!ws && Fs && (As += "endsolid " + name + "\r\n")
        }
        if (ws || Fs || (As += "endsolid stlmesh"), Qs) {
          const ss = document.createElement("a"),
            Qs = new Blob([As], {
              type: "application/octet-stream"
            });
          ss.href = window.URL.createObjectURL(Qs), ss.download = fs + ".stl", ss.click()
        }
        return As
      }
    }

    function BK(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
        Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const ws = [];
      for (let Ds = 0; Ds < ss.length / fs; Ds++) {
        const Ks = ss[Ds * fs] * (Ts ? -1 : 1),
          ls = ss[Ds * fs + 1],
          Fs = ss[Ds * fs + 2];
        ws.push(`(${Ks.toPrecision(Qs.precision)}, ${ls.toPrecision(Qs.precision)}, ${Fs.toPrecision(Qs.precision)})`)
      }
      return ws.join(", ")
    }

    function OK(ss, Qs) {
      const fs = [];
      for (let Ts = 0; Ts < ss.length / 2; Ts++) {
        const ws = ss[2 * Ts],
          Ds = ss[2 * Ts + 1];
        fs.push(`(${ws.toPrecision(Qs.precision)}, ${(1-Ds).toPrecision(Qs.precision)})`)
      }
      return fs.join(", ")
    }

    function AK(ss, Qs, fs, Ts) {
      const ws = ss.getVerticesData(Us.c.PositionKind),
        Ds = ss.getVerticesData(Us.c.NormalKind);
      if (ws && Ds) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${fs}"\n\t\tint[] faceVertexCounts = [${function(ss){const Qs=ss.BDs()?.length?ss.getTotalIndices():ss.getTotalVertices();return Array(Qs/3).fill(3).join(", ")}(ss)}]\n\t\tint[] faceVertexIndices = [${function(ss){const Qs=ss.BDs(),fs=Qs?.length??ss.getTotalVertices(),Ts=[];if(null!==Qs)for(let ws=0;ws<fs;ws++)Ts.push(Qs[ws]);else for(let ws=0;ws<fs;ws++)Ts.push(ws);return Ts.join(", ")}(ss)}]\n\t\tnormal3f[] normals = [${BK(Ds,Qs,void 0,Ts)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)\n\t\tpoint3f[] points = [${BK(ws,Qs,void 0,Ts)}]\n        ${function(ss,Qs){let fs="";for(let ws=0;ws<4;ws++){const Ts=ws>0?ws:"",Ds=ss.getVerticesData(Us.c.UVKind+(Ts?Ts+1:""));Ds&&(fs+=`\n\t\ttexCoord2f[] primvars:st${Ts} = [${OK(Ds,Qs)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)`)}const Ts=ss.getVerticesData(Us.c.ColorKind);return Ts&&(fs+=`\
      n\ tcolor3f[] primvars: displayColor = [$ {
        BK(Ts, Qs, Ts.length / ss.getTotalVertices())
      }](\n\ t\ tinterpolation = "vertex"\
        n\ t\ t)`),fs}(ss,Qs)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
    }

    function MK(ss, Qs, fs, Ts) {
      return `\n        def "Geometry"\n        {\n        ${AK(ss,Qs,fs,Ts)}\n        }\n        `
    }

    function yK(ss) {
      let Qs = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      return Qs += ss, fflate.strToU8(Qs)
    }

    function eK(ss) {
      const Qs = ss.m;
      return `( ${nK(Qs,0)}, ${nK(Qs,4)}, ${nK(Qs,8)}, ${nK(Qs,12)} )`
    }

    function nK(ss, Qs) {
      return `(${ss[Qs+0]}, ${ss[Qs+1]}, ${ss[Qs+2]}, ${ss[Qs+3]})`
    }

    function NK(ss, Qs) {
      const fs = "Object_" + ss.uniqueId,
        Ts = eK(Qs);
      return `def Xform "${fs}" (\n\tprepend references = @./geometries/Geometry_${ss.geometry.uniqueId}.usda@</Geometry>\n\tprepend apiSchemas = ["MaterialBindingAPI"]\n)\n{\n\tmatrix4d xformOp:transform = ${Ts}\n\tuniform token[] xformOpOrder = ["xformOp:transform"]\t\n\n    rel material:binding = </Root/Materials/Material_${ss.material.uniqueId}>\n}\n\n`
    }

    function cK(ss) {
      switch (ss) {
        case Cs.b.TEXTURE_CLAMP_ADDRESSMODE:
          return "clamp";
        case Cs.b.TEXTURE_MIRROR_ADDRESSMODE:
          return "mirror";
        case Cs.b.TEXTURE_WRAP_ADDRESSMODE:
        default:
          return "repeat"
      }
    }

    function GK(ss) {
      return `(${ss.x}, ${ss.y})`
    }

    function jK(ss) {
      return `(${ss.r}, ${ss.g}, ${ss.b})`
    }

    function CK(ss) {
      return "image/jpeg" === ss || "image/png" === ss
    }

    function kK(ss, Qs, fs, ws, Ds, Ks) {
      const ls = ss.getInternalTexture().uniqueId + "_" + ss.invertY,
        vs = ss.mimeType || (0, Fs.c)(ss.getInternalTexture()?.url ?? ""),
        Us = CK(vs) ? vs : "image/png",
        Hs = "image/jpeg" === Us ? "jpg" : "png";
      Ds[ls] = {
        texture: ss,
        mimeType: Us,
        ext: Hs
      };
      const as = ss.coordinatesIndex > 0 ? "st" + ss.coordinatesIndex : "st",
        Bs = new Ts.Vector2(ss.uScale, ss.vScale),
        Os = new Ts.Vector2(ss.uOffset, ss.vOffset),
        As = ss.wAng,
        Ms = Math.sin(As),
        ys = Math.cos(As);
      return Os.y = 1 - Os.y - Bs.y, Os.x += Ms * Bs.x, Os.y += (1 - ys) * Bs.y, `\n    def Shader "PrimvarReader_${fs}"\n    {\n        uniform token info:id = "UsdPrimvarReader_float2"\n        float2 inputs:fallback = (0.0, 0.0)\n        token inputs:varname = "${as}"\n        float2 outputs:result\n    }\n\n    def Shader "Transform2d_${fs}"\n    {\n        uniform token info:id = "UsdTransform2d"\n        token inputs:in.connect = </Root/Materials/Material_${Qs.uniqueId}/PrimvarReader_${fs}.outputs:result>\n        float inputs:rotation = ${(As*(180/Math.PI)).toFixed(Ks.precision)}\n        float2 inputs:scale = ${GK(Bs)}\n        float2 inputs:translation = ${GK(Os)}\n        float2 outputs:result\n    }\n\n    def Shader "Texture_${ss.uniqueId}_${fs}"\n    {\n        uniform token info:id = "UsdUVTexture"\n        asset inputs:file = @textures/Texture_${ls}.${Hs}@\n        float2 inputs:st.connect = </Root/Materials/Material_${Qs.uniqueId}/Transform2d_${fs}.outputs:result>\n        ${ws?"float4 inputs:scale = "+function(ss){return`(${ss.r}, ${ss.g}, ${ss.b}, 1.0)`}(ws):""}\n        token inputs:sourceColorSpace = "${ss.gammaSpace?"sRGB":"raw"}"\n        token inputs:wrapS = "${cK(ss.wrapU)}"\n        token inputs:wrapT = "${cK(ss.wrapV)}"\n        float outputs:r\n        float outputs:g\n        float outputs:b\n        float3 outputs:rgb\n        ${Qs.needAlphaBlending()||Qs.needAlphaTesting()?"float outputs:a":""}\n    }`
    }

    function hK(ss, Qs, fs) {
      const Ts = "\t\t\t",
        ws = [],
        Ds = [],
        {
          diffuseMap: Ks,
          diffuse: ls,
          alphaCutOff: Fs,
          emissiveMap: vs,
          emissive: Us,
          normalMap: Hs,
          roughnessMap: as,
          roughnessChannel: Bs,
          roughness: Os,
          metalnessMap: As,
          metalnessChannel: ys,
          metalness: es,
          aoMap: ns,
          aoMapChannel: Ns,
          aoMapIntensity: cs,
          alphaMap: Gs,
          ior: Cs,
          clearCoatEnabled: ks,
          clearCoat: hs,
          clearCoatMap: Zs,
          clearCoatRoughness: Ls,
          clearCoatRoughnessMap: ds
        } = function(ss) {
          const Qs = {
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
          return ss instanceof vT.StandardMaterial ? {
            ...Qs,
            diffuseMap: ss.diffuseTexture,
            diffuse: ss.diffuseColor,
            alphaCutOff: ss.alphaCutOff,
            emissiveMap: ss.emissiveTexture,
            emissive: ss.emissiveColor,
            roughness: 1,
            alphaMap: ss.opacityTexture
          } : ss instanceof CQ ? {
            ...Qs,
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
          } : Qs
        }(ss);
      return null !== Ks ? (ws.push(`${Ts}color3f inputs:diffuseColor.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Ks.uniqueId}_diffuse.outputs:rgb>`), ss.needAlphaBlending() ? ws.push(`${Ts}float inputs:opacity.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Ks.uniqueId}_diffuse.outputs:a>`) : ss.needAlphaTesting() && (ws.push(`${Ts}float inputs:opacity.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Ks.uniqueId}_diffuse.outputs:a>`), ws.push(`${Ts}float inputs:opacityThreshold = ${Fs}`)), Ds.push(kK(Ks, ss, "diffuse", ls, Qs, fs))) : ws.push(`${Ts}color3f inputs:diffuseColor = ${jK(ls||Ms.Color3.White())}`), null !== vs ? (ws.push(`${Ts}color3f inputs:emissiveColor.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${vs.uniqueId}_emissive.outputs:rgb>`), Ds.push(kK(vs, ss, "emissive", Us, Qs, fs))) : Us && Us.toLuminance() > 0 && ws.push(`${Ts}color3f inputs:emissiveColor = ${jK(Us)}`), null !== Hs && (ws.push(`${Ts}normal3f inputs:normal.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Hs.uniqueId}_normal.outputs:rgb>`), Ds.push(kK(Hs, ss, "normal", null, Qs, fs))), null !== ns && (ws.push(`${Ts}float inputs:occlusion.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${ns.uniqueId}_occlusion.outputs:${Ns}>`), Ds.push(kK(ns, ss, "occlusion", new Ms.Color3(cs, cs, cs), Qs, fs))), null !== as ? (ws.push(`${Ts}float inputs:roughness.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${as.uniqueId}_roughness.outputs:${Bs}>`), Ds.push(kK(as, ss, "roughness", new Ms.Color3(Os, Os, Os), Qs, fs))) : ws.push(`${Ts}float inputs:roughness = ${Os}`), null !== As ? (ws.push(`${Ts}float inputs:metallic.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${As.uniqueId}_metallic.outputs:${ys}>`), Ds.push(kK(As, ss, "metallic", new Ms.Color3(es, es, es), Qs, fs))) : ws.push(`${Ts}float inputs:metallic = ${es}`), null !== Gs ? (ws.push(`${Ts}float inputs:opacity.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Gs.uniqueId}_opacity.outputs:r>`), ws.push(`${Ts}float inputs:opacityThreshold = 0.0001`), Ds.push(kK(Gs, ss, "opacity", null, Qs, fs))) : ws.push(`${Ts}float inputs:opacity = ${ss.alpha}`), ks && (null !== Zs ? (ws.push(`${Ts}float inputs:clearcoat.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Zs.uniqueId}_clearcoat.outputs:r>`), Ds.push(kK(Zs, ss, "clearcoat", new Ms.Color3(hs, hs, hs), Qs, fs))) : ws.push(`${Ts}float inputs:clearcoat = ${hs}`), null !== ds ? (ws.push(`${Ts}float inputs:clearcoatRoughness.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${ds.uniqueId}_clearcoatRoughness.outputs:g>`), Ds.push(kK(ds, ss, "clearcoatRoughness", new Ms.Color3(Ls, Ls, Ls), Qs, fs))) : ws.push(`${Ts}float inputs:clearcoatRoughness = ${Ls}`)), ws.push(`${Ts}float inputs:ior = ${Cs}`), `\n\tdef Material "Material_${ss.uniqueId}"\n\t{\n\t\tdef Shader "PreviewSurface"\n\t\t{\n\t\t\tuniform token info:id = "UsdPreviewSurface"\n${ws.join("\n")}\n\t\t\tint inputs:useSpecularWorkflow = 0\n\t\t\ttoken outputs:surface\n\t\t}\n\n\t\ttoken outputs:surface.connect = </Root/Materials/Material_${ss.uniqueId}/PreviewSurface.outputs:surface>\n\n${Ds.join("\n")}\n\n\t}\n`
    }

    function ZK(ss) {
      ss.computeWorldMatrix(!0);
      const Qs = ss.getWorldMatrix().clone(),
        fs = ss.Rm().useRightHandedSystem;
      let Ts = ss.material?._getEffectiveOrientation(ss) ?? ss.sideOrientation,
        Ks = !fs,
        ls = ss.parent;
      for (; ls;) {
        if (qf(ls, fs) && null === ls.parent) {
          fs || (Qs.multiplyToRef(ls.getWorldMatrix().invert(), Qs), Ts = Ts === Ds.c.ClockWiseSideOrientation ? Ds.c.CounterClockWiseSideOrientation : Ds.c.ClockWiseSideOrientation), Ks = !1;
          break
        }
        ls = ls.parent
      }
      return Qs.determinant() < 0 && ws.Tools.Warn(`Mesh ${ss.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
        matrix: Qs,
        windingOrder: Ts === Ds.c.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
        convertToRightHanded: Ks
      }
    }
    async function LK(ss, Qs, fs) {
      const Ds = {
        fflateUrl: "https://unpkg.com/fflate@0.8.2",
        includeAnchoringProperties: !0,
        anchoringType: "plane",
        planeAnchoringAlignment: "horizontal",
        modelFileName: "model.usda",
        precision: 5,
        exportCamera: !1,
        cameraSensorWidth: 35,
        ...Qs
      };
      "undefined" === typeof fflate && await ws.Tools.LoadScriptAsync(Ds.fflateUrl);
      const Ks = {};
      Ks[Ds.modelFileName] = null;
      let ls = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      ls += function(ss) {
        return `def Xform "Root"\n    {\n        def Scope "Scenes" (\n            kind = "sceneLibrary"\n        )\n        {\n            def Xform "Scene" (\n                customData = {\n                    bool preliminary_collidesWithEnvironment = 0\n                    string sceneName = "Scene"\n                }\n                sceneName = "Scene"\n            )\n            {${!0===ss.includeAnchoringProperties?`\n\t\ttoken preliminary:anchoring:type = "${ss.anchoringType}"\n\t\ttoken preliminary:planeAnchoring:alignment = "${ss.planeAnchoringAlignment}"`:""}\n            `
      }(Ds);
      const Fs = {};
      for (const Ts of ss.meshes) {
        if (0 === Ts.getTotalVertices()) continue;
        const ss = Ts,
          Qs = ss.geometry,
          vs = ss.material;
        if (!vs || !Qs || fs && !fs(ss)) continue;
        if (-1 !== ["StandardMaterial", "PBRMaterial", "PBRMetallicRoughnessMaterial"].indexOf(vs.getClassName())) {
          const fs = "geometries/Geometry_" + Qs.uniqueId + ".usda",
            {
              matrix: Ts,
              windingOrder: ws,
              convertToRightHanded: Us
            } = ZK(ss);
          if (!(fs in Ks)) {
            const ss = MK(Qs, Ds, ws, Us);
            Ks[fs] = yK(ss)
          }
          vs.uniqueId in Fs || (Fs[vs.uniqueId] = vs), ls += NK(ss, Ts)
        } else ws.Tools.Warn("USDZExportAsync does not support this material type: " + vs.getClassName())
      }
      ss.activeCamera && Ds.exportCamera && (ls += function(ss, Qs) {
        const fs = "Camera_" + ss.uniqueId,
          ws = eK(Ts.Matrix.RotationY(Math.PI).multiply(ss.getWorldMatrix()));
        if (ss.mode === Cs.b.ORTHOGRAPHIC_CAMERA) return `def Camera "${fs}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${ws}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${ss.minZ.toPrecision(Qs.precision)}, ${ss.maxZ.toPrecision(Qs.precision)})\n\t\t\tfloat horizontalAperture = ${(10*(Math.abs(ss.orthoLeft||1)+Math.abs(ss.orthoRight||1))).toPrecision(Qs.precision)}\n\t\t\tfloat verticalAperture = ${(10*(Math.abs(ss.orthoTop||1)+Math.abs(ss.orthoBottom||1))).toPrecision(Qs.precision)}\n\t\t\ttoken projection = "orthographic"\n\t\t}\n\t\n\t`;
        {
          const Ts = ss.tO().getAspectRatio(ss),
            Ds = Qs.cameraSensorWidth || 35;
          return `def Camera "${fs}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${ws}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${ss.minZ.toPrecision(Qs.precision)}, ${ss.maxZ.toPrecision(Qs.precision)})\n\t\t\tfloat focalLength = ${(Ds/(2*Math.tan(.5*ss.fov))).toPrecision(Qs.precision)}\n            token projection = "perspective"\n\t\t\tfloat horizontalAperture = ${(Ds*Ts).toPrecision(Qs.precision)}\n\t\t\tfloat verticalAperture = ${(Ds/Ts).toPrecision(Qs.precision)}            \n\t\t}\n\t\n\t`
        }
      }(ss.activeCamera, Ds)), ls += "\n            }\n        }";
      const vs = {};
      ls += function(ss, Qs, fs) {
        const Ts = [];
        for (const ws in ss) {
          const Ds = ss[ws];
          Ts.push(hK(Ds, Qs, fs))
        }
        return `\n    def "Materials"\n{\n${Ts.join("")}\n}\n\n`
      }(Fs, vs, Ds), ls += "\n    }", Ks[Ds.modelFileName] = fflate.strToU8(ls);
      for (const Ts in vs) {
        const {
          texture: ss,
          ext: Qs,
          mimeType: fs
        } = vs[Ts], ws = await nf(ss);
        if (ws && CK(ws.mimeType) && ws.mimeType === fs) Ks[`textures/Texture_${Ts}.${Qs}`] = new Uint8Array(ws.data);
        else {
          const ws = ss.getSize(),
            Ds = await (0, Ns.c)(ss),
            ls = await ks.DumpTools.DumpDataAsync(ws.width, ws.height, Ds, fs, void 0, !1, !0);
          Ks[`textures/Texture_${Ts}.${Qs}`] = new Uint8Array(ls).slice()
        }
      }
      let Us = 0;
      for (const Ts in Ks) {
        const ss = Ks[Ts];
        if (!ss) continue;
        Us += 34 + Ts.length;
        const Qs = 63 & Us;
        if (4 !== Qs) {
          const fs = new Uint8Array(64 - Qs);
          Ks[Ts] = [ss, {
            extra: {
              12345: fs
            }
          }]
        }
        Us = ss.length
      }
      return fflate.zipSync(Ks, {
        level: 0
      })
    }
    var dK = fs(43324);
    class tK {
      static Export(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          fs = arguments.length > 2 ? arguments[2] : void 0;
        if (!ss || 0 === ss.bones.length) throw new Error("Invalid or empty skeleton provided");
        let Ts = Qs;
        Qs && 0 !== Qs.length || (Ts = ss.animations.map((ss => ss.name)));
        let ws = null;
        for (const vs of Ts) {
          const Qs = ss.getAnimationRange(vs);
          Qs && (ws = ws ? new dK.d("animation-range", Math.min(ws.from, Qs.from), Math.max(ws.to, Qs.to)) : Qs)
        }
        if (!ws && (ss.animations.length > 0 && (ws = ss.getAnimationRange(ss.animations[0].name)), !ws)) throw new Error("No animation range found in skeleton");
        const Ds = fs || 1 / (ss.animations[0]?.framePerSecond || 30),
          Ks = this._BuildBoneHierarchy(ss, Ts);
        let ls = 0;
        for (const vs of Ks) vs.positionKeys.length > 0 && (ls = Math.max(ls, vs.positionKeys.length)), vs.rotationKeys.length > 0 && (ls = Math.max(ls, vs.rotationKeys.length));
        0 === ls && (ls = Math.floor((ws.to - ws.from) / Ds) + 1);
        let Fs = "";
        return Fs += "HIERARCHY\n", Fs += this._ExportHierarchy(Ks, 0), Fs += "MOTION\n", Fs += `Frames: ${ls}\n`, Fs += `Frame Time: ${Ds.toFixed(6)}\n`, Fs += this._ExportMotionData(Ks, ls, 0, Ts), Fs
      }
      static _BuildBoneHierarchy(ss, Qs) {
        const fs = new Map,
          Ts = [];
        for (const ws of ss.bones) {
          const ss = {
            bone: ws,
            children: [],
            hasPositionChannels: !1,
            hasRotationChannels: !1,
            positionKeys: [],
            rotationKeys: []
          };
          fs.set(ws, ss)
        }
        for (const ws of ss.bones) {
          const ss = fs.get(ws);
          if (ws.animations.length > 0)
            for (const fs of ws.animations) Qs.includes(fs.name) && ("position" === fs.targetProperty ? (ss.hasPositionChannels = !0, ss.positionKeys.push(...fs.getKeys())) : "rotationQuaternion" === fs.targetProperty && (ss.hasRotationChannels = !0, ss.rotationKeys.push(...fs.getKeys())));
          if (ws.getParent()) {
            const Qs = fs.get(ws.getParent());
            Qs && Qs.children.push(ss)
          } else Ts.push(ss)
        }
        return Ts
      }
      static _ExportHierarchy(ss, Qs) {
        let fs = "";
        const Ts = "    ".repeat(Qs);
        for (const ws of ss) {
          const ss = ws.bone;
          if (this._IsEndSite(ws)) {
            fs += `${Ts}End Site\n`, fs += `${Ts}{\n`;
            const Qs = this._GetBoneOffset(ss);
            fs += `${Ts}    OFFSET ${Qs.x.toFixed(6)} ${Qs.y.toFixed(6)} ${Qs.z.toFixed(6)}\n`, fs += `${Ts}}\n`
          } else {
            fs += `${0===Qs?"ROOT":`${Ts}JOINT`} ${ss.name}\n`, fs += `${Ts}{\n`;
            const Ds = this._GetBoneOffset(ss);
            fs += `${Ts}    OFFSET ${Ds.x.toFixed(6)} ${Ds.y.toFixed(6)} ${Ds.z.toFixed(6)}\n`;
            const Ks = [];
            ws.hasPositionChannels && Ks.push("Xposition", "Yposition", "Zposition"), ws.hasRotationChannels && Ks.push("Zrotation", "Xrotation", "Yrotation"), Ks.length > 0 && (fs += `${Ts}    CHANNELS ${Ks.length} ${Ks.join(" ")}\n`), ws.children.length > 0 && (fs += this._ExportHierarchy(ws.children, Qs + 1)), fs += `${Ts}}\n`
          }
        }
        return fs
      }
      static _IsEndSite(ss) {
        return 0 === ss.children.length
      }
      static _GetBoneOffset(ss) {
        try {
          if (!ss.getParent()) return ss.getRestMatrix().getTranslation();
          return ss.getLocalMatrix().getTranslation()
        } catch (Qs) {
          return Ts.rO.Zero()
        }
      }
      static _ExportMotionData(ss, Qs, fs, Ts) {
        let ws = "";
        for (let Ds = 0; Ds < Qs; Ds++) {
          const Qs = [];
          this._CollectFrameValues(ss, Ds + fs, Qs, Ts), ws += Qs.map((ss => ss.toFixed(6))).join(" ") + "\n"
        }
        return ws
      }
      static _CollectFrameValues(ss, Qs, fs, Ts) {
        for (const ws of ss)
          if (!this._IsEndSite(ws)) {
            if (ws.hasPositionChannels) {
              const ss = this._GetPositionAtFrameIndex(ws.positionKeys, Qs);
              fs.push(ss.x, ss.y, ss.z)
            }
            if (ws.hasRotationChannels) {
              const ss = this._GetRotationAtFrameIndex(ws.rotationKeys, Qs),
                Ts = this._QuaternionToEuler(ss);
              fs.push(Ts.z, Ts.x, Ts.y)
            }
            ws.children.length > 0 && this._CollectFrameValues(ws.children, Qs, fs, Ts)
          }
      }
      static _GetPositionAtFrameIndex(ss, Qs) {
        if (0 === ss.length) return Ts.rO.Zero();
        return ss[Math.max(0, Math.min(Qs, ss.length - 1))].value.clone()
      }
      static _GetRotationAtFrameIndex(ss, Qs) {
        if (0 === ss.length) return Ts.Quaternion.Identity();
        return ss[Math.max(0, Math.min(Qs, ss.length - 1))].value.clone()
      }
      static _QuaternionToEuler(ss) {
        const Qs = new Ts.Matrix;
        ss.toRotationMatrix(Qs);
        const fs = Qs.m;
        let Ds, Ks, ls;
        const Fs = Math.sqrt(fs[0] * fs[0] + fs[1] * fs[1]);
        return Fs > pf.e ? (Ds = Math.atan2(fs[6], fs[10]), Ks = Math.atan2(-fs[2], Fs), ls = Math.atan2(fs[1], fs[0])) : (Ds = Math.atan2(-fs[9], fs[5]), Ks = Math.atan2(-fs[2], Fs), ls = 0), new Ts.rO(ws.Tools.ToDegrees(Ds), ws.Tools.ToDegrees(Ks), ws.Tools.ToDegrees(ls))
      }
    }

    function JK(ss) {
      return "string" === typeof ss?.name
    }
    const rK = Symbol("__xml:meta$__"),
      uK = Symbol("__xml:name$__");

    function IK(ss, Qs) {
      Object.prototype.hasOwnProperty.call(ss.metadata, rK) || (ss.metadata[rK] = []), ss.metadata[rK].push(Qs)
    }

    function pK(ss) {
      return (Qs, fs) => {
        Qs[uK] = ss
      }
    }

    function xK() {
      return (ss, Qs) => IK(Qs, {
        kind: "none",
        prop: String(Qs.name),
        ignore: !0
      })
    }

    function qK(ss) {
      return (Qs, fs) => IK(fs, {
        kind: "attr",
        prop: String(fs.name),
        ...ss
      })
    }

    function mK(ss) {
      return (Qs, fs) => IK(fs, {
        kind: "elem",
        prop: String(fs.name),
        ...ss
      })
    }

    function iK(ss) {
      const Qs = "function" === typeof ss ? ss : ss?.constructor,
        fs = Qs?.[Symbol.metadata];
      if (!fs) return [];
      const Ts = [];
      let ws = fs;
      for (; ws;) Object.prototype.hasOwnProperty.call(ws, rK) && Ts.push(...ws[rK]), ws = Object.getPrototypeOf(ws);
      return Ts
    }

    function VK(ss) {
      const Qs = ss?.constructor?.[uK];
      return Qs || void 0
    }

    function EK(ss) {
      return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(ss)
    }

    function zK(ss) {
      if (JK(ss)) return ss;
      const Qs = (ss ?? "").trim();
      if (!Qs) return {
        name: ""
      };
      const fs = Qs.indexOf(":");
      if (-1 === fs) return {
        name: Qs
      };
      if (-1 !== Qs.indexOf(":", fs + 1)) return {
        name: Qs
      };
      const Ts = Qs.slice(0, fs),
        ws = Qs.slice(fs + 1);
      return EK(Ts) && EK(ws) ? {
        ns: Ts,
        name: ws
      } : {
        name: Qs
      }
    }

    function YK(ss, Qs) {
      return Qs ? `${Qs}:${ss}` : ss
    }
    const gK = Object.freeze({
        eps: 1e-6,
        maxDecimalsCap: 15,
        trimTrailingZeros: !0,
        allowScientific: !1,
        snapNearZero: !0
      }),
      bK = Object.freeze({
        number: gK
      });

    function WK(ss) {
      const Qs = ss?.eps ?? gK.eps;
      return {
        eps: Qs,
        maxDecimalsCap: ss?.maxDecimalsCap ?? gK.maxDecimalsCap,
        trimTrailingZeros: ss?.trimTrailingZeros ?? gK.trimTrailingZeros,
        fixedDecimals: ss?.fixedDecimals,
        allowScientific: ss?.allowScientific ?? gK.allowScientific,
        snapNearZero: ss?.snapNearZero ?? gK.snapNearZero,
        zeroThreshold: ss?.zeroThreshold ?? Qs,
        perAttributeEps: ss?.perAttributeEps
      }
    }

    function XK(ss) {
      return {
        number: WK(ss?.number)
      }
    }
    class RK {
      constructor(ss) {
        if (this.o = ss, this._o = ss.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
      }
      toString(ss) {
        if (!Number.isFinite(ss)) throw new Error(`Cannot format non-finite number: ${ss}`);
        const Qs = this._o,
          fs = this._clampInt(Qs.maxDecimalsCap ?? 15, 0, 20),
          Ts = Qs.trimTrailingZeros ?? !0,
          ws = Qs.snapNearZero ?? !0,
          Ds = Qs.zeroThreshold ?? Qs.eps,
          Ks = 1 / Qs.eps;
        let ls, Fs = Math.round(ss * Ks) / Ks;
        if (Object.is(Fs, -0) && (Fs = 0), ws && Math.abs(Fs) <= Ds && (Fs = 0), ls = void 0 !== Qs.fixedDecimals ? this._clampInt(Qs.fixedDecimals, 0, fs) : this._clampInt(Math.ceil(-Math.log10(Qs.eps)), 0, fs), Qs.allowScientific, 0 === ls) return String(Math.trunc(Fs));
        let vs = Fs.toFixed(ls);
        if (Ts && void 0 === Qs.fixedDecimals && (vs = vs.replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "").replace(/\.$/, "")), /[eE]/.test(vs)) throw new Error(`Scientific notation not allowed in XML output: ${vs}`);
        return vs
      }
      _clampInt(ss, Qs, fs) {
        return Number.isFinite(ss) ? (ss = Math.trunc(ss), Math.max(Qs, Math.min(fs, ss))) : Qs
      }
    }

    function PK(ss) {
      return ss instanceof Date
    }

    function oK(ss) {
      return "string" === typeof ss
    }

    function SK(ss) {
      return "string" === typeof ss || "number" === typeof ss || "boolean" === typeof ss || "bigint" === typeof ss || PK(ss)
    }

    function sl(ss) {
      return "number" === typeof ss || "boolean" === typeof ss || "bigint" === typeof ss || PK(ss)
    }
    class Ql {
      constructor(ss, Qs) {
        this._ns = new Map, this._prefixCount = 0, this._builder = ss, this._format = XK(Qs), this._nFmt = new RK(this._format)
      }
      withNamespace() {
        for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
        for (const Ts of Qs) this._assignNamespace(Ts);
        return this
      }
      serialize(ss, Qs) {
        if (!(Qs = Qs ?? VK(ss))) throw new Error("can not find name for given object");
        const fs = zK(Qs);
        fs.ns && this._assignNamespace(fs.ns, "xmlns"), this._gatherNamespaces(ss, new WeakSet);
        const Ts = this._builder.ele(null, fs.name);
        for (const [ws, Ds] of Array.from(this._ns.entries())) Ts.att("xmlns", Ds, ws);
        this._writeObjectContent(Ts, ss, (new WeakSet).add(ss)), this._builder.end()
      }
      _writeObject(ss, Qs, fs) {
        if (fs.has(Qs)) return;
        if (fs.add(Qs), Array.isArray(Qs)) {
          for (const Ts of Qs) sl(Ts) || (oK(Ts) ? this._builder.text(Ts) : this._writeObject(ss, Ts, fs));
          return
        }
        const Ts = VK(Qs);
        if (!Ts) return;
        const ws = zK(Ts),
          Ds = this._getPrefix(ws),
          Ks = YK(ws.name, Ds);
        ss.ele(null, Ks), this._writeObjectContent(ss, Qs, fs), this._builder.end()
      }
      _getPrefix(ss) {
        if (ss.ns) {
          const Qs = this._ns.get(ss.ns.toLowerCase());
          if ("xmlns" !== Qs) return Qs
        }
      }
      _writeObjectContent(ss, Qs, fs) {
        const Ts = iK(Qs) ?? [],
          ws = new Map;
        for (const Ks of Ts) {
          const ss = ws.get(Ks.prop) ?? [];
          ss.push(Ks), ws.set(Ks.prop, ss)
        }
        const Ds = Object.keys(Qs).sort(((ss, Qs) => {
          const fs = (ws.get(ss) ?? []).some((ss => "attr" === ss.kind));
          return fs === (ws.get(Qs) ?? []).some((ss => "attr" === ss.kind)) ? 0 : fs ? -1 : 1
        }));
        for (const Ks of Ds) {
          const Ts = Qs[Ks];
          if (null === Ts || void 0 === Ts) continue;
          const Ds = ws.get(Ks);
          if (Ds) {
            if (Ds.some((ss => !0 === ss.ignore || "none" === ss.kind))) continue;
            for (const Qs of Ds) {
              const fs = Qs.name ?? Qs.prop.toLowerCase();
              if (fs) switch (Qs.kind) {
                case "attr": {
                  let ws = null;
                  if ("number" === typeof Ts && this._nFmt && (ws = this._nFmt.toString(Ts)), Qs.formatter) {
                    ws = new Qs.formatter(this._format).toString(Ts)
                  }
                  if (ws = ws ?? Ts.toString(), ws) {
                    const Qs = zK(fs),
                      Ts = this._getPrefix(Qs),
                      Ds = YK(Qs.name, Ts);
                    ss.att(null, Ds, ws)
                  }
                  break
                }
              }
            }
          } else sl(Ts) || (oK(Ts) ? this._builder.text(Ts) : this._writeObject(ss, Ts, fs))
        }
      }
      _gatherNamespaces(ss, Qs) {
        if (Qs.has(ss)) return;
        if (Qs.add(ss), Array.isArray(ss)) {
          for (const fs of ss) SK(fs) || this._gatherNamespaces(fs, Qs);
          return
        }
        const fs = VK(ss);
        fs && this._assignNamespace(fs);
        const Ts = iK(ss) ?? [],
          ws = new Map;
        for (const Ks of Ts) {
          const ss = ws.get(Ks.prop) ?? [];
          ss.push(Ks), ws.set(Ks.prop, ss)
        }
        const Ds = [];
        for (const Ks of Object.keys(ss)) {
          const Qs = ss[Ks];
          if (null === Qs || void 0 === Qs) continue;
          const fs = ws.get(Ks);
          if (fs) {
            if (fs.some((ss => !0 === ss.ignore || "none" === ss.kind))) continue;
            for (const ss of fs) ss.name && this._assignNamespace(ss.name)
          }
          Ds.push(Qs)
        }
        for (const Ks of Ds) SK(Ks) || this._gatherNamespaces(Ks, Qs)
      }
      _assignNamespace(ss, Qs) {
        const fs = zK(ss);
        if (fs?.ns) {
          const ss = fs.ns.toLowerCase();
          this._ns.get(ss) || this._ns.set(ss, Qs ?? this._buildNsPrefix(ss))
        } else if ("xmlns" === Qs) {
          const ss = fs.name.toLowerCase();
          this._ns.get(ss) || this._ns.set(ss, Qs ?? this._buildNsPrefix(ss))
        }
      }
      _buildNsPrefix(ss) {
        let Qs, fs = !1;
        do {
          Qs = "ns" + this._prefixCount++;
          for (const ss of Array.from(this._ns.values()))
            if (ss === Qs) {
              fs = !0;
              break
            }
        } while (fs);
        return Qs
      }
    }
    class fl {}
    var Tl;
    fl.OpenTag = "<", fl.CloseTag = ">", fl.Slash = "/", fl.Question = "?", fl.Quote = '"', fl.Equal = "=", fl.Space = " ", fl.Semicolon = ":", fl.Dec = "<?xml", fl.Xml = "xml", fl.Xmlns = "xmlns", fl.Xsi = "xsi", fl.VersionKeyword = "version", fl.EncodingKeyword = "encoding", fl.StandaloneKeyword = "standalone",
      function(ss) {
        ss[ss.Declaration = 0] = "Declaration", ss[ss.Tag = 1] = "Tag", ss[ss.Attribute = 2] = "Attribute", ss[ss.Text = 3] = "Text"
      }(Tl || (Tl = {}));
    class wl {
      constructor(ss) {
        this._ctxStack = [], this._d = 0, this._w = ss
      }
      dec(ss, Qs, fs) {
        return this._w.write(fl.Dec), this._writeAttStr(fl.VersionKeyword, ss), Qs && this._writeAttStr(fl.EncodingKeyword, Qs), void 0 !== fs && this._writeAttStr(fl.StandaloneKeyword, fs ? "yes" : "no"), this._w.write(fl.Question, fl.CloseTag), this
      }
      att(ss, Qs, fs) {
        const Ts = this._peekContext();
        if (!Ts) throw new Error("att() without open element");
        if (Ts.closed) throw new Error(`att() after start tag closed for <${Ts.name}>`);
        if (this._isXmlnsDecl(ss, Qs)) {
          if (Qs === fl.Xmlns) Ts.defaultNs = fs, this._registerNamespace(Ts, "", fs), this._writeAttStr(fl.Xmlns, fs);
          else if (ss) this._registerNamespace(Ts, Qs, fs), this._writeAttStr(`${ss}:${Qs}`, fs);
          else {
            const ss = Qs.slice(6);
            this._registerNamespace(Ts, ss, fs), this._writeAttStr(Qs, fs)
          }
          return Ts.lastToken = Tl.Attribute, this
        }
        let ws = Qs;
        if (ss) {
          ws = `${this._ensurePrefixDeclared(Ts,ss)}:${Qs}`
        }
        return Ts.lastToken = Tl.Attribute, this._writeAttStr(ws, fs), this
      }
      ele(ss, Qs) {
        const fs = this._peekContext();
        fs && this._closeOpenTagIfNeeded(fs);
        let Ts = Qs;
        if (ss) {
          Ts = `${this._lookupPrefix(ss)??ss}:${Qs}`
        }
        return this._pushContext(Ts, ++this._d), this._w.write(fl.OpenTag, Ts), this
      }
      text(ss) {
        const Qs = this._peekContext();
        if (!Qs) throw new Error("text() without open element");
        return this._closeOpenTagIfNeeded(Qs), Qs.lastToken = Tl.Text, this._w.write(this._escText(ss)), this
      }
      end() {
        const ss = this._popContext();
        return ss && (this._d--, ss.closed ? this._w.write(fl.OpenTag, fl.Slash, ss.name, fl.CloseTag) : this._w.write(fl.Slash, fl.CloseTag)), this
      }
      _pushContext(ss, Qs) {
        const fs = new wl.Context(ss, Qs);
        return this._ctxStack.push(fs), fs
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
      _writeAttStr(ss, Qs) {
        this._w.write(fl.Space, ss, fl.Equal, fl.Quote, this._escAttr(Qs), fl.Quote)
      }
      _lookupPrefix(ss) {
        let Qs = this._ctxStack.length - 1;
        if (Qs >= 0)
          do {
            const fs = this._ctxStack[Qs--],
              Ts = fs.ns2prefix?.get(ss);
            if (Ts) return Ts
          } while (Qs >= 0)
      }
      _escText(ss) {
        return ss.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      }
      _escAttr(ss) {
        return this._escText(ss).replace(/"/g, "&quot;").replace(/'/g, "&apos;")
      }
      _isXmlnsDecl(ss, Qs) {
        if (ss) return ss === fl.Xmlns;
        const fs = Qs.length,
          Ts = fl.Xmlns.length;
        return fs >= Ts && (Qs.startsWith(fl.Xmlns) && (Qs.length == Ts || Qs[Ts] == fl.Semicolon))
      }
      _registerNamespace(ss, Qs, fs) {
        if (Qs === fl.Xml || Qs === fl.Xmlns) throw new Error(`reserved prefix '${Qs}'`);
        const Ts = ss.prefix2ns.get(Qs);
        if (Ts && Ts !== fs) throw new Error(`prefix '${Qs}' already bound to a different namespace`);
        ss.ns2prefix.get(fs) || ss.ns2prefix.set(fs, Qs), ss.prefix2ns.set(Qs, fs)
      }
      _allocPrefix(ss) {
        let Qs = 1;
        for (;;) {
          const fs = "ns" + Qs++;
          if (!ss.prefix2ns.has(fs)) return fs
        }
      }
      _ensurePrefixDeclared(ss, Qs) {
        const fs = this._lookupPrefix(Qs);
        if (fs) return fs;
        if (ss.closed) throw new Error(`can not declare namespace after start tag closed for <${ss.name}>`);
        const Ts = this._allocPrefix(ss);
        return this._writeAttStr(`${fl.Xmlns}:${Ts}`, Qs), this._registerNamespace(ss, Ts, Qs), Ts
      }
      _closeOpenTagIfNeeded(ss) {
        ss.closed || (this._w.write(fl.CloseTag), ss.closed = !0)
      }
    }
    wl.Context = class {
      constructor(ss, Qs) {
        this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = ss, this.depth = Qs
      }
    };
    class Dl {
      constructor() {
        this.count = 0, this._chunks = []
      }
      write() {
        for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
        if (0 === Qs.length) return this;
        const Ts = Qs.join("");
        return this._chunks.push(Ts), this.count += Ts.length, this
      }
      toString() {
        return this._chunks.join("")
      }
      clear() {
        this._chunks = [], this.count = 0
      }
    }
    class Kl {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._sink = ss, this._opts = Qs, this.count = 0, this._encoder = new TextEncoder, this._pending = "", this._pendingChars = 0
      }
      write() {
        for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
        if (0 === Qs.length) return this;
        const Ts = Qs.join("");
        if (0 === Ts.length) return this;
        this._pending += Ts, this._pendingChars += Ts.length;
        const ws = this._opts.flushChars ?? 65536;
        return this._pendingChars >= ws && this.flush(), this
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
    const ll = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02",
      Fl = "http://schemas.microsoft.com/3dmanufacturing/trianglesets/2021/07";
    var vl, Ul;
    ! function(ss) {
      ss.micron = "micron", ss.millimeter = "millimeter", ss.centimeter = "centimeter", ss.inch = "inch", ss.foot = "foot", ss.meter = "meter"
    }(vl || (vl = {})),
    function(ss) {
      ss.model = "model", ss.solidsupport = "solidsupport", ss.support = "support", ss.surface = "surface", ss.other = "other"
    }(Ul || (Ul = {}));
    const Hl = "http://schemas.openxmlformats.org/package/2006/content-types",
      al = "http://schemas.openxmlformats.org/package/2006/relationships";
    var Bl;
    ! function(ss) {
      ss.Relationships = "application/vnd.openxmlformats-package.relationships+xml", ss.Model = "application/vnd.ms-package.3dmanufacturing-3dmodel+xml", ss.Materials = "application/vnd.ms-package.3dmanufacturing-material+xml", ss.Colors = "application/vnd.ms-package.3dmanufacturing-colors+xml", ss.Texture = "application/vnd.ms-package.3dmanufacturing-texture+xml", ss.Texture2D = "application/vnd.ms-package.3dmanufacturing-texture2d+xml", ss.Production = "application/vnd.ms-package.3dmanufacturing-production+xml", ss.Slice = "application/vnd.ms-package.3dmanufacturing-slice+xml", ss.BeamLattice = "application/vnd.ms-package.3dmanufacturing-beamlattice+xml", ss.SecureContent = "application/vnd.ms-package.3dmanufacturing-securecontent+xml", ss.Png = "image/png", ss.Jpeg = "image/jpeg", ss.Tiff = "image/tiff", ss.Xml = "application/xml"
    }(Bl || (Bl = {}));
    const Ol = "_rels/",
      Al = "3D/",
      Ml = "3dmodel.model",
      yl = ".rels",
      el = "[Content_Types].xml";
    class nl {
      static IsKnown(ss) {
        return nl.Known.has(ss)
      }
      static IsThreeDimModel(ss) {
        return ss === nl.ThreeDimModel
      }
    }
    nl.ThreeDimModel = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel", nl.Thumbnail = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail", nl.PrintTicket = "http://schemas.microsoft.com/3dmanufacturing/2013/01/printticket", nl.MustPreserve = "http://schemas.openxmlformats.org/package/2006/relationships/mustpreserve", nl.Known = new Set([nl.ThreeDimModel, nl.Thumbnail, nl.PrintTicket, nl.MustPreserve]);
    let Nl = (() => {
        let ss, Qs, fs = [pK({
            ns: Hl,
            name: "Types"
          })],
          Ts = [];
        Qs = class {
          constructor() {
            this.items = []
          }
        };
        return (0, hs.o)(Qs, "ThreeMfContentTypes"), (() => {
          const ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, hs.i)(null, ss = {
            value: Qs
          }, fs, {
            kind: "class",
            name: Qs.name,
            metadata: ws
          }, null, Ts), Qs = ss.value, ws && Object.defineProperty(Qs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ws
          }), (0, hs.l)(Qs, Ts)
        })(), Qs
      })(),
      cl = (() => {
        let ss, Qs, fs, Ts, ws = [pK({
            ns: Hl,
            name: "Default"
          })],
          Ds = [],
          Ks = [],
          ls = [],
          Fs = [],
          vs = [];
        Qs = class {
          constructor(ss, Qs) {
            this.ext = (0, hs.l)(this, Ks, void 0), this.ct = ((0, hs.l)(this, ls), (0, hs.l)(this, Fs, void 0)), (0, hs.l)(this, vs), this.ext = ss, this.ct = Qs
          }
        };
        return (0, hs.o)(Qs, "ThreeMfContentType"), (() => {
          const Us = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          fs = [qK({
            name: {
              ns: Hl,
              name: "Extension"
            }
          })], Ts = [qK({
            name: {
              ns: Hl,
              name: "ContentType"
            }
          })], (0, hs.i)(null, null, fs, {
            kind: "field",
            name: "ext",
            static: !1,
            private: !1,
            access: {
              has: ss => "ext" in ss,
              get: ss => ss.ext,
              set: (ss, Qs) => {
                ss.ext = Qs
              }
            },
            metadata: Us
          }, Ks, ls), (0, hs.i)(null, null, Ts, {
            kind: "field",
            name: "ct",
            static: !1,
            private: !1,
            access: {
              has: ss => "ct" in ss,
              get: ss => ss.ct,
              set: (ss, Qs) => {
                ss.ct = Qs
              }
            },
            metadata: Us
          }, Fs, vs), (0, hs.i)(null, ss = {
            value: Qs
          }, ws, {
            kind: "class",
            name: Qs.name,
            metadata: Us
          }, null, Ds), Qs = ss.value, Us && Object.defineProperty(Qs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Us
          }), (0, hs.l)(Qs, Ds)
        })(), Qs
      })(),
      Gl = (() => {
        let ss, Qs, fs = [pK({
            ns: al,
            name: "Relationships"
          })],
          Ts = [];
        Qs = class {
          constructor() {
            this.items = []
          }
        };
        return (0, hs.o)(Qs, "ThreeMfRelationships"), (() => {
          const ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, hs.i)(null, ss = {
            value: Qs
          }, fs, {
            kind: "class",
            name: Qs.name,
            metadata: ws
          }, null, Ts), Qs = ss.value, ws && Object.defineProperty(Qs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ws
          }), (0, hs.l)(Qs, Ts)
        })(), Qs
      })(),
      jl = (() => {
        let ss, Qs, fs, Ts, ws, Ds = [pK({
            ns: al,
            name: "Relationship"
          })],
          Ks = [],
          ls = [],
          Fs = [],
          vs = [],
          Us = [],
          Hs = [],
          as = [];
        Qs = class {
          constructor(ss, Qs, fs) {
            this.id = (0, hs.l)(this, ls, void 0), this.type = ((0, hs.l)(this, Fs), (0, hs.l)(this, vs, void 0)), this.target = ((0, hs.l)(this, Us), (0, hs.l)(this, Hs, void 0)), (0, hs.l)(this, as), this.id = ss, this.type = Qs, this.target = fs
          }
        };
        return (0, hs.o)(Qs, "ThreeMfRelationship"), (() => {
          const Bs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          fs = [qK({
            name: "Id"
          })], Ts = [qK({
            name: "Type"
          })], ws = [qK({
            name: "Target"
          })], (0, hs.i)(null, null, fs, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: ss => "id" in ss,
              get: ss => ss.id,
              set: (ss, Qs) => {
                ss.id = Qs
              }
            },
            metadata: Bs
          }, ls, Fs), (0, hs.i)(null, null, Ts, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: ss => "type" in ss,
              get: ss => ss.type,
              set: (ss, Qs) => {
                ss.type = Qs
              }
            },
            metadata: Bs
          }, vs, Us), (0, hs.i)(null, null, ws, {
            kind: "field",
            name: "target",
            static: !1,
            private: !1,
            access: {
              has: ss => "target" in ss,
              get: ss => ss.target,
              set: (ss, Qs) => {
                ss.target = Qs
              }
            },
            metadata: Bs
          }, Hs, as), (0, hs.i)(null, ss = {
            value: Qs
          }, Ds, {
            kind: "class",
            name: Qs.name,
            metadata: Bs
          }, null, Ks), Qs = ss.value, Bs && Object.defineProperty(Qs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Bs
          }), (0, hs.l)(Qs, Ks)
        })(), Qs
      })();
    class Cl {
      constructor(ss, Qs, fs) {
        this.contentTypes = ss, this.relationships = Qs, this.model = fs
      }
    }
    class kl {
      static Zero() {
        return new kl([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
      }
      constructor(ss) {
        this.values = ss
      }
      toString() {
        return this.values.join(" ")
      }
    }
    class hl {
      constructor(ss) {
        this.o = ss, this._f = new RK(ss)
      }
      toString(ss) {
        return ss.values.map((ss => this._f.toString(ss))).join(" ")
      }
    }
    let Zl = (() => {
        let ss, Qs, fs, Ts, ws, Ds = [pK({
            ns: ll,
            name: "model"
          })],
          Ks = [],
          ls = [],
          Fs = [],
          vs = [],
          Us = [],
          Hs = [],
          as = [];
        Qs = class {
          constructor() {
            this.unit = (0, hs.l)(this, ls, vl.millimeter), this.requiredextensions = ((0, hs.l)(this, Fs), (0, hs.l)(this, vs, void 0)), this.recommendedextensions = ((0, hs.l)(this, Us), (0, hs.l)(this, Hs, void 0)), this.metadata = (0, hs.l)(this, as)
          }
        };
        return (0, hs.o)(Qs, "ThreeMfModel"), (() => {
          const Bs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          fs = [qK({
            name: "unit"
          })], Ts = [qK({
            name: "requiredextensions"
          })], ws = [qK({
            name: "recommendedextensions"
          })], (0, hs.i)(null, null, fs, {
            kind: "field",
            name: "unit",
            static: !1,
            private: !1,
            access: {
              has: ss => "unit" in ss,
              get: ss => ss.unit,
              set: (ss, Qs) => {
                ss.unit = Qs
              }
            },
            metadata: Bs
          }, ls, Fs), (0, hs.i)(null, null, Ts, {
            kind: "field",
            name: "requiredextensions",
            static: !1,
            private: !1,
            access: {
              has: ss => "requiredextensions" in ss,
              get: ss => ss.requiredextensions,
              set: (ss, Qs) => {
                ss.requiredextensions = Qs
              }
            },
            metadata: Bs
          }, vs, Us), (0, hs.i)(null, null, ws, {
            kind: "field",
            name: "recommendedextensions",
            static: !1,
            private: !1,
            access: {
              has: ss => "recommendedextensions" in ss,
              get: ss => ss.recommendedextensions,
              set: (ss, Qs) => {
                ss.recommendedextensions = Qs
              }
            },
            metadata: Bs
          }, Hs, as), (0, hs.i)(null, ss = {
            value: Qs
          }, Ds, {
            kind: "class",
            name: Qs.name,
            metadata: Bs
          }, null, Ks), Qs = ss.value, Bs && Object.defineProperty(Qs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Bs
          })
        })(), Qs.KnownMeta = ["Title", "Designer", "Description", "Copyright", "LicenseTerms", "Rating", "CreationDate", "ModificationDate", "Application"], (0, hs.l)(Qs, Ks), Qs
      })(),
      Ll = (() => {
        let ss, Qs, fs, Ts, ws, Ds = [pK({
            ns: ll,
            name: "meta"
          })],
          Ks = [],
          ls = [],
          Fs = [],
          vs = [],
          Us = [],
          Hs = [],
          as = [];
        Qs = class {
          constructor(ss, Qs, fs, Ts) {
            this.name = (0, hs.l)(this, ls, void 0), this.preserve = ((0, hs.l)(this, Fs), (0, hs.l)(this, vs, void 0)), this.type = ((0, hs.l)(this, Us), (0, hs.l)(this, Hs, void 0)), this.value = (0, hs.l)(this, as), this.name = ss, this.value = Qs, this.preserve = fs, this.type = Ts
          }
        };
        return (0, hs.o)(Qs, "ThreeMfMeta"), (() => {
          const Bs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          fs = [qK({
            name: "name"
          })], Ts = [qK({
            name: "preserve"
          })], ws = [qK({
            name: "type"
          })], (0, hs.i)(null, null, fs, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ss => "name" in ss,
              get: ss => ss.name,
              set: (ss, Qs) => {
                ss.name = Qs
              }
            },
            metadata: Bs
          }, ls, Fs), (0, hs.i)(null, null, Ts, {
            kind: "field",
            name: "preserve",
            static: !1,
            private: !1,
            access: {
              has: ss => "preserve" in ss,
              get: ss => ss.preserve,
              set: (ss, Qs) => {
                ss.preserve = Qs
              }
            },
            metadata: Bs
          }, vs, Us), (0, hs.i)(null, null, ws, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: ss => "type" in ss,
              get: ss => ss.type,
              set: (ss, Qs) => {
                ss.type = Qs
              }
            },
            metadata: Bs
          }, Hs, as), (0, hs.i)(null, ss = {
            value: Qs
          }, Ds, {
            kind: "class",
            name: Qs.name,
            metadata: Bs
          }, null, Ks), Qs = ss.value, Bs && Object.defineProperty(Qs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Bs
          }), (0, hs.l)(Qs, Ks)
        })(), Qs
      })(),
      dl = (() => {
        let ss, Qs, fs = [pK({
            ns: ll,
            name: "metadatagroup"
          })],
          Ts = [];
        Qs = class {
          constructor() {
            this.metadata = []
          }
        };
        return (0, hs.o)(Qs, "ThreeMfMetadataGroup"), (() => {
          const ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, hs.i)(null, ss = {
            value: Qs
          }, fs, {
            kind: "class",
            name: Qs.name,
            metadata: ws
          }, null, Ts), Qs = ss.value, ws && Object.defineProperty(Qs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ws
          }), (0, hs.l)(Qs, Ts)
        })(), Qs
      })(),
      tl = (() => {
        let ss, Qs, fs = [pK({
            ns: ll,
            name: "resources"
          })],
          Ts = [];
        Qs = class {
          constructor() {
            this.object = []
          }
        };
        return (0, hs.o)(Qs, "ThreeMfResources"), (() => {
          const ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, hs.i)(null, ss = {
            value: Qs
          }, fs, {
            kind: "class",
            name: Qs.name,
            metadata: ws
          }, null, Ts), Qs = ss.value, ws && Object.defineProperty(Qs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ws
          }), (0, hs.l)(Qs, Ts)
        })(), Qs
      })(),
      Jl = (() => {
        let ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs = [pK({
            ns: ll,
            name: "object"
          })],
          Us = [],
          Hs = [],
          as = [],
          Bs = [],
          Os = [],
          As = [],
          Ms = [],
          ys = [],
          es = [],
          ns = [],
          Ns = [],
          cs = [],
          Gs = [],
          Cs = [],
          ks = [];
        Qs = class {
          constructor(ss) {
            let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ul.model;
            this.id = (0, hs.l)(this, Hs, void 0), this.type = ((0, hs.l)(this, as), (0, hs.l)(this, Bs, void 0)), this.thumbnail = ((0, hs.l)(this, Os), (0, hs.l)(this, As, void 0)), this.partnumber = ((0, hs.l)(this, Ms), (0, hs.l)(this, ys, void 0)), this.name = ((0, hs.l)(this, es), (0, hs.l)(this, ns, void 0)), this.pid = ((0, hs.l)(this, Ns), (0, hs.l)(this, cs, void 0)), this.pindex = ((0, hs.l)(this, Gs), (0, hs.l)(this, Cs, void 0)), this.metadatagroup = (0, hs.l)(this, ks), this.id = ss, this.type = Qs
          }
        };
        return (0, hs.o)(Qs, "ThreeMfObject"), (() => {
          const Zs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          fs = [qK({
            name: "id"
          })], Ts = [qK({
            name: "type"
          })], ws = [qK({
            name: "thumbnail"
          })], Ds = [qK({
            name: "partnumber"
          })], Ks = [qK({
            name: "name"
          })], ls = [qK({
            name: "pid"
          })], Fs = [qK({
            name: "pindex"
          })], (0, hs.i)(null, null, fs, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: ss => "id" in ss,
              get: ss => ss.id,
              set: (ss, Qs) => {
                ss.id = Qs
              }
            },
            metadata: Zs
          }, Hs, as), (0, hs.i)(null, null, Ts, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: ss => "type" in ss,
              get: ss => ss.type,
              set: (ss, Qs) => {
                ss.type = Qs
              }
            },
            metadata: Zs
          }, Bs, Os), (0, hs.i)(null, null, ws, {
            kind: "field",
            name: "thumbnail",
            static: !1,
            private: !1,
            access: {
              has: ss => "thumbnail" in ss,
              get: ss => ss.thumbnail,
              set: (ss, Qs) => {
                ss.thumbnail = Qs
              }
            },
            metadata: Zs
          }, As, Ms), (0, hs.i)(null, null, Ds, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: ss => "partnumber" in ss,
              get: ss => ss.partnumber,
              set: (ss, Qs) => {
                ss.partnumber = Qs
              }
            },
            metadata: Zs
          }, ys, es), (0, hs.i)(null, null, Ks, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ss => "name" in ss,
              get: ss => ss.name,
              set: (ss, Qs) => {
                ss.name = Qs
              }
            },
            metadata: Zs
          }, ns, Ns), (0, hs.i)(null, null, ls, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: ss => "pid" in ss,
              get: ss => ss.pid,
              set: (ss, Qs) => {
                ss.pid = Qs
              }
            },
            metadata: Zs
          }, cs, Gs), (0, hs.i)(null, null, Fs, {
            kind: "field",
            name: "pindex",
            static: !1,
            private: !1,
            access: {
              has: ss => "pindex" in ss,
              get: ss => ss.pindex,
              set: (ss, Qs) => {
                ss.pindex = Qs
              }
            },
            metadata: Zs
          }, Cs, ks), (0, hs.i)(null, ss = {
            value: Qs
          }, vs, {
            kind: "class",
            name: Qs.name,
            metadata: Zs
          }, null, Us), Qs = ss.value, Zs && Object.defineProperty(Qs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Zs
          }), (0, hs.l)(Qs, Us)
        })(), Qs
      })(),
      rl = (() => {
        let ss, Qs, fs = [pK({
            ns: ll,
            name: "mesh"
          })],
          Ts = [];
        Qs = class {
          constructor(ss, Qs) {
            this.vertices = ss ?? new ul, this.triangles = Qs ?? new pl
          }
        };
        return (0, hs.o)(Qs, "ThreeMfMesh"), (() => {
          const ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, hs.i)(null, ss = {
            value: Qs
          }, fs, {
            kind: "class",
            name: Qs.name,
            metadata: ws
          }, null, Ts), Qs = ss.value, ws && Object.defineProperty(Qs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ws
          }), (0, hs.l)(Qs, Ts)
        })(), Qs
      })(),
      ul = (() => {
        let ss, Qs, fs = [pK({
            ns: ll,
            name: "vertices"
          })],
          Ts = [];
        Qs = class {
          constructor() {
            this.vertex = []
          }
        };
        return (0, hs.o)(Qs, "ThreeMfVertices"), (() => {
          const ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, hs.i)(null, ss = {
            value: Qs
          }, fs, {
            kind: "class",
            name: Qs.name,
            metadata: ws
          }, null, Ts), Qs = ss.value, ws && Object.defineProperty(Qs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ws
          }), (0, hs.l)(Qs, Ts)
        })(), Qs
      })(),
      Il = (() => {
        let ss, Qs, fs, Ts, ws, Ds = [pK({
            ns: ll,
            name: "vertex"
          })],
          Ks = [],
          ls = [],
          Fs = [],
          vs = [],
          Us = [],
          Hs = [],
          as = [];
        Qs = class {
          constructor() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
              Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
              fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.x = (0, hs.l)(this, ls, void 0), this.y = ((0, hs.l)(this, Fs), (0, hs.l)(this, vs, void 0)), this.z = ((0, hs.l)(this, Us), (0, hs.l)(this, Hs, void 0)), (0, hs.l)(this, as), this.x = ss, this.y = Qs, this.z = fs
          }
        };
        return (0, hs.o)(Qs, "ThreeMfVertex"), (() => {
          const Bs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          fs = [qK({
            name: "x"
          })], Ts = [qK({
            name: "y"
          })], ws = [qK({
            name: "z"
          })], (0, hs.i)(null, null, fs, {
            kind: "field",
            name: "x",
            static: !1,
            private: !1,
            access: {
              has: ss => "x" in ss,
              get: ss => ss.x,
              set: (ss, Qs) => {
                ss.x = Qs
              }
            },
            metadata: Bs
          }, ls, Fs), (0, hs.i)(null, null, Ts, {
            kind: "field",
            name: "y",
            static: !1,
            private: !1,
            access: {
              has: ss => "y" in ss,
              get: ss => ss.y,
              set: (ss, Qs) => {
                ss.y = Qs
              }
            },
            metadata: Bs
          }, vs, Us), (0, hs.i)(null, null, ws, {
            kind: "field",
            name: "z",
            static: !1,
            private: !1,
            access: {
              has: ss => "z" in ss,
              get: ss => ss.z,
              set: (ss, Qs) => {
                ss.z = Qs
              }
            },
            metadata: Bs
          }, Hs, as), (0, hs.i)(null, ss = {
            value: Qs
          }, Ds, {
            kind: "class",
            name: Qs.name,
            metadata: Bs
          }, null, Ks), Qs = ss.value, Bs && Object.defineProperty(Qs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Bs
          }), (0, hs.l)(Qs, Ks)
        })(), Qs
      })(),
      pl = (() => {
        let ss, Qs, fs = [pK({
            ns: ll,
            name: "triangles"
          })],
          Ts = [];
        Qs = class {
          constructor() {
            this.triangle = []
          }
        };
        return (0, hs.o)(Qs, "ThreeMfTriangles"), (() => {
          const ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, hs.i)(null, ss = {
            value: Qs
          }, fs, {
            kind: "class",
            name: Qs.name,
            metadata: ws
          }, null, Ts), Qs = ss.value, ws && Object.defineProperty(Qs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ws
          }), (0, hs.l)(Qs, Ts)
        })(), Qs
      })(),
      xl = (() => {
        let ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs = [pK({
            ns: ll,
            name: "triangle"
          })],
          Us = [],
          Hs = [],
          as = [],
          Bs = [],
          Os = [],
          As = [],
          Ms = [],
          ys = [],
          es = [],
          ns = [],
          Ns = [],
          cs = [],
          Gs = [],
          Cs = [],
          ks = [];
        Qs = class {
          constructor(ss, Qs, fs) {
            this.v1 = (0, hs.l)(this, Hs, void 0), this.v2 = ((0, hs.l)(this, as), (0, hs.l)(this, Bs, void 0)), this.v3 = ((0, hs.l)(this, Os), (0, hs.l)(this, As, void 0)), this.p1 = ((0, hs.l)(this, Ms), (0, hs.l)(this, ys, void 0)), this.p2 = ((0, hs.l)(this, es), (0, hs.l)(this, ns, void 0)), this.p3 = ((0, hs.l)(this, Ns), (0, hs.l)(this, cs, void 0)), this.pid = ((0, hs.l)(this, Gs), (0, hs.l)(this, Cs, void 0)), (0, hs.l)(this, ks), this.v1 = ss, this.v2 = Qs, this.v3 = fs
          }
        };
        return (0, hs.o)(Qs, "ThreeMfTriangle"), (() => {
          const Zs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          fs = [qK({
            name: "v1"
          })], Ts = [qK({
            name: "v2"
          })], ws = [qK({
            name: "v3"
          })], Ds = [qK({
            name: "p1"
          })], Ks = [qK({
            name: "p2"
          })], ls = [qK({
            name: "p3"
          })], Fs = [qK({
            name: "pid"
          })], (0, hs.i)(null, null, fs, {
            kind: "field",
            name: "v1",
            static: !1,
            private: !1,
            access: {
              has: ss => "v1" in ss,
              get: ss => ss.v1,
              set: (ss, Qs) => {
                ss.v1 = Qs
              }
            },
            metadata: Zs
          }, Hs, as), (0, hs.i)(null, null, Ts, {
            kind: "field",
            name: "v2",
            static: !1,
            private: !1,
            access: {
              has: ss => "v2" in ss,
              get: ss => ss.v2,
              set: (ss, Qs) => {
                ss.v2 = Qs
              }
            },
            metadata: Zs
          }, Bs, Os), (0, hs.i)(null, null, ws, {
            kind: "field",
            name: "v3",
            static: !1,
            private: !1,
            access: {
              has: ss => "v3" in ss,
              get: ss => ss.v3,
              set: (ss, Qs) => {
                ss.v3 = Qs
              }
            },
            metadata: Zs
          }, As, Ms), (0, hs.i)(null, null, Ds, {
            kind: "field",
            name: "p1",
            static: !1,
            private: !1,
            access: {
              has: ss => "p1" in ss,
              get: ss => ss.p1,
              set: (ss, Qs) => {
                ss.p1 = Qs
              }
            },
            metadata: Zs
          }, ys, es), (0, hs.i)(null, null, Ks, {
            kind: "field",
            name: "p2",
            static: !1,
            private: !1,
            access: {
              has: ss => "p2" in ss,
              get: ss => ss.p2,
              set: (ss, Qs) => {
                ss.p2 = Qs
              }
            },
            metadata: Zs
          }, ns, Ns), (0, hs.i)(null, null, ls, {
            kind: "field",
            name: "p3",
            static: !1,
            private: !1,
            access: {
              has: ss => "p3" in ss,
              get: ss => ss.p3,
              set: (ss, Qs) => {
                ss.p3 = Qs
              }
            },
            metadata: Zs
          }, cs, Gs), (0, hs.i)(null, null, Fs, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: ss => "pid" in ss,
              get: ss => ss.pid,
              set: (ss, Qs) => {
                ss.pid = Qs
              }
            },
            metadata: Zs
          }, Cs, ks), (0, hs.i)(null, ss = {
            value: Qs
          }, vs, {
            kind: "class",
            name: Qs.name,
            metadata: Zs
          }, null, Us), Qs = ss.value, Zs && Object.defineProperty(Qs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Zs
          }), (0, hs.l)(Qs, Us)
        })(), Qs
      })(),
      ql = (() => {
        let ss, Qs, fs = [pK({
            ns: ll,
            name: "components"
          })],
          Ts = [];
        Qs = class {
          constructor() {
            this.component = []
          }
        };
        return (0, hs.o)(Qs, "ThreeMfComponents"), (() => {
          const ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, hs.i)(null, ss = {
            value: Qs
          }, fs, {
            kind: "class",
            name: Qs.name,
            metadata: ws
          }, null, Ts), Qs = ss.value, ws && Object.defineProperty(Qs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ws
          }), (0, hs.l)(Qs, Ts)
        })(), Qs
      })(),
      ml = (() => {
        let ss, Qs, fs, Ts, ws = [pK({
            ns: ll,
            name: "component"
          })],
          Ds = [],
          Ks = [],
          ls = [],
          Fs = [],
          vs = [];
        Qs = class {
          constructor(ss, Qs) {
            this.objectid = (0, hs.l)(this, Ks, void 0), this.transform = ((0, hs.l)(this, ls), (0, hs.l)(this, Fs, void 0)), (0, hs.l)(this, vs), this.objectid = ss, this.transform = Qs
          }
        };
        return (0, hs.o)(Qs, "ThreeMfComponent"), (() => {
          const Us = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          fs = [qK({
            name: "objectid"
          })], Ts = [qK({
            name: "transform",
            formatter: hl
          })], (0, hs.i)(null, null, fs, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: ss => "objectid" in ss,
              get: ss => ss.objectid,
              set: (ss, Qs) => {
                ss.objectid = Qs
              }
            },
            metadata: Us
          }, Ks, ls), (0, hs.i)(null, null, Ts, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: ss => "transform" in ss,
              get: ss => ss.transform,
              set: (ss, Qs) => {
                ss.transform = Qs
              }
            },
            metadata: Us
          }, Fs, vs), (0, hs.i)(null, ss = {
            value: Qs
          }, ws, {
            kind: "class",
            name: Qs.name,
            metadata: Us
          }, null, Ds), Qs = ss.value, Us && Object.defineProperty(Qs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Us
          }), (0, hs.l)(Qs, Ds)
        })(), Qs
      })(),
      il = (() => {
        let ss, Qs, fs, Ts = [pK({
            ns: ll,
            name: "basematerials"
          })],
          ws = [],
          Ds = [],
          Ks = [];
        Qs = class {
          constructor(ss) {
            this.id = (0, hs.l)(this, Ds, void 0), this.base = ((0, hs.l)(this, Ks), []), this.id = ss
          }
        };
        return (0, hs.o)(Qs, "ThreeMfBaseMaterials"), (() => {
          const ls = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          fs = [qK({
            name: "id"
          })], (0, hs.i)(null, null, fs, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: ss => "id" in ss,
              get: ss => ss.id,
              set: (ss, Qs) => {
                ss.id = Qs
              }
            },
            metadata: ls
          }, Ds, Ks), (0, hs.i)(null, ss = {
            value: Qs
          }, Ts, {
            kind: "class",
            name: Qs.name,
            metadata: ls
          }, null, ws), Qs = ss.value, ls && Object.defineProperty(Qs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ls
          }), (0, hs.l)(Qs, ws)
        })(), Qs
      })(),
      Vl = (() => {
        let ss, Qs, fs, Ts, ws = [pK({
            ns: ll,
            name: "base"
          })],
          Ds = [],
          Ks = [],
          ls = [],
          Fs = [],
          vs = [];
        Qs = class {
          constructor(ss, Qs) {
            this.name = (0, hs.l)(this, Ks, void 0), this.displaycolor = ((0, hs.l)(this, ls), (0, hs.l)(this, Fs, void 0)), (0, hs.l)(this, vs), this.name = ss, this.displaycolor = Qs
          }
        };
        return (0, hs.o)(Qs, "ThreeMfBase"), (() => {
          const Us = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          fs = [qK({
            name: "name"
          })], Ts = [qK({
            name: "displaycolor"
          })], (0, hs.i)(null, null, fs, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ss => "name" in ss,
              get: ss => ss.name,
              set: (ss, Qs) => {
                ss.name = Qs
              }
            },
            metadata: Us
          }, Ks, ls), (0, hs.i)(null, null, Ts, {
            kind: "field",
            name: "displaycolor",
            static: !1,
            private: !1,
            access: {
              has: ss => "displaycolor" in ss,
              get: ss => ss.displaycolor,
              set: (ss, Qs) => {
                ss.displaycolor = Qs
              }
            },
            metadata: Us
          }, Fs, vs), (0, hs.i)(null, ss = {
            value: Qs
          }, ws, {
            kind: "class",
            name: Qs.name,
            metadata: Us
          }, null, Ds), Qs = ss.value, Us && Object.defineProperty(Qs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Us
          }), (0, hs.l)(Qs, Ds)
        })(), Qs
      })(),
      El = (() => {
        let ss, Qs, fs = [pK({
            ns: ll,
            name: "build"
          })],
          Ts = [];
        Qs = class {
          constructor() {
            this.item = []
          }
        };
        return (0, hs.o)(Qs, "ThreeMfBuild"), (() => {
          const ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, hs.i)(null, ss = {
            value: Qs
          }, fs, {
            kind: "class",
            name: Qs.name,
            metadata: ws
          }, null, Ts), Qs = ss.value, ws && Object.defineProperty(Qs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ws
          }), (0, hs.l)(Qs, Ts)
        })(), Qs
      })(),
      zl = (() => {
        let ss, Qs, fs, Ts, ws, Ds = [pK({
            ns: ll,
            name: "item"
          })],
          Ks = [],
          ls = [],
          Fs = [],
          vs = [],
          Us = [],
          Hs = [],
          as = [];
        Qs = class {
          constructor(ss, Qs, fs) {
            this.objectid = (0, hs.l)(this, ls, void 0), this.transform = ((0, hs.l)(this, Fs), (0, hs.l)(this, vs, void 0)), this.partnumber = ((0, hs.l)(this, Us), (0, hs.l)(this, Hs, void 0)), this.metadatagroup = (0, hs.l)(this, as), this.objectid = ss, this.transform = Qs, this.partnumber = fs
          }
        };
        return (0, hs.o)(Qs, "ThreeMfItem"), (() => {
          const Bs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          fs = [qK({
            name: "objectid"
          })], Ts = [qK({
            name: "transform",
            formatter: hl
          })], ws = [qK({
            name: "partnumber"
          })], (0, hs.i)(null, null, fs, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: ss => "objectid" in ss,
              get: ss => ss.objectid,
              set: (ss, Qs) => {
                ss.objectid = Qs
              }
            },
            metadata: Bs
          }, ls, Fs), (0, hs.i)(null, null, Ts, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: ss => "transform" in ss,
              get: ss => ss.transform,
              set: (ss, Qs) => {
                ss.transform = Qs
              }
            },
            metadata: Bs
          }, vs, Us), (0, hs.i)(null, null, ws, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: ss => "partnumber" in ss,
              get: ss => ss.partnumber,
              set: (ss, Qs) => {
                ss.partnumber = Qs
              }
            },
            metadata: Bs
          }, Hs, as), (0, hs.i)(null, ss = {
            value: Qs
          }, Ds, {
            kind: "class",
            name: Qs.name,
            metadata: Bs
          }, null, Ks), Qs = ss.value, Bs && Object.defineProperty(Qs, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Bs
          }), (0, hs.l)(Qs, Ks)
        })(), Qs
      })();
    class Yl {
      constructor(ss, Qs) {
        this._object = new Jl(ss, Qs)
      }
      withName(ss) {
        return this._object.name = ss, this
      }
      withThumbnail(ss) {
        return this._object.thumbnail = ss, this
      }
      withProperty(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._object.pid = ss, this._object.id = Qs, this
      }
      build() {
        return this._object
      }
      reset(ss, Qs) {
        this._object = new Jl(ss, Qs)
      }
    }
    class gl extends Yl {
      constructor(ss) {
        super(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ul.model), this._object.content = new ql
      }
      withComponent(ss, Qs) {
        return this._object.content.component.push(new ml(ss, Qs)), this
      }
    }
    class bl extends Yl {
      constructor(ss) {
        super(ss, Ul.model)
      }
      withPostProcessHandlers(ss, Qs) {
        return this._vh = ss, this._th = Qs, this
      }
      withData(ss) {
        return this._object.content = this._buildMesh(ss), this
      }
      withMaterial(ss, Qs) {
        return this._object.pid = ss, this._object.pindex = Qs, this
      }
      _buildMesh(ss) {
        const Qs = this._buildVertices(ss.positions),
          fs = this._buildTriangle(ss.indices);
        return new rl(Qs, fs)
      }
      _buildVertices(ss) {
        const Qs = new ul;
        if (ss)
          for (let fs = 0; fs < ss.length;) {
            const Ts = ss[fs++],
              ws = ss[fs++],
              Ds = ss[fs++];
            let Ks = new Il(Ts, ws, Ds);
            this._vh && (Ks = this._vh(Ks)), Qs.vertex.push(Ks)
          }
        return Qs
      }
      _buildTriangle(ss) {
        const Qs = new pl;
        if (ss)
          for (let fs = 0; fs < ss.length;) {
            const Ts = ss[fs++],
              ws = ss[fs++],
              Ds = ss[fs++];
            let Ks = new xl(Ts, ws, Ds);
            this._th && (Ks = this._th(Ks)), Qs.triangle.push(Ks)
          }
        return Qs
      }
    }
    class Wl {
      constructor(ss) {
        this._m = new il(ss)
      }
      withColor(ss, Qs) {
        this._m.base = this._m.base ?? [];
        let fs = this._m.base.find((Qs => Qs.name.toLowerCase() === ss.toLowerCase()));
        return fs ? (fs.displaycolor = this._rgbaToHex(Qs), this) : (fs = new Vl(ss, this._rgbaToHex(Qs)), this._m.base.push(fs), this)
      }
      build() {
        return this._m
      }
      _rgbaToHex(ss) {
        const Qs = ss => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(ss, 1 / 2.2)))),
          fs = Qs(ss.r).toString(16).padStart(2, "0").toUpperCase(),
          Ts = Qs(ss.g).toString(16).padStart(2, "0").toUpperCase(),
          ws = Qs(ss.b).toString(16).padStart(2, "0").toUpperCase();
        if ("number" === typeof ss.a) {
          return `#${fs}${Ts}${ws}${Math.round(Math.min(255,Math.max(0,255*ss.a))).toString(16).padStart(2,"0").toUpperCase()}`
        }
        return `#${fs}${Ts}${ws}`
      }
    }
    class Xl {
      constructor() {
        this._model = new Zl, this._objects = new Map
      }
      withMetaData(ss, Qs, fs, Ts) {
        return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new Ll(ss, Qs, fs, Ts)), this
      }
      withMaterial(ss) {
        return ss instanceof Wl && (ss = ss.build()), ss && (this._model.resources = this._model.resources ?? new tl, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(ss)), this
      }
      withMesh(ss) {
        return ss instanceof bl && (ss = ss.build()), this._model.resources = this._model.resources ?? new tl, this._model.resources.object.push(ss), this
      }
      withComponents(ss) {
        return ss instanceof gl && (ss = ss.build()), this._model.resources = this._model.resources ?? new tl, this._model.resources.object.push(ss), this
      }
      withBuild(ss, Qs, fs) {
        return this._model.build = this._model.build ?? new El, this._model.build.item?.push(new zl(ss, Qs, fs)), this
      }
      withUnit(ss) {
        return this._model.unit = ss, this
      }
      reset() {
        return this._model = new Zl, this._objects = new Map, this
      }
      build() {
        if (!this._model.resources?.object?.length) throw new Error("Invalid state: resources MUST be defined ");
        if (!this._model.build?.item?.length) throw new Error("Invalid state: Build MUST be defined ");
        return this._model
      }
    }
    Xl.KnownMetaSet = new Set(Zl.KnownMeta.map((ss => ss.toLowerCase())));
    class Rl {
      withContentType(ss) {
        this._cts || (this._cts = new Nl);
        const Qs = this._cts.items;
        return Qs.some((Qs => Qs.ext === ss.ext && Qs.ct === ss.ct)) || Qs.push(ss), this
      }
      withRelationship(ss) {
        this._rs || (this._rs = new Gl);
        const Qs = this._rs.items;
        return Qs.some((Qs => Qs.id === ss.id)) || Qs.push(ss), this.withContentType(new cl("rels", Bl.Relationships)), this
      }
      withModel(ss) {
        return ss instanceof Xl && (ss = ss.build()), this._m = ss, this.withContentType(new cl("model", Bl.Model)), this
      }
      build() {
        if (!this._m) throw new Error("Invalid state: you Must provide at least a model.");
        const ss = `${Al}${Ml}`;
        if (!this._rs) {
          const Qs = `/${ss}`;
          this.withRelationship(new jl("rel0", nl.ThreeDimModel, Qs))
        }
        return new Cl(this._cts, this._rs, this._m)
      }
    }
    class Pl {
      constructor(ss) {
        this._o = ss
      }
      get options() {
        return this._o
      }
      async serializeAsync(ss) {
        const Qs = await this.ensureZipLibReadyAsync();
        if (!Qs) return;
        const fs = Qs.Zip,
          Ts = Qs.ZipDeflate;
        if (!fs || !Ts) throw new Error("fflate Zip / ZipDeflate not available");
        const ws = function(ss, Qs, fs) {
          const ws = new Ts(Qs, {
            level: 6
          });
          ss.add(ws);
          const Ds = function(ss) {
              return {
                push: (Qs, fs) => ss.push(Qs, fs)
              }
            }(ws),
            Ks = new Kl(Ds),
            ls = new wl(Ks).dec("1.0", "UTF-8");
          new Ql(ls).serialize(fs), Ks.finish()
        };
        for (var Ds = arguments.length, Ks = new Array(Ds > 1 ? Ds - 1 : 0), ls = 1; ls < Ds; ls++) Ks[ls - 1] = arguments[ls];
        const Fs = this.toDocument(...Ks);
        if (!Fs) return;
        const vs = new fs(ss);
        ws(vs, el, Fs.contentTypes), ws(vs, `${Ol}${yl}`, Fs.relationships), ws(vs, `${Al}${Ml}`, Fs.model), vs.end()
      }
      toDocument() {
        const ss = (new Xl).withUnit(this._o?.unit ?? vl.millimeter);
        if (this.options.metadata)
          for (const ws in this.options.metadata) ss.withMetaData(ws, this.options.metadata[ws]);
        for (var Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
        return (new Rl).withModel(this.toModel(ss, ...fs)).build()
      }
    }
    class ol {
      static async SerializeToMemoryAsync(ss) {
        const Qs = new Array;
        let fs = 0;
        for (var Ts = arguments.length, ws = new Array(Ts > 1 ? Ts - 1 : 0), Ds = 1; Ds < Ts; Ds++) ws[Ds - 1] = arguments[Ds];
        if (await ss.serializeAsync((function(ss, Ts, ws) {
            Qs.push(Ts), fs += Ts.length
          }), ...ws), !fs) return;
        const Ks = new Uint8Array(fs);
        let ls = 0;
        for (const Fs of Qs) Ks.set(Fs, ls), ls += Fs.length;
        return Ks
      }
    }
    class Sl {}
    Sl.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class sF {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._from = ss, this._to = Qs, this._step = fs, this._i = ss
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
    class QF extends Pl {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super({
          ...QF.DefaultOptions,
          ...ss
        })
      }
      toModel(ss) {
        for (var Qs = arguments.length, fs = new Array(Qs > 1 ? Qs - 1 : 0), Ts = 1; Ts < Qs; Ts++) fs[Ts - 1] = arguments[Ts];
        fs = fs.filter((ss => ss instanceof BT.d || ss instanceof Bs.c));
        const ws = new sF,
          Ds = ss,
          Ks = new Map,
          ls = this.options.exportInstances ? [] : null;
        for (let Fs = 0; Fs < fs.length; Fs++) {
          const ss = fs[Fs];
          if (ss instanceof Bs.c) {
            ls?.push(ss);
            continue
          }
          const Qs = ss.name || `mesh${Fs}`,
            Ts = ss.getWorldMatrix(),
            vs = this._handleBabylonTo3mfMatrixTransformToRef(Ts, kl.Zero()),
            Us = ss.Zk;
          if (void 0 === Us) continue;
          const Hs = 1 == Us.length;
          for (let fs = 0; fs < Us.length; fs++) {
            const Ts = Us[fs],
              ls = this._extractSubMesh(ss, Ts);
            if (ls) {
              const ss = Hs ? `${Qs}` : `${Qs}_${fs}`,
                Fs = new bl(ws.next()).withData(ls).withName(ss).build();
              Ds.withMesh(Fs), Ds.withBuild(Fs.id, vs), Ks.set(Ts, Fs)
            }
          }
        }
        if (ls && ls.length) {
          const ss = this._groupBy(ls, (ss => ss.zFs));
          for (const [Qs, fs] of Array.from(ss.entries()))
            if (fs && fs.length)
              for (let ss = 0; ss < fs.length; ss++) {
                const Ts = fs[ss].getWorldMatrix(),
                  ws = Qs.Zk;
                for (let ss = 0; ss < ws.length; ss++) {
                  const Qs = ws[ss],
                    fs = Ks.get(Qs);
                  fs && Ds.withBuild(fs.id, this._handleBabylonTo3mfMatrixTransformToRef(Ts, kl.Zero()))
                }
              }
        }
        return Ds.build()
      }
      async ensureZipLibReadyAsync() {
        return this._fflateReadyPromise || (this._fflateReadyPromise = (async () => {
          const ss = globalThis;
          return ss.fflate || await ws.Tools.LoadScriptAsync(Sl.FFLATEUrl), ss.fflate
        })()), await this._fflateReadyPromise
      }
      _extractSubMesh(ss, Qs) {
        const fs = ss.BDs();
        if (!fs) return;
        const Ts = ss.getVerticesData(QF._PositionKind);
        if (!Ts) return;
        if (0 == Qs.indexStart && Qs.indexCount == fs.length) return {
          positions: Ts,
          indices: fs
        };
        const ws = Qs.indexStart,
          Ds = new Map,
          Ks = [],
          ls = new Uint32Array(Qs.indexCount);
        for (let Fs = 0; Fs < Qs.indexCount; Fs++) {
          const ss = fs[ws + Fs];
          let Qs = Ds.get(ss);
          if (void 0 === Qs) {
            Qs = Ds.size, Ds.set(ss, Qs);
            const fs = 3 * ss;
            Ks.push(Ts[fs], Ts[fs + 1], Ts[fs + 2])
          }
          ls[Fs] = Qs
        }
        return {
          positions: new Float32Array(Ks),
          indices: ls
        }
      }
      _groupBy(ss, Qs) {
        const fs = new Map;
        for (const Ts of ss) {
          const ss = Qs(Ts),
            ws = fs.get(ss);
          ws ? ws.push(Ts) : fs.set(ss, [Ts])
        }
        return fs
      }
      _handleBabylonTo3mfMatrixTransformToRef(ss, Qs) {
        const fs = ss.multiplyToRef(QF._R_BJS_TO_3MF, is.c.Zero()).m;
        return Qs.values = [fs[0], fs[1], fs[2], fs[4], fs[5], fs[6], fs[8], fs[9], fs[10], fs[12], fs[13], fs[14]], Qs
      }
    }
    QF.DefaultOptions = {
      unit: vl.meter,
      exportInstances: !1
    }, QF._PositionKind = "position", QF._R_BJS_TO_3MF = is.c.RotationX(Math.PI / 2).multiply(is.c.Scaling(1, -1, 1))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);