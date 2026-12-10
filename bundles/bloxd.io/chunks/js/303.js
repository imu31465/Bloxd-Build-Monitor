export const id = 303;
export const ids = [303, 307];
export const modules = {
  57728: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Es
    });
    var us = Gs(57658),
      ns = Gs(44504);
    let cs = !1;

    function Es() {
      cs || (cs = !0, ns.d.prototype._sphericalPolynomialTargetSize = 0, ns.d.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(ns.d.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = us.c.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((ss => {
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
  41189: (ss, ws, Gs) => {
    Gs.d(ws, {
      Color3: () => us.d,
      d: () => us.e
    });
    var us = Gs(41193);
    (0, us.i)()
  },
  41738: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ns
    });
    var us = Gs(41747);
    class ns {
      static GetPlanes(ss) {
        const ws = [];
        for (let Gs = 0; Gs < 6; Gs++) ws.push(new us.e(0, 0, 0, 0));
        return ns.GetPlanesToRef(ss, ws), ws
      }
      static GetNearPlaneToRef(ss, ws) {
        const Gs = ss.m;
        ws.normal.x = Gs[3] + Gs[2], ws.normal.y = Gs[7] + Gs[6], ws.normal.z = Gs[11] + Gs[10], ws.d = Gs[15] + Gs[14], ws.normalize()
      }
      static GetFarPlaneToRef(ss, ws) {
        const Gs = ss.m;
        ws.normal.x = Gs[3] - Gs[2], ws.normal.y = Gs[7] - Gs[6], ws.normal.z = Gs[11] - Gs[10], ws.d = Gs[15] - Gs[14], ws.normalize()
      }
      static GetLeftPlaneToRef(ss, ws) {
        const Gs = ss.m;
        ws.normal.x = Gs[3] + Gs[0], ws.normal.y = Gs[7] + Gs[4], ws.normal.z = Gs[11] + Gs[8], ws.d = Gs[15] + Gs[12], ws.normalize()
      }
      static GetRightPlaneToRef(ss, ws) {
        const Gs = ss.m;
        ws.normal.x = Gs[3] - Gs[0], ws.normal.y = Gs[7] - Gs[4], ws.normal.z = Gs[11] - Gs[8], ws.d = Gs[15] - Gs[12], ws.normalize()
      }
      static GetTopPlaneToRef(ss, ws) {
        const Gs = ss.m;
        ws.normal.x = Gs[3] - Gs[1], ws.normal.y = Gs[7] - Gs[5], ws.normal.z = Gs[11] - Gs[9], ws.d = Gs[15] - Gs[13], ws.normalize()
      }
      static GetBottomPlaneToRef(ss, ws) {
        const Gs = ss.m;
        ws.normal.x = Gs[3] + Gs[1], ws.normal.y = Gs[7] + Gs[5], ws.normal.z = Gs[11] + Gs[9], ws.d = Gs[15] + Gs[13], ws.normalize()
      }
      static GetPlanesToRef(ss, ws) {
        ns.GetNearPlaneToRef(ss, ws[0]), ns.GetFarPlaneToRef(ss, ws[1]), ns.GetLeftPlaneToRef(ss, ws[2]), ns.GetRightPlaneToRef(ss, ws[3]), ns.GetTopPlaneToRef(ss, ws[4]), ns.GetBottomPlaneToRef(ss, ws[5])
      }
      static IsPointInFrustum(ss, ws) {
        for (let Gs = 0; Gs < 6; Gs++)
          if (ws[Gs].dotCoordinate(ss) < 0) return !1;
        return !0
      }
    }
  },
  41747: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns
    });
    var us = Gs(41092);
    class ns {
      constructor(ss, ws, Gs, ns) {
        this.normal = new us.o(ss, ws, Gs), this.d = ns
      }
      MJs() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new ns(this.normal.x, this.normal.y, this.normal.z, this.d)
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
        let ws = 0;
        return 0 !== ss && (ws = 1 / ss), this.normal.x *= ws, this.normal.y *= ws, this.normal.z *= ws, this.d *= ws, this
      }
      transform(ss) {
        const ws = ns._TmpMatrix;
        ss.invertToRef(ws);
        const Gs = ws.m,
          us = this.normal.x,
          cs = this.normal.y,
          Es = this.normal.z,
          Ks = this.d,
          bs = us * Gs[0] + cs * Gs[1] + Es * Gs[2] + Ks * Gs[3],
          os = us * Gs[4] + cs * Gs[5] + Es * Gs[6] + Ks * Gs[7],
          Zs = us * Gs[8] + cs * Gs[9] + Es * Gs[10] + Ks * Gs[11],
          Us = us * Gs[12] + cs * Gs[13] + Es * Gs[14] + Ks * Gs[15];
        return new ns(bs, os, Zs, Us)
      }
      dotCoordinate(ss) {
        return this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z + this.d
      }
      copyFromPoints(ss, ws, Gs) {
        const us = ws.x - ss.x,
          ns = ws.y - ss.y,
          cs = ws.z - ss.z,
          Es = Gs.x - ss.x,
          Ks = Gs.y - ss.y,
          bs = Gs.z - ss.z,
          os = ns * bs - cs * Ks,
          Zs = cs * Es - us * bs,
          Us = us * Ks - ns * Es,
          Ps = Math.sqrt(os * os + Zs * Zs + Us * Us);
        let xs;
        return xs = 0 !== Ps ? 1 / Ps : 0, this.normal.x = os * xs, this.normal.y = Zs * xs, this.normal.z = Us * xs, this.d = -(this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z), this
      }
      isFrontFacingTo(ss, ws) {
        return us.o.Dot(this.normal, ss) <= ws
      }
      signedDistanceTo(ss) {
        return us.o.Dot(ss, this.normal) + this.d
      }
      static FromArray(ss) {
        return new ns(ss[0], ss[1], ss[2], ss[3])
      }
      static FromPoints(ss, ws, Gs) {
        const us = new ns(0, 0, 0, 0);
        return us.copyFromPoints(ss, ws, Gs), us
      }
      static FromPositionAndNormal(ss, ws) {
        const Gs = new ns(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(ss, ws, Gs)
      }
      static FromPositionAndNormalToRef(ss, ws, Gs) {
        return Gs.normal.iW(ws), Gs.normal.normalize(), Gs.d = -ss.dot(Gs.normal), Gs
      }
      static SignedDistanceToPlaneFromPositionAndNormal(ss, ws, Gs) {
        const ns = -(ws.x * ss.x + ws.y * ss.y + ws.z * ss.z);
        return us.o.Dot(Gs, ws) + ns
      }
    }
    ns._TmpMatrix = us.d.Identity()
  },
  41090: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      Matrix: () => us.d,
      Quaternion: () => us.g,
      RegisterMathVector: () => us.j,
      TmpVectors: () => us.l,
      Vector2: () => us.m,
      AP: () => us.o,
      Vector4: () => us.s
    });
    var us = Gs(41092);
    (0, us.j)()
  },
  42067: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us
    });
    class us {
      constructor(ss, ws, Gs, us) {
        this.x = ss, this.y = ws, this.width = Gs, this.height = us
      }
      toGlobal(ss, ws) {
        return new us(this.x * ss, this.y * ws, this.width * ss, this.height * ws)
      }
      toGlobalToRef(ss, ws, Gs) {
        return Gs.x = this.x * ss, Gs.y = this.y * ws, Gs.width = this.width * ss, Gs.height = this.height * ws, this
      }
      clone() {
        return new us(this.x, this.y, this.width, this.height)
      }
    }
  },
  57658: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => os
    });
    var us = Gs(41092),
      ns = Gs(41124),
      cs = Gs(44502),
      Es = Gs(41096),
      Ks = Gs(41193);
    class bs {
      constructor(ss, ws, Gs, us) {
        this.name = ss, this.worldAxisForNormal = ws, this.worldAxisForFileX = Gs, this.worldAxisForFileY = us
      }
    }
    class os {
      static _NearestPow2Floor(ss) {
        return ss <= 1 ? 1 : 1 << Math.floor(Math.log2(ss))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(ss) {
        if (!ss.isCube) return null;
        ss.RY()?.NP().flushFramebuffer();
        const ws = ss.getSize().width,
          Gs = ss._sphericalPolynomialTargetSize,
          us = Gs > 0 ? this._NearestPow2Floor(Gs) : 0,
          ns = !ss.noMipmap && !0 === ss._texture?.generateMipMaps,
          cs = us > 0 && us < ws && ns,
          Es = cs ? Math.max(0, Math.round(Math.log2(ws / us))) : 0,
          Ks = cs ? Math.max(1, Math.floor(ws / Math.pow(2, Es))) : ws,
          bs = ss.readPixels(0, Es, void 0, !1),
          os = ss.readPixels(1, Es, void 0, !1);
        let Zs, Us;
        ss.isRenderTarget ? (Zs = ss.readPixels(3, Es, void 0, !1), Us = ss.readPixels(2, Es, void 0, !1)) : (Zs = ss.readPixels(2, Es, void 0, !1), Us = ss.readPixels(3, Es, void 0, !1));
        const Ps = ss.readPixels(4, Es, void 0, !1),
          xs = ss.readPixels(5, Es, void 0, !1),
          qs = ss.gammaSpace,
          ks = us > 0 && us < ws && !cs;
        return new Promise((ss => {
          Promise.all([os, bs, Zs, Us, Ps, xs]).then((Gs => {
            let [ns, cs, Es, bs, os, Zs] = Gs, Us = Ks;
            if (ks) {
              const ss = 4;
              ns = this._DownsampleFace(ns, ws, us, ss), cs = this._DownsampleFace(cs, ws, us, ss), Es = this._DownsampleFace(Es, ws, us, ss), bs = this._DownsampleFace(bs, ws, us, ss), os = this._DownsampleFace(os, ws, us, ss), Zs = this._DownsampleFace(Zs, ws, us, ss), Us = us
            }
            const Ps = {
              size: Us,
              right: cs,
              left: ns,
              up: Es,
              down: bs,
              front: os,
              back: Zs,
              format: 5,
              type: ns instanceof Float32Array ? 1 : 0,
              gammaSpace: qs
            };
            ss(this.ConvertCubeMapToSphericalPolynomial(Ps))
          }))
        }))
      }
      static _AreaElement(ss, ws) {
        return Math.atan2(ss * ws, Math.sqrt(ss * ss + ws * ws + 1))
      }
      static _DownsampleFace(ss, ws, Gs, us) {
        const ns = ss instanceof Float32Array ? ss : Float32Array.from(ss),
          cs = Gs * Gs * us,
          Es = new Float32Array(cs),
          Ks = ws / Gs,
          bs = 1 / (Ks * Ks);
        for (let Zs = 0; Zs < Gs; Zs++) {
          const ss = Math.floor(Zs * Ks),
            cs = Math.floor((Zs + 1) * Ks);
          for (let os = 0; os < Gs; os++) {
            const Us = Math.floor(os * Ks),
              Ps = Math.floor((os + 1) * Ks),
              xs = (Zs * Gs + os) * us;
            for (let Gs = 0; Gs < us; Gs++) {
              let Ks = 0;
              for (let Es = ss; Es < cs; Es++)
                for (let ss = Us; ss < Ps; ss++) Ks += ns[(Es * ws + ss) * us + Gs];
              Es[xs + Gs] = Ks * bs
            }
          }
        }
        if (ss instanceof Float32Array) return Es;
        const os = new(0, ss.constructor)(cs);
        for (let Zs = 0; Zs < cs; Zs++) os[Zs] = Es[Zs] + .5 | 0;
        return os
      }
      static ConvertCubeMapToSphericalPolynomial(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Gs = ws > 0 ? this._NearestPow2Floor(ws) : 0;
        if (Gs > 0 && ss.size > Gs) {
          const ws = 5 === ss.format ? 4 : 3,
            us = ["right", "left", "up", "down", "front", "back"],
            ns = {};
          for (const cs of us) ns[cs] = this._DownsampleFace(ss[cs], ss.size, Gs, ws);
          ss = {
            ...ss,
            ...ns,
            size: Gs
          }
        }
        const us = new cs.c;
        let bs = 0;
        const os = 2 / ss.size,
          Zs = os,
          Us = .5 * os,
          Ps = Us - 1;
        for (let cs = 0; cs < 6; cs++) {
          const ws = this._FileFaces[cs],
            Gs = ss[ws.name];
          let xs = Ps;
          const qs = 5 === ss.format ? 4 : 3;
          for (let cs = 0; cs < ss.size; cs++) {
            let ks = Ps;
            for (let Zs = 0; Zs < ss.size; Zs++) {
              const Ps = ws.worldAxisForFileX.scale(ks).add(ws.worldAxisForFileY.scale(xs)).add(ws.worldAxisForNormal);
              Ps.normalize();
              const Qs = this._AreaElement(ks - Us, xs - Us) - this._AreaElement(ks - Us, xs + Us) - this._AreaElement(ks + Us, xs - Us) + this._AreaElement(ks + Us, xs + Us);
              let Ms = Gs[cs * ss.size * qs + Zs * qs + 0],
                ls = Gs[cs * ss.size * qs + Zs * qs + 1],
                Cs = Gs[cs * ss.size * qs + Zs * qs + 2];
              isNaN(Ms) && (Ms = 0), isNaN(ls) && (ls = 0), isNaN(Cs) && (Cs = 0), 0 === ss.type && (Ms /= 255, ls /= 255, Cs /= 255), ss.gammaSpace && (Ms = Math.pow((0, ns.Clamp)(Ms), Es.j), ls = Math.pow((0, ns.Clamp)(ls), Es.j), Cs = Math.pow((0, ns.Clamp)(Cs), Es.j));
              const ms = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const ss = Math.max(Ms, ls, Cs);
                if (ss > ms) {
                  const ws = ms / ss;
                  Ms *= ws, ls *= ws, Cs *= ws
                }
              } else Ms = (0, ns.Clamp)(Ms, 0, ms), ls = (0, ns.Clamp)(ls, 0, ms), Cs = (0, ns.Clamp)(Cs, 0, ms);
              const gs = new Ks.d(Ms, ls, Cs);
              us.addLight(Ps, gs, Qs), bs += Qs, ks += os
            }
            xs += Zs
          }
        }
        const xs = 6 * (4 * Math.PI) / 6 / bs;
        return us.scaleInPlace(xs), us.convertIncidentRadianceToIrradiance(), us.convertIrradianceToLambertianRadiance(), cs.e.FromHarmonics(us)
      }
    }
    os._FileFaces = [new bs("right", new us.o(1, 0, 0), new us.o(0, 0, -1), new us.o(0, -1, 0)), new bs("left", new us.o(-1, 0, 0), new us.o(0, 0, 1), new us.o(0, -1, 0)), new bs("up", new us.o(0, 1, 0), new us.o(1, 0, 0), new us.o(0, 0, 1)), new bs("down", new us.o(0, -1, 0), new us.o(1, 0, 0), new us.o(0, 0, -1)), new bs("front", new us.o(0, 0, 1), new us.o(1, 0, 0), new us.o(0, -1, 0)), new bs("back", new us.o(0, 0, -1), new us.o(-1, 0, 0), new us.o(0, -1, 0))], os.MAX_HDRI_VALUE = 4096, os.PRESERVE_CLAMPED_COLORS = !1
  },
  57523: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => us.h,
      d: () => us.q
    });
    var us = Gs(44550);
    (0, us.u)()
  },
  41901: (ss, ws, Gs) => {
    function us() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
        const ws = 16 * Math.random() | 0;
        return ("x" === ss ? ws : 3 & ws | 8).toString(16)
      }))
    }
    Gs.d(ws, {
      e: () => us
    })
  },
  57698: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs
    });
    var us = Gs(57691),
      ns = Gs(57707);
    class cs {
      static ExpandRGBDTexture(ss) {
        const ws = ss._texture;
        if (!ws || !ss.isRGBD) return;
        const ns = ws.NP(),
          cs = ns.getCaps(),
          Es = ws.isReady;
        let Ks = !1;
        cs.textureHalfFloatRender && cs.textureHalfFloatLinearFiltering ? (Ks = !0, ws.type = 2) : cs.textureFloatRender && cs.textureFloatLinearFiltering && (Ks = !0, ws.type = 1), Ks && (ws.isReady = !1, ws._isRGBD = !1, ws.invertY = !1);
        const bs = async () => {
          const cs = ns.isWebGPU,
            Es = cs ? 1 : 0;
          ws.isReady = !1, cs ? await Gs.e(708).then((() => Gs(68362))) : await Gs.e(690).then((() => Gs(68367)));
          const Ks = new us.e("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, ns, !1, void 0, ws.type, void 0, null, !1, void 0, Es);
          Ks.externalTextureSamplerBinding = !0;
          const bs = ns.createRenderTargetTexture(ws.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: ws.samplingMode,
            type: ws.type,
            format: 5
          });
          Ks.onEffectCreatedObservable.addOnce((Gs => {
            Gs.executeWhenCompiled((() => {
              Ks.onApply = ss => {
                ss._bindTexture("textureSampler", ws), ss.setFloat2("scale", 1, 1)
              }, ss.RY()?.postProcessManager.directRender([Ks], bs, !0), ns.restoreDefaultFramebuffer(), ns._releaseTexture(ws), Ks && Ks.dispose(), bs._swapAndDie(ws), ws.isReady = !0
            }))
          }))
        };
        Ks && (Es ? bs() : ss.onLoadObservable.addOnce(bs))
      }
      static async EncodeTextureToRGBD(ss, ws) {
        let us = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return ws.NP().isWebGPU ? await Gs.e(709).then((() => Gs(68380))) : await Gs.e(691).then((() => Gs(68375))), await (0, ns.c)("rgbdEncode", ss, ws, us, 1, 5)
      }
    }
  },
  68203: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      AsyncLoop: () => us.c,
      RegisterTools: () => us.g,
      Tools: () => us.h,
      className: () => us.i
    });
    var us = Gs(44603);
    (0, us.g)()
  },
  57745: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns
    });
    class us {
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
        for (const ws of this._workerInfos)
          if (ws.idle) return this._execute(ws, ss), !0;
        return !1
      }
      _execute(ss, ws) {
        ss.idle = !1, ss.workerPromise.then((Gs => {
          ws(Gs, (() => {
            const ws = this._pendingActions.shift();
            ws ? this._execute(ss, ws) : ss.idle = !0
          }))
        }))
      }
    }
    class ns extends us {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ns.DefaultOptions;
        super([]), this._maxWorkers = ss, this._createWorkerAsync = ws, this._options = Gs
      }
      push(ss) {
        if (!this._executeOnIdleWorker(ss))
          if (this._workerInfos.length < this._maxWorkers) {
            const ws = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(ws), this._execute(ws, ss)
          } else this._pendingActions.push(ss)
      }
      _execute(ss, ws) {
        ss.timeoutId && (clearTimeout(ss.timeoutId), delete ss.timeoutId), super._execute(ss, ((Gs, us) => {
          ws(Gs, (() => {
            us(), ss.idle && (ss.timeoutId = setTimeout((() => {
              ss.workerPromise.then((ss => {
                ss.terminate()
              }));
              const ws = this._workerInfos.indexOf(ss); - 1 !== ws && this._workerInfos.splice(ws, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    ns.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  },
  68234: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      AbstractThreeMfSerializer: () => dJ,
      BVHExporter: () => eE,
      ContentTypeFileName: () => MJ,
      DefaultXmlSerializerFormatOptions: () => fE,
      DefaultXmlSerializerNumberOptions: () => aE,
      EXT_lights_area: () => Cn,
      EXT_mesh_gpu_instancing: () => Vu,
      EXT_texture_avif: () => bE,
      EXT_texture_webp: () => EE,
      GLTF2Export: () => tu,
      GLTFData: () => os,
      GetXmlFieldMeta: () => VE,
      GetXmlName: () => LE,
      IsQualifiedName: () => BE,
      KHR_draco_mesh_compression: () => sn,
      KHR_interactivity: () => Un,
      KHR_lights_punctual: () => Kn,
      KHR_materials_anisotropy: () => Dn,
      KHR_materials_clearcoat: () => In,
      KHR_materials_coat: () => Sn,
      KHR_materials_diffuse_roughness: () => Lc,
      KHR_materials_diffuse_transmission: () => pn,
      KHR_materials_dispersion: () => fn,
      KHR_materials_emissive_strength: () => dn,
      KHR_materials_fuzz: () => qc,
      KHR_materials_ior: () => uc,
      KHR_materials_iridescence: () => Jc,
      KHR_materials_openpbr: () => ac,
      KHR_materials_sheen: () => oc,
      KHR_materials_specular: () => lc,
      KHR_materials_transmission: () => rc,
      KHR_materials_unlit: () => Oc,
      KHR_materials_volume: () => Hc,
      KHR_materials_volume_scatter: () => tc,
      KHR_texture_basisu: () => GE,
      KHR_texture_transform: () => Ac,
      Known3mfRelationshipTypes: () => lJ,
      KnownI3mfContentType: () => PJ,
      Matrix3d: () => yJ,
      MatrixFormatter: () => FJ,
      ModelFileName: () => kJ,
      NumberFormatter: () => AE,
      OBJExport: () => Es,
      Object3dDirName: () => qJ,
      OpenXmlContentTypesNamespace: () => ZJ,
      OpenXmlRelationshipsNamespace: () => UJ,
      RegisterEXT_lights_area: () => gn,
      RegisterEXT_mesh_gpu_instancing: () => pu,
      RegisterEXT_texture_avif: () => ZE,
      RegisterEXT_texture_webp: () => KE,
      RegisterKHR_draco_mesh_compression: () => Gn,
      RegisterKHR_interactivity: () => xn,
      RegisterKHR_lights_punctual: () => bn,
      RegisterKHR_materials_anisotropy: () => Fn,
      RegisterKHR_materials_clearcoat: () => Bn,
      RegisterKHR_materials_coat: () => Rn,
      RegisterKHR_materials_diffuse_roughness: () => vc,
      RegisterKHR_materials_diffuse_transmission: () => Yn,
      RegisterKHR_materials_dispersion: () => Xn,
      RegisterKHR_materials_emissive_strength: () => wc,
      RegisterKHR_materials_fuzz: () => Qc,
      RegisterKHR_materials_ior: () => cc,
      RegisterKHR_materials_iridescence: () => jc,
      RegisterKHR_materials_openpbr: () => Nc,
      RegisterKHR_materials_sheen: () => Uc,
      RegisterKHR_materials_specular: () => mc,
      RegisterKHR_materials_transmission: () => yc,
      RegisterKHR_materials_unlit: () => ec,
      RegisterKHR_materials_volume: () => hc,
      RegisterKHR_materials_volume_scatter: () => Wc,
      RegisterKHR_texture_basisu: () => nE,
      RegisterKHR_texture_transform: () => ic,
      RelationshipDirName: () => xJ,
      RelationshipFileName: () => QJ,
      ResolveFormatOptions: () => XE,
      ResolveNumberOptions: () => NE,
      STLExport: () => UE,
      ST_ObjectType: () => oJ,
      ST_Unit: () => bJ,
      StringXmlWriter: () => EJ,
      ThreeDimModelNamespace: () => KJ,
      ThreeMf: () => iJ,
      ThreeMfBase: () => LJ,
      ThreeMfBaseMaterials: () => VJ,
      ThreeMfBuild: () => pJ,
      ThreeMfComponent: () => WJ,
      ThreeMfComponents: () => RJ,
      ThreeMfComponentsBuilder: () => aJ,
      ThreeMfContentType: () => mJ,
      ThreeMfContentTypes: () => CJ,
      ThreeMfDocument: () => DJ,
      ThreeMfDocumentBuilder: () => AJ,
      ThreeMfItem: () => vJ,
      ThreeMfMaterialBuilder: () => NJ,
      ThreeMfMesh: () => HJ,
      ThreeMfMeshBuilder: () => fJ,
      ThreeMfMeta: () => OJ,
      ThreeMfMetadataGroup: () => IJ,
      ThreeMfModel: () => zJ,
      ThreeMfModelBuilder: () => XJ,
      ThreeMfObject: () => BJ,
      ThreeMfObjectBuilder: () => YJ,
      ThreeMfRelationship: () => rJ,
      ThreeMfRelationships: () => gJ,
      ThreeMfResources: () => eJ,
      ThreeMfSerializer: () => GK,
      ThreeMfSerializerGlobalConfiguration: () => sK,
      ThreeMfTriangle: () => tJ,
      ThreeMfTriangles: () => SJ,
      ThreeMfVertex: () => hJ,
      ThreeMfVertices: () => TJ,
      ToQualifiedString: () => YE,
      TokenType: () => nJ,
      TriangleSetsNamespace: () => jJ,
      USDZExportAsync: () => OE,
      Utf8XmlWriterToBytes: () => JJ,
      XmlAttr: () => RE,
      XmlBuilder: () => cJ,
      XmlElem: () => WE,
      XmlIgnore: () => tE,
      XmlName: () => SE,
      XmlNameToParts: () => vE,
      XmlSerializer: () => GJ,
      _ConvertToGLTFPBRMetallicRoughness: () => zG,
      _SolveMetallic: () => FG,
      __IGLTFExporterExtension: () => Ks
    });
    var us = Gs(41090),
      ns = Gs(68203),
      cs = Gs(44796);
    class Es {
      static OBJ(ss, ws, Gs, Es) {
        const Ks = [];
        let bs = 1,
          os = 1;
        ws && (Gs || (Gs = "mat"), Ks.push("mtllib " + Gs + ".mtl"));
        for (let Zs = 0; Zs < ss.length; Zs++) {
          const Gs = ss[Zs],
            Us = Gs.name || `mesh${Zs}}`;
          Ks.push(`o ${Us}`);
          let Ps = null;
          if (Es) {
            const ss = Gs.computeWorldMatrix(!0);
            Ps = new us.Matrix, ss.invertToRef(Ps), Gs.bakeTransformIntoVertices(ss)
          }
          if (ws) {
            const ss = Gs.material;
            ss && Ks.push("usemtl " + ss.id)
          }
          const xs = Gs.geometry;
          if (!xs) {
            ns.Tools.Warn("No geometry is present on the mesh");
            continue
          }
          const qs = xs.getVerticesData("position"),
            ks = xs.getVerticesData("normal"),
            Qs = xs.getVerticesData("uv"),
            Ms = xs.lJs();
          let ls = 0,
            Cs = 0;
          if (!qs || !Ms) {
            ns.Tools.Warn("There are no position vertices or indices on the mesh!");
            continue
          }
          const ms = ss[0].RY().useRightHandedSystem ? 1 : -1;
          for (let ss = 0; ss < qs.length; ss += 3) Ks.push("v " + qs[ss] * ms + " " + qs[ss + 1] + " " + qs[ss + 2]), ls++;
          if (null != ks)
            for (let ss = 0; ss < ks.length; ss += 3) Ks.push("vn " + ks[ss] * ms + " " + ks[ss + 1] + " " + ks[ss + 2]);
          if (null != Qs)
            for (let ss = 0; ss < Qs.length; ss += 2) Ks.push("vt " + Qs[ss] + " " + Qs[ss + 1]), Cs++;
          const gs = ["", "", ""],
            rs = (Gs.material || Gs.RY().defaultMaterial)._getEffectiveOrientation(Gs),
            [Ds, ys] = rs === cs.b.ClockWiseSideOrientation ? [2, 1] : [1, 2];
          for (let ss = 0; ss < Ms.length; ss += 3) {
            const ws = [String(Ms[ss] + bs), String(Ms[ss + Ds] + bs), String(Ms[ss + ys] + bs)],
              Gs = [String(Ms[ss] + os), String(Ms[ss + Ds] + os), String(Ms[ss + ys] + os)],
              us = ws,
              ns = null != Qs ? Gs : gs,
              cs = null != ks ? ws : gs;
            Ks.push("f " + us[0] + "/" + ns[0] + "/" + cs[0] + " " + us[1] + "/" + ns[1] + "/" + cs[1] + " " + us[2] + "/" + ns[2] + "/" + cs[2])
          }
          Es && Ps && Gs.bakeTransformIntoVertices(Ps), bs += ls, os += Cs
        }
        return Ks.join("\n")
      }
      static MTL(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mat1";
        const Gs = [],
          us = ss.material;
        Gs.push("newmtl " + ws), Gs.push("  Ns " + us.specularPower.toFixed(4)), Gs.push("  Ni 1.5000"), Gs.push("  d " + us.alpha.toFixed(4)), Gs.push("  Tr 0.0000"), Gs.push("  Tf 1.0000 1.0000 1.0000"), Gs.push("  illum 2"), Gs.push("  Ka " + us.ambientColor.r.toFixed(4) + " " + us.ambientColor.g.toFixed(4) + " " + us.ambientColor.b.toFixed(4)), Gs.push("  Kd " + us.diffuseColor.r.toFixed(4) + " " + us.diffuseColor.g.toFixed(4) + " " + us.diffuseColor.b.toFixed(4)), Gs.push("  Ks " + us.specularColor.r.toFixed(4) + " " + us.specularColor.g.toFixed(4) + " " + us.specularColor.b.toFixed(4)), Gs.push("  Ke " + us.emissiveColor.r.toFixed(4) + " " + us.emissiveColor.g.toFixed(4) + " " + us.emissiveColor.b.toFixed(4));
        us.ambientTexture && Gs.push("  map_Ka " + us.ambientTexture.name), us.diffuseTexture && Gs.push("  map_Kd " + us.diffuseTexture.name), us.specularTexture && Gs.push("  map_Ks " + us.specularTexture.name), us.bumpTexture && Gs.push("  map_bump -imfchan z " + us.bumpTexture.name), us.opacityTexture && Gs.push("  map_d " + us.opacityTexture.name);
        return Gs.join("\n")
      }
    }
    var Ks = 0,
      bs = Gs(57523);
    class os {
      constructor() {
        this.files = {}
      }
      get glTFFiles() {
        return this.files
      }
      downloadFiles() {
        for (const ss in this.files) {
          const ws = this.files[ss],
            Gs = new Blob([ws], {
              type: (0, bs.c)(ss)
            });
          ns.Tools.Download(Gs, ss)
        }
      }
    }
    var Zs = Gs(45599),
      Us = Gs(45547),
      Ps = Gs(57506),
      xs = Gs(45560),
      qs = Gs(44346),
      ks = Gs(41116),
      Qs = Gs(41189),
      Ms = Gs(41124);
    const ls = Ms.HighestCommonFactor,
      Cs = {
        ...Ms,
        TwoPi: 2 * Math.PI,
        Sign: Math.sign,
        Log2: Math.log2,
        HCF: ls
      };
    var ms = Gs(57707),
      gs = Gs(45578),
      rs = Gs(57473),
      Ds = Gs(57476),
      ys = Gs(57724);
    (0, ys.RegisterDumpTools)();
    var Fs = Gs(44511),
      zs = Gs(44513),
      Os = Gs(42727),
      Is = Gs(44614),
      es = Gs(44985),
      Bs = Gs(57698);
    let Hs = 0;
    const Ts = (ss, ws, Gs, us) => {
        if (!ss[Gs]) {
          const ns = ss.useDelayedTextureLoading;
          ss.useDelayedTextureLoading = !1;
          const cs = ss._blockEntityCollection;
          ss._blockEntityCollection = !1;
          const Es = es.d.CreateFromBase64String(ws, us + Hs++, ss, !0, !1, es.d.BILINEAR_SAMPLINGMODE);
          ss._blockEntityCollection = cs;
          const Ks = ss.NP().getLoadedTexturesCache(),
            bs = Ks.indexOf(Es.getInternalTexture()); - 1 !== bs && Ks.splice(bs, 1), Es.isRGBD = !0, Es.wrapU = es.d.CLAMP_ADDRESSMODE, Es.wrapV = es.d.CLAMP_ADDRESSMODE, ss[Gs] = Es, ss.useDelayedTextureLoading = ns, Bs.b.ExpandRGBDTexture(Es);
          const os = ss.NP().fP.add((() => {
            Es.isRGBD = !0;
            const ws = ss.onBeforeRenderObservable.add((() => {
              Es.isReady() && (ss.onBeforeRenderObservable.remove(ws), Bs.b.ExpandRGBDTexture(Es))
            }))
          }));
          ss.VY.add((() => {
            ss.NP().fP.remove(os)
          }))
        }
        return ss[Gs]
      },
      hs = ss => Ts(ss, "data:image/png;base64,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", "environmentBRDFTexture", "EnvironmentBRDFTexture"),
      Ss = ss => Ts(ss, "data:image/png;base64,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", "environmentFuzzBRDFTexture", "EnvironmentFuzzBRDFTexture"),
      ts = ss => Ts(ss, "data:image/png;base64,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", "openPBREnvironmentBRDFTexture", "OpenPBREnvironmentBRDFTexture");
    var Rs = Gs(44595),
      Ws = Gs(41092),
      Vs = Gs(44657),
      Ls = Gs(44789),
      ps = Gs(44865);
    class vs extends Ls.d {
      constructor() {
        super(...arguments), this.BRDF_V_HEIGHT_CORRELATED = !1, this.MS_BRDF_ENERGY_CONSERVATION = !1, this.SPHERICAL_HARMONICS = !1, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !1, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 0, this.CONDUCTOR_SPECULAR_MODEL = 0
      }
    }
    let Ys = (() => {
      var ss, ws, Gs, us, ns, cs, Es, Ks, bs, os;
      let Zs, Us, Ps, xs, qs, ks, Qs, Ms, ls, Cs = ps.b,
        ms = [],
        gs = [],
        rs = [],
        Ds = [],
        ys = [],
        Os = [],
        Is = [],
        es = [],
        Bs = [],
        Hs = [],
        Ts = [],
        hs = [],
        Ss = [],
        ts = [],
        Rs = [],
        Ws = [],
        Vs = [],
        Ls = [];
      return ss = class extends Cs {
        get useEnergyConservation() {
          return (0, Fs.b)(this, ws, "f")
        }
        set useEnergyConservation(ss) {
          (0, Fs.e)(this, ws, ss, "f")
        }
        get useSmithVisibilityHeightCorrelated() {
          return (0, Fs.b)(this, Gs, "f")
        }
        set useSmithVisibilityHeightCorrelated(ss) {
          (0, Fs.e)(this, Gs, ss, "f")
        }
        get useSphericalHarmonics() {
          return (0, Fs.b)(this, us, "f")
        }
        set useSphericalHarmonics(ss) {
          (0, Fs.e)(this, us, ss, "f")
        }
        get useSpecularGlossinessInputEnergyConservation() {
          return (0, Fs.b)(this, ns, "f")
        }
        set useSpecularGlossinessInputEnergyConservation(ss) {
          (0, Fs.e)(this, ns, ss, "f")
        }
        get mixIblRadianceWithIrradiance() {
          return (0, Fs.b)(this, cs, "f")
        }
        set mixIblRadianceWithIrradiance(ss) {
          (0, Fs.e)(this, cs, ss, "f")
        }
        get useLegacySpecularEnergyConservation() {
          return (0, Fs.b)(this, Es, "f")
        }
        set useLegacySpecularEnergyConservation(ss) {
          (0, Fs.e)(this, Es, ss, "f")
        }
        get baseDiffuseModel() {
          return (0, Fs.b)(this, Ks, "f")
        }
        set baseDiffuseModel(ss) {
          (0, Fs.e)(this, Ks, ss, "f")
        }
        get dielectricSpecularModel() {
          return (0, Fs.b)(this, bs, "f")
        }
        set dielectricSpecularModel(ss) {
          (0, Fs.e)(this, bs, ss, "f")
        }
        get conductorSpecularModel() {
          return (0, Fs.b)(this, os, "f")
        }
        set conductorSpecularModel(ss) {
          (0, Fs.e)(this, os, ss, "f")
        }
        _markAllSubMeshesAsMiscDirty() {
          this._internalMarkAllSubMeshesAsMiscDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(Zs) {
          let Us = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(Zs, "PBRBRDF", 90, new vs, Us), this._useEnergyConservation = ss.DEFAULT_USE_ENERGY_CONSERVATION, ws.set(this, (0, Fs.g)(this, ms, ss.DEFAULT_USE_ENERGY_CONSERVATION)), this._useSmithVisibilityHeightCorrelated = ((0, Fs.g)(this, gs), ss.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED), Gs.set(this, (0, Fs.g)(this, rs, ss.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED)), this._useSphericalHarmonics = ((0, Fs.g)(this, Ds), ss.DEFAULT_USE_SPHERICAL_HARMONICS), us.set(this, (0, Fs.g)(this, ys, ss.DEFAULT_USE_SPHERICAL_HARMONICS)), this._useSpecularGlossinessInputEnergyConservation = ((0, Fs.g)(this, Os), ss.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION), ns.set(this, (0, Fs.g)(this, Is, ss.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION)), this._mixIblRadianceWithIrradiance = ((0, Fs.g)(this, es), ss.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE), cs.set(this, (0, Fs.g)(this, Bs, ss.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE)), this._useLegacySpecularEnergyConservation = ((0, Fs.g)(this, Hs), ss.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION), Es.set(this, (0, Fs.g)(this, Ts, ss.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION)), this._baseDiffuseModel = ((0, Fs.g)(this, hs), ss.DEFAULT_DIFFUSE_MODEL), Ks.set(this, (0, Fs.g)(this, Ss, ss.DEFAULT_DIFFUSE_MODEL)), this._dielectricSpecularModel = ((0, Fs.g)(this, ts), ss.DEFAULT_DIELECTRIC_SPECULAR_MODEL), bs.set(this, (0, Fs.g)(this, Rs, ss.DEFAULT_DIELECTRIC_SPECULAR_MODEL)), this._conductorSpecularModel = ((0, Fs.g)(this, Ws), ss.DEFAULT_CONDUCTOR_SPECULAR_MODEL), os.set(this, (0, Fs.g)(this, Vs, ss.DEFAULT_CONDUCTOR_SPECULAR_MODEL)), this._internalMarkAllSubMeshesAsMiscDirty = (0, Fs.g)(this, Ls), this._internalMarkAllSubMeshesAsMiscDirty = Zs._dirtyCallbacks[16], this._enable(!0)
        }
        prepareDefines(ss) {
          ss.BRDF_V_HEIGHT_CORRELATED = this._useSmithVisibilityHeightCorrelated, ss.MS_BRDF_ENERGY_CONSERVATION = this._useEnergyConservation && this._useSmithVisibilityHeightCorrelated, ss.SPHERICAL_HARMONICS = this._useSphericalHarmonics, ss.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = this._useSpecularGlossinessInputEnergyConservation, ss.MIX_IBL_RADIANCE_WITH_IRRADIANCE = this._mixIblRadianceWithIrradiance && !this._material._disableLighting, ss.LEGACY_SPECULAR_ENERGY_CONSERVATION = this._useLegacySpecularEnergyConservation, ss.BASE_DIFFUSE_MODEL = this._baseDiffuseModel, ss.DIELECTRIC_SPECULAR_MODEL = this._dielectricSpecularModel, ss.CONDUCTOR_SPECULAR_MODEL = this._conductorSpecularModel
        }
        getClassName() {
          return "PBRBRDFConfiguration"
        }
      }, ws = new WeakMap, Gs = new WeakMap, us = new WeakMap, ns = new WeakMap, cs = new WeakMap, Es = new WeakMap, Ks = new WeakMap, bs = new WeakMap, os = new WeakMap, (() => {
        const ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(Cs[Symbol.metadata] ?? null) : void 0;
        Zs = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsMiscDirty")], Us = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsMiscDirty")], Ps = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsMiscDirty")], xs = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsMiscDirty")], qs = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsMiscDirty")], ks = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsMiscDirty")], Qs = [(0, zs.P)("baseDiffuseModel"), (0, zs.i)("_markAllSubMeshesAsMiscDirty")], Ms = [(0, zs.P)("dielectricSpecularModel"), (0, zs.i)("_markAllSubMeshesAsMiscDirty")], ls = [(0, zs.P)("conductorSpecularModel"), (0, zs.i)("_markAllSubMeshesAsMiscDirty")], (0, Fs.f)(ss, null, Zs, {
          kind: "accessor",
          name: "useEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: ss => "useEnergyConservation" in ss,
            get: ss => ss.useEnergyConservation,
            set: (ss, ws) => {
              ss.useEnergyConservation = ws
            }
          },
          metadata: ws
        }, ms, gs), (0, Fs.f)(ss, null, Us, {
          kind: "accessor",
          name: "useSmithVisibilityHeightCorrelated",
          static: !1,
          private: !1,
          access: {
            has: ss => "useSmithVisibilityHeightCorrelated" in ss,
            get: ss => ss.useSmithVisibilityHeightCorrelated,
            set: (ss, ws) => {
              ss.useSmithVisibilityHeightCorrelated = ws
            }
          },
          metadata: ws
        }, rs, Ds), (0, Fs.f)(ss, null, Ps, {
          kind: "accessor",
          name: "useSphericalHarmonics",
          static: !1,
          private: !1,
          access: {
            has: ss => "useSphericalHarmonics" in ss,
            get: ss => ss.useSphericalHarmonics,
            set: (ss, ws) => {
              ss.useSphericalHarmonics = ws
            }
          },
          metadata: ws
        }, ys, Os), (0, Fs.f)(ss, null, xs, {
          kind: "accessor",
          name: "useSpecularGlossinessInputEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: ss => "useSpecularGlossinessInputEnergyConservation" in ss,
            get: ss => ss.useSpecularGlossinessInputEnergyConservation,
            set: (ss, ws) => {
              ss.useSpecularGlossinessInputEnergyConservation = ws
            }
          },
          metadata: ws
        }, Is, es), (0, Fs.f)(ss, null, qs, {
          kind: "accessor",
          name: "mixIblRadianceWithIrradiance",
          static: !1,
          private: !1,
          access: {
            has: ss => "mixIblRadianceWithIrradiance" in ss,
            get: ss => ss.mixIblRadianceWithIrradiance,
            set: (ss, ws) => {
              ss.mixIblRadianceWithIrradiance = ws
            }
          },
          metadata: ws
        }, Bs, Hs), (0, Fs.f)(ss, null, ks, {
          kind: "accessor",
          name: "useLegacySpecularEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: ss => "useLegacySpecularEnergyConservation" in ss,
            get: ss => ss.useLegacySpecularEnergyConservation,
            set: (ss, ws) => {
              ss.useLegacySpecularEnergyConservation = ws
            }
          },
          metadata: ws
        }, Ts, hs), (0, Fs.f)(ss, null, Qs, {
          kind: "accessor",
          name: "baseDiffuseModel",
          static: !1,
          private: !1,
          access: {
            has: ss => "baseDiffuseModel" in ss,
            get: ss => ss.baseDiffuseModel,
            set: (ss, ws) => {
              ss.baseDiffuseModel = ws
            }
          },
          metadata: ws
        }, Ss, ts), (0, Fs.f)(ss, null, Ms, {
          kind: "accessor",
          name: "dielectricSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: ss => "dielectricSpecularModel" in ss,
            get: ss => ss.dielectricSpecularModel,
            set: (ss, ws) => {
              ss.dielectricSpecularModel = ws
            }
          },
          metadata: ws
        }, Rs, Ws), (0, Fs.f)(ss, null, ls, {
          kind: "accessor",
          name: "conductorSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: ss => "conductorSpecularModel" in ss,
            get: ss => ss.conductorSpecularModel,
            set: (ss, ws) => {
              ss.conductorSpecularModel = ws
            }
          },
          metadata: ws
        }, Vs, Ls), ws && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ws
        })
      })(), ss.DEFAULT_USE_ENERGY_CONSERVATION = !0, ss.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED = !0, ss.DEFAULT_USE_SPHERICAL_HARMONICS = !0, ss.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION = !0, ss.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, ss.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION = !0, ss.DEFAULT_DIFFUSE_MODEL = 0, ss.DEFAULT_DIELECTRIC_SPECULAR_MODEL = 0, ss.DEFAULT_CONDUCTOR_SPECULAR_MODEL = 0, ss
    })();
    var as = Gs(44780),
      fs = Gs(41193),
      Ns = Gs(44786),
      Xs = Gs(44620),
      As = Gs(44852),
      ds = Gs(44846),
      is = Gs(44854),
      sw = Gs(44832);
    class ww extends Ls.d {
      constructor() {
        super(...arguments), this.CLEARCOAT = !1, this.CLEARCOAT_DEFAULTIOR = !1, this.CLEARCOAT_TEXTURE = !1, this.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this.CLEARCOAT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, this.CLEARCOAT_BUMP = !1, this.CLEARCOAT_BUMPDIRECTUV = 0, this.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, this.CLEARCOAT_REMAP_F0 = !1, this.CLEARCOAT_TINT = !1, this.CLEARCOAT_TINT_TEXTURE = !1, this.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TINT_GAMMATEXTURE = !1
      }
    }
    let Gw = (() => {
      var ss, ws, Gs, us, ns, cs, Es, Ks, bs, os;
      let Zs, Us, Ps, xs, qs, ks, Qs, Ms, ls, Cs, ms, gs, rs, Ds, ys = ps.b,
        Os = [],
        Is = [],
        es = [],
        Bs = [],
        Hs = [],
        Ts = [],
        hs = [],
        Ss = [],
        ts = [],
        Rs = [],
        Ws = [],
        Vs = [],
        Ls = [],
        vs = [],
        Ys = [],
        as = [],
        Ns = [],
        Xs = [],
        As = [],
        is = [],
        Gw = [],
        uw = [],
        nw = [],
        Ew = [],
        Jw = [],
        Kw = [],
        jw = [],
        bw = [];
      return ss = class extends ys {
        get isEnabled() {
          return (0, Fs.b)(this, ws, "f")
        }
        set isEnabled(ss) {
          (0, Fs.e)(this, ws, ss, "f")
        }
        get indexOfRefraction() {
          return (0, Fs.b)(this, Gs, "f")
        }
        set indexOfRefraction(ss) {
          (0, Fs.e)(this, Gs, ss, "f")
        }
        get texture() {
          return (0, Fs.b)(this, us, "f")
        }
        set texture(ss) {
          (0, Fs.e)(this, us, ss, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, Fs.b)(this, ns, "f")
        }
        set useRoughnessFromMainTexture(ss) {
          (0, Fs.e)(this, ns, ss, "f")
        }
        get textureRoughness() {
          return (0, Fs.b)(this, cs, "f")
        }
        set textureRoughness(ss) {
          (0, Fs.e)(this, cs, ss, "f")
        }
        get remapF0OnInterfaceChange() {
          return (0, Fs.b)(this, Es, "f")
        }
        set remapF0OnInterfaceChange(ss) {
          (0, Fs.e)(this, Es, ss, "f")
        }
        get bumpTexture() {
          return (0, Fs.b)(this, Ks, "f")
        }
        set bumpTexture(ss) {
          (0, Fs.e)(this, Ks, ss, "f")
        }
        get isTintEnabled() {
          return (0, Fs.b)(this, bs, "f")
        }
        set isTintEnabled(ss) {
          (0, Fs.e)(this, bs, ss, "f")
        }
        get tintTexture() {
          return (0, Fs.b)(this, os, "f")
        }
        set tintTexture(ss) {
          (0, Fs.e)(this, os, ss, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(Zs) {
          let Us = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(Zs, "PBRClearCoat", 100, new ww, Us), this._isEnabled = !1, ws.set(this, (0, Fs.g)(this, Os, !1)), this.intensity = ((0, Fs.g)(this, Is), (0, Fs.g)(this, es, 1)), this.roughness = ((0, Fs.g)(this, Bs), (0, Fs.g)(this, Hs, 0)), this._indexOfRefraction = ((0, Fs.g)(this, Ts), ss._DefaultIndexOfRefraction), Gs.set(this, (0, Fs.g)(this, hs, ss._DefaultIndexOfRefraction)), this._texture = ((0, Fs.g)(this, Ss), null), us.set(this, (0, Fs.g)(this, ts, null)), this._useRoughnessFromMainTexture = ((0, Fs.g)(this, Rs), !0), ns.set(this, (0, Fs.g)(this, Ws, !0)), this._textureRoughness = ((0, Fs.g)(this, Vs), null), cs.set(this, (0, Fs.g)(this, Ls, null)), this._remapF0OnInterfaceChange = ((0, Fs.g)(this, vs), !0), Es.set(this, (0, Fs.g)(this, Ys, !0)), this._bumpTexture = ((0, Fs.g)(this, as), null), Ks.set(this, (0, Fs.g)(this, Ns, null)), this._isTintEnabled = ((0, Fs.g)(this, Xs), !1), bs.set(this, (0, Fs.g)(this, As, !1)), this.tintColor = ((0, Fs.g)(this, is), (0, Fs.g)(this, Gw, fs.d.White())), this.tintColorAtDistance = ((0, Fs.g)(this, uw), (0, Fs.g)(this, nw, 1)), this.tintThickness = ((0, Fs.g)(this, Ew), (0, Fs.g)(this, Jw, 1)), this._tintTexture = ((0, Fs.g)(this, Kw), null), os.set(this, (0, Fs.g)(this, jw, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, Fs.g)(this, bw), this._internalMarkAllSubMeshesAsTexturesDirty = Zs._dirtyCallbacks[1]
        }
        isReadyForSubMesh(ss, ws, Gs) {
          if (!this._isEnabled) return !0;
          const us = this._material._disableBumpMap;
          if (ss._areTexturesDirty && ws.texturesEnabled) {
            if (this._texture && ds.e.ClearCoatTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && ds.e.ClearCoatTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1;
            if (Gs.getCaps().standardDerivatives && this._bumpTexture && ds.e.ClearCoatBumpTextureEnabled && !us && !this._bumpTexture.isReady()) return !1;
            if (this._isTintEnabled && this._tintTexture && ds.e.ClearCoatTintTextureEnabled && !this._tintTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(ws, Gs) {
          this._isEnabled ? (ws.CLEARCOAT = !0, ws.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, ws.CLEARCOAT_REMAP_F0 = this._remapF0OnInterfaceChange, ws._areTexturesDirty && Gs.texturesEnabled && (this._texture && ds.e.ClearCoatTextureEnabled ? (0, sw.Q)(this._texture, ws, "CLEARCOAT_TEXTURE") : ws.CLEARCOAT_TEXTURE = !1, this._textureRoughness && ds.e.ClearCoatTextureEnabled ? (0, sw.Q)(this._textureRoughness, ws, "CLEARCOAT_TEXTURE_ROUGHNESS") : ws.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this._bumpTexture && ds.e.ClearCoatBumpTextureEnabled ? (0, sw.Q)(this._bumpTexture, ws, "CLEARCOAT_BUMP") : ws.CLEARCOAT_BUMP = !1, ws.CLEARCOAT_DEFAULTIOR = this._indexOfRefraction === ss._DefaultIndexOfRefraction, this._isTintEnabled ? (ws.CLEARCOAT_TINT = !0, this._tintTexture && ds.e.ClearCoatTintTextureEnabled ? ((0, sw.Q)(this._tintTexture, ws, "CLEARCOAT_TINT_TEXTURE"), ws.CLEARCOAT_TINT_GAMMATEXTURE = this._tintTexture.gammaSpace) : ws.CLEARCOAT_TINT_TEXTURE = !1) : (ws.CLEARCOAT_TINT = !1, ws.CLEARCOAT_TINT_TEXTURE = !1))) : (ws.CLEARCOAT = !1, ws.CLEARCOAT_TEXTURE = !1, ws.CLEARCOAT_TEXTURE_ROUGHNESS = !1, ws.CLEARCOAT_BUMP = !1, ws.CLEARCOAT_TINT = !1, ws.CLEARCOAT_TINT_TEXTURE = !1, ws.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, ws.CLEARCOAT_DEFAULTIOR = !1, ws.CLEARCOAT_TEXTUREDIRECTUV = 0, ws.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, ws.CLEARCOAT_BUMPDIRECTUV = 0, ws.CLEARCOAT_REMAP_F0 = !1, ws.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, ws.CLEARCOAT_TINT_GAMMATEXTURE = !1)
        }
        bindForSubMesh(ss, ws, Gs, us) {
          if (!this._isEnabled) return;
          const ns = us.materialDefines,
            cs = this._material.isFrozen,
            Es = this._material._disableBumpMap,
            Ks = this._material._invertNormalMapX,
            bs = this._material._invertNormalMapY;
          if (!ss.useUbo || !cs || !ss.isSync) {
            (this._texture || this._textureRoughness) && ds.e.ClearCoatTextureEnabled && (ss.updateFloat4("vClearCoatInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, sw.s)(this._texture, ss, "clearCoat"), this._textureRoughness && !ns.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, sw.s)(this._textureRoughness, ss, "clearCoatRoughness")), this._bumpTexture && Gs.getCaps().standardDerivatives && ds.e.ClearCoatTextureEnabled && !Es && (ss.updateFloat2("vClearCoatBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level), (0, sw.s)(this._bumpTexture, ss, "clearCoatBump"), ws._mirroredCameraPosition ? ss.updateFloat2("vClearCoatTangentSpaceParams", Ks ? 1 : -1, bs ? 1 : -1) : ss.updateFloat2("vClearCoatTangentSpaceParams", Ks ? -1 : 1, bs ? -1 : 1)), this._tintTexture && ds.e.ClearCoatTintTextureEnabled && (ss.updateFloat2("vClearCoatTintInfos", this._tintTexture.coordinatesIndex, this._tintTexture.level), (0, sw.s)(this._tintTexture, ss, "clearCoatTint")), ss.updateFloat2("vClearCoatParams", this.intensity, this.roughness);
            const us = 1 - this._indexOfRefraction,
              cs = 1 + this._indexOfRefraction,
              os = Math.pow(-us / cs, 2),
              Zs = 1 / this._indexOfRefraction;
            ss.updateFloat4("vClearCoatRefractionParams", os, Zs, us, cs), this._isTintEnabled && (ss.updateFloat4("vClearCoatTintParams", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintThickness)), ss.updateFloat("clearCoatColorAtDistance", Math.max(1e-5, this.tintColorAtDistance)))
          }
          ws.texturesEnabled && (this._texture && ds.e.ClearCoatTextureEnabled && ss.setTexture("clearCoatSampler", this._texture), this._textureRoughness && !ns.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && ds.e.ClearCoatTextureEnabled && ss.setTexture("clearCoatRoughnessSampler", this._textureRoughness), this._bumpTexture && Gs.getCaps().standardDerivatives && ds.e.ClearCoatBumpTextureEnabled && !Es && ss.setTexture("clearCoatBumpSampler", this._bumpTexture), this._isTintEnabled && this._tintTexture && ds.e.ClearCoatTintTextureEnabled && ss.setTexture("clearCoatTintSampler", this._tintTexture))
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
        addFallbacks(ss, ws, Gs) {
          return ss.CLEARCOAT_BUMP && ws.addFallback(Gs++, "CLEARCOAT_BUMP"), ss.CLEARCOAT_TINT && ws.addFallback(Gs++, "CLEARCOAT_TINT"), ss.CLEARCOAT && ws.addFallback(Gs++, "CLEARCOAT"), Gs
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
      }, ws = new WeakMap, Gs = new WeakMap, us = new WeakMap, ns = new WeakMap, cs = new WeakMap, Es = new WeakMap, Ks = new WeakMap, bs = new WeakMap, os = new WeakMap, (() => {
        const ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(ys[Symbol.metadata] ?? null) : void 0;
        Zs = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Us = [(0, zs.P)()], Ps = [(0, zs.P)()], xs = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], qs = [(0, zs.E)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], ks = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Qs = [(0, zs.E)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Ms = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], ls = [(0, zs.E)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Cs = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], ms = [(0, zs.s)()], gs = [(0, zs.P)()], rs = [(0, zs.P)()], Ds = [(0, zs.E)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], (0, Fs.f)(ss, null, Zs, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isEnabled" in ss,
            get: ss => ss.isEnabled,
            set: (ss, ws) => {
              ss.isEnabled = ws
            }
          },
          metadata: ws
        }, Os, Is), (0, Fs.f)(ss, null, xs, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: ss => "indexOfRefraction" in ss,
            get: ss => ss.indexOfRefraction,
            set: (ss, ws) => {
              ss.indexOfRefraction = ws
            }
          },
          metadata: ws
        }, hs, Ss), (0, Fs.f)(ss, null, qs, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ss => "texture" in ss,
            get: ss => ss.texture,
            set: (ss, ws) => {
              ss.texture = ws
            }
          },
          metadata: ws
        }, ts, Rs), (0, Fs.f)(ss, null, ks, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "useRoughnessFromMainTexture" in ss,
            get: ss => ss.useRoughnessFromMainTexture,
            set: (ss, ws) => {
              ss.useRoughnessFromMainTexture = ws
            }
          },
          metadata: ws
        }, Ws, Vs), (0, Fs.f)(ss, null, Qs, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: ss => "textureRoughness" in ss,
            get: ss => ss.textureRoughness,
            set: (ss, ws) => {
              ss.textureRoughness = ws
            }
          },
          metadata: ws
        }, Ls, vs), (0, Fs.f)(ss, null, Ms, {
          kind: "accessor",
          name: "remapF0OnInterfaceChange",
          static: !1,
          private: !1,
          access: {
            has: ss => "remapF0OnInterfaceChange" in ss,
            get: ss => ss.remapF0OnInterfaceChange,
            set: (ss, ws) => {
              ss.remapF0OnInterfaceChange = ws
            }
          },
          metadata: ws
        }, Ys, as), (0, Fs.f)(ss, null, ls, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "bumpTexture" in ss,
            get: ss => ss.bumpTexture,
            set: (ss, ws) => {
              ss.bumpTexture = ws
            }
          },
          metadata: ws
        }, Ns, Xs), (0, Fs.f)(ss, null, Cs, {
          kind: "accessor",
          name: "isTintEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isTintEnabled" in ss,
            get: ss => ss.isTintEnabled,
            set: (ss, ws) => {
              ss.isTintEnabled = ws
            }
          },
          metadata: ws
        }, As, is), (0, Fs.f)(ss, null, Ds, {
          kind: "accessor",
          name: "tintTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "tintTexture" in ss,
            get: ss => ss.tintTexture,
            set: (ss, ws) => {
              ss.tintTexture = ws
            }
          },
          metadata: ws
        }, jw, bw), (0, Fs.f)(null, null, Us, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "intensity" in ss,
            get: ss => ss.intensity,
            set: (ss, ws) => {
              ss.intensity = ws
            }
          },
          metadata: ws
        }, es, Bs), (0, Fs.f)(null, null, Ps, {
          kind: "field",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: ss => "roughness" in ss,
            get: ss => ss.roughness,
            set: (ss, ws) => {
              ss.roughness = ws
            }
          },
          metadata: ws
        }, Hs, Ts), (0, Fs.f)(null, null, ms, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "tintColor" in ss,
            get: ss => ss.tintColor,
            set: (ss, ws) => {
              ss.tintColor = ws
            }
          },
          metadata: ws
        }, Gw, uw), (0, Fs.f)(null, null, gs, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: ss => "tintColorAtDistance" in ss,
            get: ss => ss.tintColorAtDistance,
            set: (ss, ws) => {
              ss.tintColorAtDistance = ws
            }
          },
          metadata: ws
        }, nw, Ew), (0, Fs.f)(null, null, rs, {
          kind: "field",
          name: "tintThickness",
          static: !1,
          private: !1,
          access: {
            has: ss => "tintThickness" in ss,
            get: ss => ss.tintThickness,
            set: (ss, ws) => {
              ss.tintThickness = ws
            }
          },
          metadata: ws
        }, Jw, Kw), ws && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ws
        })
      })(), ss._DefaultIndexOfRefraction = 1.5, ss
    })();
    class uw extends Ls.d {
      constructor() {
        super(...arguments), this.IRIDESCENCE = !1, this.IRIDESCENCE_TEXTURE = !1, this.IRIDESCENCE_TEXTUREDIRECTUV = 0, this.IRIDESCENCE_THICKNESS_TEXTURE = !1, this.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0
      }
    }
    let nw = (() => {
      var ss, ws, Gs, us;
      let ns, cs, Es, Ks, bs, os, Zs, Us = ps.b,
        Ps = [],
        xs = [],
        qs = [],
        ks = [],
        Qs = [],
        Ms = [],
        ls = [],
        Cs = [],
        ms = [],
        gs = [],
        rs = [],
        Ds = [],
        ys = [],
        Os = [];
      return ss = class extends Us {
        get isEnabled() {
          return (0, Fs.b)(this, ws, "f")
        }
        set isEnabled(ss) {
          (0, Fs.e)(this, ws, ss, "f")
        }
        get texture() {
          return (0, Fs.b)(this, Gs, "f")
        }
        set texture(ss) {
          (0, Fs.e)(this, Gs, ss, "f")
        }
        get thicknessTexture() {
          return (0, Fs.b)(this, us, "f")
        }
        set thicknessTexture(ss) {
          (0, Fs.e)(this, us, ss, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(ns) {
          let cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(ns, "PBRIridescence", 110, new uw, cs), this._isEnabled = !1, ws.set(this, (0, Fs.g)(this, Ps, !1)), this.intensity = ((0, Fs.g)(this, xs), (0, Fs.g)(this, qs, 1)), this.minimumThickness = ((0, Fs.g)(this, ks), (0, Fs.g)(this, Qs, ss._DefaultMinimumThickness)), this.maximumThickness = ((0, Fs.g)(this, Ms), (0, Fs.g)(this, ls, ss._DefaultMaximumThickness)), this.indexOfRefraction = ((0, Fs.g)(this, Cs), (0, Fs.g)(this, ms, ss._DefaultIndexOfRefraction)), this._texture = ((0, Fs.g)(this, gs), null), Gs.set(this, (0, Fs.g)(this, rs, null)), this._thicknessTexture = ((0, Fs.g)(this, Ds), null), us.set(this, (0, Fs.g)(this, ys, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, Fs.g)(this, Os), this._internalMarkAllSubMeshesAsTexturesDirty = ns._dirtyCallbacks[1]
        }
        isReadyForSubMesh(ss, ws) {
          if (!this._isEnabled) return !0;
          if (ss._areTexturesDirty && ws.texturesEnabled) {
            if (this._texture && ds.e.IridescenceTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._thicknessTexture && ds.e.IridescenceTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(ss, ws) {
          this._isEnabled ? (ss.IRIDESCENCE = !0, ss._areTexturesDirty && ws.texturesEnabled && (this._texture && ds.e.IridescenceTextureEnabled ? (0, sw.Q)(this._texture, ss, "IRIDESCENCE_TEXTURE") : ss.IRIDESCENCE_TEXTURE = !1, this._thicknessTexture && ds.e.IridescenceTextureEnabled ? (0, sw.Q)(this._thicknessTexture, ss, "IRIDESCENCE_THICKNESS_TEXTURE") : ss.IRIDESCENCE_THICKNESS_TEXTURE = !1)) : (ss.IRIDESCENCE = !1, ss.IRIDESCENCE_TEXTURE = !1, ss.IRIDESCENCE_THICKNESS_TEXTURE = !1, ss.IRIDESCENCE_TEXTUREDIRECTUV = 0, ss.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0)
        }
        bindForSubMesh(ss, ws) {
          if (!this._isEnabled) return;
          const Gs = this._material.isFrozen;
          ss.useUbo && Gs && ss.isSync || ((this._texture || this._thicknessTexture) && ds.e.IridescenceTextureEnabled && (ss.updateFloat4("vIridescenceInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._thicknessTexture?.coordinatesIndex ?? 0, this._thicknessTexture?.level ?? 0), this._texture && (0, sw.s)(this._texture, ss, "iridescence"), this._thicknessTexture && (0, sw.s)(this._thicknessTexture, ss, "iridescenceThickness")), ss.updateFloat4("vIridescenceParams", this.intensity, this.indexOfRefraction, this.minimumThickness, this.maximumThickness)), ws.texturesEnabled && (this._texture && ds.e.IridescenceTextureEnabled && ss.setTexture("iridescenceSampler", this._texture), this._thicknessTexture && ds.e.IridescenceTextureEnabled && ss.setTexture("iridescenceThicknessSampler", this._thicknessTexture))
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
        addFallbacks(ss, ws, Gs) {
          return ss.IRIDESCENCE && ws.addFallback(Gs++, "IRIDESCENCE"), Gs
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
      }, ws = new WeakMap, Gs = new WeakMap, us = new WeakMap, (() => {
        const ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(Us[Symbol.metadata] ?? null) : void 0;
        ns = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], cs = [(0, zs.P)()], Es = [(0, zs.P)()], Ks = [(0, zs.P)()], bs = [(0, zs.P)()], os = [(0, zs.E)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Zs = [(0, zs.E)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], (0, Fs.f)(ss, null, ns, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isEnabled" in ss,
            get: ss => ss.isEnabled,
            set: (ss, ws) => {
              ss.isEnabled = ws
            }
          },
          metadata: ws
        }, Ps, xs), (0, Fs.f)(ss, null, os, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ss => "texture" in ss,
            get: ss => ss.texture,
            set: (ss, ws) => {
              ss.texture = ws
            }
          },
          metadata: ws
        }, rs, Ds), (0, Fs.f)(ss, null, Zs, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "thicknessTexture" in ss,
            get: ss => ss.thicknessTexture,
            set: (ss, ws) => {
              ss.thicknessTexture = ws
            }
          },
          metadata: ws
        }, ys, Os), (0, Fs.f)(null, null, cs, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "intensity" in ss,
            get: ss => ss.intensity,
            set: (ss, ws) => {
              ss.intensity = ws
            }
          },
          metadata: ws
        }, qs, ks), (0, Fs.f)(null, null, Es, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: ss => "minimumThickness" in ss,
            get: ss => ss.minimumThickness,
            set: (ss, ws) => {
              ss.minimumThickness = ws
            }
          },
          metadata: ws
        }, Qs, Ms), (0, Fs.f)(null, null, Ks, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: ss => "maximumThickness" in ss,
            get: ss => ss.maximumThickness,
            set: (ss, ws) => {
              ss.maximumThickness = ws
            }
          },
          metadata: ws
        }, ls, Cs), (0, Fs.f)(null, null, bs, {
          kind: "field",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: ss => "indexOfRefraction" in ss,
            get: ss => ss.indexOfRefraction,
            set: (ss, ws) => {
              ss.indexOfRefraction = ws
            }
          },
          metadata: ws
        }, ms, gs), ws && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ws
        })
      })(), ss._DefaultMinimumThickness = 100, ss._DefaultMaximumThickness = 400, ss._DefaultIndexOfRefraction = 1.3, ss
    })();
    class Ew extends Ls.d {
      constructor() {
        super(...arguments), this.ANISOTROPIC = !1, this.ANISOTROPIC_TEXTURE = !1, this.ANISOTROPIC_TEXTUREDIRECTUV = 0, this.ANISOTROPIC_LEGACY = !1, this.MAINUV1 = !1
      }
    }
    let Jw = (() => {
      var ss, ws, Gs, us;
      let ns, cs, Es, Ks, bs, os = ps.b,
        Zs = [],
        Us = [],
        Ps = [],
        xs = [],
        qs = [],
        ks = [],
        Qs = [],
        Ms = [],
        ls = [],
        Cs = [];
      return ss = class extends os {
        get isEnabled() {
          return (0, Fs.b)(this, ws, "f")
        }
        set isEnabled(ss) {
          (0, Fs.e)(this, ws, ss, "f")
        }
        set angle(ss) {
          this.direction.x = Math.cos(ss), this.direction.y = Math.sin(ss)
        }
        get angle() {
          return Math.atan2(this.direction.y, this.direction.x)
        }
        get texture() {
          return (0, Fs.b)(this, Gs, "f")
        }
        set texture(ss) {
          (0, Fs.e)(this, Gs, ss, "f")
        }
        get legacy() {
          return (0, Fs.b)(this, us, "f")
        }
        set legacy(ss) {
          (0, Fs.e)(this, us, ss, "f")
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
          let ns = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(ss, "PBRAnisotropic", 110, new Ew, ns), this._isEnabled = !1, ws.set(this, (0, Fs.g)(this, Zs, !1)), this.intensity = ((0, Fs.g)(this, Us), (0, Fs.g)(this, Ps, 1)), this.direction = ((0, Fs.g)(this, xs), (0, Fs.g)(this, qs, new Ws.m(1, 0))), this._texture = ((0, Fs.g)(this, ks), null), Gs.set(this, (0, Fs.g)(this, Qs, null)), this._legacy = ((0, Fs.g)(this, Ms), !1), us.set(this, (0, Fs.g)(this, ls, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, Fs.g)(this, Cs), this._internalMarkAllSubMeshesAsTexturesDirty = ss._dirtyCallbacks[1], this._internalMarkAllSubMeshesAsMiscDirty = ss._dirtyCallbacks[16]
        }
        isReadyForSubMesh(ss, ws) {
          return !this._isEnabled || !(ss._areTexturesDirty && ws.texturesEnabled && this._texture && ds.e.AnisotropicTextureEnabled && !this._texture.isReadyOrNotBlocking())
        }
        prepareDefinesBeforeAttributes(ss, ws, Gs) {
          this._isEnabled ? (ss.ANISOTROPIC = this._isEnabled, this._isEnabled && !Gs.isVerticesDataPresent(Vs.h.TangentKind) && (ss._needUVs = !0, ss.MAINUV1 = !0), ss._areTexturesDirty && ws.texturesEnabled && (this._texture && ds.e.AnisotropicTextureEnabled ? (0, sw.Q)(this._texture, ss, "ANISOTROPIC_TEXTURE") : ss.ANISOTROPIC_TEXTURE = !1), ss._areMiscDirty && (ss.ANISOTROPIC_LEGACY = this._legacy)) : (ss.ANISOTROPIC = !1, ss.ANISOTROPIC_TEXTURE = !1, ss.ANISOTROPIC_TEXTUREDIRECTUV = 0, ss.ANISOTROPIC_LEGACY = !1)
        }
        bindForSubMesh(ss, ws) {
          if (!this._isEnabled) return;
          const Gs = this._material.isFrozen;
          ss.useUbo && Gs && ss.isSync || (this._texture && ds.e.AnisotropicTextureEnabled && (ss.updateFloat2("vAnisotropyInfos", this._texture.coordinatesIndex, this._texture.level), (0, sw.s)(this._texture, ss, "anisotropy")), ss.updateFloat3("vAnisotropy", this.direction.x, this.direction.y, this.intensity)), ws.texturesEnabled && this._texture && ds.e.AnisotropicTextureEnabled && ss.setTexture("anisotropySampler", this._texture)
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
        addFallbacks(ss, ws, Gs) {
          return ss.ANISOTROPIC && ws.addFallback(Gs++, "ANISOTROPIC"), Gs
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
        parse(ss, ws, Gs) {
          super.parse(ss, ws, Gs), void 0 === ss.legacy && (this.legacy = !0)
        }
      }, ws = new WeakMap, Gs = new WeakMap, us = new WeakMap, (() => {
        const ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(os[Symbol.metadata] ?? null) : void 0;
        ns = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], cs = [(0, zs.P)()], Es = [(0, zs.H)()], Ks = [(0, zs.E)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], bs = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsMiscDirty")], (0, Fs.f)(ss, null, ns, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isEnabled" in ss,
            get: ss => ss.isEnabled,
            set: (ss, ws) => {
              ss.isEnabled = ws
            }
          },
          metadata: ws
        }, Zs, Us), (0, Fs.f)(ss, null, Ks, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ss => "texture" in ss,
            get: ss => ss.texture,
            set: (ss, ws) => {
              ss.texture = ws
            }
          },
          metadata: ws
        }, Qs, Ms), (0, Fs.f)(ss, null, bs, {
          kind: "accessor",
          name: "legacy",
          static: !1,
          private: !1,
          access: {
            has: ss => "legacy" in ss,
            get: ss => ss.legacy,
            set: (ss, ws) => {
              ss.legacy = ws
            }
          },
          metadata: ws
        }, ls, Cs), (0, Fs.f)(null, null, cs, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "intensity" in ss,
            get: ss => ss.intensity,
            set: (ss, ws) => {
              ss.intensity = ws
            }
          },
          metadata: ws
        }, Ps, xs), (0, Fs.f)(null, null, Es, {
          kind: "field",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: ss => "direction" in ss,
            get: ss => ss.direction,
            set: (ss, ws) => {
              ss.direction = ws
            }
          },
          metadata: ws
        }, qs, ks), ws && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ws
        })
      })(), ss
    })();
    class Kw extends Ls.d {
      constructor() {
        super(...arguments), this.SHEEN = !1, this.SHEEN_TEXTURE = !1, this.SHEEN_GAMMATEXTURE = !1, this.SHEEN_TEXTURE_ROUGHNESS = !1, this.SHEEN_TEXTUREDIRECTUV = 0, this.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0, this.SHEEN_LINKWITHALBEDO = !1, this.SHEEN_ROUGHNESS = !1, this.SHEEN_ALBEDOSCALING = !1, this.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1
      }
    }
    let jw = (() => {
      var ss, ws, Gs, us, ns, cs, Es, Ks;
      let bs, os, Zs, Us, Ps, xs, qs, ks, Qs, Ms = ps.b,
        ls = [],
        Cs = [],
        ms = [],
        gs = [],
        rs = [],
        Ds = [],
        ys = [],
        Os = [],
        Is = [],
        es = [],
        Bs = [],
        Hs = [],
        Ts = [],
        hs = [],
        Ss = [],
        ts = [],
        Rs = [],
        Ws = [];
      return ss = class extends Ms {
        get isEnabled() {
          return (0, Fs.b)(this, ws, "f")
        }
        set isEnabled(ss) {
          (0, Fs.e)(this, ws, ss, "f")
        }
        get linkSheenWithAlbedo() {
          return (0, Fs.b)(this, Gs, "f")
        }
        set linkSheenWithAlbedo(ss) {
          (0, Fs.e)(this, Gs, ss, "f")
        }
        get texture() {
          return (0, Fs.b)(this, us, "f")
        }
        set texture(ss) {
          (0, Fs.e)(this, us, ss, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, Fs.b)(this, ns, "f")
        }
        set useRoughnessFromMainTexture(ss) {
          (0, Fs.e)(this, ns, ss, "f")
        }
        get roughness() {
          return (0, Fs.b)(this, cs, "f")
        }
        set roughness(ss) {
          (0, Fs.e)(this, cs, ss, "f")
        }
        get textureRoughness() {
          return (0, Fs.b)(this, Es, "f")
        }
        set textureRoughness(ss) {
          (0, Fs.e)(this, Es, ss, "f")
        }
        get albedoScaling() {
          return (0, Fs.b)(this, Ks, "f")
        }
        set albedoScaling(ss) {
          (0, Fs.e)(this, Ks, ss, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(ss) {
          let bs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(ss, "Sheen", 120, new Kw, bs), this._isEnabled = !1, ws.set(this, (0, Fs.g)(this, ls, !1)), this._linkSheenWithAlbedo = ((0, Fs.g)(this, Cs), !1), Gs.set(this, (0, Fs.g)(this, ms, !1)), this.intensity = ((0, Fs.g)(this, gs), (0, Fs.g)(this, rs, 1)), this.color = ((0, Fs.g)(this, Ds), (0, Fs.g)(this, ys, fs.d.White())), this._texture = ((0, Fs.g)(this, Os), null), us.set(this, (0, Fs.g)(this, Is, null)), this._useRoughnessFromMainTexture = ((0, Fs.g)(this, es), !0), ns.set(this, (0, Fs.g)(this, Bs, !0)), this._roughness = ((0, Fs.g)(this, Hs), null), cs.set(this, (0, Fs.g)(this, Ts, null)), this._textureRoughness = ((0, Fs.g)(this, hs), null), Es.set(this, (0, Fs.g)(this, Ss, null)), this._albedoScaling = ((0, Fs.g)(this, ts), !1), Ks.set(this, (0, Fs.g)(this, Rs, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, Fs.g)(this, Ws), this._internalMarkAllSubMeshesAsTexturesDirty = ss._dirtyCallbacks[1]
        }
        isReadyForSubMesh(ss, ws) {
          if (!this._isEnabled) return !0;
          if (ss._areTexturesDirty && ws.texturesEnabled) {
            if (this._texture && ds.e.SheenTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && ds.e.SheenTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(ss, ws) {
          this._isEnabled ? (ss.SHEEN = !0, ss.SHEEN_LINKWITHALBEDO = this._linkSheenWithAlbedo, ss.SHEEN_ROUGHNESS = null !== this._roughness, ss.SHEEN_ALBEDOSCALING = this._albedoScaling, ss.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, ss._areTexturesDirty && ws.texturesEnabled && (this._texture && ds.e.SheenTextureEnabled ? ((0, sw.Q)(this._texture, ss, "SHEEN_TEXTURE"), ss.SHEEN_GAMMATEXTURE = this._texture.gammaSpace) : ss.SHEEN_TEXTURE = !1, this._textureRoughness && ds.e.SheenTextureEnabled ? (0, sw.Q)(this._textureRoughness, ss, "SHEEN_TEXTURE_ROUGHNESS") : ss.SHEEN_TEXTURE_ROUGHNESS = !1)) : (ss.SHEEN = !1, ss.SHEEN_TEXTURE = !1, ss.SHEEN_TEXTURE_ROUGHNESS = !1, ss.SHEEN_LINKWITHALBEDO = !1, ss.SHEEN_ROUGHNESS = !1, ss.SHEEN_ALBEDOSCALING = !1, ss.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, ss.SHEEN_GAMMATEXTURE = !1, ss.SHEEN_TEXTUREDIRECTUV = 0, ss.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0)
        }
        bindForSubMesh(ss, ws, Gs, us) {
          if (!this._isEnabled) return;
          const ns = us.materialDefines,
            cs = this._material.isFrozen;
          ss.useUbo && cs && ss.isSync || ((this._texture || this._textureRoughness) && ds.e.SheenTextureEnabled && (ss.updateFloat4("vSheenInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, sw.s)(this._texture, ss, "sheen"), this._textureRoughness && !ns.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, sw.s)(this._textureRoughness, ss, "sheenRoughness")), ss.updateFloat4("vSheenColor", this.color.r, this.color.g, this.color.b, this.intensity), null !== this._roughness && ss.updateFloat("vSheenRoughness", this._roughness)), ws.texturesEnabled && (this._texture && ds.e.SheenTextureEnabled && ss.setTexture("sheenSampler", this._texture), this._textureRoughness && !ns.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && ds.e.SheenTextureEnabled && ss.setTexture("sheenRoughnessSampler", this._textureRoughness))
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
        addFallbacks(ss, ws, Gs) {
          return ss.SHEEN && ws.addFallback(Gs++, "SHEEN"), Gs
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
      }, ws = new WeakMap, Gs = new WeakMap, us = new WeakMap, ns = new WeakMap, cs = new WeakMap, Es = new WeakMap, Ks = new WeakMap, (() => {
        const ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ms[Symbol.metadata] ?? null) : void 0;
        bs = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], os = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Zs = [(0, zs.P)()], Us = [(0, zs.s)()], Ps = [(0, zs.E)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], xs = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], qs = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], ks = [(0, zs.E)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Qs = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], (0, Fs.f)(ss, null, bs, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isEnabled" in ss,
            get: ss => ss.isEnabled,
            set: (ss, ws) => {
              ss.isEnabled = ws
            }
          },
          metadata: ws
        }, ls, Cs), (0, Fs.f)(ss, null, os, {
          kind: "accessor",
          name: "linkSheenWithAlbedo",
          static: !1,
          private: !1,
          access: {
            has: ss => "linkSheenWithAlbedo" in ss,
            get: ss => ss.linkSheenWithAlbedo,
            set: (ss, ws) => {
              ss.linkSheenWithAlbedo = ws
            }
          },
          metadata: ws
        }, ms, gs), (0, Fs.f)(ss, null, Ps, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ss => "texture" in ss,
            get: ss => ss.texture,
            set: (ss, ws) => {
              ss.texture = ws
            }
          },
          metadata: ws
        }, Is, es), (0, Fs.f)(ss, null, xs, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "useRoughnessFromMainTexture" in ss,
            get: ss => ss.useRoughnessFromMainTexture,
            set: (ss, ws) => {
              ss.useRoughnessFromMainTexture = ws
            }
          },
          metadata: ws
        }, Bs, Hs), (0, Fs.f)(ss, null, qs, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: ss => "roughness" in ss,
            get: ss => ss.roughness,
            set: (ss, ws) => {
              ss.roughness = ws
            }
          },
          metadata: ws
        }, Ts, hs), (0, Fs.f)(ss, null, ks, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: ss => "textureRoughness" in ss,
            get: ss => ss.textureRoughness,
            set: (ss, ws) => {
              ss.textureRoughness = ws
            }
          },
          metadata: ws
        }, Ss, ts), (0, Fs.f)(ss, null, Qs, {
          kind: "accessor",
          name: "albedoScaling",
          static: !1,
          private: !1,
          access: {
            has: ss => "albedoScaling" in ss,
            get: ss => ss.albedoScaling,
            set: (ss, ws) => {
              ss.albedoScaling = ws
            }
          },
          metadata: ws
        }, Rs, Ws), (0, Fs.f)(null, null, Zs, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "intensity" in ss,
            get: ss => ss.intensity,
            set: (ss, ws) => {
              ss.intensity = ws
            }
          },
          metadata: ws
        }, rs, Ds), (0, Fs.f)(null, null, Us, {
          kind: "field",
          name: "color",
          static: !1,
          private: !1,
          access: {
            has: ss => "color" in ss,
            get: ss => ss.color,
            set: (ss, ws) => {
              ss.color = ws
            }
          },
          metadata: ws
        }, ys, Os), ws && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ws
        })
      })(), ss
    })();
    class bw extends Ls.d {
      constructor() {
        super(...arguments), this.SUBSURFACE = !1, this.SS_REFRACTION = !1, this.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_TRANSLUCENCY = !1, this.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_SCATTERING = !1, this.SS_DISPERSION = !1, this.SS_THICKNESSANDMASK_TEXTURE = !1, this.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, this.SS_HAS_THICKNESS = !1, this.SS_REFRACTIONINTENSITY_TEXTURE = !1, this.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, this.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, this.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, this.SS_REFRACTIONMAP_3D = !1, this.SS_REFRACTIONMAP_OPPOSITEZ = !1, this.SS_LODINREFRACTIONALPHA = !1, this.SS_GAMMAREFRACTION = !1, this.SS_RGBDREFRACTION = !1, this.SS_LINEARSPECULARREFRACTION = !1, this.SS_LINKREFRACTIONTOTRANSPARENCY = !1, this.SS_ALBEDOFORREFRACTIONTINT = !1, this.SS_ALBEDOFORTRANSLUCENCYTINT = !1, this.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.SS_USE_THICKNESS_AS_DEPTH = !1, this.SS_USE_GLTF_TEXTURES = !1, this.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1, this.SS_TRANSLUCENCY_LEGACY = !1
      }
    }
    let ow = (() => {
      var ss, ws, Gs, us, ns, cs, Es, Ks, bs, os, Zs, Us, Ps, xs, qs, ks, Qs;
      let Ms, ls, Cs, ms, gs, rs, Ds, ys, Os, Is, es, Bs, Hs, Ts, hs, Ss, ts, Rs, Vs, Ls, vs, Ys, as, Ns, Xs, As, is, ww, Gw, uw, nw = ps.b,
        Ew = [],
        Jw = [],
        Kw = [],
        jw = [],
        ow = [],
        Zw = [],
        Uw = [],
        Pw = [],
        xw = [],
        qw = [],
        kw = [],
        Qw = [],
        Mw = [],
        lw = [],
        Cw = [],
        mw = [],
        gw = [],
        rw = [],
        Dw = [],
        yw = [],
        Fw = [],
        zw = [],
        Ow = [],
        Iw = [],
        ew = [],
        Bw = [],
        Hw = [],
        Tw = [],
        hw = [],
        Sw = [],
        tw = [],
        Rw = [],
        Ww = [],
        Vw = [],
        Lw = [],
        pw = [],
        vw = [],
        Yw = [],
        aw = [],
        fw = [],
        Nw = [],
        Xw = [],
        Aw = [],
        dw = [],
        iw = [],
        sG = [],
        wG = [],
        GG = [],
        uG = [],
        nG = [],
        cG = [],
        EG = [],
        JG = [],
        KG = [],
        jG = [],
        bG = [],
        oG = [],
        ZG = [],
        UG = [],
        PG = [];
      return ss = class extends nw {
        get isRefractionEnabled() {
          return (0, Fs.b)(this, ws, "f")
        }
        set isRefractionEnabled(ss) {
          (0, Fs.e)(this, ws, ss, "f")
        }
        get isTranslucencyEnabled() {
          return (0, Fs.b)(this, Gs, "f")
        }
        set isTranslucencyEnabled(ss) {
          (0, Fs.e)(this, Gs, ss, "f")
        }
        get isDispersionEnabled() {
          return (0, Fs.b)(this, us, "f")
        }
        set isDispersionEnabled(ss) {
          (0, Fs.e)(this, us, ss, "f")
        }
        get isScatteringEnabled() {
          return (0, Fs.b)(this, ns, "f")
        }
        set isScatteringEnabled(ss) {
          (0, Fs.e)(this, ns, ss, "f")
        }
        get scatteringDiffusionProfile() {
          return this._scene.subSurfaceConfiguration ? this._scene.subSurfaceConfiguration.ssDiffusionProfileColors[this._scatteringDiffusionProfileIndex] : null
        }
        set scatteringDiffusionProfile(ss) {
          this._scene.enableSubSurfaceForPrePass() && ss && (this._scatteringDiffusionProfileIndex = this._scene.subSurfaceConfiguration.addDiffusionProfile(ss))
        }
        get useAlbedoToTintRefraction() {
          return (0, Fs.b)(this, cs, "f")
        }
        set useAlbedoToTintRefraction(ss) {
          (0, Fs.e)(this, cs, ss, "f")
        }
        get useAlbedoToTintTranslucency() {
          return (0, Fs.b)(this, Es, "f")
        }
        set useAlbedoToTintTranslucency(ss) {
          (0, Fs.e)(this, Es, ss, "f")
        }
        get thicknessTexture() {
          return (0, Fs.b)(this, Ks, "f")
        }
        set thicknessTexture(ss) {
          (0, Fs.e)(this, Ks, ss, "f")
        }
        get refractionTexture() {
          return (0, Fs.b)(this, bs, "f")
        }
        set refractionTexture(ss) {
          (0, Fs.e)(this, bs, ss, "f")
        }
        get indexOfRefraction() {
          return (0, Fs.b)(this, os, "f")
        }
        set indexOfRefraction(ss) {
          (0, Fs.e)(this, os, ss, "f")
        }
        get volumeIndexOfRefraction() {
          return this._volumeIndexOfRefraction >= 1 ? this._volumeIndexOfRefraction : this._indexOfRefraction
        }
        set volumeIndexOfRefraction(ss) {
          const ws = ss >= 1 ? ss : -1;
          this._volumeIndexOfRefraction !== ws && (this._volumeIndexOfRefraction = ws, this._markAllSubMeshesAsTexturesDirty())
        }
        get invertRefractionY() {
          return (0, Fs.b)(this, Zs, "f")
        }
        set invertRefractionY(ss) {
          (0, Fs.e)(this, Zs, ss, "f")
        }
        get linkRefractionWithTransparency() {
          return (0, Fs.b)(this, Us, "f")
        }
        set linkRefractionWithTransparency(ss) {
          (0, Fs.e)(this, Us, ss, "f")
        }
        get useMaskFromThicknessTexture() {
          return (0, Fs.b)(this, Ps, "f")
        }
        set useMaskFromThicknessTexture(ss) {
          (0, Fs.e)(this, Ps, ss, "f")
        }
        get refractionIntensityTexture() {
          return (0, Fs.b)(this, xs, "f")
        }
        set refractionIntensityTexture(ss) {
          (0, Fs.e)(this, xs, ss, "f")
        }
        get translucencyIntensityTexture() {
          return (0, Fs.b)(this, qs, "f")
        }
        set translucencyIntensityTexture(ss) {
          (0, Fs.e)(this, qs, ss, "f")
        }
        get translucencyColorTexture() {
          return (0, Fs.b)(this, ks, "f")
        }
        set translucencyColorTexture(ss) {
          (0, Fs.e)(this, ks, ss, "f")
        }
        get useGltfStyleTextures() {
          return (0, Fs.b)(this, Qs, "f")
        }
        set useGltfStyleTextures(ss) {
          (0, Fs.e)(this, Qs, ss, "f")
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
          let ls = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(Ms, "PBRSubSurface", 130, new bw, ls), this._isRefractionEnabled = !1, ws.set(this, (0, Fs.g)(this, Ew, !1)), this._isTranslucencyEnabled = ((0, Fs.g)(this, Jw), !1), Gs.set(this, (0, Fs.g)(this, Kw, !1)), this._isDispersionEnabled = ((0, Fs.g)(this, jw), !1), us.set(this, (0, Fs.g)(this, ow, !1)), this._isScatteringEnabled = ((0, Fs.g)(this, Zw), !1), ns.set(this, (0, Fs.g)(this, Uw, !1)), this._scatteringDiffusionProfileIndex = ((0, Fs.g)(this, Pw), (0, Fs.g)(this, xw, 0)), this.refractionIntensity = ((0, Fs.g)(this, qw), (0, Fs.g)(this, kw, 1)), this.translucencyIntensity = ((0, Fs.g)(this, Qw), (0, Fs.g)(this, Mw, 1)), this._useAlbedoToTintRefraction = ((0, Fs.g)(this, lw), !1), cs.set(this, (0, Fs.g)(this, Cw, !1)), this._useAlbedoToTintTranslucency = ((0, Fs.g)(this, mw), !1), Es.set(this, (0, Fs.g)(this, gw, !1)), this._thicknessTexture = ((0, Fs.g)(this, rw), null), Ks.set(this, (0, Fs.g)(this, Dw, null)), this._refractionTexture = ((0, Fs.g)(this, yw), null), bs.set(this, (0, Fs.g)(this, Fw, null)), this._indexOfRefraction = ((0, Fs.g)(this, zw), 1.5), os.set(this, (0, Fs.g)(this, Ow, 1.5)), this._volumeIndexOfRefraction = ((0, Fs.g)(this, Iw), (0, Fs.g)(this, ew, -1)), this._invertRefractionY = ((0, Fs.g)(this, Bw), !1), Zs.set(this, (0, Fs.g)(this, Hw, !1)), this._linkRefractionWithTransparency = ((0, Fs.g)(this, Tw), !1), Us.set(this, (0, Fs.g)(this, hw, !1)), this.minimumThickness = ((0, Fs.g)(this, Sw), (0, Fs.g)(this, tw, 0)), this.maximumThickness = ((0, Fs.g)(this, Rw), (0, Fs.g)(this, Ww, 1)), this.useThicknessAsDepth = ((0, Fs.g)(this, Vw), (0, Fs.g)(this, Lw, !1)), this.tintColor = ((0, Fs.g)(this, pw), (0, Fs.g)(this, vw, fs.d.White())), this.tintColorAtDistance = ((0, Fs.g)(this, Yw), (0, Fs.g)(this, aw, 1)), this.dispersion = ((0, Fs.g)(this, fw), (0, Fs.g)(this, Nw, 0)), this.diffusionDistance = ((0, Fs.g)(this, Xw), (0, Fs.g)(this, Aw, fs.d.White())), this._useMaskFromThicknessTexture = ((0, Fs.g)(this, dw), !1), Ps.set(this, (0, Fs.g)(this, iw, !1)), this._refractionIntensityTexture = ((0, Fs.g)(this, sG), null), xs.set(this, (0, Fs.g)(this, wG, null)), this._translucencyIntensityTexture = ((0, Fs.g)(this, GG), null), qs.set(this, (0, Fs.g)(this, uG, null)), this.translucencyColor = ((0, Fs.g)(this, nG), (0, Fs.g)(this, cG, null)), this._translucencyColorTexture = ((0, Fs.g)(this, EG), null), ks.set(this, (0, Fs.g)(this, JG, null)), this._useGltfStyleTextures = ((0, Fs.g)(this, KG), !0), Qs.set(this, (0, Fs.g)(this, jG, !0)), this.applyAlbedoAfterSubSurface = ((0, Fs.g)(this, bG), (0, Fs.g)(this, oG, ss.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE)), this.legacyTranslucency = ((0, Fs.g)(this, ZG), (0, Fs.g)(this, UG, ss.DEFAULT_LEGACY_TRANSLUCENCY)), this._scene = (0, Fs.g)(this, PG), this._scene = Ms.RY(), this.registerForExtraEvents = !0, this._internalMarkAllSubMeshesAsTexturesDirty = Ms._dirtyCallbacks[1], this._internalMarkScenePrePassDirty = Ms._dirtyCallbacks[32]
        }
        isReadyForSubMesh(ss, ws) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return !0;
          if (ss._areTexturesDirty && ws.texturesEnabled) {
            if (this._thicknessTexture && ds.e.ThicknessTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1;
            if (this._refractionIntensityTexture && ds.e.RefractionIntensityTextureEnabled && !this._refractionIntensityTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyColorTexture && ds.e.TranslucencyColorTextureEnabled && !this._translucencyColorTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyIntensityTexture && ds.e.TranslucencyIntensityTextureEnabled && !this._translucencyIntensityTexture.isReadyOrNotBlocking()) return !1;
            const ss = this._getRefractionTexture(ws);
            if (ss && ds.e.RefractionTextureEnabled && !ss.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(ss, ws) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return ss.SUBSURFACE = !1, ss.SS_DISPERSION = !1, ss.SS_TRANSLUCENCY = !1, ss.SS_SCATTERING = !1, ss.SS_REFRACTION = !1, ss.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, ss.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, ss.SS_THICKNESSANDMASK_TEXTURE = !1, ss.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, ss.SS_HAS_THICKNESS = !1, ss.SS_REFRACTIONINTENSITY_TEXTURE = !1, ss.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, ss.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, ss.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, ss.SS_REFRACTIONMAP_3D = !1, ss.SS_REFRACTIONMAP_OPPOSITEZ = !1, ss.SS_LODINREFRACTIONALPHA = !1, ss.SS_GAMMAREFRACTION = !1, ss.SS_RGBDREFRACTION = !1, ss.SS_LINEARSPECULARREFRACTION = !1, ss.SS_LINKREFRACTIONTOTRANSPARENCY = !1, ss.SS_ALBEDOFORREFRACTIONTINT = !1, ss.SS_ALBEDOFORTRANSLUCENCYTINT = !1, ss.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, ss.SS_USE_THICKNESS_AS_DEPTH = !1, ss.SS_USE_GLTF_TEXTURES = !1, ss.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, ss.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, ss.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, void(ss.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1);
          if (ss._areTexturesDirty) {
            if (ss.SUBSURFACE = !0, ss.SS_DISPERSION = this._isDispersionEnabled, ss.SS_TRANSLUCENCY = this._isTranslucencyEnabled, ss.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, ss.SS_TRANSLUCENCY_LEGACY = this.legacyTranslucency, ss.SS_SCATTERING = this._isScatteringEnabled, ss.SS_THICKNESSANDMASK_TEXTURE = !1, ss.SS_REFRACTIONINTENSITY_TEXTURE = !1, ss.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, ss.SS_HAS_THICKNESS = !1, ss.SS_USE_GLTF_TEXTURES = !1, ss.SS_REFRACTION = !1, ss.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, ss.SS_REFRACTIONMAP_3D = !1, ss.SS_GAMMAREFRACTION = !1, ss.SS_RGBDREFRACTION = !1, ss.SS_LINEARSPECULARREFRACTION = !1, ss.SS_REFRACTIONMAP_OPPOSITEZ = !1, ss.SS_LODINREFRACTIONALPHA = !1, ss.SS_LINKREFRACTIONTOTRANSPARENCY = !1, ss.SS_ALBEDOFORREFRACTIONTINT = !1, ss.SS_ALBEDOFORTRANSLUCENCYTINT = !1, ss.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, ss.SS_USE_THICKNESS_AS_DEPTH = !1, ss.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, ss.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = this.applyAlbedoAfterSubSurface, ss._areTexturesDirty && ws.texturesEnabled && (this._thicknessTexture && ds.e.ThicknessTextureEnabled && (0, sw.Q)(this._thicknessTexture, ss, "SS_THICKNESSANDMASK_TEXTURE"), this._refractionIntensityTexture && ds.e.RefractionIntensityTextureEnabled && (0, sw.Q)(this._refractionIntensityTexture, ss, "SS_REFRACTIONINTENSITY_TEXTURE"), this._translucencyIntensityTexture && ds.e.TranslucencyIntensityTextureEnabled && (0, sw.Q)(this._translucencyIntensityTexture, ss, "SS_TRANSLUCENCYINTENSITY_TEXTURE"), this._translucencyColorTexture && ds.e.TranslucencyColorTextureEnabled && ((0, sw.Q)(this._translucencyColorTexture, ss, "SS_TRANSLUCENCYCOLOR_TEXTURE"), ss.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = this._translucencyColorTexture.gammaSpace)), ss.SS_HAS_THICKNESS = this.maximumThickness - this.minimumThickness !== 0, ss.SS_USE_GLTF_TEXTURES = this._useGltfStyleTextures, ss.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._refractionIntensityTexture, ss.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._translucencyIntensityTexture, this._isRefractionEnabled && ws.texturesEnabled) {
              const Gs = this._getRefractionTexture(ws);
              Gs && ds.e.RefractionTextureEnabled && (ss.SS_REFRACTION = !0, ss.SS_REFRACTIONMAP_3D = Gs.isCube, ss.SS_GAMMAREFRACTION = Gs.gammaSpace, ss.SS_RGBDREFRACTION = Gs.isRGBD, ss.SS_LINEARSPECULARREFRACTION = Gs.linearSpecularLOD, ss.SS_REFRACTIONMAP_OPPOSITEZ = this._scene.useRightHandedSystem && Gs.isCube ? !Gs.invertZ : Gs.invertZ, ss.SS_LODINREFRACTIONALPHA = Gs.lodLevelInAlpha, ss.SS_LINKREFRACTIONTOTRANSPARENCY = this._linkRefractionWithTransparency, ss.SS_ALBEDOFORREFRACTIONTINT = this._useAlbedoToTintRefraction, ss.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = Gs.isCube && Gs.boundingBoxSize, ss.SS_USE_THICKNESS_AS_DEPTH = this.useThicknessAsDepth)
            }
            this._isTranslucencyEnabled && (ss.SS_ALBEDOFORTRANSLUCENCYTINT = this._useAlbedoToTintTranslucency)
          }
        }
        hardBindForSubMesh(ss, ws, Gs, us) {
          if (this._isRefractionEnabled || this._isTranslucencyEnabled || this._isScatteringEnabled)
            if (0 === this.maximumThickness && 0 === this.minimumThickness) ss.updateFloat2("vThicknessParam", 0, 0);
            else {
              us.getRenderingMesh().getWorldMatrix().decompose(Ws.l.AP[0]);
              const ws = Math.max(Math.abs(Ws.l.AP[0].x), Math.abs(Ws.l.AP[0].y), Math.abs(Ws.l.AP[0].z));
              ss.updateFloat2("vThicknessParam", this.minimumThickness * ws, (this.maximumThickness - this.minimumThickness) * ws)
            }
        }
        bindForSubMesh(ss, ws, Gs, us) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return;
          const ns = us.materialDefines,
            cs = this._material.isFrozen,
            Es = this._material.realTimeFiltering,
            Ks = ns.LODBASEDMICROSFURACE,
            bs = this._getRefractionTexture(ws);
          if (!ss.useUbo || !cs || !ss.isSync) {
            if (this._thicknessTexture && ds.e.ThicknessTextureEnabled && (ss.updateFloat2("vThicknessInfos", this._thicknessTexture.coordinatesIndex, this._thicknessTexture.level), (0, sw.s)(this._thicknessTexture, ss, "thickness")), this._refractionIntensityTexture && ds.e.RefractionIntensityTextureEnabled && ns.SS_REFRACTIONINTENSITY_TEXTURE && (ss.updateFloat2("vRefractionIntensityInfos", this._refractionIntensityTexture.coordinatesIndex, this._refractionIntensityTexture.level), (0, sw.s)(this._refractionIntensityTexture, ss, "refractionIntensity")), this._translucencyColorTexture && ds.e.TranslucencyColorTextureEnabled && ns.SS_TRANSLUCENCYCOLOR_TEXTURE && (ss.updateFloat2("vTranslucencyColorInfos", this._translucencyColorTexture.coordinatesIndex, this._translucencyColorTexture.level), (0, sw.s)(this._translucencyColorTexture, ss, "translucencyColor")), this._translucencyIntensityTexture && ds.e.TranslucencyIntensityTextureEnabled && ns.SS_TRANSLUCENCYINTENSITY_TEXTURE && (ss.updateFloat2("vTranslucencyIntensityInfos", this._translucencyIntensityTexture.coordinatesIndex, this._translucencyIntensityTexture.level), (0, sw.s)(this._translucencyIntensityTexture, ss, "translucencyIntensity")), bs && ds.e.RefractionTextureEnabled) {
              ss.kus("refractionMatrix", bs.getRefractionTextureMatrix());
              let ws = 1;
              bs.isCube || bs.depth && (ws = bs.depth);
              const Gs = bs.getSize().width,
                us = this.volumeIndexOfRefraction;
              if (ss.updateFloat4("vRefractionInfos", bs.level, 1 / us, ws, this._invertRefractionY ? -1 : 1), ss.updateFloat4("vRefractionMicrosurfaceInfos", Gs, bs.lodGenerationScale, bs.lodGenerationOffset, 1 / this.indexOfRefraction), Es && ss.updateFloat2("vRefractionFilteringInfo", Gs, Math.log2(Gs)), bs.boundingBoxSize) {
                const ws = bs;
                ss.updateVector3("vRefractionPosition", ws.boundingBoxPosition), ss.updateVector3("vRefractionSize", ws.boundingBoxSize)
              }
            }
            this._isScatteringEnabled && ss.updateFloat("scatteringDiffusionProfile", this._scatteringDiffusionProfileIndex), ss.updateColor3("vDiffusionDistance", this.diffusionDistance), ss.updateFloat4("vTintColor", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintColorAtDistance)), ss.updateColor4("vTranslucencyColor", this.translucencyColor ?? this.tintColor, 0), ss.updateFloat3("vSubSurfaceIntensity", this.refractionIntensity, this.translucencyIntensity, 0), ss.updateFloat("dispersion", this.dispersion)
          }
          ws.texturesEnabled && (this._thicknessTexture && ds.e.ThicknessTextureEnabled && ss.setTexture("thicknessSampler", this._thicknessTexture), this._refractionIntensityTexture && ds.e.RefractionIntensityTextureEnabled && ns.SS_REFRACTIONINTENSITY_TEXTURE && ss.setTexture("refractionIntensitySampler", this._refractionIntensityTexture), this._translucencyIntensityTexture && ds.e.TranslucencyIntensityTextureEnabled && ns.SS_TRANSLUCENCYINTENSITY_TEXTURE && ss.setTexture("translucencyIntensitySampler", this._translucencyIntensityTexture), this._translucencyColorTexture && ds.e.TranslucencyColorTextureEnabled && ns.SS_TRANSLUCENCYCOLOR_TEXTURE && ss.setTexture("translucencyColorSampler", this._translucencyColorTexture), bs && ds.e.RefractionTextureEnabled && (Ks ? ss.setTexture("refractionSampler", bs) : (ss.setTexture("refractionSampler", bs._lodTextureMid || bs), ss.setTexture("refractionSamplerLow", bs._lodTextureLow || bs), ss.setTexture("refractionSamplerHigh", bs._lodTextureHigh || bs))))
        }
        _getRefractionTexture(ss) {
          return this._refractionTexture ? this._refractionTexture : this._isRefractionEnabled ? ss.environmentTexture : null
        }
        get disableAlphaBlending() {
          return this._isRefractionEnabled && this._linkRefractionWithTransparency
        }
        fillRenderTargetTextures(ss) {
          ds.e.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && ss.push(this._refractionTexture)
        }
        hasTexture(ss) {
          return this._thicknessTexture === ss || (this._refractionTexture === ss || (this._refractionIntensityTexture === ss || (this._translucencyIntensityTexture === ss || this._translucencyColorTexture === ss)))
        }
        hasRenderTargetTextures() {
          return !!(ds.e.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget)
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
        addFallbacks(ss, ws, Gs) {
          return ss.SS_SCATTERING && ws.addFallback(Gs++, "SS_SCATTERING"), ss.SS_TRANSLUCENCY && ws.addFallback(Gs++, "SS_TRANSLUCENCY"), Gs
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
      }, ws = new WeakMap, Gs = new WeakMap, us = new WeakMap, ns = new WeakMap, cs = new WeakMap, Es = new WeakMap, Ks = new WeakMap, bs = new WeakMap, os = new WeakMap, Zs = new WeakMap, Us = new WeakMap, Ps = new WeakMap, xs = new WeakMap, qs = new WeakMap, ks = new WeakMap, Qs = new WeakMap, (() => {
        const ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(nw[Symbol.metadata] ?? null) : void 0;
        Ms = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], ls = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Cs = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], ms = [(0, zs.P)(), (0, zs.i)("_markScenePrePassDirty")], gs = [(0, zs.P)()], rs = [(0, zs.P)()], Ds = [(0, zs.P)()], ys = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Os = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Is = [(0, zs.E)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], es = [(0, zs.E)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Bs = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Hs = [(0, zs.P)()], Ts = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], hs = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Ss = [(0, zs.P)()], ts = [(0, zs.P)()], Rs = [(0, zs.P)()], Vs = [(0, zs.s)()], Ls = [(0, zs.P)()], vs = [(0, zs.P)()], Ys = [(0, zs.s)()], as = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Ns = [(0, zs.E)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Xs = [(0, zs.E)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], As = [(0, zs.s)()], is = [(0, zs.E)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], ww = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Gw = [(0, zs.P)()], uw = [(0, zs.P)()], (0, Fs.f)(ss, null, Ms, {
          kind: "accessor",
          name: "isRefractionEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isRefractionEnabled" in ss,
            get: ss => ss.isRefractionEnabled,
            set: (ss, ws) => {
              ss.isRefractionEnabled = ws
            }
          },
          metadata: ws
        }, Ew, Jw), (0, Fs.f)(ss, null, ls, {
          kind: "accessor",
          name: "isTranslucencyEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isTranslucencyEnabled" in ss,
            get: ss => ss.isTranslucencyEnabled,
            set: (ss, ws) => {
              ss.isTranslucencyEnabled = ws
            }
          },
          metadata: ws
        }, Kw, jw), (0, Fs.f)(ss, null, Cs, {
          kind: "accessor",
          name: "isDispersionEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isDispersionEnabled" in ss,
            get: ss => ss.isDispersionEnabled,
            set: (ss, ws) => {
              ss.isDispersionEnabled = ws
            }
          },
          metadata: ws
        }, ow, Zw), (0, Fs.f)(ss, null, ms, {
          kind: "accessor",
          name: "isScatteringEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isScatteringEnabled" in ss,
            get: ss => ss.isScatteringEnabled,
            set: (ss, ws) => {
              ss.isScatteringEnabled = ws
            }
          },
          metadata: ws
        }, Uw, Pw), (0, Fs.f)(ss, null, ys, {
          kind: "accessor",
          name: "useAlbedoToTintRefraction",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAlbedoToTintRefraction" in ss,
            get: ss => ss.useAlbedoToTintRefraction,
            set: (ss, ws) => {
              ss.useAlbedoToTintRefraction = ws
            }
          },
          metadata: ws
        }, Cw, mw), (0, Fs.f)(ss, null, Os, {
          kind: "accessor",
          name: "useAlbedoToTintTranslucency",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAlbedoToTintTranslucency" in ss,
            get: ss => ss.useAlbedoToTintTranslucency,
            set: (ss, ws) => {
              ss.useAlbedoToTintTranslucency = ws
            }
          },
          metadata: ws
        }, gw, rw), (0, Fs.f)(ss, null, Is, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "thicknessTexture" in ss,
            get: ss => ss.thicknessTexture,
            set: (ss, ws) => {
              ss.thicknessTexture = ws
            }
          },
          metadata: ws
        }, Dw, yw), (0, Fs.f)(ss, null, es, {
          kind: "accessor",
          name: "refractionTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "refractionTexture" in ss,
            get: ss => ss.refractionTexture,
            set: (ss, ws) => {
              ss.refractionTexture = ws
            }
          },
          metadata: ws
        }, Fw, zw), (0, Fs.f)(ss, null, Bs, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: ss => "indexOfRefraction" in ss,
            get: ss => ss.indexOfRefraction,
            set: (ss, ws) => {
              ss.indexOfRefraction = ws
            }
          },
          metadata: ws
        }, Ow, Iw), (0, Fs.f)(ss, null, Ts, {
          kind: "accessor",
          name: "invertRefractionY",
          static: !1,
          private: !1,
          access: {
            has: ss => "invertRefractionY" in ss,
            get: ss => ss.invertRefractionY,
            set: (ss, ws) => {
              ss.invertRefractionY = ws
            }
          },
          metadata: ws
        }, Hw, Tw), (0, Fs.f)(ss, null, hs, {
          kind: "accessor",
          name: "linkRefractionWithTransparency",
          static: !1,
          private: !1,
          access: {
            has: ss => "linkRefractionWithTransparency" in ss,
            get: ss => ss.linkRefractionWithTransparency,
            set: (ss, ws) => {
              ss.linkRefractionWithTransparency = ws
            }
          },
          metadata: ws
        }, hw, Sw), (0, Fs.f)(ss, null, as, {
          kind: "accessor",
          name: "useMaskFromThicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "useMaskFromThicknessTexture" in ss,
            get: ss => ss.useMaskFromThicknessTexture,
            set: (ss, ws) => {
              ss.useMaskFromThicknessTexture = ws
            }
          },
          metadata: ws
        }, iw, sG), (0, Fs.f)(ss, null, Ns, {
          kind: "accessor",
          name: "refractionIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "refractionIntensityTexture" in ss,
            get: ss => ss.refractionIntensityTexture,
            set: (ss, ws) => {
              ss.refractionIntensityTexture = ws
            }
          },
          metadata: ws
        }, wG, GG), (0, Fs.f)(ss, null, Xs, {
          kind: "accessor",
          name: "translucencyIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "translucencyIntensityTexture" in ss,
            get: ss => ss.translucencyIntensityTexture,
            set: (ss, ws) => {
              ss.translucencyIntensityTexture = ws
            }
          },
          metadata: ws
        }, uG, nG), (0, Fs.f)(ss, null, is, {
          kind: "accessor",
          name: "translucencyColorTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "translucencyColorTexture" in ss,
            get: ss => ss.translucencyColorTexture,
            set: (ss, ws) => {
              ss.translucencyColorTexture = ws
            }
          },
          metadata: ws
        }, JG, KG), (0, Fs.f)(ss, null, ww, {
          kind: "accessor",
          name: "useGltfStyleTextures",
          static: !1,
          private: !1,
          access: {
            has: ss => "useGltfStyleTextures" in ss,
            get: ss => ss.useGltfStyleTextures,
            set: (ss, ws) => {
              ss.useGltfStyleTextures = ws
            }
          },
          metadata: ws
        }, jG, bG), (0, Fs.f)(null, null, gs, {
          kind: "field",
          name: "_scatteringDiffusionProfileIndex",
          static: !1,
          private: !1,
          access: {
            has: ss => "_scatteringDiffusionProfileIndex" in ss,
            get: ss => ss._scatteringDiffusionProfileIndex,
            set: (ss, ws) => {
              ss._scatteringDiffusionProfileIndex = ws
            }
          },
          metadata: ws
        }, xw, qw), (0, Fs.f)(null, null, rs, {
          kind: "field",
          name: "refractionIntensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "refractionIntensity" in ss,
            get: ss => ss.refractionIntensity,
            set: (ss, ws) => {
              ss.refractionIntensity = ws
            }
          },
          metadata: ws
        }, kw, Qw), (0, Fs.f)(null, null, Ds, {
          kind: "field",
          name: "translucencyIntensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "translucencyIntensity" in ss,
            get: ss => ss.translucencyIntensity,
            set: (ss, ws) => {
              ss.translucencyIntensity = ws
            }
          },
          metadata: ws
        }, Mw, lw), (0, Fs.f)(null, null, Hs, {
          kind: "field",
          name: "_volumeIndexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: ss => "_volumeIndexOfRefraction" in ss,
            get: ss => ss._volumeIndexOfRefraction,
            set: (ss, ws) => {
              ss._volumeIndexOfRefraction = ws
            }
          },
          metadata: ws
        }, ew, Bw), (0, Fs.f)(null, null, Ss, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: ss => "minimumThickness" in ss,
            get: ss => ss.minimumThickness,
            set: (ss, ws) => {
              ss.minimumThickness = ws
            }
          },
          metadata: ws
        }, tw, Rw), (0, Fs.f)(null, null, ts, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: ss => "maximumThickness" in ss,
            get: ss => ss.maximumThickness,
            set: (ss, ws) => {
              ss.maximumThickness = ws
            }
          },
          metadata: ws
        }, Ww, Vw), (0, Fs.f)(null, null, Rs, {
          kind: "field",
          name: "useThicknessAsDepth",
          static: !1,
          private: !1,
          access: {
            has: ss => "useThicknessAsDepth" in ss,
            get: ss => ss.useThicknessAsDepth,
            set: (ss, ws) => {
              ss.useThicknessAsDepth = ws
            }
          },
          metadata: ws
        }, Lw, pw), (0, Fs.f)(null, null, Vs, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "tintColor" in ss,
            get: ss => ss.tintColor,
            set: (ss, ws) => {
              ss.tintColor = ws
            }
          },
          metadata: ws
        }, vw, Yw), (0, Fs.f)(null, null, Ls, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: ss => "tintColorAtDistance" in ss,
            get: ss => ss.tintColorAtDistance,
            set: (ss, ws) => {
              ss.tintColorAtDistance = ws
            }
          },
          metadata: ws
        }, aw, fw), (0, Fs.f)(null, null, vs, {
          kind: "field",
          name: "dispersion",
          static: !1,
          private: !1,
          access: {
            has: ss => "dispersion" in ss,
            get: ss => ss.dispersion,
            set: (ss, ws) => {
              ss.dispersion = ws
            }
          },
          metadata: ws
        }, Nw, Xw), (0, Fs.f)(null, null, Ys, {
          kind: "field",
          name: "diffusionDistance",
          static: !1,
          private: !1,
          access: {
            has: ss => "diffusionDistance" in ss,
            get: ss => ss.diffusionDistance,
            set: (ss, ws) => {
              ss.diffusionDistance = ws
            }
          },
          metadata: ws
        }, Aw, dw), (0, Fs.f)(null, null, As, {
          kind: "field",
          name: "translucencyColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "translucencyColor" in ss,
            get: ss => ss.translucencyColor,
            set: (ss, ws) => {
              ss.translucencyColor = ws
            }
          },
          metadata: ws
        }, cG, EG), (0, Fs.f)(null, null, Gw, {
          kind: "field",
          name: "applyAlbedoAfterSubSurface",
          static: !1,
          private: !1,
          access: {
            has: ss => "applyAlbedoAfterSubSurface" in ss,
            get: ss => ss.applyAlbedoAfterSubSurface,
            set: (ss, ws) => {
              ss.applyAlbedoAfterSubSurface = ws
            }
          },
          metadata: ws
        }, oG, ZG), (0, Fs.f)(null, null, uw, {
          kind: "field",
          name: "legacyTranslucency",
          static: !1,
          private: !1,
          access: {
            has: ss => "legacyTranslucency" in ss,
            get: ss => ss.legacyTranslucency,
            set: (ss, ws) => {
              ss.legacyTranslucency = ws
            }
          },
          metadata: ws
        }, UG, PG), ws && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ws
        })
      })(), ss.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE = !1, ss.DEFAULT_LEGACY_TRANSLUCENCY = !1, ss
    })();
    var Zw = Gs(44861),
      Uw = Gs(44839),
      Pw = Gs(44874),
      xw = Gs(44880),
      qw = Gs(44882),
      kw = Gs(44888),
      Qw = Gs(44890),
      Mw = Gs(44899),
      lw = Gs(44391);
    const Cw = {
      effect: null,
      subMesh: null
    };
    class mw extends((0, Qw.e)((0, kw.d)(Ls.d))) {}
    class gw extends((0, Ns.h)(mw)) {
      constructor(ss) {
        super(ss), this.PBR = !0, this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.ALBEDO = !1, this.GAMMAALBEDO = !1, this.ALBEDODIRECTUV = 0, this.VERTEXCOLOR = !1, this.BASE_WEIGHT = !1, this.BASE_WEIGHTDIRECTUV = 0, this.BASE_DIFFUSE_ROUGHNESS = !1, this.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.AMBIENTINGRAYSCALE = !1, this.OPACITY = !1, this.VERTEXALPHA = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHAFROMALBEDO = !1, this.ALPHATESTVALUE = "0.5", this.SPECULAROVERALPHA = !1, this.RADIANCEOVERALPHA = !1, this.ALPHAFRESNEL = !1, this.LINEARALPHAFRESNEL = !1, this.PREMULTIPLYALPHA = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.GAMMAEMISSIVE = !1, this.REFLECTIVITY = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.MICROSURFACEFROMREFLECTIVITYMAP = !1, this.MICROSURFACEAUTOMATIC = !1, this.LODBASEDMICROSFURACE = !1, this.MICROSURFACEMAP = !1, this.MICROSURFACEMAPDIRECTUV = 0, this.METALLICWORKFLOW = !1, this.ROUGHNESSSTOREINMETALMAPALPHA = !1, this.ROUGHNESSSTOREINMETALMAPGREEN = !1, this.METALLNESSSTOREINMETALMAPBLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.METALLIC_REFLECTANCE = !1, this.METALLIC_REFLECTANCE_GAMMA = !1, this.METALLIC_REFLECTANCEDIRECTUV = 0, this.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = !1, this.REFLECTANCE = !1, this.REFLECTANCE_GAMMA = !1, this.REFLECTANCEDIRECTUV = 0, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.NORMAL = !1, this.TANGENT = !1, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.USELIGHTMAPASSHADOWMAP = !1, this.GAMMALIGHTMAP = !1, this.RGBDLIGHTMAP = !1, this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1, this.LINEARSPECULARREFLECTION = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.PBR = !0, this.NORMALXYSCALE = !0
      }
    }
    class rw extends((0, Mw.c)(As.d)) {}
    let Dw = (() => {
      var ss, ws;
      let us, ns = rw,
        Es = [],
        Ks = [];
      return ss = class extends ns {
        get realTimeFiltering() {
          return this._realTimeFiltering
        }
        set realTimeFiltering(ss) {
          this._realTimeFiltering = ss, this.hcs(1)
        }
        get realTimeFilteringQuality() {
          return this._realTimeFilteringQuality
        }
        set realTimeFilteringQuality(ss) {
          this._realTimeFilteringQuality = ss, this.hcs(1)
        }
        get canRenderToMRT() {
          return !0
        }
        get debugMode() {
          return (0, Fs.b)(this, ws, "f")
        }
        set debugMode(ss) {
          (0, Fs.e)(this, ws, ss, "f")
        }
        constructor(Gs, us) {
          super(Gs, us, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || ss.ForceGLSL), this._directIntensity = 1, this._emissiveIntensity = 1, this._environmentIntensity = 1, this._specularIntensity = 1, this._lightingInfos = new Ws.s(this._directIntensity, this._emissiveIntensity, this._environmentIntensity, this._specularIntensity), this._disableBumpMap = !1, this._albedoTexture = null, this._baseWeightTexture = null, this._baseDiffuseRoughnessTexture = null, this._ambientTexture = null, this._ambientTextureStrength = 1, this._ambientTextureImpactOnAnalyticalLights = ss.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, this._opacityTexture = null, this._reflectionTexture = null, this._emissiveTexture = null, this._reflectivityTexture = null, this._metallicTexture = null, this._metallic = null, this._roughness = null, this._metallicF0Factor = 1, this._metallicReflectanceColor = fs.d.White(), this._useOnlyMetallicFromMetallicReflectanceTexture = !1, this._metallicReflectanceTexture = null, this._reflectanceTexture = null, this._microSurfaceTexture = null, this._bumpTexture = null, this._lightmapTexture = null, this._ambientColor = new fs.d(0, 0, 0), this._albedoColor = new fs.d(1, 1, 1), this._baseWeight = 1, this._baseDiffuseRoughness = null, this._reflectivityColor = new fs.d(1, 1, 1), this._reflectionColor = new fs.d(1, 1, 1), this._emissiveColor = new fs.d(0, 0, 0), this._microSurface = .9, this._useLightmapAsShadowmap = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromAlbedoTexture = !1, this._useSpecularOverAlpha = !0, this._useMicroSurfaceFromReflectivityMapAlpha = !1, this._useRoughnessFromMetallicTextureAlpha = !0, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallnessFromMetallicTextureBlue = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useAmbientInGrayScale = !1, this._useAutoMicroSurfaceFromReflectivityMap = !1, this._lightFalloff = ss.LIGHTFALLOFF_PHYSICAL, this._useRadianceOverAlpha = !0, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new Is.e(16), this._globalAmbientColor = new fs.d(0, 0, 0), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, ws.set(this, (0, Fs.g)(this, Es, 0)), this.debugLimit = ((0, Fs.g)(this, Ks), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this.brdf = new Ys(this), this.clearCoat = new Gw(this), this.iridescence = new nw(this), this.anisotropy = new Jw(this), this.sheen = new jw(this), this.subSurface = new ow(this), this.detailMap = new Zw.b(this), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), ds.e.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = hs(this.RY()), this.prePassConfiguration = new as.c
        }
        get hasRenderTargetTextures() {
          return !!(ds.e.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures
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
        isReadyForSubMesh(ss, ws, Gs) {
          this._uniformBufferLayoutBuilt || this.buildUniformLayout();
          const us = ws._drawWrapper;
          if (us.effect && this.isFrozen && us._wasPreviouslyReady && us._wasPreviouslyUsingInstances === Gs) return !0;
          ws.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), ws.materialDefines = new gw(this._eventInfo.defineNames));
          const ns = ws.materialDefines;
          if (this._isReadyForSubMesh(ws)) return !0;
          const cs = this.RY(),
            Es = cs.NP();
          if (ns._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, cs.texturesEnabled)) {
            if (this._albedoTexture && ds.e.DiffuseTextureEnabled && !this._albedoTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseWeightTexture && ds.e.BaseWeightTextureEnabled && !this._baseWeightTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseDiffuseRoughnessTexture && ds.e.BaseDiffuseRoughnessTextureEnabled && !this._baseDiffuseRoughnessTexture.isReadyOrNotBlocking()) return !1;
            if (this._ambientTexture && ds.e.AmbientTextureEnabled && !this._ambientTexture.isReadyOrNotBlocking()) return !1;
            if (this._opacityTexture && ds.e.OpacityTextureEnabled && !this._opacityTexture.isReadyOrNotBlocking()) return !1;
            const ss = this._getReflectionTexture();
            if (ss && ds.e.ReflectionTextureEnabled) {
              if (!ss.isReadyOrNotBlocking()) return !1;
              if (ss.irradianceTexture) {
                if (!ss.irradianceTexture.isReadyOrNotBlocking()) return !1
              } else if (!ss.sphericalPolynomial && ss.getInternalTexture()?._sphericalPolynomialPromise) return !1
            }
            if (this._lightmapTexture && ds.e.LightmapTextureEnabled && !this._lightmapTexture.isReadyOrNotBlocking()) return !1;
            if (this._emissiveTexture && ds.e.EmissiveTextureEnabled && !this._emissiveTexture.isReadyOrNotBlocking()) return !1;
            if (ds.e.SpecularTextureEnabled) {
              if (this._metallicTexture) {
                if (!this._metallicTexture.isReadyOrNotBlocking()) return !1
              } else if (this._reflectivityTexture && !this._reflectivityTexture.isReadyOrNotBlocking()) return !1;
              if (this._metallicReflectanceTexture && !this._metallicReflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._reflectanceTexture && !this._reflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._microSurfaceTexture && !this._microSurfaceTexture.isReadyOrNotBlocking()) return !1
            }
            if (Es.getCaps().standardDerivatives && this._bumpTexture && ds.e.BumpTextureEnabled && !this._disableBumpMap && !this._bumpTexture.isReady()) return !1;
            if (this._environmentBRDFTexture && ds.e.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1
          }
          if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = ns, this._eventInfo.subMesh = ws, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
          if (ns._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
          if (ns.AREALIGHTUSED || ns.CLUSTLIGHT_BATCH)
            for (let Us = 0; Us < ss.lightSources.length; Us++)
              if (!ss.lightSources[Us]._isReady()) return !1;
          if (Es.getCaps().standardDerivatives || ss.isVerticesDataPresent(Vs.h.NormalKind) || (ss.createNormals(!0), Os.c.Warn("PBRMaterial: Normals have been created for the mesh: " + ss.name)), !(0, sw.c)(cs, ss, this._maxSimultaneousLights, this._disableLighting)) return !1;
          const Ks = ws.effect,
            bs = ns._areLightsDisposed,
            os = this._prepareEffect(ss, ws.getRenderingMesh(), ns, this.onCompiled, this.onError, Gs, null);
          let Zs = !1;
          if (os)
            if (this._onEffectCreatedObservable && (Cw.effect = os, Cw.subMesh = ws, this._onEffectCreatedObservable.notifyObservers(Cw)), this.allowShaderHotSwapping && Ks && !os.isReady()) {
              if (ns.markAsUnprocessed(), Zs = this.isFrozen, bs) return ns._areLightsDisposed = !0, !1
            } else cs.resetCachedMaterial(), ws.setEffect(os, ns, this._materialContext);
          return !(!ws.effect || !ws.effect.isReady()) && (ns._renderId = cs.getRenderId(), us._wasPreviouslyReady = !Zs, us._wasPreviouslyUsingInstances = !!Gs, this._checkScenePerformancePriority(), !0)
        }
        isMetallicWorkflow() {
          return !(null == this._metallic && null == this._roughness && !this._metallicTexture)
        }
        _prepareEffect(ws, Gs, us) {
          let ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            cs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            Ks = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
          if (this._prepareDefines(ws, Gs, us, Es, Ks), !us.isDirty) return null;
          us.markAsProcessed();
          const bs = this.RY().NP(),
            os = new is.b;
          let Zs = 0;
          us.USESPHERICALINVERTEX && os.addFallback(Zs++, "USESPHERICALINVERTEX"), us.FOG && os.addFallback(Zs, "FOG"), us.SPECULARAA && os.addFallback(Zs, "SPECULARAA"), us.POINTSIZE && os.addFallback(Zs, "POINTSIZE"), us.LOGARITHMICDEPTH && os.addFallback(Zs, "LOGARITHMICDEPTH"), us.PARALLAX && os.addFallback(Zs, "PARALLAX"), us.PARALLAX_RHS && os.addFallback(Zs, "PARALLAX_RHS"), us.PARALLAXOCCLUSION && os.addFallback(Zs++, "PARALLAXOCCLUSION"), us.ENVIRONMENTBRDF && os.addFallback(Zs++, "ENVIRONMENTBRDF"), us.TANGENT && os.addFallback(Zs++, "TANGENT"), us.BUMP && os.addFallback(Zs++, "BUMP"), Zs = (0, sw.v)(us, os, this._maxSimultaneousLights, Zs), us.SPECULARTERM && os.addFallback(Zs++, "SPECULARTERM"), us.USESPHERICALFROMREFLECTIONMAP && os.addFallback(Zs++, "USESPHERICALFROMREFLECTIONMAP"), us.USEIRRADIANCEMAP && os.addFallback(Zs++, "USEIRRADIANCEMAP"), us.LIGHTMAP && os.addFallback(Zs++, "LIGHTMAP"), us.NORMAL && os.addFallback(Zs++, "NORMAL"), us.AMBIENT && os.addFallback(Zs++, "AMBIENT"), us.EMISSIVE && os.addFallback(Zs++, "EMISSIVE"), us.VERTEXCOLOR && os.addFallback(Zs++, "VERTEXCOLOR"), us.MORPHTARGETS && os.addFallback(Zs++, "MORPHTARGETS"), us.MULTIVIEW && os.addFallback(0, "MULTIVIEW");
          const Us = [Vs.h.PositionKind];
          us.NORMAL && Us.push(Vs.h.NormalKind), us.TANGENT && Us.push(Vs.h.TangentKind);
          for (let ss = 1; ss <= 6; ++ss) us["UV" + ss] && Us.push(`uv${1===ss?"":ss}`);
          us.VERTEXCOLOR && Us.push(Vs.h.ColorKind), (0, sw.z)(Us, ws, us, os), (0, sw.D)(Us, us), (0, sw.F)(Us, ws, us), (0, sw.y)(Us, ws, us);
          let Ps = "pbr";
          const xs = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vAlbedoColor", "baseWeight", "baseDiffuseRoughness", "vReflectivityColor", "vMetallicReflectanceFactors", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vAlbedoInfos", "vBaseWeightInfos", "vBaseDiffuseRoughnessInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vReflectivityInfos", "vMetallicReflectanceInfos", "vReflectanceInfos", "vMicroSurfaceSamplerInfos", "vBumpInfos", "vLightmapInfos", "mBones", "albedoMatrix", "baseWeightMatrix", "baseDiffuseRoughnessMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "reflectivityMatrix", "normalMatrix", "microSurfaceSamplerMatrix", "bumpMatrix", "lightmapMatrix", "metallicReflectanceMatrix", "reflectanceMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
            qs = ["albedoSampler", "baseWeightSampler", "baseDiffuseRoughnessSampler", "reflectivitySampler", "ambientSampler", "emissiveSampler", "bumpSampler", "lightmapSampler", "opacitySampler", "microSurfaceSampler", "environmentBrdfSampler", "boneSampler", "metallicReflectanceSampler", "reflectanceSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
          (0, sw.cb)(xs, qs, !0);
          const ks = ["Material", "Scene", "Mesh"],
            Qs = {
              maxSimultaneousLights: this._maxSimultaneousLights,
              maxSimultaneousMorphTargets: us.NUM_MORPH_INFLUENCERS
            };
          if (this._eventInfo.fallbacks = os, this._eventInfo.fallbackRank = Zs, this._eventInfo.defines = us, this._eventInfo.uniforms = xs, this._eventInfo.attributes = Us, this._eventInfo.samplers = qs, this._eventInfo.uniformBuffersNames = ks, this._eventInfo.customCode = void 0, this._eventInfo.mesh = ws, this._eventInfo.indexParameters = Qs, this._callbackPluginEventGeneric(128, this._eventInfo), qw.b.AddUniformsAndSamplers(xs, qs), as.c.AddUniforms(xs), as.c.AddSamplers(qs), (0, Uw.d)(xs), this._useVertexPulling) {
            const ss = Gs?.geometry;
            ss && (this._vertexPullingMetadata = (0, Pw.g)(ss), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ss, ws) => {
              xs.push(`vp_${ws}_info`)
            })))
          } else this._vertexPullingMetadata = null;
          Xs.c && (Xs.c.PrepareUniforms(xs, us), Xs.c.PrepareSamplers(qs, us)), (0, sw.fb)({
            uniformsNames: xs,
            uniformBuffersNames: ks,
            samplers: qs,
            defines: us,
            maxSimultaneousLights: this._maxSimultaneousLights,
            shaderLanguage: this._shaderLanguage
          });
          const Ms = {};
          this.customShaderNameResolve && (Ps = this.customShaderNameResolve(Ps, xs, ks, qs, us, Us, Ms));
          const ls = us.toString(),
            Cs = bs.createEffect(Ps, {
              attributes: Us,
              uniformsNames: xs,
              uniformBuffersNames: ks,
              samplers: qs,
              defines: ls,
              fallbacks: os,
              onCompiled: ns,
              onError: cs,
              indexParameters: Qs,
              processFinalCode: Ms.processFinalCode,
              processCodeAfterIncludes: this._eventInfo.customCode,
              multiTarget: us.PREPASS,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: ss._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, bs);
          return this._eventInfo.customCode = void 0, Cs
        }
        _prepareDefines(ws, Gs, us) {
          let ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            cs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
          const Es = Gs.hasThinInstances,
            Ks = this.RY(),
            bs = Ks.NP();
          (0, sw.M)(Ks, ws, us, !0, this._maxSimultaneousLights, this._disableLighting), us._needNormals = !0, (0, sw.V)(Ks, us);
          const os = this.needAlphaBlendingForMesh(ws) && this.RY().useOrderIndependentTransparency;
          if ((0, sw._)(Ks, us, this.canRenderToMRT && !os), (0, sw.Y)(Ks, us, os), qw.b.PrepareDefines(bs.currentRenderPassId, ws, us), us.METALLICWORKFLOW = this.isMetallicWorkflow(), us._areTexturesDirty) {
            us._needUVs = !1;
            for (let ss = 1; ss <= 6; ++ss) us["MAINUV" + ss] = !1;
            if (Ks.texturesEnabled) {
              us.ALBEDODIRECTUV = 0, us.BASE_WEIGHTDIRECTUV = 0, us.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, us.AMBIENTDIRECTUV = 0, us.OPACITYDIRECTUV = 0, us.EMISSIVEDIRECTUV = 0, us.REFLECTIVITYDIRECTUV = 0, us.MICROSURFACEMAPDIRECTUV = 0, us.METALLIC_REFLECTANCEDIRECTUV = 0, us.REFLECTANCEDIRECTUV = 0, us.BUMPDIRECTUV = 0, us.LIGHTMAPDIRECTUV = 0, bs.getCaps().textureLOD && (us.LODBASEDMICROSFURACE = !0), this._albedoTexture && ds.e.DiffuseTextureEnabled ? ((0, sw.Q)(this._albedoTexture, us, "ALBEDO"), us.GAMMAALBEDO = this._albedoTexture.gammaSpace) : us.ALBEDO = !1, this._baseWeightTexture && ds.e.BaseWeightTextureEnabled ? (0, sw.Q)(this._baseWeightTexture, us, "BASE_WEIGHT") : us.BASE_WEIGHT = !1, this._baseDiffuseRoughnessTexture && ds.e.BaseDiffuseRoughnessTextureEnabled ? (0, sw.Q)(this._baseDiffuseRoughnessTexture, us, "BASE_DIFFUSE_ROUGHNESS") : us.BASE_DIFFUSE_ROUGHNESS = !1, this._ambientTexture && ds.e.AmbientTextureEnabled ? ((0, sw.Q)(this._ambientTexture, us, "AMBIENT"), us.AMBIENTINGRAYSCALE = this._useAmbientInGrayScale) : us.AMBIENT = !1, this._opacityTexture && ds.e.OpacityTextureEnabled ? ((0, sw.Q)(this._opacityTexture, us, "OPACITY"), us.OPACITYRGB = this._opacityTexture.getAlphaFromRGB) : us.OPACITY = !1;
              const ss = this._getReflectionTexture(),
                ws = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || bs.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
              (0, sw.K)(Ks, ss, us, this.realTimeFiltering, this.realTimeFilteringQuality, !ws), this._lightmapTexture && ds.e.LightmapTextureEnabled ? ((0, sw.Q)(this._lightmapTexture, us, "LIGHTMAP"), us.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, us.GAMMALIGHTMAP = this._lightmapTexture.gammaSpace, us.RGBDLIGHTMAP = this._lightmapTexture.isRGBD) : us.LIGHTMAP = !1, this._emissiveTexture && ds.e.EmissiveTextureEnabled ? ((0, sw.Q)(this._emissiveTexture, us, "EMISSIVE"), us.GAMMAEMISSIVE = this._emissiveTexture.gammaSpace) : us.EMISSIVE = !1, ds.e.SpecularTextureEnabled ? (this._metallicTexture ? ((0, sw.Q)(this._metallicTexture, us, "REFLECTIVITY"), us.ROUGHNESSSTOREINMETALMAPALPHA = this._useRoughnessFromMetallicTextureAlpha, us.ROUGHNESSSTOREINMETALMAPGREEN = !this._useRoughnessFromMetallicTextureAlpha && this._useRoughnessFromMetallicTextureGreen, us.METALLNESSSTOREINMETALMAPBLUE = this._useMetallnessFromMetallicTextureBlue, us.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed, us.REFLECTIVITY_GAMMA = !1) : this._reflectivityTexture ? ((0, sw.Q)(this._reflectivityTexture, us, "REFLECTIVITY"), us.MICROSURFACEFROMREFLECTIVITYMAP = this._useMicroSurfaceFromReflectivityMapAlpha, us.MICROSURFACEAUTOMATIC = this._useAutoMicroSurfaceFromReflectivityMap, us.REFLECTIVITY_GAMMA = this._reflectivityTexture.gammaSpace) : us.REFLECTIVITY = !1, this._metallicReflectanceTexture || this._reflectanceTexture ? (us.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = this._useOnlyMetallicFromMetallicReflectanceTexture, this._metallicReflectanceTexture ? ((0, sw.Q)(this._metallicReflectanceTexture, us, "METALLIC_REFLECTANCE"), us.METALLIC_REFLECTANCE_GAMMA = this._metallicReflectanceTexture.gammaSpace) : us.METALLIC_REFLECTANCE = !1, this._reflectanceTexture && (!this._metallicReflectanceTexture || this._metallicReflectanceTexture && this._useOnlyMetallicFromMetallicReflectanceTexture) ? ((0, sw.Q)(this._reflectanceTexture, us, "REFLECTANCE"), us.REFLECTANCE_GAMMA = this._reflectanceTexture.gammaSpace) : us.REFLECTANCE = !1) : (us.METALLIC_REFLECTANCE = !1, us.REFLECTANCE = !1), this._microSurfaceTexture ? (0, sw.Q)(this._microSurfaceTexture, us, "MICROSURFACEMAP") : us.MICROSURFACEMAP = !1) : (us.REFLECTIVITY = !1, us.MICROSURFACEMAP = !1), bs.getCaps().standardDerivatives && this._bumpTexture && ds.e.BumpTextureEnabled && !this._disableBumpMap ? ((0, sw.Q)(this._bumpTexture, us, "BUMP"), this._useParallax && this._albedoTexture && ds.e.DiffuseTextureEnabled ? (us.PARALLAX = !0, us.PARALLAX_RHS = Ks.useRightHandedSystem, us.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : us.PARALLAX = !1, us.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (us.BUMP = !1, us.PARALLAX = !1, us.PARALLAX_RHS = !1, us.PARALLAXOCCLUSION = !1, us.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && ds.e.ReflectionTextureEnabled ? (us.ENVIRONMENTBRDF = !0, us.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (us.ENVIRONMENTBRDF = !1, us.ENVIRONMENTBRDF_RGBD = !1), this._shouldUseAlphaFromAlbedoTexture() ? us.ALPHAFROMALBEDO = !0 : us.ALPHAFROMALBEDO = !1
            }
            us.SPECULAROVERALPHA = this._useSpecularOverAlpha, this._lightFalloff === ss.LIGHTFALLOFF_STANDARD ? (us.USEPHYSICALLIGHTFALLOFF = !1, us.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === ss.LIGHTFALLOFF_GLTF ? (us.USEPHYSICALLIGHTFALLOFF = !1, us.USEGLTFLIGHTFALLOFF = !0) : (us.USEPHYSICALLIGHTFALLOFF = !0, us.USEGLTFLIGHTFALLOFF = !1), us.RADIANCEOVERALPHA = this._useRadianceOverAlpha, !this.backFaceCulling && this._twoSidedLighting ? us.TWOSIDEDLIGHTING = !0 : us.TWOSIDEDLIGHTING = !1, us.MIRRORED = !!Ks._mirroredCameraPosition, us.SPECULARAA = bs.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
          }(us._areTexturesDirty || us._areMiscDirty) && (us.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, us.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, us.ALPHABLEND = this.needAlphaBlendingForMesh(ws), us.ALPHAFRESNEL = this._useAlphaFresnel || this._useLinearAlphaFresnel, us.LINEARALPHAFRESNEL = this._useLinearAlphaFresnel), us._areTexturesDirty && (us.TEXTURE_REPETITION_MODE = bs.version > 1 || bs.isWebGPU ? this.textureRepetitionMode : 0), us._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(us), us.FORCENORMALFORWARD = this._forceNormalForward, us.RADIANCEOCCLUSION = this._useRadianceOcclusion, us.HORIZONOCCLUSION = this._useHorizonOcclusion, us._areMiscDirty && ((0, sw.U)(ws, Ks, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(ws), us, this._applyDecalMapAfterDetailMap, this._useVertexPulling, Gs, this._isVertexOutputInvariant), us.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !ws.isVerticesDataPresent(Vs.h.NormalKind), us.DEBUGMODE = this._debugMode), (0, sw.J)(Ks, bs, this, us, !!ns, cs, Es), this._eventInfo.defines = us, this._eventInfo.mesh = ws, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, sw.I)(ws, us, !0, !0, !0, this._transparencyMode !== ss.PBRMATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
        }
        forceCompilation(ss, ws, Gs) {
          const us = {
            clipPlane: !1,
            useInstances: !1,
            ...Gs
          };
          this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
          (() => {
            if (this._breakShaderLoadedCheck) return;
            const Gs = new gw(this._eventInfo.defineNames),
              ns = this._prepareEffect(ss, ss, Gs, void 0, void 0, us.useInstances, us.clipPlane);
            this._onEffectCreatedObservable && (Cw.effect = ns, Cw.subMesh = null, this._onEffectCreatedObservable.notifyObservers(Cw)), ns.isReady() ? ws && ws(this) : ns.onCompileObservable.add((() => {
              ws && ws(this)
            }))
          })()
        }
        buildUniformLayout() {
          const ss = this._uniformBuffer;
          ss.addUniform("vAlbedoInfos", 2), ss.addUniform("vBaseWeightInfos", 2), ss.addUniform("vBaseDiffuseRoughnessInfos", 2), ss.addUniform("vAmbientInfos", 4), ss.addUniform("vOpacityInfos", 2), ss.addUniform("vEmissiveInfos", 2), ss.addUniform("vLightmapInfos", 2), ss.addUniform("vReflectivityInfos", 3), ss.addUniform("vMicroSurfaceSamplerInfos", 2), ss.addUniform("vBumpInfos", 3), ss.addUniform("albedoMatrix", 16), ss.addUniform("baseWeightMatrix", 16), ss.addUniform("baseDiffuseRoughnessMatrix", 16), ss.addUniform("ambientMatrix", 16), ss.addUniform("opacityMatrix", 16), ss.addUniform("emissiveMatrix", 16), ss.addUniform("lightmapMatrix", 16), ss.addUniform("reflectivityMatrix", 16), ss.addUniform("microSurfaceSamplerMatrix", 16), ss.addUniform("bumpMatrix", 16), ss.addUniform("vTangentSpaceParams", 2), ss.addUniform("vAlbedoColor", 4), ss.addUniform("baseWeight", 1), ss.addUniform("baseDiffuseRoughness", 1), ss.addUniform("vLightingIntensity", 4), ss.addUniform("pointSize", 1), ss.addUniform("vReflectivityColor", 4), ss.addUniform("vEmissiveColor", 3), ss.addUniform("vAmbientColor", 3), ss.addUniform("vDebugMode", 2), ss.addUniform("vMetallicReflectanceFactors", 4), ss.addUniform("vMetallicReflectanceInfos", 2), ss.addUniform("metallicReflectanceMatrix", 16), ss.addUniform("vReflectanceInfos", 2), ss.addUniform("reflectanceMatrix", 16), ss.addUniform("cameraInfo", 4), ss.addUniform("vTextureRepetitionHexTilingParams", 4), (0, sw.bb)(ss, !0, !0, !0, !0, !0), super.buildUniformLayout()
        }
        bindForSubMesh(ss, ws, Gs) {
          const us = this.RY(),
            ns = Gs.materialDefines;
          if (!ns) return;
          const cs = Gs.effect;
          if (!cs) return;
          this._activeEffect = cs, ws.getMeshUniformBuffer().bindToEffect(cs, "Mesh"), ws.transferToEffect(ss);
          const Es = us.NP();
          this._uniformBuffer.bindToEffect(cs, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, us, ws, ss, this.isFrozen), qw.b.Bind(Es.currentRenderPassId, this._activeEffect, ws, ss, this);
          const Ks = us.activeCamera;
          Ks ? this._uniformBuffer.updateFloat4("cameraInfo", Ks.minZ, Ks.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
          const bs = this.textureRepetitionHexTilingParams;
          this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", bs[0], bs[1], bs[2], bs[3]), this._eventInfo.subMesh = Gs, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), ns.OBJECTSPACE_NORMALMAP && (ss.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
          const os = this._mustRebind(us, cs, Gs, ws.visibility),
            Zs = Es._features.needToAlwaysBindUniformBuffers;
          (0, sw.g)(ws, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, Pw.c)(this._activeEffect, this._vertexPullingMetadata);
          let Us = null;
          const Ps = this._uniformBuffer;
          if (os) {
            if (this.bindViewProjection(cs), Us = this._getReflectionTexture(), !Ps.useUbo || !this.isFrozen || !Ps.isSync || Gs._drawWrapper._forceRebindOnNextCall) {
              if (us.texturesEnabled && (this._albedoTexture && ds.e.DiffuseTextureEnabled && (Ps.updateFloat2("vAlbedoInfos", this._albedoTexture.coordinatesIndex, this._albedoTexture.level), (0, sw.s)(this._albedoTexture, Ps, "albedo")), this._baseWeightTexture && ds.e.BaseWeightTextureEnabled && (Ps.updateFloat2("vBaseWeightInfos", this._baseWeightTexture.coordinatesIndex, this._baseWeightTexture.level), (0, sw.s)(this._baseWeightTexture, Ps, "baseWeight")), this._baseDiffuseRoughnessTexture && ds.e.BaseDiffuseRoughnessTextureEnabled && (Ps.updateFloat2("vBaseDiffuseRoughnessInfos", this._baseDiffuseRoughnessTexture.coordinatesIndex, this._baseDiffuseRoughnessTexture.level), (0, sw.s)(this._baseDiffuseRoughnessTexture, Ps, "baseDiffuseRoughness")), this._ambientTexture && ds.e.AmbientTextureEnabled && (Ps.updateFloat4("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level, this._ambientTextureStrength, this._ambientTextureImpactOnAnalyticalLights), (0, sw.s)(this._ambientTexture, Ps, "ambient")), this._opacityTexture && ds.e.OpacityTextureEnabled && (Ps.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, sw.s)(this._opacityTexture, Ps, "opacity")), this._emissiveTexture && ds.e.EmissiveTextureEnabled && (Ps.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, sw.s)(this._emissiveTexture, Ps, "emissive")), this._lightmapTexture && ds.e.LightmapTextureEnabled && (Ps.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, sw.s)(this._lightmapTexture, Ps, "lightmap")), ds.e.SpecularTextureEnabled && (this._metallicTexture ? (Ps.updateFloat3("vReflectivityInfos", this._metallicTexture.coordinatesIndex, this._metallicTexture.level, this._ambientTextureStrength), (0, sw.s)(this._metallicTexture, Ps, "reflectivity")) : this._reflectivityTexture && (Ps.updateFloat3("vReflectivityInfos", this._reflectivityTexture.coordinatesIndex, this._reflectivityTexture.level, 1), (0, sw.s)(this._reflectivityTexture, Ps, "reflectivity")), this._metallicReflectanceTexture && (Ps.updateFloat2("vMetallicReflectanceInfos", this._metallicReflectanceTexture.coordinatesIndex, this._metallicReflectanceTexture.level), (0, sw.s)(this._metallicReflectanceTexture, Ps, "metallicReflectance")), this._reflectanceTexture && ns.REFLECTANCE && (Ps.updateFloat2("vReflectanceInfos", this._reflectanceTexture.coordinatesIndex, this._reflectanceTexture.level), (0, sw.s)(this._reflectanceTexture, Ps, "reflectance")), this._microSurfaceTexture && (Ps.updateFloat2("vMicroSurfaceSamplerInfos", this._microSurfaceTexture.coordinatesIndex, this._microSurfaceTexture.level), (0, sw.s)(this._microSurfaceTexture, Ps, "microSurfaceSampler"))), this._bumpTexture && Es.getCaps().standardDerivatives && ds.e.BumpTextureEnabled && !this._disableBumpMap && (Ps.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level, this._parallaxScaleBias), (0, sw.s)(this._bumpTexture, Ps, "bump"), us._mirroredCameraPosition ? Ps.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : Ps.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, sw.i)(us, ns, Ps, this._reflectionColor, Us, this.realTimeFiltering, !0, !0, !0, !0, !0)), this.pointsCloud && Ps.updateFloat("pointSize", this.pointSize), ns.METALLICWORKFLOW) {
                fs.m.Color4[0].r = void 0 === this._metallic || null === this._metallic ? 1 : this._metallic, fs.m.Color4[0].g = void 0 === this._roughness || null === this._roughness ? 1 : this._roughness;
                const ss = this.subSurface?._indexOfRefraction ?? 1.5,
                  ws = 1;
                fs.m.Color4[0].b = ss;
                const Gs = Math.pow((ss - ws) / (ss + ws), 2);
                fs.m.Color4[0].a = Gs, Ps.updateDirectColor4("vReflectivityColor", fs.m.Color4[0]), Ps.updateColor4("vMetallicReflectanceFactors", this._metallicReflectanceColor, this._metallicF0Factor)
              } else Ps.updateColor4("vReflectivityColor", this._reflectivityColor, this._microSurface);
              Ps.updateColor3("vEmissiveColor", ds.e.EmissiveTextureEnabled ? this._emissiveColor : fs.d.BlackReadOnly), !ns.SS_REFRACTION && this.subSurface?._linkRefractionWithTransparency ? Ps.updateColor4("vAlbedoColor", this._albedoColor, 1) : Ps.updateColor4("vAlbedoColor", this._albedoColor, this.alpha), Ps.updateFloat("baseWeight", this._baseWeight), Ps.updateFloat("baseDiffuseRoughness", this._baseDiffuseRoughness || 0), this._lightingInfos.x = this._directIntensity, this._lightingInfos.y = this._emissiveIntensity, this._lightingInfos.z = this._environmentIntensity * us.environmentIntensity, this._lightingInfos.w = this._specularIntensity, Ps.updateVector4("vLightingIntensity", this._lightingInfos), us.ambientColor.multiplyToRef(this._ambientColor, this._globalAmbientColor), Ps.updateColor3("vAmbientColor", this._globalAmbientColor), Ps.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
            }
            us.texturesEnabled && (this._albedoTexture && ds.e.DiffuseTextureEnabled && Ps.setTexture("albedoSampler", this._albedoTexture), this._baseWeightTexture && ds.e.BaseWeightTextureEnabled && Ps.setTexture("baseWeightSampler", this._baseWeightTexture), this._baseDiffuseRoughnessTexture && ds.e.BaseDiffuseRoughnessTextureEnabled && Ps.setTexture("baseDiffuseRoughnessSampler", this._baseDiffuseRoughnessTexture), this._ambientTexture && ds.e.AmbientTextureEnabled && Ps.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && ds.e.OpacityTextureEnabled && Ps.setTexture("opacitySampler", this._opacityTexture), (0, sw.l)(us, ns, Ps, Us, this.realTimeFiltering), ns.ENVIRONMENTBRDF && Ps.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), this._emissiveTexture && ds.e.EmissiveTextureEnabled && Ps.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && ds.e.LightmapTextureEnabled && Ps.setTexture("lightmapSampler", this._lightmapTexture), ds.e.SpecularTextureEnabled && (this._metallicTexture ? Ps.setTexture("reflectivitySampler", this._metallicTexture) : this._reflectivityTexture && Ps.setTexture("reflectivitySampler", this._reflectivityTexture), this._metallicReflectanceTexture && Ps.setTexture("metallicReflectanceSampler", this._metallicReflectanceTexture), this._reflectanceTexture && ns.REFLECTANCE && Ps.setTexture("reflectanceSampler", this._reflectanceTexture), this._microSurfaceTexture && Ps.setTexture("microSurfaceSampler", this._microSurfaceTexture)), this._bumpTexture && Es.getCaps().standardDerivatives && ds.e.BumpTextureEnabled && !this._disableBumpMap && Ps.setTexture("bumpSampler", this._bumpTexture)), this.RY().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(ws) && this.RY().depthPeelingRenderer.bind(cs), this._eventInfo.subMesh = Gs, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, Uw.h)(this._activeEffect, this, us), this.bindEyePosition(cs)
          } else Zs && (this._needToBindSceneUbo = !0);
          !os && this.isFrozen && !Zs || !us.lightsEnabled || this._disableLighting || (0, sw.n)(us, ws, this._activeEffect, ns, this._maxSimultaneousLights), !os && this.isFrozen || ((us.fogEnabled && ws.applyFog && us.fogMode !== Rs.c.FOGMODE_NONE || Us || this.subSurface.refractionTexture || ws.receiveShadows || ns.PREPASS || ns.CLUSTLIGHT_BATCH) && this.bindView(cs), (0, sw.h)(us, ws, this._activeEffect, !0), ns.NUM_MORPH_INFLUENCERS && (0, sw.p)(ws, this._activeEffect), ns.BAKED_VERTEX_ANIMATION_TEXTURE && ws.bakedVertexAnimationManager?.bind(cs, ns.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, sw.o)(ns, this._activeEffect, us)), this._afterBind(ws, this._activeEffect, Gs), Ps.update()
        }
        getAnimatables() {
          const ss = super.getAnimatables();
          return this._albedoTexture && this._albedoTexture.animations && this._albedoTexture.animations.length > 0 && ss.push(this._albedoTexture), this._baseWeightTexture && this._baseWeightTexture.animations && this._baseWeightTexture.animations.length > 0 && ss.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && this._baseDiffuseRoughnessTexture.animations && this._baseDiffuseRoughnessTexture.animations.length > 0 && ss.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && ss.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && ss.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && ss.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && ss.push(this._emissiveTexture), this._metallicTexture && this._metallicTexture.animations && this._metallicTexture.animations.length > 0 ? ss.push(this._metallicTexture) : this._reflectivityTexture && this._reflectivityTexture.animations && this._reflectivityTexture.animations.length > 0 && ss.push(this._reflectivityTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && ss.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && ss.push(this._lightmapTexture), this._metallicReflectanceTexture && this._metallicReflectanceTexture.animations && this._metallicReflectanceTexture.animations.length > 0 && ss.push(this._metallicReflectanceTexture), this._reflectanceTexture && this._reflectanceTexture.animations && this._reflectanceTexture.animations.length > 0 && ss.push(this._reflectanceTexture), this._microSurfaceTexture && this._microSurfaceTexture.animations && this._microSurfaceTexture.animations.length > 0 && ss.push(this._microSurfaceTexture), ss
        }
        _getReflectionTexture() {
          return this._reflectionTexture ? this._reflectionTexture : this.RY().environmentTexture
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
          const ss = this.RY().enableSubSurfaceForPrePass();
          return ss && (ss.enabled = !0), !0
        }
        dispose(ss, ws) {
          this._breakShaderLoadedCheck = !0, ws && (this._environmentBRDFTexture && this.RY().environmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._albedoTexture?.dispose(), this._baseWeightTexture?.dispose(), this._baseDiffuseRoughnessTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._metallicTexture?.dispose(), this._reflectivityTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._metallicReflectanceTexture?.dispose(), this._reflectanceTexture?.dispose(), this._microSurfaceTexture?.dispose()), this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(ss, ws)
        }
      }, ws = new WeakMap, (() => {
        const ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(ns[Symbol.metadata] ?? null) : void 0;
        us = [(0, zs.i)("_markAllSubMeshesAsMiscDirty")], (0, Fs.f)(ss, null, us, {
          kind: "accessor",
          name: "debugMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "debugMode" in ss,
            get: ss => ss.debugMode,
            set: (ss, ws) => {
              ss.debugMode = ws
            }
          },
          metadata: ws
        }, Es, Ks), ws && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ws
        })
      })(), ss.PBRMATERIAL_OPAQUE = cs.b.MATERIAL_OPAQUE, ss.PBRMATERIAL_ALPHATEST = cs.b.MATERIAL_ALPHATEST, ss.PBRMATERIAL_ALPHABLEND = cs.b.MATERIAL_ALPHABLEND, ss.PBRMATERIAL_ALPHATESTANDBLEND = cs.b.MATERIAL_ALPHATESTANDBLEND, ss.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = 0, ss.LIGHTFALLOFF_PHYSICAL = 0, ss.LIGHTFALLOFF_GLTF = 1, ss.LIGHTFALLOFF_STANDARD = 2, ss.ForceGLSL = !1, ss._ShaderLoader = new xw.e((() => [Promise.all([Gs.e(683), Gs.e(694)]).then((() => Gs(68479))), Promise.all([Gs.e(688), Gs.e(684), Gs.e(746), Gs.e(697), Gs.e(745)]).then((() => Gs(68496)))]), (() => [Promise.all([Gs.e(702), Gs.e(704), Gs.e(711)]).then((() => Gs(68590))), Promise.all([Gs.e(702), Gs.e(705), Gs.e(749), Gs.e(715), Gs.e(748)]).then((() => Gs(68616)))])), ss
    })();
    Object.getOwnPropertyDescriptor(Dw.prototype, "decalMap") || Object.defineProperty(Dw.prototype, "decalMap", (0, lw.f)("PBRBaseMaterial", "decalMap")), (0, Gs(57728).b)();
    var yw = Gs(44535);
    var Fw = Gs(44603),
      zw = Gs(57712),
      Ow = Gs(44356),
      Iw = Gs(44363),
      ew = Gs(44446);
    let Bw = !1;
    const Hw = new fs.e,
      Tw = new fs.e;
    class hw extends zw.b {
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
          for (let ws = 0; ws < this._textures.length; ws++) this._textures[ws].wrapU = ss
      }
      set wrapV(ss) {
        if (this._textures)
          for (let ws = 0; ws < this._textures.length; ws++) this._textures[ws].wrapV = ss
      }
      constructor(ss, ws, Gs, us, ns, cs) {
        const Es = !(!ns || !ns.generateMipMaps) && ns.generateMipMaps,
          Ks = !(!ns || !ns.generateDepthTexture) && ns.generateDepthTexture,
          bs = ns && ns.depthTextureFormat ? ns.depthTextureFormat : 15,
          os = !ns || void 0 === ns.doNotChangeAspectRatio || ns.doNotChangeAspectRatio,
          Zs = !(!ns || !ns.drawOnlyOnFirstAttachmentByDefault) && ns.drawOnlyOnFirstAttachmentByDefault;
        if (super(ss, ws, us, Es, os, void 0, void 0, void 0, void 0, void 0, void 0, void 0, !0), Bw || (Bw = !0, Iw.ThinEngine.prototype.restoreSingleAttachment = function() {
            const ss = this._gl;
            this.bindAttachments([ss.BACK])
          }, Iw.ThinEngine.prototype.restoreSingleAttachmentForRenderTarget = function() {
            const ss = this._gl;
            this.bindAttachments([ss.COLOR_ATTACHMENT0])
          }, Iw.ThinEngine.prototype.buildTextureLayout = function(ss) {
            let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const Gs = this._gl,
              us = [];
            if (ws) us.push(Gs.BACK);
            else
              for (let ns = 0; ns < ss.length; ns++) ss[ns] ? us.push(Gs["COLOR_ATTACHMENT" + ns]) : us.push(Gs.NONE);
            return us
          }, Iw.ThinEngine.prototype.bindAttachments = function(ss) {
            const ws = this._gl,
              Gs = this._currentRenderTarget?.textures;
            if (this._integerMRTAttachmentsMask = 0, Gs)
              for (let us = 0; us < ss.length; us++) ss[us] !== ws.NONE && Gs[us] && (0, ew.k)(Gs[us].format) && (this._integerMRTAttachmentsMask |= 1 << us);
            ws.drawBuffers(ss)
          }, Iw.ThinEngine.prototype.clearAttachments = function(ss, ws, Gs, us) {
            let ns = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
            const Es = this._currentRenderTarget?.textures;
            let Ks = !1;
            if (Gs && ss && Es)
              for (let bs = 0; bs < ws.length; bs++) {
                const ss = Es[bs];
                if (ws[bs] !== this._gl.NONE && ss && (0, ew.k)(ss.format)) {
                  if (this._webGLVersion < 2) throw new Error("ThinEngine.clearAttachments: integer MRT attachments require WebGL2");
                  Ks = !0;
                  break
                }
              }
            if (!Ks || !ss || !Es) return this.bindAttachments(ws), void this.clear(ss, Gs, us, ns, cs);
            this.bindAttachments(ws), this._applyColorWriteState();
            for (let bs = 0; bs < ws.length; bs++) {
              const Gs = Es[bs];
              if (ws[bs] !== this._gl.NONE && Gs) {
                let ws = ss;
                if ((0, ew.k)(Gs.format)) {
                  const us = (0, ew.n)(Gs.type);
                  ws = us ? Hw : Tw;
                  const ns = us ? 255 : 1;
                  ws.r = Math.round(ss.r * ns), ws.g = Math.round(ss.g * ns), ws.b = Math.round(ss.b * ns), ws.a = Math.round(ss.a * ns)
                }
                this._clearColorAttachment(bs, ws, Gs.format, Gs.type)
              }
            }
            if (us || ns) {
              const ss = this._integerMRTAttachmentsMask;
              this._integerMRTAttachmentsMask = 0;
              try {
                this.clear(null, !1, us, ns, cs)
              } finally {
                this._integerMRTAttachmentsMask = ss
              }
            }
          }, Iw.ThinEngine.prototype.unBindMultiColorAttachmentFramebuffer = function(ss) {
            let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Gs = arguments.length > 2 ? arguments[2] : void 0;
            this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, ss.disableAutomaticMSAAResolve || this.resolveMultiFramebuffer(ss), ws || this.generateMipMapsMultiFramebuffer(ss), Gs && (ss._MSAAFramebuffer && this._bindUnboundFramebuffer(ss._framebuffer), Gs()), this._bindUnboundFramebuffer(null)
          }, Iw.ThinEngine.prototype.createMultipleRenderTarget = function(ss, ws) {
            let Gs, us = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              ns = !1,
              cs = !0,
              Es = !1,
              Ks = !1,
              bs = 1,
              os = 1,
              Zs = [],
              Us = [],
              Ps = [],
              xs = [],
              qs = [],
              ks = [],
              Qs = [],
              Ms = [],
              ls = [],
              Cs = !1;
            const ms = this._createHardwareRenderTargetWrapper(!0, !1, ss);
            void 0 !== ws && (ns = void 0 !== ws.generateMipMaps && ws.generateMipMaps, cs = void 0 === ws.generateDepthBuffer || ws.generateDepthBuffer, Es = void 0 !== ws.generateStencilBuffer && ws.generateStencilBuffer, Ks = void 0 !== ws.generateDepthTexture && ws.generateDepthTexture, bs = ws.uos ?? 1, os = ws.samples ?? os, Zs = ws.types || Zs, Us = ws.samplingModes || Us, Ps = ws.useSRGBBuffers || Ps, xs = ws.formats || xs, qs = ws.targetTypes || qs, ks = ws.faceIndex || ks, Qs = ws.layerIndex || Qs, Ms = ws.layerCounts || Ms, ls = ws.labels || ls, Cs = ws.dontCreateTextures ?? !1, this.Fx > 1 && (13 === ws.depthTextureFormat || 17 === ws.depthTextureFormat || 16 === ws.depthTextureFormat || 14 === ws.depthTextureFormat || 18 === ws.depthTextureFormat) && (Gs = ws.depthTextureFormat)), void 0 === Gs && (Gs = Es ? 13 : 14);
            const gs = this._gl,
              rs = this._currentFramebuffer,
              Ds = gs.createFramebuffer();
            this._bindUnboundFramebuffer(Ds);
            const ys = ss.width ?? ss,
              Fs = ss.height ?? ss,
              zs = [],
              Is = [],
              es = this.Fx > 1 && (13 === Gs || 17 === Gs || 18 === Gs);
            ms.label = ws?.label ?? "MultiRenderTargetWrapper", ms._framebuffer = Ds, ms._generateDepthBuffer = Ks || cs, ms._generateStencilBuffer = Ks ? es : Es, ms._depthStencilBuffer = this._setupFramebufferDepthAttachments(ms._generateStencilBuffer, ms._generateDepthBuffer, ys, Fs, 1, Gs), ms._attachments = Is;
            for (let Bs = 0; Bs < bs; Bs++) {
              let ss = Us[Bs] || 3,
                ws = Zs[Bs] || 0,
                Gs = Ps[Bs] || !1;
              const us = xs[Bs] || 5,
                cs = qs[Bs] || 3553,
                Es = Ms[Bs] ?? 1;
              (1 !== ws || this._caps.textureFloatLinearFiltering) && (2 !== ws || this._caps.textureHalfFloatLinearFiltering) || (ss = 1);
              const Ks = this._getSamplingParameters(ss, ns);
              1 !== ws || this._caps.textureFloat || (ws = 0, Os.c.Warn("Float textures are not supported. Render target forced to TEXTURETYPE_UNSIGNED_BYTE type")), Gs = Gs && this._caps.supportSRGBBuffers && (this.Fx > 1 || this.isWebGPU);
              const bs = this.Fx > 1,
                os = gs[bs ? "COLOR_ATTACHMENT" + Bs : "COLOR_ATTACHMENT" + Bs + "_WEBGL"];
              if (Is.push(os), -1 === cs || Cs) continue;
              const ks = new Ow.d(this, 6);
              zs[Bs] = ks, gs.activeTexture(gs["TEXTURE" + Bs]), gs.bindTexture(cs, ks._hardwareTexture.underlyingResource), gs.texParameteri(cs, gs.TEXTURE_MAG_FILTER, Ks.mag), gs.texParameteri(cs, gs.TEXTURE_MIN_FILTER, Ks.min), gs.texParameteri(cs, gs.TEXTURE_WRAP_S, gs.CLAMP_TO_EDGE), gs.texParameteri(cs, gs.TEXTURE_WRAP_T, gs.CLAMP_TO_EDGE);
              const Qs = this._getRGBABufferInternalSizedFormat(ws, us, Gs),
                rs = this._getInternalFormat(us),
                Ds = this._getWebGLTextureType(ws);
              if (!bs || 35866 !== cs && 32879 !== cs)
                if (34067 === cs) {
                  for (let ss = 0; ss < 6; ss++) gs.texImage2D(gs.TEXTURE_CUBE_MAP_POSITIVE_X + ss, 0, Qs, ys, Fs, 0, rs, Ds, null);
                  ks.isCube = !0
                } else gs.texImage2D(gs.TEXTURE_2D, 0, Qs, ys, Fs, 0, rs, Ds, null);
              else 35866 === cs ? ks.is2DArray = !0 : ks.is3D = !0, ks.baseDepth = ks.depth = Es, gs.texImage3D(cs, 0, Qs, ys, Fs, Es, 0, rs, Ds, null);
              ns && gs.generateMipmap(cs), this._bindTextureDirectly(cs, null), ks.baseWidth = ys, ks.baseHeight = Fs, ks.width = ys, ks.height = Fs, ks.isReady = !0, ks.samples = 1, ks.generateMipMaps = ns, ks.samplingMode = ss, ks.type = ws, ks._useSRGBBuffer = Gs, ks.format = us, ks.label = ls[Bs] ?? ms.label + "-Texture" + Bs, this._internalTexturesCache.push(ks)
            }
            if (Ks && this._caps.depthTextureExtension && !Cs) {
              const ss = new Ow.d(this, 14);
              let ws = 5,
                us = gs.DEPTH_COMPONENT16,
                cs = gs.DEPTH_COMPONENT,
                Es = gs.UNSIGNED_SHORT,
                Ks = gs.DEPTH_ATTACHMENT;
              this.Fx < 2 ? us = gs.DEPTH_COMPONENT : 14 === Gs ? (ws = 1, Es = gs.FLOAT, us = gs.DEPTH_COMPONENT32F) : 18 === Gs ? (ws = 0, Es = gs.FLOAT_32_UNSIGNED_INT_24_8_REV, us = gs.DEPTH32F_STENCIL8, cs = gs.DEPTH_STENCIL, Ks = gs.DEPTH_STENCIL_ATTACHMENT) : 16 === Gs ? (ws = 0, Es = gs.UNSIGNED_INT, us = gs.DEPTH_COMPONENT24, Ks = gs.DEPTH_ATTACHMENT) : 13 !== Gs && 17 !== Gs || (ws = 12, Es = gs.UNSIGNED_INT_24_8, us = gs.DEPTH24_STENCIL8, cs = gs.DEPTH_STENCIL, Ks = gs.DEPTH_STENCIL_ATTACHMENT), this._bindTextureDirectly(gs.TEXTURE_2D, ss, !0), gs.texParameteri(gs.TEXTURE_2D, gs.TEXTURE_MAG_FILTER, gs.NEAREST), gs.texParameteri(gs.TEXTURE_2D, gs.TEXTURE_MIN_FILTER, gs.NEAREST), gs.texParameteri(gs.TEXTURE_2D, gs.TEXTURE_WRAP_S, gs.CLAMP_TO_EDGE), gs.texParameteri(gs.TEXTURE_2D, gs.TEXTURE_WRAP_T, gs.CLAMP_TO_EDGE), gs.texImage2D(gs.TEXTURE_2D, 0, us, ys, Fs, 0, cs, Es, null), gs.framebufferTexture2D(gs.FRAMEBUFFER, Ks, gs.TEXTURE_2D, ss._hardwareTexture.underlyingResource, 0), this._bindTextureDirectly(gs.TEXTURE_2D, null), ms._depthStencilTexture = ss, ms._depthStencilTextureWithStencil = es, ss.baseWidth = ys, ss.baseHeight = Fs, ss.width = ys, ss.height = Fs, ss.isReady = !0, ss.samples = 1, ss.generateMipMaps = ns, ss.samplingMode = 1, ss.format = Gs, ss.type = ws, ss.label = ms.label + "-DepthStencil", zs[bs] = ss, this._internalTexturesCache.push(ss)
            }
            if (ms.setTextures(zs), us && gs.drawBuffers(Is), this._bindUnboundFramebuffer(rs), ms.setLayerAndFaceIndices(Qs, ks), this.resetTextureCache(), Cs) {
              if (os > 1) {
                const ss = gs.createFramebuffer();
                if (!ss) throw new Error("Unable to create multi sampled framebuffer");
                ms._samples = os, ms._MSAAFramebuffer = ss, bs > 0 && us && (this._bindUnboundFramebuffer(ss), gs.drawBuffers(Is), this._bindUnboundFramebuffer(rs))
              }
            } else this.updateMultipleRenderTargetTextureSampleCount(ms, os, us);
            return ms
          }, Iw.ThinEngine.prototype.updateMultipleRenderTargetTextureSampleCount = function(ss, ws) {
            let Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (this.Fx < 2 || !ss) return 1;
            if (ss.samples === ws) return ws;
            const us = this._gl;
            ws = Math.min(ws, this.getCaps().maxMSAASamples), ss._depthStencilBuffer && (us.deleteRenderbuffer(ss._depthStencilBuffer), ss._depthStencilBuffer = null), ss._MSAAFramebuffer && (us.deleteFramebuffer(ss._MSAAFramebuffer), ss._MSAAFramebuffer = null);
            const ns = ss._attachments.length;
            for (let Es = 0; Es < ns; Es++) {
              const ws = ss.textures[Es]._hardwareTexture;
              ws?.releaseMSAARenderBuffers()
            }
            if (ws > 1 && "function" === typeof us.renderbufferStorageMultisample) {
              const cs = us.createFramebuffer();
              if (!cs) throw new Error("Unable to create multi sampled framebuffer");
              ss._MSAAFramebuffer = cs, this._bindUnboundFramebuffer(cs);
              const Es = [];
              for (let Gs = 0; Gs < ns; Gs++) {
                const ns = ss.textures[Gs],
                  cs = ns._hardwareTexture,
                  Ks = us[this.Fx > 1 ? "COLOR_ATTACHMENT" + Gs : "COLOR_ATTACHMENT" + Gs + "_WEBGL"],
                  bs = this._createRenderBuffer(ns.width, ns.height, ws, -1, this._getRGBABufferInternalSizedFormat(ns.type, ns.format, ns._useSRGBBuffer), Ks);
                if (!bs) throw new Error("Unable to create multi sampled framebuffer");
                cs.addMSAARenderBuffer(bs), ns.samples = ws, Es.push(Ks)
              }
              Gs && us.drawBuffers(Es)
            } else this._bindUnboundFramebuffer(ss._framebuffer);
            const cs = ss._depthStencilTexture ? ss._depthStencilTexture.format : void 0;
            return ss._depthStencilBuffer = this._setupFramebufferDepthAttachments(ss._generateStencilBuffer, ss._generateDepthBuffer, ss.width, ss.height, ws, cs), this._bindUnboundFramebuffer(null), ss._samples = ws, ws
          }, Iw.ThinEngine.prototype.generateMipMapsMultiFramebuffer = function(ss) {
            const ws = ss,
              Gs = this._gl;
            if (ws.isMulti)
              for (let us = 0; us < ws._attachments.length; us++) {
                const ss = ws.textures[us];
                !ss?.generateMipMaps || ss?.isCube || ss?.is3D || (this._bindTextureDirectly(Gs.TEXTURE_2D, ss, !0), Gs.generateMipmap(Gs.TEXTURE_2D), this._bindTextureDirectly(Gs.TEXTURE_2D, null))
              }
          }, Iw.ThinEngine.prototype.resolveMultiFramebuffer = function(ss) {
            const ws = ss,
              Gs = this._gl;
            if (!ws._MSAAFramebuffer || !ws.isMulti) return;
            let us = ws.resolveMSAAColors ? Gs.COLOR_BUFFER_BIT : 0;
            us |= ws._generateDepthBuffer && ws.resolveMSAADepth ? Gs.DEPTH_BUFFER_BIT : 0, us |= ws._generateStencilBuffer && ws.resolveMSAAStencil ? Gs.STENCIL_BUFFER_BIT : 0;
            const ns = ws._attachments,
              cs = ns.length;
            Gs.bindFramebuffer(Gs.READ_FRAMEBUFFER, ws._MSAAFramebuffer), Gs.bindFramebuffer(Gs.DRAW_FRAMEBUFFER, ws._framebuffer);
            for (let Es = 0; Es < cs; Es++) {
              const ss = ws.textures[Es];
              for (let ws = 0; ws < cs; ws++) ns[ws] = Gs.NONE;
              ns[Es] = Gs[this.Fx > 1 ? "COLOR_ATTACHMENT" + Es : "COLOR_ATTACHMENT" + Es + "_WEBGL"], Gs.readBuffer(ns[Es]), Gs.drawBuffers(ns), Gs.blitFramebuffer(0, 0, ss.width, ss.height, 0, 0, ss.width, ss.height, us, Gs.NEAREST)
            }
            for (let Es = 0; Es < cs; Es++) ns[Es] = Gs[this.Fx > 1 ? "COLOR_ATTACHMENT" + Es : "COLOR_ATTACHMENT" + Es + "_WEBGL"];
            Gs.drawBuffers(ns), Gs.bindFramebuffer(this._gl.FRAMEBUFFER, ws._MSAAFramebuffer)
          }), !this.isSupported) return void this.dispose();
        this._textureNames = cs;
        const Us = [],
          Ps = [],
          xs = [],
          qs = [],
          ks = [],
          Qs = [],
          Ms = [],
          ls = [];
        this._initTypes(Gs, Us, Ps, xs, qs, ks, Qs, Ms, ls, ns);
        const Cs = !ns || void 0 === ns.generateDepthBuffer || ns.generateDepthBuffer,
          ms = !(!ns || void 0 === ns.generateStencilBuffer) && ns.generateStencilBuffer,
          gs = ns && ns.samples ? ns.samples : 1;
        this._multiRenderTargetOptions = {
          samplingModes: Ps,
          generateMipMaps: Es,
          generateDepthBuffer: Cs,
          generateStencilBuffer: ms,
          generateDepthTexture: Ks,
          depthTextureFormat: bs,
          types: Us,
          uos: Gs,
          useSRGBBuffers: xs,
          samples: gs,
          formats: qs,
          targetTypes: ks,
          faceIndex: Qs,
          layerIndex: Ms,
          layerCounts: ls,
          labels: cs,
          label: ss
        }, this._count = Gs, this._drawOnlyOnFirstAttachmentByDefault = Zs, Gs > 0 && (this._createInternalTextures(), this._createTextures(cs))
      }
      _initTypes(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os) {
        for (let Zs = 0; Zs < ss; Zs++) os && os.types && void 0 !== os.types[Zs] ? ws.push(os.types[Zs]) : ws.push(os && os.defaultType ? os.defaultType : 0), os && os.samplingModes && void 0 !== os.samplingModes[Zs] ? Gs.push(os.samplingModes[Zs]) : Gs.push(es.d.BILINEAR_SAMPLINGMODE), os && os.useSRGBBuffers && void 0 !== os.useSRGBBuffers[Zs] ? us.push(os.useSRGBBuffers[Zs]) : us.push(!1), os && os.formats && void 0 !== os.formats[Zs] ? ns.push(os.formats[Zs]) : ns.push(5), os && os.targetTypes && void 0 !== os.targetTypes[Zs] ? cs.push(os.targetTypes[Zs]) : cs.push(3553), os && os.faceIndex && void 0 !== os.faceIndex[Zs] ? Es.push(os.faceIndex[Zs]) : Es.push(0), os && os.layerIndex && void 0 !== os.layerIndex[Zs] ? Ks.push(os.layerIndex[Zs]) : Ks.push(0), os && os.layerCounts && void 0 !== os.layerCounts[Zs] ? bs.push(os.layerCounts[Zs]) : bs.push(1)
      }
      _createInternaTextureIndexMapping() {
        const ss = {},
          ws = [];
        if (!this._renderTarget) return ws;
        const Gs = this._renderTarget.textures;
        for (let us = 0; us < Gs.length; us++) {
          const ns = Gs[us];
          if (!ns) continue;
          const cs = ss[ns.uniqueId];
          void 0 !== cs ? ws[us] = cs : ss[ns.uniqueId] = us
        }
        return ws
      }
      _rebuild() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        if (this._count < 1 || ss) return;
        const us = this._createInternaTextureIndexMapping();
        this.releaseInternalTextures(), this._createInternalTextures(), ws && (this._releaseTextures(), this._createTextures(Gs));
        const ns = this._renderTarget.textures;
        for (let cs = 0; cs < ns.length; cs++) {
          const ss = this._textures[cs];
          void 0 !== us[cs] && this._renderTarget.setTexture(ns[us[cs]], cs), ss._texture = ns[cs], ss._texture && (ss._noMipmap = !ss._texture.useMipMaps, ss._useSRGBBuffer = ss._texture._useSRGBBuffer)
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
        const ws = this._renderTarget.textures;
        this._textures = [];
        for (let Gs = 0; Gs < ws.length; Gs++) {
          const us = new es.d(null, this.RY());
          ss?.[Gs] && (us.name = ss[Gs]), us._texture = ws[Gs], us._texture && (us._noMipmap = !us._texture.useMipMaps, us._useSRGBBuffer = us._texture._useSRGBBuffer), this._textures.push(us)
        }
      }
      setInternalTexture(ss, ws) {
        let Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this.renderTarget && (0 === ws && (this._texture = ss), this.renderTarget.setTexture(ss, ws, Gs), this.textures[ws] || (this.textures[ws] = new es.d(null, this.RY()), this.textures[ws].name = this._textureNames?.[ws] ?? this.textures[ws].name), this.textures[ws]._texture = ss, this.textures[ws]._noMipmap = !ss.useMipMaps, this.textures[ws]._useSRGBBuffer = ss._useSRGBBuffer, this._count = this.renderTarget.textures ? this.renderTarget.textures.length : 0, this._multiRenderTargetOptions.types && (this._multiRenderTargetOptions.types[ws] = ss.type), this._multiRenderTargetOptions.samplingModes && (this._multiRenderTargetOptions.samplingModes[ws] = ss.samplingMode), this._multiRenderTargetOptions.useSRGBBuffers && (this._multiRenderTargetOptions.useSRGBBuffers[ws] = ss._useSRGBBuffer), this._multiRenderTargetOptions.targetTypes && -1 !== this._multiRenderTargetOptions.targetTypes[ws])) {
          let Gs;
          Gs = ss.is2DArray ? 35866 : ss.isCube ? 34067 : ss.is3D ? 32879 : 3553, this._multiRenderTargetOptions.targetTypes[ws] = Gs
        }
      }
      setLayerAndFaceIndex(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        this.textures[ss] && this.renderTarget && (this._multiRenderTargetOptions.layerIndex && (this._multiRenderTargetOptions.layerIndex[ss] = ws), this._multiRenderTargetOptions.faceIndex && (this._multiRenderTargetOptions.faceIndex[ss] = Gs), this.renderTarget.setLayerAndFaceIndex(ss, ws, Gs))
      }
      setLayerAndFaceIndices(ss, ws) {
        this.renderTarget && (this._multiRenderTargetOptions.layerIndex = ss, this._multiRenderTargetOptions.faceIndex = ws, this.renderTarget.setLayerAndFaceIndices(ss, ws))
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
      updateCount(ss, ws, Gs) {
        this._multiRenderTargetOptions.uos = ss, this._count = ss;
        const us = [],
          ns = [],
          cs = [],
          Es = [],
          Ks = [],
          bs = [],
          os = [],
          Zs = [];
        this._textureNames = Gs, this._initTypes(ss, us, ns, cs, Es, Ks, bs, os, Zs, ws), this._multiRenderTargetOptions.types = us, this._multiRenderTargetOptions.samplingModes = ns, this._multiRenderTargetOptions.useSRGBBuffers = cs, this._multiRenderTargetOptions.formats = Es, this._multiRenderTargetOptions.targetTypes = Ks, this._multiRenderTargetOptions.faceIndex = bs, this._multiRenderTargetOptions.layerIndex = os, this._multiRenderTargetOptions.layerCounts = Zs, this._multiRenderTargetOptions.labels = Gs, this._rebuild(!1, !0, Gs)
      }
      _unbindFrameBuffer(ss, ws) {
        this._renderTarget && ss.unBindMultiColorAttachmentFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(ws)
        }))
      }
      dispose() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._releaseTextures(), ss ? this._texture = null : this.releaseInternalTextures(), super.dispose()
      }
      releaseInternalTextures() {
        const ss = this._renderTarget?.textures;
        if (ss) {
          for (let ws = ss.length - 1; ws >= 0; ws--) this._textures[ws]._texture = null;
          this._renderTarget?.dispose(), this._renderTarget = null
        }
      }
    }
    var Sw = Gs(44680);
    class tw {
      constructor(ss) {
        this.name = Sw.d.NAME_GEOMETRYBUFFERRENDERER, this.Zq = ss
      }
      register() {
        this.Zq._gatherRenderTargetsStage.registerStep(Sw.d.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER, this, this._gatherRenderTargets)
      }
      rebuild() {}
      dispose() {}
      _gatherRenderTargets(ss) {
        this.Zq._geometryBufferRenderer && ss.push(this.Zq._geometryBufferRenderer.getGBuffer())
      }
    }
    let Rw = !1;
    var Ww;
    ! function(ss) {
      ss[ss.Small = 0] = "Small", ss[ss.Medium = 1] = "Medium", ss[ss.Large = 2] = "Large", ss[ss.ExtraLarge = 3] = "ExtraLarge"
    }(Ww || (Ww = {}));
    const Vw = ["diffuseSampler", "bumpSampler", "reflectivitySampler", "albedoSampler", "morphTargets", "boneSampler", "transmissionWeightSampler", "subsurfaceWeightSampler", "iblShadowSampler"],
      Lw = ["world", "mBones", "viewProjection", "diffuseMatrix", "alphaCutOff", "view", "previousWorld", "previousViewProjection", "mPreviousBones", "bumpMatrix", "reflectivityMatrix", "albedoMatrix", "reflectivityColor", "albedoColor", "reflectionMatrix", "vTransmissionWeight", "vSubsurfaceWeight", "vEyePosition", "vTransmissionScatterAnisotropy", "vSubsurfaceScatterAnisotropy", "shadowTextureSize", "metallic", "glossiness", "vTangentSpaceParams", "vBumpInfos", "morphTargetInfluences", "morphTargetCount", "morphTargetTextureInfo", "morphTargetTextureIndices", "boneTextureInfo", "objectId", "meshBlendTag"];
    class pw {
      get renderTransparentMeshes() {
        return this._renderTransparentMeshes
      }
      set renderTransparentMeshes(ss) {
        if (ss && this._enableMeshBlendTag && !this._scene.NP().getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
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
      _forceTextureType(ss, ws) {
        ss === pw.POSITION_TEXTURE_TYPE ? (this._positionIndex = ws, this._enablePosition = !0) : ss === pw.VELOCITY_TEXTURE_TYPE ? (this._velocityIndex = ws, this._enableVelocity = !0) : ss === pw.VELOCITY_LINEAR_TEXTURE_TYPE ? (this._velocityLinearIndex = ws, this._enableVelocityLinear = !0) : ss === pw.REFLECTIVITY_TEXTURE_TYPE ? (this._reflectivityIndex = ws, this._enableReflectivity = !0) : ss === pw.DEPTH_TEXTURE_TYPE ? (this._depthIndex = ws, this._enableDepth = !0) : ss === pw.NORMAL_TEXTURE_TYPE ? (this._normalIndex = ws, this._enableNormal = !0) : ss === pw.SCREENSPACE_DEPTH_TEXTURE_TYPE ? (this._screenspaceDepthIndex = ws, this._enableScreenspaceDepth = !0) : ss === pw.IRRADIANCE_TEXTURE_TYPE ? (this._irradianceIndex = ws, this._enableIrradiance = !0) : ss === pw.OBJECT_ID_TEXTURE_TYPE ? (this._objectIdIndex = ws, this._enableObjectId = !0) : ss === pw.MESH_BLEND_TAG_TEXTURE_TYPE && (this._meshBlendTagIndex = ws, this._enableMeshBlendTag = !0)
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
          case pw.POSITION_TEXTURE_TYPE:
            return this._positionIndex;
          case pw.VELOCITY_TEXTURE_TYPE:
            return this._velocityIndex;
          case pw.VELOCITY_LINEAR_TEXTURE_TYPE:
            return this._velocityLinearIndex;
          case pw.REFLECTIVITY_TEXTURE_TYPE:
            return this._reflectivityIndex;
          case pw.DEPTH_TEXTURE_TYPE:
            return this._depthIndex;
          case pw.NORMAL_TEXTURE_TYPE:
            return this._normalIndex;
          case pw.SCREENSPACE_DEPTH_TEXTURE_TYPE:
            return this._screenspaceDepthIndex;
          case pw.IRRADIANCE_TEXTURE_TYPE:
            return this._irradianceIndex;
          case pw.OBJECT_ID_TEXTURE_TYPE:
            return this._objectIdIndex;
          case pw.MESH_BLEND_TAG_TEXTURE_TYPE:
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
          const ss = this._scene.NP(),
            ws = Math.min(ss.getCaps().maxDrawBuffers ?? 1, 8),
            Gs = this._assignRenderTargetIndices()[0] + 1;
          if (ss.getCaps().drawBuffersExtension && Gs > ws) throw new Error(`GeometryBufferRenderer: ${Gs} color attachments were requested, but this engine supports at most ${ws}`)
        }
        this._enableObjectId = ss, ss || (this._objectIdIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableMeshBlendingTag() {
        return this._enableMeshBlendTag
      }
      set enableMeshBlendingTag(ss) {
        if (this._enableMeshBlendTag !== ss) {
          if (ss) {
            const ss = this._scene.NP();
            if (! function(ss) {
                return "NATIVE" !== ss.shaderPlatformName && (ss.isWebGPU || 2 === ss.Fx)
              }(ss)) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require WebGL2 or WebGPU");
            if (this.renderTransparentMeshes && !ss.isWebGPU && !ss.getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
            if (this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: mesh-blending tag textures are not supported when linked to the PrePassRenderer");
            if (1 !== this.samples) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
            if (!this._enableMeshBlendTag) {
              const ws = Math.min(ss.getCaps().maxDrawBuffers ?? 1, 8),
                Gs = this._assignRenderTargetIndices()[0] + 1;
              if (ss.getCaps().drawBuffersExtension && Gs > ws) throw new Error(`GeometryBufferRenderer: ${Gs} color attachments were requested, but this engine supports at most ${ws}`)
            }
          }
          this._enableMeshBlendTag = ss, ss || (this._meshBlendTagIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
        }
      }
      get Zq() {
        return this._scene
      }
      get ratio() {
        return "object" === typeof this._ratioOrDimensions ? 1 : this._ratioOrDimensions
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 15,
          us = arguments.length > 3 ? arguments[3] : void 0;
        var ns;
        this._previousTransformationMatrices = {}, this._previousBonesTransformationMatrices = {}, this.excludedSkinnedMeshesFromVelocity = [], this._renderTransparentMeshes = !0, this.generateNormalsInWorldSpace = !1, this._normalsAreUnsigned = !1, this._resizeObserver = null, this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableReflectivity = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._clearColor = new fs.e(0, 0, 0, 0), this._clearDepthColor = new fs.e(0, 0, 0, 1), this._positionIndex = -1, this._velocityIndex = -1, this._velocityLinearIndex = -1, this._reflectivityIndex = -1, this._depthIndex = -1, this._normalIndex = -1, this._screenspaceDepthIndex = -1, this._irradianceIndex = -1, this._objectIdIndex = -1, this._meshBlendTagIndex = -1, this._linkedWithPrePass = !1, this.generateIrradianceWithScatterMask = !1, this.useSpecificClearForDepthTexture = !1, this._shaderLanguage = 0, this._shadersLoaded = !1, this._scene = ss, this._ratioOrDimensions = ws, this._useUbo = ss.NP().supportsUniformBuffers, this._depthFormat = Gs, this._textureTypesAndFormats = us || {}, this._initShaderSourceAsync(), ns = pw, Rw || (Rw = !0, Object.defineProperty(Rs.c.prototype, "geometryBufferRenderer", {
          get: function() {
            return this._geometryBufferRenderer
          },
          set: function(ss) {
            ss && ss.isSupported && (this._geometryBufferRenderer = ss)
          },
          enumerable: !0,
          configurable: !0
        }), Rs.c.prototype.enableGeometryBufferRenderer = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 15,
            Gs = arguments.length > 2 ? arguments[2] : void 0;
          return this._geometryBufferRenderer || (this._geometryBufferRenderer = new ns(this, ss, ws, Gs), this._geometryBufferRenderer.isSupported || (this._geometryBufferRenderer = null)), this._geometryBufferRenderer
        }, Rs.c.prototype.disableGeometryBufferRenderer = function() {
          this._geometryBufferRenderer && (this._geometryBufferRenderer.dispose(), this._geometryBufferRenderer = null)
        }, ns._SceneComponentInitialization = ss => {
          let ws = ss._getComponent(Sw.d.NAME_GEOMETRYBUFFERRENDERER);
          ws || (ws = new tw(ss), ss.YEs(ws))
        }), pw._SceneComponentInitialization(this._scene), this._createRenderTargets()
      }
      async _initShaderSourceAsync() {
        this._scene.NP().isWebGPU && !pw.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([Gs.e(703).then((() => Gs(68792))), Promise.all([Gs.e(702), Gs.e(714)]).then((() => Gs(68799)))])) : await Promise.all([Gs.e(686).then((() => Gs(68806))), Gs.e(685).then((() => Gs(68810)))]), this._shadersLoaded = !0
      }
      isReady(ss, ws) {
        if (!this._shadersLoaded) return !1;
        const Gs = ss.sx();
        if (Gs && Gs.disableDepthWrite) return !1;
        if (function(ss) {
            return ss._isGaussianSplatting || "GaussianSplattingMesh" === (ws = ss.getClassName()) || "GaussianSplattingStream" === ws;
            var ws
          }(ss.getMesh())) return !1;
        const us = [],
          ns = [Vs.h.PositionKind],
          cs = ss.getMesh();
        cs.isVerticesDataPresent(Vs.h.NormalKind) && (us.push("#define HAS_NORMAL_ATTRIBUTE"), ns.push(Vs.h.NormalKind));
        let Es = !1,
          Ks = !1;
        if (Gs) {
          let ss = !1;
          if (Gs.needAlphaTestingForMesh(cs) && Gs.getAlphaTestTexture() && (us.push("#define ALPHATEST"), us.push(`#define ALPHATEST_UV${Gs.getAlphaTestTexture().coordinatesIndex+1}`), ss = !0), (Gs.bumpTexture || Gs.normalTexture || Gs.geometryNormalTexture) && ds.e.BumpTextureEnabled) {
            const ws = Gs.bumpTexture || Gs.normalTexture || Gs.geometryNormalTexture;
            us.push("#define BUMP"), us.push(`#define BUMP_UV${ws.coordinatesIndex+1}`), ss = !0
          }
          if (this._enableReflectivity) {
            let ws = !1;
            if ("PBRMetallicRoughnessMaterial" === Gs.getClassName()) Gs.metallicRoughnessTexture && (us.push("#define ORMTEXTURE"), us.push(`#define REFLECTIVITY_UV${Gs.metallicRoughnessTexture.coordinatesIndex+1}`), us.push("#define METALLICWORKFLOW"), ss = !0, ws = !0), null != Gs.metallic && (us.push("#define METALLIC"), us.push("#define METALLICWORKFLOW"), ws = !0), null != Gs.roughness && (us.push("#define ROUGHNESS"), us.push("#define METALLICWORKFLOW"), ws = !0), ws && (Gs.baseTexture && (us.push("#define ALBEDOTEXTURE"), us.push(`#define ALBEDO_UV${Gs.baseTexture.coordinatesIndex+1}`), Gs.baseTexture.gammaSpace && us.push("#define GAMMAALBEDO"), ss = !0), Gs.baseColor && us.push("#define ALBEDOCOLOR"));
            else if ("PBRSpecularGlossinessMaterial" === Gs.getClassName()) Gs.specularGlossinessTexture ? (us.push("#define SPECULARGLOSSINESSTEXTURE"), us.push(`#define REFLECTIVITY_UV${Gs.specularGlossinessTexture.coordinatesIndex+1}`), ss = !0, Gs.specularGlossinessTexture.gammaSpace && us.push("#define GAMMAREFLECTIVITYTEXTURE")) : Gs.specularColor && us.push("#define REFLECTIVITYCOLOR"), null != Gs.glossiness && us.push("#define GLOSSINESS");
            else if ("PBRMaterial" === Gs.getClassName()) Gs.metallicTexture && (us.push("#define ORMTEXTURE"), us.push(`#define REFLECTIVITY_UV${Gs.metallicTexture.coordinatesIndex+1}`), us.push("#define METALLICWORKFLOW"), ss = !0, ws = !0), null != Gs.metallic && (us.push("#define METALLIC"), us.push("#define METALLICWORKFLOW"), ws = !0), null != Gs.roughness && (us.push("#define ROUGHNESS"), us.push("#define METALLICWORKFLOW"), ws = !0), ws ? (Gs.albedoTexture && (us.push("#define ALBEDOTEXTURE"), us.push(`#define ALBEDO_UV${Gs.albedoTexture.coordinatesIndex+1}`), Gs.albedoTexture.gammaSpace && us.push("#define GAMMAALBEDO"), ss = !0), Gs.albedoColor && us.push("#define ALBEDOCOLOR")) : (Gs.reflectivityTexture ? (us.push("#define SPECULARGLOSSINESSTEXTURE"), us.push(`#define REFLECTIVITY_UV${Gs.reflectivityTexture.coordinatesIndex+1}`), Gs.reflectivityTexture.gammaSpace && us.push("#define GAMMAREFLECTIVITYTEXTURE"), ss = !0) : Gs.reflectivityColor && us.push("#define REFLECTIVITYCOLOR"), null != Gs.microSurface && us.push("#define GLOSSINESS"));
            else if ("StandardMaterial" === Gs.getClassName()) Gs.specularTexture && (us.push("#define REFLECTIVITYTEXTURE"), us.push(`#define REFLECTIVITY_UV${Gs.specularTexture.coordinatesIndex+1}`), Gs.specularTexture.gammaSpace && us.push("#define GAMMAREFLECTIVITYTEXTURE"), ss = !0), Gs.specularColor && us.push("#define REFLECTIVITYCOLOR");
            else if ("OpenPBRMaterial" === Gs.getClassName()) {
              const ws = Gs;
              us.push("#define METALLIC"), us.push("#define ROUGHNESS"), ws._useRoughnessFromMetallicTextureGreen && ws.baseMetalnessTexture ? (us.push("#define ORMTEXTURE"), us.push(`#define REFLECTIVITY_UV${ws.baseMetalnessTexture.coordinatesIndex+1}`), ss = !0) : ws.baseMetalnessTexture ? (us.push("#define METALLIC_TEXTURE"), us.push(`#define METALLIC_UV${ws.baseMetalnessTexture.coordinatesIndex+1}`), ss = !0) : ws.specularRoughnessTexture && (us.push("#define ROUGHNESS_TEXTURE"), us.push(`#define ROUGHNESS_UV${ws.specularRoughnessTexture.coordinatesIndex+1}`), ss = !0), ws.baseColorTexture && (us.push("#define ALBEDOTEXTURE"), us.push(`#define ALBEDO_UV${ws.baseColorTexture.coordinatesIndex+1}`), ws.baseColorTexture.gammaSpace && us.push("#define GAMMAALBEDO"), ss = !0), ws.baseColor && us.push("#define ALBEDOCOLOR")
            }
          }
          if (this._enableIrradiance && this.generateIrradianceWithScatterMask && (us.push("#define IRRADIANCE_SCATTER_MASK"), "OpenPBRMaterial" === Gs.getClassName())) {
            const ws = Gs;
            ws.subsurfaceWeight > 0 && ws.subsurfaceWeightTexture && (us.push("#define SUBSURFACE_WEIGHT"), us.push(`#define SUBSURFACEWEIGHT_UV${ws.subsurfaceWeightTexture.coordinatesIndex+1}`), ss = !0), ws.transmissionWeight > 0 && ws.transmissionWeightTexture && (us.push("#define TRANSMISSION_WEIGHT"), us.push(`#define TRANSMISSIONWEIGHT_UV${ws.transmissionWeightTexture.coordinatesIndex+1}`), ss = !0)
          }
          ss && (us.push("#define NEED_UV"), cs.isVerticesDataPresent(Vs.h.UVKind) && (ns.push(Vs.h.UVKind), us.push("#define UV1"), Es = !0), cs.isVerticesDataPresent(Vs.h.UV2Kind) && (ns.push(Vs.h.UV2Kind), us.push("#define UV2"), Ks = !0))
        }
        if (this._enableDepth && (us.push("#define DEPTH"), us.push("#define DEPTH_INDEX " + this._depthIndex)), this._enableNormal && (us.push("#define NORMAL"), us.push("#define NORMAL_INDEX " + this._normalIndex)), this._enablePosition && (us.push("#define POSITION"), us.push("#define POSITION_INDEX " + this._positionIndex)), this._enableVelocity && (us.push("#define VELOCITY"), us.push("#define VELOCITY_INDEX " + this._velocityIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(cs) && us.push("#define BONES_VELOCITY_ENABLED")), this._enableVelocityLinear && (us.push("#define VELOCITY_LINEAR"), us.push("#define VELOCITY_LINEAR_INDEX " + this._velocityLinearIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(cs) && us.push("#define BONES_VELOCITY_ENABLED")), this._enableReflectivity && (us.push("#define REFLECTIVITY"), us.push("#define REFLECTIVITY_INDEX " + this._reflectivityIndex)), this._enableScreenspaceDepth && -1 !== this._screenspaceDepthIndex && (us.push("#define SCREENSPACE_DEPTH_INDEX " + this._screenspaceDepthIndex), us.push("#define SCREENSPACE_DEPTH")), this._enableIrradiance && -1 !== this._irradianceIndex) {
          us.push("#define IRRADIANCE_INDEX " + this._irradianceIndex), us.push("#define IRRADIANCE");
          const ss = this._scene;
          if (ss.environmentTexture) {
            const ws = {};
            let ns = !1,
              cs = 0;
            "OpenPBRMaterial" !== Gs.getClassName() && "StandardMaterial" !== Gs.getClassName() && "PBRMetallicRoughnessMaterial" !== Gs.getClassName() && "PBRSpecularGlossinessMaterial" !== Gs.getClassName() && "PBRMaterial" !== Gs.getClassName() || (ns = !!Gs.realtimeFiltering, cs = Gs.realtimeFilteringQuality || 0), (0, sw.K)(ss, ss.environmentTexture, ws, ns, cs, !0);
            for (const ss in ws) ws[ss] && us.push("#define " + ss);
            ws.USEIRRADIANCEMAP || us.push("#define SPHERICAL_HARMONICS");
            const Es = ss.postProcessRenderPipelineManager.supportedPipelines.find((ss => "IBLShadowsRenderPipeline" === ss.getClassName()));
            if (Es) {
              const ss = Es;
              ss._getAccumulatedTexture() && (us.push("#define IBL_SHADOW_TEXTURE"), ss.coloredShadows && us.push("#define COLORED_IBL_SHADOWS"))
            }
          }
        }
        this._enableObjectId && (us.push("#define OBJECT_ID"), us.push("#define OBJECT_ID_INDEX " + this._objectIdIndex)), this._enableMeshBlendTag && (us.push("#define MESH_BLEND_TAG"), us.push("#define MESH_BLEND_TAG_INDEX " + this._meshBlendTagIndex)), this.generateNormalsInWorldSpace && us.push("#define NORMAL_WORLDSPACE"), this._normalsAreUnsigned && us.push("#define ENCODE_NORMAL"), cs.useBones && cs.computeBonesUsingShaders && cs.skeleton ? (ns.push(Vs.h.MatricesIndicesKind), ns.push(Vs.h.MatricesWeightsKind), cs.numBoneInfluencers > 4 && (ns.push(Vs.h.MatricesIndicesExtraKind), ns.push(Vs.h.MatricesWeightsExtraKind)), us.push("#define NUM_BONE_INFLUENCERS " + cs.numBoneInfluencers), us.push("#define BONETEXTURE " + cs.skeleton.isUsingTextureForMatrices), us.push("#define BonesPerMesh " + (cs.skeleton.bones.length + 1))) : (us.push("#define NUM_BONE_INFLUENCERS 0"), us.push("#define BONETEXTURE false"), us.push("#define BonesPerMesh 0"));
        const bs = cs.morphTargetManager ? (0, sw.H)(cs.morphTargetManager, us, ns, cs, !0, !0, !1, Es, Ks, !1) : 0;
        ws && (us.push("#define INSTANCES"), (0, sw.hb)(ns, this._enableVelocity || this._enableVelocityLinear), ss.getRenderingMesh().hasThinInstances && us.push("#define THIN_INSTANCES")), this._linkedWithPrePass ? us.push("#define SCENE_MRT_COUNT " + this._attachmentsFromPrePass.length) : us.push("#define SCENE_MRT_COUNT " + this._multiRenderTarget.textures.length), (0, Uw.o)(Gs, this._scene, us);
        const os = this._scene.NP(),
          Zs = ss._getDrawWrapper(void 0, !0),
          Us = Zs.defines,
          Ps = us.join("\n");
        return Us !== Ps && Zs.setEffect(os.createEffect("geometry", {
          attributes: ns,
          uniformsNames: Lw,
          samplers: Vw,
          defines: Ps,
          onCompiled: null,
          fallbacks: null,
          onError: null,
          uniformBuffersNames: ["Scene"],
          indexParameters: {
            buffersCount: this._multiRenderTarget.textures.length - 1,
            maxSimultaneousMorphTargets: bs
          },
          shaderLanguage: this.shaderLanguage
        }, os), Ps), Zs.effect.isReady()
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
          this._scene.NP().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null
        }
        this._multiRenderTarget?.renderTarget && this.Zq.NP()._currentRenderTarget === this._multiRenderTarget.renderTarget && this.Zq.NP().unBindFramebuffer(this._multiRenderTarget?.renderTarget), this.getGBuffer().dispose()
      }
      _assignRenderTargetIndices() {
        const ss = [],
          ws = [];
        let Gs = 0;
        return this._enableDepth && (this._depthIndex = Gs, Gs++, ss.push("gBuffer_Depth"), ws.push(this._textureTypesAndFormats[pw.DEPTH_TEXTURE_TYPE])), this._enableNormal && (this._normalIndex = Gs, Gs++, ss.push("gBuffer_Normal"), ws.push(this._textureTypesAndFormats[pw.NORMAL_TEXTURE_TYPE])), this._enablePosition && (this._positionIndex = Gs, Gs++, ss.push("gBuffer_Position"), ws.push(this._textureTypesAndFormats[pw.POSITION_TEXTURE_TYPE])), this._enableVelocity && (this._velocityIndex = Gs, Gs++, ss.push("gBuffer_Velocity"), ws.push(this._textureTypesAndFormats[pw.VELOCITY_TEXTURE_TYPE])), this._enableVelocityLinear && (this._velocityLinearIndex = Gs, Gs++, ss.push("gBuffer_VelocityLinear"), ws.push(this._textureTypesAndFormats[pw.VELOCITY_LINEAR_TEXTURE_TYPE])), this._enableReflectivity && (this._reflectivityIndex = Gs, Gs++, ss.push("gBuffer_Reflectivity"), ws.push(this._textureTypesAndFormats[pw.REFLECTIVITY_TEXTURE_TYPE])), this._enableScreenspaceDepth && (this._screenspaceDepthIndex = Gs, Gs++, ss.push("gBuffer_ScreenspaceDepth"), ws.push(this._textureTypesAndFormats[pw.SCREENSPACE_DEPTH_TEXTURE_TYPE])), this._enableIrradiance && (this._irradianceIndex = Gs, Gs++, ss.push("gBuffer_Irradiance"), ws.push(this._textureTypesAndFormats[pw.IRRADIANCE_TEXTURE_TYPE])), this._enableObjectId && (this._objectIdIndex = Gs, Gs++, ss.push("gBuffer_ObjectId"), ws.push({
          textureType: 0,
          textureFormat: 5,
          samplingMode: 1
        })), this._enableMeshBlendTag && (this._meshBlendTagIndex = Gs, Gs++, ss.push("gBuffer_MeshBlendTag"), ws.push({
          textureType: 0,
          textureFormat: 8,
          samplingMode: 1
        })), [Gs, ss, ws]
      }
      _createRenderTargets() {
        const ss = this._scene.NP(),
          [ws, Gs, us] = this._assignRenderTargetIndices(),
          ns = Math.min(ss.getCaps().maxDrawBuffers ?? 1, 8);
        if (ss.getCaps().drawBuffersExtension && ws > ns) throw new Error(`GeometryBufferRenderer: ${ws} color attachments were requested, but this engine supports at most ${ns}`);
        let Es = 0;
        ss._caps.textureFloat && ss._caps.textureFloatLinearFiltering ? Es = 1 : ss._caps.textureHalfFloat && ss._caps.textureHalfFloatLinearFiltering && (Es = 2);
        const Ks = this._getRenderTargetDimensions(),
          bs = [],
          os = [],
          Zs = [];
        for (const cs of us) cs ? (bs.push(cs.textureType), os.push(cs.textureFormat), Zs.push(cs.samplingMode ?? 2)) : (bs.push(Es), os.push(5), Zs.push(2));
        if (this._normalsAreUnsigned = 11 === bs[pw.NORMAL_TEXTURE_TYPE] || 13 === bs[pw.NORMAL_TEXTURE_TYPE], this._multiRenderTarget = new hw("gBuffer", Ks, ws, this._scene, {
            generateMipMaps: !1,
            generateDepthTexture: !0,
            types: bs,
            formats: os,
            samplingModes: Zs,
            depthTextureFormat: this._depthFormat
          }, Gs.concat("gBuffer_DepthBuffer")), !this.isSupported) return;
        this._multiRenderTarget.wrapU = es.d.CLAMP_ADDRESSMODE, this._multiRenderTarget.wrapV = es.d.CLAMP_ADDRESSMODE, this._multiRenderTarget.refreshRate = 1, this._multiRenderTarget.renderParticles = !1, this._multiRenderTarget.renderList = null;
        const Us = [!0],
          Ps = [!1],
          xs = [!0];
        for (let cs = 1; cs < ws; ++cs) Us.push(!0), xs.push(!1), Ps.push(!0);
        const qs = ss.buildTextureLayout(Us),
          ks = ss.buildTextureLayout(Ps),
          Qs = ss.buildTextureLayout(xs);
        this._multiRenderTarget.onClearObservable.add((ss => {
          const ws = this.useSpecificClearForDepthTexture ? ks : qs;
          ss.clearAttachments(this._clearColor, ws, !0, !0, !0), this.useSpecificClearForDepthTexture && ss.clearAttachments(this._clearDepthColor, Qs, !0, !1, !1), ss.bindAttachments(qs)
        })), this._resizeObserver = ss.onResizeObservable.add((() => {
          this._multiRenderTarget && this._multiRenderTarget.resize(this._getRenderTargetDimensions())
        }));
        const Ms = ss => {
          const ws = ss.getRenderingMesh(),
            Gs = ss.getEffectiveMesh(),
            us = this._scene,
            ns = us.NP(),
            Es = ss.sx();
          if (!Es) return;
          if (Gs._internalAbstractMeshDataInfo._isActiveIntermediate = !1, (this._enableVelocity || this._enableVelocityLinear) && !this._previousTransformationMatrices[Gs.uniqueId] && (this._previousTransformationMatrices[Gs.uniqueId] = {
              Xo: Ws.d.Identity(),
              viewProjection: us.getTransformMatrix()
            }, ws.skeleton)) {
            const ss = ws.skeleton.getTransformMatrices(ws);
            this._previousBonesTransformationMatrices[ws.uniqueId] = this._copyBonesTransformationMatrices(ss, new Float32Array(ss.length))
          }
          const Ks = ws._getInstancesRenderList(ss._id, !!ss.getReplacementMesh());
          if (Ks.mustReturn) return;
          const bs = ns.getCaps().instancedArrays && (null !== Ks.visibleInstances[ss._id] || ws.hasThinInstances),
            os = Gs.getWorldMatrix();
          if (this.isReady(ss, bs)) {
            const Zs = ss._getDrawWrapper();
            if (!Zs) return;
            const Us = Zs.effect;
            let Ps;
            ns.enableEffect(Zs), bs || ws._bind(ss, Us, Es.fillMode), this._useUbo ? ((0, sw.r)(Us, this._scene.getSceneUniformBuffer()), this._scene.finalizeSceneUbo()) : (Us.setMatrix("viewProjection", us.getTransformMatrix()), Us.setMatrix("view", us.getViewMatrix()), this._scene.bindEyePosition(Us, "vEyePosition"));
            if (ws._instanceDataStorage.isFrozen || !Es.backFaceCulling && null === Es.sideOrientation) Ps = ws._effectiveSideOrientation;
            else {
              const ss = Gs._getWorldMatrixDeterminant();
              Ps = Es._getEffectiveOrientation(ws), ss < 0 && (Ps = Ps === cs.b.ClockWiseSideOrientation ? cs.b.CounterClockWiseSideOrientation : cs.b.ClockWiseSideOrientation)
            }
            if (Es._preBind(Zs, Ps), Es.needAlphaTestingForMesh(Gs)) {
              const ss = Es.getAlphaTestTexture();
              ss && (Us.setTexture("diffuseSampler", ss), Us.setMatrix("diffuseMatrix", ss.getTextureMatrix()), Us.setFloat("alphaCutOff", Es.alphaCutOff ?? .4))
            }
            if ((Es.bumpTexture || Es.normalTexture || Es.geometryNormalTexture) && us.NP().getCaps().standardDerivatives && ds.e.BumpTextureEnabled) {
              const ss = Es.bumpTexture || Es.normalTexture || Es.geometryNormalTexture;
              Us.setFloat3("vBumpInfos", ss.coordinatesIndex, 1 / ss.level, Es.parallaxScaleBias), Us.setMatrix("bumpMatrix", ss.getTextureMatrix()), Us.setTexture("bumpSampler", ss), Us.setFloat2("vTangentSpaceParams", Es.invertNormalMapX ? -1 : 1, Es.invertNormalMapY ? -1 : 1)
            }
            if (this._enableReflectivity)
              if ("PBRMetallicRoughnessMaterial" === Es.getClassName()) null !== Es.metallicRoughnessTexture && (Us.setTexture("reflectivitySampler", Es.metallicRoughnessTexture), Us.setMatrix("reflectivityMatrix", Es.metallicRoughnessTexture.getTextureMatrix())), null !== Es.metallic && Us.setFloat("metallic", Es.metallic), null !== Es.roughness && Us.setFloat("glossiness", 1 - Es.roughness), null !== Es.baseTexture && (Us.setTexture("albedoSampler", Es.baseTexture), Us.setMatrix("albedoMatrix", Es.baseTexture.getTextureMatrix())), null !== Es.baseColor && Us.setColor3("albedoColor", Es.baseColor);
              else if ("PBRSpecularGlossinessMaterial" === Es.getClassName()) null !== Es.specularGlossinessTexture ? (Us.setTexture("reflectivitySampler", Es.specularGlossinessTexture), Us.setMatrix("reflectivityMatrix", Es.specularGlossinessTexture.getTextureMatrix())) : null !== Es.specularColor && Us.setColor3("reflectivityColor", Es.specularColor), null !== Es.glossiness && Us.setFloat("glossiness", Es.glossiness);
            else if ("PBRMaterial" === Es.getClassName()) null !== Es.metallicTexture && (Us.setTexture("reflectivitySampler", Es.metallicTexture), Us.setMatrix("reflectivityMatrix", Es.metallicTexture.getTextureMatrix())), null !== Es.metallic && Us.setFloat("metallic", Es.metallic), null !== Es.roughness && Us.setFloat("glossiness", 1 - Es.roughness), null !== Es.roughness || null !== Es.metallic || null !== Es.metallicTexture ? (null !== Es.albedoTexture && (Us.setTexture("albedoSampler", Es.albedoTexture), Us.setMatrix("albedoMatrix", Es.albedoTexture.getTextureMatrix())), null !== Es.albedoColor && Us.setColor3("albedoColor", Es.albedoColor)) : (null !== Es.reflectivityTexture ? (Us.setTexture("reflectivitySampler", Es.reflectivityTexture), Us.setMatrix("reflectivityMatrix", Es.reflectivityTexture.getTextureMatrix())) : null !== Es.reflectivityColor && Us.setColor3("reflectivityColor", Es.reflectivityColor), null !== Es.microSurface && Us.setFloat("glossiness", Es.microSurface));
            else if ("StandardMaterial" === Es.getClassName()) null !== Es.specularTexture && (Us.setTexture("reflectivitySampler", Es.specularTexture), Us.setMatrix("reflectivityMatrix", Es.specularTexture.getTextureMatrix())), null !== Es.specularColor && Us.setColor3("reflectivityColor", Es.specularColor);
            else if ("OpenPBRMaterial" === Es.getClassName()) {
              const ss = Es;
              ss._useRoughnessFromMetallicTextureGreen && ss.baseMetalnessTexture ? (Us.setTexture("reflectivitySampler", ss.baseMetalnessTexture), Us.setMatrix("reflectivityMatrix", ss.baseMetalnessTexture.getTextureMatrix())) : ss.baseMetalnessTexture ? (Us.setTexture("metallicSampler", ss.baseMetalnessTexture), Us.setMatrix("metallicMatrix", ss.baseMetalnessTexture.getTextureMatrix())) : ss.specularRoughnessTexture && (Us.setTexture("roughnessSampler", ss.specularRoughnessTexture), Us.setMatrix("roughnessMatrix", ss.specularRoughnessTexture.getTextureMatrix())), Us.setFloat("metallic", ss.baseMetalness), Us.setFloat("glossiness", 1 - ss.specularRoughness), null !== ss.baseColorTexture && (Us.setTexture("albedoSampler", ss.baseColorTexture), Us.setMatrix("albedoMatrix", ss.baseColorTexture.getTextureMatrix())), null !== ss.baseColor && Us.setColor3("albedoColor", ss.baseColor)
            }
            if (this._enableIrradiance && us.environmentTexture) {
              const ss = us.environmentTexture,
                ws = us.postProcessRenderPipelineManager.supportedPipelines.find((ss => "IBLShadowsRenderPipeline" === ss.getClassName()));
              if (ws) {
                const ss = ws._getAccumulatedTexture();
                ss && (Us.setTexture("iblShadowSampler", ss), Us.setFloat2("shadowTextureSize", ss.getSize().width, ss.getSize().height))
              }
              if (Us.setMatrix("reflectionMatrix", ss.getReflectionTextureMatrix()), Us.setFloat2("vReflectionInfos", ss.level * us.iblIntensity, 0), Us.setTexture("reflectionSampler", ss), ss.irradianceTexture && (Us.setTexture("irradianceSampler", ss.irradianceTexture), ss.irradianceTexture._dominantDirection && Us.setVector3("vReflectionDominantDirection", ss.irradianceTexture._dominantDirection)), ss.sphericalPolynomial) {
                const ws = ss.sphericalPolynomial;
                if (ws.preScaledHarmonics) {
                  const ss = ws.preScaledHarmonics;
                  Us.setVector3("vSphericalL00", ss.l00), Us.setVector3("vSphericalL1_1", ss.l1_1), Us.setVector3("vSphericalL10", ss.l10), Us.setVector3("vSphericalL11", ss.l11), Us.setVector3("vSphericalL2_2", ss.l2_2), Us.setVector3("vSphericalL2_1", ss.l2_1), Us.setVector3("vSphericalL20", ss.l20), Us.setVector3("vSphericalL21", ss.l21), Us.setVector3("vSphericalL22", ss.l22)
                } else Us.setFloat3("vSphericalX", ws.x.x, ws.x.y, ws.x.z), Us.setFloat3("vSphericalY", ws.y.x, ws.y.y, ws.y.z), Us.setFloat3("vSphericalZ", ws.z.x, ws.z.y, ws.z.z), Us.setFloat3("vSphericalXX_ZZ", ws.xx.x - ws.zz.x, ws.xx.y - ws.zz.y, ws.xx.z - ws.zz.z), Us.setFloat3("vSphericalYY_ZZ", ws.yy.x - ws.zz.x, ws.yy.y - ws.zz.y, ws.yy.z - ws.zz.z), Us.setFloat3("vSphericalZZ", ws.zz.x, ws.zz.y, ws.zz.z), Us.setFloat3("vSphericalXY", ws.xy.x, ws.xy.y, ws.xy.z), Us.setFloat3("vSphericalYZ", ws.yz.x, ws.yz.y, ws.yz.z), Us.setFloat3("vSphericalZX", ws.zx.x, ws.zx.y, ws.zx.z)
              }
              if (this.generateIrradianceWithScatterMask && "OpenPBRMaterial" === Es.getClassName()) {
                const ss = Es;
                Us.setFloat("vSubsurfaceWeight", ss.subsurfaceWeight), ss.subsurfaceWeightTexture && (Us.setTexture("subsurfaceWeightSampler", ss.subsurfaceWeightTexture), Us.setMatrix("subsurfaceWeightMatrix", ss.subsurfaceWeightTexture.getTextureMatrix())), Us.setFloat("vTransmissionWeight", ss.transmissionWeight), ss.transmissionWeightTexture && (Us.setTexture("transmissionWeightSampler", ss.transmissionWeightTexture), Us.setMatrix("transmissionWeightMatrix", ss.transmissionWeightTexture.getTextureMatrix())), Us.setFloat("vTransmissionScatterAnisotropy", ss.transmissionScatterAnisotropy), Us.setFloat("vSubsurfaceScatterAnisotropy", ss.subsurfaceScatterAnisotropy)
              }
            }
            if ((0, Uw.h)(Us, Es, this._scene), ws.useBones && ws.computeBonesUsingShaders && ws.skeleton) {
              const ss = ws.skeleton;
              if (ss.isUsingTextureForMatrices && Us.getUniformIndex("boneTextureInfo") > -1) {
                const Gs = ss.getTransformMatrixTexture(ws);
                Us.setTexture("boneSampler", Gs), Us.setFloat2("boneTextureInfo", ss._textureWidth, ss._textureHeight)
              } else Us.setMatrices("mBones", ws.skeleton.getTransformMatrices(ws));
              (this._enableVelocity || this._enableVelocityLinear) && Us.setMatrices("mPreviousBones", this._previousBonesTransformationMatrices[ws.uniqueId])
            }
            if ((0, sw.p)(ws, Us), ws.morphTargetManager && ws.morphTargetManager.isUsingTextureForTargets && ws.morphTargetManager._bind(Us), (this._enableVelocity || this._enableVelocityLinear) && (Us.setMatrix("previousWorld", this._previousTransformationMatrices[Gs.uniqueId].Xo), Us.setMatrix("previousViewProjection", this._previousTransformationMatrices[Gs.uniqueId].viewProjection)), this._enableObjectId) {
              let ss = ws.uniqueId;
              if (this.objectIdProvider) ss = (0, qw.j)(ws, this.objectIdProvider);
              else if (ss > 16777215) throw new Error(`Invalid geometry object ID ${ss} for mesh "${ws.name}". Object IDs must be integers between 0 and 0xFFFFFF.`);
              Us.setFloat("objectId", ss)
            }
            if (this._enableMeshBlendTag) {
              const ss = this.meshBlendTagProvider ? (0, qw.f)(ws, this.meshBlendTagProvider) : ws.meshBlendingTag;
              Us.setInt("meshBlendTag", ss)
            }
            bs && ws.hasThinInstances && Us.setMatrix("world", os), ws._processRendering(Gs, ss, Us, Es.fillMode, Ks, bs, ((ss, ws) => {
              ss || Us.setMatrix("world", ws)
            }))
          }(this._enableVelocity || this._enableVelocityLinear) && (this._previousTransformationMatrices[Gs.uniqueId].Xo = os.clone(), this._previousTransformationMatrices[Gs.uniqueId].viewProjection = this._scene.getTransformMatrix().clone(), ws.skeleton && this._copyBonesTransformationMatrices(ws.skeleton.getTransformMatrices(ws), this._previousBonesTransformationMatrices[Gs.uniqueId]))
        };
        this._multiRenderTarget.customIsReadyFunction = (ws, Gs, us) => {
          if ((us || 0 === Gs) && ws.JI)
            for (let ns = 0; ns < ws.JI.length; ++ns) {
              const Gs = ws.JI[ns],
                us = Gs.sx(),
                cs = Gs.getRenderingMesh();
              if (!us) continue;
              const Es = cs._getInstancesRenderList(Gs._id, !!Gs.getReplacementMesh()),
                Ks = ss.getCaps().instancedArrays && (null !== Es.visibleInstances[Gs._id] || cs.hasThinInstances);
              if (!this.isReady(Gs, Ks)) return !1
            }
          return !0
        }, this._multiRenderTarget.customRenderFunction = (ws, Gs, us, ns) => {
          let cs;
          if (this._linkedWithPrePass) {
            if (!this._prePassRenderer.enabled) return;
            this._scene.NP().bindAttachments(this._attachmentsFromPrePass)
          }
          if (ns.length) {
            for (ss.setColorWrite(!1), cs = 0; cs < ns.length; cs++) Ms(ns.data[cs]);
            ss.setColorWrite(!0)
          }
          for (cs = 0; cs < ws.length; cs++) Ms(ws.data[cs]);
          for (ss.setDepthWrite(!1), cs = 0; cs < Gs.length; cs++) Ms(Gs.data[cs]);
          if (this.renderTransparentMeshes)
            for (cs = 0; cs < us.length; cs++) Ms(us.data[cs]);
          ss.setDepthWrite(!0)
        }
      }
      _getRenderTargetDimensions() {
        if ("object" === typeof this._ratioOrDimensions) return {
          width: Math.max(1, Math.floor(this._ratioOrDimensions.width)),
          height: Math.max(1, Math.floor(this._ratioOrDimensions.height))
        };
        const ss = this._scene.NP();
        return {
          width: Math.max(1, Math.floor(ss.getRenderWidth() * this._ratioOrDimensions)),
          height: Math.max(1, Math.floor(ss.getRenderHeight() * this._ratioOrDimensions))
        }
      }
      _copyBonesTransformationMatrices(ss, ws) {
        for (let Gs = 0; Gs < ss.length; Gs++) ws[Gs] = ss[Gs];
        return ws
      }
    }
    pw.ForceGLSL = !1, pw.DEPTH_TEXTURE_TYPE = 0, pw.NORMAL_TEXTURE_TYPE = 1, pw.POSITION_TEXTURE_TYPE = 2, pw.VELOCITY_TEXTURE_TYPE = 3, pw.REFLECTIVITY_TEXTURE_TYPE = 4, pw.SCREENSPACE_DEPTH_TEXTURE_TYPE = 5, pw.VELOCITY_LINEAR_TEXTURE_TYPE = 6, pw.IRRADIANCE_TEXTURE_TYPE = 7, pw.OBJECT_ID_TEXTURE_TYPE = 8, pw.MESH_BLEND_TAG_TEXTURE_TYPE = 9, pw._SceneComponentInitialization = ss => {
      throw (0, lw.n)("GeometryBufferRendererSceneComponent")
    };
    var vw = Gs(41135);
    const Yw = {
      effect: null,
      subMesh: null
    };

    function aw(ss) {
      if ("number" === typeof ss) return 1;
      if (ss instanceof Ws.m) return 2;
      if (ss instanceof Ws.o || ss instanceof fs.d) return 3;
      if (ss instanceof Ws.s || ss instanceof fs.e) return 4;
      throw new Error("Unsupported OpenPBR property type.")
    }
    class fw {
      populateVectorFromLinkedProperties(ss) {
        const ws = aw(ss);
        for (const Gs in this.linkedProperties) {
          const ss = this.linkedProperties[Gs],
            us = ss.numComponents;
          if (ws < us || ss.targetUniformComponentOffset > ws - us) return void(1 == us ? Os.c.Error(`Float property ${ss.name} has an offset that is too large.`) : Os.c.Error(`Vector${us} property ${ss.name} won't fit in Vector${ws} or has an offset that is too large.`));
          "number" === typeof ss.value ? fw._tmpArray[ss.targetUniformComponentOffset] = ss.value : ss.value.toArray(fw._tmpArray, ss.targetUniformComponentOffset)
        }
        ss.Zo(fw._tmpArray)
      }
      constructor(ss, ws) {
        this.linkedProperties = {}, this.firstLinkedKey = "", this.name = ss, this.numComponents = ws
      }
    }
    fw._tmpArray = [0, 0, 0, 0];
    class Nw {
      constructor(ss, ws, Gs, us) {
        let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          cs = arguments.length > 5 ? arguments[5] : void 0;
        this.targetUniformComponentNum = 4, this.targetUniformComponentOffset = 0, this.name = ss, this.targetUniformName = Gs, this.defaultValue = ws, this.value = ws, this.targetUniformComponentNum = us, this.targetUniformComponentOffset = ns, this.requiredDefine = cs
      }
      get numComponents() {
        return "number" === typeof this.defaultValue ? 1 : aw(this.defaultValue)
      }
    }
    class Xw {
      get samplerName() {
        return this.samplerPrefix + "Sampler"
      }
      get samplerInfoName() {
        return "v" + this.samplerPrefix.charAt(0).toUpperCase() + this.samplerPrefix.slice(1) + "Infos"
      }
      get samplerMatrixName() {
        return this.samplerPrefix + "Matrix"
      }
      constructor(ss, ws, Gs) {
        this.value = null, this.samplerPrefix = "", this.textureDefine = "", this.name = ss, this.samplerPrefix = ws, this.textureDefine = Gs
      }
    }
    class Aw extends((0, Qw.e)((0, kw.d)(Ls.d))) {}
    class dw extends(function(ss) {
      return class extends ss {
        constructor() {
          super(...arguments), this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1
        }
      }
    }(Aw)) {}
    class iw extends((0, Ns.h)(dw)) {
      constructor(ss) {
        super(ss), this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.LIGHTCOUNT = 0, this.VERTEXCOLOR = !1, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.VERTEXALPHA = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHA_FROM_BASE_COLOR_TEXTURE = !1, this.ALPHATESTVALUE = "0.5", this.PREMULTIPLYALPHA = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.LODBASEDMICROSFURACE = !0, this.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = !1, this.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.SPECULAR_WEIGHT_IN_ALPHA = !1, this.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = !1, this.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = !1, this.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.USE_GLTF_STYLE_ANISOTROPY = !1, this.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = !1, this.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = !1, this.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = !1, this.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = !1, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.FUZZENVIRONMENTBRDF = !1, this.NORMAL = !1, this.TANGENT = !1, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.ANISOTROPIC = !1, this.ANISOTROPIC_OPENPBR = !0, this.ANISOTROPIC_BASE = !1, this.ANISOTROPIC_COAT = !1, this.FUZZ_IBL_SAMPLES = 6, this.REFRACTION_HIGH_QUALITY_BLUR = !1, this.FUZZ = !1, this.THIN_FILM = !1, this.IRIDESCENCE = !1, this.DISPERSION = !1, this.SCATTERING = !1, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !1, this.SSS_SAMPLE_COUNT = 16, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !1, this.TRANSMISSION_SLAB = !1, this.TRANSMISSION_SLAB_VOLUME = !1, this.SUBSURFACE_SLAB = !1, this.GEOMETRY_THIN_WALLED = !1, this.REFRACTED_BACKGROUND = !1, this.REFRACTED_LIGHTS = !1, this.REFRACTED_ENVIRONMENT = !1, this.REFRACTED_ENVIRONMENT_OPPOSITEZ = !1, this.REFRACTED_ENVIRONMENT_LOCAL_CUBE = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.BRDF_V_HEIGHT_CORRELATED = !0, this.MS_BRDF_ENERGY_CONSERVATION = !0, this.SPHERICAL_HARMONICS = !0, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !0, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 1, this.CONDUCTOR_SPECULAR_MODEL = 1, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.NORMALXYSCALE = !0
      }
    }
    class sG extends((0, Mw.c)(As.d)) {}
    let wG = (() => {
        var ss, ws, us, ns, Es, Ks, bs, os, Zs, Us, Ps, xs, qs, ks, Qs, Ms, ls, Cs, ms, gs, rs, Ds, ys, Bs, Hs, Ts, hs, Rs, Ls, ps, vs, Ys, Ns, As, ww, Gw, uw, nw, Ew, Jw, Kw, jw, bw, ow, Zw, kw, Qw, Mw, lw, Cw, mw, gw, rw, Dw, zw, Ow, Iw, ew, Bw, Hw, Tw, hw, Sw, tw, Rw, Ww, Vw, Lw, vw, aw, Aw, dw, wG, GG, uG, nG, cG, EG, JG, KG, jG, bG, oG, ZG, UG, PG, xG, qG, kG, QG, MG, lG, CG, mG, gG, rG, DG, yG, FG, zG, OG, IG, eG;
        let BG, HG, TG, hG, SG, tG, RG, WG, VG, LG, pG, vG, YG, aG, fG, NG, XG, AG, dG, iG, su, wu, Gu, uu, nu, cu, Eu, Ju, Ku, ju, bu, ou, Zu, Uu, Pu, xu, qu, ku, Qu, Mu, lu, Cu, mu, gu, ru, Du, yu, Fu, zu, Ou, Iu, eu, Bu, Hu, Tu, hu, Su, tu, Ru, Wu, Vu, Lu, pu, vu, Yu, au, fu, Nu, Xu, Au, du, iu, sn, wn, Gn, un, nn, cn, En, Jn, Kn, jn, bn, Zn, Un, Pn, xn, qn, kn, Qn, Mn, Cn, mn, gn, rn, Dn, yn, Fn, zn, On, In, en, Bn, Hn, Tn, hn = sG,
          Sn = [],
          tn = [],
          Rn = [],
          Wn = [],
          Vn = [],
          Ln = [],
          pn = [],
          vn = [],
          Yn = [],
          an = [],
          fn = [],
          Nn = [],
          Xn = [],
          An = [],
          dn = [],
          sc = [],
          wc = [],
          Gc = [],
          uc = [],
          nc = [],
          cc = [],
          Ec = [],
          Jc = [],
          Kc = [],
          jc = [],
          bc = [],
          oc = [],
          Zc = [],
          Uc = [],
          Pc = [],
          xc = [],
          qc = [],
          kc = [],
          Qc = [],
          Mc = [],
          lc = [],
          Cc = [],
          mc = [],
          gc = [],
          rc = [],
          Dc = [],
          yc = [],
          Fc = [],
          zc = [],
          Oc = [],
          Ic = [],
          ec = [],
          Bc = [],
          Hc = [],
          Tc = [],
          hc = [],
          Sc = [],
          tc = [],
          Rc = [],
          Wc = [],
          Vc = [],
          Lc = [],
          pc = [],
          vc = [],
          Yc = [],
          ac = [],
          fc = [],
          Nc = [],
          Xc = [],
          Ac = [],
          dc = [],
          ic = [],
          sE = [],
          wE = [],
          GE = [],
          uE = [],
          nE = [],
          cE = [],
          EE = [],
          JE = [],
          KE = [],
          jE = [],
          bE = [],
          oE = [],
          ZE = [],
          UE = [],
          PE = [],
          xE = [],
          qE = [],
          kE = [],
          QE = [],
          ME = [],
          lE = [],
          CE = [],
          mE = [],
          gE = [],
          rE = [],
          DE = [],
          yE = [],
          FE = [],
          zE = [],
          OE = [],
          IE = [],
          eE = [],
          BE = [],
          HE = [],
          TE = [],
          hE = [],
          SE = [],
          tE = [],
          RE = [],
          WE = [],
          VE = [],
          LE = [],
          pE = [],
          vE = [],
          YE = [],
          aE = [],
          fE = [],
          NE = [],
          XE = [],
          AE = [],
          dE = [],
          iE = [],
          sJ = [],
          wJ = [],
          GJ = [],
          uJ = [],
          nJ = [],
          cJ = [],
          EJ = [],
          JJ = [],
          KJ = [],
          jJ = [],
          bJ = [],
          oJ = [],
          ZJ = [],
          UJ = [],
          PJ = [],
          xJ = [],
          qJ = [],
          kJ = [],
          QJ = [],
          MJ = [],
          lJ = [],
          CJ = [],
          mJ = [],
          gJ = [],
          rJ = [],
          DJ = [],
          yJ = [],
          FJ = [],
          zJ = [],
          OJ = [],
          IJ = [],
          eJ = [],
          BJ = [],
          HJ = [],
          TJ = [],
          hJ = [],
          SJ = [],
          tJ = [],
          RJ = [],
          WJ = [],
          VJ = [],
          LJ = [],
          pJ = [],
          vJ = [],
          YJ = [],
          aJ = [],
          fJ = [],
          NJ = [],
          XJ = [],
          AJ = [],
          dJ = [],
          iJ = [],
          sK = [],
          wK = [],
          GK = [],
          uK = [],
          nK = [],
          cK = [],
          EK = [],
          JK = [],
          KK = [],
          jK = [],
          bK = [],
          oK = [],
          ZK = [],
          UK = [],
          PK = [],
          xK = [],
          qK = [],
          kK = [],
          QK = [],
          MK = [],
          lK = [],
          CK = [],
          mK = [],
          gK = [],
          rK = [],
          DK = [],
          yK = [],
          FK = [],
          zK = [],
          OK = [],
          IK = [],
          eK = [],
          BK = [],
          HK = [];
        return ss = class extends hn {
          get baseWeight() {
            return (0, Fs.b)(this, ws, "f")
          }
          set baseWeight(ss) {
            (0, Fs.e)(this, ws, ss, "f")
          }
          get baseWeightTexture() {
            return (0, Fs.b)(this, us, "f")
          }
          set baseWeightTexture(ss) {
            (0, Fs.e)(this, us, ss, "f")
          }
          get baseColor() {
            return (0, Fs.b)(this, ns, "f")
          }
          set baseColor(ss) {
            (0, Fs.e)(this, ns, ss, "f")
          }
          get baseColorTexture() {
            return (0, Fs.b)(this, Es, "f")
          }
          set baseColorTexture(ss) {
            (0, Fs.e)(this, Es, ss, "f")
          }
          get baseDiffuseRoughness() {
            return (0, Fs.b)(this, Ks, "f")
          }
          set baseDiffuseRoughness(ss) {
            (0, Fs.e)(this, Ks, ss, "f")
          }
          get baseDiffuseRoughnessTexture() {
            return (0, Fs.b)(this, bs, "f")
          }
          set baseDiffuseRoughnessTexture(ss) {
            (0, Fs.e)(this, bs, ss, "f")
          }
          get baseMetalness() {
            return (0, Fs.b)(this, os, "f")
          }
          set baseMetalness(ss) {
            (0, Fs.e)(this, os, ss, "f")
          }
          get baseMetalnessTexture() {
            return (0, Fs.b)(this, Zs, "f")
          }
          set baseMetalnessTexture(ss) {
            (0, Fs.e)(this, Zs, ss, "f")
          }
          get specularWeight() {
            return (0, Fs.b)(this, Us, "f")
          }
          set specularWeight(ss) {
            (0, Fs.e)(this, Us, ss, "f")
          }
          get specularWeightTexture() {
            return (0, Fs.b)(this, Ps, "f")
          }
          set specularWeightTexture(ss) {
            (0, Fs.e)(this, Ps, ss, "f")
          }
          get specularColor() {
            return (0, Fs.b)(this, xs, "f")
          }
          set specularColor(ss) {
            (0, Fs.e)(this, xs, ss, "f")
          }
          get specularColorTexture() {
            return (0, Fs.b)(this, qs, "f")
          }
          set specularColorTexture(ss) {
            (0, Fs.e)(this, qs, ss, "f")
          }
          get specularRoughness() {
            return (0, Fs.b)(this, ks, "f")
          }
          set specularRoughness(ss) {
            (0, Fs.e)(this, ks, ss, "f")
          }
          get specularRoughnessTexture() {
            return (0, Fs.b)(this, Qs, "f")
          }
          set specularRoughnessTexture(ss) {
            (0, Fs.e)(this, Qs, ss, "f")
          }
          get specularRoughnessAnisotropy() {
            return (0, Fs.b)(this, Ms, "f")
          }
          set specularRoughnessAnisotropy(ss) {
            (0, Fs.e)(this, Ms, ss, "f")
          }
          get specularRoughnessAnisotropyTexture() {
            return (0, Fs.b)(this, ls, "f")
          }
          set specularRoughnessAnisotropyTexture(ss) {
            (0, Fs.e)(this, ls, ss, "f")
          }
          get specularIor() {
            return (0, Fs.b)(this, Cs, "f")
          }
          set specularIor(ss) {
            (0, Fs.e)(this, Cs, ss, "f")
          }
          get transmissionWeight() {
            return (0, Fs.b)(this, ms, "f")
          }
          set transmissionWeight(ss) {
            (0, Fs.e)(this, ms, ss, "f")
          }
          get transmissionWeightTexture() {
            return (0, Fs.b)(this, gs, "f")
          }
          set transmissionWeightTexture(ss) {
            (0, Fs.e)(this, gs, ss, "f")
          }
          get transmissionColor() {
            return (0, Fs.b)(this, rs, "f")
          }
          set transmissionColor(ss) {
            (0, Fs.e)(this, rs, ss, "f")
          }
          get transmissionColorTexture() {
            return (0, Fs.b)(this, Ds, "f")
          }
          set transmissionColorTexture(ss) {
            (0, Fs.e)(this, Ds, ss, "f")
          }
          get transmissionDepth() {
            return (0, Fs.b)(this, ys, "f")
          }
          set transmissionDepth(ss) {
            (0, Fs.e)(this, ys, ss, "f")
          }
          get transmissionDepthTexture() {
            return (0, Fs.b)(this, Bs, "f")
          }
          set transmissionDepthTexture(ss) {
            (0, Fs.e)(this, Bs, ss, "f")
          }
          get transmissionScatter() {
            return (0, Fs.b)(this, Hs, "f")
          }
          set transmissionScatter(ss) {
            (0, Fs.e)(this, Hs, ss, "f")
          }
          get transmissionScatterTexture() {
            return (0, Fs.b)(this, Ts, "f")
          }
          set transmissionScatterTexture(ss) {
            (0, Fs.e)(this, Ts, ss, "f")
          }
          get transmissionScatterAnisotropy() {
            return (0, Fs.b)(this, hs, "f")
          }
          set transmissionScatterAnisotropy(ss) {
            (0, Fs.e)(this, hs, ss, "f")
          }
          get transmissionDispersionScale() {
            return (0, Fs.b)(this, Rs, "f")
          }
          set transmissionDispersionScale(ss) {
            (0, Fs.e)(this, Rs, ss, "f")
          }
          get transmissionDispersionScaleTexture() {
            return (0, Fs.b)(this, Ls, "f")
          }
          set transmissionDispersionScaleTexture(ss) {
            (0, Fs.e)(this, Ls, ss, "f")
          }
          get transmissionDispersionAbbeNumber() {
            return (0, Fs.b)(this, ps, "f")
          }
          set transmissionDispersionAbbeNumber(ss) {
            (0, Fs.e)(this, ps, ss, "f")
          }
          get subsurfaceWeight() {
            return (0, Fs.b)(this, vs, "f")
          }
          set subsurfaceWeight(ss) {
            (0, Fs.e)(this, vs, ss, "f")
          }
          get subsurfaceWeightTexture() {
            return (0, Fs.b)(this, Ys, "f")
          }
          set subsurfaceWeightTexture(ss) {
            (0, Fs.e)(this, Ys, ss, "f")
          }
          get subsurfaceColor() {
            return (0, Fs.b)(this, Ns, "f")
          }
          set subsurfaceColor(ss) {
            (0, Fs.e)(this, Ns, ss, "f")
          }
          get subsurfaceColorTexture() {
            return (0, Fs.b)(this, As, "f")
          }
          set subsurfaceColorTexture(ss) {
            (0, Fs.e)(this, As, ss, "f")
          }
          get subsurfaceRadius() {
            return (0, Fs.b)(this, ww, "f")
          }
          set subsurfaceRadius(ss) {
            (0, Fs.e)(this, ww, ss, "f")
          }
          get subsurfaceRadiusScale() {
            return (0, Fs.b)(this, Gw, "f")
          }
          set subsurfaceRadiusScale(ss) {
            (0, Fs.e)(this, Gw, ss, "f")
          }
          get subsurfaceRadiusScaleTexture() {
            return (0, Fs.b)(this, uw, "f")
          }
          set subsurfaceRadiusScaleTexture(ss) {
            (0, Fs.e)(this, uw, ss, "f")
          }
          get subsurfaceScatterAnisotropy() {
            return (0, Fs.b)(this, nw, "f")
          }
          set subsurfaceScatterAnisotropy(ss) {
            (0, Fs.e)(this, nw, ss, "f")
          }
          get coatWeight() {
            return (0, Fs.b)(this, Ew, "f")
          }
          set coatWeight(ss) {
            (0, Fs.e)(this, Ew, ss, "f")
          }
          get coatWeightTexture() {
            return (0, Fs.b)(this, Jw, "f")
          }
          set coatWeightTexture(ss) {
            (0, Fs.e)(this, Jw, ss, "f")
          }
          get coatColor() {
            return (0, Fs.b)(this, Kw, "f")
          }
          set coatColor(ss) {
            (0, Fs.e)(this, Kw, ss, "f")
          }
          get coatColorTexture() {
            return (0, Fs.b)(this, jw, "f")
          }
          set coatColorTexture(ss) {
            (0, Fs.e)(this, jw, ss, "f")
          }
          get coatRoughness() {
            return (0, Fs.b)(this, bw, "f")
          }
          set coatRoughness(ss) {
            (0, Fs.e)(this, bw, ss, "f")
          }
          get coatRoughnessTexture() {
            return (0, Fs.b)(this, ow, "f")
          }
          set coatRoughnessTexture(ss) {
            (0, Fs.e)(this, ow, ss, "f")
          }
          get coatRoughnessAnisotropy() {
            return (0, Fs.b)(this, Zw, "f")
          }
          set coatRoughnessAnisotropy(ss) {
            (0, Fs.e)(this, Zw, ss, "f")
          }
          get coatRoughnessAnisotropyTexture() {
            return (0, Fs.b)(this, kw, "f")
          }
          set coatRoughnessAnisotropyTexture(ss) {
            (0, Fs.e)(this, kw, ss, "f")
          }
          get coatIor() {
            return (0, Fs.b)(this, Qw, "f")
          }
          set coatIor(ss) {
            (0, Fs.e)(this, Qw, ss, "f")
          }
          get coatDarkening() {
            return (0, Fs.b)(this, Mw, "f")
          }
          set coatDarkening(ss) {
            (0, Fs.e)(this, Mw, ss, "f")
          }
          get coatDarkeningTexture() {
            return (0, Fs.b)(this, lw, "f")
          }
          set coatDarkeningTexture(ss) {
            (0, Fs.e)(this, lw, ss, "f")
          }
          get fuzzWeight() {
            return (0, Fs.b)(this, Cw, "f")
          }
          set fuzzWeight(ss) {
            (0, Fs.e)(this, Cw, ss, "f")
          }
          get fuzzWeightTexture() {
            return (0, Fs.b)(this, mw, "f")
          }
          set fuzzWeightTexture(ss) {
            (0, Fs.e)(this, mw, ss, "f")
          }
          get fuzzColor() {
            return (0, Fs.b)(this, gw, "f")
          }
          set fuzzColor(ss) {
            (0, Fs.e)(this, gw, ss, "f")
          }
          get fuzzColorTexture() {
            return (0, Fs.b)(this, rw, "f")
          }
          set fuzzColorTexture(ss) {
            (0, Fs.e)(this, rw, ss, "f")
          }
          get fuzzRoughness() {
            return (0, Fs.b)(this, Dw, "f")
          }
          set fuzzRoughness(ss) {
            (0, Fs.e)(this, Dw, ss, "f")
          }
          get fuzzRoughnessTexture() {
            return (0, Fs.b)(this, zw, "f")
          }
          set fuzzRoughnessTexture(ss) {
            (0, Fs.e)(this, zw, ss, "f")
          }
          get geometryThinWalled() {
            return (0, Fs.b)(this, Ow, "f")
          }
          set geometryThinWalled(ss) {
            (0, Fs.e)(this, Ow, ss, "f")
          }
          get geometryNormalTexture() {
            return (0, Fs.b)(this, Iw, "f")
          }
          set geometryNormalTexture(ss) {
            (0, Fs.e)(this, Iw, ss, "f")
          }
          get geometryTangent() {
            return (0, Fs.b)(this, ew, "f")
          }
          set geometryTangent(ss) {
            (0, Fs.e)(this, ew, ss, "f")
          }
          get geometryTangentAngle() {
            return Math.atan2(this.geometryTangent.y, this.geometryTangent.x)
          }
          set geometryTangentAngle(ss) {
            this.geometryTangent = new Ws.m(Math.cos(ss), Math.sin(ss))
          }
          get geometryTangentTexture() {
            return (0, Fs.b)(this, Bw, "f")
          }
          set geometryTangentTexture(ss) {
            (0, Fs.e)(this, Bw, ss, "f")
          }
          get geometryCoatNormalTexture() {
            return (0, Fs.b)(this, Hw, "f")
          }
          set geometryCoatNormalTexture(ss) {
            (0, Fs.e)(this, Hw, ss, "f")
          }
          get geometryCoatTangent() {
            return (0, Fs.b)(this, Tw, "f")
          }
          set geometryCoatTangent(ss) {
            (0, Fs.e)(this, Tw, ss, "f")
          }
          get geometryCoatTangentAngle() {
            return Math.atan2(this.geometryCoatTangent.y, this.geometryCoatTangent.x)
          }
          set geometryCoatTangentAngle(ss) {
            this.geometryCoatTangent = new Ws.m(Math.cos(ss), Math.sin(ss))
          }
          get geometryCoatTangentTexture() {
            return (0, Fs.b)(this, hw, "f")
          }
          set geometryCoatTangentTexture(ss) {
            (0, Fs.e)(this, hw, ss, "f")
          }
          get geometryOpacity() {
            return (0, Fs.b)(this, Sw, "f")
          }
          set geometryOpacity(ss) {
            (0, Fs.e)(this, Sw, ss, "f")
          }
          get geometryOpacityTexture() {
            return (0, Fs.b)(this, tw, "f")
          }
          set geometryOpacityTexture(ss) {
            (0, Fs.e)(this, tw, ss, "f")
          }
          get geometryThickness() {
            return (0, Fs.b)(this, Rw, "f")
          }
          set geometryThickness(ss) {
            (0, Fs.e)(this, Rw, ss, "f")
          }
          get geometryThicknessTexture() {
            return (0, Fs.b)(this, Ww, "f")
          }
          set geometryThicknessTexture(ss) {
            (0, Fs.e)(this, Ww, ss, "f")
          }
          get emissionLuminance() {
            return (0, Fs.b)(this, Vw, "f")
          }
          set emissionLuminance(ss) {
            (0, Fs.e)(this, Vw, ss, "f")
          }
          get emissionColor() {
            return (0, Fs.b)(this, Lw, "f")
          }
          set emissionColor(ss) {
            (0, Fs.e)(this, Lw, ss, "f")
          }
          get emissionColorTexture() {
            return (0, Fs.b)(this, vw, "f")
          }
          set emissionColorTexture(ss) {
            (0, Fs.e)(this, vw, ss, "f")
          }
          get thinFilmWeight() {
            return (0, Fs.b)(this, aw, "f")
          }
          set thinFilmWeight(ss) {
            (0, Fs.e)(this, aw, ss, "f")
          }
          get thinFilmWeightTexture() {
            return (0, Fs.b)(this, Aw, "f")
          }
          set thinFilmWeightTexture(ss) {
            (0, Fs.e)(this, Aw, ss, "f")
          }
          get thinFilmThickness() {
            return (0, Fs.b)(this, dw, "f")
          }
          set thinFilmThickness(ss) {
            (0, Fs.e)(this, dw, ss, "f")
          }
          get thinFilmThicknessMin() {
            return (0, Fs.b)(this, wG, "f")
          }
          set thinFilmThicknessMin(ss) {
            (0, Fs.e)(this, wG, ss, "f")
          }
          get thinFilmThicknessTexture() {
            return (0, Fs.b)(this, GG, "f")
          }
          set thinFilmThicknessTexture(ss) {
            (0, Fs.e)(this, GG, ss, "f")
          }
          get thinFilmIor() {
            return (0, Fs.b)(this, uG, "f")
          }
          set thinFilmIor(ss) {
            (0, Fs.e)(this, uG, ss, "f")
          }
          get ambientOcclusionTexture() {
            return (0, Fs.b)(this, nG, "f")
          }
          set ambientOcclusionTexture(ss) {
            (0, Fs.e)(this, nG, ss, "f")
          }
          get sssQuality() {
            return this._sssQuality
          }
          set sssQuality(ss) {
            this._sssQuality !== ss && (this._sssQuality = ss, this.hcs(1))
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
            return (0, Fs.b)(this, cG, "f")
          }
          set directIntensity(ss) {
            (0, Fs.e)(this, cG, ss, "f")
          }
          get environmentIntensity() {
            return (0, Fs.b)(this, EG, "f")
          }
          set environmentIntensity(ss) {
            (0, Fs.e)(this, EG, ss, "f")
          }
          get useSpecularWeightFromTextureAlpha() {
            return (0, Fs.b)(this, JG, "f")
          }
          set useSpecularWeightFromTextureAlpha(ss) {
            (0, Fs.e)(this, JG, ss, "f")
          }
          get forceAlphaTest() {
            return (0, Fs.b)(this, KG, "f")
          }
          set forceAlphaTest(ss) {
            (0, Fs.e)(this, KG, ss, "f")
          }
          get alphaCutOff() {
            return (0, Fs.b)(this, jG, "f")
          }
          set alphaCutOff(ss) {
            (0, Fs.e)(this, jG, ss, "f")
          }
          get useAmbientOcclusionFromMetallicTextureRed() {
            return (0, Fs.b)(this, bG, "f")
          }
          set useAmbientOcclusionFromMetallicTextureRed(ss) {
            (0, Fs.e)(this, bG, ss, "f")
          }
          get useAmbientInGrayScale() {
            return (0, Fs.b)(this, oG, "f")
          }
          set useAmbientInGrayScale(ss) {
            (0, Fs.e)(this, oG, ss, "f")
          }
          get hasTransparency() {
            return this.subsurfaceWeight > 0 || this.transmissionWeight > 0
          }
          get hasScattering() {
            return this.transmissionWeight > 0 && this.transmissionDepth > 0 && !this.transmissionScatter.equals(fs.d.BlackReadOnly) || this.subsurfaceWeight > 0
          }
          get usePhysicalLightFalloff() {
            return this._lightFalloff === cs.b.LIGHTFALLOFF_PHYSICAL
          }
          set usePhysicalLightFalloff(ss) {
            ss !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = ss ? cs.b.LIGHTFALLOFF_PHYSICAL : cs.b.LIGHTFALLOFF_STANDARD)
          }
          get useGLTFLightFalloff() {
            return this._lightFalloff === cs.b.LIGHTFALLOFF_GLTF
          }
          set useGLTFLightFalloff(ss) {
            ss !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = ss ? cs.b.LIGHTFALLOFF_GLTF : cs.b.LIGHTFALLOFF_STANDARD)
          }
          get useObjectSpaceNormalMap() {
            return (0, Fs.b)(this, ZG, "f")
          }
          set useObjectSpaceNormalMap(ss) {
            (0, Fs.e)(this, ZG, ss, "f")
          }
          get useParallax() {
            return (0, Fs.b)(this, UG, "f")
          }
          set useParallax(ss) {
            (0, Fs.e)(this, UG, ss, "f")
          }
          get useParallaxOcclusion() {
            return (0, Fs.b)(this, PG, "f")
          }
          set useParallaxOcclusion(ss) {
            (0, Fs.e)(this, PG, ss, "f")
          }
          get parallaxScaleBias() {
            return (0, Fs.b)(this, xG, "f")
          }
          set parallaxScaleBias(ss) {
            (0, Fs.e)(this, xG, ss, "f")
          }
          get disableLighting() {
            return (0, Fs.b)(this, qG, "f")
          }
          set disableLighting(ss) {
            (0, Fs.e)(this, qG, ss, "f")
          }
          get forceIrradianceInFragment() {
            return (0, Fs.b)(this, kG, "f")
          }
          set forceIrradianceInFragment(ss) {
            (0, Fs.e)(this, kG, ss, "f")
          }
          get maxSimultaneousLights() {
            return (0, Fs.b)(this, QG, "f")
          }
          set maxSimultaneousLights(ss) {
            (0, Fs.e)(this, QG, ss, "f")
          }
          get invertNormalMapX() {
            return (0, Fs.b)(this, MG, "f")
          }
          set invertNormalMapX(ss) {
            (0, Fs.e)(this, MG, ss, "f")
          }
          get invertNormalMapY() {
            return (0, Fs.b)(this, lG, "f")
          }
          set invertNormalMapY(ss) {
            (0, Fs.e)(this, lG, ss, "f")
          }
          get twoSidedLighting() {
            return (0, Fs.b)(this, CG, "f")
          }
          set twoSidedLighting(ss) {
            (0, Fs.e)(this, CG, ss, "f")
          }
          get useAlphaFresnel() {
            return (0, Fs.b)(this, mG, "f")
          }
          set useAlphaFresnel(ss) {
            (0, Fs.e)(this, mG, ss, "f")
          }
          get useLinearAlphaFresnel() {
            return (0, Fs.b)(this, gG, "f")
          }
          set useLinearAlphaFresnel(ss) {
            (0, Fs.e)(this, gG, ss, "f")
          }
          get environmentBRDFTexture() {
            return (0, Fs.b)(this, rG, "f")
          }
          set environmentBRDFTexture(ss) {
            (0, Fs.e)(this, rG, ss, "f")
          }
          get forceNormalForward() {
            return (0, Fs.b)(this, DG, "f")
          }
          set forceNormalForward(ss) {
            (0, Fs.e)(this, DG, ss, "f")
          }
          get enableSpecularAntiAliasing() {
            return (0, Fs.b)(this, yG, "f")
          }
          set enableSpecularAntiAliasing(ss) {
            (0, Fs.e)(this, yG, ss, "f")
          }
          get useHorizonOcclusion() {
            return (0, Fs.b)(this, FG, "f")
          }
          set useHorizonOcclusion(ss) {
            (0, Fs.e)(this, FG, ss, "f")
          }
          get useRadianceOcclusion() {
            return (0, Fs.b)(this, zG, "f")
          }
          set useRadianceOcclusion(ss) {
            (0, Fs.e)(this, zG, ss, "f")
          }
          get unlit() {
            return (0, Fs.b)(this, OG, "f")
          }
          set unlit(ss) {
            (0, Fs.e)(this, OG, ss, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, Fs.b)(this, IG, "f")
          }
          set applyDecalMapAfterDetailMap(ss) {
            (0, Fs.e)(this, IG, ss, "f")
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
            this._refractionHighQualityBlur !== ss && (this._refractionHighQualityBlur = ss, this.hcs(1))
          }
          get realTimeFiltering() {
            return this._realTimeFiltering
          }
          set realTimeFiltering(ss) {
            this._realTimeFiltering = ss, this.hcs(1)
          }
          get realTimeFilteringQuality() {
            return this._realTimeFilteringQuality
          }
          set realTimeFilteringQuality(ss) {
            this._realTimeFilteringQuality = ss, this.hcs(1)
          }
          get fuzzSampleNumber() {
            return this._fuzzSampleNumber
          }
          set fuzzSampleNumber(ss) {
            this._fuzzSampleNumber = ss, this.hcs(1)
          }
          get canRenderToMRT() {
            return !0
          }
          get debugMode() {
            return (0, Fs.b)(this, eG, "f")
          }
          set debugMode(ss) {
            (0, Fs.e)(this, eG, ss, "f")
          }
          constructor(Gs, zs) {
            super(Gs, zs, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || ss.ForceGLSL), ws.set(this, ((0, Fs.g)(this, Sn), (0, Fs.g)(this, tn, void 0))), this._baseWeight = ((0, Fs.g)(this, Rn), new Nw("base_weight", 1, "vBaseWeight", 1)), us.set(this, (0, Fs.g)(this, Wn, void 0)), this._baseWeightTexture = ((0, Fs.g)(this, Vn), new Xw("base_weight", "baseWeight", "BASE_WEIGHT")), ns.set(this, (0, Fs.g)(this, Ln, void 0)), this._baseColor = ((0, Fs.g)(this, pn), new Nw("base_color", fs.d.White(), "vBaseColor", 4)), Es.set(this, (0, Fs.g)(this, vn, void 0)), this._baseColorTexture = ((0, Fs.g)(this, Yn), new Xw("base_color", "baseColor", "BASE_COLOR")), Ks.set(this, (0, Fs.g)(this, an, void 0)), this._baseDiffuseRoughness = ((0, Fs.g)(this, fn), new Nw("base_diffuse_roughness", 0, "vBaseDiffuseRoughness", 1)), bs.set(this, (0, Fs.g)(this, Nn, void 0)), this._baseDiffuseRoughnessTexture = ((0, Fs.g)(this, Xn), new Xw("base_diffuse_roughness", "baseDiffuseRoughness", "BASE_DIFFUSE_ROUGHNESS")), os.set(this, (0, Fs.g)(this, An, void 0)), this._baseMetalness = ((0, Fs.g)(this, dn), new Nw("base_metalness", 0, "vReflectanceInfo", 4, 0)), Zs.set(this, (0, Fs.g)(this, sc, void 0)), this._baseMetalnessTexture = ((0, Fs.g)(this, wc), new Xw("base_metalness", "baseMetalness", "BASE_METALNESS")), Us.set(this, (0, Fs.g)(this, Gc, void 0)), this._specularWeight = ((0, Fs.g)(this, uc), new Nw("specular_weight", 1, "vReflectanceInfo", 4, 3)), Ps.set(this, (0, Fs.g)(this, nc, void 0)), this._specularWeightTexture = ((0, Fs.g)(this, cc), new Xw("specular_weight", "specularWeight", "SPECULAR_WEIGHT")), xs.set(this, (0, Fs.g)(this, Ec, void 0)), this._specularColor = ((0, Fs.g)(this, Jc), new Nw("specular_color", fs.d.White(), "vSpecularColor", 4)), qs.set(this, (0, Fs.g)(this, Kc, void 0)), this._specularColorTexture = ((0, Fs.g)(this, jc), new Xw("specular_color", "specularColor", "SPECULAR_COLOR")), ks.set(this, (0, Fs.g)(this, bc, void 0)), this._specularRoughness = ((0, Fs.g)(this, oc), new Nw("specular_roughness", .3, "vReflectanceInfo", 4, 1)), Qs.set(this, (0, Fs.g)(this, Zc, void 0)), this._specularRoughnessTexture = ((0, Fs.g)(this, Uc), new Xw("specular_roughness", "specularRoughness", "SPECULAR_ROUGHNESS")), Ms.set(this, (0, Fs.g)(this, Pc, void 0)), this._specularRoughnessAnisotropy = ((0, Fs.g)(this, xc), new Nw("specular_roughness_anisotropy", 0, "vSpecularAnisotropy", 3, 2)), ls.set(this, (0, Fs.g)(this, qc, void 0)), this._specularRoughnessAnisotropyTexture = ((0, Fs.g)(this, kc), new Xw("specular_roughness_anisotropy", "specularRoughnessAnisotropy", "SPECULAR_ROUGHNESS_ANISOTROPY")), Cs.set(this, (0, Fs.g)(this, Qc, void 0)), this._specularIor = ((0, Fs.g)(this, Mc), new Nw("specular_ior", 1.5, "vReflectanceInfo", 4, 2)), ms.set(this, (0, Fs.g)(this, lc, void 0)), this._transmissionWeight = ((0, Fs.g)(this, Cc), new Nw("transmission_weight", 0, "vTransmissionWeight", 1)), gs.set(this, (0, Fs.g)(this, mc, void 0)), this._transmissionWeightTexture = ((0, Fs.g)(this, gc), new Xw("transmission_weight", "transmissionWeight", "TRANSMISSION_WEIGHT")), rs.set(this, (0, Fs.g)(this, rc, void 0)), this._transmissionColor = ((0, Fs.g)(this, Dc), new Nw("transmission_color", fs.d.White(), "vTransmissionColor", 3, 0)), Ds.set(this, (0, Fs.g)(this, yc, void 0)), this._transmissionColorTexture = ((0, Fs.g)(this, Fc), new Xw("transmission_color", "transmissionColor", "TRANSMISSION_COLOR")), ys.set(this, (0, Fs.g)(this, zc, void 0)), this._transmissionDepth = ((0, Fs.g)(this, Oc), new Nw("transmission_depth", 0, "vTransmissionDepth", 1, 0)), Bs.set(this, (0, Fs.g)(this, Ic, void 0)), this._transmissionDepthTexture = ((0, Fs.g)(this, ec), new Xw("transmission_depth", "transmissionDepth", "TRANSMISSION_DEPTH")), Hs.set(this, (0, Fs.g)(this, Bc, void 0)), this._transmissionScatter = ((0, Fs.g)(this, Hc), new Nw("transmission_scatter", fs.d.Black(), "vTransmissionScatter", 3, 0)), Ts.set(this, (0, Fs.g)(this, Tc, void 0)), this._transmissionScatterTexture = ((0, Fs.g)(this, hc), new Xw("transmission_scatter", "transmissionScatter", "TRANSMISSION_SCATTER")), hs.set(this, (0, Fs.g)(this, Sc, void 0)), this._transmissionScatterAnisotropy = ((0, Fs.g)(this, tc), new Nw("transmission_scatter_anisotropy", 0, "vTransmissionScatterAnisotropy", 1, 0)), Rs.set(this, (0, Fs.g)(this, Rc, void 0)), this._transmissionDispersionScale = ((0, Fs.g)(this, Wc), new Nw("transmission_dispersion_scale", 0, "vTransmissionDispersionScale", 1, 0)), Ls.set(this, (0, Fs.g)(this, Vc, void 0)), this._transmissionDispersionScaleTexture = ((0, Fs.g)(this, Lc), new Xw("transmission_dispersion_scale", "transmissionDispersionScale", "TRANSMISSION_DISPERSION_SCALE")), ps.set(this, (0, Fs.g)(this, pc, void 0)), this._transmissionDispersionAbbeNumber = ((0, Fs.g)(this, vc), new Nw("transmission_dispersion_abbe_number", 20, "vTransmissionDispersionAbbeNumber", 1, 0)), vs.set(this, (0, Fs.g)(this, Yc, void 0)), this._subsurfaceWeight = ((0, Fs.g)(this, ac), new Nw("subsurface_weight", 0, "vSubsurfaceWeight", 1, 0, "SUBSURFACE_SLAB")), Ys.set(this, (0, Fs.g)(this, fc, void 0)), this._subsurfaceWeightTexture = ((0, Fs.g)(this, Nc), new Xw("subsurface_weight", "subsurfaceWeight", "SUBSURFACE_WEIGHT")), Ns.set(this, (0, Fs.g)(this, Xc, void 0)), this._subsurfaceColor = ((0, Fs.g)(this, Ac), new Nw("subsurface_color", new fs.d(.8, .8, .8), "vSubsurfaceColor", 3, 0, "SUBSURFACE_SLAB")), As.set(this, (0, Fs.g)(this, dc, void 0)), this._subsurfaceColorTexture = ((0, Fs.g)(this, ic), new Xw("subsurface_color", "subsurfaceColor", "SUBSURFACE_COLOR")), ww.set(this, (0, Fs.g)(this, sE, void 0)), this._subsurfaceRadius = ((0, Fs.g)(this, wE), new Nw("subsurface_radius", .1, "vSubsurfaceRadius", 1, 0, "SUBSURFACE_SLAB")), Gw.set(this, (0, Fs.g)(this, GE, void 0)), this._subsurfaceRadiusScale = ((0, Fs.g)(this, uE), new Nw("subsurface_radius_scale", new fs.d(1, .5, .25), "vSubsurfaceRadiusScale", 3, 0, "SUBSURFACE_SLAB")), uw.set(this, (0, Fs.g)(this, nE, void 0)), this._subsurfaceRadiusScaleTexture = ((0, Fs.g)(this, cE), new Xw("subsurface_radius_scale", "subsurfaceRadiusScale", "SUBSURFACE_RADIUS_SCALE")), nw.set(this, (0, Fs.g)(this, EE, void 0)), this._subsurfaceScatterAnisotropy = ((0, Fs.g)(this, JE), new Nw("subsurface_scatter_anisotropy", 0, "vSubsurfaceScatterAnisotropy", 1, 0, "SUBSURFACE_SLAB")), Ew.set(this, (0, Fs.g)(this, KE, void 0)), this._coatWeight = ((0, Fs.g)(this, jE), new Nw("coat_weight", 0, "vCoatWeight", 1, 0)), Jw.set(this, (0, Fs.g)(this, bE, void 0)), this._coatWeightTexture = ((0, Fs.g)(this, oE), new Xw("coat_weight", "coatWeight", "COAT_WEIGHT")), Kw.set(this, (0, Fs.g)(this, ZE, void 0)), this._coatColor = ((0, Fs.g)(this, UE), new Nw("coat_color", fs.d.White(), "vCoatColor", 3, 0)), jw.set(this, (0, Fs.g)(this, PE, void 0)), this._coatColorTexture = ((0, Fs.g)(this, xE), new Xw("coat_color", "coatColor", "COAT_COLOR")), bw.set(this, (0, Fs.g)(this, qE, void 0)), this._coatRoughness = ((0, Fs.g)(this, kE), new Nw("coat_roughness", 0, "vCoatRoughness", 1, 0)), ow.set(this, (0, Fs.g)(this, QE, void 0)), this._coatRoughnessTexture = ((0, Fs.g)(this, ME), new Xw("coat_roughness", "coatRoughness", "COAT_ROUGHNESS")), Zw.set(this, (0, Fs.g)(this, lE, void 0)), this._coatRoughnessAnisotropy = ((0, Fs.g)(this, CE), new Nw("coat_roughness_anisotropy", 0, "vCoatRoughnessAnisotropy", 1)), kw.set(this, (0, Fs.g)(this, mE, void 0)), this._coatRoughnessAnisotropyTexture = ((0, Fs.g)(this, gE), new Xw("coat_roughness_anisotropy", "coatRoughnessAnisotropy", "COAT_ROUGHNESS_ANISOTROPY")), Qw.set(this, (0, Fs.g)(this, rE, void 0)), this._coatIor = ((0, Fs.g)(this, DE), new Nw("coat_ior", 1.5, "vCoatIor", 1, 0)), Mw.set(this, (0, Fs.g)(this, yE, void 0)), this._coatDarkening = ((0, Fs.g)(this, FE), new Nw("coat_darkening", 1, "vCoatDarkening", 1, 0)), lw.set(this, (0, Fs.g)(this, zE, void 0)), this._coatDarkeningTexture = ((0, Fs.g)(this, OE), new Xw("coat_darkening", "coatDarkening", "COAT_DARKENING")), this.useCoatRoughnessFromWeightTexture = !1, Cw.set(this, (0, Fs.g)(this, IE, void 0)), this._fuzzWeight = ((0, Fs.g)(this, eE), new Nw("fuzz_weight", 0, "vFuzzWeight", 1, 0)), mw.set(this, (0, Fs.g)(this, BE, void 0)), this._fuzzWeightTexture = ((0, Fs.g)(this, HE), new Xw("fuzz_weight", "fuzzWeight", "FUZZ_WEIGHT")), gw.set(this, (0, Fs.g)(this, TE, void 0)), this._fuzzColor = ((0, Fs.g)(this, hE), new Nw("fuzz_color", fs.d.White(), "vFuzzColor", 3, 0)), rw.set(this, (0, Fs.g)(this, SE, void 0)), this._fuzzColorTexture = ((0, Fs.g)(this, tE), new Xw("fuzz_color", "fuzzColor", "FUZZ_COLOR")), Dw.set(this, (0, Fs.g)(this, RE, void 0)), this._fuzzRoughness = ((0, Fs.g)(this, WE), new Nw("fuzz_roughness", .5, "vFuzzRoughness", 1, 0)), zw.set(this, (0, Fs.g)(this, VE, void 0)), this._fuzzRoughnessTexture = ((0, Fs.g)(this, LE), new Xw("fuzz_roughness", "fuzzRoughness", "FUZZ_ROUGHNESS")), Ow.set(this, (0, Fs.g)(this, pE, void 0)), this._geometryThinWalled = ((0, Fs.g)(this, vE), new Nw("geometry_thin_walled", 0, "vGeometryThinWalled", 1, 0)), Iw.set(this, (0, Fs.g)(this, YE, void 0)), this._geometryNormalTexture = ((0, Fs.g)(this, aE), new Xw("geometry_normal", "geometryNormal", "GEOMETRY_NORMAL")), ew.set(this, (0, Fs.g)(this, fE, void 0)), this._geometryTangent = ((0, Fs.g)(this, NE), new Nw("geometry_tangent", new Ws.m(1, 0), "vSpecularAnisotropy", 3, 0)), Bw.set(this, (0, Fs.g)(this, XE, void 0)), this._geometryTangentTexture = ((0, Fs.g)(this, AE), new Xw("geometry_tangent", "geometryTangent", "GEOMETRY_TANGENT")), Hw.set(this, (0, Fs.g)(this, dE, void 0)), this._geometryCoatNormalTexture = ((0, Fs.g)(this, iE), new Xw("geometry_coat_normal", "geometryCoatNormal", "GEOMETRY_COAT_NORMAL")), Tw.set(this, (0, Fs.g)(this, sJ, void 0)), this._geometryCoatTangent = ((0, Fs.g)(this, wJ), new Nw("geometry_coat_tangent", new Ws.m(1, 0), "vGeometryCoatTangent", 2, 0)), hw.set(this, (0, Fs.g)(this, GJ, void 0)), this._geometryCoatTangentTexture = ((0, Fs.g)(this, uJ), new Xw("geometry_coat_tangent", "geometryCoatTangent", "GEOMETRY_COAT_TANGENT")), Sw.set(this, (0, Fs.g)(this, nJ, void 0)), this._geometryOpacity = ((0, Fs.g)(this, cJ), new Nw("geometry_opacity", 1, "vBaseColor", 4, 3)), tw.set(this, (0, Fs.g)(this, EJ, void 0)), this._geometryOpacityTexture = ((0, Fs.g)(this, JJ), new Xw("geometry_opacity", "geometryOpacity", "GEOMETRY_OPACITY")), Rw.set(this, (0, Fs.g)(this, KJ, void 0)), this._geometryThickness = ((0, Fs.g)(this, jJ), new Nw("geometry_thickness", 0, "vGeometryThickness", 1, 0)), Ww.set(this, (0, Fs.g)(this, bJ, void 0)), this._geometryThicknessTexture = ((0, Fs.g)(this, oJ), new Xw("geometry_thickness", "geometryThickness", "GEOMETRY_THICKNESS")), Vw.set(this, (0, Fs.g)(this, ZJ, void 0)), this._emissionLuminance = ((0, Fs.g)(this, UJ), new Nw("emission_luminance", 1, "vLightingIntensity", 4, 1)), Lw.set(this, (0, Fs.g)(this, PJ, void 0)), this._emissionColor = ((0, Fs.g)(this, xJ), new Nw("emission_color", fs.d.Black(), "vEmissionColor", 3)), vw.set(this, (0, Fs.g)(this, qJ, void 0)), this._emissionColorTexture = ((0, Fs.g)(this, kJ), new Xw("emission_color", "emissionColor", "EMISSION_COLOR")), aw.set(this, (0, Fs.g)(this, QJ, void 0)), this._thinFilmWeight = ((0, Fs.g)(this, MJ), new Nw("thin_film_weight", 0, "vThinFilmWeight", 1, 0)), Aw.set(this, (0, Fs.g)(this, lJ, void 0)), this._thinFilmWeightTexture = ((0, Fs.g)(this, CJ), new Xw("thin_film_weight", "thinFilmWeight", "THIN_FILM_WEIGHT")), dw.set(this, (0, Fs.g)(this, mJ, void 0)), this._thinFilmThickness = ((0, Fs.g)(this, gJ), new Nw("thin_film_thickness", .5, "vThinFilmThickness", 2, 0)), wG.set(this, (0, Fs.g)(this, rJ, void 0)), this._thinFilmThicknessMin = ((0, Fs.g)(this, DJ), new Nw("thin_film_thickness_min", 0, "vThinFilmThickness", 2, 1)), GG.set(this, (0, Fs.g)(this, yJ, void 0)), this._thinFilmThicknessTexture = ((0, Fs.g)(this, FJ), new Xw("thin_film_thickness", "thinFilmThickness", "THIN_FILM_THICKNESS")), uG.set(this, (0, Fs.g)(this, zJ, void 0)), this._thinFilmIor = ((0, Fs.g)(this, OJ), new Nw("thin_film_ior", 1.4, "vThinFilmIor", 1, 0)), nG.set(this, (0, Fs.g)(this, IJ, void 0)), this._ambientOcclusionTexture = ((0, Fs.g)(this, eJ), new Xw("ambient_occlusion", "ambientOcclusion", "AMBIENT_OCCLUSION")), this._sssQuality = ss.SSS_QUALITY_MEDIUM, this._sssIrradianceTexture = null, this._sssDepthTexture = null, this._uniformsList = {}, this._uniformsArray = [], this._samplersList = {}, this._samplerDefines = {}, cG.set(this, (0, Fs.g)(this, BJ, 1)), EG.set(this, ((0, Fs.g)(this, HJ), (0, Fs.g)(this, TJ, 1))), JG.set(this, ((0, Fs.g)(this, hJ), (0, Fs.g)(this, SJ, !1))), KG.set(this, ((0, Fs.g)(this, tJ), (0, Fs.g)(this, RJ, !1))), jG.set(this, ((0, Fs.g)(this, WJ), (0, Fs.g)(this, VJ, .4))), bG.set(this, ((0, Fs.g)(this, LJ), (0, Fs.g)(this, pJ, !1))), oG.set(this, ((0, Fs.g)(this, vJ), (0, Fs.g)(this, YJ, !1))), ZG.set(this, ((0, Fs.g)(this, aJ), (0, Fs.g)(this, fJ, !1))), UG.set(this, ((0, Fs.g)(this, NJ), (0, Fs.g)(this, XJ, !1))), PG.set(this, ((0, Fs.g)(this, AJ), (0, Fs.g)(this, dJ, !1))), xG.set(this, ((0, Fs.g)(this, iJ), (0, Fs.g)(this, sK, .05))), qG.set(this, ((0, Fs.g)(this, wK), (0, Fs.g)(this, GK, !1))), kG.set(this, ((0, Fs.g)(this, uK), (0, Fs.g)(this, nK, !1))), QG.set(this, ((0, Fs.g)(this, cK), (0, Fs.g)(this, EK, 4))), MG.set(this, ((0, Fs.g)(this, JK), (0, Fs.g)(this, KK, !1))), lG.set(this, ((0, Fs.g)(this, jK), (0, Fs.g)(this, bK, !1))), CG.set(this, ((0, Fs.g)(this, oK), (0, Fs.g)(this, ZK, !1))), mG.set(this, ((0, Fs.g)(this, UK), (0, Fs.g)(this, PK, !1))), gG.set(this, ((0, Fs.g)(this, xK), (0, Fs.g)(this, qK, !1))), rG.set(this, ((0, Fs.g)(this, kK), (0, Fs.g)(this, QK, null))), DG.set(this, ((0, Fs.g)(this, MK), (0, Fs.g)(this, lK, !1))), yG.set(this, ((0, Fs.g)(this, CK), (0, Fs.g)(this, mK, !1))), FG.set(this, ((0, Fs.g)(this, gK), (0, Fs.g)(this, rK, !0))), zG.set(this, ((0, Fs.g)(this, DK), (0, Fs.g)(this, yK, !0))), OG.set(this, ((0, Fs.g)(this, FK), (0, Fs.g)(this, zK, !1))), IG.set(this, ((0, Fs.g)(this, OK), (0, Fs.g)(this, IK, !1))), this._lightingInfos = ((0, Fs.g)(this, eK), new Ws.s(this.directIntensity, 1, this.environmentIntensity, 1)), this._radianceTexture = null, this._useSpecularWeightFromAlpha = !1, this._useSpecularWeightFromSpecularColorTexture = !1, this._useSpecularRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessFromGreenChannel = !1, this._useGltfStyleAnisotropy = !1, this._useFuzzRoughnessFromTextureAlpha = !1, this._useSubsurfaceWeightFromTextureAlpha = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromBaseColorTexture = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallicFromMetallicTextureBlue = !1, this._useThinFilmThicknessFromTextureGreen = !1, this._useGeometryThicknessFromGreenChannel = !1, this._lightFalloff = cs.b.LIGHTFALLOFF_PHYSICAL, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._environmentFuzzBRDFTexture = null, this._backgroundRefractionTexture = null, this._refractionHighQualityBlur = !0, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._fuzzSampleNumber = 4, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new Is.e(16), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, eG.set(this, (0, Fs.g)(this, BK, 0)), this.debugLimit = ((0, Fs.g)(this, HK), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this._transparencyMode = cs.b.MATERIAL_OPAQUE, this.RY() && !this.RY()?.NP().isWebGPU && this.RY().NP().Fx < 2 && Os.c.Error("OpenPBRMaterial: WebGL 2.0 or above is required for this material."), ss._noiseTextures[this.RY().uniqueId] || (ss._noiseTextures[this.RY().uniqueId] = new es.d(Fw.h.GetAssetUrl("https://assets.babylonjs.com/core/blue_noise/blue_noise_rgb.png"), this.RY(), !1, !0, 1), this.RY().VY.addOnce((() => {
              ss._noiseTextures[this.RY().uniqueId]?.dispose(), delete ss._noiseTextures[this.RY().uniqueId]
            }))), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), ds.e.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget && this._renderTargets.push(this._radianceTexture), ds.e.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget && this._renderTargets.push(this._backgroundRefractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = ts(this.RY()), this._environmentFuzzBRDFTexture = Ss(this.RY()), this.prePassConfiguration = new as.c, this._propertyList = {};
            for (const ss of Object.getOwnPropertyNames(this)) {
              const ws = this[ss];
              ws instanceof Nw && (this._propertyList[ss] = ws)
            }
            Object.keys(this._propertyList).forEach((ss => {
              const ws = this._propertyList[ss];
              let Gs = this._uniformsList[ws.targetUniformName];
              Gs ? Gs.numComponents !== ws.targetUniformComponentNum ? Os.c.Error(`Uniform ${ws.targetUniformName} already exists of size ${Gs.numComponents}, but trying to set it to ${ws.targetUniformComponentNum}.`) : Gs.requiredDefine !== ws.requiredDefine && (Gs.requiredDefine = void 0) : (Gs = new fw(ws.targetUniformName, ws.targetUniformComponentNum), Gs.requiredDefine = ws.requiredDefine, this._uniformsList[ws.targetUniformName] = Gs), "" === Gs.firstLinkedKey && (Gs.firstLinkedKey = ws.name), Gs.linkedProperties[ws.name] = ws
            })), this._uniformsArray = Object.values(this._uniformsList), this._samplersList = {};
            for (const ss of Object.getOwnPropertyNames(this)) {
              const ws = this[ss];
              ws instanceof Xw && (this._samplersList[ss] = ws)
            }
            for (const ss in this._samplersList) {
              const ws = this._samplersList[ss].textureDefine;
              this._samplerDefines[ws] = {
                type: "boolean",
                default: !1
              }, this._samplerDefines[ws + "DIRECTUV"] = {
                type: "number",
                default: 0
              }, this._samplerDefines[ws + "_GAMMA"] = {
                type: "boolean",
                default: !1
              }
            }
            this._baseWeight, this._baseWeightTexture, this._baseColor, this._baseColorTexture, this._baseDiffuseRoughness, this._baseDiffuseRoughnessTexture, this._baseMetalness, this._baseMetalnessTexture, this._specularWeight, this._specularWeightTexture, this._specularColor, this._specularColorTexture, this._specularRoughness, this._specularIor, this._specularRoughnessTexture, this._specularRoughnessAnisotropy, this._specularRoughnessAnisotropyTexture, this._transmissionWeight, this._transmissionWeightTexture, this._transmissionColor, this._transmissionColorTexture, this._transmissionDepth, this._transmissionDepthTexture, this._transmissionScatter, this._transmissionScatterTexture, this._transmissionScatterAnisotropy, this._transmissionDispersionScale, this._transmissionDispersionScaleTexture, this._transmissionDispersionAbbeNumber, this._subsurfaceWeight, this._subsurfaceWeightTexture, this._subsurfaceColor, this._subsurfaceColorTexture, this._subsurfaceRadius, this._subsurfaceRadiusScale, this._subsurfaceRadiusScaleTexture, this._subsurfaceScatterAnisotropy, this._coatWeight, this._coatWeightTexture, this._coatColor, this._coatColorTexture, this._coatRoughness, this._coatRoughnessTexture, this._coatRoughnessAnisotropy, this._coatRoughnessAnisotropyTexture, this._coatIor, this._coatDarkening, this._coatDarkeningTexture, this._fuzzWeight, this._fuzzWeightTexture, this._fuzzColor, this._fuzzColorTexture, this._fuzzRoughness, this._fuzzRoughnessTexture, this._geometryThinWalled, this._geometryNormalTexture, this._geometryTangent, this._geometryTangentTexture, this._geometryCoatNormalTexture, this._geometryCoatTangent, this._geometryCoatTangentTexture, this._geometryOpacity, this._geometryOpacityTexture, this._geometryThickness, this._geometryThicknessTexture, this._thinFilmWeight, this._thinFilmWeightTexture, this._thinFilmThickness, this._thinFilmThicknessMin, this._thinFilmThicknessTexture, this._thinFilmIor, this._emissionLuminance, this._emissionColor, this._emissionColorTexture, this._ambientOcclusionTexture
          }
          get hasRenderTargetTextures() {
            return !!(ds.e.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget) || (!!(ds.e.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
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
            return this._hasAlphaChannel() && this._transparencyMode !== cs.b.MATERIAL_OPAQUE && !this.geometryOpacityTexture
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
          clone(ws) {
            let Gs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              us = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const ns = yw.b.Clone((() => new ss(ws, this.RY())), this, {
              cloneTexturesOnlyOnce: Gs
            });
            return ns.id = ws, ns.name = ws, this.stencil.copyTo(ns.stencil), this._clonePlugins(ns, us), ns
          }
          serialize() {
            const ss = super.serialize();
            return ss.customType = "BABYLON.OpenPBRMaterial", ss
          }
          static Parse(ws, Gs, us) {
            const ns = yw.b.Parse((() => new ss(ws.name, Gs)), ws, Gs, us);
            return ws.stencil && ns.stencil.parse(ws.stencil, Gs, us), cs.b._ParsePlugins(ws, ns, Gs, us), ns
          }
          forceCompilation(ss, ws, Gs) {
            const us = {
              clipPlane: !1,
              useInstances: !1,
              ...Gs
            };
            this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
            (() => {
              if (this._breakShaderLoadedCheck) return;
              const Gs = new iw({
                  ...this._eventInfo.defineNames || {},
                  ...this._samplerDefines || {}
                }),
                ns = this._prepareEffect(ss, ss, Gs, void 0, void 0, us.useInstances, us.clipPlane);
              this._onEffectCreatedObservable && (Yw.effect = ns, Yw.subMesh = null, this._onEffectCreatedObservable.notifyObservers(Yw)), ns.isReady() ? ws && ws(this) : ns.onCompileObservable.add((() => {
                ws && ws(this)
              }))
            })()
          }
          isReadyForSubMesh(ws, Gs, us) {
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const ns = Gs._drawWrapper;
            if (ns.effect && this.isFrozen && ns._wasPreviouslyReady && ns._wasPreviouslyUsingInstances === us) return !0;
            Gs.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), Gs.materialDefines = new iw({
              ...this._eventInfo.defineNames || {},
              ...this._samplerDefines || {}
            }));
            const cs = Gs.materialDefines;
            if (this._isReadyForSubMesh(Gs)) return !0;
            const Es = this.RY(),
              Ks = Es.NP();
            if (cs._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, Es.texturesEnabled)) {
              for (const ss in this._samplersList) {
                const ws = this._samplersList[ss];
                if (ws.value && !ws.value.isReadyOrNotBlocking()) return !1
              }
              const ws = this._getRadianceTexture();
              if (ws && ds.e.ReflectionTextureEnabled) {
                if (!ws.isReadyOrNotBlocking()) return !1;
                if (ws.irradianceTexture) {
                  if (!ws.irradianceTexture.isReadyOrNotBlocking()) return !1
                } else if (!ws.sphericalPolynomial && ws.getInternalTexture()?._sphericalPolynomialPromise) return !1
              }
              if (this._environmentBRDFTexture && ds.e.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1;
              if (this._environmentFuzzBRDFTexture && ds.e.ReflectionTextureEnabled && !this._environmentFuzzBRDFTexture.isReady()) return !1;
              if (this._backgroundRefractionTexture && ds.e.RefractionTextureEnabled && !this._backgroundRefractionTexture.isReadyOrNotBlocking()) return !1;
              if (ss._noiseTextures[Es.uniqueId] && !ss._noiseTextures[Es.uniqueId].isReady()) return !1;
              if (this._sssIrradianceTexture && this._sssDepthTexture) {
                if (!this._sssIrradianceTexture.isReady()) return !1;
                if (!this._sssDepthTexture.isReady()) return !1
              }
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = cs, this._eventInfo.subMesh = Gs, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (cs._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
            if (cs.AREALIGHTUSED)
              for (let ss = 0; ss < ws.lightSources.length; ss++)
                if (!ws.lightSources[ss]._isReady()) return !1;
            if (Ks.getCaps().standardDerivatives || ws.isVerticesDataPresent(Vs.h.NormalKind) || (ws.createNormals(!0), Os.c.Warn("OpenPBRMaterial: Normals have been created for the mesh: " + ws.name)), !(0, sw.c)(Es, ws, this._maxSimultaneousLights, this._disableLighting)) return !1;
            const bs = Gs.effect,
              os = cs._areLightsDisposed,
              Zs = this._prepareEffect(ws, Gs.getRenderingMesh(), cs, this.onCompiled, this.onError, us, null);
            let Us = !1;
            if (Zs)
              if (this._onEffectCreatedObservable && (Yw.effect = Zs, Yw.subMesh = Gs, this._onEffectCreatedObservable.notifyObservers(Yw)), this.allowShaderHotSwapping && bs && !Zs.isReady()) {
                if (cs.markAsUnprocessed(), Us = this.isFrozen, os) return cs._areLightsDisposed = !0, !1
              } else Es.resetCachedMaterial(), Gs.setEffect(Zs, cs, this._materialContext);
            return !(!Gs.effect || !Gs.effect.isReady()) && (cs._renderId = Es.getRenderId(), ns._wasPreviouslyReady = !Us, ns._wasPreviouslyUsingInstances = !!us, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const ss = this._uniformBuffer;
            ss.addUniform("vTangentSpaceParams", 2), ss.addUniform("vLightingIntensity", 4), ss.addUniform("pointSize", 1), ss.addUniform("vDebugMode", 2), ss.addUniform("renderTargetSize", 2), ss.addUniform("cameraInfo", 4), ss.addUniform("vTextureRepetitionHexTilingParams", 4), ss.addUniform("backgroundRefractionMatrix", 16), ss.addUniform("vBackgroundRefractionInfos", 3), (0, sw.bb)(ss, !0, !0, !0, !0, !0), Object.values(this._uniformsList).forEach((ws => {
              ss.addUniform(ws.name, ws.numComponents)
            })), Object.values(this._samplersList).forEach((ws => {
              ss.addUniform(ws.samplerInfoName, 2), ss.addUniform(ws.samplerMatrixName, 16)
            })), super.buildUniformLayout()
          }
          bindPropertiesForSubMesh(ss, ws, Gs, us) {
            if (0 === this.geometryThickness) ss.updateFloat("vGeometryThickness", 0);
            else {
              us.getRenderingMesh().getWorldMatrix().decompose(Ws.l.AP[0]);
              const ws = Math.max(Math.abs(Ws.l.AP[0].x), Math.abs(Ws.l.AP[0].y), Math.abs(Ws.l.AP[0].z));
              ss.updateFloat("vGeometryThickness", this.geometryThickness * ws)
            }
          }
          bindForSubMesh(ws, Gs, us) {
            const ns = this.RY(),
              cs = us.materialDefines;
            if (!cs) return;
            const Es = us.effect;
            if (!Es) return;
            this._activeEffect = Es, Gs.getMeshUniformBuffer().bindToEffect(Es, "Mesh"), Gs.transferToEffect(ws);
            const Ks = ns.NP();
            this._uniformBuffer.bindToEffect(Es, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, ns, Gs, ws, this.isFrozen), qw.b.Bind(Ks.currentRenderPassId, this._activeEffect, Gs, ws, this);
            const bs = ns.activeCamera;
            bs ? this._uniformBuffer.updateFloat4("cameraInfo", bs.minZ, bs.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const os = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", os[0], os[1], os[2], os[3]), this._eventInfo.subMesh = us, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), cs.OBJECTSPACE_NORMALMAP && (ws.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const Zs = this._mustRebind(ns, Es, us, Gs.visibility),
              Us = Ks._features.needToAlwaysBindUniformBuffers;
            (0, sw.g)(Gs, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, Pw.c)(this._activeEffect, this._vertexPullingMetadata);
            const Ps = this._uniformBuffer;
            if (Zs) {
              this.bindViewProjection(Es);
              const ws = this._getRadianceTexture();
              if (!Ps.useUbo || !this.isFrozen || !Ps.isSync || us._drawWrapper._forceRebindOnNextCall) {
                if (ns.texturesEnabled) {
                  for (const ss in this._samplersList) {
                    const ws = this._samplersList[ss];
                    ws.value && (Ps.updateFloat2(ws.samplerInfoName, ws.value.coordinatesIndex, ws.value.level), (0, sw.s)(ws.value, Ps, ws.samplerPrefix))
                  }(this.geometryNormalTexture || this.geometryCoatNormalTexture) && (ns._mirroredCameraPosition ? Ps.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : Ps.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, sw.i)(ns, cs, Ps, fs.d.White(), ws, this.realTimeFiltering, !0, !0, !0, !0, !0)
                }
                this.pointsCloud && Ps.updateFloat("pointSize", this.pointSize);
                const ss = this._uniformsArray;
                for (let ws = 0, Gs = ss.length; ws < Gs; ws++) {
                  const Gs = ss[ws];
                  (void 0 === Gs.requiredDefine || cs[Gs.requiredDefine]) && (4 === Gs.numComponents ? (Gs.populateVectorFromLinkedProperties(Ws.l.Vector4[0]), Ps.updateVector4(Gs.name, Ws.l.Vector4[0])) : 3 === Gs.numComponents ? (Gs.populateVectorFromLinkedProperties(Ws.l.AP[0]), Ps.updateVector3(Gs.name, Ws.l.AP[0])) : 2 === Gs.numComponents ? (Gs.populateVectorFromLinkedProperties(Ws.l.Vector2[0]), Ps.updateFloat2(Gs.name, Ws.l.Vector2[0].x, Ws.l.Vector2[0].y)) : 1 === Gs.numComponents && Ps.updateFloat(Gs.name, Gs.linkedProperties[Gs.firstLinkedKey].value))
                }
                this._lightingInfos.x = this.directIntensity, this._lightingInfos.y = this.emissionLuminance, this._lightingInfos.z = this.environmentIntensity * ns.environmentIntensity, this._lightingInfos.w = 1, Ps.updateVector4("vLightingIntensity", this._lightingInfos), Ps.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
              }
              if (ns.texturesEnabled) {
                for (const ss in this._samplersList) {
                  const ws = this._samplersList[ss];
                  ws.value && Ps.setTexture(ws.samplerName, ws.value)
                }
                if ((0, sw.l)(ns, cs, Ps, ws, this.realTimeFiltering), cs.ENVIRONMENTBRDF && Ps.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), cs.FUZZENVIRONMENTBRDF && Ps.setTexture("environmentFuzzBrdfSampler", this._environmentFuzzBRDFTexture), cs.REFRACTED_BACKGROUND && (Ps.setTexture("backgroundRefractionSampler", this._backgroundRefractionTexture), Ps.kus("backgroundRefractionMatrix", this._backgroundRefractionTexture.getReflectionTextureMatrix()), Ws.l.AP[1].set(Math.log2(this._backgroundRefractionTexture.getSize().width), 0, 0), Ps.updateVector3("vBackgroundRefractionInfos", Ws.l.AP[1])), (cs.ANISOTROPIC || cs.FUZZ || cs.REFRACTED_BACKGROUND || cs.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && Ps.setTexture("blueNoiseSampler", ss._noiseTextures[this.RY().uniqueId]), cs.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && this.sssIrradianceTexture && this.sssDepthTexture) {
                  const ss = this.sssIrradianceTexture.getSize().width,
                    ws = this.sssIrradianceTexture.getSize().height;
                  Ps.setTexture("sceneIrradianceSampler", this.sssIrradianceTexture), Ps.setTexture("sceneDepthSampler", this.sssDepthTexture), Ps.updateFloat2("renderTargetSize", ss, ws)
                }
              }
              this.RY().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(Gs) && this.RY().depthPeelingRenderer.bind(Es), this._eventInfo.subMesh = us, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, Uw.h)(this._activeEffect, this, ns), this.bindEyePosition(Es)
            } else Us && (this._needToBindSceneUbo = !0);
            this.bindPropertiesForSubMesh(this._uniformBuffer, ns, ns.NP(), us), !Zs && this.isFrozen && !Us || !ns.lightsEnabled || this._disableLighting || (0, sw.n)(ns, Gs, this._activeEffect, cs, this._maxSimultaneousLights), !Zs && this.isFrozen || (this.bindView(Es), (0, sw.h)(ns, Gs, this._activeEffect, !0), cs.NUM_MORPH_INFLUENCERS && (0, sw.p)(Gs, this._activeEffect), cs.BAKED_VERTEX_ANIMATION_TEXTURE && Gs.bakedVertexAnimationManager?.bind(Es, cs.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, sw.o)(cs, this._activeEffect, ns)), this._afterBind(Gs, this._activeEffect, us), Ps.update()
          }
          getAnimatables() {
            const ss = super.getAnimatables();
            for (const ws in this._samplersList) {
              const Gs = this._samplersList[ws];
              Gs.value && Gs.value.animations && Gs.value.animations.length > 0 && ss.push(Gs.value)
            }
            return this._radianceTexture && this._radianceTexture.animations && this._radianceTexture.animations.length > 0 && ss.push(this._radianceTexture), ss
          }
          getActiveTextures() {
            const ss = super.getActiveTextures();
            for (const ws in this._samplersList) {
              const Gs = this._samplersList[ws];
              Gs.value && ss.push(Gs.value)
            }
            return this._radianceTexture && ss.push(this._radianceTexture), ss
          }
          hasTexture(ss) {
            if (super.hasTexture(ss)) return !0;
            for (const ws in this._samplersList) {
              if (this._samplersList[ws].value === ss) return !0
            }
            return this._radianceTexture === ss
          }
          setPrePassRenderer() {
            return !1
          }
          dispose(ss, ws) {
            if (this._breakShaderLoadedCheck = !0, ws) {
              this._environmentBRDFTexture && this.RY().openPBREnvironmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._environmentFuzzBRDFTexture && this.RY().environmentFuzzBRDFTexture !== this._environmentFuzzBRDFTexture && this._environmentFuzzBRDFTexture.dispose(), this._backgroundRefractionTexture = null;
              for (const ss in this._samplersList) {
                const ws = this._samplersList[ss];
                ws.value?.dispose()
              }
              this._radianceTexture?.dispose()
            }
            this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(ss, ws)
          }
          _getRadianceTexture() {
            return this._radianceTexture ? this._radianceTexture : this.RY().environmentTexture
          }
          _prepareEffect(ws, Gs, us) {
            let ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              cs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Ks = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
            if (this._prepareDefines(ws, Gs, us, Es, Ks), !us.isDirty) return null;
            us.markAsProcessed();
            const bs = this.RY().NP(),
              os = new is.b;
            let Zs = 0;
            us.USESPHERICALINVERTEX && os.addFallback(Zs++, "USESPHERICALINVERTEX"), us.FOG && os.addFallback(Zs, "FOG"), us.SPECULARAA && os.addFallback(Zs, "SPECULARAA"), us.POINTSIZE && os.addFallback(Zs, "POINTSIZE"), us.LOGARITHMICDEPTH && os.addFallback(Zs, "LOGARITHMICDEPTH"), us.PARALLAX && os.addFallback(Zs, "PARALLAX"), us.PARALLAX_RHS && os.addFallback(Zs, "PARALLAX_RHS"), us.PARALLAXOCCLUSION && os.addFallback(Zs++, "PARALLAXOCCLUSION"), us.ENVIRONMENTBRDF && os.addFallback(Zs++, "ENVIRONMENTBRDF"), us.TANGENT && os.addFallback(Zs++, "TANGENT"), Zs = (0, sw.v)(us, os, this._maxSimultaneousLights, Zs), us.SPECULARTERM && os.addFallback(Zs++, "SPECULARTERM"), us.USESPHERICALFROMREFLECTIONMAP && os.addFallback(Zs++, "USESPHERICALFROMREFLECTIONMAP"), us.USEIRRADIANCEMAP && os.addFallback(Zs++, "USEIRRADIANCEMAP"), us.NORMAL && os.addFallback(Zs++, "NORMAL"), us.VERTEXCOLOR && os.addFallback(Zs++, "VERTEXCOLOR"), us.MORPHTARGETS && os.addFallback(Zs++, "MORPHTARGETS"), us.MULTIVIEW && os.addFallback(0, "MULTIVIEW");
            const Us = [Vs.h.PositionKind];
            us.NORMAL && Us.push(Vs.h.NormalKind), us.TANGENT && Us.push(Vs.h.TangentKind);
            for (let ss = 1; ss <= 6; ++ss) us["UV" + ss] && Us.push(`uv${1===ss?"":ss}`);
            us.VERTEXCOLOR && Us.push(Vs.h.ColorKind), (0, sw.z)(Us, ws, us, os), (0, sw.D)(Us, us), (0, sw.F)(Us, ws, us), (0, sw.y)(Us, ws, us);
            let Ps = "openpbr";
            const xs = ["world", "view", "viewProjection", "projection", "vEyePosition", "inverseProjection", "renderTargetSize", "vLightsType", "visibility", "vFogInfos", "vFogColor", "pointSize", "mBones", "normalMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams", "backgroundRefractionMatrix", "vBackgroundRefractionInfos"];
            for (const ss in this._uniformsList) xs.push(ss);
            const qs = ["environmentBrdfSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
            us.FUZZENVIRONMENTBRDF && qs.push("environmentFuzzBrdfSampler"), us.REFRACTED_BACKGROUND && qs.push("backgroundRefractionSampler"), (us.ANISOTROPIC || us.FUZZ || us.REFRACTED_BACKGROUND || us.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && qs.push("blueNoiseSampler"), us.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && (qs.push("sceneIrradianceSampler"), qs.push("sceneDepthSampler"));
            for (const ss in this._samplersList) {
              const ws = this._samplersList[ss];
              qs.push(ws.samplerName), xs.push(ws.samplerInfoName), xs.push(ws.samplerMatrixName)
            }(0, sw.cb)(xs, qs, !0);
            const ks = ["Material", "Scene", "Mesh"],
              Qs = {
                maxSimultaneousLights: this._maxSimultaneousLights,
                maxSimultaneousMorphTargets: us.NUM_MORPH_INFLUENCERS
              };
            if (this._eventInfo.fallbacks = os, this._eventInfo.fallbackRank = Zs, this._eventInfo.defines = us, this._eventInfo.uniforms = xs, this._eventInfo.attributes = Us, this._eventInfo.samplers = qs, this._eventInfo.uniformBuffersNames = ks, this._eventInfo.customCode = void 0, this._eventInfo.mesh = ws, this._eventInfo.indexParameters = Qs, this._callbackPluginEventGeneric(128, this._eventInfo), qw.b.AddUniformsAndSamplers(xs, qs), as.c.AddUniforms(xs), as.c.AddSamplers(qs), (0, Uw.d)(xs), this._useVertexPulling) {
              const ss = Gs?.geometry;
              ss && (this._vertexPullingMetadata = (0, Pw.g)(ss), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ss, ws) => {
                xs.push(`vp_${ws}_info`)
              })))
            } else this._vertexPullingMetadata = null;
            Xs.c && (Xs.c.PrepareUniforms(xs, us), Xs.c.PrepareSamplers(qs, us)), (0, sw.fb)({
              uniformsNames: xs,
              uniformBuffersNames: ks,
              samplers: qs,
              defines: us,
              maxSimultaneousLights: this._maxSimultaneousLights,
              shaderLanguage: this._shaderLanguage
            });
            const Ms = {};
            this.customShaderNameResolve && (Ps = this.customShaderNameResolve(Ps, xs, ks, qs, us, Us, Ms));
            const ls = us.toString(),
              Cs = bs.createEffect(Ps, {
                attributes: Us,
                uniformsNames: xs,
                uniformBuffersNames: ks,
                samplers: qs,
                defines: ls,
                fallbacks: os,
                onCompiled: ns,
                onError: cs,
                indexParameters: Qs,
                processFinalCode: Ms.processFinalCode,
                processCodeAfterIncludes: this._eventInfo.customCode,
                multiTarget: us.PREPASS,
                shaderLanguage: this._shaderLanguage,
                extraInitializationsAsync: ss._ShaderLoader.getLoadCallback(this._shaderLanguage)
              }, bs);
            return this._eventInfo.customCode = void 0, Cs
          }
          _prepareDefines(ws, Gs, us) {
            let ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
            const Ks = Gs.hasThinInstances,
              bs = this.RY(),
              os = bs.NP();
            (0, sw.M)(bs, ws, us, !0, this._maxSimultaneousLights, this._disableLighting), us._needNormals = !0, (0, sw.V)(bs, us);
            const Zs = this.needAlphaBlendingForMesh(ws) && this.RY().useOrderIndependentTransparency;
            if ((0, sw._)(bs, us, this.canRenderToMRT && !Zs), (0, sw.Y)(bs, us, Zs), qw.b.PrepareDefines(os.currentRenderPassId, ws, us), us._areTexturesDirty) {
              us._needUVs = !1;
              for (let ss = 1; ss <= 6; ++ss) us["MAINUV" + ss] = !1;
              if (bs.texturesEnabled) {
                for (const Gs in this._samplersList) {
                  const ss = this._samplersList[Gs];
                  ss.value ? ((0, sw.Q)(ss.value, us, ss.textureDefine), us[ss.textureDefine + "_GAMMA"] = ss.value.gammaSpace) : us[ss.textureDefine] = !1
                }
                const ss = this._getRadianceTexture(),
                  ws = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || os.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
                if ((0, sw.K)(bs, ss, us, this.realTimeFiltering, this.realTimeFilteringQuality, !ws), this._baseMetalnessTexture && (us.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed), us.SPECULAR_WEIGHT_IN_ALPHA = this._useSpecularWeightFromAlpha, us.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = this._useSpecularWeightFromSpecularColorTexture, us.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useSpecularRoughnessAnisotropyFromTangentTexture, us.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useCoatRoughnessAnisotropyFromTangentTexture, us.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = this._useCoatRoughnessFromGreenChannel, us.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = this._useRoughnessFromMetallicTextureGreen, us.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = this._useFuzzRoughnessFromTextureAlpha, us.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = this._useSubsurfaceWeightFromTextureAlpha, us.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = this._useMetallicFromMetallicTextureBlue, us.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = this._useThinFilmThicknessFromTextureGreen, us.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = this._useGeometryThicknessFromGreenChannel, this.geometryNormalTexture ? (this._useParallax && this.baseColorTexture && ds.e.DiffuseTextureEnabled ? (us.PARALLAX = !0, us.PARALLAX_RHS = bs.useRightHandedSystem, us.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : us.PARALLAX = !1, us.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (us.PARALLAX = !1, us.PARALLAX_RHS = !1, us.PARALLAXOCCLUSION = !1, us.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && ds.e.ReflectionTextureEnabled ? (us.ENVIRONMENTBRDF = !0, us.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (us.ENVIRONMENTBRDF = !1, us.ENVIRONMENTBRDF_RGBD = !1), this._environmentFuzzBRDFTexture ? us.FUZZENVIRONMENTBRDF = !0 : us.FUZZENVIRONMENTBRDF = !1, this.hasTransparency) {
                  us.REFRACTED_BACKGROUND = !!this._backgroundRefractionTexture && ds.e.RefractionTextureEnabled, us.REFRACTION_HIGH_QUALITY_BLUR = this._refractionHighQualityBlur, us.REFRACTED_LIGHTS = !0;
                  const ss = this._getRadianceTexture();
                  ss ? (us.REFRACTED_ENVIRONMENT = ds.e.RefractionTextureEnabled, us.REFRACTED_ENVIRONMENT_OPPOSITEZ = this.RY().useRightHandedSystem ? !ss.invertZ : ss.invertZ, us.REFRACTED_ENVIRONMENT_LOCAL_CUBE = ss.isCube && ss.boundingBoxSize) : us.REFRACTED_ENVIRONMENT = !1
                } else us.REFRACTED_BACKGROUND = !1, us.REFRACTED_LIGHTS = !1, us.REFRACTED_ENVIRONMENT = !1;
                this._shouldUseAlphaFromBaseColorTexture() ? us.ALPHA_FROM_BASE_COLOR_TEXTURE = !0 : us.ALPHA_FROM_BASE_COLOR_TEXTURE = !1
              }
              this._lightFalloff === cs.b.LIGHTFALLOFF_STANDARD ? (us.USEPHYSICALLIGHTFALLOFF = !1, us.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === cs.b.LIGHTFALLOFF_GLTF ? (us.USEPHYSICALLIGHTFALLOFF = !1, us.USEGLTFLIGHTFALLOFF = !0) : (us.USEPHYSICALLIGHTFALLOFF = !0, us.USEGLTFLIGHTFALLOFF = !1), !this.backFaceCulling && this._twoSidedLighting ? us.TWOSIDEDLIGHTING = !0 : us.TWOSIDEDLIGHTING = !1, us.MIRRORED = !!bs._mirroredCameraPosition, us.SPECULARAA = os.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
            }(us._areTexturesDirty || us._areMiscDirty) && (us.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, us.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, us.ALPHABLEND = this.needAlphaBlendingForMesh(ws)), us._areTexturesDirty && (us.TEXTURE_REPETITION_MODE = os.version > 1 || os.isWebGPU ? this.textureRepetitionMode : 0), us._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(us), us.FORCENORMALFORWARD = this._forceNormalForward, us.RADIANCEOCCLUSION = this._useRadianceOcclusion, us.HORIZONOCCLUSION = this._useHorizonOcclusion, (this.specularRoughnessAnisotropy > 0 || this.coatRoughnessAnisotropy > 0) && ss._noiseTextures[bs.uniqueId] && ds.e.ReflectionTextureEnabled ? (us.ANISOTROPIC = !0, ws.isVerticesDataPresent(Vs.h.TangentKind) || (us._needUVs = !0, us.MAINUV1 = !0), this._useGltfStyleAnisotropy && (us.USE_GLTF_STYLE_ANISOTROPY = !0), us.ANISOTROPIC_BASE = this.specularRoughnessAnisotropy > 0, us.ANISOTROPIC_COAT = this.coatRoughnessAnisotropy > 0) : (us.ANISOTROPIC = !1, us.USE_GLTF_STYLE_ANISOTROPY = !1, us.ANISOTROPIC_BASE = !1, us.ANISOTROPIC_COAT = !1), us.THIN_FILM = this.thinFilmWeight > 0, us.IRIDESCENCE = this.thinFilmWeight > 0, us.DISPERSION = this.transmissionDispersionScale > 0, us.SCATTERING = this.hasScattering;
            if (us.SSS_SAMPLE_COUNT = [8, 16, 32][this._sssQuality] ?? 16, us.TRANSMISSION_SLAB = this.transmissionWeight > 0, us.TRANSMISSION_SLAB_VOLUME = this.transmissionWeight > 0 && this.transmissionDepth > 0, us.SUBSURFACE_SLAB = this.subsurfaceWeight > 0, !us.PREPASS && (us.SUBSURFACE_SLAB || us.TRANSMISSION_SLAB_VOLUME)) {
              let ss = !1;
              if (!this.sssIrradianceTexture && bs.geometryBufferRenderer) {
                const ws = bs.geometryBufferRenderer.getTextureIndex(pw.IRRADIANCE_TEXTURE_TYPE);
                this.sssIrradianceTexture = bs.geometryBufferRenderer.getGBuffer().textures[ws], ss = !0
              }
              if (!this.sssDepthTexture && bs.geometryBufferRenderer) {
                const ws = bs.geometryBufferRenderer.getTextureIndex(pw.SCREENSPACE_DEPTH_TEXTURE_TYPE);
                this.sssDepthTexture = bs.geometryBufferRenderer.getGBuffer().textures[ws], ss = !0
              }
              this.sssIrradianceTexture && this.sssDepthTexture && (us.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !0, ss && (us.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !0))
            }
            us.FUZZ = this.fuzzWeight > 0 && ds.e.ReflectionTextureEnabled, us.GEOMETRY_THIN_WALLED = 0 != this.geometryThinWalled, us.FUZZ ? (ws.isVerticesDataPresent(Vs.h.TangentKind) || (us._needUVs = !0, us.MAINUV1 = !0), this._environmentFuzzBRDFTexture = Ss(this.RY()), us.FUZZ_IBL_SAMPLES = this.fuzzSampleNumber) : (this._environmentFuzzBRDFTexture = null, us.FUZZENVIRONMENTBRDF = !1, us.FUZZ_IBL_SAMPLES = 0), us._areMiscDirty && ((0, sw.U)(ws, bs, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(ws), us, this._applyDecalMapAfterDetailMap, this._useVertexPulling, Gs, this._isVertexOutputInvariant), us.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !ws.isVerticesDataPresent(Vs.h.NormalKind), us.DEBUGMODE = this._debugMode), (0, sw.J)(bs, os, this, us, !!ns, Es, Ks), this._eventInfo.defines = us, this._eventInfo.mesh = ws, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, sw.I)(ws, us, !0, !0, !0, this._transparencyMode !== cs.b.MATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
          }
        }, ws = new WeakMap, us = new WeakMap, ns = new WeakMap, Es = new WeakMap, Ks = new WeakMap, bs = new WeakMap, os = new WeakMap, Zs = new WeakMap, Us = new WeakMap, Ps = new WeakMap, xs = new WeakMap, qs = new WeakMap, ks = new WeakMap, Qs = new WeakMap, Ms = new WeakMap, ls = new WeakMap, Cs = new WeakMap, ms = new WeakMap, gs = new WeakMap, rs = new WeakMap, Ds = new WeakMap, ys = new WeakMap, Bs = new WeakMap, Hs = new WeakMap, Ts = new WeakMap, hs = new WeakMap, Rs = new WeakMap, Ls = new WeakMap, ps = new WeakMap, vs = new WeakMap, Ys = new WeakMap, Ns = new WeakMap, As = new WeakMap, ww = new WeakMap, Gw = new WeakMap, uw = new WeakMap, nw = new WeakMap, Ew = new WeakMap, Jw = new WeakMap, Kw = new WeakMap, jw = new WeakMap, bw = new WeakMap, ow = new WeakMap, Zw = new WeakMap, kw = new WeakMap, Qw = new WeakMap, Mw = new WeakMap, lw = new WeakMap, Cw = new WeakMap, mw = new WeakMap, gw = new WeakMap, rw = new WeakMap, Dw = new WeakMap, zw = new WeakMap, Ow = new WeakMap, Iw = new WeakMap, ew = new WeakMap, Bw = new WeakMap, Hw = new WeakMap, Tw = new WeakMap, hw = new WeakMap, Sw = new WeakMap, tw = new WeakMap, Rw = new WeakMap, Ww = new WeakMap, Vw = new WeakMap, Lw = new WeakMap, vw = new WeakMap, aw = new WeakMap, Aw = new WeakMap, dw = new WeakMap, wG = new WeakMap, GG = new WeakMap, uG = new WeakMap, nG = new WeakMap, cG = new WeakMap, EG = new WeakMap, JG = new WeakMap, KG = new WeakMap, jG = new WeakMap, bG = new WeakMap, oG = new WeakMap, ZG = new WeakMap, UG = new WeakMap, PG = new WeakMap, xG = new WeakMap, qG = new WeakMap, kG = new WeakMap, QG = new WeakMap, MG = new WeakMap, lG = new WeakMap, CG = new WeakMap, mG = new WeakMap, gG = new WeakMap, rG = new WeakMap, DG = new WeakMap, yG = new WeakMap, FG = new WeakMap, zG = new WeakMap, OG = new WeakMap, IG = new WeakMap, eG = new WeakMap, (() => {
          const ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(hn[Symbol.metadata] ?? null) : void 0;
          BG = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], HG = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], TG = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], hG = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], SG = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], tG = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], RG = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], WG = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], VG = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], LG = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], pG = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], vG = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], YG = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], aG = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], fG = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], NG = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], XG = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], AG = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], dG = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], iG = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], su = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], wu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], Gu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], uu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], nu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], cu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], Eu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], Ju = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], Ku = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], ju = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], bu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], ou = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], Zu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], Uu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], Pu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], xu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], qu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], ku = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], Qu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], Mu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], lu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], Cu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], mu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], gu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], ru = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], Du = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], yu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], Fu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], zu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], Ou = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], Iu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], eu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], Bu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], Hu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], Tu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], hu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], Su = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], tu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], Ru = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], Wu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], Vu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], Lu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], pu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], vu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], Yu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], au = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], fu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], Nu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], Xu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], Au = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], du = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], iu = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], sn = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], wn = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], Gn = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], un = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], nn = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], cn = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], En = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesAndMiscDirty")], Jn = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesAndMiscDirty")], Kn = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], jn = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], bn = [(0, zs.P)()], Zn = [(0, zs.P)()], Un = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Pn = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], xn = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], qn = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], kn = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsLightsDirty")], Qn = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Mn = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsLightsDirty")], Cn = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], mn = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], gn = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], rn = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Dn = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], yn = [(0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Fn = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], zn = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], On = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], In = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], en = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsMiscDirty")], Bn = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsMiscDirty")], Hn = [(0, zs.i)("_markAllSubMeshesAsMiscDirty")], Tn = [(0, zs.P)()], (0, Fs.f)(ss, null, BG, {
            kind: "accessor",
            name: "baseWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseWeight" in ss,
              get: ss => ss.baseWeight,
              set: (ss, ws) => {
                ss.baseWeight = ws
              }
            },
            metadata: ws
          }, tn, Rn), (0, Fs.f)(ss, null, HG, {
            kind: "accessor",
            name: "baseWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseWeightTexture" in ss,
              get: ss => ss.baseWeightTexture,
              set: (ss, ws) => {
                ss.baseWeightTexture = ws
              }
            },
            metadata: ws
          }, Wn, Vn), (0, Fs.f)(ss, null, TG, {
            kind: "accessor",
            name: "baseColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseColor" in ss,
              get: ss => ss.baseColor,
              set: (ss, ws) => {
                ss.baseColor = ws
              }
            },
            metadata: ws
          }, Ln, pn), (0, Fs.f)(ss, null, hG, {
            kind: "accessor",
            name: "baseColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseColorTexture" in ss,
              get: ss => ss.baseColorTexture,
              set: (ss, ws) => {
                ss.baseColorTexture = ws
              }
            },
            metadata: ws
          }, vn, Yn), (0, Fs.f)(ss, null, SG, {
            kind: "accessor",
            name: "baseDiffuseRoughness",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseDiffuseRoughness" in ss,
              get: ss => ss.baseDiffuseRoughness,
              set: (ss, ws) => {
                ss.baseDiffuseRoughness = ws
              }
            },
            metadata: ws
          }, an, fn), (0, Fs.f)(ss, null, tG, {
            kind: "accessor",
            name: "baseDiffuseRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseDiffuseRoughnessTexture" in ss,
              get: ss => ss.baseDiffuseRoughnessTexture,
              set: (ss, ws) => {
                ss.baseDiffuseRoughnessTexture = ws
              }
            },
            metadata: ws
          }, Nn, Xn), (0, Fs.f)(ss, null, RG, {
            kind: "accessor",
            name: "baseMetalness",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseMetalness" in ss,
              get: ss => ss.baseMetalness,
              set: (ss, ws) => {
                ss.baseMetalness = ws
              }
            },
            metadata: ws
          }, An, dn), (0, Fs.f)(ss, null, WG, {
            kind: "accessor",
            name: "baseMetalnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "baseMetalnessTexture" in ss,
              get: ss => ss.baseMetalnessTexture,
              set: (ss, ws) => {
                ss.baseMetalnessTexture = ws
              }
            },
            metadata: ws
          }, sc, wc), (0, Fs.f)(ss, null, VG, {
            kind: "accessor",
            name: "specularWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularWeight" in ss,
              get: ss => ss.specularWeight,
              set: (ss, ws) => {
                ss.specularWeight = ws
              }
            },
            metadata: ws
          }, Gc, uc), (0, Fs.f)(ss, null, LG, {
            kind: "accessor",
            name: "specularWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularWeightTexture" in ss,
              get: ss => ss.specularWeightTexture,
              set: (ss, ws) => {
                ss.specularWeightTexture = ws
              }
            },
            metadata: ws
          }, nc, cc), (0, Fs.f)(ss, null, pG, {
            kind: "accessor",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularColor" in ss,
              get: ss => ss.specularColor,
              set: (ss, ws) => {
                ss.specularColor = ws
              }
            },
            metadata: ws
          }, Ec, Jc), (0, Fs.f)(ss, null, vG, {
            kind: "accessor",
            name: "specularColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularColorTexture" in ss,
              get: ss => ss.specularColorTexture,
              set: (ss, ws) => {
                ss.specularColorTexture = ws
              }
            },
            metadata: ws
          }, Kc, jc), (0, Fs.f)(ss, null, YG, {
            kind: "accessor",
            name: "specularRoughness",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularRoughness" in ss,
              get: ss => ss.specularRoughness,
              set: (ss, ws) => {
                ss.specularRoughness = ws
              }
            },
            metadata: ws
          }, bc, oc), (0, Fs.f)(ss, null, aG, {
            kind: "accessor",
            name: "specularRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularRoughnessTexture" in ss,
              get: ss => ss.specularRoughnessTexture,
              set: (ss, ws) => {
                ss.specularRoughnessTexture = ws
              }
            },
            metadata: ws
          }, Zc, Uc), (0, Fs.f)(ss, null, fG, {
            kind: "accessor",
            name: "specularRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularRoughnessAnisotropy" in ss,
              get: ss => ss.specularRoughnessAnisotropy,
              set: (ss, ws) => {
                ss.specularRoughnessAnisotropy = ws
              }
            },
            metadata: ws
          }, Pc, xc), (0, Fs.f)(ss, null, NG, {
            kind: "accessor",
            name: "specularRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularRoughnessAnisotropyTexture" in ss,
              get: ss => ss.specularRoughnessAnisotropyTexture,
              set: (ss, ws) => {
                ss.specularRoughnessAnisotropyTexture = ws
              }
            },
            metadata: ws
          }, qc, kc), (0, Fs.f)(ss, null, XG, {
            kind: "accessor",
            name: "specularIor",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularIor" in ss,
              get: ss => ss.specularIor,
              set: (ss, ws) => {
                ss.specularIor = ws
              }
            },
            metadata: ws
          }, Qc, Mc), (0, Fs.f)(ss, null, AG, {
            kind: "accessor",
            name: "transmissionWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionWeight" in ss,
              get: ss => ss.transmissionWeight,
              set: (ss, ws) => {
                ss.transmissionWeight = ws
              }
            },
            metadata: ws
          }, lc, Cc), (0, Fs.f)(ss, null, dG, {
            kind: "accessor",
            name: "transmissionWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionWeightTexture" in ss,
              get: ss => ss.transmissionWeightTexture,
              set: (ss, ws) => {
                ss.transmissionWeightTexture = ws
              }
            },
            metadata: ws
          }, mc, gc), (0, Fs.f)(ss, null, iG, {
            kind: "accessor",
            name: "transmissionColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionColor" in ss,
              get: ss => ss.transmissionColor,
              set: (ss, ws) => {
                ss.transmissionColor = ws
              }
            },
            metadata: ws
          }, rc, Dc), (0, Fs.f)(ss, null, su, {
            kind: "accessor",
            name: "transmissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionColorTexture" in ss,
              get: ss => ss.transmissionColorTexture,
              set: (ss, ws) => {
                ss.transmissionColorTexture = ws
              }
            },
            metadata: ws
          }, yc, Fc), (0, Fs.f)(ss, null, wu, {
            kind: "accessor",
            name: "transmissionDepth",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionDepth" in ss,
              get: ss => ss.transmissionDepth,
              set: (ss, ws) => {
                ss.transmissionDepth = ws
              }
            },
            metadata: ws
          }, zc, Oc), (0, Fs.f)(ss, null, Gu, {
            kind: "accessor",
            name: "transmissionDepthTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionDepthTexture" in ss,
              get: ss => ss.transmissionDepthTexture,
              set: (ss, ws) => {
                ss.transmissionDepthTexture = ws
              }
            },
            metadata: ws
          }, Ic, ec), (0, Fs.f)(ss, null, uu, {
            kind: "accessor",
            name: "transmissionScatter",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionScatter" in ss,
              get: ss => ss.transmissionScatter,
              set: (ss, ws) => {
                ss.transmissionScatter = ws
              }
            },
            metadata: ws
          }, Bc, Hc), (0, Fs.f)(ss, null, nu, {
            kind: "accessor",
            name: "transmissionScatterTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionScatterTexture" in ss,
              get: ss => ss.transmissionScatterTexture,
              set: (ss, ws) => {
                ss.transmissionScatterTexture = ws
              }
            },
            metadata: ws
          }, Tc, hc), (0, Fs.f)(ss, null, cu, {
            kind: "accessor",
            name: "transmissionScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionScatterAnisotropy" in ss,
              get: ss => ss.transmissionScatterAnisotropy,
              set: (ss, ws) => {
                ss.transmissionScatterAnisotropy = ws
              }
            },
            metadata: ws
          }, Sc, tc), (0, Fs.f)(ss, null, Eu, {
            kind: "accessor",
            name: "transmissionDispersionScale",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionDispersionScale" in ss,
              get: ss => ss.transmissionDispersionScale,
              set: (ss, ws) => {
                ss.transmissionDispersionScale = ws
              }
            },
            metadata: ws
          }, Rc, Wc), (0, Fs.f)(ss, null, Ju, {
            kind: "accessor",
            name: "transmissionDispersionScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionDispersionScaleTexture" in ss,
              get: ss => ss.transmissionDispersionScaleTexture,
              set: (ss, ws) => {
                ss.transmissionDispersionScaleTexture = ws
              }
            },
            metadata: ws
          }, Vc, Lc), (0, Fs.f)(ss, null, Ku, {
            kind: "accessor",
            name: "transmissionDispersionAbbeNumber",
            static: !1,
            private: !1,
            access: {
              has: ss => "transmissionDispersionAbbeNumber" in ss,
              get: ss => ss.transmissionDispersionAbbeNumber,
              set: (ss, ws) => {
                ss.transmissionDispersionAbbeNumber = ws
              }
            },
            metadata: ws
          }, pc, vc), (0, Fs.f)(ss, null, ju, {
            kind: "accessor",
            name: "subsurfaceWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceWeight" in ss,
              get: ss => ss.subsurfaceWeight,
              set: (ss, ws) => {
                ss.subsurfaceWeight = ws
              }
            },
            metadata: ws
          }, Yc, ac), (0, Fs.f)(ss, null, bu, {
            kind: "accessor",
            name: "subsurfaceWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceWeightTexture" in ss,
              get: ss => ss.subsurfaceWeightTexture,
              set: (ss, ws) => {
                ss.subsurfaceWeightTexture = ws
              }
            },
            metadata: ws
          }, fc, Nc), (0, Fs.f)(ss, null, ou, {
            kind: "accessor",
            name: "subsurfaceColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceColor" in ss,
              get: ss => ss.subsurfaceColor,
              set: (ss, ws) => {
                ss.subsurfaceColor = ws
              }
            },
            metadata: ws
          }, Xc, Ac), (0, Fs.f)(ss, null, Zu, {
            kind: "accessor",
            name: "subsurfaceColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceColorTexture" in ss,
              get: ss => ss.subsurfaceColorTexture,
              set: (ss, ws) => {
                ss.subsurfaceColorTexture = ws
              }
            },
            metadata: ws
          }, dc, ic), (0, Fs.f)(ss, null, Uu, {
            kind: "accessor",
            name: "subsurfaceRadius",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceRadius" in ss,
              get: ss => ss.subsurfaceRadius,
              set: (ss, ws) => {
                ss.subsurfaceRadius = ws
              }
            },
            metadata: ws
          }, sE, wE), (0, Fs.f)(ss, null, Pu, {
            kind: "accessor",
            name: "subsurfaceRadiusScale",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceRadiusScale" in ss,
              get: ss => ss.subsurfaceRadiusScale,
              set: (ss, ws) => {
                ss.subsurfaceRadiusScale = ws
              }
            },
            metadata: ws
          }, GE, uE), (0, Fs.f)(ss, null, xu, {
            kind: "accessor",
            name: "subsurfaceRadiusScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceRadiusScaleTexture" in ss,
              get: ss => ss.subsurfaceRadiusScaleTexture,
              set: (ss, ws) => {
                ss.subsurfaceRadiusScaleTexture = ws
              }
            },
            metadata: ws
          }, nE, cE), (0, Fs.f)(ss, null, qu, {
            kind: "accessor",
            name: "subsurfaceScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: ss => "subsurfaceScatterAnisotropy" in ss,
              get: ss => ss.subsurfaceScatterAnisotropy,
              set: (ss, ws) => {
                ss.subsurfaceScatterAnisotropy = ws
              }
            },
            metadata: ws
          }, EE, JE), (0, Fs.f)(ss, null, ku, {
            kind: "accessor",
            name: "coatWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatWeight" in ss,
              get: ss => ss.coatWeight,
              set: (ss, ws) => {
                ss.coatWeight = ws
              }
            },
            metadata: ws
          }, KE, jE), (0, Fs.f)(ss, null, Qu, {
            kind: "accessor",
            name: "coatWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatWeightTexture" in ss,
              get: ss => ss.coatWeightTexture,
              set: (ss, ws) => {
                ss.coatWeightTexture = ws
              }
            },
            metadata: ws
          }, bE, oE), (0, Fs.f)(ss, null, Mu, {
            kind: "accessor",
            name: "coatColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatColor" in ss,
              get: ss => ss.coatColor,
              set: (ss, ws) => {
                ss.coatColor = ws
              }
            },
            metadata: ws
          }, ZE, UE), (0, Fs.f)(ss, null, lu, {
            kind: "accessor",
            name: "coatColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatColorTexture" in ss,
              get: ss => ss.coatColorTexture,
              set: (ss, ws) => {
                ss.coatColorTexture = ws
              }
            },
            metadata: ws
          }, PE, xE), (0, Fs.f)(ss, null, Cu, {
            kind: "accessor",
            name: "coatRoughness",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatRoughness" in ss,
              get: ss => ss.coatRoughness,
              set: (ss, ws) => {
                ss.coatRoughness = ws
              }
            },
            metadata: ws
          }, qE, kE), (0, Fs.f)(ss, null, mu, {
            kind: "accessor",
            name: "coatRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatRoughnessTexture" in ss,
              get: ss => ss.coatRoughnessTexture,
              set: (ss, ws) => {
                ss.coatRoughnessTexture = ws
              }
            },
            metadata: ws
          }, QE, ME), (0, Fs.f)(ss, null, gu, {
            kind: "accessor",
            name: "coatRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatRoughnessAnisotropy" in ss,
              get: ss => ss.coatRoughnessAnisotropy,
              set: (ss, ws) => {
                ss.coatRoughnessAnisotropy = ws
              }
            },
            metadata: ws
          }, lE, CE), (0, Fs.f)(ss, null, ru, {
            kind: "accessor",
            name: "coatRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatRoughnessAnisotropyTexture" in ss,
              get: ss => ss.coatRoughnessAnisotropyTexture,
              set: (ss, ws) => {
                ss.coatRoughnessAnisotropyTexture = ws
              }
            },
            metadata: ws
          }, mE, gE), (0, Fs.f)(ss, null, Du, {
            kind: "accessor",
            name: "coatIor",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatIor" in ss,
              get: ss => ss.coatIor,
              set: (ss, ws) => {
                ss.coatIor = ws
              }
            },
            metadata: ws
          }, rE, DE), (0, Fs.f)(ss, null, yu, {
            kind: "accessor",
            name: "coatDarkening",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatDarkening" in ss,
              get: ss => ss.coatDarkening,
              set: (ss, ws) => {
                ss.coatDarkening = ws
              }
            },
            metadata: ws
          }, yE, FE), (0, Fs.f)(ss, null, Fu, {
            kind: "accessor",
            name: "coatDarkeningTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "coatDarkeningTexture" in ss,
              get: ss => ss.coatDarkeningTexture,
              set: (ss, ws) => {
                ss.coatDarkeningTexture = ws
              }
            },
            metadata: ws
          }, zE, OE), (0, Fs.f)(ss, null, zu, {
            kind: "accessor",
            name: "fuzzWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "fuzzWeight" in ss,
              get: ss => ss.fuzzWeight,
              set: (ss, ws) => {
                ss.fuzzWeight = ws
              }
            },
            metadata: ws
          }, IE, eE), (0, Fs.f)(ss, null, Ou, {
            kind: "accessor",
            name: "fuzzWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "fuzzWeightTexture" in ss,
              get: ss => ss.fuzzWeightTexture,
              set: (ss, ws) => {
                ss.fuzzWeightTexture = ws
              }
            },
            metadata: ws
          }, BE, HE), (0, Fs.f)(ss, null, Iu, {
            kind: "accessor",
            name: "fuzzColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "fuzzColor" in ss,
              get: ss => ss.fuzzColor,
              set: (ss, ws) => {
                ss.fuzzColor = ws
              }
            },
            metadata: ws
          }, TE, hE), (0, Fs.f)(ss, null, eu, {
            kind: "accessor",
            name: "fuzzColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "fuzzColorTexture" in ss,
              get: ss => ss.fuzzColorTexture,
              set: (ss, ws) => {
                ss.fuzzColorTexture = ws
              }
            },
            metadata: ws
          }, SE, tE), (0, Fs.f)(ss, null, Bu, {
            kind: "accessor",
            name: "fuzzRoughness",
            static: !1,
            private: !1,
            access: {
              has: ss => "fuzzRoughness" in ss,
              get: ss => ss.fuzzRoughness,
              set: (ss, ws) => {
                ss.fuzzRoughness = ws
              }
            },
            metadata: ws
          }, RE, WE), (0, Fs.f)(ss, null, Hu, {
            kind: "accessor",
            name: "fuzzRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "fuzzRoughnessTexture" in ss,
              get: ss => ss.fuzzRoughnessTexture,
              set: (ss, ws) => {
                ss.fuzzRoughnessTexture = ws
              }
            },
            metadata: ws
          }, VE, LE), (0, Fs.f)(ss, null, Tu, {
            kind: "accessor",
            name: "geometryThinWalled",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryThinWalled" in ss,
              get: ss => ss.geometryThinWalled,
              set: (ss, ws) => {
                ss.geometryThinWalled = ws
              }
            },
            metadata: ws
          }, pE, vE), (0, Fs.f)(ss, null, hu, {
            kind: "accessor",
            name: "geometryNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryNormalTexture" in ss,
              get: ss => ss.geometryNormalTexture,
              set: (ss, ws) => {
                ss.geometryNormalTexture = ws
              }
            },
            metadata: ws
          }, YE, aE), (0, Fs.f)(ss, null, Su, {
            kind: "accessor",
            name: "geometryTangent",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryTangent" in ss,
              get: ss => ss.geometryTangent,
              set: (ss, ws) => {
                ss.geometryTangent = ws
              }
            },
            metadata: ws
          }, fE, NE), (0, Fs.f)(ss, null, tu, {
            kind: "accessor",
            name: "geometryTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryTangentTexture" in ss,
              get: ss => ss.geometryTangentTexture,
              set: (ss, ws) => {
                ss.geometryTangentTexture = ws
              }
            },
            metadata: ws
          }, XE, AE), (0, Fs.f)(ss, null, Ru, {
            kind: "accessor",
            name: "geometryCoatNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryCoatNormalTexture" in ss,
              get: ss => ss.geometryCoatNormalTexture,
              set: (ss, ws) => {
                ss.geometryCoatNormalTexture = ws
              }
            },
            metadata: ws
          }, dE, iE), (0, Fs.f)(ss, null, Wu, {
            kind: "accessor",
            name: "geometryCoatTangent",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryCoatTangent" in ss,
              get: ss => ss.geometryCoatTangent,
              set: (ss, ws) => {
                ss.geometryCoatTangent = ws
              }
            },
            metadata: ws
          }, sJ, wJ), (0, Fs.f)(ss, null, Vu, {
            kind: "accessor",
            name: "geometryCoatTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryCoatTangentTexture" in ss,
              get: ss => ss.geometryCoatTangentTexture,
              set: (ss, ws) => {
                ss.geometryCoatTangentTexture = ws
              }
            },
            metadata: ws
          }, GJ, uJ), (0, Fs.f)(ss, null, Lu, {
            kind: "accessor",
            name: "geometryOpacity",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryOpacity" in ss,
              get: ss => ss.geometryOpacity,
              set: (ss, ws) => {
                ss.geometryOpacity = ws
              }
            },
            metadata: ws
          }, nJ, cJ), (0, Fs.f)(ss, null, pu, {
            kind: "accessor",
            name: "geometryOpacityTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryOpacityTexture" in ss,
              get: ss => ss.geometryOpacityTexture,
              set: (ss, ws) => {
                ss.geometryOpacityTexture = ws
              }
            },
            metadata: ws
          }, EJ, JJ), (0, Fs.f)(ss, null, vu, {
            kind: "accessor",
            name: "geometryThickness",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryThickness" in ss,
              get: ss => ss.geometryThickness,
              set: (ss, ws) => {
                ss.geometryThickness = ws
              }
            },
            metadata: ws
          }, KJ, jJ), (0, Fs.f)(ss, null, Yu, {
            kind: "accessor",
            name: "geometryThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "geometryThicknessTexture" in ss,
              get: ss => ss.geometryThicknessTexture,
              set: (ss, ws) => {
                ss.geometryThicknessTexture = ws
              }
            },
            metadata: ws
          }, bJ, oJ), (0, Fs.f)(ss, null, au, {
            kind: "accessor",
            name: "emissionLuminance",
            static: !1,
            private: !1,
            access: {
              has: ss => "emissionLuminance" in ss,
              get: ss => ss.emissionLuminance,
              set: (ss, ws) => {
                ss.emissionLuminance = ws
              }
            },
            metadata: ws
          }, ZJ, UJ), (0, Fs.f)(ss, null, fu, {
            kind: "accessor",
            name: "emissionColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "emissionColor" in ss,
              get: ss => ss.emissionColor,
              set: (ss, ws) => {
                ss.emissionColor = ws
              }
            },
            metadata: ws
          }, PJ, xJ), (0, Fs.f)(ss, null, Nu, {
            kind: "accessor",
            name: "emissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "emissionColorTexture" in ss,
              get: ss => ss.emissionColorTexture,
              set: (ss, ws) => {
                ss.emissionColorTexture = ws
              }
            },
            metadata: ws
          }, qJ, kJ), (0, Fs.f)(ss, null, Xu, {
            kind: "accessor",
            name: "thinFilmWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "thinFilmWeight" in ss,
              get: ss => ss.thinFilmWeight,
              set: (ss, ws) => {
                ss.thinFilmWeight = ws
              }
            },
            metadata: ws
          }, QJ, MJ), (0, Fs.f)(ss, null, Au, {
            kind: "accessor",
            name: "thinFilmWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "thinFilmWeightTexture" in ss,
              get: ss => ss.thinFilmWeightTexture,
              set: (ss, ws) => {
                ss.thinFilmWeightTexture = ws
              }
            },
            metadata: ws
          }, lJ, CJ), (0, Fs.f)(ss, null, du, {
            kind: "accessor",
            name: "thinFilmThickness",
            static: !1,
            private: !1,
            access: {
              has: ss => "thinFilmThickness" in ss,
              get: ss => ss.thinFilmThickness,
              set: (ss, ws) => {
                ss.thinFilmThickness = ws
              }
            },
            metadata: ws
          }, mJ, gJ), (0, Fs.f)(ss, null, iu, {
            kind: "accessor",
            name: "thinFilmThicknessMin",
            static: !1,
            private: !1,
            access: {
              has: ss => "thinFilmThicknessMin" in ss,
              get: ss => ss.thinFilmThicknessMin,
              set: (ss, ws) => {
                ss.thinFilmThicknessMin = ws
              }
            },
            metadata: ws
          }, rJ, DJ), (0, Fs.f)(ss, null, sn, {
            kind: "accessor",
            name: "thinFilmThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "thinFilmThicknessTexture" in ss,
              get: ss => ss.thinFilmThicknessTexture,
              set: (ss, ws) => {
                ss.thinFilmThicknessTexture = ws
              }
            },
            metadata: ws
          }, yJ, FJ), (0, Fs.f)(ss, null, wn, {
            kind: "accessor",
            name: "thinFilmIor",
            static: !1,
            private: !1,
            access: {
              has: ss => "thinFilmIor" in ss,
              get: ss => ss.thinFilmIor,
              set: (ss, ws) => {
                ss.thinFilmIor = ws
              }
            },
            metadata: ws
          }, zJ, OJ), (0, Fs.f)(ss, null, Gn, {
            kind: "accessor",
            name: "ambientOcclusionTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "ambientOcclusionTexture" in ss,
              get: ss => ss.ambientOcclusionTexture,
              set: (ss, ws) => {
                ss.ambientOcclusionTexture = ws
              }
            },
            metadata: ws
          }, IJ, eJ), (0, Fs.f)(ss, null, un, {
            kind: "accessor",
            name: "directIntensity",
            static: !1,
            private: !1,
            access: {
              has: ss => "directIntensity" in ss,
              get: ss => ss.directIntensity,
              set: (ss, ws) => {
                ss.directIntensity = ws
              }
            },
            metadata: ws
          }, BJ, HJ), (0, Fs.f)(ss, null, nn, {
            kind: "accessor",
            name: "environmentIntensity",
            static: !1,
            private: !1,
            access: {
              has: ss => "environmentIntensity" in ss,
              get: ss => ss.environmentIntensity,
              set: (ss, ws) => {
                ss.environmentIntensity = ws
              }
            },
            metadata: ws
          }, TJ, hJ), (0, Fs.f)(ss, null, cn, {
            kind: "accessor",
            name: "useSpecularWeightFromTextureAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "useSpecularWeightFromTextureAlpha" in ss,
              get: ss => ss.useSpecularWeightFromTextureAlpha,
              set: (ss, ws) => {
                ss.useSpecularWeightFromTextureAlpha = ws
              }
            },
            metadata: ws
          }, SJ, tJ), (0, Fs.f)(ss, null, En, {
            kind: "accessor",
            name: "forceAlphaTest",
            static: !1,
            private: !1,
            access: {
              has: ss => "forceAlphaTest" in ss,
              get: ss => ss.forceAlphaTest,
              set: (ss, ws) => {
                ss.forceAlphaTest = ws
              }
            },
            metadata: ws
          }, RJ, WJ), (0, Fs.f)(ss, null, Jn, {
            kind: "accessor",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: ss => "alphaCutOff" in ss,
              get: ss => ss.alphaCutOff,
              set: (ss, ws) => {
                ss.alphaCutOff = ws
              }
            },
            metadata: ws
          }, VJ, LJ), (0, Fs.f)(ss, null, Kn, {
            kind: "accessor",
            name: "useAmbientOcclusionFromMetallicTextureRed",
            static: !1,
            private: !1,
            access: {
              has: ss => "useAmbientOcclusionFromMetallicTextureRed" in ss,
              get: ss => ss.useAmbientOcclusionFromMetallicTextureRed,
              set: (ss, ws) => {
                ss.useAmbientOcclusionFromMetallicTextureRed = ws
              }
            },
            metadata: ws
          }, pJ, vJ), (0, Fs.f)(ss, null, jn, {
            kind: "accessor",
            name: "useAmbientInGrayScale",
            static: !1,
            private: !1,
            access: {
              has: ss => "useAmbientInGrayScale" in ss,
              get: ss => ss.useAmbientInGrayScale,
              set: (ss, ws) => {
                ss.useAmbientInGrayScale = ws
              }
            },
            metadata: ws
          }, YJ, aJ), (0, Fs.f)(ss, null, bn, {
            kind: "getter",
            name: "usePhysicalLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: ss => "usePhysicalLightFalloff" in ss,
              get: ss => ss.usePhysicalLightFalloff
            },
            metadata: ws
          }, null, Sn), (0, Fs.f)(ss, null, Zn, {
            kind: "getter",
            name: "useGLTFLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: ss => "useGLTFLightFalloff" in ss,
              get: ss => ss.useGLTFLightFalloff
            },
            metadata: ws
          }, null, Sn), (0, Fs.f)(ss, null, Un, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: ss => "useObjectSpaceNormalMap" in ss,
              get: ss => ss.useObjectSpaceNormalMap,
              set: (ss, ws) => {
                ss.useObjectSpaceNormalMap = ws
              }
            },
            metadata: ws
          }, fJ, NJ), (0, Fs.f)(ss, null, Pn, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: ss => "useParallax" in ss,
              get: ss => ss.useParallax,
              set: (ss, ws) => {
                ss.useParallax = ws
              }
            },
            metadata: ws
          }, XJ, AJ), (0, Fs.f)(ss, null, xn, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ss => "useParallaxOcclusion" in ss,
              get: ss => ss.useParallaxOcclusion,
              set: (ss, ws) => {
                ss.useParallaxOcclusion = ws
              }
            },
            metadata: ws
          }, dJ, iJ), (0, Fs.f)(ss, null, qn, {
            kind: "accessor",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: ss => "parallaxScaleBias" in ss,
              get: ss => ss.parallaxScaleBias,
              set: (ss, ws) => {
                ss.parallaxScaleBias = ws
              }
            },
            metadata: ws
          }, sK, wK), (0, Fs.f)(ss, null, kn, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: ss => "disableLighting" in ss,
              get: ss => ss.disableLighting,
              set: (ss, ws) => {
                ss.disableLighting = ws
              }
            },
            metadata: ws
          }, GK, uK), (0, Fs.f)(ss, null, Qn, {
            kind: "accessor",
            name: "forceIrradianceInFragment",
            static: !1,
            private: !1,
            access: {
              has: ss => "forceIrradianceInFragment" in ss,
              get: ss => ss.forceIrradianceInFragment,
              set: (ss, ws) => {
                ss.forceIrradianceInFragment = ws
              }
            },
            metadata: ws
          }, nK, cK), (0, Fs.f)(ss, null, Mn, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: ss => "maxSimultaneousLights" in ss,
              get: ss => ss.maxSimultaneousLights,
              set: (ss, ws) => {
                ss.maxSimultaneousLights = ws
              }
            },
            metadata: ws
          }, EK, JK), (0, Fs.f)(ss, null, Cn, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: ss => "invertNormalMapX" in ss,
              get: ss => ss.invertNormalMapX,
              set: (ss, ws) => {
                ss.invertNormalMapX = ws
              }
            },
            metadata: ws
          }, KK, jK), (0, Fs.f)(ss, null, mn, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: ss => "invertNormalMapY" in ss,
              get: ss => ss.invertNormalMapY,
              set: (ss, ws) => {
                ss.invertNormalMapY = ws
              }
            },
            metadata: ws
          }, bK, oK), (0, Fs.f)(ss, null, gn, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: ss => "twoSidedLighting" in ss,
              get: ss => ss.twoSidedLighting,
              set: (ss, ws) => {
                ss.twoSidedLighting = ws
              }
            },
            metadata: ws
          }, ZK, UK), (0, Fs.f)(ss, null, rn, {
            kind: "accessor",
            name: "useAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: ss => "useAlphaFresnel" in ss,
              get: ss => ss.useAlphaFresnel,
              set: (ss, ws) => {
                ss.useAlphaFresnel = ws
              }
            },
            metadata: ws
          }, PK, xK), (0, Fs.f)(ss, null, Dn, {
            kind: "accessor",
            name: "useLinearAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: ss => "useLinearAlphaFresnel" in ss,
              get: ss => ss.useLinearAlphaFresnel,
              set: (ss, ws) => {
                ss.useLinearAlphaFresnel = ws
              }
            },
            metadata: ws
          }, qK, kK), (0, Fs.f)(ss, null, yn, {
            kind: "accessor",
            name: "environmentBRDFTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "environmentBRDFTexture" in ss,
              get: ss => ss.environmentBRDFTexture,
              set: (ss, ws) => {
                ss.environmentBRDFTexture = ws
              }
            },
            metadata: ws
          }, QK, MK), (0, Fs.f)(ss, null, Fn, {
            kind: "accessor",
            name: "forceNormalForward",
            static: !1,
            private: !1,
            access: {
              has: ss => "forceNormalForward" in ss,
              get: ss => ss.forceNormalForward,
              set: (ss, ws) => {
                ss.forceNormalForward = ws
              }
            },
            metadata: ws
          }, lK, CK), (0, Fs.f)(ss, null, zn, {
            kind: "accessor",
            name: "enableSpecularAntiAliasing",
            static: !1,
            private: !1,
            access: {
              has: ss => "enableSpecularAntiAliasing" in ss,
              get: ss => ss.enableSpecularAntiAliasing,
              set: (ss, ws) => {
                ss.enableSpecularAntiAliasing = ws
              }
            },
            metadata: ws
          }, mK, gK), (0, Fs.f)(ss, null, On, {
            kind: "accessor",
            name: "useHorizonOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ss => "useHorizonOcclusion" in ss,
              get: ss => ss.useHorizonOcclusion,
              set: (ss, ws) => {
                ss.useHorizonOcclusion = ws
              }
            },
            metadata: ws
          }, rK, DK), (0, Fs.f)(ss, null, In, {
            kind: "accessor",
            name: "useRadianceOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ss => "useRadianceOcclusion" in ss,
              get: ss => ss.useRadianceOcclusion,
              set: (ss, ws) => {
                ss.useRadianceOcclusion = ws
              }
            },
            metadata: ws
          }, yK, FK), (0, Fs.f)(ss, null, en, {
            kind: "accessor",
            name: "unlit",
            static: !1,
            private: !1,
            access: {
              has: ss => "unlit" in ss,
              get: ss => ss.unlit,
              set: (ss, ws) => {
                ss.unlit = ws
              }
            },
            metadata: ws
          }, zK, OK), (0, Fs.f)(ss, null, Bn, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: ss => "applyDecalMapAfterDetailMap" in ss,
              get: ss => ss.applyDecalMapAfterDetailMap,
              set: (ss, ws) => {
                ss.applyDecalMapAfterDetailMap = ws
              }
            },
            metadata: ws
          }, IK, eK), (0, Fs.f)(ss, null, Hn, {
            kind: "accessor",
            name: "debugMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "debugMode" in ss,
              get: ss => ss.debugMode,
              set: (ss, ws) => {
                ss.debugMode = ws
              }
            },
            metadata: ws
          }, BK, HK), (0, Fs.f)(ss, null, Tn, {
            kind: "getter",
            name: "transparencyMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "transparencyMode" in ss,
              get: ss => ss.transparencyMode
            },
            metadata: ws
          }, null, Sn), ws && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ws
          })
        })(), ss.SSS_QUALITY_LOW = 0, ss.SSS_QUALITY_MEDIUM = 1, ss.SSS_QUALITY_HIGH = 2, ss._noiseTextures = {}, ss.ForceGLSL = !1, ss._ShaderLoader = new xw.e((() => [Promise.all([Gs.e(683), Gs.e(747)]).then((() => Gs(68704))), Promise.all([Gs.e(688), Gs.e(684), Gs.e(746), Gs.e(751)]).then((() => Gs(68718)))]), (() => [Promise.all([Gs.e(702), Gs.e(704), Gs.e(750)]).then((() => Gs(68755))), Promise.all([Gs.e(702), Gs.e(705), Gs.e(749), Gs.e(752)]).then((() => Gs(68769)))])), ss
      })(),
      GG = !1;
    GG || (GG = !0, (0, Xs.e)(), (0, vw.c)("BABYLON.OpenPBRMaterial", wG));
    var uG = Gs(41119);
    class nG {
      constructor(ss) {
        this.name = Sw.d.NAME_PROCEDURALTEXTURE, this.Zq = ss
      }
      register() {
        this.Zq._beforeClearStage.registerStep(Sw.d.STEP_BEFORECLEAR_PROCEDURALTEXTURE, this, this._beforeClear)
      }
      rebuild() {}
      dispose() {}
      _beforeClear() {
        if (this.Zq.proceduralTexturesEnabled) {
          Fw.h.StartPerformanceCounter("Procedural textures", this.Zq.proceduralTextures.length > 0);
          for (let ss = 0; ss < this.Zq.proceduralTextures.length; ss++) {
            const ws = this.Zq.proceduralTextures[ss];
            ws._shouldRender() && ws.render()
          }
          Fw.h.EndPerformanceCounter("Procedural textures", this.Zq.proceduralTextures.length > 0)
        }
      }
    }
    var cG = Gs(44823);
    let EG = (() => {
      var ss;
      let ws, us, ns, Es, Ks, bs = es.d,
        os = [],
        Zs = [],
        Us = [],
        Ps = [],
        xs = [],
        qs = [],
        Qs = [],
        Ms = [],
        ls = [];
      return ss = class extends bs {
        get shaderLanguage() {
          return this._shaderLanguage
        }
        constructor(ss, ws, Gs, us) {
          let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            cs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            Es = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
            Ks = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          super(null, us, !cs), this.isEnabled = ((0, Fs.g)(this, os), (0, Fs.g)(this, Zs, !0)), this.autoClear = ((0, Fs.g)(this, Us), (0, Fs.g)(this, Ps, !0)), this.onGenerated = (0, Fs.g)(this, xs), this.onGeneratedObservable = new uG.b, this.onBeforeGenerationObservable = new uG.b, this.nodeMaterialSource = null, this.defines = "", this._generateMipMaps = (0, Fs.g)(this, qs, void 0), this._drawWrapper = (0, Fs.g)(this, Qs), this._textures = {}, this._size = (0, Fs.g)(this, Ms, void 0), this._textureType = (0, Fs.g)(this, ls), this._currentRefreshId = -1, this._frameId = -1, this._refreshRate = 1, this._vertexBuffers = {}, this._uniforms = new Array, this._samplers = new Array, this._floats = {}, this._ints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors4 = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._matrices = {}, this._fallbackTextureUsed = !1, this._cachedDefines = null, this._contentUpdateId = -1, this._rtWrapper = null, null === ns || ns instanceof es.d ? (this._options = {}, this._fallbackTexture = ns) : (this._options = ns, this._fallbackTexture = ns.fallbackTexture ?? null), this._shaderLanguage = this._options.shaderLanguage ?? 0;
          let bs = (us = this.RY() || ks.c.LastCreatedScene)._getComponent(Sw.d.NAME_PROCEDURALTEXTURE);
          bs || (bs = new nG(us), us.YEs(bs)), this._options.skipSceneRegistration || us.proceduralTextures.push(this), this._fullEngine = us.NP(), this.name = ss, this.isRenderTarget = !0, this._size = ws, this._textureType = Ks, this._generateMipMaps = cs, this._drawWrapper = new cG.e(this._fullEngine), this.setFragment(Gs);
          const Cs = this._createRtWrapper(Es, ws, cs, Ks);
          this._texture = Cs.texture;
          const ms = [];
          ms.push(1, 1), ms.push(-1, 1), ms.push(-1, -1), ms.push(1, -1), this._vertexBuffers[Vs.h.PositionKind] = new Vs.h(this._fullEngine, ms, Vs.h.PositionKind, !1, !1, 2), this._createIndexBuffer()
        }
        _createRtWrapper(ss, ws, Gs, us) {
          return ss ? (this._rtWrapper = this._fullEngine.createRenderTargetCubeTexture(ws, {
            generateMipMaps: Gs,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: us,
            ...this._options
          }), this.setFloat("face", 0)) : (this._rtWrapper = this._fullEngine.createRenderTargetTexture(ws, {
            generateMipMaps: Gs,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: us,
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
            ws = [];
          ws.push(0), ws.push(1), ws.push(2), ws.push(0), ws.push(2), ws.push(3), this._indexBuffer = ss.createIndexBuffer(ws)
        }
        _rebuild() {
          const ss = this._vertexBuffers[Vs.h.PositionKind];
          ss && ss._rebuild(), this._createIndexBuffer(), this.refreshRate === zw.b.REFRESHRATE_RENDER_ONCE && (this.refreshRate = zw.b.REFRESHRATE_RENDER_ONCE)
        }
        reset() {
          this._drawWrapper.effect?.dispose(), this._drawWrapper.effect = null, this._cachedDefines = null
        }
        _getDefines() {
          return this.defines
        }
        executeWhenReady(ss) {
          if (this.isReady()) return void ss(this);
          const ws = this.getEffect();
          ws && ws.executeWhenCompiled((() => {
            ss(this)
          }))
        }
        isReady() {
          const ss = this._fullEngine;
          if (this.nodeMaterialSource) return this._drawWrapper.effect?.isReady() ?? !1;
          if (!this._fragment) return !1;
          if (this._fallbackTextureUsed) return !0;
          if (!this._texture) return !1;
          const ws = this._getDefines();
          if (this._drawWrapper.effect && ws === this._cachedDefines && this._drawWrapper.effect.isReady()) return !0;
          const us = {
            vertex: "procedural",
            fragmentElement: this._fragment.fragmentElement,
            fragmentSource: this._fragment.fragmentSource,
            fragment: "string" === typeof this._fragment ? this._fragment : void 0
          };
          return this._cachedDefines !== ws && (this._cachedDefines = ws, this._drawWrapper.effect = ss.createEffect(us, [Vs.h.PositionKind], this._uniforms, this._samplers, ws, void 0, void 0, (() => {
            this._rtWrapper?.dispose(), this._rtWrapper = this._texture = null, this._fallbackTexture && (this._texture = this._fallbackTexture._texture, this._texture && this._texture.incrementReferences()), this._fallbackTextureUsed = !0
          }), void 0, this._shaderLanguage, (async () => {
            this._options.extraInitializationsAsync ? 1 === this.shaderLanguage ? await Promise.all([Gs.e(755).then((() => Gs(68832))), this._options.extraInitializationsAsync()]) : await Promise.all([Gs.e(756).then((() => Gs(68835))), this._options.extraInitializationsAsync()]) : 1 === this.shaderLanguage ? await Gs.e(755).then((() => Gs(68832))) : await Gs.e(756).then((() => Gs(68835)))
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
        resize(ss, ws) {
          if (this._fallbackTextureUsed || !this._rtWrapper || !this._texture) return;
          const Gs = this._texture.isCube;
          this._rtWrapper.dispose();
          const us = this._createRtWrapper(Gs, ss, ws, this._textureType);
          this._texture = us.texture, this._size = ss, this._generateMipMaps = ws
        }
        _checkUniform(ss) {
          -1 === this._uniforms.indexOf(ss) && this._uniforms.push(ss)
        }
        setTexture(ss, ws) {
          return -1 === this._samplers.indexOf(ss) && this._samplers.push(ss), this._textures[ss] = ws, this
        }
        setFloat(ss, ws) {
          return this._checkUniform(ss), this._floats[ss] = ws, this
        }
        setInt(ss, ws) {
          return this._checkUniform(ss), this._ints[ss] = ws, this
        }
        setFloats(ss, ws) {
          return this._checkUniform(ss), this._floatsArrays[ss] = ws, this
        }
        setColor3(ss, ws) {
          return this._checkUniform(ss), this._colors3[ss] = ws, this
        }
        setColor4(ss, ws) {
          return this._checkUniform(ss), this._colors4[ss] = ws, this
        }
        setVector2(ss, ws) {
          return this._checkUniform(ss), this._vectors2[ss] = ws, this
        }
        setVector3(ss, ws) {
          return this._checkUniform(ss), this._vectors3[ss] = ws, this
        }
        setVector4(ss, ws) {
          return this._checkUniform(ss), this._vectors4[ss] = ws, this
        }
        setMatrix(ss, ws) {
          return this._checkUniform(ss), this._matrices[ss] = ws, this
        }
        render(ss) {
          const ws = this.RY();
          if (!ws) return;
          const Gs = this._fullEngine;
          if (Gs.enableEffect(this._drawWrapper), this.onBeforeGenerationObservable.notifyObservers(this), Gs.setState(!1), !this.nodeMaterialSource) {
            for (const ss in this._textures) this._drawWrapper.effect.setTexture(ss, this._textures[ss]);
            for (const ss in this._ints) this._drawWrapper.effect.setInt(ss, this._ints[ss]);
            for (const ss in this._floats) this._drawWrapper.effect.setFloat(ss, this._floats[ss]);
            for (const ss in this._floatsArrays) this._drawWrapper.effect.setArray(ss, this._floatsArrays[ss]);
            for (const ss in this._colors3) this._drawWrapper.effect.setColor3(ss, this._colors3[ss]);
            for (const ss in this._colors4) {
              const ws = this._colors4[ss];
              this._drawWrapper.effect.setFloat4(ss, ws.r, ws.g, ws.b, ws.a)
            }
            for (const ss in this._vectors2) this._drawWrapper.effect.setVector2(ss, this._vectors2[ss]);
            for (const ss in this._vectors3) this._drawWrapper.effect.setVector3(ss, this._vectors3[ss]);
            for (const ss in this._vectors4) this._drawWrapper.effect.setVector4(ss, this._vectors4[ss]);
            for (const ss in this._matrices) this._drawWrapper.effect.setMatrix(ss, this._matrices[ss])
          }
          if (!this._texture || !this._rtWrapper) return;
          Gs._enableGPUDebugMarkers && Gs._debugPushGroup?.(`procedural texture generation for ${this.name}`);
          const us = Gs.currentViewport;
          if (this.isCube)
            for (let ns = 0; ns < 6; ns++) Gs.bindFramebuffer(this._rtWrapper, ns, void 0, void 0, !0), Gs.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._drawWrapper.effect.setFloat("face", ns), this.autoClear && Gs.clear(ws.clearColor, !0, !1, !1), Gs.drawElementsType(cs.b.TriangleFillMode, 0, 6), Gs.unBindFramebuffer(this._rtWrapper, !0);
          else {
            let ss = 1;
            this._rtWrapper.is3D ? ss = this._rtWrapper.depth : this._rtWrapper.is2DArray && (ss = this._rtWrapper.layers);
            for (let us = 0; us < ss; us++) {
              if (Gs.bindFramebuffer(this._rtWrapper, 0, void 0, void 0, !0, 0, us), Gs.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._rtWrapper.is3D || this._rtWrapper.is2DArray) {
                this._drawWrapper.effect?.setFloat("layer", 1 !== ss ? us / (ss - 1) : 0), this._drawWrapper.effect?.setInt("layerNum", us);
                for (const ss in this._textures) this._drawWrapper.effect.setTexture(ss, this._textures[ss])
              }
              this.autoClear && Gs.clear(ws.clearColor, !0, !1, !1), Gs.drawElementsType(cs.b.TriangleFillMode, 0, 6), Gs.unBindFramebuffer(this._rtWrapper, !this._generateMipMaps)
            }
          }
          us && Gs.setViewport(us), this.isCube && Gs.generateMipMapsForCubemap(this._texture, !0), Gs._enableGPUDebugMarkers && Gs._debugPopGroup?.(), this.onGenerated && this.onGenerated(), this.onGeneratedObservable.notifyObservers(this)
        }
        clone() {
          const ws = this.getSize(),
            Gs = new ss(this.name, ws.width, this._fragment, this.RY(), this._fallbackTexture, this._generateMipMaps);
          return Gs.hasAlpha = this.hasAlpha, Gs.level = this.level, Gs.coordinatesMode = this.coordinatesMode, Gs
        }
        dispose() {
          const ss = this.RY();
          if (!ss) return;
          const ws = ss.proceduralTextures.indexOf(this);
          ws >= 0 && ss.proceduralTextures.splice(ws, 1);
          const Gs = this._vertexBuffers[Vs.h.PositionKind];
          Gs && (Gs.dispose(), this._vertexBuffers[Vs.h.PositionKind] = null), this._indexBuffer && this._fullEngine._releaseBuffer(this._indexBuffer) && (this._indexBuffer = null), this.onGeneratedObservable.clear(), this.onBeforeGenerationObservable.clear(), super.dispose()
        }
      }, (() => {
        const Gs = "function" === typeof Symbol && Symbol.metadata ? Object.create(bs[Symbol.metadata] ?? null) : void 0;
        ws = [(0, zs.P)()], us = [(0, zs.P)()], ns = [(0, zs.P)()], Es = [(0, zs.P)()], Ks = [(0, zs.P)()], (0, Fs.f)(ss, null, Ks, {
          kind: "getter",
          name: "refreshRate",
          static: !1,
          private: !1,
          access: {
            has: ss => "refreshRate" in ss,
            get: ss => ss.refreshRate
          },
          metadata: Gs
        }, null, os), (0, Fs.f)(null, null, ws, {
          kind: "field",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isEnabled" in ss,
            get: ss => ss.isEnabled,
            set: (ss, ws) => {
              ss.isEnabled = ws
            }
          },
          metadata: Gs
        }, Zs, Us), (0, Fs.f)(null, null, us, {
          kind: "field",
          name: "autoClear",
          static: !1,
          private: !1,
          access: {
            has: ss => "autoClear" in ss,
            get: ss => ss.autoClear,
            set: (ss, ws) => {
              ss.autoClear = ws
            }
          },
          metadata: Gs
        }, Ps, xs), (0, Fs.f)(null, null, ns, {
          kind: "field",
          name: "_generateMipMaps",
          static: !1,
          private: !1,
          access: {
            has: ss => "_generateMipMaps" in ss,
            get: ss => ss._generateMipMaps,
            set: (ss, ws) => {
              ss._generateMipMaps = ws
            }
          },
          metadata: Gs
        }, qs, Qs), (0, Fs.f)(null, null, Es, {
          kind: "field",
          name: "_size",
          static: !1,
          private: !1,
          access: {
            has: ss => "_size" in ss,
            get: ss => ss._size,
            set: (ss, ws) => {
              ss._size = ws
            }
          },
          metadata: Gs
        }, Ms, ls), Gs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Gs
        })
      })(), ss
    })();

    function JG(ss) {
      return "texture" in ss
    }

    function KG(ss) {
      return "value" in ss
    }
    async function jG(ss, ws, us) {
      const ns = [ws.red, ws.green, ws.blue, ws.alpha],
        cs = [],
        Es = [];
      for (let Gs = 0; Gs < 4; Gs++) {
        const ss = ns[Gs];
        if (ss)
          if (JG(ss)) {
            if (ss.sourceChannel < 0 || ss.sourceChannel > 3) throw new Error("Source channel must be between 0 and 3 (R, G, B, A)");
            let ws = cs.indexOf(ss.texture); - 1 === ws && (ws = cs.length, cs.push(ss.texture)), Es[Gs] = ws
          } else {
            if (!KG(ss)) throw new Error("Invalid channel input configuration");
            if (ss.value < 0 || ss.value > 1) throw new Error("Constant value must be between 0.0 and 1.0");
            Es[Gs] = -1
          }
        else Es[Gs] = -1
      }
      let Ks = ws.outputSize;
      if (!Ks && cs.length > 0) {
        let ss = 0;
        for (const ws of cs) {
          const Gs = ws.getSize(),
            us = Math.max(Gs.width, Gs.height);
          us > ss && (ss = us, Ks = Gs.width === Gs.height ? ss : Gs)
        }
      }
      Ks = Ks || 512;
      const bs = [],
        os = new Set;
      for (let Gs = 0; Gs < 4; Gs++) {
        const ss = ns[Gs],
          ws = ["RED", "GREEN", "BLUE", "ALPHA"][Gs];
        if (ss && JG(ss)) {
          bs.push(`${ws}_FROM_TEXTURE`);
          const ss = Es[Gs];
          os.add(ss)
        }
      }
      os.forEach((ss => {
        bs.push(`USE_TEXTURE${ss}`)
      }));
      const Zs = {
          type: 2,
          format: 5,
          samplingMode: 1,
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          shaderLanguage: us.NP().isWebGPU ? 1 : 0,
          extraInitializationsAsync: async () => {
            us.NP().isWebGPU ? await Promise.all([Gs.e(753).then((() => Gs(68819)))]) : await Promise.all([Gs.e(754).then((() => Gs(68823)))])
          },
          skipSceneRegistration: !0
        },
        Us = new EG(ss, Ks, "textureMerger", us, Zs);
      Us.refreshRate = -1, Us.defines = bs.length > 0 ? "#define " + bs.join("\n#define ") + "\n" : "";
      for (let Gs = 0; Gs < cs.length; Gs++) Ps = cs[Gs], (xs = Us).uOffset = Ps.uOffset, xs.vOffset = Ps.vOffset, xs.uScale = Ps.uScale, xs.vScale = Ps.vScale, xs.uAng = Ps.uAng, xs.vAng = Ps.vAng, xs.wAng = Ps.wAng, xs.uRotationCenter = Ps.uRotationCenter, xs.vRotationCenter = Ps.vRotationCenter, Us.setTexture(`inputTexture${Gs}`, cs[Gs]);
      var Ps, xs;
      for (let Gs = 0; Gs < 4; Gs++) {
        const ss = ns[Gs],
          ws = ["red", "green", "blue", "alpha"][Gs];
        if (ss && JG(ss)) {
          const us = Es[Gs];
          Us.setInt(`${ws}TextureIndex`, us), Us.setInt(`${ws}SourceChannel`, ss.sourceChannel)
        } else {
          let us;
          us = ss && KG(ss) ? ss.value : 3 === Gs ? 1 : 0, Us.setFloat(`${ws}ConstantValue`, us)
        }
      }
      return await new Promise(((ss, ws) => {
        Us.executeWhenReady((() => {
          try {
            Us.render(), ss(Us)
          } catch (Gs) {
            ws(Gs instanceof Error ? Gs : new Error(String(Gs)))
          }
        }))
      }))
    }

    function bG(ss, ws) {
      return {
        texture: ss,
        sourceChannel: ws
      }
    }

    function oG(ss) {
      return {
        value: ss
      }
    }

    function ZG(ss, ws, Gs, us) {
      return {
        red: ss,
        green: ws,
        blue: Gs,
        alpha: us
      }
    }
    var UG = Gs(44353),
      PG = Gs(44430),
      xG = Gs(41109),
      qG = Gs(44494),
      kG = Gs(44420);
    class QG {
      constructor() {
        this.renderWidth = 512, this.renderHeight = 256, this.textureSize = 512, this.deterministicLockstep = !1, this.lockstepMaxSteps = 4
      }
    }
    class MG extends UG.d {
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
        return !!this._options?.enableMultiview || this.Fx > 1 && !this.disableUniformBuffers
      }
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new QG;
        super(null), void 0 === ss.deterministicLockstep && (ss.deterministicLockstep = !1), void 0 !== ss.timeStep && (this._timeStep = ss.timeStep), void 0 === ss.lockstepMaxSteps && (ss.lockstepMaxSteps = 4), this._options = ss, xG.e.SetMatrixPrecision(!!ss.useHighPrecisionMatrix), this._caps = {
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
        }, ss.renderingCanvas && (this._renderingCanvas = ss.renderingCanvas), Os.c.Log(`Babylon.js v${UG.d.Version} - Null engine`);
        const ws = "undefined" !== typeof self ? self : "undefined" !== typeof global ? global : window;
        "undefined" === typeof URL && (ws.URL = {
          createObjectURL: function() {},
          revokeObjectURL: function() {}
        }), "undefined" === typeof Blob && (ws.Blob = function() {})
      }
      createVertexBuffer(ss) {
        const ws = new PG.d;
        return ws.references = 1, ws
      }
      createIndexBuffer(ss) {
        const ws = new PG.d;
        return ws.references = 1, ws
      }
      clear(ss, ws, Gs) {}
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._options.renderWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._options.renderHeight
      }
      setViewport(ss, ws, Gs) {
        this._cachedViewport = ss
      }
      createUniformBuffer(ss) {
        const ws = new PG.d;
        return ws.references = 1, ws.capacity = ss instanceof Array ? ss.length * Float32Array.BYTES_PER_ELEMENT : ss.byteLength, ws
      }
      createDynamicUniformBuffer(ss) {
        return this.createUniformBuffer(ss)
      }
      updateUniformBuffer(ss, ws, Gs, us) {}
      bindUniformBufferBase(ss, ws, Gs) {}
      bindUniformBlock(ss, ws, Gs) {}
      createShaderProgram(ss, ws, Gs, us, ns) {
        return {
          __SPECTOR_rebuildProgram: null
        }
      }
      getUniforms(ss, ws) {
        return []
      }
      getAttributes(ss, ws) {
        return []
      }
      bindSamplers(ss) {
        this._currentEffect = null
      }
      enableEffect(ss) {
        ss = null !== ss && (0, kG.b)(ss) ? ss.effect : ss, this._currentEffect = ss, ss && (ss.onBind && ss.onBind(ss), ss._onBindObservable && ss._onBindObservable.notifyObservers(ss))
      }
      setStateCullFaceType(ss, ws) {}
      setState(ss) {}
      setIntArray(ss, ws) {
        return !0
      }
      setIntArray2(ss, ws) {
        return !0
      }
      setIntArray3(ss, ws) {
        return !0
      }
      setIntArray4(ss, ws) {
        return !0
      }
      setFloatArray(ss, ws) {
        return !0
      }
      setFloatArray2(ss, ws) {
        return !0
      }
      setFloatArray3(ss, ws) {
        return !0
      }
      setFloatArray4(ss, ws) {
        return !0
      }
      setArray(ss, ws) {
        return !0
      }
      setArray2(ss, ws) {
        return !0
      }
      setArray3(ss, ws) {
        return !0
      }
      setArray4(ss, ws) {
        return !0
      }
      setMatrices(ss, ws) {
        return !0
      }
      setMatrix3x3(ss, ws) {
        return !0
      }
      setMatrix2x2(ss, ws) {
        return !0
      }
      setFloat(ss, ws) {
        return !0
      }
      setFloat2(ss, ws, Gs) {
        return !0
      }
      setFloat3(ss, ws, Gs, us) {
        return !0
      }
      setBool(ss, ws) {
        return !0
      }
      setFloat4(ss, ws, Gs, us, ns) {
        return !0
      }
      setAlphaMode(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._alphaMode[Gs] !== ss && (this.alphaState.setAlphaBlend(0 !== ss, 0), ws || this.setDepthWrite(0 === ss), this._alphaMode[Gs] = ss)
      }
      bindBuffers(ss, ws, Gs) {}
      wipeCaches(ss) {
        this.preventCacheWipeBetweenFrames || (this.resetTextureCache(), this._currentEffect = null, ss && (this._currentProgram = null, this._stencilStateComposer.reset(), this.depthCullingState.reset(), this.alphaState.reset()), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null)
      }
      draw(ss, ws, Gs, us) {}
      drawElementsType(ss, ws, Gs, us) {}
      drawArraysType(ss, ws, Gs, us) {}
      _createTexture() {
        return {}
      }
      _releaseTexture(ss) {}
      createTexture(ss, ws, Gs, us) {
        let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Es = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          Ks = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
        const bs = new Ow.d(this, 1),
          os = String(ss);
        return bs.url = os, bs.generateMipMaps = !ws, bs.samplingMode = ns, bs.invertY = Gs, bs.baseWidth = this._options.textureSize, bs.baseHeight = this._options.textureSize, bs.width = this._options.textureSize, bs.height = this._options.textureSize, Ks && (bs.format = Ks), Es && (bs._buffer = Es), bs.isReady = !0, cs && setTimeout((() => {
          cs(bs)
        })), this._internalTexturesCache.push(bs), bs
      }
      _createHardwareRenderTargetWrapper(ss, ws, Gs) {
        const us = new qG.e(ss, ws, Gs, this);
        return this._renderTargetWrapperCache.push(us), us
      }
      createRenderTargetTexture(ss, ws) {
        const Gs = this._createHardwareRenderTargetWrapper(!1, !1, ss),
          us = {};
        void 0 !== ws && "object" === typeof ws ? (us.generateMipMaps = ws.generateMipMaps, us.generateDepthBuffer = void 0 === ws.generateDepthBuffer || ws.generateDepthBuffer, us.generateStencilBuffer = us.generateDepthBuffer && ws.generateStencilBuffer, us.type = void 0 === ws.type ? 0 : ws.type, us.samplingMode = void 0 === ws.samplingMode ? 3 : ws.samplingMode) : (us.generateMipMaps = ws, us.generateDepthBuffer = !0, us.generateStencilBuffer = !1, us.type = 0, us.samplingMode = 3);
        const ns = new Ow.d(this, 5);
        Gs.setTexture(ns);
        const cs = ss.width || ss,
          Es = ss.height || ss;
        return Gs._generateDepthBuffer = us.generateDepthBuffer, Gs._generateStencilBuffer = !!us.generateStencilBuffer, ns.baseWidth = cs, ns.baseHeight = Es, ns.width = cs, ns.height = Es, ns.isReady = !0, ns.samples = 1, ns.generateMipMaps = !!us.generateMipMaps, ns.samplingMode = us.samplingMode, ns.type = us.type, this._internalTexturesCache.push(ns), Gs
      }
      createMultiviewRenderTargetTexture(ss, ws) {
        if (!this.getCaps().multiview) throw new Error("Multiview is not supported");
        const Gs = this._createHardwareRenderTargetWrapper(!1, !1, {
            width: ss,
            height: ws
          }),
          us = new Ow.d(this, 5, !0);
        return us.baseWidth = ss, us.baseHeight = ws, us.width = ss, us.height = ws, us.isMultiview = !0, us.isReady = !0, us.format = 5, us.samples = 1, Gs.setTextures(us), Gs
      }
      bindMultiviewFramebuffer(ss) {
        this.bindFramebuffer(ss, void 0, void 0, void 0, !0)
      }
      createRenderTargetCubeTexture(ss, ws) {
        const Gs = this._createHardwareRenderTargetWrapper(!1, !0, ss),
          us = {
            generateMipMaps: !0,
            generateDepthBuffer: !0,
            generateStencilBuffer: !1,
            type: 0,
            samplingMode: 3,
            format: 5,
            ...ws
          };
        us.generateStencilBuffer = us.generateDepthBuffer && us.generateStencilBuffer, (1 !== us.type || this._caps.textureFloatLinearFiltering) && (2 !== us.type || this._caps.textureHalfFloatLinearFiltering) || (us.samplingMode = 1), Gs._generateDepthBuffer = us.generateDepthBuffer, Gs._generateStencilBuffer = !!us.generateStencilBuffer;
        const ns = new Ow.d(this, 5);
        return ns.baseWidth = ss, ns.baseHeight = ss, ns.width = ss, ns.height = ss, ns.isReady = !0, ns.isCube = !0, ns.samples = 1, ns.generateMipMaps = !!us.generateMipMaps, ns.samplingMode = us.samplingMode, ns.type = us.type, this._internalTexturesCache.push(ns), Gs
      }
      updateTextureSamplingMode(ss, ws) {
        ws.samplingMode = ss
      }
      createRawTexture(ss, ws, Gs, us, ns, cs, Es) {
        let Ks = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          bs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          os = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const Zs = new Ow.d(this, 3);
        return Zs.baseWidth = ws, Zs.baseHeight = Gs, Zs.width = ws, Zs.height = Gs, Zs.format = us, Zs.generateMipMaps = ns, Zs.samplingMode = Es, Zs.invertY = cs, Zs._compression = Ks, Zs.type = bs, Zs._useSRGBBuffer = os, this._doNotHandleContextLost || (Zs._bufferView = ss), Zs
      }
      updateRawTexture(ss, ws, Gs, us) {
        let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Es = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        ss && (ss._bufferView = ws, ss.format = Gs, ss.invertY = us, ss._compression = ns, ss.type = cs, ss._useSRGBBuffer = Es)
      }
      bindFramebuffer(ss, ws, Gs, us, ns) {
        this._currentRenderTarget && this.unBindFramebuffer(this._currentRenderTarget), this._currentRenderTarget = ss, this._currentFramebuffer = null, this._cachedViewport && !ns && this.setViewport(this._cachedViewport, Gs, us)
      }
      unBindFramebuffer(ss) {
        let ws = arguments.length > 2 ? arguments[2] : void 0;
        this._currentRenderTarget = null, ws && ws(), this._currentFramebuffer = null
      }
      createDynamicVertexBuffer(ss) {
        const ws = new PG.d;
        return ws.references = 1, ws.capacity = 1, ws
      }
      updateDynamicTexture(ss, ws, Gs) {}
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
      updateDynamicIndexBuffer(ss, ws) {}
      updateDynamicVertexBuffer(ss, ws, Gs, us) {}
      _bindTextureDirectly(ss, ws) {
        return this._boundTexturesCache[this._activeChannel] !== ws && (this._boundTexturesCache[this._activeChannel] = ws, !0)
      }
      _bindTexture(ss, ws) {
        ss < 0 || this._bindTextureDirectly(0, ws)
      }
      _deleteBuffer(ss) {}
      releaseEffects() {}
      displayLoadingUI() {}
      hideLoadingUI() {}
      set loadingUIText(ss) {}
      flushFramebuffer() {}
      _uploadCompressedDataToTextureDirectly(ss, ws, Gs, us, ns) {}
      _uploadDataToTextureDirectly(ss, ws) {}
      _uploadArrayBufferViewToTexture(ss, ws) {}
      _uploadImageToTexture(ss, ws) {}
    }
    Gs(44547), Gs(44580), Gs(44544);
    async function lG(ss) {
      const ws = ss.getInternalTexture();
      if (!ws || 1 !== ws.source) return null;
      if (ws.invertY) {
        const ws = ss.RY()?.NP();
        if (!(ws instanceof MG)) return null
      }
      const Gs = ws._buffer;
      let us, cs = ss.mimeType;
      try {
        Gs ? ArrayBuffer.isView(Gs) ? us = Gs.buffer.slice(Gs.byteOffset, Gs.byteOffset + Gs.byteLength) : Gs instanceof ArrayBuffer ? us = Gs : Gs instanceof Blob ? (us = await Gs.arrayBuffer(), cs = Gs.type || cs) : "string" === typeof Gs ? (us = await ns.Tools.LoadFileAsync(Gs), cs = (0, bs.c)(Gs) || cs) : "undefined" !== typeof HTMLImageElement && Gs instanceof HTMLImageElement && (us = await ns.Tools.LoadFileAsync(Gs.src), cs = (0, bs.c)(Gs.src) || cs) : (us = await ns.Tools.LoadFileAsync(ws.url), cs = (0, bs.c)(ws.url) || cs)
      } catch {
        return null
      }
      if (us && !cs && ws.url) {
        const ss = ws.url.match(/^data:([^;,]+)/);
        cs = ss ? ss[1] : (0, bs.c)(ws.url)
      }
      return us && cs ? {
        data: us,
        mimeType: cs
      } : null
    }
    const CG = 1e-6,
      mG = new Qs.Color3(.04, .04, .04),
      gG = 1024,
      rG = Qs.Color3.White(),
      DG = Qs.Color3.BlackReadOnly;

    function yG(ss) {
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

    function FG(ss, ws, Gs) {
      if (ws < mG.r) return 0;
      const us = mG.r,
        ns = ss * Gs / (1 - mG.r) + ws - 2 * mG.r,
        cs = ns * ns - 4 * us * (mG.r - ws);
      return Cs.Clamp((-ns + Math.sqrt(cs)) / (2 * us), 0, 1)
    }

    function zG(ss) {
      const ws = ss.diffuseColor.toLinearSpace(ss.RY().NP().useExactSrgbConversions).scale(.5),
        Gs = ss.alpha,
        us = function(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Ws.m(0, 1),
            Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ws.m(0, .1),
            us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ws.m(0, .1),
            ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Ws.m(1300, .1);
          return function(ss, ws, Gs, us, ns) {
            return (1 - ss) * (1 - ss) * (1 - ss) * ws + 3 * (1 - ss) * (1 - ss) * ss * Gs + 3 * (1 - ss) * ss * ss * us + ss * ss * ss * ns
          }(Math.pow(ss / ns.x, .333333), ws.y, Gs.y, us.y, ns.y)
        }(Cs.Clamp(ss.specularPower, 0, gG));
      return {
        baseColorFactor: [ws.r, ws.g, ws.b, Gs],
        metallicFactor: 0,
        roughnessFactor: us
      }
    }

    function OG(ss, ws) {
      ws.needAlphaBlending() ? ss.alphaMode = "BLEND" : ws.needAlphaTesting() && (ss.alphaMode = "MASK", ss.alphaCutoff = ws.alphaCutOff)
    }

    function IG(ss, ws, Gs) {
      const us = new Uint8Array(ss * ws * 4);
      for (let ns = 0; ns < us.length; ns += 4) us[ns] = us[ns + 1] = us[ns + 2] = us[ns + 3] = 255;
      return rs.d.CreateRGBATexture(us, ss, ws, Gs)
    }

    function eG(ss) {
      if (ss instanceof Uint8Array) {
        const ws = ss.length,
          Gs = new Float32Array(ss.length);
        for (let us = 0; us < ws; ++us) Gs[us] = ss[us] / 255;
        return Gs
      }
      if (ss instanceof Float32Array) return ss;
      throw new Error("Unsupported pixel format!")
    }
    class BG {
      constructor(ss) {
        this._exporter = ss, this._textureMap = new Map, this._internalTextureToImage = {}
      }
      getTextureInfo(ss) {
        return ss ? this._textureMap.get(ss.uniqueId) ?? null : null
      }
      async exportStandardMaterialAsync(ss, ws) {
        const Gs = zG(ss),
          us = {
            name: ss.name
          };
        if (null == ss.backFaceCulling || ss.backFaceCulling || (ss.twoSidedLighting || ns.Tools.Warn(ss.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), us.doubleSided = !0), ws) {
          const ws = [],
            ns = ss.diffuseTexture;
          ns && ws.push(this.exportTextureAsync(ns).then((ss => {
            ss && (Gs.baseColorTexture = ss)
          })));
          const cs = ss.bumpTexture;
          cs && ws.push(this.exportTextureAsync(cs).then((ss => {
            ss && (us.normalTexture = ss, 1 !== cs.level && (us.normalTexture.scale = cs.level))
          })));
          const Es = ss.emissiveTexture;
          Es && (us.emissiveFactor = [1, 1, 1], ws.push(this.exportTextureAsync(Es).then((ss => {
            ss && (us.emissiveTexture = ss)
          }))));
          const Ks = ss.ambientTexture;
          Ks && ws.push(this.exportTextureAsync(Ks).then((ss => {
            if (ss) {
              const ws = {
                index: ss.index
              };
              us.occlusionTexture = ws
            }
          }))), ws.length > 0 && (this._exporter._materialNeedsUVsSet.add(ss), await Promise.all(ws))
        }(ss.alpha < 1 || ss.opacityTexture) && (ss.alphaMode === Ds.d.ALPHA_COMBINE ? us.alphaMode = "BLEND" : ns.Tools.Warn(ss.name + ": glTF 2.0 does not support alpha mode: " + ss.alphaMode.toString())), ss.emissiveColor && !ss.emissiveColor.equalsWithEpsilon(DG, CG) && (us.emissiveFactor = ss.emissiveColor.MJs()), us.pbrMetallicRoughness = Gs, OG(us, ss), await this._finishMaterialAsync(us, ss);
        const cs = this._exporter._materials;
        return cs.push(us), cs.length - 1
      }
      async _finishMaterialAsync(ss, ws) {
        const Gs = await this._exporter._extensionsPostExportMaterialAdditionalTexturesAsync("exportMaterial", ss, ws),
          us = [];
        for (const ns of Gs) us.push(this.exportTextureAsync(ns));
        await Promise.all(us), await this._exporter._extensionsPostExportMaterialAsync("exportMaterial", ss, ws)
      }
      _resizeTexturesToSameDimensions(ss, ws, Gs) {
        const us = ss ? ss.getSize() : {
            width: 0,
            height: 0
          },
          ns = ws ? ws.getSize() : {
            width: 0,
            height: 0
          };
        let cs, Es;
        return us.width < ns.width ? (cs = ss && ss instanceof gs.b ? ms.k.CreateResizedCopy(ss, ns.width, ns.height, !0) : IG(ns.width, ns.height, Gs), Es = ws) : us.width > ns.width ? (Es = ws && ws instanceof gs.b ? ms.k.CreateResizedCopy(ws, us.width, us.height, !0) : IG(us.width, us.height, Gs), cs = ss) : (cs = ss, Es = ws), {
          texture1: cs,
          texture2: Es
        }
      }
      async _convertSpecularGlossinessTexturesToMetallicRoughnessAsync(ss, ws, Gs) {
        const us = new Array;
        if (!ss && !ws) return await Promise.reject("diffuse and specular glossiness textures are not defined!");
        const ns = ss ? ss.RY() : ws ? ws.RY() : null;
        if (ns) {
          const cs = this._resizeTexturesToSameDimensions(ss, ws, ns),
            Es = cs.texture1?.getSize();
          let Ks, bs;
          const os = Es.width,
            Zs = Es.height,
            Us = await cs.texture1.readPixels(),
            Ps = await cs.texture2.readPixels();
          if (!Us) return await Promise.reject("Failed to retrieve pixels from diffuse texture!");
          if (Ks = eG(Us), !Ps) return await Promise.reject("Failed to retrieve pixels from specular glossiness texture!");
          bs = eG(Ps);
          const xs = bs.byteLength,
            qs = new Uint8Array(xs),
            ks = new Uint8Array(xs),
            Ms = 4,
            ls = new Qs.Color3(0, 0, 0);
          let Cs = 0,
            ms = 0;
          for (let ss = 0; ss < Zs; ++ss)
            for (let ws = 0; ws < os; ++ws) {
              const us = (os * ss + ws) * Ms,
                Es = {
                  diffuseColor: new Qs.Color3(Ks[us], Ks[us + 1], Ks[us + 2]).toLinearSpace(ns.NP().useExactSrgbConversions).multiply(Gs.diffuseColor),
                  specularColor: new Qs.Color3(bs[us], bs[us + 1], bs[us + 2]).toLinearSpace(ns.NP().useExactSrgbConversions).multiply(Gs.specularColor),
                  glossiness: bs[us + 3] * Gs.glossiness
                },
                Zs = this._convertSpecularGlossinessToMetallicRoughness(Es);
              ls.r = Math.max(ls.r, Zs.baseColor.r), ls.g = Math.max(ls.g, Zs.baseColor.g), ls.b = Math.max(ls.b, Zs.baseColor.b), Cs = Math.max(Cs, Zs.metallic), ms = Math.max(ms, Zs.roughness), ks[us] = 255 * Zs.baseColor.r, ks[us + 1] = 255 * Zs.baseColor.g, ks[us + 2] = 255 * Zs.baseColor.b, ks[us + 3] = cs.texture1.hasAlpha ? 255 * Ks[us + 3] : 255, qs[us] = 0, qs[us + 1] = 255 * Zs.roughness, qs[us + 2] = 255 * Zs.metallic, qs[us + 3] = 255
            }
          const gs = {
            baseColor: ls,
            metallic: Cs,
            roughness: ms
          };
          let rs = !1,
            Ds = !1;
          for (let ss = 0; ss < Zs; ++ss)
            for (let ws = 0; ws < os; ++ws) {
              const Gs = (os * ss + ws) * Ms;
              ks[Gs] /= gs.baseColor.r > CG ? gs.baseColor.r : 1, ks[Gs + 1] /= gs.baseColor.g > CG ? gs.baseColor.g : 1, ks[Gs + 2] /= gs.baseColor.b > CG ? gs.baseColor.b : 1;
              const us = Qs.Color3.FromInts(ks[Gs], ks[Gs + 1], ks[Gs + 2]).toGammaSpace(ns.NP().useExactSrgbConversions);
              ks[Gs] = 255 * us.r, ks[Gs + 1] = 255 * us.g, ks[Gs + 2] = 255 * us.b, us.equalsWithEpsilon(rG, CG) || (Ds = !0), qs[Gs + 1] /= gs.roughness > CG ? gs.roughness : 1, qs[Gs + 2] /= gs.metallic > CG ? gs.metallic : 1;
              Qs.Color3.FromInts(255, qs[Gs + 1], qs[Gs + 2]).equalsWithEpsilon(rG, CG) || (rs = !0)
            }
          return rs && us.push((0, ys.EncodeImageAsync)(qs, os, Zs).then((ss => {
            gs.metallicRoughnessTextureData = ss
          }))), Ds && us.push((0, ys.EncodeImageAsync)(ks, os, Zs).then((ss => {
            gs.baseColorTextureData = ss
          }))), await Promise.all(us).then((() => gs))
        }
        return await Promise.reject("_ConvertSpecularGlossinessTexturesToMetallicRoughness: Scene from textures is missing!")
      }
      _convertSpecularGlossinessToMetallicRoughness(ss) {
        const ws = this._getPerceivedBrightness(ss.diffuseColor),
          Gs = this._getPerceivedBrightness(ss.specularColor),
          us = 1 - this._getMaxComponent(ss.specularColor),
          ns = FG(ws, Gs, us),
          cs = ss.diffuseColor.scale(us / (1 - mG.r) / Math.max(1 - ns, CG)),
          Es = ss.specularColor.subtract(mG.scale(1 - ns)).scale(1 / Math.max(ns, CG));
        let Ks = Qs.Color3.Lerp(cs, Es, ns * ns);
        Ks = Ks.clampToRef(0, 1, Ks);
        return {
          baseColor: Ks,
          metallic: ns,
          roughness: 1 - ss.glossiness
        }
      }
      _getPerceivedBrightness(ss) {
        return Math.sqrt(.299 * ss.r * ss.r + .587 * ss.g * ss.g + .114 * ss.b * ss.b)
      }
      _getMaxComponent(ss) {
        return Math.max(ss.r, Math.max(ss.g, ss.b))
      }
      async _convertMetalRoughFactorsToMetallicRoughnessAsync(ss, ws, Gs, us, ns, cs, Es, Ks, bs) {
        const os = [],
          Zs = {
            baseColor: ss,
            metallic: ws,
            roughness: Gs
          };
        if (bs)
          if (Es instanceof wG) {
            if (Es.geometryOpacityTexture) {
              const ss = us && us.getInternalTexture() ? us.getInternalTexture().uniqueId : 0,
                ws = Es.geometryOpacityTexture && Es.geometryOpacityTexture.getInternalTexture() ? Es.geometryOpacityTexture.getInternalTexture().uniqueId : 0,
                Gs = Number(`${ss}${ws}`),
                ns = this._textureMap.get(Gs);
              ns ? Ks.baseColorTexture = ns : os.push(jG("baseColorOpacityTexture", ZG(us ? bG(us, 0) : oG(1), us ? bG(us, 1) : oG(1), us ? bG(us, 2) : oG(1), bG(Es.geometryOpacityTexture, 0)), Es.RY()).then((async ss => {
                const ws = await this.exportTextureAsync(ss, Gs);
                ws && (Ks.baseColorTexture = ws)
              })))
            } else us && os.push(this.exportTextureAsync(us).then((ss => {
              ss && (Ks.baseColorTexture = ss)
            })));
            if (Es._useMetallicFromMetallicTextureBlue && ns) os.push(this.exportTextureAsync(ns).then((ss => {
              ss && (Ks.metallicRoughnessTexture = ss)
            })));
            else if (cs || ns) {
              const ss = ns && ns.getInternalTexture() ? ns.getInternalTexture().uniqueId : 0,
                ws = cs && cs.getInternalTexture() ? cs.getInternalTexture().uniqueId : 0,
                Gs = Number(`${ss}${ws}`),
                us = this._textureMap.get(Gs);
              us ? Ks.metallicRoughnessTexture = us : os.push(jG("MetalRoughTexture", ZG(Es.ambientOcclusionTexture ? bG(Es.ambientOcclusionTexture, 0) : oG(1), cs ? bG(cs, 0) : oG(1), ns ? bG(ns, 0) : oG(1)), Es.RY()).then((async ss => {
                const ws = await this.exportTextureAsync(ss, Gs);
                ws && (Ks.metallicRoughnessTexture = ws)
              })))
            }
          } else us && os.push(this.exportTextureAsync(us).then((ss => {
            ss && (Ks.baseColorTexture = ss)
          }))), ns && os.push(this.exportTextureAsync(ns).then((ss => {
            ss && (Ks.metallicRoughnessTexture = ss)
          })));
        return os.length > 0 && (this._exporter._materialNeedsUVsSet.add(Es), await Promise.all(os)), Zs
      }
      _getTextureSampler(ss) {
        const ws = {};
        if (!ss || !(ss instanceof gs.b)) return ws;
        const Gs = this._getGLTFTextureWrapMode(ss.wrapU);
        10497 !== Gs && (ws.wrapS = Gs);
        const us = this._getGLTFTextureWrapMode(ss.wrapV);
        switch (10497 !== us && (ws.wrapT = us), ss.samplingMode) {
          case gs.b.LINEAR_LINEAR:
            ws.magFilter = 9729, ws.minFilter = 9729;
            break;
          case gs.b.LINEAR_NEAREST:
            ws.magFilter = 9729, ws.minFilter = 9728;
            break;
          case gs.b.NEAREST_LINEAR:
            ws.magFilter = 9728, ws.minFilter = 9729;
            break;
          case gs.b.NEAREST_LINEAR_MIPLINEAR:
            ws.magFilter = 9728, ws.minFilter = 9987;
            break;
          case gs.b.NEAREST_NEAREST:
            ws.magFilter = 9728, ws.minFilter = 9728;
            break;
          case gs.b.NEAREST_LINEAR_MIPNEAREST:
            ws.magFilter = 9728, ws.minFilter = 9985;
            break;
          case gs.b.LINEAR_NEAREST_MIPNEAREST:
            ws.magFilter = 9729, ws.minFilter = 9984;
            break;
          case gs.b.LINEAR_NEAREST_MIPLINEAR:
            ws.magFilter = 9729, ws.minFilter = 9986;
            break;
          case gs.b.NEAREST_NEAREST_MIPLINEAR:
            ws.magFilter = 9728, ws.minFilter = 9986;
            break;
          case gs.b.LINEAR_LINEAR_MIPLINEAR:
            ws.magFilter = 9729, ws.minFilter = 9987;
            break;
          case gs.b.LINEAR_LINEAR_MIPNEAREST:
            ws.magFilter = 9729, ws.minFilter = 9985;
            break;
          case gs.b.NEAREST_NEAREST_MIPNEAREST:
            ws.magFilter = 9728, ws.minFilter = 9984
        }
        return ws
      }
      _getGLTFTextureWrapMode(ss) {
        switch (ss) {
          case gs.b.WRAP_ADDRESSMODE:
            return 10497;
          case gs.b.CLAMP_ADDRESSMODE:
            return 33071;
          case gs.b.MIRROR_ADDRESSMODE:
            return 33648;
          default:
            return ns.Tools.Error(`Unsupported Texture Wrap Mode ${ss}!`), 10497
        }
      }
      async _convertSpecGlossFactorsToMetallicRoughnessAsync(ss, ws, Gs) {
        const us = {
            diffuseColor: ss._albedoColor,
            specularColor: ss._reflectivityColor,
            glossiness: ss._microSurface
          },
          ns = ss._albedoTexture,
          cs = ss._reflectivityTexture,
          Es = ss._useMicroSurfaceFromReflectivityMapAlpha;
        if (cs && !Es) return await Promise.reject("_ConvertPBRMaterial: Glossiness values not included in the reflectivity texture are currently not supported");
        if ((ns || cs) && Gs) {
          this._exporter._materialNeedsUVsSet.add(ss);
          const Gs = this._exportTextureSampler(ns || cs),
            Es = await this._convertSpecularGlossinessTexturesToMetallicRoughnessAsync(ns, cs, us),
            Ks = this._exporter._textures;
          if (Es.baseColorTextureData) {
            const ss = await this._exportImageAsync(`baseColor${Ks.length}`, Es.baseColorTextureData);
            ws.baseColorTexture = this._exportTextureInfo(ss, Gs, ns?.coordinatesIndex)
          }
          if (Es.metallicRoughnessTextureData) {
            const ss = await this._exportImageAsync(`metallicRoughness${Ks.length}`, Es.metallicRoughnessTextureData);
            ws.metallicRoughnessTexture = this._exportTextureInfo(ss, Gs, cs?.coordinatesIndex)
          }
          return Es
        }
        return this._convertSpecularGlossinessToMetallicRoughness(us)
      }
      async exportPBRMaterialAsync(ss, ws) {
        const Gs = {},
          us = {
            name: ss.name
          },
          ns = ss.isMetallicWorkflow();
        if (ns) {
          const ws = ss._albedoColor,
            us = ss.alpha;
          ws && (Gs.baseColorFactor = [ws.r, ws.g, ws.b, us])
        }
        const cs = ns ? await this._convertMetalRoughFactorsToMetallicRoughnessAsync(ss._albedoColor, ss._metallic, ss._roughness, ss._albedoTexture, ss._metallicTexture, ss._metallicTexture, ss, Gs, ws) : await this._convertSpecGlossFactorsToMetallicRoughnessAsync(ss, Gs, ws);
        await this._setMetallicRoughnessPbrMaterialAsync(cs, ss, us, Gs, ws), await this._finishMaterialAsync(us, ss);
        const Es = this._exporter._materials;
        return Es.push(us), Es.length - 1
      }
      async _setMetallicRoughnessPbrMaterialAsync(ss, ws, Gs, us, cs) {
        if (OG(Gs, ws), ss.baseColor.equalsWithEpsilon(rG, CG) && Cs.WithinEpsilon(ws.alpha, 1, CG) || (us.baseColorFactor = [ss.baseColor.r, ss.baseColor.g, ss.baseColor.b, ws.alpha]), null != ss.metallic && 1 !== ss.metallic && (us.metallicFactor = ss.metallic), null != ss.roughness && 1 !== ss.roughness && (us.roughnessFactor = ss.roughness), null == ws.backFaceCulling || ws.backFaceCulling || (ws._twoSidedLighting || ns.Tools.Warn(ws.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), Gs.doubleSided = !0), cs) {
          const ss = [],
            ns = ws instanceof Dw ? ws._bumpTexture : ws.geometryNormalTexture;
          ns && ss.push(this.exportTextureAsync(ns).then((ss => {
            ss && (Gs.normalTexture = ss, 1 !== ns.level && (Gs.normalTexture.scale = ns.level))
          })));
          const cs = ws instanceof Dw ? ws._ambientTexture : ws.ambientOcclusionTexture;
          cs && ss.push(new Promise((async ss => {
            if (ws instanceof wG && us.metallicRoughnessTexture) {
              const ws = this._exportTextureSampler(cs),
                Gs = this._exporter._textures[us.metallicRoughnessTexture.index].source,
                ns = this._exportTextureInfo(Gs, ws, cs.coordinatesIndex);
              return this._textureMap.set(cs.uniqueId, ns), this._exporter._extensionsPostExportTextures("exporter", ns, cs), ss(ns)
            }
            return ss(await this.exportTextureAsync(cs))
          })).then((async ss => {
            if (ss) {
              const us = {
                index: ss.index,
                texCoord: ss.texCoord,
                extensions: ss.extensions
              };
              Gs.occlusionTexture = us, us.strength = ws instanceof Dw ? ws._ambientTextureStrength : ws.ambientOcclusionTexture.level
            }
          })));
          const Es = ws instanceof Dw ? ws._emissiveTexture : ws.emissionColorTexture;
          Es && ss.push(this.exportTextureAsync(Es).then((ss => {
            ss && (Gs.emissiveTexture = ss)
          }))), ss.length > 0 && (this._exporter._materialNeedsUVsSet.add(ws), await Promise.all(ss))
        }
        const Es = ws instanceof Dw ? ws._emissiveColor : ws.emissionColor;
        Es.equalsWithEpsilon(DG, CG) || (Gs.emissiveFactor = Es.MJs()), Gs.pbrMetallicRoughness = us
      }
      async exportOpenPBRMaterialAsync(ss, ws) {
        const Gs = {},
          us = {
            name: ss.name
          },
          ns = ss.baseColor,
          cs = ss.geometryOpacity;
        ns && (Gs.baseColorFactor = [ns.r, ns.g, ns.b, cs]);
        const Es = await this._convertMetalRoughFactorsToMetallicRoughnessAsync(ss.baseColor, ss.baseMetalness, ss.specularRoughness, ss.baseColorTexture, ss.baseMetalnessTexture, ss.specularRoughnessTexture, ss, Gs, ws);
        await this._setMetallicRoughnessPbrMaterialAsync(Es, ss, us, Gs, ws), await this._finishMaterialAsync(us, ss);
        const Ks = this._exporter._materials;
        return Ks.push(us), Ks.length - 1
      }
      async exportTextureAsync(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Gs = this._textureMap.get(ws ?? ss.uniqueId);
        if (Gs) return Gs;
        const us = this._exportTextureSampler(ss),
          ns = await this._exportTextureImageAsync(ss);
        return Gs = this._exportTextureInfo(ns, us, ss.coordinatesIndex), this._textureMap.set(ws ?? ss.uniqueId, Gs), this._exporter._extensionsPostExportTextures("exporter", Gs, ss), Gs
      }
      async _exportTextureImageAsync(ss) {
        const ws = ss.mimeType ?? "none",
          Gs = this._internalTextureToImage,
          us = ss.getInternalTexture().uniqueId;
        Gs[us] = Gs[us] || {};
        let cs = Gs[us][ws];
        return void 0 === cs && (cs = (async () => {
          const Gs = await lG(ss);
          if (Gs && yG(Gs.mimeType) && ("none" === ws || Gs.mimeType === ws)) return await this._exportImageAsync(ss.name, new Blob([Gs.data], {
            type: Gs.mimeType
          }));
          let us = "image/png";
          "none" !== ws && (yG(ws) ? us = ws : (us = "image/png", ns.Tools.Warn(`Unsupported media type: ${ws}. Exporting texture as PNG.`)));
          const cs = ss.getSize(),
            Es = await (0, ms.g)(ss),
            Ks = await (0, ys.EncodeImageAsync)(Es, cs.width, cs.height, us);
          return await this._exportImageAsync(ss.name, Ks)
        })(), Gs[us][ws] = cs), await cs
      }
      async _exportImageAsync(ss, ws) {
        const Gs = this._exporter._images;
        let us;
        if (this._exporter._shouldUseGlb) {
          us = {
            name: ss,
            mimeType: ws.type,
            bufferView: void 0
          };
          const Gs = await ws.arrayBuffer(),
            ns = this._exporter._bufferManager.createBufferView(new Uint8Array(Gs));
          this._exporter._bufferManager.setBufferView(us, ns)
        } else {
          const cs = ss.replace(/\.\/|\/|\.\\|\\/g, "_"),
            Es = function(ss) {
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
            }(ws.type);
          let Ks = cs + Es;
          Gs.some((ss => ss.uri === Ks)) && (Ks = `${cs}_${ns.Tools.RandomId()}${Es}`), us = {
            name: ss,
            uri: Ks
          }, this._exporter._imageData[Ks] = ws
        }
        return Gs.push(us), Gs.length - 1
      }
      _exportTextureInfo(ss, ws, Gs) {
        const us = this._exporter._textures;
        let ns = us.findIndex((Gs => Gs.sampler == ws && Gs.source === ss)); - 1 === ns && (ns = us.length, us.push({
          source: ss,
          sampler: ws
        }));
        const cs = {
          index: ns
        };
        return Gs && (cs.texCoord = Gs), cs
      }
      _exportTextureSampler(ss) {
        const ws = this._getTextureSampler(ss),
          Gs = this._exporter._samplers,
          us = Gs.findIndex((ss => ss.minFilter === ws.minFilter && ss.magFilter === ws.magFilter && ss.wrapS === ws.wrapS && ss.wrapT === ws.wrapT));
        return -1 !== us ? us : (Gs.push(ws), Gs.length - 1)
      }
    }
    var HG = Gs(44572),
      TG = Gs(44724);
    (0, TG.d)();
    var hG = Gs(41096);
    const SG = us.Matrix.Compose(new us.AP(-1, 1, 1), us.Quaternion.Identity(), us.AP.Zero());

    function tG(ss, ws) {
      if (!(ss instanceof Us.b)) return !1;
      if (ws) {
        if (!ss.getWorldMatrix().equalsWithEpsilon(us.Matrix.IdentityReadOnly, hG.d)) return !1
      } else {
        if (!ss.getWorldMatrix().multiplyToRef(SG, us.TmpVectors.Matrix[0]).equalsWithEpsilon(us.Matrix.IdentityReadOnly, hG.d)) return !1
      }
      return !(ss instanceof Ps.e && ss.geometry)
    }
    const RG = us.AP.ZeroReadOnly,
      WG = us.Quaternion.Identity(),
      VG = us.AP.OneReadOnly,
      LG = new us.AP(-1, 1, 1);

    function pG(ss, ws) {
      const {
        byteOffset: Gs,
        byteStride: us,
        type: ns,
        normalized: cs
      } = ss, Es = ss.getSize(), Ks = ws.reduce(((ss, ws) => ws.getTotalVertices() > ss ? ws.getTotalVertices() : ss), -Number.MAX_VALUE);
      return {
        byteOffset: Gs,
        byteStride: us,
        componentCount: Es,
        type: ns,
        count: Ks * Es,
        normalized: cs,
        totalVertices: Ks,
        kind: ss.getKind()
      }
    }

    function vG(ss) {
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

    function YG(ss) {
      switch (ss) {
        case Zs.f.PositionKind:
        case Zs.f.NormalKind:
        case Zs.f.TangentKind:
        case Zs.f.ColorKind:
        case Zs.f.MatricesIndicesKind:
        case Zs.f.MatricesIndicesExtraKind:
        case Zs.f.MatricesWeightsKind:
        case Zs.f.MatricesWeightsExtraKind:
        case Zs.f.UVKind:
        case Zs.f.UV2Kind:
        case Zs.f.UV3Kind:
        case Zs.f.UV4Kind:
        case Zs.f.UV5Kind:
        case Zs.f.UV6Kind:
          return !0
      }
      return !1
    }

    function aG(ss) {
      const ws = Math.sqrt(ss.x * ss.x + ss.y * ss.y + ss.z * ss.z);
      ws > 0 && (ss.x /= ws, ss.y /= ws, ss.z /= ws)
    }

    function fG(ss) {
      return ss.x *= -1, ss
    }

    function NG(ss) {
      if (ss.x * ss.x + ss.y * ss.y > .5) {
        const ws = Math.abs(ss.x),
          Gs = Math.abs(ss.y);
        if (ws > Gs) {
          const Gs = Math.sign(ss.x);
          ss.x = ws, ss.y *= -Gs, ss.z *= -Gs, ss.w *= Gs
        } else {
          const ws = Math.sign(ss.y);
          ss.x *= -ws, ss.y = Gs, ss.z *= ws, ss.w *= -ws
        }
      } else {
        const ws = Math.abs(ss.z),
          Gs = Math.abs(ss.w);
        if (ws > Gs) {
          const Gs = Math.sign(ss.z);
          ss.x *= -Gs, ss.y *= Gs, ss.z = ws, ss.w *= -Gs
        } else {
          const ws = Math.sign(ss.w);
          ss.x *= ws, ss.y *= -ws, ss.z *= -ws, ss.w = Gs
        }
      }
      return ss
    }

    function XG(ss) {
      ss.Hus(-ss.z, ss.w, ss.x, -ss.y)
    }

    function AG(ss, ws) {
      const Gs = us.AP.FromArrayToRef(ws.translation || [0, 0, 0], 0, us.TmpVectors.AP[0]),
        ns = us.Quaternion.FromArrayToRef(ws.rotation || [0, 0, 0, 1], 0, us.TmpVectors.Quaternion[0]),
        cs = us.Matrix.ComposeToRef(VG, ns, Gs, us.TmpVectors.Matrix[0]),
        Es = us.AP.FromArrayToRef(ss.translation || [0, 0, 0], 0, us.TmpVectors.AP[2]),
        Ks = us.Quaternion.FromArrayToRef(ss.rotation || [0, 0, 0, 1], 0, us.TmpVectors.Quaternion[1]),
        bs = us.Matrix.ComposeToRef(VG, Ks, Es, us.TmpVectors.Matrix[1]);
      cs.multiplyToRef(bs, bs), bs.decompose(void 0, ns, Gs), Gs.equalsWithEpsilon(RG, hG.d) ? delete ws.translation : ws.translation = Gs.MJs(), ns.equalsWithEpsilon(WG, hG.d) ? delete ws.rotation : ws.rotation = ns.MJs(), ws.scale && delete ws.scale
    }

    function dG(ss, ws) {
      if (!(ws instanceof Us.b)) return !1;
      if (!(1 === ws.getChildren().length && 0 === ss.getChildren().length && ss.parent === ws)) return !1;
      const Gs = ss.RY(),
        us = ss instanceof TG.g && !Gs.useRightHandedSystem ? LG : VG;
      return !!ws.Ro.equalsWithEpsilon(us, hG.d) || (Os.c.Warn(`Cannot collapse node ${ss.name} into parent node ${ws.name} with modified scaling.`), !1)
    }

    function iG(ss) {
      if (ss instanceof Array) {
        const ws = new Float32Array(ss);
        return new Uint8Array(ws.buffer, ws.byteOffset, ws.byteLength)
      }
      return ArrayBuffer.isView(ss) ? new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength) : new Uint8Array(ss)
    }

    function su(ss, ws) {
      for (const [Gs, us] of Object.entries(ss)) {
        const ns = ws[Gs];
        (Array.isArray(us) && Array.isArray(ns) && wu(us, ns) || us === ns) && delete ss[Gs]
      }
      return ss
    }

    function wu(ss, ws) {
      return ss.length === ws.length && ss.every(((ss, Gs) => ss === ws[Gs]))
    }
    const Gu = new Map([
      [Int8Array, (ss, ws, Gs) => ss.setInt8(ws, Gs)],
      [Uint8Array, (ss, ws, Gs) => ss.setUint8(ws, Gs)],
      [Uint8ClampedArray, (ss, ws, Gs) => ss.setUint8(ws, Gs)],
      [Int16Array, (ss, ws, Gs) => ss.setInt16(ws, Gs, !0)],
      [Uint16Array, (ss, ws, Gs) => ss.setUint16(ws, Gs, !0)],
      [Int32Array, (ss, ws, Gs) => ss.setInt32(ws, Gs, !0)],
      [Uint32Array, (ss, ws, Gs) => ss.setUint32(ws, Gs, !0)],
      [Float32Array, (ss, ws, Gs) => ss.setFloat32(ws, Gs, !0)],
      [Float64Array, (ss, ws, Gs) => ss.setFloat64(ws, Gs, !0)]
    ]);
    class uu {
      writeTypedArray(ss) {
        this._checkGrowBuffer(ss.byteLength);
        const ws = Gu.get(ss.constructor);
        for (let Gs = 0; Gs < ss.length; Gs++) ws(this._dataView, this._byteOffset, ss[Gs]), this._byteOffset += ss.BYTES_PER_ELEMENT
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
        const ws = this.byteOffset + ss;
        if (ws > this._data.byteLength) {
          const ss = new Uint8Array(2 * ws);
          ss.set(this._data), this._data = ss, this._dataView = new DataView(this._data.buffer)
        }
      }
    }

    function nu(ss) {
      return ss % 4 === 0 ? 4 : ss % 2 === 0 ? 2 : 1
    }
    class cu {
      constructor() {
        this._bufferViewToData = new Map, this._bufferViewToProperties = new Map, this._accessorToBufferView = new Map
      }
      generateBinary(ss) {
        let ws = 0;
        this._bufferViewToData.forEach((ss => {
          ws += ss.byteLength
        }));
        const Gs = new uu(ws),
          us = Array.from(this._bufferViewToData.keys()).sort(((ss, ws) => nu(ws.byteLength) - nu(ss.byteLength)));
        for (const ns of us) {
          ns.byteOffset = Gs.byteOffset, ss.push(ns);
          const ws = ss.length - 1,
            us = this.getPropertiesWithBufferView(ns);
          for (const ss of us) ss.bufferView = ws;
          Gs.writeTypedArray(this._bufferViewToData.get(ns)), this._bufferViewToData.delete(ns)
        }
        return Gs.getOutputData()
      }
      createBufferView(ss, ws) {
        const Gs = {
          buffer: 0,
          byteOffset: void 0,
          byteLength: ss.byteLength,
          byteStride: ws
        };
        return this._bufferViewToData.set(Gs, ss), Gs
      }
      createAccessor(ss, ws, Gs, us, ns, cs, Es) {
        this._verifyBufferView(ss);
        const Ks = {
          bufferView: void 0,
          componentType: Gs,
          count: us,
          type: ws,
          min: cs?.min,
          max: cs?.max,
          normalized: Es,
          byteOffset: ns
        };
        return this.setBufferView(Ks, ss), this._accessorToBufferView.set(Ks, ss), Ks
      }
      setBufferView(ss, ws) {
        this._verifyBufferView(ws);
        this.getPropertiesWithBufferView(ws).push(ss)
      }
      removeBufferView(ss) {
        const ws = this.getPropertiesWithBufferView(ss);
        for (const Gs of ws) void 0 !== Gs.bufferView && delete Gs.bufferView;
        this._bufferViewToData.delete(ss), this._bufferViewToProperties.delete(ss), this._accessorToBufferView.forEach(((ws, Gs) => {
          ws === ss && (void 0 !== Gs.byteOffset && delete Gs.byteOffset, this._accessorToBufferView.delete(Gs))
        }))
      }
      getBufferView(ss) {
        const ws = this._accessorToBufferView.get(ss);
        return this._verifyBufferView(ws), ws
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
    var Eu = Gs(44732);
    (0, Eu.h)();
    var Ju = Gs(44947);
    (0, Ju.f)();
    var Ku = Gs(44775),
      ju = Gs(45536);
    (0, ju.h)();
    let bu = (() => {
      var ss;
      let ws, Gs, us = [],
        ns = [],
        cs = [],
        Es = [];
      return ss = class {
        get influence() {
          return this._influence
        }
        set influence(ss) {
          if (this._influence === ss) return;
          const ws = this._influence;
          this._influence = ss, this.onInfluenceChanged.hasObservers() && this.onInfluenceChanged.notifyObservers(0 === ws || 0 === ss)
        }
        get animationPropertiesOverride() {
          return !this._animationPropertiesOverride && this._scene ? this._scene.animationPropertiesOverride : this._animationPropertiesOverride
        }
        set animationPropertiesOverride(ss) {
          this._animationPropertiesOverride = ss
        }
        constructor(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            Ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
          this.name = ss, this.animations = [], this._positions = null, this._normals = null, this._tangents = null, this._uvs = null, this._uv2s = null, this._colors = null, this._uniqueId = 0, this.onInfluenceChanged = new uG.b, this._onDataLayoutChanged = new uG.b, this.id = (0, Fs.g)(this, us, void 0), this.morphTargetManager = ((0, Fs.g)(this, ns), (0, Fs.g)(this, cs, null)), this._animationPropertiesOverride = ((0, Fs.g)(this, Es), null), this.id = ss, this.morphTargetManager = Ks, this._scene = Gs || ks.c.LastCreatedScene, this.influence = ws, this._scene && (this._uniqueId = this._scene.getUniqueId())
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
        nos(ss) {
          const ws = this.hasPositions;
          this._positions = ss, ws !== this.hasPositions && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getPositions() {
          return this._positions
        }
        setNormals(ss) {
          const ws = this.hasNormals;
          this._normals = ss, ws !== this.hasNormals && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getNormals() {
          return this._normals
        }
        setTangents(ss) {
          const ws = this.hasTangents;
          this._tangents = ss, ws !== this.hasTangents && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getTangents() {
          return this._tangents
        }
        setUVs(ss) {
          const ws = this.hasUVs;
          this._uvs = ss, ws !== this.hasUVs && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUVs() {
          return this._uvs
        }
        setUV2s(ss) {
          const ws = this.hasUV2s;
          this._uv2s = ss, ws !== this.hasUV2s && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUV2s() {
          return this._uv2s
        }
        setColors(ss) {
          const ws = this.hasColors;
          this._colors = ss, ws !== this.hasColors && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getColors() {
          return this._colors
        }
        clone() {
          const ws = yw.b.Clone((() => new ss(this.name, this.influence, this._scene, this.morphTargetManager)), this);
          return ws._positions = this._positions, ws._normals = this._normals, ws._tangents = this._tangents, ws._uvs = this._uvs, ws._uv2s = this._uv2s, ws._colors = this._colors, ws
        }
        serialize() {
          const ss = {};
          return ss.name = this.name, ss.influence = this.influence, null != this.id && (ss.id = this.id), ss.uniqueId = this.uniqueId, ss.positions = Array.prototype.slice.call(this.getPositions()), this.hasNormals && (ss.normals = Array.prototype.slice.call(this.getNormals())), this.hasTangents && (ss.tangents = Array.prototype.slice.call(this.getTangents())), this.hasUVs && (ss.uvs = Array.prototype.slice.call(this.getUVs())), this.hasUV2s && (ss.uv2s = Array.prototype.slice.call(this.getUV2s())), this.hasColors && (ss.colors = Array.prototype.slice.call(this.getColors())), yw.b.AppendSerializedAnimations(this, ss), ss
        }
        getClassName() {
          return "MorphTarget"
        }
        static Parse(ws, Gs) {
          let us = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
          const ns = new ss(ws.name, ws.influence, Gs, us);
          if (ns.nos(ws.positions), null != ws.id && (ns.id = ws.id), ws.normals && ns.setNormals(ws.normals), ws.tangents && ns.setTangents(ws.tangents), ws.uvs && ns.setUVs(ws.uvs), ws.uv2s && ns.setUV2s(ws.uv2s), ws.colors && ns.setColors(ws.colors), ws.animations) {
            for (let ss = 0; ss < ws.animations.length; ss++) {
              const Gs = ws.animations[ss],
                us = (0, vw.b)("BABYLON.Animation");
              us && ns.animations.push(us.Parse(Gs))
            }
            ws.autoAnimate && Gs && Gs.beginAnimation(ns, ws.autoAnimateFrom, ws.autoAnimateTo, ws.autoAnimateLoop, ws.autoAnimateSpeed || 1)
          }
          return ns
        }
        static FromMesh(ws, Gs, us) {
          Gs || (Gs = ws.name);
          const ns = new ss(Gs, us, ws.RY(), ws.morphTargetManager);
          return ns.nos(ws.getVerticesData(Vs.h.PositionKind)), ws.isVerticesDataPresent(Vs.h.NormalKind) && ns.setNormals(ws.getVerticesData(Vs.h.NormalKind)), ws.isVerticesDataPresent(Vs.h.TangentKind) && ns.setTangents(ws.getVerticesData(Vs.h.TangentKind)), ws.isVerticesDataPresent(Vs.h.UVKind) && ns.setUVs(ws.getVerticesData(Vs.h.UVKind)), ws.isVerticesDataPresent(Vs.h.UV2Kind) && ns.setUV2s(ws.getVerticesData(Vs.h.UV2Kind)), ws.isVerticesDataPresent(Vs.h.ColorKind) && ns.setColors(ws.getVerticesData(Vs.h.ColorKind)), ns
        }
      }, (() => {
        const Ks = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ws = [(0, zs.P)()], Gs = [(0, zs.P)()], (0, Fs.f)(null, null, ws, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: ss => "id" in ss,
            get: ss => ss.id,
            set: (ss, ws) => {
              ss.id = ws
            }
          },
          metadata: Ks
        }, us, ns), (0, Fs.f)(null, null, Gs, {
          kind: "field",
          name: "morphTargetManager",
          static: !1,
          private: !1,
          access: {
            has: ss => "morphTargetManager" in ss,
            get: ss => ss.morphTargetManager,
            set: (ss, ws) => {
              ss.morphTargetManager = ws
            }
          },
          metadata: Ks
        }, cs, Es), Ks && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ks
        })
      })(), ss
    })();
    var ou, Zu = Gs(45604),
      Uu = Gs(44772);
    ! function(ss) {
      ss[ss.INTANGENT = 0] = "INTANGENT", ss[ss.OUTTANGENT = 1] = "OUTTANGENT"
    }(ou || (ou = {}));
    class Pu {
      static _IsTransformable(ss) {
        return ss && (ss instanceof Us.b || ss instanceof Eu.e || ss instanceof Uu.e)
      }
      static _CreateNodeAnimation(ss, ws, Gs, us, cs) {
        if (this._IsTransformable(ss)) {
          const Es = [],
            Ks = [],
            bs = ws.getKeys(),
            os = Pu._CalculateMinMaxKeyFrames(bs),
            Zs = Pu._DeduceInterpolation(bs, Gs, us),
            Us = Zs.interpolationType,
            Ps = Zs.shouldBakeAnimation;
          if (Ps ? Pu._CreateBakedAnimation(ss, ws, Gs, os.min, os.max, ws.framePerSecond, cs, Es, Ks, os, us) : "LINEAR" === Us || "STEP" === Us ? Pu._CreateLinearOrStepAnimation(ss, ws, Gs, Es, Ks, us) : "CUBICSPLINE" === Us ? Pu._CreateCubicSplineAnimation(ss, ws, Gs, Es, Ks, us) : Pu._CreateBakedAnimation(ss, ws, Gs, os.min, os.max, ws.framePerSecond, cs, Es, Ks, os, us), Es.length && Ks.length) {
            return {
              inputs: Es,
              outputs: Ks,
              samplerInterpolation: Us,
              inputsMin: Ps ? os.min : ns.Tools.FloatRound(os.min / ws.framePerSecond),
              inputsMax: Ps ? os.max : ns.Tools.FloatRound(os.max / ws.framePerSecond)
            }
          }
        }
        return null
      }
      static _DeduceAnimationInfo(ss) {
        let ws = null,
          Gs = "VEC3",
          us = !1;
        const cs = ss.targetProperty.split(".");
        switch (cs[0]) {
          case "Ro":
            ws = "scale";
            break;
          case "position":
            ws = "translation";
            break;
          case "rotation":
            Gs = "VEC4", ws = "rotation";
            break;
          case "rotationQuaternion":
            Gs = "VEC4", us = !0, ws = "rotation";
            break;
          case "influence":
            Gs = "SCALAR", ws = "weights";
            break;
          default:
            ns.Tools.Error(`Unsupported animatable property ${cs[0]}`)
        }
        return ws ? {
          animationChannelTargetPath: ws,
          dataAccessorType: Gs,
          useQuaternion: us
        } : (ns.Tools.Error("animation channel target path and data accessor type could be deduced"), null)
      }
      static _CreateNodeAnimationFromNodeAnimations(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os, Zs) {
        let Us;
        if (Pu._IsTransformable(ss) && ss.animations)
          for (const Ps of ss.animations) {
            if (Zs && !Zs(Ps)) continue;
            const ns = Pu._DeduceAnimationInfo(Ps);
            ns && (Us = {
              name: Ps.name,
              samplers: [],
              channels: []
            }, Pu._AddAnimation(`${Ps.name}`, Ps.hasRunningRuntimeAnimations ? ws : Us, ss, Ps, ns.dataAccessorType, ns.animationChannelTargetPath, us, cs, Es, Ks, ns.useQuaternion, bs, os), Us.samplers.length && Us.channels.length && Gs.push(Us))
          }
      }
      static _CreateMorphTargetAnimationFromMorphTargetAnimations(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os, Zs) {
        let Us;
        if (ss instanceof Zu.b) {
          const ns = ss.morphTargetManager;
          if (ns)
            for (let Ps = 0; Ps < ns.numTargets; ++Ps) {
              const xs = ns.getTarget(Ps);
              for (const qs of xs.animations) {
                if (Zs && !Zs(qs)) continue;
                const xs = new ju.d(`${qs.name}`, "influence", qs.framePerSecond, qs.dataType, qs.su, qs.enableBlending),
                  ks = [],
                  Qs = qs.getKeys();
                for (let ss = 0; ss < Qs.length; ++ss) {
                  const ws = Qs[ss];
                  for (let ss = 0; ss < ns.numTargets; ++ss) ss == Ps ? ks.push(ws) : ks.push({
                    frame: ws.frame,
                    value: 0
                  })
                }
                xs.setKeys(ks, !0);
                const Ms = Pu._DeduceAnimationInfo(xs);
                Ms && (Us = {
                  name: xs.name,
                  samplers: [],
                  channels: []
                }, Pu._AddAnimation(qs.name, qs.hasRunningRuntimeAnimations ? ws : Us, ss, xs, Ms.dataAccessorType, Ms.animationChannelTargetPath, us, cs, Es, Ks, Ms.useQuaternion, bs, os, ns.numTargets), Us.samplers.length && Us.channels.length && Gs.push(Us))
              }
            }
        }
      }
      static _CreateNodeAndMorphAnimationFromAnimationGroups(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os) {
        let Zs;
        if (ss.animationGroups) {
          const Us = ss.animationGroups;
          for (const Ps of Us) {
            const Us = new Map,
              xs = new Map,
              qs = new Set,
              ks = Ps.to - Ps.from;
            Zs = {
              name: Ps.name,
              channels: [],
              samplers: []
            };
            for (let ws = 0; ws < Ps.targetedAnimations.length; ++ws) {
              const os = Ps.targetedAnimations[ws],
                ks = os.target,
                Qs = os.animation;
              if (bs && !bs(Qs)) continue;
              const Ms = Ks.has(ks);
              if (this._IsTransformable(ks) || 1 === ks.length && this._IsTransformable(ks[0])) {
                const ss = Pu._DeduceAnimationInfo(os.animation);
                if (ss) {
                  const ws = this._IsTransformable(ks) ? ks : this._IsTransformable(ks[0]) ? ks[0] : null;
                  ws && Pu._AddAnimation(`${Qs.name}`, Zs, ws, Qs, ss.dataAccessorType, ss.animationChannelTargetPath, Gs, us, ns, cs, ss.useQuaternion, Es, Ms)
                }
              } else if (ks instanceof bu || 1 === ks.length && ks[0] instanceof bu) {
                if (Pu._DeduceAnimationInfo(os.animation)) {
                  const ws = ks instanceof bu ? ks : ks[0];
                  if (ws) {
                    const Gs = ss.morphTargetManagers.find((ss => {
                      for (let Gs = 0; Gs < ss.numTargets; ++Gs)
                        if (ss.getTarget(Gs) === ws) return !0;
                      return !1
                    }));
                    if (Gs) {
                      const us = ss.meshes.find((ss => ss.morphTargetManager === Gs));
                      us && (Us.has(us) || Us.set(us, new Map), Us.get(us)?.set(ws, Qs), qs.add(us), xs.set(us, Qs))
                    }
                  }
                }
              }
            }
            qs.forEach((ss => {
              const ws = ss.morphTargetManager;
              let Ks = null;
              const bs = [],
                os = xs.get(ss).getKeys(),
                qs = os.length;
              for (let Gs = 0; Gs < qs; ++Gs)
                for (let us = 0; us < ws.numTargets; ++us) {
                  const ns = ws.getTarget(us),
                    cs = Us.get(ss);
                  if (cs) {
                    const ws = cs.get(ns);
                    ws ? (Ks || (Ks = new ju.d(`${Ps.name}_${ss.name}_MorphWeightAnimation`, "influence", ws.framePerSecond, ju.d.ANIMATIONTYPE_FLOAT, ws.su, ws.enableBlending)), bs.push(ws.getKeys()[Gs])) : bs.push({
                      frame: Ps.from + ks / qs * Gs,
                      value: ns.influence,
                      inTangent: os[0].inTangent ? 0 : void 0,
                      outTangent: os[0].outTangent ? 0 : void 0
                    })
                  }
                }
              Ks.setKeys(bs, !0);
              const Qs = Pu._DeduceAnimationInfo(Ks);
              Qs && Pu._AddAnimation(`${Ps.name}_${ss.name}_MorphWeightAnimation`, Zs, ss, Ks, Qs.dataAccessorType, Qs.animationChannelTargetPath, Gs, us, ns, cs, Qs.useQuaternion, Es, !1, ws?.numTargets)
            })), Zs.channels.length && Zs.samplers.length && (os?.set(Ps, ws.length), ws.push(Zs))
          }
        }
      }
      static _AddAnimation(ss, ws, Gs, ns, cs, Es, Ks, bs, os, Zs, Us, Ps, xs, qs) {
        const ks = Pu._CreateNodeAnimation(Gs, ns, Es, Us, Ps);
        let Qs, Ms, ls, Cs, ms, gs;
        if (ks) {
          if (qs) {
            let ss, ws = 0;
            const Gs = [];
            for (; ks.inputs.length > 0;) ss = ks.inputs.shift(), ws % qs == 0 && Gs.push(ss), ws++;
            ks.inputs = Gs
          }
          const ss = Ks.get(Gs),
            ns = new Float32Array(ks.inputs);
          Qs = bs.createBufferView(ns), Ms = bs.createAccessor(Qs, "SCALAR", 5126, ks.inputs.length, void 0, {
            min: [ks.inputsMin],
            max: [ks.inputsMax]
          }), Zs.push(Ms), ls = Zs.length - 1;
          const os = new us.Quaternion,
            Us = new us.AP,
            Ps = new us.AP,
            rs = Gs instanceof Eu.e,
            Ds = vG(cs),
            ys = new Float32Array(ks.outputs.length * Ds);
          ks.outputs.forEach((function(ss, ws) {
            let Gs = ss;
            switch (Es) {
              case "translation":
                xs && (us.AP.FromArrayToRef(ss, 0, Ps), fG(Ps), Ps.toArray(Gs));
                break;
              case "rotation":
                4 === ss.length ? us.Quaternion.FromArrayToRef(ss, 0, os) : (Gs = new Array(4), us.AP.FromArrayToRef(ss, 0, Us), us.Quaternion.FromEulerVectorToRef(Us, os)), xs && (NG(os), rs && XG(os)), os.toArray(Gs)
            }
            ys.set(Gs, ws * Ds)
          })), Qs = bs.createBufferView(ys), Ms = bs.createAccessor(Qs, cs, 5126, ks.outputs.length), Zs.push(Ms), Cs = Zs.length - 1, ms = {
            interpolation: ks.samplerInterpolation,
            input: ls,
            output: Cs
          }, ws.samplers.push(ms), gs = {
            sampler: ws.samplers.length - 1,
            target: {
              node: ss,
              path: Es
            }
          }, ws.channels.push(gs)
        }
      }
      static _CreateBakedAnimation(ss, ws, Gs, cs, Es, Ks, bs, os, Zs, Us, Ps) {
        let xs;
        const qs = us.Quaternion.Identity();
        let ks, Qs, Ms, ls, Cs, ms = null,
          gs = null;
        Us.min = ns.Tools.FloatRound(cs / Ks);
        const rs = ws.getKeys();
        for (let us = 0, Ds = rs.length; us < Ds; ++us) {
          if (Qs = rs[us], us + 1 < Ds)
            if (Ms = rs[us + 1], Qs.value.equals && Qs.value.equals(Ms.value) || Qs.value === Ms.value) {
              if (0 !== us) continue;
              Cs = Qs.frame
            } else Cs = Ms.frame;
          else {
            if (ls = rs[us - 1], Qs.value.equals && Qs.value.equals(ls.value) || Qs.value === ls.value) continue;
            Cs = Es
          }
          if (Cs)
            for (let us = Qs.frame; us <= Cs; us += bs) {
              if (ks = ns.Tools.FloatRound(us / Ks), ks === ms) continue;
              ms = ks, gs = ks;
              const cs = {
                key: 0,
                repeatCount: 0,
                su: ws.su
              };
              xs = ws._interpolate(us, cs), Pu._SetInterpolatedValue(ss, xs, ks, ws, Gs, qs, os, Zs, Ps)
            }
        }
        gs && (Us.max = gs)
      }
      static _ConvertFactorToVector3OrQuaternion(ss, ws, Gs, cs, Es) {
        const Ks = Pu._GetBasePositionRotationOrScale(ws, cs, Es),
          bs = Gs.targetProperty.split("."),
          os = bs ? bs[1] : "",
          Zs = Es ? us.Quaternion.FromArray(Ks).normalize() : us.AP.FromArray(Ks);
        switch (os) {
          case "x":
          case "y":
          case "z":
            Zs[os] = ss;
            break;
          case "w":
            Zs.w = ss;
            break;
          default:
            ns.Tools.Error(`glTFAnimation: Unsupported component name "${os}"!`)
        }
        return Zs
      }
      static _SetInterpolatedValue(ss, ws, Gs, ns, cs, Es, Ks, bs, os) {
        let Zs;
        Ks.push(Gs), "weights" !== cs ? (ns.dataType === ju.d.ANIMATIONTYPE_FLOAT && (ws = this._ConvertFactorToVector3OrQuaternion(ws, ss, ns, cs, os)), "rotation" === cs ? (os ? Es = ws : (Zs = ws, us.Quaternion.RotationYawPitchRollToRef(Zs.y, Zs.x, Zs.z, Es)), bs.push(Es.MJs())) : (Zs = ws, bs.push(Zs.MJs()))) : bs.push([ws])
      }
      static _CreateLinearOrStepAnimation(ss, ws, Gs, us, ns, cs) {
        for (const Es of ws.getKeys()) us.push(Es.frame / ws.framePerSecond), Pu._AddKeyframeValue(Es, ws, ns, Gs, ss, cs)
      }
      static _CreateCubicSplineAnimation(ss, ws, Gs, us, ns, cs) {
        ws.getKeys().forEach((function(Es) {
          us.push(Es.frame / ws.framePerSecond), Pu._AddSplineTangent(ou.INTANGENT, ns, Gs, "CUBICSPLINE", Es, cs), Pu._AddKeyframeValue(Es, ws, ns, Gs, ss, cs), Pu._AddSplineTangent(ou.OUTTANGENT, ns, Gs, "CUBICSPLINE", Es, cs)
        }))
      }
      static _GetBasePositionRotationOrScale(ss, ws, Gs) {
        let ns;
        if ("rotation" === ws)
          if (Gs) {
            ns = (ss.rotationQuaternion ?? us.Quaternion.Identity()).MJs()
          } else {
            ns = (ss.rotation ?? us.AP.Zero()).MJs()
          }
        else if ("translation" === ws) {
          ns = (ss.position ?? us.AP.Zero()).MJs()
        } else {
          ns = (ss.Ro ?? us.AP.One()).MJs()
        }
        return ns
      }
      static _AddKeyframeValue(ss, ws, Gs, cs, Es, Ks) {
        let bs;
        const os = ws.dataType;
        if (os === ju.d.ANIMATIONTYPE_VECTOR3) {
          let ws = ss.value.MJs();
          if ("rotation" === cs) {
            const ss = us.AP.FromArray(ws);
            ws = us.Quaternion.RotationYawPitchRoll(ss.y, ss.x, ss.z).MJs()
          }
          Gs.push(ws)
        } else if (os === ju.d.ANIMATIONTYPE_FLOAT) {
          if ("weights" === cs) Gs.push([ss.value]);
          else if (bs = this._ConvertFactorToVector3OrQuaternion(ss.value, Es, ws, cs, Ks), bs) {
            if ("rotation" === cs) {
              const ss = Ks ? bs : us.Quaternion.RotationYawPitchRoll(bs.y, bs.x, bs.z).normalize();
              Gs.push(ss.MJs())
            }
            Gs.push(bs.MJs())
          }
        } else os === ju.d.ANIMATIONTYPE_QUATERNION ? Gs.push(ss.value.normalize().MJs()) : ns.Tools.Error("glTFAnimation: Unsupported key frame values for animation!")
      }
      static _DeduceInterpolation(ss, ws, Gs) {
        let us, ns, cs = !1;
        if ("rotation" === ws && !Gs) return {
          interpolationType: "LINEAR",
          shouldBakeAnimation: !0
        };
        for (let Es = 0, Ks = ss.length; Es < Ks; ++Es)
          if (ns = ss[Es], ns.inTangent || ns.outTangent)
            if (us) {
              if ("CUBICSPLINE" !== us) {
                us = "LINEAR", cs = !0;
                break
              }
            } else us = "CUBICSPLINE";
        else if (us) {
          if ("CUBICSPLINE" === us || ns.interpolation && 1 === ns.interpolation && "STEP" !== us) {
            us = "LINEAR", cs = !0;
            break
          }
        } else us = ns.interpolation && 1 === ns.interpolation ? "STEP" : "LINEAR";
        return us || (us = "LINEAR"), {
          interpolationType: us,
          shouldBakeAnimation: cs
        }
      }
      static _AddSplineTangent(ss, ws, Gs, ns, cs, Es) {
        let Ks;
        const bs = ss === ou.INTANGENT ? cs.inTangent : cs.outTangent;
        if ("CUBICSPLINE" === ns) {
          if ("rotation" === Gs)
            if (bs)
              if (Es) Ks = bs.MJs();
              else {
                const ss = bs;
                Ks = us.Quaternion.RotationYawPitchRoll(ss.y, ss.x, ss.z).MJs()
              }
          else Ks = [0, 0, 0, 0];
          else Ks = "weights" === Gs ? bs ? [bs] : [0] : bs ? bs.MJs() : [0, 0, 0];
          ws.push(Ks)
        }
      }
      static _CalculateMinMaxKeyFrames(ss) {
        let ws = 1 / 0,
          Gs = -1 / 0;
        return ss.forEach((function(ss) {
          ws = Math.min(ws, ss.frame), Gs = Math.max(Gs, ss.frame)
        })), {
          min: ws,
          max: Gs
        }
      }
    }

    function xu(ss, ws, Gs, cs, Es, Ks) {
      const bs = {
          attributes: {},
          influence: ss.influence,
          name: ss.name
        },
        os = ws.geometry;
      if (!os) return ns.Tools.Warn("Attempted to export morph target data from a mesh without geometry. This should not happen."), bs;
      const Us = Ks ? -1 : 1,
        Ps = us.AP.Zero();
      let xs, qs;
      if (ss.hasPositions) {
        const cs = ss.getPositions(),
          Ks = os.getVerticesData(Zs.f.PositionKind);
        if (Ks) {
          const ss = new Float32Array(Ks.length),
            ws = [1 / 0, 1 / 0, 1 / 0],
            ns = [-1 / 0, -1 / 0, -1 / 0];
          qs = Ks.length / 3, xs = 0;
          for (let Gs = xs; Gs < qs; ++Gs) {
            const Es = us.AP.FromArray(Ks, 3 * Gs);
            us.AP.FromArray(cs, 3 * Gs).subtractToRef(Es, Ps), Ps.x *= Us, ws[0] = Math.min(ws[0], Ps.x), ns[0] = Math.max(ns[0], Ps.x), ws[1] = Math.min(ws[1], Ps.y), ns[1] = Math.max(ns[1], Ps.y), ws[2] = Math.min(ws[2], Ps.z), ns[2] = Math.max(ns[2], Ps.z), ss[3 * Gs] = Ps.x, ss[3 * Gs + 1] = Ps.y, ss[3 * Gs + 2] = Ps.z
          }
          const os = Gs.createBufferView(ss, 12),
            Zs = Gs.createAccessor(os, "VEC3", 5126, cs.length / 3, 0, {
              min: ws,
              max: ns
            });
          Es.push(Zs), bs.attributes.POSITION = Es.length - 1
        } else ns.Tools.Warn(`Morph target positions for mesh ${ws.name} were not exported. Mesh does not have position vertex data`)
      }
      if (ss.hasNormals) {
        const cs = ss.getNormals(),
          Ks = os.getVerticesData(Zs.f.NormalKind);
        if (Ks) {
          const ss = new Float32Array(Ks.length);
          qs = Ks.length / 3, xs = 0;
          for (let Gs = xs; Gs < qs; ++Gs) {
            const ws = us.AP.FromArray(Ks, 3 * Gs).normalize();
            us.AP.FromArray(cs, 3 * Gs).normalize().subtractToRef(ws, Ps), ss[3 * Gs] = Ps.x * Us, ss[3 * Gs + 1] = Ps.y, ss[3 * Gs + 2] = Ps.z
          }
          const ws = Gs.createBufferView(ss, 12),
            ns = Gs.createAccessor(ws, "VEC3", 5126, cs.length / 3, 0);
          Es.push(ns), bs.attributes.NORMAL = Es.length - 1
        } else ns.Tools.Warn(`Morph target normals for mesh ${ws.name} were not exported. Mesh does not have normals vertex data`)
      }
      if (ss.hasTangents) {
        const cs = ss.getTangents(),
          Ks = os.getVerticesData(Zs.f.TangentKind);
        if (Ks) {
          qs = Ks.length / 4;
          const ss = new Float32Array(3 * qs);
          xs = 0;
          for (let Gs = xs; Gs < qs; ++Gs) {
            const ws = us.AP.FromArray(Ks, 4 * Gs);
            aG(ws);
            const ns = us.AP.FromArray(cs, 3 * Gs);
            aG(ns), ns.subtractToRef(ws, Ps), ss[3 * Gs] = Ps.x * Us, ss[3 * Gs + 1] = Ps.y, ss[3 * Gs + 2] = Ps.z
          }
          const ws = Gs.createBufferView(ss, 12),
            ns = Gs.createAccessor(ws, "VEC3", 5126, qs, 0);
          Es.push(ns), bs.attributes.TANGENT = Es.length - 1
        } else ns.Tools.Warn(`Morph target tangents for mesh ${ws.name} were not exported. Mesh does not have tangents vertex data`)
      }
      if (ss.hasColors) {
        const cs = ss.getColors(),
          Ks = os.getVerticesData(Zs.f.ColorKind),
          Us = os.getVertexBuffer(Zs.f.ColorKind);
        if (Ks && Us) {
          const ss = Us.getSize();
          qs = Ks.length / ss;
          const ws = new Float32Array(qs * ss);
          xs = 0;
          for (let Gs = xs; Gs < qs; ++Gs)
            if (3 === ss) {
              const ns = us.AP.FromArray(Ks, Gs * ss);
              us.AP.FromArray(cs, Gs * ss).subtractToRef(ns, Ps), ws[3 * Gs] = Ps.x, ws[3 * Gs + 1] = Ps.y, ws[3 * Gs + 2] = Ps.z
            } else if (4 === ss) {
            const ns = new us.Vector4,
              Es = us.Vector4.FromArray(Ks, Gs * ss);
            us.Vector4.FromArray(cs, Gs * ss).subtractToRef(Es, ns), ws[4 * Gs] = ns.x, ws[4 * Gs + 1] = ns.y, ws[4 * Gs + 2] = ns.z, ws[4 * Gs + 3] = ns.w
          } else ns.Tools.Warn(`Unsupported number of components for color attribute: ${ss}`);
          const os = Gs.createBufferView(ws, 4 * ss),
            Zs = Gs.createAccessor(os, 3 === ss ? "VEC3" : "VEC4", 5126, qs, 0);
          Es.push(Zs), bs.attributes.COLOR_0 = Es.length - 1
        } else ns.Tools.Warn(`Morph target colors for mesh ${ws.name} were not exported. Mesh does not have colors vertex data`)
      }
      return bs
    }
    var qu = Gs(57459);
    class ku {}
    ku.DEFAULT_COLOR = fs.d.White(), ku.DEFAULT_WIDTH_ATTENUATED = 1, ku.DEFAULT_WIDTH = .1;
    var Qu = Gs(45530);
    class Mu {
      constructor(ss) {
        this._paths = [], this._tempPaths = [], this._holes = [], this._resolution = ss
      }
      moveTo(ss, ws) {
        this._currentPath = new Qu.i(ss, ws), this._tempPaths.push(this._currentPath)
      }
      lineTo(ss, ws) {
        this._currentPath.addLineTo(ss, ws)
      }
      quadraticCurveTo(ss, ws, Gs, us) {
        this._currentPath.addQuadraticCurveTo(ss, ws, Gs, us, this._resolution)
      }
      bezierCurveTo(ss, ws, Gs, us, ns, cs) {
        this._currentPath.addBezierCurveTo(ss, ws, Gs, us, ns, cs, this._resolution)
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

    function lu(ss, ws, Gs, us, ns, cs) {
      const Es = cs.glyphs[ss] || cs.glyphs["?"];
      if (!Es) return null;
      const Ks = new Mu(ns);
      if (Es.o) {
        const ss = Es.o.split(" ");
        for (let ns = 0, cs = ss.length; ns < cs;) {
          switch (ss[ns++]) {
            case "m": {
              const cs = parseInt(ss[ns++]) * ws + Gs,
                Es = parseInt(ss[ns++]) * ws + us;
              Ks.moveTo(cs, Es);
              break
            }
            case "l": {
              const cs = parseInt(ss[ns++]) * ws + Gs,
                Es = parseInt(ss[ns++]) * ws + us;
              Ks.lineTo(cs, Es);
              break
            }
            case "q": {
              const cs = parseInt(ss[ns++]) * ws + Gs,
                Es = parseInt(ss[ns++]) * ws + us,
                bs = parseInt(ss[ns++]) * ws + Gs,
                os = parseInt(ss[ns++]) * ws + us;
              Ks.quadraticCurveTo(bs, os, cs, Es);
              break
            }
            case "b": {
              const cs = parseInt(ss[ns++]) * ws + Gs,
                Es = parseInt(ss[ns++]) * ws + us,
                bs = parseInt(ss[ns++]) * ws + Gs,
                os = parseInt(ss[ns++]) * ws + us,
                Zs = parseInt(ss[ns++]) * ws + Gs,
                Us = parseInt(ss[ns++]) * ws + us;
              Ks.bezierCurveTo(bs, os, Zs, Us, cs, Es);
              break
            }
          }
        }
      }
      return Ks.extractHoles(), {
        offsetX: Es.ha * ws,
        shapePath: Ks
      }
    }

    function Cu(ss, ws, Gs, us) {
      const ns = Array.from(ss),
        cs = ws / us.resolution,
        Es = (us.boundingBox.yMax - us.boundingBox.yMin + us.underlineThickness) * cs,
        Ks = [];
      let bs = 0,
        os = 0;
      for (let Zs = 0; Zs < ns.length; Zs++) {
        const ss = ns[Zs];
        if ("\n" === ss) bs = 0, os -= Es;
        else {
          const ws = lu(ss, cs, bs, os, Gs, us);
          ws && (bs += ws.offsetX, Ks.push(ws.shapePath))
        }
      }
      return Ks
    }
    class mu {
      static ConvertPoints(ss, ws) {
        if (ss.length && Array.isArray(ss) && "number" === typeof ss[0]) return [ss];
        if (ss.length && Array.isArray(ss[0]) && "number" === typeof ss[0][0]) return ss;
        if (ss.length && !Array.isArray(ss[0]) && ss[0] instanceof Ws.o) {
          const ws = [];
          for (let Gs = 0; Gs < ss.length; Gs++) {
            const us = ss[Gs];
            ws.push(us.x, us.y, us.z)
          }
          return [ws]
        }
        if (ss.length > 0 && Array.isArray(ss[0]) && ss[0].length > 0 && ss[0][0] instanceof Ws.o) {
          const ws = [],
            Gs = ss;
          for (const ss of Gs) ws.push(ss.flatMap((ss => [ss.x, ss.y, ss.z])));
          return ws
        }
        if (ss instanceof Float32Array) {
          if (ws?.floatArrayStride) {
            const Gs = [],
              us = 3 * ws.floatArrayStride;
            for (let ws = 0; ws < ss.length; ws += us) {
              const ns = new Array(us);
              for (let Gs = 0; Gs < us; Gs++) ns[Gs] = ss[ws + Gs];
              Gs.push(ns)
            }
            return Gs
          }
          return [Array.from(ss)]
        }
        if (ss.length && ss[0] instanceof Float32Array) {
          const ws = [];
          for (const Gs of ss) ws.push(Array.from(Gs));
          return ws
        }
        return []
      }
      static OmitZeroLengthPredicate(ss, ws, Gs) {
        const us = [];
        return ws.subtract(ss).lengthSquared() > 0 && us.push([ss, ws]), Gs.subtract(ws).lengthSquared() > 0 && us.push([ws, Gs]), ss.subtract(Gs).lengthSquared() > 0 && us.push([Gs, ss]), 0 === us.length ? null : us
      }
      static OmitDuplicatesPredicate(ss, ws, Gs, us) {
        const ns = [];
        return mu._SearchInPoints(ss, ws, us) || ns.push([ss, ws]), mu._SearchInPoints(ws, Gs, us) || ns.push([ws, Gs]), mu._SearchInPoints(Gs, ss, us) || ns.push([Gs, ss]), 0 === ns.length ? null : ns
      }
      static _SearchInPoints(ss, ws, Gs) {
        for (const us of Gs)
          for (let Gs = 0; Gs < us.length; Gs++)
            if (us[Gs]?.equals(ss) && (us[Gs + 1]?.equals(ws) || us[Gs - 1]?.equals(ws))) return !0;
        return !1
      }
      static MeshesToLines(ss, ws) {
        const Gs = [];
        for (let us = 0; us < ss.length; us++) {
          const ns = ss[us],
            cs = ns.getVerticesData(Vs.h.PositionKind),
            Es = ns.lJs();
          if (cs && Es)
            for (let ss = 0, Ks = 0; ss < Es.length; ss++) {
              const bs = 3 * Es[Ks++],
                os = 3 * Es[Ks++],
                Zs = 3 * Es[Ks++],
                Us = new Ws.o(cs[bs], cs[bs + 1], cs[bs + 2]),
                Ps = new Ws.o(cs[os], cs[os + 1], cs[os + 2]),
                xs = new Ws.o(cs[Zs], cs[Zs + 1], cs[Zs + 2]);
              if (ws) {
                const Ks = ws(Us, Ps, xs, Gs, ss, bs, ns, us, cs, Es);
                if (Ks)
                  for (const ss of Ks) Gs.push(ss)
              } else Gs.push([Us, Ps], [Ps, xs], [xs, Us])
            }
        }
        return Gs
      }
      static ToVector3Array(ss) {
        if (Array.isArray(ss[0])) {
          const ws = [],
            Gs = ss;
          for (const ss of Gs) {
            const Gs = [];
            for (let ws = 0; ws < ss.length; ws += 3) Gs.push(new Ws.o(ss[ws], ss[ws + 1], ss[ws + 2]));
            ws.push(Gs)
          }
          return ws
        }
        const ws = ss,
          Gs = [];
        for (let us = 0; us < ws.length; us += 3) Gs.push(new Ws.o(ws[us], ws[us + 1], ws[us + 2]));
        return Gs
      }
      static ToNumberArray(ss) {
        return ss.flatMap((ss => [ss.x, ss.y, ss.z]))
      }
      static GetPointsCountInfo(ss) {
        const ws = new Array(ss.length);
        let Gs = 0;
        for (let us = ss.length; us--;) ws[us] = ss[us].length / 3, Gs += ws[us];
        return {
          total: Gs,
          counts: ws
        }
      }
      static GetLineLength(ss) {
        if (0 === ss.length) return 0;
        let ws;
        ws = "number" === typeof ss[0] ? mu.ToVector3Array(ss) : ss;
        const Gs = Ws.l.AP[0];
        let us = 0;
        for (let ns = 0; ns < ws.length - 1; ns++) {
          const ss = ws[ns];
          us += ws[ns + 1].subtractToRef(ss, Gs).length()
        }
        return us
      }
      static GetLineLengthArray(ss, ws) {
        const Gs = ws ? new Float32Array(ws, 0, ss.length / 3) : new Float32Array(ss.length / 3);
        let us = 0;
        for (let ns = 0, cs = ss.length / 3 - 1; ns < cs; ns++) {
          let ws = ss[3 * ns + 0],
            cs = ss[3 * ns + 1],
            Es = ss[3 * ns + 2];
          ws -= ss[3 * ns + 3], cs -= ss[3 * ns + 4], Es -= ss[3 * ns + 5];
          us += Math.sqrt(ws * ws + cs * cs + Es * Es), Gs[ns + 1] = us
        }
        return Gs
      }
      static SegmentizeSegmentByCount(ss, ws, Gs) {
        const us = [],
          ns = ws.subtract(ss),
          cs = Ws.l.AP[0];
        cs.wus(Gs);
        const Es = Ws.l.AP[1];
        ns.divideToRef(cs, Es);
        let Ks = ss.clone();
        us.push(Ks);
        for (let bs = 0; bs < Gs; bs++) Ks = Ks.clone(), us.push(Ks.addInPlace(Es));
        return us
      }
      static SegmentizeLineBySegmentLength(ss, ws) {
        const Gs = ss[0] instanceof Ws.o ? mu.GetLineSegments(ss) : "number" === typeof ss[0] ? mu.GetLineSegments(mu.ToVector3Array(ss)) : ss,
          us = [];
        for (const ns of Gs)
          if (ns.length > ws) {
            const ss = mu.SegmentizeSegmentByCount(ns.point1, ns.point2, Math.ceil(ns.length / ws));
            for (const ws of ss) us.push(ws)
          } else us.push(ns.point1), us.push(ns.point2);
        return us
      }
      static SegmentizeLineBySegmentCount(ss, ws) {
        const Gs = "number" === typeof ss[0] ? mu.ToVector3Array(ss) : ss,
          us = mu.GetLineLength(Gs) / ws;
        return mu.SegmentizeLineBySegmentLength(Gs, us)
      }
      static GetLineSegments(ss) {
        const ws = [];
        for (let Gs = 0; Gs < ss.length - 1; Gs++) {
          const us = ss[Gs],
            ns = ss[Gs + 1],
            cs = ns.subtract(us).length();
          ws.push({
            point1: us,
            point2: ns,
            length: cs
          })
        }
        return ws
      }
      static GetMinMaxSegmentLength(ss) {
        const ws = mu.GetLineSegments(ss).sort((ss => ss.length));
        return {
          min: ws[0].length,
          max: ws[ws.length - 1].length
        }
      }
      static GetPositionOnLineByVisibility(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const ns = ws * Gs;
        let cs = 0,
          Es = 0;
        const Ks = ss.length;
        for (let os = 0; os < Ks; os++) {
          if (ns <= cs + ss[os].length) {
            Es = os;
            break
          }
          cs += ss[os].length
        }
        const bs = (ns - cs) / ss[Es].length;
        return ss[Es].point2.subtractToRef(ss[Es].point1, Ws.l.AP[0]), Ws.l.AP[0].scaleToRef(bs, Ws.l.AP[1]), us || Ws.l.AP[1].addInPlace(ss[Es].point1), Ws.l.AP[1].clone()
      }
      static GetCircleLinePoints(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss,
          ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2 * Math.PI / ws;
        const cs = [];
        for (let Es = 0; Es <= ws; Es++) cs.push(new Ws.o(Math.cos(Es * ns) * ss, Math.sin(Es * ns) * us, Gs));
        return cs
      }
      static GetBezierLinePoints(ss, ws, Gs, us) {
        return Qu.e.CreateQuadraticBezier(ss, ws, Gs, us).getPoints().flatMap((ss => [ss.x, ss.y, ss.z]))
      }
      static GetArrowCap(ss, ws, Gs, us, ns) {
        let cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Es = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        return {
          points: [ss.clone(), ss.add(ws.multiplyByFloats(Gs, Gs, Gs))],
          widths: [us, ns, cs, Es]
        }
      }
      static GetPointsFromText(ss, ws, Gs, us) {
        let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          cs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        const Es = [],
          Ks = Cu(ss, ws, Gs, us);
        for (const bs of Ks) {
          for (const ss of bs.paths) {
            const ws = [],
              Gs = ss.getPoints();
            for (const ss of Gs) ws.push(ss.x, ss.y, ns);
            Es.push(ws)
          }
          if (cs)
            for (const ss of bs.holes) {
              const ws = [],
                Gs = ss.getPoints();
              for (const ss of Gs) ws.push(ss.x, ss.y, ns);
              Es.push(ws)
            }
        }
        return Es
      }
      static Color3toRGBAUint8(ss) {
        const ws = new Uint8Array(4 * ss.length);
        for (let Gs = 0, us = 0; Gs < ss.length; Gs++) ws[us++] = 255 * ss[Gs].r, ws[us++] = 255 * ss[Gs].g, ws[us++] = 255 * ss[Gs].b, ws[us++] = 255;
        return ws
      }
      static CreateColorsTexture(ss, ws, Gs, us) {
        const ns = us.NP().getCaps().maxTextureSize ?? 1,
          cs = ws.length > ns ? ns : ws.length,
          Es = Math.ceil(ws.length / ns);
        Es > 1 && (ws = [...ws, ...Array(cs * Es - ws.length).fill(ws[0])]);
        const Ks = mu.Color3toRGBAUint8(ws),
          bs = new rs.d(Ks, cs, Es, UG.d.TEXTUREFORMAT_RGBA, us, !1, !0, Gs);
        return bs.name = ss, bs
      }
      static PrepareEmptyColorsTexture(ss) {
        if (!ku.EmptyColorsTexture) {
          const ws = new Uint8Array(4);
          ku.EmptyColorsTexture = new rs.d(ws, 1, 1, UG.d.TEXTUREFORMAT_RGBA, ss, !1, !1, rs.d.NEAREST_NEAREST), ku.EmptyColorsTexture.name = "grlEmptyColorsTexture", ku.EmptyColorsTexture.VY.addOnce((() => {
            ku.EmptyColorsTexture = null
          }))
        }
        return ku.EmptyColorsTexture
      }
      static DisposeEmptyColorsTexture() {
        ku.EmptyColorsTexture?.dispose(), ku.EmptyColorsTexture = null
      }
      static BooleanToNumber(ss) {
        return ss ? 1 : 0
      }
    }
    class gu extends Ls.d {
      constructor() {
        super(...arguments), this.GREASED_LINE_HAS_COLOR = !1, this.GREASED_LINE_SIZE_ATTENUATION = !1, this.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = !1, this.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = !1, this.GREASED_LINE_CAMERA_FACING = !0, this.GREASED_LINE_USE_OFFSETS = !1
      }
    }
    class ru extends ps.b {
      isCompatible(ss) {
        return !0
      }
      constructor(ss, ws, Gs) {
        Gs = Gs || {
          color: ku.DEFAULT_COLOR
        };
        const us = new gu;
        us.GREASED_LINE_HAS_COLOR = !!Gs.color && !Gs.useColors, us.GREASED_LINE_SIZE_ATTENUATION = Gs.sizeAttenuation ?? !1, us.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === Gs.colorDistributionType, us.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = (ws ?? ss.RY()).useRightHandedSystem, us.GREASED_LINE_CAMERA_FACING = Gs.cameraFacing ?? !0, super(ss, ru.GREASED_LINE_MATERIAL_NAME, 200, us, !0, !0), this.colorsTexture = null, this._forceGLSL = !1, this._forceGLSL = Gs?.forceGLSL || ru.ForceGLSL, this._scene = ws ?? ss.RY(), this._engine = this._scene.NP(), this._cameraFacing = Gs.cameraFacing ?? !0, this.visibility = Gs.visibility ?? 1, this.useDash = Gs.useDash ?? !1, this.dashRatio = Gs.dashRatio ?? .5, this.dashOffset = Gs.dashOffset ?? 0, this.width = Gs.width ? Gs.width : Gs.sizeAttenuation ? ku.DEFAULT_WIDTH_ATTENUATED : ku.DEFAULT_WIDTH, this._sizeAttenuation = Gs.sizeAttenuation ?? !1, this.colorMode = Gs.colorMode ?? 0, this._color = Gs.color ?? null, this.useColors = Gs.useColors ?? !1, this._colorsDistributionType = Gs.colorDistributionType ?? 0, this.colorsSampling = Gs.colorsSampling ?? rs.d.NEAREST_NEAREST, this._colors = Gs.colors ?? null, this.dashCount = Gs.dashCount ?? 1, this.resolution = Gs.resolution ?? new Ws.m(this._engine.getRenderWidth(), this._engine.getRenderHeight()), Gs.colorsTexture ? this.colorsTexture = Gs.colorsTexture : this._colors ? this.colorsTexture = mu.CreateColorsTexture(`${ss.name}-colors-texture`, this._colors, this.colorsSampling, this._scene) : (this._color = this._color ?? ku.DEFAULT_COLOR, mu.PrepareEmptyColorsTexture(this._scene)), this._engine.VY.add((() => {
          mu.DisposeEmptyColorsTexture()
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
        const ws = [{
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
        return this._cameraFacing && ws.push({
          name: "grl_projection",
          size: 16,
          type: "mat4"
        }, {
          name: "grl_aspect_resolution_lineWidth",
          size: 4,
          type: "vec4"
        }), 1 === ss && ws.push({
          name: "viewProjection",
          size: 16,
          type: "mat4"
        }), {
          ubo: ws,
          vertex: this._cameraFacing && this._isGLSL(ss) ? "\n                    uniform vec4 grl_aspect_resolution_lineWidth;\n                    uniform mat4 grl_projection;\n    " : "",
          fragment: this._isGLSL(ss) ? "\n                    uniform vec4 grl_dashOptions;\n                    uniform vec2 grl_textureSize;\n                    uniform vec4 grl_colorMode_visibility_colorsWidth_useColors;\n                    uniform vec3 grl_singleColor;\n    " : ""
        }
      }
      get isEnabled() {
        return !0
      }
      bindForSubMesh(ss) {
        if (this._cameraFacing) {
          ss.kus("grl_projection", this._scene.getProjectionMatrix()), this._isGLSL(this._material.shaderLanguage) || ss.kus("viewProjection", this._scene.getTransformMatrix());
          const ws = Ws.l.Vector4[0];
          ws.x = this._aspect, ws.y = this._resolution.x, ws.z = this._resolution.y, ws.w = this.width, ss.updateVector4("grl_aspect_resolution_lineWidth", ws)
        }
        const ws = Ws.l.Vector4[0];
        ws.x = mu.BooleanToNumber(this.useDash), ws.y = this._dashArray, ws.z = this.dashOffset, ws.w = this.dashRatio, ss.updateVector4("grl_dashOptions", ws);
        const Gs = Ws.l.Vector4[1];
        Gs.x = this.colorMode, Gs.y = this.visibility, Gs.z = this.colorsTexture ? this.colorsTexture.getSize().width : 0, Gs.w = mu.BooleanToNumber(this.useColors), ss.updateVector4("grl_colorMode_visibility_colorsWidth_useColors", Gs), this._color && ss.updateColor3("grl_singleColor", this._color);
        const us = this.colorsTexture ?? ku.EmptyColorsTexture;
        ss.setTexture("grl_colors", us), ss.updateFloat2("grl_textureSize", us?.getSize().width ?? 1, us?.getSize().height ?? 1)
      }
      prepareDefines(ss, ws, Gs) {
        ss.GREASED_LINE_HAS_COLOR = !!this.color && !this.useColors, ss.GREASED_LINE_SIZE_ATTENUATION = this._sizeAttenuation, ss.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === this._colorsDistributionType, ss.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = ws.useRightHandedSystem, ss.GREASED_LINE_CAMERA_FACING = this._cameraFacing, ss.GREASED_LINE_USE_OFFSETS = !!Gs.offsets
      }
      getClassName() {
        return ru.GREASED_LINE_MATERIAL_NAME
      }
      getCustomCode(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._isGLSL(ws) ? function(ss, ws) {
          if ("vertex" === ss) {
            const ss = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute float grl_widths;\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute vec3 grl_offsets;\n                #endif\n                attribute float grl_colorPointers;\n                varying float grlCounters;\n                varying float grlColorPointer;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute vec4 grl_previousAndSide;\n                    attribute vec4 grl_nextAndCounters;\n\n                    vec2 grlFix( vec4 i, float aspect ) {\n                        vec2 res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute vec3 grl_slopes;\n                    attribute float grl_counters;\n                #endif\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    vec3 grlPositionOffset = grl_offsets;\n                #else\n                    vec3 grlPositionOffset = vec3(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (grl_slopes * grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                grlColorPointer = grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    float grlAspect = grl_aspect_resolution_lineWidth.x;\n                    float grlBaseWidth = grl_aspect_resolution_lineWidth.w;\n\n                    vec3 grlPrevious = grl_previousAndSide.xyz;\n                    float grlSide = grl_previousAndSide.w;\n\n                    vec3 grlNext = grl_nextAndCounters.xyz;\n                    grlCounters = grl_nextAndCounters.w;\n                    float grlWidth = grlBaseWidth * grl_widths;\n                    \n                    vec3 worldDir = normalize(grlNext - grlPrevious);\n                    vec3 nearPosition = positionUpdated + (worldDir * 0.01);\n                    mat4 grlMatrix = viewProjection * finalWorld;\n                    vec4 grlFinalPosition = grlMatrix * vec4(positionUpdated , 1.0);\n                    vec4 screenNearPos = grlMatrix * vec4(nearPosition, 1.0);\n                    vec2 grlLinePosition = grlFix(grlFinalPosition, grlAspect);\n                    vec2 grlLineNearPosition = grlFix(screenNearPos, grlAspect);\n                    vec2 grlDir = normalize(grlLineNearPosition - grlLinePosition);\n\n                    vec4 grlNormal = vec4(-grlDir.y, grlDir.x, 0., 1.);\n\n                    #ifdef GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM\n                        grlNormal.xy *= -.5 * grlWidth;\n                    #else\n                        grlNormal.xy *= .5 * grlWidth;\n                    #endif\n\n                    grlNormal *= grl_projection;\n\n                    #ifdef GREASED_LINE_SIZE_ATTENUATION\n                        grlNormal.xy *= grlFinalPosition.w;\n                        grlNormal.xy /= (vec4(grl_aspect_resolution_lineWidth.yz, 0., 1.) * grl_projection).xy;\n                    #endif\n\n                    grlFinalPosition.xy += grlNormal.xy * grlSide;\n                    gl_Position = grlFinalPosition;\n\n                    vPositionW = vec3(grlFinalPosition);\n                #else\n                    grlCounters = grl_counters;\n                #endif\n                "
            };
            return ws && (ss["!gl_Position\\=viewProjection\\*worldPos;"] = "//"), ss
          }
          return "fragment" === ss ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying float grlCounters;\n                    varying float grlColorPointer;\n                    uniform sampler2D grl_colors;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    float grlColorMode = grl_colorMode_visibility_colorsWidth_useColors.x;\n                    float grlVisibility = grl_colorMode_visibility_colorsWidth_useColors.y;\n                    float grlColorsWidth = grl_colorMode_visibility_colorsWidth_useColors.z;\n                    float grlUseColors = grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    float grlUseDash = grl_dashOptions.x;\n                    float grlDashArray = grl_dashOptions.y;\n                    float grlDashOffset = grl_dashOptions.z;\n                    float grlDashRatio = grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(grlCounters, grlVisibility);\n                    if(grlFinalColor.a == 0.) discard;\n\n                    if(grlUseDash == 1.){\n                        grlFinalColor.a *= ceil(mod(grlCounters + grlDashOffset, grlDashArray) - (grlDashArray * grlDashRatio));\n                        if (grlFinalColor.a == 0.) discard;\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor.rgb = grl_singleColor;\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor.rgb += grl_singleColor;\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor.rgb *= grl_singleColor;\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                vec4 grlColor = texture2D(grl_colors, vec2(grlCounters, 0.), 0.);\n                            #else\n                                vec2 lookup = vec2(fract(grlColorPointer / grl_textureSize.x), 1.0 - floor(grlColorPointer / grl_textureSize.x) / max(grl_textureSize.y - 1.0, 1.0));\n                                vec4 grlColor = texture2D(grl_colors, lookup, 0.0);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n                "
          } : null
        }(ss, this._cameraFacing) : function(ss, ws) {
          if ("vertex" === ss) {
            const ss = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute grl_widths: f32;\n                attribute grl_colorPointers: f32;\n                varying grlCounters: f32;\n                varying grlColorPointer: f32;\n\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute grl_offsets: vec3f;   \n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute grl_previousAndSide : vec4f;\n                    attribute grl_nextAndCounters : vec4f;\n\n                    fn grlFix(i: vec4f, aspect: f32) -> vec2f {\n                        var res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute grl_slopes: f32;\n                    attribute grl_counters: f32;\n                #endif\n\n\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    var grlPositionOffset: vec3f = input.grl_offsets;\n                #else\n                    var grlPositionOffset = vec3f(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (input.grl_slopes * input.grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                vertexOutputs.grlColorPointer = input.grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    let grlAspect: f32 = uniforms.grl_aspect_resolution_lineWidth.x;\n                    let grlBaseWidth: f32 = uniforms.grl_aspect_resolution_lineWidth.w;\n\n                    let grlPrevious: vec3f = input.grl_previousAndSide.xyz;\n                    let grlSide: f32 = input.grl_previousAndSide.w;\n\n                    let grlNext: vec3f = input.grl_nextAndCounters.xyz;\n                    vertexOutputs.grlCounters = input.grl_nextAndCounters.w;\n\n                    let grlWidth: f32 = grlBaseWidth * input.grl_widths;\n\n                    let worldDir: vec3f = normalize(grlNext - grlPrevious);\n                    let nearPosition: vec3f = positionUpdated + (worldDir * 0.01);\n                    let grlMatrix: mat4x4f = uniforms.viewProjection * finalWorld;\n                    let grlFinalPosition: vec4f = grlMatrix * vec4f(positionUpdated, 1.0); \n                    let screenNearPos: vec4f = grlMatrix * vec4(nearPosition, 1.0);\n                    let grlLinePosition: vec2f = grlFix(grlFinalPosition, grlAspect);\n                    let grlLineNearPosition: vec2f = grlFix(screenNearPos, grlAspect);\n                    let grlDir: vec2f = normalize(grlLineNearPosition - grlLinePosition);\n\n                    var grlNormal: vec4f = vec4f(-grlDir.y, grlDir.x, 0.0, 1.0);\n\n                    let grlHalfWidth: f32 = 0.5 * grlWidth;\n                    #if defined(GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM)\n                        grlNormal.x *= -grlHalfWidth;\n                        grlNormal.y *= -grlHalfWidth;\n                    #else\n                        grlNormal.x *= grlHalfWidth;\n                        grlNormal.y *= grlHalfWidth;\n                    #endif\n\n                    grlNormal *= uniforms.grl_projection;\n\n                    #if defined(GREASED_LINE_SIZE_ATTENUATION)\n                        grlNormal.x *= grlFinalPosition.w;\n                        grlNormal.y *= grlFinalPosition.w;\n\n                        let pr = vec4f(uniforms.grl_aspect_resolution_lineWidth.yz, 0.0, 1.0) * uniforms.grl_projection;\n                        grlNormal.x /= pr.x;\n                        grlNormal.y /= pr.y;\n                    #endif\n\n                    vertexOutputs.position = vec4f(grlFinalPosition.xy + grlNormal.xy * grlSide, grlFinalPosition.z, grlFinalPosition.w);\n                    vertexOutputs.vPositionW = vertexOutputs.position.xyz;\n                \n                #else\n                    vertexOutputs.grlCounters = input.grl_counters;\n                #endif\n                "
            };
            return ws && (ss["!vertexOutputs\\.position\\s=\\sscene\\.viewProjection\\s\\*\\sworldPos;"] = "//"), ss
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
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const us = this._colors?.length ?? 0;
        if (this._colors = ss, null !== ss && 0 !== ss.length) {
          if (!ws || Gs)
            if (this.colorsTexture && us === ss.length && !Gs) {
              const ws = mu.Color3toRGBAUint8(ss);
              this.colorsTexture.update(ws)
            } else this.colorsTexture?.dispose(), this.colorsTexture = mu.CreateColorsTexture(`${this._material.name}-colors-texture`, ss, this.colorsSampling, this._scene)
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
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        null === this._color && null !== ss || null !== this._color && null === ss ? (this._color = ss, ws || this.markAllDefinesAsDirty()) : this._color = ss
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
          ws = {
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
        return this._colors && (ws.colors = this._colors), this._color && (ws.color = this._color), ss.greasedLineMaterialOptions = ws, ss
      }
      parse(ss, ws, Gs) {
        super.parse(ss, ws, Gs);
        const us = ss.greasedLineMaterialOptions;
        this.colorsTexture?.dispose(), us.color && this.setColor(us.color, !0), us.colorDistributionType && (this.colorsDistributionType = us.colorDistributionType), us.colors && (this.colors = us.colors), us.colorsSampling && (this.colorsSampling = us.colorsSampling), us.colorMode && (this.colorMode = us.colorMode), us.useColors && (this.useColors = us.useColors), us.visibility && (this.visibility = us.visibility), us.useDash && (this.useDash = us.useDash), us.dashCount && (this.dashCount = us.dashCount), us.dashRatio && (this.dashRatio = us.dashRatio), us.dashOffset && (this.dashOffset = us.dashOffset), us.width && (this.width = us.width), us.sizeAttenuation && (this.sizeAttenuation = us.sizeAttenuation), us.resolution && (this.resolution = us.resolution), this.colors ? this.colorsTexture = mu.CreateColorsTexture(`${this._material.name}-colors-texture`, this.colors, this.colorsSampling, ws) : mu.PrepareEmptyColorsTexture(ws), this.markAllDefinesAsDirty()
      }
      copyTo(ss) {
        const ws = ss;
        ws.colorsTexture?.dispose(), this._colors && (ws.colorsTexture = mu.CreateColorsTexture(`${ws._material.name}-colors-texture`, this._colors, ws.colorsSampling, this._scene)), ws.setColor(this.color, !0), ws.colorsDistributionType = this.colorsDistributionType, ws.colorsSampling = this.colorsSampling, ws.colorMode = this.colorMode, ws.useColors = this.useColors, ws.visibility = this.visibility, ws.useDash = this.useDash, ws.dashCount = this.dashCount, ws.dashRatio = this.dashRatio, ws.dashOffset = this.dashOffset, ws.width = this.width, ws.sizeAttenuation = this.sizeAttenuation, ws.resolution = this.resolution, ws.markAllDefinesAsDirty()
      }
      _isGLSL(ss) {
        return 0 === ss || this._forceGLSL
      }
    }
    ru.GREASED_LINE_MATERIAL_NAME = "GreasedLinePluginMaterial", ru.ForceGLSL = !1;
    var Du = Gs(44907),
      yu = Gs(44917),
      Fu = Gs(42718),
      zu = Gs(44976),
      Ou = Gs(44358);
    class Iu extends zu.p {
      constructor(ss, ws, us) {
        const ns = ws.NP(),
          cs = ns.isWebGPU && !(us.forceGLSL || Iu.ForceGLSL),
          Es = ["COLOR_DISTRIBUTION_TYPE_LINE 1.", "COLOR_DISTRIBUTION_TYPE_SEGMENT 0.", "COLOR_MODE_SET 0.", "COLOR_MODE_ADD 1.", "COLOR_MODE_MULTIPLY 2."];
        ws.useRightHandedSystem && Es.push("GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM");
        const Ks = ["position", "grl_widths", "grl_offsets", "grl_colorPointers"];
        us.cameraFacing ? (Es.push("GREASED_LINE_CAMERA_FACING"), Ks.push("grl_previousAndSide", "grl_nextAndCounters")) : (Ks.push("grl_slopes"), Ks.push("grl_counters"));
        const bs = ["grlColorsWidth", "grlUseColors", "grlWidth", "grlColor", "grl_colorModeAndColorDistributionType", "grlResolution", "grlAspect", "grlAizeAttenuation", "grlDashArray", "grlDashOffset", "grlDashRatio", "grlUseDash", "grlVisibility", "grlColors"];
        if (cs || bs.push("world", "viewProjection", "view", "projection"), super(ss, ws, {
            vertex: "greasedLine",
            fragment: "greasedLine"
          }, {
            uniformBuffers: cs ? ["Scene", "Mesh"] : void 0,
            attributes: Ks,
            uniforms: bs,
            samplers: cs ? [] : ["grlColors"],
            defines: Es,
            extraInitializationsAsync: async () => {
              cs ? await Promise.all([Gs.e(700).then((() => Gs(68839))), Gs.e(757).then((() => Gs(68844)))]) : await Promise.all([Gs.e(693).then((() => Gs(68850))), Gs.e(758).then((() => Gs(68856)))])
            },
            shaderLanguage: cs ? 1 : 0
          }), this._color = fs.d.White(), this._colorsDistributionType = 0, this._colorsTexture = null, us = us || {
            color: ku.DEFAULT_COLOR
          }, this.visibility = us.visibility ?? 1, this.useDash = us.useDash ?? !1, this.dashRatio = us.dashRatio ?? .5, this.dashOffset = us.dashOffset ?? 0, this.dashCount = us.dashCount ?? 1, this.width = us.width ? us.width : us.sizeAttenuation && us.cameraFacing ? ku.DEFAULT_WIDTH_ATTENUATED : ku.DEFAULT_WIDTH, this.sizeAttenuation = us.sizeAttenuation ?? !1, this.color = us.color ?? fs.d.White(), this.useColors = us.useColors ?? !1, this.colorsDistributionType = us.colorDistributionType ?? 0, this.colorsSampling = us.colorsSampling ?? rs.d.NEAREST_NEAREST, this.colorMode = us.colorMode ?? 0, this._colors = us.colors ?? null, this._cameraFacing = us.cameraFacing ?? !0, this.resolution = us.resolution ?? new Ws.m(ns.getRenderWidth(), ns.getRenderHeight()), us.colorsTexture ? this.colorsTexture = us.colorsTexture : this._colors ? this.colorsTexture = mu.CreateColorsTexture(`${this.name}-colors-texture`, this._colors, this.colorsSampling, ws) : (this._color = this._color ?? ku.DEFAULT_COLOR, this.colorsTexture = mu.PrepareEmptyColorsTexture(ws)), cs) {
          const ss = new Ou.e;
          ss.setParameters(), ss.samplingMode = this.colorsSampling, this.setTextureSampler("grlColorsSampler", ss)
        }
        ns.VY.add((() => {
          mu.DisposeEmptyColorsTexture()
        }))
      }
      dispose() {
        this._colorsTexture && this._colorsTexture !== ku.EmptyColorsTexture && this._colorsTexture.dispose(), super.dispose()
      }
      _setColorModeAndColorDistributionType() {
        this.setVector2("grl_colorModeAndColorDistributionType", new Ws.m(this._colorMode, this._colorsDistributionType))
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
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const us = this._colors?.length ?? 0;
        if (this._colors = ss, null !== ss && 0 !== ss.length) {
          if (!ws || Gs)
            if (this._colorsTexture && us === ss.length && !Gs) {
              const ws = mu.Color3toRGBAUint8(ss);
              this._colorsTexture.update(ws)
            } else this._colorsTexture && this._colorsTexture !== ku.EmptyColorsTexture && this._colorsTexture.dispose(), this.colorsTexture = mu.CreateColorsTexture(`${this.name}-colors-texture`, ss, this.colorsSampling, this.RY())
        } else {
          this._colorsTexture && this._colorsTexture !== ku.EmptyColorsTexture && this._colorsTexture.dispose();
          const ss = this.RY();
          ss && (this.colorsTexture = mu.PrepareEmptyColorsTexture(ss))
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
        this._useColors = ss, this.setFloat("grlUseColors", mu.BooleanToNumber(ss))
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
        this._useDash = ss, this.setFloat("grlUseDash", mu.BooleanToNumber(ss))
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
        this._sizeAttenuation = ss, this.setFloat("grlSizeAttenuation", mu.BooleanToNumber(ss))
      }
      get color() {
        return this._color
      }
      set color(ss) {
        this.setColor(ss)
      }
      setColor(ss) {
        ss = ss ?? ku.DEFAULT_COLOR, this._color = ss, this.setColor3("grlColor", ss)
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
          ws = {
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
        return this._colors && (ws.colors = this._colors), ss.greasedLineMaterialOptions = ws, ss
      }
      parse(ss, ws, Gs) {
        const us = ss.greasedLineMaterialOptions;
        this._colorsTexture?.dispose(), us.color && (this.color = us.color), us.colorDistributionType && (this.colorsDistributionType = us.colorDistributionType), us.colorsSampling && (this.colorsSampling = us.colorsSampling), us.colorMode && (this.colorMode = us.colorMode), us.useColors && (this.useColors = us.useColors), us.visibility && (this.visibility = us.visibility), us.useDash && (this.useDash = us.useDash), us.dashCount && (this.dashCount = us.dashCount), us.dashRatio && (this.dashRatio = us.dashRatio), us.dashOffset && (this.dashOffset = us.dashOffset), us.width && (this.width = us.width), us.sizeAttenuation && (this.sizeAttenuation = us.sizeAttenuation), us.resolution && (this.resolution = us.resolution), us.colors ? this.colorsTexture = mu.CreateColorsTexture(`${this.name}-colors-texture`, us.colors, this.colorsSampling, this.RY()) : this.colorsTexture = mu.PrepareEmptyColorsTexture(ws), this._cameraFacing = us.cameraFacing ?? !0, this.setDefine("GREASED_LINE_CAMERA_FACING", this._cameraFacing)
      }
    }
    var eu, Bu, Hu;
    Iu.ForceGLSL = !1,
      function(ss) {
        ss[ss.POINTS_MODE_POINTS = 0] = "POINTS_MODE_POINTS", ss[ss.POINTS_MODE_PATHS = 1] = "POINTS_MODE_PATHS"
      }(eu || (eu = {})),
      function(ss) {
        ss[ss.FACES_MODE_SINGLE_SIDED = 0] = "FACES_MODE_SINGLE_SIDED", ss[ss.FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING = 1] = "FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING", ss[ss.FACES_MODE_DOUBLE_SIDED = 2] = "FACES_MODE_DOUBLE_SIDED"
      }(Bu || (Bu = {})),
      function(ss) {
        ss[ss.AUTO_DIRECTIONS_FROM_FIRST_SEGMENT = 0] = "AUTO_DIRECTIONS_FROM_FIRST_SEGMENT", ss[ss.AUTO_DIRECTIONS_FROM_ALL_SEGMENTS = 1] = "AUTO_DIRECTIONS_FROM_ALL_SEGMENTS", ss[ss.AUTO_DIRECTIONS_ENHANCED = 2] = "AUTO_DIRECTIONS_ENHANCED", ss[ss.AUTO_DIRECTIONS_FACE_TO = 3] = "AUTO_DIRECTIONS_FACE_TO", ss[ss.AUTO_DIRECTIONS_NONE = 99] = "AUTO_DIRECTIONS_NONE"
      }(Hu || (Hu = {}));
    class Tu extends Du.d {
      constructor(ss, ws, Gs) {
        super(ss, ws, null, null, !1, !1), this.name = ss, this._options = Gs, this._lazy = !1, this._updatable = !1, this._engine = ws.NP(), this._lazy = Gs.lazy ?? !1, this._updatable = Gs.updatable ?? !1, this._vertexPositions = [], this._indices = [], this._uvs = [], this._points = [], this._colorPointers = Gs.colorPointers ?? [], this._widths = Gs.widths ?? new Array(Gs.points.length).fill(1)
      }
      getClassName() {
        return "GreasedLineMesh"
      }
      _updateWidthsWithValue(ss) {
        let ws = 0;
        for (const us of this._points) ws += us.length;
        const Gs = ws / 3 * 2 - this._widths.length;
        for (let us = 0; us < Gs; us++) this._widths.push(ss)
      }
      updateLazy() {
        this._setPoints(this._points), this._options.colorPointers || this._updateColorPointers(), this._createVertexBuffers(this._options.ribbonOptions?.smoothShading), !this.iP && this.refreshBoundingInfo(), this.greasedLineMaterial?.updateLazy()
      }
      addPoints(ss, ws) {
        for (const Gs of ss) this._points.push(Gs);
        this._lazy || this.setPoints(this._points, ws)
      }
      dispose(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super.dispose(ss, ws)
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
        this.material instanceof Iu && this.material.setDefine("GREASED_LINE_USE_OFFSETS", ss?.length > 0), this._offsets = ss, this._offsetsBuffer ? this._offsetsBuffer.update(ss) : this._createOffsetsBuffer(ss)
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
        if (this.material && this.material instanceof Iu) return this.material;
        const ss = this.material?.pluginManager?.getPlugin(ru.GREASED_LINE_MATERIAL_NAME);
        return ss || void 0
      }
      get points() {
        const ss = [];
        return Fu.b.DeepCopy(this._points, ss), ss
      }
      setPoints(ss, ws) {
        this._points = mu.ConvertPoints(ss, ws?.pointsOptions ?? this._options.pointsOptions), this._updateWidths(), ws?.colorPointers || this._updateColorPointers(), this._setPoints(this._points, ws)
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
        const ws = new yu.e;
        return ws.positions = this._vertexPositions, ws.indices = this._indices, ws.uvs = this._uvs, ss && (ws.normals = [], yu.e.ComputeNormals(this._vertexPositions, this._indices, ws.normals)), ws.applyToMesh(this, this._options.updatable), ws
      }
      _createOffsetsBuffer(ss) {
        const ws = this._scene.NP(),
          Gs = new Vs.c(ws, ss, this._updatable, 3);
        this.setVerticesBuffer(Gs.createVertexBuffer("grl_offsets", 0, 3)), this._offsetsBuffer = Gs
      }
    }
    class hu {
      constructor(ss, ws) {
        this._indicesAccessorMap = new Map, this._vertexBufferViewMap = new Map, this._vertexAccessorMap = new Map, this._remappedBufferView = new Map, this._meshMorphTargetMap = new Map, this._vertexMapColorAlpha = new Map, this._exportedNodes = new Set, this._meshMap = new Map, this.convertedToRightHandedBuffers = new Map, this.convertToRightHanded = ss, this.wasAddedByNoopNode = ws
      }
      getIndicesAccessor(ss, ws, Gs, us, ns) {
        return this._indicesAccessorMap.get(ss)?.get(ws)?.get(Gs)?.get(us)?.get(ns)
      }
      setIndicesAccessor(ss, ws, Gs, us, ns, cs) {
        let Es = this._indicesAccessorMap.get(ss);
        Es || (Es = new Map, this._indicesAccessorMap.set(ss, Es));
        let Ks = Es.get(ws);
        Ks || (Ks = new Map, Es.set(ws, Ks));
        let bs = Ks.get(Gs);
        bs || (bs = new Map, Ks.set(Gs, bs));
        let os = bs.get(us);
        os || (os = new Map, bs.set(us, os)), os.set(ns, cs)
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
      setVertexBufferView(ss, ws) {
        this._vertexBufferViewMap.set(ss, ws)
      }
      setRemappedBufferView(ss, ws, Gs) {
        this._remappedBufferView.set(ss, new Map), this._remappedBufferView.get(ss).set(ws, Gs)
      }
      getRemappedBufferView(ss, ws) {
        return this._remappedBufferView.get(ss)?.get(ws)
      }
      getVertexAccessor(ss, ws, Gs) {
        return this._vertexAccessorMap.get(ss)?.get(ws)?.get(Gs)
      }
      setVertexAccessor(ss, ws, Gs, us) {
        let ns = this._vertexAccessorMap.get(ss);
        ns || (ns = new Map, this._vertexAccessorMap.set(ss, ns));
        let cs = ns.get(ws);
        cs || (cs = new Map, ns.set(ws, cs)), cs.set(Gs, us)
      }
      hasVertexColorAlpha(ss) {
        return this._vertexMapColorAlpha.get(ss) || !1
      }
      setHasVertexColorAlpha(ss, ws) {
        return this._vertexMapColorAlpha.set(ss, ws)
      }
      getMesh(ss) {
        return this._meshMap.get(ss)
      }
      setMesh(ss, ws) {
        this._meshMap.set(ss, ws)
      }
      bindMorphDataToMesh(ss, ws) {
        const Gs = this._meshMorphTargetMap.get(ss) || [];
        this._meshMorphTargetMap.set(ss, Gs), -1 === Gs.indexOf(ws) && Gs.push(ws)
      }
      getMorphTargetsFromMesh(ss) {
        return this._meshMorphTargetMap.get(ss)
      }
    }
    class Su {
      _ApplyExtension(ss, ws, Gs, us) {
        if (Gs >= ws.length) return Promise.resolve(ss);
        const ns = us(ws[Gs], ss);
        return ns ? ns.then((async ss => ss ? await this._ApplyExtension(ss, ws, Gs + 1, us) : null)) : this._ApplyExtension(ss, ws, Gs + 1, us)
      }
      _ApplyExtensions(ss, ws) {
        const Gs = [];
        for (const us of Su._ExtensionNames) Gs.push(this._extensions[us]);
        return this._ApplyExtension(ss, Gs, 0, ws)
      }
      _extensionsPostExportNodeAsync(ss, ws, Gs, us, ns) {
        return this._ApplyExtensions(ws, ((ws, cs) => ws.postExportNodeAsync && ws.postExportNodeAsync(ss, cs, Gs, us, ns, this._bufferManager)))
      }
      _extensionsPostExportMaterialAsync(ss, ws, Gs) {
        return this._ApplyExtensions(ws, ((ws, us) => ws.postExportMaterialAsync && ws.postExportMaterialAsync(ss, us, Gs)))
      }
      async _extensionsPostExportMaterialAdditionalTexturesAsync(ss, ws, Gs) {
        const us = [];
        return await Promise.all(Su._ExtensionNames.map((async ns => {
          const cs = this._extensions[ns];
          if (cs.postExportMaterialAdditionalTexturesAsync) {
            const ns = await cs.postExportMaterialAdditionalTexturesAsync(ss, ws, Gs);
            us.push(...ns)
          }
        }))), us
      }
      _extensionsPostExportTextures(ss, ws, Gs) {
        for (const us of Su._ExtensionNames) {
          const ns = this._extensions[us];
          ns.postExportTexture && ns.postExportTexture(ss, ws, Gs)
        }
      }
      _extensionsPostExportMeshPrimitive(ss) {
        for (const ws of Su._ExtensionNames) {
          const Gs = this._extensions[ws];
          Gs.postExportMeshPrimitive && Gs.postExportMeshPrimitive(ss, this._bufferManager, this._accessors)
        }
      }
      async _extensionsPreGenerateBinaryAsync() {
        for (const ss of Su._ExtensionNames) {
          const ws = this._extensions[ss];
          ws.preGenerateBinaryAsync && await ws.preGenerateBinaryAsync(this._bufferManager)
        }
      }
      _forEachExtensions(ss) {
        for (const ws of Su._ExtensionNames) {
          const Gs = this._extensions[ws];
          Gs.enabled && ss(Gs)
        }
      }
      _extensionsOnExporting() {
        this._forEachExtensions((ss => {
          var ws, Gs, us;
          ss.wasUsed && ((ws = this._glTF).extensionsUsed || (ws.extensionsUsed = []), -1 === this._glTF.extensionsUsed.indexOf(ss.name) && this._glTF.extensionsUsed.push(ss.name), ss.required && ((Gs = this._glTF).extensionsRequired || (Gs.extensionsRequired = []), -1 === this._glTF.extensionsRequired.indexOf(ss.name) && this._glTF.extensionsRequired.push(ss.name)), (us = this._glTF).extensions || (us.extensions = {}), ss.onExporting && ss.onExporting())
        }))
      }
      _loadExtensions() {
        for (const ss of Su._ExtensionNames) {
          const ws = Su._ExtensionFactories[ss](this);
          this._extensions[ss] = ws
        }
      }
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ks.c.LastCreatedScene,
          ws = arguments.length > 1 ? arguments[1] : void 0;
        if (this._glTF = {
            asset: {
              generator: `Babylon.js v${qs.d.Version}`,
              version: "2.0"
            }
          }, this._animations = [], this._accessors = [], this._bufferViews = [], this._cameras = [], this._images = [], this._materials = [], this._meshes = [], this._nodes = [], this._samplers = [], this._scenes = [], this._skins = [], this._textures = [], this._imageData = {}, this._shouldUseGlb = !1, this._materialExporter = new BG(this), this._extensions = {}, this._bufferManager = new cu, this._shouldExportNodeMap = new Map, this._nodeMap = new Map, this._animationGroupMap = new Map, this._materialMap = new Map, this._camerasMap = new Map, this._nodesCameraMap = new Map, this._skinMap = new Map, this._nodesSkinMap = new Map, this._materialNeedsUVsSet = new Set, !ss) throw new Error("No scene available to export");
        this._babylonScene = ss, this._options = {
          shouldExportNode: () => !0,
          shouldExportAnimation: () => !0,
          metadataSelector: ss => ss?.iL?.extras,
          animationSampleRate: 1 / 60,
          exportWithoutWaitingForScene: !1,
          exportUnusedUVs: !1,
          removeNoopRootNodes: !0,
          includeCoordinateSystemConversionNodes: !1,
          meshCompressionMethod: "None",
          khrInteractivity: void 0,
          ...ws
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
      static RegisterExtension(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        Su.UnregisterExtension(ss) && ns.Tools.Warn(`Extension with the name ${ss} already exists`), Su._ExtensionFactories[ss] = ws;
        const us = Gs ?? 0;
        Su._ExtensionOrders[ss] = us;
        let cs = Su._ExtensionNames.length;
        for (let ns = 0; ns < Su._ExtensionNames.length; ns++) {
          const ss = Su._ExtensionNames[ns];
          if (us < Su._ExtensionOrders[ss]) {
            cs = ns;
            break
          }
        }
        Su._ExtensionNames.splice(cs, 0, ss)
      }
      static UnregisterExtension(ss) {
        if (!Su._ExtensionFactories[ss]) return !1;
        delete Su._ExtensionFactories[ss], delete Su._ExtensionOrders[ss];
        const ws = Su._ExtensionNames.indexOf(ss);
        return -1 !== ws && Su._ExtensionNames.splice(ws, 1), !0
      }
      _generateJSON(ss, ws, Gs) {
        const us = {
          byteLength: ss
        };
        return us.byteLength && (this._glTF.buffers = [us]), this._nodes && this._nodes.length && (this._glTF.nodes = this._nodes), this._meshes && this._meshes.length && (this._glTF.meshes = this._meshes), this._scenes && this._scenes.length && (this._glTF.scenes = this._scenes, this._glTF.Zq = 0), this._cameras && this._cameras.length && (this._glTF.cameras = this._cameras), this._bufferViews && this._bufferViews.length && (this._glTF.bufferViews = this._bufferViews), this._accessors && this._accessors.length && (this._glTF.accessors = this._accessors), this._animations && this._animations.length && (this._glTF.animations = this._animations), this._materials && this._materials.length && (this._glTF.materials = this._materials), this._textures && this._textures.length && (this._glTF.textures = this._textures), this._samplers && this._samplers.length && (this._glTF.samplers = this._samplers), this._skins && this._skins.length && (this._glTF.skins = this._skins), this._images && this._images.length && (this._glTF.images = this._images), this._shouldUseGlb || (us.uri = ws + ".bin"), Gs ? JSON.stringify(this._glTF, null, 2) : JSON.stringify(this._glTF)
      }
      async generateGLTFAsync(ss) {
        const ws = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const Gs = this._generateJSON(ws.byteLength, ss, !0),
          us = new Blob([ws], {
            type: "application/octet-stream"
          }),
          ns = ss + ".gltf",
          cs = ss + ".bin",
          Es = new os;
        if (Es.files[ns] = Gs, Es.files[cs] = us, this._imageData)
          for (const Ks in this._imageData) Es.files[Ks] = this._imageData[Ks];
        return Es
      }
      async _generateBinaryAsync() {
        return await this._exportSceneAsync(), await this._extensionsPreGenerateBinaryAsync(), this._bufferManager.generateBinary(this._bufferViews)
      }
      _getPadding(ss) {
        const ws = ss % 4;
        return 0 === ws ? ws : 4 - ws
      }
      async generateGLBAsync(ss) {
        this._shouldUseGlb = !0;
        const ws = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const Gs = this._generateJSON(ws.byteLength),
          us = ss + ".glb";
        let ns, cs = Gs.length;
        if ("undefined" !== typeof TextEncoder) {
          ns = (new TextEncoder).encode(Gs), cs = ns.length
        }
        const Es = this._getPadding(cs),
          Ks = this._getPadding(ws.byteLength),
          bs = 28 + cs + Es + ws.byteLength + Ks,
          Zs = new uu(bs);
        if (Zs.writeUInt32(1179937895), Zs.writeUInt32(2), Zs.writeUInt32(bs), Zs.writeUInt32(cs + Es), Zs.writeUInt32(1313821514), ns) Zs.writeTypedArray(ns);
        else {
          const ss = "_".charCodeAt(0);
          for (let ws = 0; ws < cs; ++ws) {
            const us = Gs.charCodeAt(ws);
            us != Gs.codePointAt(ws) ? Zs.writeUInt8(ss) : Zs.writeUInt8(us)
          }
        }
        for (let os = 0; os < Es; ++os) Zs.writeUInt8(32);
        Zs.writeUInt32(ws.byteLength + Ks), Zs.writeUInt32(5130562), Zs.writeTypedArray(ws);
        for (let os = 0; os < Ks; ++os) Zs.writeUInt8(0);
        const Us = new os;
        return Us.files[us] = new Blob([Zs.getOutputData()], {
          type: "application/octet-stream"
        }), Us
      }
      _setNodeTransformation(ss, ws, Gs) {
        if (ws.getPivotPoint().equalsWithEpsilon(RG, hG.d) || ns.Tools.Warn("Pivot points are not supported in the glTF serializer"), !ws.position.equalsWithEpsilon(RG, hG.d)) {
          const ns = us.TmpVectors.AP[0].iW(ws.position);
          Gs && fG(ns), ss.translation = ns.MJs()
        }
        ws.Ro.equalsWithEpsilon(VG, hG.d) || (ss.scale = ws.Ro.MJs());
        const cs = ws.rotationQuaternion?.clone() || us.Quaternion.FromEulerAngles(ws.rotation.x, ws.rotation.y, ws.rotation.z);
        cs.equalsWithEpsilon(WG, hG.d) || (Gs && NG(cs), ss.rotation = cs.normalize().MJs())
      }
      _setCameraTransformation(ss, ws, Gs) {
        const ns = us.TmpVectors.AP[0],
          cs = us.TmpVectors.Quaternion[0],
          Es = ws.getWorldMatrix();
        if (ws.parent) {
          const ss = ws.parent.getWorldMatrix().invertToRef(us.TmpVectors.Matrix[0]);
          Es.multiplyToRef(ss, us.TmpVectors.Matrix[1]).decompose(void 0, cs, ns)
        } else Es.decompose(void 0, cs, ns);
        ns.equalsWithEpsilon(RG, hG.d) || (Gs && fG(ns), ss.translation = ns.MJs()), Gs && NG(cs), this._babylonScene.useRightHandedSystem || XG(cs), cs.equalsWithEpsilon(WG, hG.d) || (ss.rotation = cs.MJs())
      }
      _listAvailableCameras() {
        for (const ss of this._babylonScene.cameras) {
          const ws = {
            type: ss.mode === Eu.e.PERSPECTIVE_CAMERA ? "perspective" : "orthographic"
          };
          if (ss.name && (ws.name = ss.name), "perspective" === ws.type) ws.perspective = {
            aspectRatio: ss.NP().getAspectRatio(ss),
            yfov: ss.fovMode === Eu.e.FOVMODE_VERTICAL_FIXED ? ss.fov : ss.fov * ss.NP().getAspectRatio(ss),
            znear: ss.minZ,
            zfar: ss.maxZ
          };
          else if ("orthographic" === ws.type) {
            const Gs = ss.orthoLeft && ss.orthoRight ? .5 * (ss.orthoRight - ss.orthoLeft) : .5 * ss.NP().getRenderWidth(),
              us = ss.orthoBottom && ss.orthoTop ? .5 * (ss.orthoTop - ss.orthoBottom) : .5 * ss.NP().getRenderHeight();
            ws.orthographic = {
              xmag: Gs,
              ymag: us,
              znear: ss.minZ,
              zfar: ss.maxZ
            }
          }
          this._camerasMap.set(ss, ws)
        }
      }
      _exportAndAssignCameras() {
        const ss = Array.from(this._camerasMap.values());
        for (const ws of ss) {
          const ss = this._nodesCameraMap.get(ws);
          if (void 0 !== ss) {
            this._cameras.push(ws);
            for (const ws of ss) ws.camera = this._cameras.length - 1
          }
        }
      }
      _listAvailableSkeletons() {
        for (const ss of this._babylonScene.skeletons) {
          if (ss.bones.length <= 0) continue;
          const ws = {
            joints: []
          };
          this._skinMap.set(ss, ws)
        }
      }
      _exportAndAssignSkeletons(ss) {
        for (const Gs of this._babylonScene.skeletons) {
          if (Gs.bones.length <= 0) continue;
          const cs = this._skinMap.get(Gs);
          if (void 0 == cs) continue;
          const Es = {};
          let Ks = -1;
          for (let ss = 0; ss < Gs.bones.length; ++ss) {
            const ws = Gs.bones[ss],
              us = ws.getIndex() ?? ss; - 1 !== us && (Es[us] = ws, us > Ks && (Ks = us))
          }
          const bs = [];
          for (let Gs = 0; Gs <= Ks; ++Gs) {
            const Ks = Es[Gs],
              os = Ks.getTransformNode(),
              Zs = os ? this._nodeMap.get(os) : void 0;
            if (void 0 === Zs) {
              ns.Tools.Warn("Exporting a bone without a linked transform node is currently unsupported.");
              continue
            }
            cs.joints.push(Zs);
            const Us = Ks.getAbsoluteInverseBindMatrix().clone();
            ss.has(os) && (ws = Us, SG.invertToRef(us.TmpVectors.Matrix[0]).multiplyToRef(ws, ws).multiplyToRef(SG, ws)), bs.push(Us)
          }
          const os = this._nodesSkinMap.get(cs);
          if (cs.joints.length > 0 && void 0 !== os) {
            const ss = new Float32Array(16 * bs.length);
            bs.forEach(((ws, Gs) => {
              ss.set(ws.m, 16 * Gs)
            }));
            const ws = this._bufferManager.createBufferView(ss);
            this._accessors.push(this._bufferManager.createAccessor(ws, "MAT4", 5126, bs.length)), cs.inverseBindMatrices = this._accessors.length - 1, this._skins.push(cs);
            const Gs = this._skins.length - 1;
            for (const us of os) us.skin = Gs
          }
        }
        var ws
      }
      async _exportSceneAsync() {
        const ss = {
          nodes: []
        };
        if (this._babylonScene.metadata) {
          const ws = this._options.metadataSelector(this._babylonScene.metadata);
          ws && (ss.extras = ws)
        }
        const ws = new Array,
          Gs = new Array,
          us = new Array,
          ns = this._options.removeNoopRootNodes && !this._options.khrInteractivity;
        let cs;
        if (ns && !this._options.includeCoordinateSystemConversionNodes)
          for (const os of this._babylonScene.animationGroups)
            for (const ss of os.targetedAnimations) {
              const ws = ss.target;
              ws instanceof Us.b && !ws.parent && (cs ?? (cs = new Set)).add(ws)
            }
        for (const os of this._babylonScene.rootNodes) {
          const ss = os.animations,
            Es = !!ss && ss.length > 0 || cs?.has(os);
          ns && !this._options.includeCoordinateSystemConversionNodes && tG(os, this._babylonScene.useRightHandedSystem) && !Es ? us.push(...os.getChildren()) : this._babylonScene.useRightHandedSystem ? ws.push(os) : Gs.push(os)
        }
        this._listAvailableCameras(), this._listAvailableSkeletons();
        const Es = new hu(!0, !1);
        ss.nodes.push(...await this._exportNodesAsync(Gs, Es));
        const Ks = new hu(!1, !1);
        ss.nodes.push(...await this._exportNodesAsync(ws, Ks));
        const bs = new hu(!1, !0);
        ss.nodes.push(...await this._exportNodesAsync(us, bs)), ss.nodes.length && this._scenes.push(ss), this._exportAndAssignCameras(), this._exportAndAssignSkeletons(Es.getNodesSet()), this._babylonScene.animationGroups.length && Pu._CreateNodeAndMorphAnimationFromAnimationGroups(this._babylonScene, this._animations, this._nodeMap, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, Es.getNodesSet(), this._options.shouldExportAnimation, this._animationGroupMap)
      }
      _getNodeIndex(ss) {
        return this._nodeMap.get(ss)
      }
      _getAnimationIndex(ss) {
        return this._animationGroupMap.get(ss)
      }
      _getCameraIndex(ss) {
        const ws = this._camerasMap.get(ss);
        if (!ws) return;
        const Gs = this._cameras.indexOf(ws);
        return Gs >= 0 ? Gs : void 0
      }
      _getMaterialIndex(ss) {
        return this._materialMap.get(ss)
      }
      _getRootIndex(ss, ws) {
        switch (ss) {
          case "nodes":
            return this._getNodeIndex(ws);
          case "animations":
            return this._getAnimationIndex(ws);
          case "cameras":
            return this._getCameraIndex(ws);
          case "materials":
            return this._getMaterialIndex(ws);
          case "meshes": {
            const ss = this._getNodeIndex(ws);
            return void 0 === ss ? void 0 : this._nodes[ss]?.mesh
          }
          case "textures":
            return this._materialExporter.getTextureInfo(ws)?.index;
          case "images": {
            const ss = this._materialExporter.getTextureInfo(ws)?.index;
            if (void 0 === ss) return;
            const Gs = this._textures[ss];
            for (const ws of ["KHR_texture_basisu", "EXT_texture_webp", "EXT_texture_avif"]) {
              const ss = Gs?.extensions?.[ws]?.source;
              if ("number" === typeof ss) return ss
            }
            return Gs?.source
          }
          case "samplers": {
            const ss = this._materialExporter.getTextureInfo(ws)?.index;
            return void 0 === ss ? void 0 : this._textures[ss]?.sampler
          }
          case "skins": {
            const ss = this._skinMap.get(ws),
              Gs = ss ? this._skins.indexOf(ss) : -1;
            return Gs >= 0 ? Gs : void 0
          }
          case "scenes":
            return ws === this._babylonScene && this._scenes.length > 0 ? 0 : void 0
        }
      }
      _setNodeExtension(ss, ws, Gs) {
        const us = this._nodes[ss];
        if (!us) throw new Error(`Cannot write ${ws}: glTF node ${ss} does not exist.`);
        us.extensions || (us.extensions = {}), us.extensions[ws] = Gs
      }
      _shouldExportNode(ss) {
        let ws = this._shouldExportNodeMap.get(ss);
        return void 0 === ws && (ws = this._options.shouldExportNode(ss), this._shouldExportNodeMap.set(ss, ws)), ws
      }
      async _exportNodesAsync(ss, ws) {
        const Gs = new Array;
        this._exportBuffers(ss, ws);
        for (const us of ss) await this._exportNodeAsync(us, Gs, ws);
        return Gs
      }
      _collectBuffers(ss, ws, Gs, us, ns) {
        if (this._shouldExportNode(ss) && ss instanceof Ps.e && ss.geometry) {
          const cs = ss.geometry.getVertexBuffers();
          if (cs)
            for (const us in cs) {
              if (!YG(us)) continue;
              const Es = cs[us];
              ns.setHasVertexColorAlpha(Es, ss.hasVertexAlpha);
              const Ks = Es._buffer,
                bs = ws.get(Ks) || [];
              ws.set(Ks, bs), -1 === bs.indexOf(Es) && bs.push(Es);
              const os = Gs.get(Es) || [];
              Gs.set(Es, os), -1 === os.indexOf(ss) && os.push(ss)
            }
          const Es = ss.morphTargetManager;
          if (Es)
            for (let ws = 0; ws < Es.numTargets; ws++) {
              const Gs = Es.getTarget(ws),
                ns = us.get(Gs) || [];
              us.set(Gs, ns), -1 === ns.indexOf(ss) && ns.push(ss)
            }
        }
        for (const cs of ss.getChildren()) this._collectBuffers(cs, ws, Gs, us, ns)
      }
      _exportBuffers(ss, ws) {
        const Gs = new Map,
          us = new Map,
          ns = new Map;
        for (const Ks of ss) this._collectBuffers(Ks, Gs, us, ns, ws);
        const cs = Array.from(Gs.keys());
        for (const Ks of cs) {
          const ss = Ks.getData();
          if (!ss) throw new Error("Buffer data is not available");
          const ns = Gs.get(Ks);
          if (!ns) continue;
          const cs = ns[0].byteStride;
          if (ns.some((ss => ss.byteStride !== cs))) throw new Error("Vertex buffers pointing to the same buffer must have the same byte stride");
          const Es = iG(ss).slice();
          for (const ws of ns) {
            const ss = us.get(ws),
              {
                byteOffset: Gs,
                byteStride: ns,
                componentCount: cs,
                type: Ks,
                count: bs,
                normalized: os,
                kind: Us
              } = pG(ws, ss);
            switch (Us) {
              case Zs.f.NormalKind:
              case Zs.f.TangentKind:
                (0, HG.h)(Es, Gs, ns, cs, Ks, bs, os, (ss => {
                  const ws = Math.sqrt(ss[0] * ss[0] + ss[1] * ss[1] + ss[2] * ss[2]);
                  if (ws > 0) {
                    const Gs = 1 / ws;
                    ss[0] *= Gs, ss[1] *= Gs, ss[2] *= Gs
                  }
                }));
                break;
              case Zs.f.ColorKind: {
                const ws = ss.filter((ss => ss.material instanceof Ku.StandardMaterial || null == ss.material)).length;
                if (0 == ws) break;
                if (ws != ss.length) {
                  Os.c.Warn("Not converting vertex color space, as buffer is shared by StandardMaterials and other material types. Results may look incorrect.");
                  break
                }
                Ks == Zs.f.UNSIGNED_BYTE && Os.c.Warn("Converting uint8 vertex colors to linear space. Results may look incorrect.");
                const us = new Qs.Color3,
                  Us = new Qs.d,
                  Ps = this._babylonScene.NP().useExactSrgbConversions;
                (0, HG.h)(Es, Gs, ns, cs, Ks, bs, os, (ss => {
                  3 === ss.length ? (us.Zo(ss, 0), us.toLinearSpaceToRef(us, Ps), us.toArray(ss, 0)) : (Us.Zo(ss, 0), Us.toLinearSpaceToRef(Us, Ps), Us.toArray(ss, 0))
                }))
              }
            }
          }
          if (ws.convertToRightHanded) {
            for (const ss of ns) {
              const ws = us.get(ss),
                {
                  byteOffset: Gs,
                  byteStride: ns,
                  componentCount: cs,
                  type: Ks,
                  count: bs,
                  normalized: os,
                  kind: Us
                } = pG(ss, ws);
              switch (Us) {
                case Zs.f.PositionKind:
                case Zs.f.NormalKind:
                case Zs.f.TangentKind:
                  (0, HG.h)(Es, Gs, ns, cs, Ks, bs, os, (ss => {
                    ss[0] = -ss[0]
                  }))
              }
            }
            ws.convertedToRightHandedBuffers.set(Ks, Es)
          }
          const bs = this._bufferManager.createBufferView(Es, cs);
          ws.setVertexBufferView(Ks, bs);
          const os = new Map;
          for (const ws of ns) {
            const ss = us.get(ws),
              {
                kind: Gs,
                totalVertices: ns
              } = pG(ws, ss);
            switch (Gs) {
              case Zs.f.MatricesIndicesKind:
              case Zs.f.MatricesIndicesExtraKind:
                if (ws.type == Zs.f.FLOAT) {
                  const ss = ws.getFloatData(ns);
                  null !== ss && os.set(ws, ss)
                }
            }
          }
          0 !== os.size && Os.c.Warn("Joint indices conversion needed: some joint indices are stored as floats in Babylon but GLTF requires UNSIGNED BYTES. We will perform the conversion but this might lead to unused data in the buffer.");
          const Us = Array.from(os.keys());
          for (const Gs of Us) {
            const ss = os.get(Gs);
            if (!ss) continue;
            const us = ss.some((ss => ss >= 256)),
              ns = new(us ? Uint16Array : Uint8Array)(ss.length);
            for (let ws = 0; ws < ss.length; ws++) ns[ws] = ss[ws];
            const cs = this._bufferManager.createBufferView(ns, 4 * (us ? 2 : 1));
            ws.setRemappedBufferView(Ks, Gs, cs)
          }
        }
        const Es = Array.from(ns.keys());
        for (const Ks of Es) {
          const ss = ns.get(Ks);
          if (!ss) continue;
          const Gs = xu(Ks, ss[0], this._bufferManager, this._bufferViews, this._accessors, ws.convertToRightHanded);
          for (const us of ss) ws.bindMorphDataToMesh(us, Gs)
        }
      }
      async _exportNodeAsync(ss, ws, Gs) {
        let us = this._nodeMap.get(ss);
        if (void 0 !== us) return void(ws.includes(us) || ws.push(us));
        const ns = await this._createNodeAsync(ss, Gs);
        if (ns) {
          us = this._nodes.length, this._nodes.push(ns), this._nodeMap.set(ss, us), Gs.pushExportedNode(ss), ws.push(us);
          const cs = {
              name: "runtime animations",
              channels: [],
              samplers: []
            },
            Es = [];
          this._babylonScene.animationGroups.length || (Pu._CreateMorphTargetAnimationFromMorphTargetAnimations(ss, cs, Es, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, Gs.convertToRightHanded, this._options.shouldExportAnimation), ss.animations.length && Pu._CreateNodeAnimationFromNodeAnimations(ss, cs, Es, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, Gs.convertToRightHanded, this._options.shouldExportAnimation)), cs.channels.length && cs.samplers.length && this._animations.push(cs), Es.forEach((ss => {
            ss.channels.length && ss.samplers.length && this._animations.push(ss)
          }))
        }
        const cs = ns ? [] : ws;
        for (const Es of ss.getChildren()) await this._exportNodeAsync(Es, cs, Gs);
        ns && cs.length && (ns.children = cs)
      }
      async _createNodeAsync(ss, ws) {
        if (!this._shouldExportNode(ss)) return null;
        const Gs = {};
        if (ss.name && (Gs.name = ss.name), ss.metadata) {
          const ws = this._options.metadataSelector(ss.metadata);
          ws && (Gs.extras = ws)
        }
        if (ss instanceof Us.b && (this._setNodeTransformation(Gs, ss, ws.convertToRightHanded), ss instanceof Ps.e)) {
          const us = ss instanceof xs.d ? ss.dbs : ss;
          if (us.JI && us.JI.length > 0 && (Gs.mesh = await this._exportMeshAsync(us, ws)), ss.skeleton) {
            const ws = this._skinMap.get(ss.skeleton);
            void 0 !== ws && (void 0 === this._nodesSkinMap.get(ws) && this._nodesSkinMap.set(ws, []), this._nodesSkinMap.get(ws)?.push(Gs))
          }
        }
        if (ss instanceof TG.g) {
          const us = this._camerasMap.get(ss);
          if (us) {
            void 0 === this._nodesCameraMap.get(us) && this._nodesCameraMap.set(us, []), this._setCameraTransformation(Gs, ss, ws.convertToRightHanded);
            const ns = ss.parent;
            if (null !== ns && dG(ss, ns)) {
              const ss = this._nodeMap.get(ns);
              if (void 0 !== ss) {
                const ws = this._nodes[ss];
                return AG(Gs, ws), this._nodesCameraMap.get(us)?.push(ws), null
              }
            }
            this._nodesCameraMap.get(us)?.push(Gs)
          }
        }
        return await this._extensionsPostExportNodeAsync("exportNodeAsync", Gs, ss, this._nodeMap, ws.convertToRightHanded) ? Gs : (Os.c.Warn(`Not exporting node ${ss.name}`), null)
      }
      _exportIndices(ss, ws, Gs, us, ns, Es, Ks, bs, os) {
        let Zs = null;
        os.mode = function(ss) {
          switch (ss) {
            case cs.b.TriangleFillMode:
              return 4;
            case cs.b.TriangleStripDrawMode:
              return 5;
            case cs.b.TriangleFanDrawMode:
              return 6;
            case cs.b.PointListDrawMode:
            case cs.b.PointFillMode:
              return 0;
            case cs.b.LineLoopDrawMode:
              return 2;
            case cs.b.LineListDrawMode:
              return 1;
            case cs.b.LineStripDrawMode:
              return 3
          }
          throw new Error(`Unknown fill mode: ${ss}`)
        }(Es);
        const Us = Ks !== cs.b.CounterClockWiseSideOrientation && function(ss) {
          switch (ss) {
            case cs.b.TriangleFillMode:
            case cs.b.TriangleStripDrawMode:
            case cs.b.TriangleFanDrawMode:
              return !0
          }
          return !1
        }(Es);
        if (Us) {
          if (Es === cs.b.TriangleStripDrawMode || Es === cs.b.TriangleFanDrawMode) throw new Error("Triangle strip/fan fill mode is not implemented");
          const Ks = ws ? new Uint32Array(us) : new Uint16Array(us);
          if (ss)
            for (let ws = 0; ws + 2 < us; ws += 3) Ks[ws] = ss[Gs + ws] + ns, Ks[ws + 1] = ss[Gs + ws + 2] + ns, Ks[ws + 2] = ss[Gs + ws + 1] + ns;
          else
            for (let ss = 0; ss + 2 < us; ss += 3) Ks[ss] = ss, Ks[ss + 1] = ss + 2, Ks[ss + 2] = ss + 1;
          Zs = Ks
        } else if (ss && 0 !== ns) {
          const cs = ws ? new Uint32Array(us) : new Uint16Array(us);
          for (let ws = 0; ws < us; ws++) cs[ws] = ss[Gs + ws] + ns;
          Zs = cs
        } else ss && (Zs = function(ss, ws, Gs, us) {
          let ns = ss;
          return 0 === ws && Gs === ss.length || (ns = Array.isArray(ss) ? ss.slice(ws, ws + Gs) : ss.subarray(ws, ws + Gs)), ns instanceof Int32Array ? new Uint32Array(ns.buffer, ns.byteOffset, ns.length) : Array.isArray(ns) ? us ? new Uint32Array(ns) : new Uint16Array(ns) : ns
        }(ss, Gs, us, ws));
        if (Zs) {
          let cs = bs.getIndicesAccessor(ss, Gs, us, ns, Us);
          if (void 0 === cs) {
            const Es = this._bufferManager.createBufferView(Zs),
              Ks = ws ? 5125 : 5123;
            this._accessors.push(this._bufferManager.createAccessor(Es, "SCALAR", Ks, us, 0)), cs = this._accessors.length - 1, bs.setIndicesAccessor(ss, Gs, us, ns, Us, cs)
          }
          os.indices = cs
        }
      }
      _exportVertexBuffer(ss, ws, Gs, us, ns, cs) {
        const Es = ss.getKind();
        if (!YG(Es)) return;
        if (Es.startsWith("uv") && !this._options.exportUnusedUVs && (!ws || !this._materialNeedsUVsSet.has(ws))) return;
        let Ks = ns.getVertexAccessor(ss, Gs, us);
        if (void 0 === Ks) {
          const ws = ns.convertedToRightHandedBuffers.get(ss._buffer) || ss._buffer.getData(),
            cs = Es === Zs.f.PositionKind ? function(ss, ws, Gs, us) {
              const {
                byteOffset: ns,
                byteStride: cs,
                type: Es,
                normalized: Ks
              } = ws, bs = ws.getSize(), os = new Array(bs).fill(1 / 0), Zs = new Array(bs).fill(-1 / 0);
              return (0, HG.h)(ss, ns + Gs * cs, cs, bs, Es, us * bs, Ks, (ss => {
                for (let ws = 0; ws < bs; ws++) os[ws] = Math.min(os[ws], ss[ws]), Zs[ws] = Math.max(Zs[ws], ss[ws])
              })), {
                min: os,
                max: Zs
              }
            }(ws, ss, Gs, us) : void 0,
            bs = (Es === Zs.f.MatricesIndicesKind || Es === Zs.f.MatricesIndicesExtraKind) && ss.type === Zs.f.FLOAT,
            os = bs ? Zs.f.UNSIGNED_BYTE : ss.type,
            Us = bs ? void 0 : ss.normalized,
            Ps = bs ? ns.getRemappedBufferView(ss._buffer, ss) : ns.getVertexBufferView(ss._buffer),
            xs = ss.byteOffset + Gs * ss.byteStride;
          this._accessors.push(this._bufferManager.createAccessor(Ps, function(ss, ws) {
            if (ss == Zs.f.ColorKind) return ws ? "VEC4" : "VEC3";
            switch (ss) {
              case Zs.f.PositionKind:
              case Zs.f.NormalKind:
                return "VEC3";
              case Zs.f.TangentKind:
              case Zs.f.MatricesIndicesKind:
              case Zs.f.MatricesIndicesExtraKind:
              case Zs.f.MatricesWeightsKind:
              case Zs.f.MatricesWeightsExtraKind:
                return "VEC4";
              case Zs.f.UVKind:
              case Zs.f.UV2Kind:
              case Zs.f.UV3Kind:
              case Zs.f.UV4Kind:
              case Zs.f.UV5Kind:
              case Zs.f.UV6Kind:
                return "VEC2"
            }
            throw new Error(`Unknown kind ${ss}`)
          }(Es, ns.hasVertexColorAlpha(ss)), os, us, xs, cs, Us)), Ks = this._accessors.length - 1, ns.setVertexAccessor(ss, Gs, us, Ks)
        }
        cs.attributes[function(ss) {
          switch (ss) {
            case Zs.f.PositionKind:
              return "POSITION";
            case Zs.f.NormalKind:
              return "NORMAL";
            case Zs.f.TangentKind:
              return "TANGENT";
            case Zs.f.ColorKind:
              return "COLOR_0";
            case Zs.f.UVKind:
              return "TEXCOORD_0";
            case Zs.f.UV2Kind:
              return "TEXCOORD_1";
            case Zs.f.UV3Kind:
              return "TEXCOORD_2";
            case Zs.f.UV4Kind:
              return "TEXCOORD_3";
            case Zs.f.UV5Kind:
              return "TEXCOORD_4";
            case Zs.f.UV6Kind:
              return "TEXCOORD_5";
            case Zs.f.MatricesIndicesKind:
              return "JOINTS_0";
            case Zs.f.MatricesIndicesExtraKind:
              return "JOINTS_1";
            case Zs.f.MatricesWeightsKind:
              return "WEIGHTS_0";
            case Zs.f.MatricesWeightsExtraKind:
              return "WEIGHTS_1"
          }
          throw new Error(`Unknown kind: ${ss}`)
        }(Es)] = Ks
      }
      async _exportMaterialAsync(ss, ws, Gs, us) {
        let ns = this._materialMap.get(ss);
        if (void 0 === ns) {
          const us = ws && Object.keys(ws).some((ss => ss.startsWith("uv")));
          if ((ss = ss instanceof Ju.b ? ss.Ous[Gs.materialIndex] : ss) instanceof Dw) ns = await this._materialExporter.exportPBRMaterialAsync(ss, us);
          else if (ss instanceof Ku.StandardMaterial) ns = await this._materialExporter.exportStandardMaterialAsync(ss, us);
          else {
            if (!(ss instanceof wG)) return void Os.c.Warn(`Unsupported material '${ss.name}' with type ${ss.getClassName()}`);
            ns = await this._materialExporter.exportOpenPBRMaterialAsync(ss, us)
          }
          this._materialMap.set(ss, ns)
        }
        us.material = ns
      }
      async _exportMeshAsync(ss, ws) {
        let Gs = ws.getMesh(ss);
        if (void 0 !== Gs) return Gs;
        const us = {
          primitives: []
        };
        Gs = this._meshes.length, this._meshes.push(us), ws.setMesh(ss, Gs);
        const ns = ss.isUnIndexed ? null : ss.lJs(),
          Es = ss.geometry?.getVertexBuffers(),
          Ks = ws.getMorphTargetsFromMesh(ss),
          bs = ss instanceof qu.e,
          os = ss instanceof Tu,
          Zs = ss.JI;
        if (Es && Zs && Zs.length > 0)
          for (const Us of Zs) {
            const Gs = {
                attributes: {}
              },
              Zs = Us.sx() || this._babylonScene.defaultMaterial;
            if (os) {
              const ws = {
                  name: Zs.name
                },
                us = ss,
                ns = Qs.Color3.White(),
                cs = us.material?.alpha ?? 1,
                Es = us.greasedLineMaterial?.color ?? ns;
              (!Es.equalsWithEpsilon(ns, hG.d) || cs < 1) && (ws.pbrMetallicRoughness = {
                baseColorFactor: [...Es.MJs(), cs]
              }), this._materials.push(ws), Gs.material = this._materials.length - 1
            } else if (bs) {
              const ws = {
                  name: Zs.name
                },
                us = ss;
              (!us.color.equalsWithEpsilon(Qs.Color3.White(), hG.d) || us.alpha < 1) && (ws.pbrMetallicRoughness = {
                baseColorFactor: [...us.color.MJs(), us.alpha]
              }), this._materials.push(ws), Gs.material = this._materials.length - 1
            } else await this._exportMaterialAsync(Zs, Es, Us, Gs);
            const Ps = bs || os ? cs.b.LineListDrawMode : ss.overrideRenderingFillMode ?? Zs.fillMode;
            let xs = Zs._getEffectiveOrientation(ss);
            ws.wasAddedByNoopNode && !ss.RY().useRightHandedSystem && (xs = xs === cs.b.ClockWiseSideOrientation ? cs.b.CounterClockWiseSideOrientation : cs.b.ClockWiseSideOrientation), this._exportIndices(ns, ns ? (0, HG.b)(ns, Us.indexCount, Us.indexStart, Us.verticesStart) : Us.verticesCount > 65535, ns ? Us.indexStart : Us.verticesStart, ns ? Us.indexCount : Us.verticesCount, -Us.verticesStart, Ps, xs, ws, Gs);
            for (const ss of Object.values(Es)) this._exportVertexBuffer(ss, Zs, Us.verticesStart, Us.verticesCount, ws, Gs);
            if (Ks) {
              Gs.targets = [];
              for (const ss of Ks) Gs.targets.push(ss.attributes)
            }
            us.primitives.push(Gs), this._extensionsPostExportMeshPrimitive(Gs)
          }
        if (Ks) {
          us.weights = [], us.extras || (us.extras = {}), us.extras.targetNames = [];
          for (const ss of Ks) us.weights.push(ss.influence), us.extras.targetNames.push(ss.name)
        }
        return Gs
      }
    }
    Su._ExtensionNames = new Array, Su._ExtensionFactories = {}, Su._ExtensionOrders = {};
    class tu {
      static async GLTFAsync(ss, ws, Gs) {
        Gs && Gs.exportWithoutWaitingForScene || await ss.whenReadyAsync();
        const us = new Su(ss, Gs),
          ns = await us.generateGLTFAsync(ws.replace(/\.[^/.]+$/, ""));
        return us.dispose(), ns
      }
      static async GLBAsync(ss, ws, Gs) {
        Gs && Gs.exportWithoutWaitingForScene || await ss.whenReadyAsync();
        const us = new Su(ss, Gs),
          ns = await us.generateGLBAsync(ws.replace(/\.[^/.]+$/, ""));
        return us.dispose(), ns
      }
    }
    const Ru = "EXT_mesh_gpu_instancing";

    function Wu(ss, ws) {
      const Gs = new Float32Array(3 * ws);
      for (let us = 0; us < ws; us++) Gs[3 * us + 0] = ss[4 * us + 0], Gs[3 * us + 1] = ss[4 * us + 1], Gs[3 * us + 2] = ss[4 * us + 2];
      return Gs
    }
    class Vu {
      constructor(ss) {
        this.name = Ru, this.enabled = !0, this.required = !1, this._instanceColorWarned = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportNodeAsync(ss, ws, Gs, us, ns, cs) {
        return await new Promise((ss => {
          if (ws && Gs instanceof Du.d && Gs.hasThinInstances && this._exporter) {
            this._wasUsed = !0;
            const ss = Ws.o.Zero(),
              us = Ws.g.Identity(),
              Es = Ws.o.One(),
              Ks = Gs.thinInstanceGetWorldMatrices(),
              bs = Ws.l.AP[2],
              os = Ws.l.Quaternion[1],
              Zs = Ws.l.AP[3];
            let Us = !1,
              Ps = !1,
              xs = !1;
            const qs = new Float32Array(3 * Gs.Kus),
              ks = new Float32Array(4 * Gs.Kus),
              Qs = new Float32Array(3 * Gs.Kus);
            let Ms = 0;
            for (const ws of Ks) ws.decompose(Zs, os, bs), ns && (fG(bs), NG(os)), qs.set(bs.MJs(), 3 * Ms), ks.set(os.normalize().MJs(), 4 * Ms), Qs.set(Zs.MJs(), 3 * Ms), Us = Us || !bs.equalsWithEpsilon(ss), Ps = Ps || !os.equalsWithEpsilon(us), xs = xs || !Zs.equalsWithEpsilon(Es), Ms++;
            const ls = {
              attributes: {}
            };
            Us && (ls.attributes.TRANSLATION = this._buildAccessor(qs, "VEC3", Gs.Kus, cs)), Ps && (ls.attributes.ROTATION = this._buildAccessor(ks, "VEC4", Gs.Kus, cs)), xs && (ls.attributes.SCALE = this._buildAccessor(Qs, "VEC3", Gs.Kus, cs));
            let Cs = Gs._userThinInstanceBuffersStorage?.data?.instanceColor;
            if (Cs) {
              const ss = Gs.Kus,
                ws = "VEC3";
              Gs.hasVertexAlpha && Cs.length === 4 * ss ? (this._instanceColorWarned || (Os.c.Warn("EXT_mesh_gpu_instancing: Exporting instance colors as RGB, alpha channel of instance color is not exported"), this._instanceColorWarned = !0), Cs = Wu(Cs, ss)) : Cs.length === 4 * ss && (Cs = Wu(Cs, ss)), Cs.length === 3 * ss && (ls.attributes._COLOR_0 = this._buildAccessor(Cs, ws, ss, cs))
            }
            ws.extensions = ws.extensions || {}, ws.extensions[Ru] = ls
          }
          ss(ws)
        }))
      }
      _buildAccessor(ss, ws, Gs, us) {
        const ns = us.createBufferView(ss),
          cs = us.createAccessor(ns, ws, 5126, Gs);
        return this._exporter._accessors.push(cs), this._exporter._accessors.length - 1
      }
    }
    let Lu = !1;

    function pu() {
      Lu || (Lu = !0, Su.RegisterExtension(Ru, (ss => new Vu(ss))))
    }
    Gs(44991);
    pu();
    var vu = Gs(57745);

    function Yu(ss, ws, Gs, us) {
      const ns = ss;
      let cs = null,
        Es = null,
        Ks = null,
        bs = null;
      const os = {},
        Zs = ws.find((ss => "POSITION" === ss.dracoName));
      if (!Zs) throw new Error("Draco: Missing position attribute for encoding.");
      if (!Gs) {
        const ss = Zs.data.length / Zs.size;
        Gs = new(ss > 65535 ? Uint32Array : Uint16Array)(ss);
        for (let ws = 0; ws < ss; ws++) Gs[ws] = ws
      }
      try {
        cs = new ns.Encoder, Es = new ns.MeshBuilder, Ks = new ns.Mesh, Es.AddFacesToMesh(Ks, Gs.length / 3, Gs);
        const ss = new Map([
          [Float32Array, (ss, ws, Gs, us, ns, cs) => ss.AddFloatAttribute(ws, Gs, us, ns, cs)],
          [Uint32Array, (ss, ws, Gs, us, ns, cs) => ss.AddUInt32Attribute(ws, Gs, us, ns, cs)],
          [Uint16Array, (ss, ws, Gs, us, ns, cs) => ss.AddUInt16Attribute(ws, Gs, us, ns, cs)],
          [Uint8Array, (ss, ws, Gs, us, ns, cs) => ss.AddUInt8Attribute(ws, Gs, us, ns, cs)],
          [Int32Array, (ss, ws, Gs, us, ns, cs) => ss.AddInt32Attribute(ws, Gs, us, ns, cs)],
          [Int16Array, (ss, ws, Gs, us, ns, cs) => ss.AddInt16Attribute(ws, Gs, us, ns, cs)],
          [Int8Array, (ss, ws, Gs, us, ns, cs) => ss.AddInt8Attribute(ws, Gs, us, ns, cs)]
        ]);
        for (const Gs of ws) {
          Gs.data instanceof Uint8ClampedArray && (Gs.data = new Uint8Array(Gs.data));
          const ws = ss.get(Gs.data.constructor),
            bs = Gs.data.length / Gs.size;
          os[Gs.kind] = ws(Es, Ks, ns[Gs.dracoName], bs, Gs.size, Gs.data), us.quantizationBits && us.quantizationBits[Gs.dracoName] && cs.SetAttributeQuantization(ns[Gs.dracoName], us.quantizationBits[Gs.dracoName])
        }
        us.method && cs.SetEncodingMethod(ns[us.method]), void 0 !== us.encodeSpeed && void 0 !== us.decodeSpeed && cs.SetSpeedOptions(us.encodeSpeed, us.decodeSpeed), bs = new ns.DracoInt8Array;
        const Zs = cs.EncodeMeshToDracoBuffer(Ks, bs);
        if (Zs <= 0) throw new Error("Draco: Failed to encode.");
        const Us = new Int8Array(Zs);
        for (let ws = 0; ws < Zs; ws++) Us[ws] = bs.GetValue(ws);
        return {
          data: Us,
          attributeIds: os
        }
      } finally {
        Ks && ns.destroy(Ks), Es && ns.destroy(Es), cs && ns.destroy(cs), bs && ns.destroy(bs)
      }
    }

    function au() {
      let ss;
      onmessage = ws => {
        const Gs = ws.data;
        switch (Gs.id) {
          case "init": {
            Gs.url && importScripts(Gs.url);
            const ws = Gs.wasmBinary ? {
              wasmBinary: Gs.wasmBinary
            } : {};
            ss = DracoEncoderModule(ws), postMessage({
              id: "initDone"
            });
            break
          }
          case "encodeMesh":
            if (!ss) throw new Error("Draco: Encoder module is not available.");
            ss.then((ss => {
              const ws = Yu(ss, Gs.attributes, Gs.indices, Gs.options);
              postMessage({
                id: "encodeMeshSuccess",
                encodedMeshData: ws
              }, ws ? [ws.data.buffer] : void 0)
            })).catch((ss => {
              postMessage({
                id: "encodeMeshError",
                errorMessage: ss.message
              })
            }))
        }
      }
    }
    class fu {
      constructor(ss) {
        if (ss.workerPool) return void(this._workerPoolPromise = Promise.resolve(ss.workerPool));
        const ws = ss.wasmBinary,
          Gs = ss.numWorkers ?? ("object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1),
          us = Gs && "function" === typeof Worker && "function" === typeof URL,
          ns = us || !ss.jsModule,
          cs = ss.wasmUrl && ss.wasmBinaryUrl && "object" === typeof WebAssembly ? {
            url: ns ? Fw.h.GetBabylonScriptURL(ss.wasmUrl, !0) : "",
            wasmBinaryPromise: ws ? Promise.resolve(ws) : Fw.h.LoadFileAsync(Fw.h.GetBabylonScriptURL(ss.wasmBinaryUrl, !0))
          } : {
            url: ns ? Fw.h.GetBabylonScriptURL(ss.fallbackUrl) : "",
            wasmBinaryPromise: Promise.resolve(void 0)
          };
        us ? this._workerPoolPromise = cs.wasmBinaryPromise.then((ss => {
          const ws = this._getWorkerContent(),
            us = URL.createObjectURL(new Blob([ws], {
              type: "application/javascript"
            }));
          return new vu.c(Gs, (() => async function(ss, ws, Gs) {
            return await new Promise(((us, ns) => {
              const cs = ws => {
                  ss.removeEventListener("error", cs), ss.removeEventListener("message", Es), ns(ws)
                },
                Es = ws => {
                  "initDone" === ws.data.id && (ss.removeEventListener("error", cs), ss.removeEventListener("message", Es), us(ss))
                };
              if (ss.addEventListener("error", cs), ss.addEventListener("message", Es), ws) {
                const us = ws.slice(0);
                ss.postMessage({
                  id: "init",
                  url: Gs,
                  wasmBinary: us
                }, [us])
              } else ss.postMessage({
                id: "init",
                url: Gs
              })
            }))
          }(new Worker(us), ss, cs.url)))
        })) : this._modulePromise = cs.wasmBinaryPromise.then((async ws => {
          if (!this._isModuleAvailable() && !ss.jsModule) {
            if (!cs.url) throw new Error("Draco codec module is not available");
            await Fw.h.LoadBabylonScriptAsync(cs.url)
          }
          return await this._createModuleAsync(ws, ss.jsModule)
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

    function Nu() {
      const ss = ss => !!ss && "object" === typeof ss;
      for (var ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
      return Gs.reduce(((ws, Gs) => {
        const us = Object.keys(Gs);
        for (const ns of us) {
          const us = ws[ns],
            cs = Gs[ns];
          Array.isArray(us) && Array.isArray(cs) ? ws[ns] = us.concat(cs) : ss(us) && ss(cs) ? ws[ns] = Nu(us, cs) : ws[ns] = cs
        }
        return ws
      }), {})
    }

    function Xu(ss) {
      return ss === Vs.h.PositionKind ? "POSITION" : ss === Vs.h.NormalKind ? "NORMAL" : ss === Vs.h.ColorKind ? "COLOR" : ss.startsWith(Vs.h.UVKind) ? "TEX_COORD" : "GENERIC"
    }
    const Au = {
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
    class du extends fu {
      static get DefaultAvailable() {
        return !!((ss = du.DefaultConfiguration).wasmUrl && (ss.wasmBinary || ss.wasmBinaryUrl) && "object" === typeof WebAssembly || ss.fallbackUrl);
        var ss
      }
      static get Default() {
        return du._Default ?? (du._Default = new du), du._Default
      }
      static ResetDefault(ss) {
        du._Default && (ss || du._Default.dispose(), du._Default = null)
      }
      _isModuleAvailable() {
        return "undefined" !== typeof DracoEncoderModule
      }
      async _createModuleAsync(ss, ws) {
        return {
          module: await (ws || DracoEncoderModule)({
            wasmBinary: ss
          })
        }
      }
      _getWorkerContent() {
        return `${Yu}(${au})()`
      }
      constructor() {
        super(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : du.DefaultConfiguration)
      }
      async _encodeAsync(ss, ws, Gs) {
        const us = Gs ? Nu(Au, Gs) : Au;
        if (this._workerPoolPromise) {
          const Gs = await this._workerPoolPromise;
          return await new Promise(((ns, cs) => {
            Gs.push(((Gs, Es) => {
              const Ks = ss => {
                  Gs.removeEventListener("error", Ks), Gs.removeEventListener("message", bs), cs(ss), Es()
                },
                bs = ss => {
                  "encodeMeshSuccess" === ss.data.id ? (Gs.removeEventListener("error", Ks), Gs.removeEventListener("message", bs), ns(ss.data.encodedMeshData), Es()) : "encodeMeshError" === ss.data.id && (Gs.removeEventListener("error", Ks), Gs.removeEventListener("message", bs), cs(new Error(ss.data.errorMessage)), Es())
                };
              Gs.addEventListener("error", Ks), Gs.addEventListener("message", bs);
              const os = [];
              for (const ws of ss) os.push(ws.data.buffer);
              ws && os.push(ws.buffer), Gs.postMessage({
                id: "encodeMesh",
                attributes: ss,
                indices: ws,
                options: us
              }, os)
            }))
          }))
        }
        if (this._modulePromise) {
          return Yu((await this._modulePromise).module, ss, ws, us)
        }
        throw new Error("Draco: Encoder module is not available")
      }
      async encodeMeshAsync(ss, ws) {
        if (0 == ss.getTotalVertices()) throw new Error("Draco: Cannot encode geometry with no vertices.");
        ss instanceof Du.d && ss.morphTargetManager && "MESH_EDGEBREAKER_ENCODING" === ws?.method && (Os.c.Warn("Draco: Cannot use EDGEBREAKER encoding method with morph targets. Falling back to SEQUENTIAL method."), ws.method = "MESH_SEQUENTIAL_ENCODING");
        const Gs = function(ss) {
            let ws = ss.lJs(void 0, !0);
            return !ws || ws instanceof Uint32Array || ws instanceof Uint16Array || (ws = ((0, HG.b)(ws, ws.length) ? Uint32Array : Uint16Array).from(ws)), ws
          }(ss),
          us = function(ss, ws) {
            const Gs = [];
            for (const us of ss.getVerticesDataKinds()) {
              if (ws?.includes(us)) {
                if (us === Vs.h.PositionKind) throw new Error("Draco: Cannot exclude position attribute from encoding.");
                continue
              }
              const ns = ss.getVertexBuffer(us),
                cs = ns.getSize(),
                Es = (0, HG.q)(ns.getData(), cs, ns.type, ns.byteOffset, ns.byteStride, ss.getTotalVertices(), !0);
              Gs.push({
                kind: us,
                dracoName: Xu(us),
                size: cs,
                data: Es
              })
            }
            return Gs
          }(ss, ws?.excludedAttributes);
        return await this._encodeAsync(us, Gs, ws)
      }
    }
    du.DefaultConfiguration = {
      wasmUrl: `${Fw.h._DefaultCdnUrl}/draco_encoder_wasm_wrapper.js`,
      wasmBinaryUrl: `${Fw.h._DefaultCdnUrl}/draco_encoder.wasm`,
      fallbackUrl: `${Fw.h._DefaultCdnUrl}/draco_encoder.js`
    }, du._Default = null;
    const iu = "KHR_draco_mesh_compression";
    class sn {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(ss) {
        this.name = iu, this.required = !0, this._bufferViewsUsed = new Set, this._accessorsUsed = new Set, this._encodePromises = [], this._wasUsed = !1, this.enabled = "Draco" === ss.options.meshCompressionMethod && du.DefaultAvailable
      }
      dispose() {}
      postExportMeshPrimitive(ss, ws, Gs) {
        if (!this.enabled) return;
        if (4 !== ss.mode && 5 !== ss.mode) return void Os.c.Warn("Cannot compress primitive with mode " + ss.mode + ".");
        const us = [],
          ns = [];
        let cs = null;
        if (void 0 !== ss.indices) {
          const Es = Gs[ss.indices],
            Ks = ws.getBufferView(Es);
          cs = ws.getData(Ks).slice(), us.push(Ks), ns.push(Es)
        }
        const Es = [];
        for (const [Zs, Us] of Object.entries(ss.attributes)) {
          const ss = Gs[Us],
            cs = ws.getBufferView(ss),
            bs = vG(ss.type),
            os = (0, HG.q)(ws.getData(cs), bs, ss.componentType, ss.byteOffset || 0, cs.byteStride || (0, HG.m)(ss.componentType) * bs, ss.count, !0);
          Es.push({
            kind: Zs,
            dracoName: (Ks = Zs, "POSITION" === Ks ? "POSITION" : "NORMAL" === Ks ? "NORMAL" : Ks.startsWith("COLOR") ? "COLOR" : Ks.startsWith("TEXCOORD") ? "TEX_COORD" : "GENERIC"),
            size: vG(ss.type),
            data: os
          }), us.push(cs), ns.push(ss)
        }
        var Ks;
        const bs = {
            method: ss.targets ? "MESH_SEQUENTIAL_ENCODING" : "MESH_EDGEBREAKER_ENCODING"
          },
          os = du.Default._encodeAsync(Es, cs, bs).then((Gs => {
            const cs = {
                bufferView: -1,
                attributes: Gs.attributeIds
              },
              Es = ws.createBufferView(Gs.data);
            ws.setBufferView(cs, Es);
            for (const ss of us) this._bufferViewsUsed.add(ss);
            for (const ss of ns) this._accessorsUsed.add(ss);
            ss.extensions || (ss.extensions = {}), ss.extensions[iu] = cs
          })).catch((ss => {
            Os.c.Error("KHR_draco_mesh_compression: Failed to export Draco-encoded primitive. Resulting glTF may be invalid. " + ss.message)
          }));
        this._encodePromises.push(os), this._wasUsed = !0
      }
      async preGenerateBinaryAsync(ss) {
        this.enabled && (await Promise.all(this._encodePromises), this._bufferViewsUsed.forEach((ws => {
          ss.getPropertiesWithBufferView(ws).every((ss => this._accessorsUsed.has(ss))) && ss.removeBufferView(ws)
        })), this._bufferViewsUsed.clear(), this._accessorsUsed.clear())
      }
    }
    let wn = !1;

    function Gn() {
      wn || (wn = !0, Su.RegisterExtension(iu, (ss => new sn(ss))))
    }
    Gn();
    var un = Gs(57455);
    const nn = "KHR_lights_punctual",
      cn = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        range: Number.MAX_VALUE
      },
      En = {
        innerConeAngle: 0,
        outerConeAngle: Math.PI / 4
      },
      Jn = Ws.o.Backward();
    class Kn {
      constructor(ss) {
        this.name = nn, this.enabled = !0, this.required = !1, this._exporter = ss
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[nn] = this._lights
      }
      async postExportNodeAsync(ss, ws, Gs, us, ns) {
        return await new Promise((cs => {
          if (!(Gs instanceof Uu.e)) return void cs(ws);
          const Es = Gs.getTypeID() == Uu.e.LIGHTTYPEID_POINTLIGHT ? "point" : Gs.getTypeID() == Uu.e.LIGHTTYPEID_DIRECTIONALLIGHT ? "directional" : Gs.getTypeID() == Uu.e.LIGHTTYPEID_SPOTLIGHT ? "spot" : null;
          if (!Es || !(Gs instanceof un.d)) return Os.c.Warn(`${ss}: Light ${Gs.name} is not supported in ${nn}`), void cs(ws);
          if (Gs.falloffType !== Uu.e.FALLOFF_GLTF && Os.c.Warn(`${ss}: Light falloff for ${Gs.name} does not match the ${nn} specification!`), !Gs.position.Eos(0, 0, 0)) {
            const ss = Ws.l.AP[0].iW(Gs.position);
            ns && fG(ss), ws.translation = ss.MJs()
          }
          if ("point" !== Es) {
            const ss = Gs.direction.normalizeToRef(Ws.l.AP[0]);
            ns && fG(ss);
            const us = Ws.g.FromUnitVectorsToRef(Jn, ss, Ws.l.Quaternion[0]);
            Ws.g.IsIdentity(us) || (ws.rotation = us.MJs())
          }
          const Ks = {
            type: Es,
            name: Gs.name,
            color: Gs.diffuse.MJs(),
            intensity: Gs.intensity,
            range: Gs.range
          };
          if (su(Ks, cn), "spot" === Es) {
            const ss = Gs;
            Ks.spot = {
              innerConeAngle: ss.innerAngle / 2,
              outerConeAngle: ss.angle / 2
            }, su(Ks.spot, En)
          }
          this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(Ks);
          const bs = {
              light: this._lights.lights.length - 1
            },
            os = Gs.parent;
          if (os && dG(Gs, os)) {
            const ss = us.get(os);
            if (ss) {
              const Gs = this._exporter._nodes[ss];
              return AG(ws, Gs), Gs.extensions || (Gs.extensions = {}), Gs.extensions[nn] = bs, void cs(null)
            }
          }
          ws.extensions || (ws.extensions = {}), ws.extensions[nn] = bs, cs(ws)
        }))
      }
    }
    let jn = !1;

    function bn() {
      jn || (jn = !0, Su.RegisterExtension(nn, (ss => new Kn(ss))))
    }
    bn();
    const Zn = "KHR_interactivity";
    class Un {
      constructor(ss) {
        this._exporter = ss, this.name = Zn, this.enabled = !!ss.options.khrInteractivity, this.required = ss.options.khrInteractivity?.required ?? !1
      }
      dispose() {
        this._exporter = null
      }
      get wasUsed() {
        return this.enabled
      }
      onExporting() {
        var ss, ws, Gs;
        const us = this._exporter.options.khrInteractivity;
        if (!us) return;
        const ns = us.build({
          getNodeCount: () => this._exporter._nodes.length,
          getNodeIndex: ss => this._exporter._getNodeIndex(ss),
          getAnimationIndex: ss => this._exporter._getAnimationIndex(ss),
          getCameraIndex: ss => this._exporter._getCameraIndex(ss),
          getMaterialIndex: ss => this._exporter._getMaterialIndex(ss),
          getRootIndex: (ss, ws) => this._exporter._getRootIndex(ss, ws),
          setNodeExtension: (ss, ws, Gs) => this._exporter._setNodeExtension(ss, ws, Gs)
        });
        this._exporter._glTF.extensions[Zn] = ns;
        for (const cs of us.additionalExtensionsUsed)(ss = this._exporter._glTF).extensionsUsed || (ss.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(cs) && this._exporter._glTF.extensionsUsed.push(cs);
        for (const cs of us.additionalExtensionsRequired)(ws = this._exporter._glTF).extensionsUsed || (ws.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(cs) && this._exporter._glTF.extensionsUsed.push(cs), (Gs = this._exporter._glTF).extensionsRequired || (Gs.extensionsRequired = []), -1 === this._exporter._glTF.extensionsRequired.indexOf(cs) && this._exporter._glTF.extensionsRequired.push(cs)
      }
    }
    let Pn = !1;

    function xn() {
      Pn || (Pn = !0, Su.RegisterExtension(Zn, (ss => new Un(ss)), 200))
    }
    xn();
    const qn = "EXT_lights_area",
      kn = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        size: 1
      },
      Qn = {
        aspect: 1
      },
      Mn = Ws.o.Backward();
    class Cn {
      constructor(ss) {
        this.name = qn, this.enabled = !0, this.required = !1, this._exporter = ss
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[qn] = this._lights
      }
      async postExportNodeAsync(ss, ws, Gs, us, ns) {
        return await new Promise((cs => {
          if (!(Gs instanceof Uu.e)) return void cs(ws);
          const Es = Gs.getTypeID() == Uu.e.LIGHTTYPEID_RECT_AREALIGHT ? "rect" : null;
          if (!Es) return Os.c.Warn(`${ss}: Light ${Gs.name} is not supported in ${qn}`), void cs(ws);
          const Ks = Gs;
          if (Ks.falloffType !== Uu.e.FALLOFF_GLTF && Os.c.Warn(`${ss}: Light falloff for ${Gs.name} does not match the ${qn} specification!`), !Ks.position.Eos(0, 0, 0)) {
            const ss = Ws.l.AP[0].iW(Ks.position);
            ns && fG(ss), ws.translation = ss.MJs()
          }
          const bs = Ws.o.Forward();
          ns && fG(bs);
          const os = Ws.g.FromUnitVectorsToRef(Mn, bs, Ws.l.Quaternion[0]);
          Ws.g.IsIdentity(os) || (ws.rotation = os.MJs());
          const Zs = {
            type: Es,
            name: Ks.name,
            color: Ks.diffuse.MJs(),
            intensity: Ks.intensity,
            size: Ks.height,
            rect: {
              aspect: Ks.width / Ks.height
            }
          };
          su(Zs, kn), Zs.rect && su(Zs.rect, Qn), this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(Zs);
          const Us = {
              light: this._lights.lights.length - 1
            },
            Ps = Gs.parent;
          if (Ps && dG(Ks, Ps)) {
            const ss = us.get(Ps);
            if (ss) {
              const Gs = this._exporter._nodes[ss];
              return AG(ws, Gs), Gs.extensions || (Gs.extensions = {}), Gs.extensions[qn] = Us, void cs(null)
            }
          }
          ws.extensions || (ws.extensions = {}), ws.extensions[qn] = Us, cs(ws)
        }))
      }
    }
    let mn = !1;

    function gn() {
      mn || (mn = !0, Su.RegisterExtension(qn, (ss => new Cn(ss))))
    }
    gn();
    const rn = "KHR_materials_anisotropy";
    class Dn {
      constructor(ss) {
        this.name = rn, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._anisoTexturesMap = {}, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, ws, Gs) {
        const us = [];
        if (Gs instanceof Dw) {
          if (Gs.anisotropy.isEnabled && !Gs.anisotropy.legacy) return Gs.anisotropy.texture && us.push(Gs.anisotropy.texture), us
        } else if (Gs instanceof wG && Gs.specularRoughnessAnisotropy > 0) {
          const ss = function(ss) {
            const ws = ss.specularRoughnessAnisotropyTexture,
              Gs = ss.geometryTangentTexture;
            return `${ws&&ws.getInternalTexture()?ws.getInternalTexture().uniqueId:"NoStrength"}_${Gs&&Gs.getInternalTexture()?Gs.getInternalTexture().uniqueId:"NoTangent"}`
          }(Gs);
          if (this._anisoTexturesMap[ss]) us.push(this._anisoTexturesMap[ss]);
          else {
            const ws = await async function(ss) {
              const ws = ss.RY(),
                Gs = ss.specularRoughnessAnisotropyTexture,
                us = ss.geometryTangentTexture;
              return Gs || us ? await jG("AnisotropyTexture", ZG(us ? bG(us, 0) : oG(1), us ? bG(us, 1) : oG(0), Gs ? bG(Gs, 0) : oG(1)), ws) : null
            }(Gs);
            ws && (us.push(ws), this._anisoTexturesMap[ss] = ws)
          }
          return us
        }
        return []
      }
      postExportMaterialAsync(ss, ws, Gs) {
        return new Promise((ss => {
          var us;
          if (Gs instanceof Dw) {
            if (!Gs.anisotropy.isEnabled || Gs.anisotropy.legacy) return void ss(ws);
            this._wasUsed = !0, ws.extensions = ws.extensions || {};
            const us = this._exporter._materialExporter.getTextureInfo(Gs.anisotropy.texture),
              ns = {
                anisotropyStrength: Gs.anisotropy.intensity,
                anisotropyRotation: Gs.anisotropy.angle,
                anisotropyTexture: us ?? void 0
              };
            null !== ns.anisotropyTexture && this._exporter._materialNeedsUVsSet.add(Gs), ws.extensions[rn] = ns
          } else if (Gs instanceof wG && Gs.specularRoughnessAnisotropy > 0) {
            this._wasUsed = !0, ws.extensions = ws.extensions || {};
            let ns = Gs.specularRoughnessTexture;
            Gs._useRoughnessFromMetallicTextureGreen && (ns = Gs.baseMetalnessTexture);
            const cs = this._anisoTexturesMap[Gs.id];
            if (!ns && !cs) {
              let us = Gs.specularRoughness,
                ns = Gs.specularRoughnessAnisotropy;
              if (!Gs._useGltfStyleAnisotropy) {
                const ss = function(ss, ws) {
                  const Gs = ss * ss,
                    us = Gs * Math.sqrt(2 / (1 + (1 - ws) * (1 - ws))),
                    ns = (1 - ws) * us;
                  return {
                    newBaseRoughness: Math.sqrt(ns),
                    newAnisotropyStrength: Math.min(Math.sqrt((us - Gs) / Math.max(1 - Gs, 1e-4)), 1)
                  }
                }(Gs.specularRoughness, Gs.specularRoughnessAnisotropy);
                us = ss.newBaseRoughness, ns = ss.newAnisotropyStrength
              }
              ws.pbrMetallicRoughness && (ws.pbrMetallicRoughness.roughnessFactor = us);
              const cs = {
                anisotropyStrength: ns,
                anisotropyRotation: Gs.geometryTangentAngle + .5 * Math.PI,
                anisotropyTexture: void 0
              };
              return ws.extensions[rn] = cs, ss(ws)
            }
            const Es = cs ? this._exporter._materialExporter.getTextureInfo(cs) : null,
              Ks = {
                anisotropyStrength: Gs.specularRoughnessAnisotropy,
                anisotropyRotation: Gs.geometryTangentAngle,
                anisotropyTexture: Es || void 0,
                extensions: {}
              };
            Gs._useGltfStyleAnisotropy || (ws.extensions.KHR_materials_openpbr = {}, (us = this._exporter._glTF).extensionsUsed || (us.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr")), this._exporter._materialNeedsUVsSet.add(Gs), ws.extensions[rn] = Ks
          }
          ss(ws)
        }))
      }
    }
    let yn = !1;

    function Fn() {
      yn || (yn = !0, Su.RegisterExtension(rn, (ss => new Dn(ss))))
    }
    Fn();
    const zn = "KHR_materials_clearcoat";

    function On(ss, ws) {
      const Gs = new es.d(ws.name, ws.RY());
      return Gs._texture = ss, Gs.coordinatesIndex = ws.coordinatesIndex, ws instanceof es.d && (Gs.uOffset = ws.uOffset, Gs.vOffset = ws.vOffset, Gs.uScale = ws.uScale, Gs.vScale = ws.vScale, Gs.wAng = ws.wAng), Gs.wrapU = ws.wrapU, Gs.wrapV = ws.wrapV, Gs
    }
    class In {
      constructor(ss) {
        this.name = zn, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = ss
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
      async postExportMaterialAdditionalTexturesAsync(ss, ws, Gs) {
        const us = [];
        if (Gs instanceof Dw) {
          if (Gs.clearCoat.isEnabled) return Gs.clearCoat.texture && us.push(Gs.clearCoat.texture), !Gs.clearCoat.useRoughnessFromMainTexture && Gs.clearCoat.textureRoughness && us.push(Gs.clearCoat.textureRoughness), Gs.clearCoat.bumpTexture && us.push(Gs.clearCoat.bumpTexture), us
        } else if (Gs instanceof wG && Gs.coatWeight > 0) {
          let ss = !1;
          if (Gs.coatWeightTexture ? Gs.coatRoughnessTexture ? Gs._useCoatRoughnessFromGreenChannel && Gs.coatWeightTexture.getInternalTexture() === Gs.coatRoughnessTexture.getInternalTexture() ? (us.push(Gs.coatWeightTexture), us.push(Gs.coatRoughnessTexture)) : ss = !0 : us.push(Gs.coatWeightTexture) : Gs.coatRoughnessTexture && (Gs._useCoatRoughnessFromGreenChannel ? us.push(Gs.coatRoughnessTexture) : ss = !0), ss) {
            const ss = function(ss) {
              const ws = ss.coatWeightTexture,
                Gs = ws && ws.getInternalTexture() ? ws.getInternalTexture().uniqueId : "NoCoat",
                us = ss.coatRoughnessTexture;
              return `${Gs}_${us&&us.getInternalTexture()?us.getInternalTexture().uniqueId:"NoRoughness"}`
            }(Gs);
            if (!this._cachedInternalTexturesMap[ss]) {
              const ws = await async function(ss) {
                const ws = ss.RY(),
                  Gs = ss.coatWeightTexture,
                  us = ss.coatRoughnessTexture;
                return Gs || us ? (await jG("CoatTexture", ZG(Gs ? bG(Gs, 0) : oG(1), us ? bG(us, ss._useCoatRoughnessFromGreenChannel ? 1 : 0) : oG(1)), ws)).getInternalTexture() : null
              }(Gs);
              ws && (this._cachedInternalTexturesMap[ss] = ws)
            }
            this._cachedInternalTexturesMap[ss] && (Gs.coatWeightTexture && (this._mergedTexturesMap[Gs.coatWeightTexture.uniqueId] = On(this._cachedInternalTexturesMap[ss], Gs.coatWeightTexture), us.push(this._mergedTexturesMap[Gs.coatWeightTexture.uniqueId])), Gs.coatRoughnessTexture && (this._mergedTexturesMap[Gs.coatRoughnessTexture.uniqueId] = On(this._cachedInternalTexturesMap[ss], Gs.coatRoughnessTexture), us.push(this._mergedTexturesMap[Gs.coatRoughnessTexture.uniqueId])))
          }
          return Gs.geometryCoatNormalTexture && us.push(Gs.geometryCoatNormalTexture), us
        }
        return []
      }
      postExportMaterialAsync(ss, ws, Gs) {
        return new Promise((ss => {
          if (Gs instanceof Dw) {
            if (!Gs.clearCoat.isEnabled) return void ss(ws);
            this._wasUsed = !0, ws.extensions = ws.extensions || {};
            const us = this._exporter._materialExporter.getTextureInfo(Gs.clearCoat.texture);
            let ns;
            ns = Gs.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(Gs.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(Gs.clearCoat.textureRoughness), Gs.clearCoat.isTintEnabled && Fw.h.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${Gs.name}`), Gs.clearCoat.remapF0OnInterfaceChange && Fw.h.Warn(`Clear Color F0 remapping is not supported for glTF export. Ignoring for: ${Gs.name}`);
            const cs = this._exporter._materialExporter.getTextureInfo(Gs.clearCoat.bumpTexture),
              Es = {
                clearcoatFactor: Gs.clearCoat.intensity,
                clearcoatTexture: us ?? void 0,
                clearcoatRoughnessFactor: Gs.clearCoat.roughness,
                clearcoatRoughnessTexture: ns ?? void 0,
                clearcoatNormalTexture: cs ?? void 0
              };
            null === Es.clearcoatTexture && null === Es.clearcoatRoughnessTexture && null === Es.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(Gs), ws.extensions[zn] = Es
          } else if (Gs instanceof wG) {
            if (0 == Gs.coatWeight) return void ss(ws);
            let us, ns, cs, Es;
            this._wasUsed = !0, ws.extensions = ws.extensions || {}, Gs.coatWeightTexture && (us = this._mergedTexturesMap[Gs.coatWeightTexture.uniqueId], ns = this._exporter._materialExporter.getTextureInfo(us)), Gs.coatRoughnessTexture && (cs = this._mergedTexturesMap[Gs.coatRoughnessTexture.uniqueId], Es = this._exporter._materialExporter.getTextureInfo(cs)), Gs.coatColorTexture && Fw.h.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${Gs.name}`);
            const Ks = this._exporter._materialExporter.getTextureInfo(Gs.geometryCoatNormalTexture),
              bs = {
                clearcoatFactor: Gs.coatWeight,
                clearcoatTexture: ns ?? void 0,
                clearcoatRoughnessFactor: Gs.coatRoughness,
                clearcoatRoughnessTexture: Es ?? void 0,
                clearcoatNormalTexture: Ks ?? void 0
              };
            null === bs.clearcoatTexture && null === bs.clearcoatRoughnessTexture && null === bs.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(Gs), ws.extensions[zn] = bs
          }
          ss(ws)
        }))
      }
    }
    let en = !1;

    function Bn() {
      en || (en = !0, Su.RegisterExtension(zn, (ss => new In(ss))))
    }
    Bn();
    const Hn = "KHR_materials_coat";

    function Tn(ss) {
      const ws = ss.coatRoughnessAnisotropyTexture,
        Gs = ss.geometryCoatTangentTexture;
      return `${ws&&ws.getInternalTexture()?ws.getInternalTexture().uniqueId:"NoStrength"}_${Gs&&Gs.getInternalTexture()?Gs.getInternalTexture().uniqueId:"NoTangent"}`
    }

    function hn(ss, ws) {
      const Gs = new es.d(ws.name, ws.RY());
      return Gs._texture = ss, Gs.coordinatesIndex = ws.coordinatesIndex, ws instanceof es.d && (Gs.uOffset = ws.uOffset, Gs.vOffset = ws.vOffset, Gs.uScale = ws.uScale, Gs.vScale = ws.vScale, Gs.wAng = ws.wAng), Gs.wrapU = ws.wrapU, Gs.wrapV = ws.wrapV, Gs
    }
    class Sn {
      constructor(ss) {
        this.name = Hn, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = ss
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
      async postExportMaterialAdditionalTexturesAsync(ss, ws, Gs) {
        const us = [];
        if (Gs instanceof Dw) {
          if (Gs.clearCoat.isEnabled) return Gs.clearCoat.texture && us.push(Gs.clearCoat.texture), !Gs.clearCoat.useRoughnessFromMainTexture && Gs.clearCoat.textureRoughness && us.push(Gs.clearCoat.textureRoughness), Gs.clearCoat.bumpTexture && us.push(Gs.clearCoat.bumpTexture), Gs.clearCoat.tintTexture && us.push(Gs.clearCoat.tintTexture), us
        } else if (Gs instanceof wG && Gs.coatWeight > 0) {
          let ss = !1;
          if (Gs.coatWeightTexture ? Gs.coatRoughnessTexture ? Gs._useCoatRoughnessFromGreenChannel && Gs.coatWeightTexture.getInternalTexture() === Gs.coatRoughnessTexture.getInternalTexture() ? (us.push(Gs.coatWeightTexture), us.push(Gs.coatRoughnessTexture)) : ss = !0 : us.push(Gs.coatWeightTexture) : Gs.coatRoughnessTexture && (Gs._useCoatRoughnessFromGreenChannel ? us.push(Gs.coatRoughnessTexture) : ss = !0), ss) {
            const ss = function(ss) {
              const ws = ss.coatWeightTexture,
                Gs = ws && ws.getInternalTexture() ? ws.getInternalTexture().uniqueId : "NoCoat",
                us = ss.coatRoughnessTexture;
              return `${Gs}_${us&&us.getInternalTexture()?us.getInternalTexture().uniqueId:"NoRoughness"}`
            }(Gs);
            if (!this._cachedInternalTexturesMap[ss]) {
              const ws = await async function(ss) {
                const ws = ss.RY(),
                  Gs = ss.coatWeightTexture,
                  us = ss.coatRoughnessTexture;
                return Gs || us ? (await jG("CoatTexture", ZG(Gs ? bG(Gs, 0) : oG(1), us ? bG(us, ss._useCoatRoughnessFromGreenChannel ? 1 : 0) : oG(1)), ws)).getInternalTexture() : null
              }(Gs);
              ws && (this._cachedInternalTexturesMap[ss] = ws)
            }
            this._cachedInternalTexturesMap[ss] && (Gs.coatWeightTexture && (this._mergedTexturesMap[Gs.coatWeightTexture.uniqueId] = hn(this._cachedInternalTexturesMap[ss], Gs.coatWeightTexture), us.push(this._mergedTexturesMap[Gs.coatWeightTexture.uniqueId])), Gs.coatRoughnessTexture && (this._mergedTexturesMap[Gs.coatRoughnessTexture.uniqueId] = hn(this._cachedInternalTexturesMap[ss], Gs.coatRoughnessTexture), us.push(this._mergedTexturesMap[Gs.coatRoughnessTexture.uniqueId])))
          }
          if (Gs.geometryCoatNormalTexture && us.push(Gs.geometryCoatNormalTexture), Gs.coatColorTexture && us.push(Gs.coatColorTexture), Gs.coatRoughnessAnisotropy > 0) {
            const ss = Tn(Gs);
            if (this._mergedTexturesMap[ss]) us.push(this._mergedTexturesMap[ss]);
            else {
              const ws = await async function(ss) {
                const ws = ss.RY(),
                  Gs = ss.coatRoughnessAnisotropyTexture,
                  us = ss.geometryCoatTangentTexture;
                return Gs || us ? await jG("AnisotropyTexture", ZG(us ? bG(us, 0) : oG(1), us ? bG(us, 1) : oG(0), Gs ? bG(Gs, 0) : oG(1)), ws) : null
              }(Gs);
              ws && (us.push(ws), this._mergedTexturesMap[ss] = ws)
            }
            return us
          }
          return us
        }
        return []
      }
      postExportMaterialAsync(ss, ws, Gs) {
        return new Promise((ss => {
          var us;
          if (Gs instanceof Dw) {
            if (!Gs.clearCoat.isEnabled) return void ss(ws);
            this._wasUsed = !0, ws.extensions = ws.extensions || {};
            const us = this._exporter._materialExporter.getTextureInfo(Gs.clearCoat.texture);
            let ns, cs;
            ns = Gs.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(Gs.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(Gs.clearCoat.textureRoughness), Gs.clearCoat.isTintEnabled && (cs = this._exporter._materialExporter.getTextureInfo(Gs.clearCoat.tintTexture));
            const Es = this._exporter._materialExporter.getTextureInfo(Gs.clearCoat.bumpTexture),
              Ks = Gs.clearCoat.indexOfRefraction,
              bs = {
                coatFactor: Gs.clearCoat.intensity,
                coatTexture: us ?? void 0,
                coatRoughnessFactor: Gs.clearCoat.roughness,
                coatRoughnessTexture: ns ?? void 0,
                coatNormalTexture: Es ?? void 0,
                coatColorFactor: Gs.clearCoat.tintColor.MJs(),
                coatColorTexture: cs ?? void 0,
                coatIor: 1.5 !== Ks ? Ks : void 0
              };
            null === bs.coatTexture && null === bs.coatRoughnessTexture && null === bs.coatRoughnessTexture && null === bs.coatColorTexture || this._exporter._materialNeedsUVsSet.add(Gs), ws.extensions[Hn] = bs
          } else if (Gs instanceof wG) {
            if (0 == Gs.coatWeight) return void ss(ws);
            let ns, cs, Es, Ks;
            this._wasUsed = !0, ws.extensions = ws.extensions || {}, Gs.coatWeightTexture && (ns = this._mergedTexturesMap[Gs.coatWeightTexture.uniqueId] ? this._mergedTexturesMap[Gs.coatWeightTexture.uniqueId] : Gs.coatWeightTexture, cs = this._exporter._materialExporter.getTextureInfo(ns)), Gs.coatRoughnessTexture && (Es = this._mergedTexturesMap[Gs.coatRoughnessTexture.uniqueId] ? this._mergedTexturesMap[Gs.coatRoughnessTexture.uniqueId] : Gs.coatRoughnessTexture, Ks = this._exporter._materialExporter.getTextureInfo(Es));
            const bs = this._exporter._materialExporter.getTextureInfo(Gs.geometryCoatNormalTexture),
              os = this._exporter._materialExporter.getTextureInfo(Gs.coatColorTexture),
              Zs = Gs.coatIor,
              Us = Gs.coatDarkening,
              Ps = Gs.coatRoughnessTexture,
              xs = Tn(Gs),
              qs = this._mergedTexturesMap[xs];
            let ks, Qs = 0,
              Ms = 0;
            if (Gs.coatRoughnessAnisotropy > 0) {
              if (Ps || qs) {
                const ss = qs ? this._exporter._materialExporter.getTextureInfo(qs) : null;
                Qs = Gs.coatRoughnessAnisotropy, Ms = Gs.geometryCoatTangentAngle, ks = ss || void 0
              } else {
                let ss = Gs.coatRoughness,
                  us = Gs.coatRoughnessAnisotropy;
                if (!Gs._useGltfStyleAnisotropy) {
                  const ws = function(ss, ws) {
                    const Gs = ss * ss,
                      us = Gs * Math.sqrt(2 / (1 + (1 - ws) * (1 - ws))),
                      ns = (1 - ws) * us;
                    return {
                      newBaseRoughness: Math.sqrt(ns),
                      newAnisotropyStrength: Math.min(Math.sqrt((us - Gs) / Math.max(1 - Gs, 1e-4)), 1)
                    }
                  }(Gs.coatRoughness, Gs.coatRoughnessAnisotropy);
                  ss = ws.newBaseRoughness, us = ws.newAnisotropyStrength
                }
                ws.pbrMetallicRoughness && (ws.pbrMetallicRoughness.roughnessFactor = ss), Qs = us, Ms = Gs.geometryCoatTangentAngle + .5 * Math.PI, ks = void 0
              }
              Gs._useGltfStyleAnisotropy || (ws.extensions.KHR_materials_openpbr = {}, (us = this._exporter._glTF).extensionsUsed || (us.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr"))
            }
            const ls = {
              coatFactor: Gs.coatWeight,
              coatTexture: cs ?? void 0,
              coatRoughnessFactor: Gs.coatRoughness,
              coatRoughnessTexture: Ks ?? void 0,
              coatNormalTexture: bs ?? void 0,
              coatColorFactor: Gs.coatColor.MJs(),
              coatColorTexture: os ?? void 0,
              coatIor: 1.5 !== Zs ? Zs : void 0,
              coatDarkeningFactor: 1 !== Us ? Us : void 0,
              coatAnisotropyRotation: Ms,
              coatAnisotropyStrength: Qs,
              coatAnisotropyTexture: ks
            };
            null === ls.coatTexture && null === ls.coatRoughnessTexture && null === ls.coatRoughnessTexture && null === ls.coatAnisotropyTexture && null === ls.coatColorTexture || this._exporter._materialNeedsUVsSet.add(Gs), ws.extensions[Hn] = ls
          }
          ss(ws)
        }))
      }
    }
    let tn = !1;

    function Rn() {
      tn || (tn = !0, Su.RegisterExtension(Hn, (ss => new Sn(ss))))
    }
    Rn();
    let Wn = (() => {
      var ss, ws, Gs, us, ns, Es, Ks, bs, os, Zs, Us, Ps, xs, qs, ks, Qs, Ms, ls, Cs, ms, gs, rs, Ds, ys, Os, Is, es, Bs, Hs, Ts, Ss, ts, Rs, Ws, Vs, Ls, ps, vs, Ys, as, Ns, Xs, As, ds, is, sw, ww, Gw, uw, nw, Ew, Jw, Kw, jw, bw, ow, Zw, Uw, Pw, xw, qw, kw, Qw, Mw, lw, Cw, mw;
      let gw, rw, Fw, zw, Ow, Iw, ew, Bw, Hw, Tw, hw, Sw, tw, Rw, Ww, Vw, Lw, pw, vw, Yw, aw, fw, Nw, Xw, Aw, dw, iw, sG, wG, GG, uG, nG, cG, EG, JG, KG, jG, bG, oG, ZG, UG, PG, xG, qG, kG, QG, MG, lG, CG, mG, gG, rG, DG, yG, FG, zG, OG, IG, eG, BG, HG, TG, hG, SG, tG, RG, WG, VG, LG = Dw,
        pG = [],
        vG = [],
        YG = [],
        aG = [],
        fG = [],
        NG = [],
        XG = [],
        AG = [],
        dG = [],
        iG = [],
        su = [],
        wu = [],
        Gu = [],
        uu = [],
        nu = [],
        cu = [],
        Eu = [],
        Ju = [],
        Ku = [],
        ju = [],
        bu = [],
        ou = [],
        Zu = [],
        Uu = [],
        Pu = [],
        xu = [],
        qu = [],
        ku = [],
        Qu = [],
        Mu = [],
        lu = [],
        Cu = [],
        mu = [],
        gu = [],
        ru = [],
        Du = [],
        yu = [],
        Fu = [],
        zu = [],
        Ou = [],
        Iu = [],
        eu = [],
        Bu = [],
        Hu = [],
        Tu = [],
        hu = [],
        Su = [],
        tu = [],
        Ru = [],
        Wu = [],
        Vu = [],
        Lu = [],
        pu = [],
        vu = [],
        Yu = [],
        au = [],
        fu = [],
        Nu = [],
        Xu = [],
        Au = [],
        du = [],
        iu = [],
        sn = [],
        wn = [],
        Gn = [],
        un = [],
        nn = [],
        cn = [],
        En = [],
        Jn = [],
        Kn = [],
        jn = [],
        bn = [],
        Zn = [],
        Un = [],
        Pn = [],
        xn = [],
        qn = [],
        kn = [],
        Qn = [],
        Mn = [],
        Cn = [],
        mn = [],
        gn = [],
        rn = [],
        Dn = [],
        yn = [],
        Fn = [],
        zn = [],
        On = [],
        In = [],
        en = [],
        Bn = [],
        Hn = [],
        Tn = [],
        hn = [],
        Sn = [],
        tn = [],
        Rn = [],
        Wn = [],
        Vn = [],
        Ln = [],
        pn = [],
        vn = [],
        Yn = [],
        an = [],
        fn = [],
        Nn = [],
        Xn = [],
        An = [],
        dn = [],
        sc = [],
        wc = [],
        Gc = [],
        uc = [],
        nc = [],
        cc = [],
        Ec = [],
        Jc = [],
        Kc = [],
        jc = [],
        bc = [],
        oc = [],
        Zc = [],
        Uc = [],
        Pc = [],
        xc = [],
        qc = [],
        kc = [],
        Qc = [],
        Mc = [],
        lc = [],
        Cc = [];
      return ss = class extends LG {
        get directIntensity() {
          return (0, Fs.b)(this, ws, "f")
        }
        set directIntensity(ss) {
          (0, Fs.e)(this, ws, ss, "f")
        }
        get emissiveIntensity() {
          return (0, Fs.b)(this, Gs, "f")
        }
        set emissiveIntensity(ss) {
          (0, Fs.e)(this, Gs, ss, "f")
        }
        get environmentIntensity() {
          return (0, Fs.b)(this, us, "f")
        }
        set environmentIntensity(ss) {
          (0, Fs.e)(this, us, ss, "f")
        }
        get specularIntensity() {
          return (0, Fs.b)(this, ns, "f")
        }
        set specularIntensity(ss) {
          (0, Fs.e)(this, ns, ss, "f")
        }
        get disableBumpMap() {
          return (0, Fs.b)(this, Es, "f")
        }
        set disableBumpMap(ss) {
          (0, Fs.e)(this, Es, ss, "f")
        }
        get albedoTexture() {
          return (0, Fs.b)(this, Ks, "f")
        }
        set albedoTexture(ss) {
          (0, Fs.e)(this, Ks, ss, "f")
        }
        get baseWeightTexture() {
          return (0, Fs.b)(this, bs, "f")
        }
        set baseWeightTexture(ss) {
          (0, Fs.e)(this, bs, ss, "f")
        }
        get baseDiffuseRoughnessTexture() {
          return (0, Fs.b)(this, os, "f")
        }
        set baseDiffuseRoughnessTexture(ss) {
          (0, Fs.e)(this, os, ss, "f")
        }
        get ambientTexture() {
          return (0, Fs.b)(this, Zs, "f")
        }
        set ambientTexture(ss) {
          (0, Fs.e)(this, Zs, ss, "f")
        }
        get ambientTextureStrength() {
          return (0, Fs.b)(this, Us, "f")
        }
        set ambientTextureStrength(ss) {
          (0, Fs.e)(this, Us, ss, "f")
        }
        get ambientTextureImpactOnAnalyticalLights() {
          return (0, Fs.b)(this, Ps, "f")
        }
        set ambientTextureImpactOnAnalyticalLights(ss) {
          (0, Fs.e)(this, Ps, ss, "f")
        }
        get opacityTexture() {
          return (0, Fs.b)(this, xs, "f")
        }
        set opacityTexture(ss) {
          (0, Fs.e)(this, xs, ss, "f")
        }
        get reflectionTexture() {
          return (0, Fs.b)(this, qs, "f")
        }
        set reflectionTexture(ss) {
          (0, Fs.e)(this, qs, ss, "f")
        }
        get emissiveTexture() {
          return (0, Fs.b)(this, ks, "f")
        }
        set emissiveTexture(ss) {
          (0, Fs.e)(this, ks, ss, "f")
        }
        get reflectivityTexture() {
          return (0, Fs.b)(this, Qs, "f")
        }
        set reflectivityTexture(ss) {
          (0, Fs.e)(this, Qs, ss, "f")
        }
        get metallicTexture() {
          return (0, Fs.b)(this, Ms, "f")
        }
        set metallicTexture(ss) {
          (0, Fs.e)(this, Ms, ss, "f")
        }
        get metallic() {
          return (0, Fs.b)(this, ls, "f")
        }
        set metallic(ss) {
          (0, Fs.e)(this, ls, ss, "f")
        }
        get roughness() {
          return (0, Fs.b)(this, Cs, "f")
        }
        set roughness(ss) {
          (0, Fs.e)(this, Cs, ss, "f")
        }
        get metallicF0Factor() {
          return (0, Fs.b)(this, ms, "f")
        }
        set metallicF0Factor(ss) {
          (0, Fs.e)(this, ms, ss, "f")
        }
        get metallicReflectanceColor() {
          return (0, Fs.b)(this, gs, "f")
        }
        set metallicReflectanceColor(ss) {
          (0, Fs.e)(this, gs, ss, "f")
        }
        get useOnlyMetallicFromMetallicReflectanceTexture() {
          return (0, Fs.b)(this, rs, "f")
        }
        set useOnlyMetallicFromMetallicReflectanceTexture(ss) {
          (0, Fs.e)(this, rs, ss, "f")
        }
        get metallicReflectanceTexture() {
          return (0, Fs.b)(this, Ds, "f")
        }
        set metallicReflectanceTexture(ss) {
          (0, Fs.e)(this, Ds, ss, "f")
        }
        get reflectanceTexture() {
          return (0, Fs.b)(this, ys, "f")
        }
        set reflectanceTexture(ss) {
          (0, Fs.e)(this, ys, ss, "f")
        }
        get microSurfaceTexture() {
          return (0, Fs.b)(this, Os, "f")
        }
        set microSurfaceTexture(ss) {
          (0, Fs.e)(this, Os, ss, "f")
        }
        get bumpTexture() {
          return (0, Fs.b)(this, Is, "f")
        }
        set bumpTexture(ss) {
          (0, Fs.e)(this, Is, ss, "f")
        }
        get lightmapTexture() {
          return (0, Fs.b)(this, es, "f")
        }
        set lightmapTexture(ss) {
          (0, Fs.e)(this, es, ss, "f")
        }
        get refractionTexture() {
          return this.subSurface.refractionTexture
        }
        set refractionTexture(ss) {
          this.subSurface.refractionTexture = ss, ss ? this.subSurface.isRefractionEnabled = !0 : this.subSurface.linkRefractionWithTransparency || (this.subSurface.isRefractionEnabled = !1)
        }
        get ambientColor() {
          return (0, Fs.b)(this, Bs, "f")
        }
        set ambientColor(ss) {
          (0, Fs.e)(this, Bs, ss, "f")
        }
        get albedoColor() {
          return (0, Fs.b)(this, Hs, "f")
        }
        set albedoColor(ss) {
          (0, Fs.e)(this, Hs, ss, "f")
        }
        get baseWeight() {
          return (0, Fs.b)(this, Ts, "f")
        }
        set baseWeight(ss) {
          (0, Fs.e)(this, Ts, ss, "f")
        }
        get baseDiffuseRoughness() {
          return (0, Fs.b)(this, Ss, "f")
        }
        set baseDiffuseRoughness(ss) {
          (0, Fs.e)(this, Ss, ss, "f")
        }
        get reflectivityColor() {
          return (0, Fs.b)(this, ts, "f")
        }
        set reflectivityColor(ss) {
          (0, Fs.e)(this, ts, ss, "f")
        }
        get reflectionColor() {
          return (0, Fs.b)(this, Rs, "f")
        }
        set reflectionColor(ss) {
          (0, Fs.e)(this, Rs, ss, "f")
        }
        get emissiveColor() {
          return (0, Fs.b)(this, Ws, "f")
        }
        set emissiveColor(ss) {
          (0, Fs.e)(this, Ws, ss, "f")
        }
        get microSurface() {
          return (0, Fs.b)(this, Vs, "f")
        }
        set microSurface(ss) {
          (0, Fs.e)(this, Vs, ss, "f")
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
          return (0, Fs.b)(this, Ls, "f")
        }
        set useLightmapAsShadowmap(ss) {
          (0, Fs.e)(this, Ls, ss, "f")
        }
        get useAlphaFromAlbedoTexture() {
          return (0, Fs.b)(this, ps, "f")
        }
        set useAlphaFromAlbedoTexture(ss) {
          (0, Fs.e)(this, ps, ss, "f")
        }
        get forceAlphaTest() {
          return (0, Fs.b)(this, vs, "f")
        }
        set forceAlphaTest(ss) {
          (0, Fs.e)(this, vs, ss, "f")
        }
        get alphaCutOff() {
          return (0, Fs.b)(this, Ys, "f")
        }
        set alphaCutOff(ss) {
          (0, Fs.e)(this, Ys, ss, "f")
        }
        get useSpecularOverAlpha() {
          return (0, Fs.b)(this, as, "f")
        }
        set useSpecularOverAlpha(ss) {
          (0, Fs.e)(this, as, ss, "f")
        }
        get useMicroSurfaceFromReflectivityMapAlpha() {
          return (0, Fs.b)(this, Ns, "f")
        }
        set useMicroSurfaceFromReflectivityMapAlpha(ss) {
          (0, Fs.e)(this, Ns, ss, "f")
        }
        get useRoughnessFromMetallicTextureAlpha() {
          return (0, Fs.b)(this, Xs, "f")
        }
        set useRoughnessFromMetallicTextureAlpha(ss) {
          (0, Fs.e)(this, Xs, ss, "f")
        }
        get useRoughnessFromMetallicTextureGreen() {
          return (0, Fs.b)(this, As, "f")
        }
        set useRoughnessFromMetallicTextureGreen(ss) {
          (0, Fs.e)(this, As, ss, "f")
        }
        get useMetallnessFromMetallicTextureBlue() {
          return (0, Fs.b)(this, ds, "f")
        }
        set useMetallnessFromMetallicTextureBlue(ss) {
          (0, Fs.e)(this, ds, ss, "f")
        }
        get useAmbientOcclusionFromMetallicTextureRed() {
          return (0, Fs.b)(this, is, "f")
        }
        set useAmbientOcclusionFromMetallicTextureRed(ss) {
          (0, Fs.e)(this, is, ss, "f")
        }
        get useAmbientInGrayScale() {
          return (0, Fs.b)(this, sw, "f")
        }
        set useAmbientInGrayScale(ss) {
          (0, Fs.e)(this, sw, ss, "f")
        }
        get useAutoMicroSurfaceFromReflectivityMap() {
          return (0, Fs.b)(this, ww, "f")
        }
        set useAutoMicroSurfaceFromReflectivityMap(ss) {
          (0, Fs.e)(this, ww, ss, "f")
        }
        get usePhysicalLightFalloff() {
          return this._lightFalloff === Dw.LIGHTFALLOFF_PHYSICAL
        }
        set usePhysicalLightFalloff(ss) {
          ss !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = ss ? Dw.LIGHTFALLOFF_PHYSICAL : Dw.LIGHTFALLOFF_STANDARD)
        }
        get useGLTFLightFalloff() {
          return this._lightFalloff === Dw.LIGHTFALLOFF_GLTF
        }
        set useGLTFLightFalloff(ss) {
          ss !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = ss ? Dw.LIGHTFALLOFF_GLTF : Dw.LIGHTFALLOFF_STANDARD)
        }
        get useRadianceOverAlpha() {
          return (0, Fs.b)(this, Gw, "f")
        }
        set useRadianceOverAlpha(ss) {
          (0, Fs.e)(this, Gw, ss, "f")
        }
        get useObjectSpaceNormalMap() {
          return (0, Fs.b)(this, uw, "f")
        }
        set useObjectSpaceNormalMap(ss) {
          (0, Fs.e)(this, uw, ss, "f")
        }
        get useParallax() {
          return (0, Fs.b)(this, nw, "f")
        }
        set useParallax(ss) {
          (0, Fs.e)(this, nw, ss, "f")
        }
        get useParallaxOcclusion() {
          return (0, Fs.b)(this, Ew, "f")
        }
        set useParallaxOcclusion(ss) {
          (0, Fs.e)(this, Ew, ss, "f")
        }
        get parallaxScaleBias() {
          return (0, Fs.b)(this, Jw, "f")
        }
        set parallaxScaleBias(ss) {
          (0, Fs.e)(this, Jw, ss, "f")
        }
        get disableLighting() {
          return (0, Fs.b)(this, Kw, "f")
        }
        set disableLighting(ss) {
          (0, Fs.e)(this, Kw, ss, "f")
        }
        get forceIrradianceInFragment() {
          return (0, Fs.b)(this, jw, "f")
        }
        set forceIrradianceInFragment(ss) {
          (0, Fs.e)(this, jw, ss, "f")
        }
        get maxSimultaneousLights() {
          return (0, Fs.b)(this, bw, "f")
        }
        set maxSimultaneousLights(ss) {
          (0, Fs.e)(this, bw, ss, "f")
        }
        get invertNormalMapX() {
          return (0, Fs.b)(this, ow, "f")
        }
        set invertNormalMapX(ss) {
          (0, Fs.e)(this, ow, ss, "f")
        }
        get invertNormalMapY() {
          return (0, Fs.b)(this, Zw, "f")
        }
        set invertNormalMapY(ss) {
          (0, Fs.e)(this, Zw, ss, "f")
        }
        get twoSidedLighting() {
          return (0, Fs.b)(this, Uw, "f")
        }
        set twoSidedLighting(ss) {
          (0, Fs.e)(this, Uw, ss, "f")
        }
        get useAlphaFresnel() {
          return (0, Fs.b)(this, Pw, "f")
        }
        set useAlphaFresnel(ss) {
          (0, Fs.e)(this, Pw, ss, "f")
        }
        get useLinearAlphaFresnel() {
          return (0, Fs.b)(this, xw, "f")
        }
        set useLinearAlphaFresnel(ss) {
          (0, Fs.e)(this, xw, ss, "f")
        }
        get environmentBRDFTexture() {
          return (0, Fs.b)(this, qw, "f")
        }
        set environmentBRDFTexture(ss) {
          (0, Fs.e)(this, qw, ss, "f")
        }
        get forceNormalForward() {
          return (0, Fs.b)(this, kw, "f")
        }
        set forceNormalForward(ss) {
          (0, Fs.e)(this, kw, ss, "f")
        }
        get enableSpecularAntiAliasing() {
          return (0, Fs.b)(this, Qw, "f")
        }
        set enableSpecularAntiAliasing(ss) {
          (0, Fs.e)(this, Qw, ss, "f")
        }
        get useHorizonOcclusion() {
          return (0, Fs.b)(this, Mw, "f")
        }
        set useHorizonOcclusion(ss) {
          (0, Fs.e)(this, Mw, ss, "f")
        }
        get useRadianceOcclusion() {
          return (0, Fs.b)(this, lw, "f")
        }
        set useRadianceOcclusion(ss) {
          (0, Fs.e)(this, lw, ss, "f")
        }
        get unlit() {
          return (0, Fs.b)(this, Cw, "f")
        }
        set unlit(ss) {
          (0, Fs.e)(this, Cw, ss, "f")
        }
        get applyDecalMapAfterDetailMap() {
          return (0, Fs.b)(this, mw, "f")
        }
        set applyDecalMapAfterDetailMap(ss) {
          (0, Fs.e)(this, mw, ss, "f")
        }
        constructor(cs, zs) {
          super(cs, zs, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), ws.set(this, ((0, Fs.g)(this, pG), (0, Fs.g)(this, vG, 1))), Gs.set(this, ((0, Fs.g)(this, YG), (0, Fs.g)(this, aG, 1))), us.set(this, ((0, Fs.g)(this, fG), (0, Fs.g)(this, NG, 1))), ns.set(this, ((0, Fs.g)(this, XG), (0, Fs.g)(this, AG, 1))), Es.set(this, ((0, Fs.g)(this, dG), (0, Fs.g)(this, iG, !1))), Ks.set(this, ((0, Fs.g)(this, su), (0, Fs.g)(this, wu, void 0))), bs.set(this, ((0, Fs.g)(this, Gu), (0, Fs.g)(this, uu, void 0))), os.set(this, ((0, Fs.g)(this, nu), (0, Fs.g)(this, cu, void 0))), Zs.set(this, ((0, Fs.g)(this, Eu), (0, Fs.g)(this, Ju, void 0))), Us.set(this, ((0, Fs.g)(this, Ku), (0, Fs.g)(this, ju, 1))), Ps.set(this, ((0, Fs.g)(this, bu), (0, Fs.g)(this, ou, ss.DEFAULT_AO_ON_ANALYTICAL_LIGHTS))), xs.set(this, ((0, Fs.g)(this, Zu), (0, Fs.g)(this, Uu, void 0))), qs.set(this, ((0, Fs.g)(this, Pu), (0, Fs.g)(this, xu, void 0))), ks.set(this, ((0, Fs.g)(this, qu), (0, Fs.g)(this, ku, void 0))), Qs.set(this, ((0, Fs.g)(this, Qu), (0, Fs.g)(this, Mu, void 0))), Ms.set(this, ((0, Fs.g)(this, lu), (0, Fs.g)(this, Cu, void 0))), ls.set(this, ((0, Fs.g)(this, mu), (0, Fs.g)(this, gu, void 0))), Cs.set(this, ((0, Fs.g)(this, ru), (0, Fs.g)(this, Du, void 0))), ms.set(this, ((0, Fs.g)(this, yu), (0, Fs.g)(this, Fu, 1))), gs.set(this, ((0, Fs.g)(this, zu), (0, Fs.g)(this, Ou, fs.d.White()))), rs.set(this, ((0, Fs.g)(this, Iu), (0, Fs.g)(this, eu, !1))), Ds.set(this, ((0, Fs.g)(this, Bu), (0, Fs.g)(this, Hu, void 0))), ys.set(this, ((0, Fs.g)(this, Tu), (0, Fs.g)(this, hu, void 0))), Os.set(this, ((0, Fs.g)(this, Su), (0, Fs.g)(this, tu, void 0))), Is.set(this, ((0, Fs.g)(this, Ru), (0, Fs.g)(this, Wu, void 0))), es.set(this, ((0, Fs.g)(this, Vu), (0, Fs.g)(this, Lu, void 0))), Bs.set(this, ((0, Fs.g)(this, pu), (0, Fs.g)(this, vu, new fs.d(0, 0, 0)))), Hs.set(this, ((0, Fs.g)(this, Yu), (0, Fs.g)(this, au, new fs.d(1, 1, 1)))), Ts.set(this, ((0, Fs.g)(this, fu), (0, Fs.g)(this, Nu, 1))), Ss.set(this, ((0, Fs.g)(this, Xu), (0, Fs.g)(this, Au, void 0))), ts.set(this, ((0, Fs.g)(this, du), (0, Fs.g)(this, iu, new fs.d(1, 1, 1)))), Rs.set(this, ((0, Fs.g)(this, sn), (0, Fs.g)(this, wn, new fs.d(1, 1, 1)))), Ws.set(this, ((0, Fs.g)(this, Gn), (0, Fs.g)(this, un, new fs.d(0, 0, 0)))), Vs.set(this, ((0, Fs.g)(this, nn), (0, Fs.g)(this, cn, 1))), Ls.set(this, ((0, Fs.g)(this, En), (0, Fs.g)(this, Jn, !1))), ps.set(this, ((0, Fs.g)(this, Kn), (0, Fs.g)(this, jn, !1))), vs.set(this, ((0, Fs.g)(this, bn), (0, Fs.g)(this, Zn, !1))), Ys.set(this, ((0, Fs.g)(this, Un), (0, Fs.g)(this, Pn, .4))), as.set(this, ((0, Fs.g)(this, xn), (0, Fs.g)(this, qn, !0))), Ns.set(this, ((0, Fs.g)(this, kn), (0, Fs.g)(this, Qn, !1))), Xs.set(this, ((0, Fs.g)(this, Mn), (0, Fs.g)(this, Cn, !0))), As.set(this, ((0, Fs.g)(this, mn), (0, Fs.g)(this, gn, !1))), ds.set(this, ((0, Fs.g)(this, rn), (0, Fs.g)(this, Dn, !1))), is.set(this, ((0, Fs.g)(this, yn), (0, Fs.g)(this, Fn, !1))), sw.set(this, ((0, Fs.g)(this, zn), (0, Fs.g)(this, On, !1))), ww.set(this, ((0, Fs.g)(this, In), (0, Fs.g)(this, en, !1))), Gw.set(this, ((0, Fs.g)(this, Bn), (0, Fs.g)(this, Hn, !0))), uw.set(this, ((0, Fs.g)(this, Tn), (0, Fs.g)(this, hn, !1))), nw.set(this, ((0, Fs.g)(this, Sn), (0, Fs.g)(this, tn, !1))), Ew.set(this, ((0, Fs.g)(this, Rn), (0, Fs.g)(this, Wn, !1))), Jw.set(this, ((0, Fs.g)(this, Vn), (0, Fs.g)(this, Ln, .05))), Kw.set(this, ((0, Fs.g)(this, pn), (0, Fs.g)(this, vn, !1))), jw.set(this, ((0, Fs.g)(this, Yn), (0, Fs.g)(this, an, !1))), bw.set(this, ((0, Fs.g)(this, fn), (0, Fs.g)(this, Nn, 4))), ow.set(this, ((0, Fs.g)(this, Xn), (0, Fs.g)(this, An, !1))), Zw.set(this, ((0, Fs.g)(this, dn), (0, Fs.g)(this, sc, !1))), Uw.set(this, ((0, Fs.g)(this, wc), (0, Fs.g)(this, Gc, !1))), Pw.set(this, ((0, Fs.g)(this, uc), (0, Fs.g)(this, nc, !1))), xw.set(this, ((0, Fs.g)(this, cc), (0, Fs.g)(this, Ec, !1))), qw.set(this, ((0, Fs.g)(this, Jc), (0, Fs.g)(this, Kc, null))), kw.set(this, ((0, Fs.g)(this, jc), (0, Fs.g)(this, bc, !1))), Qw.set(this, ((0, Fs.g)(this, oc), (0, Fs.g)(this, Zc, !1))), Mw.set(this, ((0, Fs.g)(this, Uc), (0, Fs.g)(this, Pc, !0))), lw.set(this, ((0, Fs.g)(this, xc), (0, Fs.g)(this, qc, !0))), Cw.set(this, ((0, Fs.g)(this, kc), (0, Fs.g)(this, Qc, !1))), mw.set(this, ((0, Fs.g)(this, Mc), (0, Fs.g)(this, lc, !1))), (0, Fs.g)(this, Cc), this._environmentBRDFTexture = hs(this.RY())
        }
        getClassName() {
          return "PBRMaterial"
        }
        clone(ws) {
          let Gs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            us = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const ns = yw.b.Clone((() => new ss(ws, this.RY())), this, {
            cloneTexturesOnlyOnce: Gs
          });
          return ns.id = ws, ns.name = ws, this.stencil.copyTo(ns.stencil), this._clonePlugins(ns, us), ns
        }
        serialize() {
          const ss = super.serialize();
          return ss.customType = "BABYLON.PBRMaterial", ss
        }
        static Parse(ws, Gs, us) {
          const ns = yw.b.Parse((() => new ss(ws.name, Gs)), ws, Gs, us);
          return ws.stencil && ns.stencil.parse(ws.stencil, Gs, us), cs.b._ParsePlugins(ws, ns, Gs, us), ws.clearCoat && ns.clearCoat.parse(ws.clearCoat, Gs, us), ws.anisotropy && ns.anisotropy.parse(ws.anisotropy, Gs, us), ws.brdf && ns.brdf.parse(ws.brdf, Gs, us), ws.sheen && ns.sheen.parse(ws.sheen, Gs, us), ws.subSurface && ns.subSurface.parse(ws.subSurface, Gs, us), ws.iridescence && ns.iridescence.parse(ws.iridescence, Gs, us), ns
        }
      }, ws = new WeakMap, Gs = new WeakMap, us = new WeakMap, ns = new WeakMap, Es = new WeakMap, Ks = new WeakMap, bs = new WeakMap, os = new WeakMap, Zs = new WeakMap, Us = new WeakMap, Ps = new WeakMap, xs = new WeakMap, qs = new WeakMap, ks = new WeakMap, Qs = new WeakMap, Ms = new WeakMap, ls = new WeakMap, Cs = new WeakMap, ms = new WeakMap, gs = new WeakMap, rs = new WeakMap, Ds = new WeakMap, ys = new WeakMap, Os = new WeakMap, Is = new WeakMap, es = new WeakMap, Bs = new WeakMap, Hs = new WeakMap, Ts = new WeakMap, Ss = new WeakMap, ts = new WeakMap, Rs = new WeakMap, Ws = new WeakMap, Vs = new WeakMap, Ls = new WeakMap, ps = new WeakMap, vs = new WeakMap, Ys = new WeakMap, as = new WeakMap, Ns = new WeakMap, Xs = new WeakMap, As = new WeakMap, ds = new WeakMap, is = new WeakMap, sw = new WeakMap, ww = new WeakMap, Gw = new WeakMap, uw = new WeakMap, nw = new WeakMap, Ew = new WeakMap, Jw = new WeakMap, Kw = new WeakMap, jw = new WeakMap, bw = new WeakMap, ow = new WeakMap, Zw = new WeakMap, Uw = new WeakMap, Pw = new WeakMap, xw = new WeakMap, qw = new WeakMap, kw = new WeakMap, Qw = new WeakMap, Mw = new WeakMap, lw = new WeakMap, Cw = new WeakMap, mw = new WeakMap, (() => {
        const ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(LG[Symbol.metadata] ?? null) : void 0;
        gw = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], rw = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Fw = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], zw = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Ow = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Iw = [(0, zs.E)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], ew = [(0, zs.E)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Bw = [(0, zs.E)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Hw = [(0, zs.E)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Tw = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], hw = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Sw = [(0, zs.E)(), (0, zs.i)("_markAllSubMeshesAsTexturesAndMiscDirty")], tw = [(0, zs.E)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Rw = [(0, zs.E)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Ww = [(0, zs.E)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Vw = [(0, zs.E)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Lw = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], pw = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], vw = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Yw = [(0, zs.s)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], aw = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], fw = [(0, zs.E)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Nw = [(0, zs.E)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Xw = [(0, zs.E)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], Aw = [(0, zs.E)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], dw = [(0, zs.E)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty", null)], iw = [(0, zs.s)("ambient"), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], sG = [(0, zs.s)("albedo"), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], wG = [(0, zs.P)("baseWeight"), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], GG = [(0, zs.P)("baseDiffuseRoughness"), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], uG = [(0, zs.s)("reflectivity"), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], nG = [(0, zs.s)("reflection"), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], cG = [(0, zs.s)("emissive"), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], EG = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], JG = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], KG = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesAndMiscDirty")], jG = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesAndMiscDirty")], bG = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesAndMiscDirty")], oG = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], ZG = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], UG = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], PG = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], xG = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], qG = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], kG = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], QG = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], MG = [(0, zs.P)()], lG = [(0, zs.P)()], CG = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], mG = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], gG = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], rG = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], DG = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], yG = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsLightsDirty")], FG = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], zG = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsLightsDirty")], OG = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], IG = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], eG = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], BG = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], HG = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], TG = [(0, zs.i)("_markAllSubMeshesAsTexturesDirty")], hG = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], SG = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], tG = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], RG = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsTexturesDirty")], WG = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsMiscDirty")], VG = [(0, zs.P)(), (0, zs.i)("_markAllSubMeshesAsMiscDirty")], (0, Fs.f)(ss, null, gw, {
          kind: "accessor",
          name: "directIntensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "directIntensity" in ss,
            get: ss => ss.directIntensity,
            set: (ss, ws) => {
              ss.directIntensity = ws
            }
          },
          metadata: ws
        }, vG, YG), (0, Fs.f)(ss, null, rw, {
          kind: "accessor",
          name: "emissiveIntensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "emissiveIntensity" in ss,
            get: ss => ss.emissiveIntensity,
            set: (ss, ws) => {
              ss.emissiveIntensity = ws
            }
          },
          metadata: ws
        }, aG, fG), (0, Fs.f)(ss, null, Fw, {
          kind: "accessor",
          name: "environmentIntensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "environmentIntensity" in ss,
            get: ss => ss.environmentIntensity,
            set: (ss, ws) => {
              ss.environmentIntensity = ws
            }
          },
          metadata: ws
        }, NG, XG), (0, Fs.f)(ss, null, zw, {
          kind: "accessor",
          name: "specularIntensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "specularIntensity" in ss,
            get: ss => ss.specularIntensity,
            set: (ss, ws) => {
              ss.specularIntensity = ws
            }
          },
          metadata: ws
        }, AG, dG), (0, Fs.f)(ss, null, Ow, {
          kind: "accessor",
          name: "disableBumpMap",
          static: !1,
          private: !1,
          access: {
            has: ss => "disableBumpMap" in ss,
            get: ss => ss.disableBumpMap,
            set: (ss, ws) => {
              ss.disableBumpMap = ws
            }
          },
          metadata: ws
        }, iG, su), (0, Fs.f)(ss, null, Iw, {
          kind: "accessor",
          name: "albedoTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "albedoTexture" in ss,
            get: ss => ss.albedoTexture,
            set: (ss, ws) => {
              ss.albedoTexture = ws
            }
          },
          metadata: ws
        }, wu, Gu), (0, Fs.f)(ss, null, ew, {
          kind: "accessor",
          name: "baseWeightTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "baseWeightTexture" in ss,
            get: ss => ss.baseWeightTexture,
            set: (ss, ws) => {
              ss.baseWeightTexture = ws
            }
          },
          metadata: ws
        }, uu, nu), (0, Fs.f)(ss, null, Bw, {
          kind: "accessor",
          name: "baseDiffuseRoughnessTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "baseDiffuseRoughnessTexture" in ss,
            get: ss => ss.baseDiffuseRoughnessTexture,
            set: (ss, ws) => {
              ss.baseDiffuseRoughnessTexture = ws
            }
          },
          metadata: ws
        }, cu, Eu), (0, Fs.f)(ss, null, Hw, {
          kind: "accessor",
          name: "ambientTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "ambientTexture" in ss,
            get: ss => ss.ambientTexture,
            set: (ss, ws) => {
              ss.ambientTexture = ws
            }
          },
          metadata: ws
        }, Ju, Ku), (0, Fs.f)(ss, null, Tw, {
          kind: "accessor",
          name: "ambientTextureStrength",
          static: !1,
          private: !1,
          access: {
            has: ss => "ambientTextureStrength" in ss,
            get: ss => ss.ambientTextureStrength,
            set: (ss, ws) => {
              ss.ambientTextureStrength = ws
            }
          },
          metadata: ws
        }, ju, bu), (0, Fs.f)(ss, null, hw, {
          kind: "accessor",
          name: "ambientTextureImpactOnAnalyticalLights",
          static: !1,
          private: !1,
          access: {
            has: ss => "ambientTextureImpactOnAnalyticalLights" in ss,
            get: ss => ss.ambientTextureImpactOnAnalyticalLights,
            set: (ss, ws) => {
              ss.ambientTextureImpactOnAnalyticalLights = ws
            }
          },
          metadata: ws
        }, ou, Zu), (0, Fs.f)(ss, null, Sw, {
          kind: "accessor",
          name: "opacityTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "opacityTexture" in ss,
            get: ss => ss.opacityTexture,
            set: (ss, ws) => {
              ss.opacityTexture = ws
            }
          },
          metadata: ws
        }, Uu, Pu), (0, Fs.f)(ss, null, tw, {
          kind: "accessor",
          name: "reflectionTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "reflectionTexture" in ss,
            get: ss => ss.reflectionTexture,
            set: (ss, ws) => {
              ss.reflectionTexture = ws
            }
          },
          metadata: ws
        }, xu, qu), (0, Fs.f)(ss, null, Rw, {
          kind: "accessor",
          name: "emissiveTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "emissiveTexture" in ss,
            get: ss => ss.emissiveTexture,
            set: (ss, ws) => {
              ss.emissiveTexture = ws
            }
          },
          metadata: ws
        }, ku, Qu), (0, Fs.f)(ss, null, Ww, {
          kind: "accessor",
          name: "reflectivityTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "reflectivityTexture" in ss,
            get: ss => ss.reflectivityTexture,
            set: (ss, ws) => {
              ss.reflectivityTexture = ws
            }
          },
          metadata: ws
        }, Mu, lu), (0, Fs.f)(ss, null, Vw, {
          kind: "accessor",
          name: "metallicTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "metallicTexture" in ss,
            get: ss => ss.metallicTexture,
            set: (ss, ws) => {
              ss.metallicTexture = ws
            }
          },
          metadata: ws
        }, Cu, mu), (0, Fs.f)(ss, null, Lw, {
          kind: "accessor",
          name: "metallic",
          static: !1,
          private: !1,
          access: {
            has: ss => "metallic" in ss,
            get: ss => ss.metallic,
            set: (ss, ws) => {
              ss.metallic = ws
            }
          },
          metadata: ws
        }, gu, ru), (0, Fs.f)(ss, null, pw, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: ss => "roughness" in ss,
            get: ss => ss.roughness,
            set: (ss, ws) => {
              ss.roughness = ws
            }
          },
          metadata: ws
        }, Du, yu), (0, Fs.f)(ss, null, vw, {
          kind: "accessor",
          name: "metallicF0Factor",
          static: !1,
          private: !1,
          access: {
            has: ss => "metallicF0Factor" in ss,
            get: ss => ss.metallicF0Factor,
            set: (ss, ws) => {
              ss.metallicF0Factor = ws
            }
          },
          metadata: ws
        }, Fu, zu), (0, Fs.f)(ss, null, Yw, {
          kind: "accessor",
          name: "metallicReflectanceColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "metallicReflectanceColor" in ss,
            get: ss => ss.metallicReflectanceColor,
            set: (ss, ws) => {
              ss.metallicReflectanceColor = ws
            }
          },
          metadata: ws
        }, Ou, Iu), (0, Fs.f)(ss, null, aw, {
          kind: "accessor",
          name: "useOnlyMetallicFromMetallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "useOnlyMetallicFromMetallicReflectanceTexture" in ss,
            get: ss => ss.useOnlyMetallicFromMetallicReflectanceTexture,
            set: (ss, ws) => {
              ss.useOnlyMetallicFromMetallicReflectanceTexture = ws
            }
          },
          metadata: ws
        }, eu, Bu), (0, Fs.f)(ss, null, fw, {
          kind: "accessor",
          name: "metallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "metallicReflectanceTexture" in ss,
            get: ss => ss.metallicReflectanceTexture,
            set: (ss, ws) => {
              ss.metallicReflectanceTexture = ws
            }
          },
          metadata: ws
        }, Hu, Tu), (0, Fs.f)(ss, null, Nw, {
          kind: "accessor",
          name: "reflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "reflectanceTexture" in ss,
            get: ss => ss.reflectanceTexture,
            set: (ss, ws) => {
              ss.reflectanceTexture = ws
            }
          },
          metadata: ws
        }, hu, Su), (0, Fs.f)(ss, null, Xw, {
          kind: "accessor",
          name: "microSurfaceTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "microSurfaceTexture" in ss,
            get: ss => ss.microSurfaceTexture,
            set: (ss, ws) => {
              ss.microSurfaceTexture = ws
            }
          },
          metadata: ws
        }, tu, Ru), (0, Fs.f)(ss, null, Aw, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "bumpTexture" in ss,
            get: ss => ss.bumpTexture,
            set: (ss, ws) => {
              ss.bumpTexture = ws
            }
          },
          metadata: ws
        }, Wu, Vu), (0, Fs.f)(ss, null, dw, {
          kind: "accessor",
          name: "lightmapTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "lightmapTexture" in ss,
            get: ss => ss.lightmapTexture,
            set: (ss, ws) => {
              ss.lightmapTexture = ws
            }
          },
          metadata: ws
        }, Lu, pu), (0, Fs.f)(ss, null, iw, {
          kind: "accessor",
          name: "ambientColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "ambientColor" in ss,
            get: ss => ss.ambientColor,
            set: (ss, ws) => {
              ss.ambientColor = ws
            }
          },
          metadata: ws
        }, vu, Yu), (0, Fs.f)(ss, null, sG, {
          kind: "accessor",
          name: "albedoColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "albedoColor" in ss,
            get: ss => ss.albedoColor,
            set: (ss, ws) => {
              ss.albedoColor = ws
            }
          },
          metadata: ws
        }, au, fu), (0, Fs.f)(ss, null, wG, {
          kind: "accessor",
          name: "baseWeight",
          static: !1,
          private: !1,
          access: {
            has: ss => "baseWeight" in ss,
            get: ss => ss.baseWeight,
            set: (ss, ws) => {
              ss.baseWeight = ws
            }
          },
          metadata: ws
        }, Nu, Xu), (0, Fs.f)(ss, null, GG, {
          kind: "accessor",
          name: "baseDiffuseRoughness",
          static: !1,
          private: !1,
          access: {
            has: ss => "baseDiffuseRoughness" in ss,
            get: ss => ss.baseDiffuseRoughness,
            set: (ss, ws) => {
              ss.baseDiffuseRoughness = ws
            }
          },
          metadata: ws
        }, Au, du), (0, Fs.f)(ss, null, uG, {
          kind: "accessor",
          name: "reflectivityColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "reflectivityColor" in ss,
            get: ss => ss.reflectivityColor,
            set: (ss, ws) => {
              ss.reflectivityColor = ws
            }
          },
          metadata: ws
        }, iu, sn), (0, Fs.f)(ss, null, nG, {
          kind: "accessor",
          name: "reflectionColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "reflectionColor" in ss,
            get: ss => ss.reflectionColor,
            set: (ss, ws) => {
              ss.reflectionColor = ws
            }
          },
          metadata: ws
        }, wn, Gn), (0, Fs.f)(ss, null, cG, {
          kind: "accessor",
          name: "emissiveColor",
          static: !1,
          private: !1,
          access: {
            has: ss => "emissiveColor" in ss,
            get: ss => ss.emissiveColor,
            set: (ss, ws) => {
              ss.emissiveColor = ws
            }
          },
          metadata: ws
        }, un, nn), (0, Fs.f)(ss, null, EG, {
          kind: "accessor",
          name: "microSurface",
          static: !1,
          private: !1,
          access: {
            has: ss => "microSurface" in ss,
            get: ss => ss.microSurface,
            set: (ss, ws) => {
              ss.microSurface = ws
            }
          },
          metadata: ws
        }, cn, En), (0, Fs.f)(ss, null, JG, {
          kind: "accessor",
          name: "useLightmapAsShadowmap",
          static: !1,
          private: !1,
          access: {
            has: ss => "useLightmapAsShadowmap" in ss,
            get: ss => ss.useLightmapAsShadowmap,
            set: (ss, ws) => {
              ss.useLightmapAsShadowmap = ws
            }
          },
          metadata: ws
        }, Jn, Kn), (0, Fs.f)(ss, null, KG, {
          kind: "accessor",
          name: "useAlphaFromAlbedoTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAlphaFromAlbedoTexture" in ss,
            get: ss => ss.useAlphaFromAlbedoTexture,
            set: (ss, ws) => {
              ss.useAlphaFromAlbedoTexture = ws
            }
          },
          metadata: ws
        }, jn, bn), (0, Fs.f)(ss, null, jG, {
          kind: "accessor",
          name: "forceAlphaTest",
          static: !1,
          private: !1,
          access: {
            has: ss => "forceAlphaTest" in ss,
            get: ss => ss.forceAlphaTest,
            set: (ss, ws) => {
              ss.forceAlphaTest = ws
            }
          },
          metadata: ws
        }, Zn, Un), (0, Fs.f)(ss, null, bG, {
          kind: "accessor",
          name: "alphaCutOff",
          static: !1,
          private: !1,
          access: {
            has: ss => "alphaCutOff" in ss,
            get: ss => ss.alphaCutOff,
            set: (ss, ws) => {
              ss.alphaCutOff = ws
            }
          },
          metadata: ws
        }, Pn, xn), (0, Fs.f)(ss, null, oG, {
          kind: "accessor",
          name: "useSpecularOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "useSpecularOverAlpha" in ss,
            get: ss => ss.useSpecularOverAlpha,
            set: (ss, ws) => {
              ss.useSpecularOverAlpha = ws
            }
          },
          metadata: ws
        }, qn, kn), (0, Fs.f)(ss, null, ZG, {
          kind: "accessor",
          name: "useMicroSurfaceFromReflectivityMapAlpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "useMicroSurfaceFromReflectivityMapAlpha" in ss,
            get: ss => ss.useMicroSurfaceFromReflectivityMapAlpha,
            set: (ss, ws) => {
              ss.useMicroSurfaceFromReflectivityMapAlpha = ws
            }
          },
          metadata: ws
        }, Qn, Mn), (0, Fs.f)(ss, null, UG, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureAlpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "useRoughnessFromMetallicTextureAlpha" in ss,
            get: ss => ss.useRoughnessFromMetallicTextureAlpha,
            set: (ss, ws) => {
              ss.useRoughnessFromMetallicTextureAlpha = ws
            }
          },
          metadata: ws
        }, Cn, mn), (0, Fs.f)(ss, null, PG, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureGreen",
          static: !1,
          private: !1,
          access: {
            has: ss => "useRoughnessFromMetallicTextureGreen" in ss,
            get: ss => ss.useRoughnessFromMetallicTextureGreen,
            set: (ss, ws) => {
              ss.useRoughnessFromMetallicTextureGreen = ws
            }
          },
          metadata: ws
        }, gn, rn), (0, Fs.f)(ss, null, xG, {
          kind: "accessor",
          name: "useMetallnessFromMetallicTextureBlue",
          static: !1,
          private: !1,
          access: {
            has: ss => "useMetallnessFromMetallicTextureBlue" in ss,
            get: ss => ss.useMetallnessFromMetallicTextureBlue,
            set: (ss, ws) => {
              ss.useMetallnessFromMetallicTextureBlue = ws
            }
          },
          metadata: ws
        }, Dn, yn), (0, Fs.f)(ss, null, qG, {
          kind: "accessor",
          name: "useAmbientOcclusionFromMetallicTextureRed",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAmbientOcclusionFromMetallicTextureRed" in ss,
            get: ss => ss.useAmbientOcclusionFromMetallicTextureRed,
            set: (ss, ws) => {
              ss.useAmbientOcclusionFromMetallicTextureRed = ws
            }
          },
          metadata: ws
        }, Fn, zn), (0, Fs.f)(ss, null, kG, {
          kind: "accessor",
          name: "useAmbientInGrayScale",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAmbientInGrayScale" in ss,
            get: ss => ss.useAmbientInGrayScale,
            set: (ss, ws) => {
              ss.useAmbientInGrayScale = ws
            }
          },
          metadata: ws
        }, On, In), (0, Fs.f)(ss, null, QG, {
          kind: "accessor",
          name: "useAutoMicroSurfaceFromReflectivityMap",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAutoMicroSurfaceFromReflectivityMap" in ss,
            get: ss => ss.useAutoMicroSurfaceFromReflectivityMap,
            set: (ss, ws) => {
              ss.useAutoMicroSurfaceFromReflectivityMap = ws
            }
          },
          metadata: ws
        }, en, Bn), (0, Fs.f)(ss, null, MG, {
          kind: "getter",
          name: "usePhysicalLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: ss => "usePhysicalLightFalloff" in ss,
            get: ss => ss.usePhysicalLightFalloff
          },
          metadata: ws
        }, null, pG), (0, Fs.f)(ss, null, lG, {
          kind: "getter",
          name: "useGLTFLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: ss => "useGLTFLightFalloff" in ss,
            get: ss => ss.useGLTFLightFalloff
          },
          metadata: ws
        }, null, pG), (0, Fs.f)(ss, null, CG, {
          kind: "accessor",
          name: "useRadianceOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "useRadianceOverAlpha" in ss,
            get: ss => ss.useRadianceOverAlpha,
            set: (ss, ws) => {
              ss.useRadianceOverAlpha = ws
            }
          },
          metadata: ws
        }, Hn, Tn), (0, Fs.f)(ss, null, mG, {
          kind: "accessor",
          name: "useObjectSpaceNormalMap",
          static: !1,
          private: !1,
          access: {
            has: ss => "useObjectSpaceNormalMap" in ss,
            get: ss => ss.useObjectSpaceNormalMap,
            set: (ss, ws) => {
              ss.useObjectSpaceNormalMap = ws
            }
          },
          metadata: ws
        }, hn, Sn), (0, Fs.f)(ss, null, gG, {
          kind: "accessor",
          name: "useParallax",
          static: !1,
          private: !1,
          access: {
            has: ss => "useParallax" in ss,
            get: ss => ss.useParallax,
            set: (ss, ws) => {
              ss.useParallax = ws
            }
          },
          metadata: ws
        }, tn, Rn), (0, Fs.f)(ss, null, rG, {
          kind: "accessor",
          name: "useParallaxOcclusion",
          static: !1,
          private: !1,
          access: {
            has: ss => "useParallaxOcclusion" in ss,
            get: ss => ss.useParallaxOcclusion,
            set: (ss, ws) => {
              ss.useParallaxOcclusion = ws
            }
          },
          metadata: ws
        }, Wn, Vn), (0, Fs.f)(ss, null, DG, {
          kind: "accessor",
          name: "parallaxScaleBias",
          static: !1,
          private: !1,
          access: {
            has: ss => "parallaxScaleBias" in ss,
            get: ss => ss.parallaxScaleBias,
            set: (ss, ws) => {
              ss.parallaxScaleBias = ws
            }
          },
          metadata: ws
        }, Ln, pn), (0, Fs.f)(ss, null, yG, {
          kind: "accessor",
          name: "disableLighting",
          static: !1,
          private: !1,
          access: {
            has: ss => "disableLighting" in ss,
            get: ss => ss.disableLighting,
            set: (ss, ws) => {
              ss.disableLighting = ws
            }
          },
          metadata: ws
        }, vn, Yn), (0, Fs.f)(ss, null, FG, {
          kind: "accessor",
          name: "forceIrradianceInFragment",
          static: !1,
          private: !1,
          access: {
            has: ss => "forceIrradianceInFragment" in ss,
            get: ss => ss.forceIrradianceInFragment,
            set: (ss, ws) => {
              ss.forceIrradianceInFragment = ws
            }
          },
          metadata: ws
        }, an, fn), (0, Fs.f)(ss, null, zG, {
          kind: "accessor",
          name: "maxSimultaneousLights",
          static: !1,
          private: !1,
          access: {
            has: ss => "maxSimultaneousLights" in ss,
            get: ss => ss.maxSimultaneousLights,
            set: (ss, ws) => {
              ss.maxSimultaneousLights = ws
            }
          },
          metadata: ws
        }, Nn, Xn), (0, Fs.f)(ss, null, OG, {
          kind: "accessor",
          name: "invertNormalMapX",
          static: !1,
          private: !1,
          access: {
            has: ss => "invertNormalMapX" in ss,
            get: ss => ss.invertNormalMapX,
            set: (ss, ws) => {
              ss.invertNormalMapX = ws
            }
          },
          metadata: ws
        }, An, dn), (0, Fs.f)(ss, null, IG, {
          kind: "accessor",
          name: "invertNormalMapY",
          static: !1,
          private: !1,
          access: {
            has: ss => "invertNormalMapY" in ss,
            get: ss => ss.invertNormalMapY,
            set: (ss, ws) => {
              ss.invertNormalMapY = ws
            }
          },
          metadata: ws
        }, sc, wc), (0, Fs.f)(ss, null, eG, {
          kind: "accessor",
          name: "twoSidedLighting",
          static: !1,
          private: !1,
          access: {
            has: ss => "twoSidedLighting" in ss,
            get: ss => ss.twoSidedLighting,
            set: (ss, ws) => {
              ss.twoSidedLighting = ws
            }
          },
          metadata: ws
        }, Gc, uc), (0, Fs.f)(ss, null, BG, {
          kind: "accessor",
          name: "useAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAlphaFresnel" in ss,
            get: ss => ss.useAlphaFresnel,
            set: (ss, ws) => {
              ss.useAlphaFresnel = ws
            }
          },
          metadata: ws
        }, nc, cc), (0, Fs.f)(ss, null, HG, {
          kind: "accessor",
          name: "useLinearAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: ss => "useLinearAlphaFresnel" in ss,
            get: ss => ss.useLinearAlphaFresnel,
            set: (ss, ws) => {
              ss.useLinearAlphaFresnel = ws
            }
          },
          metadata: ws
        }, Ec, Jc), (0, Fs.f)(ss, null, TG, {
          kind: "accessor",
          name: "environmentBRDFTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "environmentBRDFTexture" in ss,
            get: ss => ss.environmentBRDFTexture,
            set: (ss, ws) => {
              ss.environmentBRDFTexture = ws
            }
          },
          metadata: ws
        }, Kc, jc), (0, Fs.f)(ss, null, hG, {
          kind: "accessor",
          name: "forceNormalForward",
          static: !1,
          private: !1,
          access: {
            has: ss => "forceNormalForward" in ss,
            get: ss => ss.forceNormalForward,
            set: (ss, ws) => {
              ss.forceNormalForward = ws
            }
          },
          metadata: ws
        }, bc, oc), (0, Fs.f)(ss, null, SG, {
          kind: "accessor",
          name: "enableSpecularAntiAliasing",
          static: !1,
          private: !1,
          access: {
            has: ss => "enableSpecularAntiAliasing" in ss,
            get: ss => ss.enableSpecularAntiAliasing,
            set: (ss, ws) => {
              ss.enableSpecularAntiAliasing = ws
            }
          },
          metadata: ws
        }, Zc, Uc), (0, Fs.f)(ss, null, tG, {
          kind: "accessor",
          name: "useHorizonOcclusion",
          static: !1,
          private: !1,
          access: {
            has: ss => "useHorizonOcclusion" in ss,
            get: ss => ss.useHorizonOcclusion,
            set: (ss, ws) => {
              ss.useHorizonOcclusion = ws
            }
          },
          metadata: ws
        }, Pc, xc), (0, Fs.f)(ss, null, RG, {
          kind: "accessor",
          name: "useRadianceOcclusion",
          static: !1,
          private: !1,
          access: {
            has: ss => "useRadianceOcclusion" in ss,
            get: ss => ss.useRadianceOcclusion,
            set: (ss, ws) => {
              ss.useRadianceOcclusion = ws
            }
          },
          metadata: ws
        }, qc, kc), (0, Fs.f)(ss, null, WG, {
          kind: "accessor",
          name: "unlit",
          static: !1,
          private: !1,
          access: {
            has: ss => "unlit" in ss,
            get: ss => ss.unlit,
            set: (ss, ws) => {
              ss.unlit = ws
            }
          },
          metadata: ws
        }, Qc, Mc), (0, Fs.f)(ss, null, VG, {
          kind: "accessor",
          name: "applyDecalMapAfterDetailMap",
          static: !1,
          private: !1,
          access: {
            has: ss => "applyDecalMapAfterDetailMap" in ss,
            get: ss => ss.applyDecalMapAfterDetailMap,
            set: (ss, ws) => {
              ss.applyDecalMapAfterDetailMap = ws
            }
          },
          metadata: ws
        }, lc, Cc), ws && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ws
        })
      })(), ss.PBRMATERIAL_OPAQUE = Dw.PBRMATERIAL_OPAQUE, ss.PBRMATERIAL_ALPHATEST = Dw.PBRMATERIAL_ALPHATEST, ss.PBRMATERIAL_ALPHABLEND = Dw.PBRMATERIAL_ALPHABLEND, ss.PBRMATERIAL_ALPHATESTANDBLEND = Dw.PBRMATERIAL_ALPHATESTANDBLEND, ss.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = Dw.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, ss
    })();
    const Vn = "KHR_materials_diffuse_transmission";

    function Ln(ss, ws) {
      const Gs = ws.subSurface;
      let us = null;
      return Gs.translucencyIntensityTexture ? us = Gs.translucencyIntensityTexture : Gs.thicknessTexture && Gs.useMaskFromThicknessTexture && (us = Gs.thicknessTexture), us && !Gs.useGltfStyleTextures ? (Os.c.Warn(`${ss}: Translucency intensity texture is not supported when useGltfStyleTextures = false. Ignoring for: ${ws.name}`, 1), null) : us
    }
    class pn {
      constructor(ss) {
        this.name = Vn, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, ws, Gs) {
        const us = [];
        if (Gs instanceof Wn && this._isExtensionEnabled(Gs)) {
          const ws = Ln(ss, Gs);
          return ws && us.push(ws), Gs.subSurface.translucencyColorTexture && us.push(Gs.subSurface.translucencyColorTexture), us
        }
        return us
      }
      _isExtensionEnabled(ss) {
        if (ss.unlit) return !1;
        const ws = ss.subSurface;
        return !!ws.isTranslucencyEnabled && (!ss.unlit && !ws.useAlbedoToTintTranslucency && ws.useGltfStyleTextures && 1 === ws.volumeIndexOfRefraction && 0 === ws.minimumThickness && 0 === ws.maximumThickness)
      }
      postExportMaterialAsync(ss, ws, Gs) {
        return new Promise((us => {
          if (Gs instanceof Wn && this._isExtensionEnabled(Gs)) {
            this._wasUsed = !0;
            const us = Gs.subSurface,
              ns = Ln(ss, Gs),
              cs = 0 == us.translucencyIntensity ? void 0 : us.translucencyIntensity,
              Es = this._exporter._materialExporter.getTextureInfo(ns) ?? void 0,
              Ks = !us.translucencyColor || us.translucencyColor.equalsFloats(1, 1, 1) ? void 0 : us.translucencyColor.MJs(),
              bs = this._exporter._materialExporter.getTextureInfo(us.translucencyColorTexture) ?? void 0,
              os = {
                diffuseTransmissionFactor: cs,
                diffuseTransmissionTexture: Es,
                diffuseTransmissionColorFactor: Ks,
                diffuseTransmissionColorTexture: bs
              };
            (Es || bs) && this._exporter._materialNeedsUVsSet.add(Gs), ws.extensions = ws.extensions || {}, ws.extensions[Vn] = os
          }
          us(ws)
        }))
      }
    }
    let vn = !1;

    function Yn() {
      vn || (vn = !0, Su.RegisterExtension(Vn, (ss => new pn(ss))))
    }
    Yn();
    const an = "KHR_materials_dispersion";
    class fn {
      constructor() {
        this.name = an, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(ss) {
        if (ss.unlit) return !1;
        const ws = ss.subSurface;
        return !(!ws.isRefractionEnabled && !ws.isDispersionEnabled)
      }
      postExportMaterialAsync(ss, ws, Gs) {
        return new Promise((ss => {
          if (Gs instanceof Wn && this._isExtensionEnabled(Gs)) {
            this._wasUsed = !0;
            const ss = {
              dispersion: Gs.subSurface.dispersion
            };
            ws.extensions = ws.extensions || {}, ws.extensions[an] = ss
          }
          ss(ws)
        }))
      }
    }
    let Nn = !1;

    function Xn() {
      Nn || (Nn = !0, Su.RegisterExtension(an, (() => new fn)))
    }
    Xn();
    const An = "KHR_materials_emissive_strength";
    class dn {
      constructor() {
        this.name = An, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAsync(ss, ws, Gs) {
        return await new Promise((ss => {
          if (!(Gs instanceof Wn)) return ss(ws);
          const us = Gs.emissiveColor.scale(Gs.emissiveIntensity),
            ns = Math.max(...us.MJs());
          if (ns > 1) {
            ws.emissiveFactor = us.scale(1 / ns).MJs(), this._wasUsed = !0;
            const ss = {
              emissiveStrength: ns
            };
            ws.extensions || (ws.extensions = {}), ws.extensions[An] = ss
          } else ws.emissiveFactor = us.MJs();
          return ss(ws)
        }))
      }
    }
    let sc = !1;

    function wc() {
      sc || (sc = !0, Su.RegisterExtension(An, (() => new dn)))
    }
    wc();
    const Gc = "KHR_materials_ior";
    class uc {
      constructor() {
        this.name = Gc, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(ss) {
        return !ss.unlit && (ss instanceof wG ? 1.5 != ss.specularIor : ss instanceof Wn && (void 0 != ss.indexOfRefraction && 1.5 != ss.indexOfRefraction))
      }
      postExportMaterialAsync(ss, ws, Gs) {
        return new Promise((ss => {
          if (Gs instanceof Wn && this._isExtensionEnabled(Gs)) {
            this._wasUsed = !0;
            const ss = {
              ior: Gs.indexOfRefraction
            };
            ws.extensions = ws.extensions || {}, ws.extensions[Gc] = ss
          } else if (Gs instanceof wG && this._isExtensionEnabled(Gs)) {
            this._wasUsed = !0;
            const ss = {
              ior: Gs.specularIor
            };
            ws.extensions = ws.extensions || {}, ws.extensions[Gc] = ss
          }
          ss(ws)
        }))
      }
    }
    let nc = !1;

    function cc() {
      nc || (nc = !0, Su.RegisterExtension(Gc, (() => new uc)))
    }
    cc();
    const Ec = "KHR_materials_iridescence";
    class Jc {
      constructor(ss) {
        this.name = Ec, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, ws, Gs) {
        const us = [];
        if (Gs instanceof Dw) {
          if (Gs.iridescence.isEnabled) return Gs.iridescence.texture && us.push(Gs.iridescence.texture), Gs.iridescence.thicknessTexture && Gs.iridescence.thicknessTexture !== Gs.iridescence.texture && us.push(Gs.iridescence.thicknessTexture), us
        } else if (Gs instanceof wG && Gs.thinFilmWeight > 0) return Gs.thinFilmWeightTexture && us.push(Gs.thinFilmWeightTexture), Gs.thinFilmThicknessTexture && Gs.thinFilmThicknessTexture !== Gs.thinFilmWeightTexture && us.push(Gs.thinFilmThicknessTexture), us;
        return []
      }
      postExportMaterialAsync(ss, ws, Gs) {
        return new Promise((ss => {
          if (Gs instanceof Dw) {
            if (!Gs.iridescence.isEnabled) return void ss(ws);
            this._wasUsed = !0, ws.extensions = ws.extensions || {};
            const us = this._exporter._materialExporter.getTextureInfo(Gs.iridescence.texture),
              ns = this._exporter._materialExporter.getTextureInfo(Gs.iridescence.thicknessTexture),
              cs = {
                iridescenceFactor: Gs.iridescence.intensity,
                iridescenceIor: Gs.iridescence.indexOfRefraction,
                iridescenceThicknessMinimum: Gs.iridescence.minimumThickness,
                iridescenceThicknessMaximum: Gs.iridescence.maximumThickness,
                iridescenceTexture: us ?? void 0,
                iridescenceThicknessTexture: ns ?? void 0
              };
            null === cs.iridescenceTexture && null === cs.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(Gs), ws.extensions[Ec] = cs
          } else if (Gs instanceof wG) {
            if (Gs.thinFilmWeight <= 0) return void ss(ws);
            this._wasUsed = !0, ws.extensions = ws.extensions || {};
            const us = this._exporter._materialExporter.getTextureInfo(Gs.thinFilmWeightTexture),
              ns = this._exporter._materialExporter.getTextureInfo(Gs.thinFilmThicknessTexture),
              cs = {
                iridescenceFactor: Gs.thinFilmWeight,
                iridescenceIor: Gs.thinFilmIor,
                iridescenceThicknessMinimum: 1e3 * Gs.thinFilmThicknessMin,
                iridescenceThicknessMaximum: 1e3 * Gs.thinFilmThickness,
                iridescenceTexture: us ?? void 0,
                iridescenceThicknessTexture: ns ?? void 0
              };
            null === cs.iridescenceTexture && null === cs.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(Gs), ws.extensions[Ec] = cs
          }
          ss(ws)
        }))
      }
    }
    let Kc = !1;

    function jc() {
      Kc || (Kc = !0, Su.RegisterExtension(Ec, (ss => new Jc(ss))))
    }
    jc();
    const bc = "KHR_materials_sheen";
    class oc {
      constructor(ss) {
        this.name = bc, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, ws, Gs) {
        return Gs instanceof Wn && Gs.sheen.isEnabled && Gs.sheen.texture ? [Gs.sheen.texture] : []
      }
      async postExportMaterialAsync(ss, ws, Gs) {
        return await new Promise((ss => {
          if (Gs instanceof Wn) {
            if (!Gs.sheen.isEnabled) return void ss(ws);
            this._wasUsed = !0, null == ws.extensions && (ws.extensions = {});
            const us = {
              sheenColorFactor: Gs.sheen.color.MJs(),
              sheenRoughnessFactor: Gs.sheen.roughness ?? 0
            };
            null === us.sheenColorTexture && null === us.sheenRoughnessTexture || this._exporter._materialNeedsUVsSet.add(Gs), Gs.sheen.texture && (us.sheenColorTexture = this._exporter._materialExporter.getTextureInfo(Gs.sheen.texture) ?? void 0), Gs.sheen.textureRoughness && !Gs.sheen.useRoughnessFromMainTexture ? us.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(Gs.sheen.textureRoughness) ?? void 0 : Gs.sheen.texture && Gs.sheen.useRoughnessFromMainTexture && (us.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(Gs.sheen.texture) ?? void 0), ws.extensions[bc] = us
          }
          ss(ws)
        }))
      }
    }
    let Zc = !1;

    function Uc() {
      Zc || (Zc = !0, Su.RegisterExtension(bc, (ss => new oc(ss))))
    }
    Uc();
    const Pc = "KHR_materials_fuzz";

    function xc(ss, ws) {
      const Gs = new es.d(ws.name, ws.RY());
      return Gs._texture = ss, Gs.coordinatesIndex = ws.coordinatesIndex, ws instanceof es.d && (Gs.uOffset = ws.uOffset, Gs.vOffset = ws.vOffset, Gs.uScale = ws.uScale, Gs.vScale = ws.vScale, Gs.wAng = ws.wAng), Gs.wrapU = ws.wrapU, Gs.wrapV = ws.wrapV, Gs
    }
    class qc {
      constructor(ss) {
        this.name = Pc, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = ss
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
      async postExportMaterialAdditionalTexturesAsync(ss, ws, Gs) {
        if (Gs instanceof wG) {
          const ss = [];
          if (Gs.fuzzWeight > 0) {
            Gs.fuzzWeightTexture && ss.push(Gs.fuzzWeightTexture);
            let ws = !1;
            if (Gs.fuzzRoughnessTexture && (Gs._useFuzzRoughnessFromTextureAlpha ? ss.push(Gs.fuzzRoughnessTexture) : ws = !0), Gs.fuzzColorTexture && !ws && ss.push(Gs.fuzzColorTexture), ws) {
              const ws = function(ss) {
                const ws = ss.fuzzColorTexture,
                  Gs = ws && ws.getInternalTexture() ? ws.getInternalTexture().uniqueId : "NoFuzzColor",
                  us = ss.fuzzRoughnessTexture;
                return `FuzzColor_${Gs}_FuzzRoughness_${us&&us.getInternalTexture()?us.getInternalTexture().uniqueId:"NoFuzzRoughness"}`
              }(Gs);
              if (!this._cachedInternalTexturesMap[ws]) {
                const ss = await async function(ss) {
                  const ws = ss.RY(),
                    Gs = ss.fuzzColorTexture,
                    us = ss.fuzzRoughnessTexture;
                  return Gs || us ? (await jG("FuzzTexture", ZG(Gs ? bG(Gs, 0) : oG(1), Gs ? bG(Gs, 1) : oG(1), Gs ? bG(Gs, 2) : oG(1), us ? bG(us, ss._useFuzzRoughnessFromTextureAlpha ? 3 : 0) : oG(1)), ws)).getInternalTexture() : null
                }(Gs);
                ss && (this._cachedInternalTexturesMap[ws] = ss)
              }
              this._cachedInternalTexturesMap[ws] && (Gs.fuzzColorTexture && (this._mergedTexturesMap[Gs.fuzzColorTexture.uniqueId] = xc(this._cachedInternalTexturesMap[ws], Gs.fuzzColorTexture), ss.push(this._mergedTexturesMap[Gs.fuzzColorTexture.uniqueId])), Gs.fuzzRoughnessTexture && (this._mergedTexturesMap[Gs.fuzzRoughnessTexture.uniqueId] = xc(this._cachedInternalTexturesMap[ws], Gs.fuzzRoughnessTexture), ss.push(this._mergedTexturesMap[Gs.fuzzRoughnessTexture.uniqueId])))
            }
          }
          return ss
        }
        return []
      }
      async postExportMaterialAsync(ss, ws, Gs) {
        return await new Promise((ss => {
          if (Gs instanceof wG) {
            if (0 == Gs.fuzzWeight) return void ss(ws);
            this._wasUsed = !0, null == ws.extensions && (ws.extensions = {});
            const us = {
              fuzzFactor: Gs.fuzzWeight,
              fuzzColorFactor: Gs.fuzzColor.MJs(),
              fuzzRoughnessFactor: Gs.fuzzRoughness
            };
            let ns, cs;
            Gs.fuzzWeightTexture && (us.fuzzTexture = this._exporter._materialExporter.getTextureInfo(Gs.fuzzWeightTexture) ?? void 0), Gs.fuzzColorTexture && (ns = this._mergedTexturesMap[Gs.fuzzColorTexture.uniqueId] ? this._mergedTexturesMap[Gs.fuzzColorTexture.uniqueId] : Gs.fuzzColorTexture, us.fuzzColorTexture = this._exporter._materialExporter.getTextureInfo(ns) ?? void 0), Gs.fuzzRoughnessTexture && (cs = this._mergedTexturesMap[Gs.fuzzRoughnessTexture.uniqueId] ? this._mergedTexturesMap[Gs.fuzzRoughnessTexture.uniqueId] : Gs.fuzzRoughnessTexture, us.fuzzRoughnessTexture = this._exporter._materialExporter.getTextureInfo(cs) ?? void 0), null === us.fuzzColorTexture && null === us.fuzzRoughnessTexture || this._exporter._materialNeedsUVsSet.add(Gs), ws.extensions[Pc] = us
          }
          ss(ws)
        }))
      }
    }
    let kc = !1;

    function Qc() {
      kc || (kc = !0, Su.RegisterExtension(Pc, (ss => new qc(ss))))
    }
    Qc();
    const Mc = "KHR_materials_specular";
    class lc {
      constructor(ss) {
        this.name = Mc, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, ws, Gs) {
        const us = [];
        return Gs instanceof Wn && this._isExtensionEnabled(Gs) ? (Gs.metallicReflectanceTexture && us.push(Gs.metallicReflectanceTexture), Gs.reflectanceTexture && us.push(Gs.reflectanceTexture), us) : us
      }
      _isExtensionEnabled(ss) {
        return !ss.unlit && (void 0 != ss.metallicF0Factor && 1 != ss.metallicF0Factor || void 0 != ss.metallicReflectanceColor && !ss.metallicReflectanceColor.equalsFloats(1, 1, 1) || this._hasTexturesExtension(ss))
      }
      _hasTexturesExtension(ss) {
        return null != ss.metallicReflectanceTexture || null != ss.reflectanceTexture
      }
      postExportMaterialAsync(ss, ws, Gs) {
        return new Promise((ss => {
          var us;
          if (Gs instanceof Wn && this._isExtensionEnabled(Gs)) {
            this._wasUsed = !0, ws.extensions = ws.extensions || {};
            const ss = this._exporter._materialExporter.getTextureInfo(Gs.metallicReflectanceTexture) ?? void 0,
              us = this._exporter._materialExporter.getTextureInfo(Gs.reflectanceTexture) ?? void 0,
              ns = {
                specularFactor: 1 == Gs.metallicF0Factor ? void 0 : Gs.metallicF0Factor,
                specularTexture: ss,
                specularColorFactor: Gs.metallicReflectanceColor.equalsFloats(1, 1, 1) ? void 0 : Gs.metallicReflectanceColor.MJs(),
                specularColorTexture: us
              };
            this._hasTexturesExtension(Gs) && this._exporter._materialNeedsUVsSet.add(Gs), ws.extensions[Mc] = ns
          } else if (Gs instanceof wG) {
            ws.extensions = ws.extensions || {};
            const ns = this._exporter._materialExporter.getTextureInfo(Gs.specularWeightTexture) ?? void 0,
              cs = this._exporter._materialExporter.getTextureInfo(Gs.specularColorTexture) ?? void 0,
              Es = 1 == Gs.specularWeight ? void 0 : Gs.specularWeight,
              Ks = Gs.specularColor.equalsFloats(1, 1, 1) ? void 0 : Gs.specularColor.MJs();
            if (!cs && !ns && void 0 === Es && void 0 === Ks) return ss(ws);
            this._wasUsed = !0;
            const bs = {
                specularEdgeColorEnabled: !0
              },
              os = {
                specularFactor: Es,
                specularTexture: ns,
                specularColorFactor: Ks,
                specularColorTexture: cs,
                extensions: {}
              };
            os.extensions.EXT_materials_specular_edge_color = bs, (us = this._exporter._glTF).extensionsUsed || (us.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("EXT_materials_specular_edge_color") && this._exporter._glTF.extensionsUsed.push("EXT_materials_specular_edge_color"), (ns || cs) && this._exporter._materialNeedsUVsSet.add(Gs), ws.extensions[Mc] = os
          }
          ss(ws)
        }))
      }
    }
    let Cc = !1;

    function mc() {
      Cc || (Cc = !0, Su.RegisterExtension(Mc, (ss => new lc(ss))))
    }
    mc();
    const gc = "KHR_materials_transmission";
    class rc {
      constructor(ss) {
        this.name = gc, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, ws, Gs) {
        const us = [];
        if (Gs instanceof Wn) {
          if (this._isExtensionEnabled(Gs)) return Gs.subSurface.refractionIntensityTexture && Gs.subSurface.useGltfStyleTextures && us.push(Gs.subSurface.refractionIntensityTexture), us
        } else Gs instanceof wG && (Gs.transmissionWeight > 0 && Gs.transmissionWeightTexture && (us.push(Gs.transmissionWeightTexture), Gs.transmissionColorTexture && us.push(Gs.transmissionColorTexture)), Gs.subsurfaceWeight > 0 && Gs.subsurfaceWeightTexture && us.push(Gs.subsurfaceWeightTexture));
        return us
      }
      _isExtensionEnabled(ss) {
        if (ss instanceof wG && !ss.unlit) return ss.transmissionWeight > 0 || ss.subsurfaceWeight > 0;
        if (ss instanceof Wn && !ss.unlit) {
          const ws = ss.subSurface;
          return ws.isRefractionEnabled && void 0 != ws.refractionIntensity && 0 != ws.refractionIntensity || null != ws.refractionIntensityTexture && ws.useGltfStyleTextures
        }
        return !1
      }
      async postExportMaterialAsync(ss, ws, Gs) {
        if (!this._isExtensionEnabled(Gs)) return ws;
        if (Gs instanceof Wn) {
          this._wasUsed = !0;
          const us = Gs.subSurface,
            ns = {
              transmissionFactor: 0 === us.refractionIntensity ? void 0 : us.refractionIntensity
            };
          if (us.refractionIntensityTexture)
            if (us.useGltfStyleTextures) {
              this._exporter._materialNeedsUVsSet.add(Gs);
              const ss = this._exporter._materialExporter.getTextureInfo(us.refractionIntensityTexture);
              ss && (ns.transmissionTexture = ss)
            } else Os.c.Warn(`${ss}: Exporting a subsurface refraction intensity texture without \`useGltfStyleTextures\` is not supported`);
          ws.extensions || (ws.extensions = {}), ws.extensions[gc] = ns
        } else if (Gs instanceof wG) {
          this._wasUsed = !0;
          const ss = {
            transmissionFactor: (1 - Gs.transmissionWeight) * Gs.subsurfaceWeight + Gs.transmissionWeight
          };
          if (Gs.transmissionWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(Gs);
            const ws = this._exporter._materialExporter.getTextureInfo(Gs.transmissionWeightTexture);
            ws && (ss.transmissionTexture = ws)
          } else if (Gs.subsurfaceWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(Gs);
            const ws = this._exporter._materialExporter.getTextureInfo(Gs.subsurfaceWeightTexture);
            ws && (ss.transmissionTexture = ws)
          }
          if (0 == Gs.transmissionDepth && (!Gs.transmissionColor.equals(fs.d.White()) || Gs.transmissionColorTexture) && ws.pbrMetallicRoughness && (ws.pbrMetallicRoughness.baseColorFactor || (ws.pbrMetallicRoughness.baseColorFactor = [1, 1, 1, 1]), ws.pbrMetallicRoughness.baseColorFactor[0] *= Gs.transmissionColor.r, ws.pbrMetallicRoughness.baseColorFactor[1] *= Gs.transmissionColor.g, ws.pbrMetallicRoughness.baseColorFactor[2] *= Gs.transmissionColor.b, Gs.transmissionColorTexture && !ws.pbrMetallicRoughness.baseColorTexture)) {
            const ss = this._exporter._materialExporter.getTextureInfo(Gs.transmissionColorTexture);
            ss && (ws.pbrMetallicRoughness.baseColorTexture = ss, this._exporter._materialNeedsUVsSet.add(Gs))
          }
          ws.extensions || (ws.extensions = {}), ws.extensions[gc] = ss
        }
        return ws
      }
    }
    let Dc = !1;

    function yc() {
      Dc || (Dc = !0, Su.RegisterExtension(gc, (ss => new rc(ss))))
    }
    yc();
    var Fc = Gs(44777);
    const zc = "KHR_materials_unlit";
    class Oc {
      constructor() {
        this.name = zc, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      get wasUsed() {
        return this._wasUsed
      }
      dispose() {}
      postExportMaterialAsync(ss, ws, Gs) {
        return new Promise((ss => {
          let us = !1;
          Gs instanceof Wn ? us = Gs.unlit : Gs instanceof Fc.h && (us = Gs.disableLighting), us && (this._wasUsed = !0, null == ws.extensions && (ws.extensions = {}), ws.extensions[zc] = {}), ss(ws)
        }))
      }
    }
    let Ic = !1;

    function ec() {
      Ic || (Ic = !0, Su.RegisterExtension(zc, (() => new Oc)))
    }
    ec();
    const Bc = "KHR_materials_volume";
    class Hc {
      constructor(ss) {
        this.name = Bc, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, ws, Gs) {
        const us = [];
        if (Gs instanceof Wn) {
          if (this._isExtensionEnabled(Gs)) return Gs.subSurface.thicknessTexture && us.push(Gs.subSurface.thicknessTexture), us
        } else Gs instanceof wG && (Gs.transmissionWeight > 0 || Gs.subsurfaceWeight > 0) && Gs.geometryThicknessTexture && us.push(Gs.geometryThicknessTexture);
        return us
      }
      _isExtensionEnabled(ss) {
        if (ss.unlit) return !1;
        const ws = ss.subSurface;
        return !(!ws.isRefractionEnabled && !ws.isTranslucencyEnabled) && (void 0 != ws.maximumThickness && 0 != ws.maximumThickness || void 0 != ws.tintColorAtDistance && ws.tintColorAtDistance != Number.POSITIVE_INFINITY || void 0 != ws.tintColor && ws.tintColor != fs.d.White() || this._hasTexturesExtension(ss))
      }
      _hasTexturesExtension(ss) {
        return null != ss.subSurface.thicknessTexture
      }
      postExportMaterialAsync(ss, ws, Gs) {
        return new Promise((ss => {
          if (Gs instanceof Wn && this._isExtensionEnabled(Gs)) {
            this._wasUsed = !0;
            const ss = Gs.subSurface,
              us = {
                thicknessFactor: 0 == ss.maximumThickness ? void 0 : ss.maximumThickness,
                thicknessTexture: this._exporter._materialExporter.getTextureInfo(ss.thicknessTexture) ?? void 0,
                attenuationDistance: ss.tintColorAtDistance == Number.POSITIVE_INFINITY ? void 0 : ss.tintColorAtDistance,
                attenuationColor: ss.tintColor.equalsFloats(1, 1, 1) ? void 0 : ss.tintColor.MJs()
              };
            this._hasTexturesExtension(Gs) && this._exporter._materialNeedsUVsSet.add(Gs), ws.extensions = ws.extensions || {}, ws.extensions[Bc] = us
          } else if (Gs instanceof wG) {
            const ss = Gs.transmissionWeight > 0 && !Gs.geometryThinWalled,
              us = Gs.subsurfaceWeight > 0 && !Gs.geometryThinWalled;
            if (ss || us) {
              this._wasUsed = !0;
              const ns = Gs.geometryThickness,
                cs = this._exporter._materialExporter.getTextureInfo(Gs.geometryThicknessTexture) ?? void 0;
              let Es;
              cs && this._exporter._materialNeedsUVsSet.add(Gs);
              const Ks = fs.d.White().MJs();
              if (ss && Gs.transmissionDepth > 0) {
                const ss = 1 / Gs.transmissionDepth;
                let ws = new Ws.o(-Math.log(Gs.transmissionColor.r) * ss, -Math.log(Gs.transmissionColor.g) * ss, -Math.log(Gs.transmissionColor.b) * ss);
                const us = new Ws.o(Gs.transmissionScatter.r * ss, Gs.transmissionScatter.g * ss, Gs.transmissionScatter.b * ss),
                  ns = ws.subtract(us),
                  cs = Math.min(ns.x, ns.y, ns.z);
                cs < 0 && (ns.x = ns.x - cs, ns.y = ns.y - cs, ns.z = ns.z - cs), ws = ns.add(us);
                Es = 1 / Math.max(ws.x, ws.y, ws.z), Ks[0] = Math.exp(-ws.x * Es), Ks[1] = Math.exp(-ws.y * Es), Ks[2] = Math.exp(-ws.z * Es)
              } else Es = Number.MAX_VALUE, Ks[0] = 1, Ks[1] = 1, Ks[2] = 1;
              let bs = 1;
              const os = fs.d.White().MJs();
              if (us) {
                const ss = Gs.subsurfaceRadius,
                  ws = Gs.subsurfaceRadiusScale,
                  us = new Ws.o(ws.r, ws.g, ws.b).multiplyByFloats(ss, ss, ss),
                  ns = new Ws.o(1 / Math.max(us.x, 1e-6), 1 / Math.max(us.y, 1e-6), 1 / Math.max(us.z, 1e-6));
                bs = 1 / Math.max(ns.x, ns.y, ns.z), os[0] = Math.exp(-ns.x * bs), os[1] = Math.exp(-ns.y * bs), os[2] = Math.exp(-ns.z * bs)
              }
              const Zs = (1 - Gs.transmissionWeight) * Gs.subsurfaceWeight,
                Us = Zs + Gs.transmissionWeight,
                Ps = 1 / Math.max(Us, 1e-6),
                xs = Gs.transmissionWeight * Ps,
                qs = Zs * Ps,
                ks = Ks.map(((ss, ws) => ss * xs + os[ws] * qs)),
                Qs = {
                  thicknessFactor: ns,
                  thicknessTexture: cs,
                  attenuationDistance: Es * xs + bs * qs,
                  attenuationColor: ks
                };
              ws.extensions = ws.extensions || {}, ws.extensions[Bc] = Qs
            }
          }
          ss(ws)
        }))
      }
    }
    let Tc = !1;

    function hc() {
      Tc || (Tc = !0, Su.RegisterExtension(Bc, (ss => new Hc(ss))))
    }
    hc();
    const Sc = "KHR_materials_volume_scatter";
    class tc {
      constructor(ss) {
        this.name = Sc, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, ws, Gs) {
        const us = [];
        return Gs instanceof wG && (Gs.transmissionWeight > 0 && Gs.transmissionScatterTexture && us.push(Gs.transmissionScatterTexture), Gs.subsurfaceWeight > 0 && Gs.subsurfaceColorTexture && us.push(Gs.subsurfaceColorTexture)), us
      }
      _isExtensionEnabled(ss) {
        if (ss.unlit) return !1;
        const ws = ss.transmissionWeight > 0 && !ss.geometryThinWalled && ss.transmissionDepth > 0 && !ss.transmissionScatter.equals(fs.d.Black()),
          Gs = ss.subsurfaceWeight > 0 && !ss.geometryThinWalled;
        return !(!ws && !Gs)
      }
      postExportMaterialAsync(ss, ws, Gs) {
        return new Promise((ss => {
          if (Gs instanceof wG && this._isExtensionEnabled(Gs)) {
            this._wasUsed = !0;
            let ss = Ws.o.Zero(),
              us = 0;
            if (Gs.transmissionWeight > 0) {
              ss = function(ss) {
                const ws = new Ws.o(Math.sqrt(1 - ss.x), Math.sqrt(1 - ss.y), Math.sqrt(1 - ss.z)),
                  Gs = new Ws.o(1, 1, 1),
                  us = Gs.subtract(ws),
                  ns = Gs.subtract(new Ws.o(.139, .139, .139).multiplyInPlace(ws)),
                  cs = Gs.add(new Ws.o(1.17, 1.17, 1.17).multiplyInPlace(ws));
                return us.multiplyInPlace(ns).divideInPlace(cs)
              }(new Ws.o(Gs.transmissionScatter.r, Gs.transmissionScatter.g, Gs.transmissionScatter.b)), us = Gs.transmissionScatterAnisotropy
            }
            const ns = Ws.o.Zero();
            let cs = 0;
            Gs.subsurfaceWeight > 0 && (ns.set(Gs.subsurfaceColor.r, Gs.subsurfaceColor.g, Gs.subsurfaceColor.b), cs = Gs.subsurfaceScatterAnisotropy);
            const Es = (1 - Gs.transmissionWeight) * Gs.subsurfaceWeight,
              Ks = Es + Gs.transmissionWeight,
              bs = 1 / Math.max(Ks, 1e-6),
              os = Gs.transmissionWeight * bs,
              Zs = Es * bs,
              Us = {
                multiscatterColorFactor: ss.multiplyByFloats(os, os, os).addInPlace(ns.multiplyByFloats(Zs, Zs, Zs)).MJs(),
                scatterAnisotropy: us * os + cs * Zs
              };
            if (Gs.subsurfaceWeight > 0 && Gs.subsurfaceColorTexture) {
              this._exporter._materialNeedsUVsSet.add(Gs);
              const ss = this._exporter._materialExporter.getTextureInfo(Gs.subsurfaceColorTexture);
              ss && (Us.multiscatterColorTexture = ss)
            } else if (Gs.transmissionWeight > 0 && Gs.transmissionScatterTexture) {
              this._exporter._materialNeedsUVsSet.add(Gs);
              const ss = this._exporter._materialExporter.getTextureInfo(Gs.transmissionScatterTexture);
              ss && (Us.multiscatterColorTexture = ss)
            }
            ws.extensions = ws.extensions || {}, ws.extensions[Sc] = Us
          }
          ss(ws)
        }))
      }
    }
    let Rc = !1;

    function Wc() {
      Rc || (Rc = !0, Su.RegisterExtension(Sc, (ss => new tc(ss)), 101))
    }
    Wc();
    const Vc = "KHR_materials_diffuse_roughness";
    class Lc {
      constructor(ss) {
        this.name = Vc, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ss, ws, Gs) {
        const us = [];
        if (Gs instanceof Dw) {
          if (Gs._baseDiffuseRoughness) return Gs._baseDiffuseRoughnessTexture && us.push(Gs._baseDiffuseRoughnessTexture), us
        } else if (Gs instanceof wG && Gs.baseDiffuseRoughness) return Gs.baseDiffuseRoughnessTexture && us.push(Gs.baseDiffuseRoughnessTexture), us;
        return []
      }
      postExportMaterialAsync(ss, ws, Gs) {
        return new Promise((ss => {
          let us = null,
            ns = null;
          if (Gs instanceof Dw ? (us = Gs._baseDiffuseRoughness, ns = Gs._baseDiffuseRoughnessTexture) : Gs instanceof wG && (us = Gs.baseDiffuseRoughness, ns = Gs.baseDiffuseRoughnessTexture), !us) return void ss(ws);
          this._wasUsed = !0, ws.extensions = ws.extensions || {};
          const cs = {
            diffuseRoughnessFactor: us,
            diffuseRoughnessTexture: this._exporter._materialExporter.getTextureInfo(ns) ?? void 0
          };
          null !== cs.diffuseRoughnessTexture && this._exporter._materialNeedsUVsSet.add(Gs), ws.extensions[Vc] = cs, ss(ws)
        }))
      }
    }
    let pc = !1;

    function vc() {
      pc || (pc = !0, Su.RegisterExtension(Vc, (ss => new Lc(ss))))
    }
    vc();
    const Yc = "KHR_materials_openpbr";
    class ac {
      constructor() {
        this.name = Yc, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportMaterialAsync(ss, ws, Gs) {
        return new Promise((ss => {
          Gs instanceof wG && (this._wasUsed = !0, ws.extensions = ws.extensions || {}, ws.extensions[Yc] = {}), ss(ws)
        }))
      }
    }
    let fc = !1;

    function Nc() {
      fc || (fc = !0, Su.RegisterExtension(Yc, (() => new ac)))
    }
    Nc();
    const Xc = "KHR_texture_transform";
    class Ac {
      constructor() {
        this.name = Xc, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportTexture(ss, ws, Gs) {
        if (Gs.RY() || Fw.h.Warn(`${ss}: "scene" is not defined for Babylon texture ${Gs.name}!`), (0 !== Gs.uAng || 0 !== Gs.vAng) && (Fw.h.Warn(`${ss}: Texture ${Gs.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== Gs.uRotationCenter || 0 !== Gs.vRotationCenter)) return;
        const us = {};
        let ns = !1;
        if (0 === Gs.uOffset && 0 === Gs.vOffset || (us.offset = [Gs.uOffset, Gs.vOffset], ns = !0), 1 === Gs.uScale && 1 === Gs.vScale || (us.scale = [Gs.uScale, Gs.vScale], ns = !0), 0 !== Gs.wAng) {
          if (0 !== Gs.uRotationCenter || 0 !== Gs.vRotationCenter) {
            if (Gs.homogeneousRotationInUVTransform && Gs.uScale !== Gs.vScale) return void Fw.h.Warn(`${ss}: Texture ${Gs.name} with homogenousRotationInUVTransform, non-uniform scaling, and non-zero rotation cannot be exported with ${Xc}.`);
            Fw.h.Warn(`${ss}: Texture ${Gs.name} with non-origin rotation center will be exported using an adjusted offset with ${Xc}.`), us.offset = function(ss) {
              const {
                uOffset: ws,
                vOffset: Gs,
                uRotationCenter: us,
                vRotationCenter: ns,
                uScale: cs,
                vScale: Es,
                wAng: Ks
              } = ss, bs = Math.cos(Ks), os = Math.sin(Ks), Zs = us * cs, Us = ns * Es;
              return [ws + (Zs * (1 - bs) + Us * os), Gs + (Us * (1 - bs) - Zs * os)]
            }(Gs)
          }
          us.rotation = -Gs.wAng, ns = !0
        }
        0 !== Gs.coordinatesIndex && (us.texCoord = Gs.coordinatesIndex, ns = !0), ns && (this._wasUsed = !0, ws.extensions || (ws.extensions = {}), ws.extensions[Xc] = us)
      }
    }
    let dc = !1;

    function ic() {
      dc || (dc = !0, Su.RegisterExtension(Xc, (() => new Ac)))
    }
    ic();
    var sE = Gs(44550);
    const wE = "KHR_texture_basisu";
    class GE {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(ss) {
        this.name = wE, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      postExportTexture(ss, ws) {
        const Gs = this._exporter._textures[ws.index],
          us = Gs.source;
        if (void 0 === us) return;
        const ns = this._exporter._images[us];
        "image/ktx2" === (ns.mimeType || (0, sE.h)(ns.uri)) && (Gs.source = void 0, Gs.extensions || (Gs.extensions = {}), Gs.extensions[wE] = {
          source: us
        }, this._wasUsed = !0)
      }
    }
    let uE = !1;

    function nE() {
      uE || (uE = !0, Su.RegisterExtension(wE, (ss => new GE(ss))))
    }
    nE();
    const cE = "EXT_texture_webp";
    class EE {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(ss) {
        this.name = cE, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      postExportTexture(ss, ws) {
        const Gs = this._exporter._textures[ws.index],
          us = Gs.source;
        if (void 0 === us) return;
        const ns = this._exporter._images[us];
        "image/webp" === (ns.mimeType || (0, sE.h)(ns.uri)) && (Gs.source = void 0, Gs.extensions || (Gs.extensions = {}), Gs.extensions[cE] = {
          source: us
        }, this._wasUsed = !0)
      }
    }
    let JE = !1;

    function KE() {
      JE || (JE = !0, Su.RegisterExtension(cE, (ss => new EE(ss))))
    }
    KE();
    const jE = "EXT_texture_avif";
    class bE {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(ss) {
        this.name = jE, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = ss
      }
      dispose() {}
      postExportTexture(ss, ws) {
        const Gs = this._exporter._textures[ws.index],
          us = Gs.source;
        if (void 0 === us) return;
        const ns = this._exporter._images[us];
        "image/avif" === (ns.mimeType || (0, sE.h)(ns.uri)) && (Gs.source = void 0, Gs.extensions || (Gs.extensions = {}), Gs.extensions[jE] = {
          source: us
        }, this._wasUsed = !0)
      }
    }
    let oE = !1;

    function ZE() {
      oE || (oE = !0, Su.RegisterExtension(jE, (ss => new bE(ss))))
    }
    ZE();
    class UE {
      static CreateSTL(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
          ns = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          cs = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Ks = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          bs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        const os = function(ss, ws, Gs) {
            const ns = [3 * ss[Gs], 3 * ss[Gs + 1], 3 * ss[Gs + 2]],
              cs = [new us.AP(ws[ns[0]], ws[ns[0] + 2], ws[ns[0] + 1]), new us.AP(ws[ns[1]], ws[ns[1] + 2], ws[ns[1] + 1]), new us.AP(ws[ns[2]], ws[ns[2] + 2], ws[ns[2] + 1])],
              Es = cs[0].subtract(cs[1]),
              Ks = cs[2].subtract(cs[1]);
            return {
              v: cs,
              n: us.AP.Cross(Ks, Es).normalize()
            }
          },
          Us = function(ss, ws, Gs, us) {
            return ws = Ps(ss, ws, Gs.x, us), ws = Ps(ss, ws, Gs.y, us), Ps(ss, ws, Gs.z, us)
          },
          Ps = function(ss, ws, Gs, us) {
            return ss.setFloat32(ws, Gs, us), ws + 4
          },
          qs = function(ss) {
            if (Ks) {
              let ws = ss;
              ss instanceof xs.d && (ws = ss.dbs);
              const Gs = ws.getVerticesData(Zs.f.PositionKind, !0, !0);
              if (!Gs) return [];
              const ns = us.AP.Zero();
              let cs;
              for (cs = 0; cs < Gs.length; cs += 3) us.AP.TransformCoordinatesFromFloatsToRef(Gs[cs], Gs[cs + 1], Gs[cs + 2], ss.computeWorldMatrix(!0), ns).toArray(Gs, cs);
              return Gs
            }
            return ss.getVerticesData(Zs.f.PositionKind) || []
          };
        Ks && (Es = !0);
        let ks = "",
          Qs = 0,
          Ms = 0;
        if (ns) {
          for (let Gs = 0; Gs < ss.length; Gs++) {
            const ws = ss[Gs].lJs();
            Qs += ws ? ws.length / 3 : 0
          }
          const ws = new ArrayBuffer(84 + 50 * Qs);
          ks = new DataView(ws), Ms += 80, ks.setUint32(Ms, Qs, cs), Ms += 4
        } else bs || (ks = "solid stlmesh\r\n");
        for (let us = 0; us < ss.length; us++) {
          const ws = ss[us];
          !ns && bs && (ks += "solid " + ws.name + "\r\n"), !Es && ws instanceof Zu.b && ws.bakeCurrentTransformIntoVertices();
          const Gs = qs(ws),
            Ks = ws.lJs() || [];
          for (let ss = 0; ss < Ks.length; ss += 3) {
            const ws = os(Ks, Gs, ss);
            ns ? (Ms = Us(ks, Ms, ws.n, cs), Ms = Us(ks, Ms, ws.v[0], cs), Ms = Us(ks, Ms, ws.v[1], cs), Ms = Us(ks, Ms, ws.v[2], cs), Ms += 2) : (ks += "\tfacet normal " + ws.n.x + " " + ws.n.y + " " + ws.n.z + "\r\n", ks += "\t\touter loop\r\n", ks += "\t\t\tvertex " + ws.v[0].x + " " + ws.v[0].y + " " + ws.v[0].z + "\r\n", ks += "\t\t\tvertex " + ws.v[1].x + " " + ws.v[1].y + " " + ws.v[1].z + "\r\n", ks += "\t\t\tvertex " + ws.v[2].x + " " + ws.v[2].y + " " + ws.v[2].z + "\r\n", ks += "\t\tendloop\r\n", ks += "\tendfacet\r\n")
          }!ns && bs && (ks += "endsolid " + name + "\r\n")
        }
        if (ns || bs || (ks += "endsolid stlmesh"), ws) {
          const ss = document.createElement("a"),
            ws = new Blob([ks], {
              type: "application/octet-stream"
            });
          ss.href = window.URL.createObjectURL(ws), ss.download = Gs + ".stl", ss.click()
        }
        return ks
      }
    }

    function PE(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
        us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const ns = [];
      for (let cs = 0; cs < ss.length / Gs; cs++) {
        const Es = ss[cs * Gs] * (us ? -1 : 1),
          Ks = ss[cs * Gs + 1],
          bs = ss[cs * Gs + 2];
        ns.push(`(${Es.toPrecision(ws.precision)}, ${Ks.toPrecision(ws.precision)}, ${bs.toPrecision(ws.precision)})`)
      }
      return ns.join(", ")
    }

    function xE(ss, ws) {
      const Gs = [];
      for (let us = 0; us < ss.length / 2; us++) {
        const ns = ss[2 * us],
          cs = ss[2 * us + 1];
        Gs.push(`(${ns.toPrecision(ws.precision)}, ${(1-cs).toPrecision(ws.precision)})`)
      }
      return Gs.join(", ")
    }

    function qE(ss, ws, Gs, us) {
      const ns = ss.getVerticesData(Zs.f.PositionKind),
        cs = ss.getVerticesData(Zs.f.NormalKind);
      if (ns && cs) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${Gs}"\n\t\tint[] faceVertexCounts = [${function(ss){const ws=ss.lJs()?.length?ss.getTotalIndices():ss.getTotalVertices();return Array(ws/3).fill(3).join(", ")}(ss)}]\n\t\tint[] faceVertexIndices = [${function(ss){const ws=ss.lJs(),Gs=ws?.length??ss.getTotalVertices(),us=[];if(null!==ws)for(let ns=0;ns<Gs;ns++)us.push(ws[ns]);else for(let ns=0;ns<Gs;ns++)us.push(ns);return us.join(", ")}(ss)}]\n\t\tnormal3f[] normals = [${PE(cs,ws,void 0,us)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)\n\t\tpoint3f[] points = [${PE(ns,ws,void 0,us)}]\n        ${function(ss,ws){let Gs="";for(let ns=0;ns<4;ns++){const us=ns>0?ns:"",cs=ss.getVerticesData(Zs.f.UVKind+(us?us+1:""));cs&&(Gs+=`\n\t\ttexCoord2f[] primvars:st${us} = [${xE(cs,ws)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)`)}const us=ss.getVerticesData(Zs.f.ColorKind);return us&&(Gs+=`\
      n\ tcolor3f[] primvars: displayColor = [$ {
        PE(us, ws, us.length / ss.getTotalVertices())
      }](\n\ t\ tinterpolation = "vertex"\
        n\ t\ t)`),Gs}(ss,ws)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
    }

    function kE(ss, ws, Gs, us) {
      return `\n        def "Geometry"\n        {\n        ${qE(ss,ws,Gs,us)}\n        }\n        `
    }

    function QE(ss) {
      let ws = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      return ws += ss, fflate.strToU8(ws)
    }

    function ME(ss) {
      const ws = ss.m;
      return `( ${lE(ws,0)}, ${lE(ws,4)}, ${lE(ws,8)}, ${lE(ws,12)} )`
    }

    function lE(ss, ws) {
      return `(${ss[ws+0]}, ${ss[ws+1]}, ${ss[ws+2]}, ${ss[ws+3]})`
    }

    function CE(ss, ws) {
      const Gs = "Object_" + ss.uniqueId,
        us = ME(ws);
      return `def Xform "${Gs}" (\n\tprepend references = @./geometries/Geometry_${ss.geometry.uniqueId}.usda@</Geometry>\n\tprepend apiSchemas = ["MaterialBindingAPI"]\n)\n{\n\tmatrix4d xformOp:transform = ${us}\n\tuniform token[] xformOpOrder = ["xformOp:transform"]\t\n\n    rel material:binding = </Root/Materials/Material_${ss.material.uniqueId}>\n}\n\n`
    }

    function mE(ss) {
      switch (ss) {
        case Ds.d.TEXTURE_CLAMP_ADDRESSMODE:
          return "clamp";
        case Ds.d.TEXTURE_MIRROR_ADDRESSMODE:
          return "mirror";
        case Ds.d.TEXTURE_WRAP_ADDRESSMODE:
        default:
          return "repeat"
      }
    }

    function gE(ss) {
      return `(${ss.x}, ${ss.y})`
    }

    function rE(ss) {
      return `(${ss.r}, ${ss.g}, ${ss.b})`
    }

    function DE(ss) {
      return "image/jpeg" === ss || "image/png" === ss
    }

    function yE(ss, ws, Gs, ns, cs, Es) {
      const Ks = ss.getInternalTexture().uniqueId + "_" + ss.invertY,
        os = ss.mimeType || (0, bs.c)(ss.getInternalTexture()?.url ?? ""),
        Zs = DE(os) ? os : "image/png",
        Us = "image/jpeg" === Zs ? "jpg" : "png";
      cs[Ks] = {
        texture: ss,
        mimeType: Zs,
        ext: Us
      };
      const Ps = ss.coordinatesIndex > 0 ? "st" + ss.coordinatesIndex : "st",
        xs = new us.Vector2(ss.uScale, ss.vScale),
        qs = new us.Vector2(ss.uOffset, ss.vOffset),
        ks = ss.wAng,
        Qs = Math.sin(ks),
        Ms = Math.cos(ks);
      return qs.y = 1 - qs.y - xs.y, qs.x += Qs * xs.x, qs.y += (1 - Ms) * xs.y, `\n    def Shader "PrimvarReader_${Gs}"\n    {\n        uniform token info:id = "UsdPrimvarReader_float2"\n        float2 inputs:fallback = (0.0, 0.0)\n        token inputs:varname = "${Ps}"\n        float2 outputs:result\n    }\n\n    def Shader "Transform2d_${Gs}"\n    {\n        uniform token info:id = "UsdTransform2d"\n        token inputs:in.connect = </Root/Materials/Material_${ws.uniqueId}/PrimvarReader_${Gs}.outputs:result>\n        float inputs:rotation = ${(ks*(180/Math.PI)).toFixed(Es.precision)}\n        float2 inputs:scale = ${gE(xs)}\n        float2 inputs:translation = ${gE(qs)}\n        float2 outputs:result\n    }\n\n    def Shader "Texture_${ss.uniqueId}_${Gs}"\n    {\n        uniform token info:id = "UsdUVTexture"\n        asset inputs:file = @textures/Texture_${Ks}.${Us}@\n        float2 inputs:st.connect = </Root/Materials/Material_${ws.uniqueId}/Transform2d_${Gs}.outputs:result>\n        ${ns?"float4 inputs:scale = "+function(ss){return`(${ss.r}, ${ss.g}, ${ss.b}, 1.0)`}(ns):""}\n        token inputs:sourceColorSpace = "${ss.gammaSpace?"sRGB":"raw"}"\n        token inputs:wrapS = "${mE(ss.wrapU)}"\n        token inputs:wrapT = "${mE(ss.wrapV)}"\n        float outputs:r\n        float outputs:g\n        float outputs:b\n        float3 outputs:rgb\n        ${ws.needAlphaBlending()||ws.needAlphaTesting()?"float outputs:a":""}\n    }`
    }

    function FE(ss, ws, Gs) {
      const us = "\t\t\t",
        ns = [],
        cs = [],
        {
          diffuseMap: Es,
          diffuse: Ks,
          alphaCutOff: bs,
          emissiveMap: os,
          emissive: Zs,
          normalMap: Us,
          roughnessMap: Ps,
          roughnessChannel: xs,
          roughness: qs,
          metalnessMap: ks,
          metalnessChannel: Ms,
          metalness: ls,
          aoMap: Cs,
          aoMapChannel: ms,
          aoMapIntensity: gs,
          alphaMap: rs,
          ior: Ds,
          clearCoatEnabled: ys,
          clearCoat: Fs,
          clearCoatMap: zs,
          clearCoatRoughness: Os,
          clearCoatRoughnessMap: Is
        } = function(ss) {
          const ws = {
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
          return ss instanceof Ku.StandardMaterial ? {
            ...ws,
            diffuseMap: ss.diffuseTexture,
            diffuse: ss.diffuseColor,
            alphaCutOff: ss.alphaCutOff,
            emissiveMap: ss.emissiveTexture,
            emissive: ss.emissiveColor,
            roughness: 1,
            alphaMap: ss.opacityTexture
          } : ss instanceof Dw ? {
            ...ws,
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
          } : ws
        }(ss);
      return null !== Es ? (ns.push(`${us}color3f inputs:diffuseColor.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Es.uniqueId}_diffuse.outputs:rgb>`), ss.needAlphaBlending() ? ns.push(`${us}float inputs:opacity.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Es.uniqueId}_diffuse.outputs:a>`) : ss.needAlphaTesting() && (ns.push(`${us}float inputs:opacity.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Es.uniqueId}_diffuse.outputs:a>`), ns.push(`${us}float inputs:opacityThreshold = ${bs}`)), cs.push(yE(Es, ss, "diffuse", Ks, ws, Gs))) : ns.push(`${us}color3f inputs:diffuseColor = ${rE(Ks||Qs.Color3.White())}`), null !== os ? (ns.push(`${us}color3f inputs:emissiveColor.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${os.uniqueId}_emissive.outputs:rgb>`), cs.push(yE(os, ss, "emissive", Zs, ws, Gs))) : Zs && Zs.toLuminance() > 0 && ns.push(`${us}color3f inputs:emissiveColor = ${rE(Zs)}`), null !== Us && (ns.push(`${us}normal3f inputs:normal.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Us.uniqueId}_normal.outputs:rgb>`), cs.push(yE(Us, ss, "normal", null, ws, Gs))), null !== Cs && (ns.push(`${us}float inputs:occlusion.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Cs.uniqueId}_occlusion.outputs:${ms}>`), cs.push(yE(Cs, ss, "occlusion", new Qs.Color3(gs, gs, gs), ws, Gs))), null !== Ps ? (ns.push(`${us}float inputs:roughness.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Ps.uniqueId}_roughness.outputs:${xs}>`), cs.push(yE(Ps, ss, "roughness", new Qs.Color3(qs, qs, qs), ws, Gs))) : ns.push(`${us}float inputs:roughness = ${qs}`), null !== ks ? (ns.push(`${us}float inputs:metallic.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${ks.uniqueId}_metallic.outputs:${Ms}>`), cs.push(yE(ks, ss, "metallic", new Qs.Color3(ls, ls, ls), ws, Gs))) : ns.push(`${us}float inputs:metallic = ${ls}`), null !== rs ? (ns.push(`${us}float inputs:opacity.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${rs.uniqueId}_opacity.outputs:r>`), ns.push(`${us}float inputs:opacityThreshold = 0.0001`), cs.push(yE(rs, ss, "opacity", null, ws, Gs))) : ns.push(`${us}float inputs:opacity = ${ss.alpha}`), ys && (null !== zs ? (ns.push(`${us}float inputs:clearcoat.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${zs.uniqueId}_clearcoat.outputs:r>`), cs.push(yE(zs, ss, "clearcoat", new Qs.Color3(Fs, Fs, Fs), ws, Gs))) : ns.push(`${us}float inputs:clearcoat = ${Fs}`), null !== Is ? (ns.push(`${us}float inputs:clearcoatRoughness.connect = </Root/Materials/Material_${ss.uniqueId}/Texture_${Is.uniqueId}_clearcoatRoughness.outputs:g>`), cs.push(yE(Is, ss, "clearcoatRoughness", new Qs.Color3(Os, Os, Os), ws, Gs))) : ns.push(`${us}float inputs:clearcoatRoughness = ${Os}`)), ns.push(`${us}float inputs:ior = ${Ds}`), `\n\tdef Material "Material_${ss.uniqueId}"\n\t{\n\t\tdef Shader "PreviewSurface"\n\t\t{\n\t\t\tuniform token info:id = "UsdPreviewSurface"\n${ns.join("\n")}\n\t\t\tint inputs:useSpecularWorkflow = 0\n\t\t\ttoken outputs:surface\n\t\t}\n\n\t\ttoken outputs:surface.connect = </Root/Materials/Material_${ss.uniqueId}/PreviewSurface.outputs:surface>\n\n${cs.join("\n")}\n\n\t}\n`
    }

    function zE(ss) {
      ss.computeWorldMatrix(!0);
      const ws = ss.getWorldMatrix().clone(),
        Gs = ss.RY().useRightHandedSystem;
      let us = ss.material?._getEffectiveOrientation(ss) ?? ss.sideOrientation,
        Es = !Gs,
        Ks = ss.parent;
      for (; Ks;) {
        if (tG(Ks, Gs) && null === Ks.parent) {
          Gs || (ws.multiplyToRef(Ks.getWorldMatrix().invert(), ws), us = us === cs.b.ClockWiseSideOrientation ? cs.b.CounterClockWiseSideOrientation : cs.b.ClockWiseSideOrientation), Es = !1;
          break
        }
        Ks = Ks.parent
      }
      return ws.determinant() < 0 && ns.Tools.Warn(`Mesh ${ss.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
        matrix: ws,
        windingOrder: us === cs.b.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
        convertToRightHanded: Es
      }
    }
    async function OE(ss, ws, Gs) {
      const cs = {
        fflateUrl: "https://unpkg.com/fflate@0.8.2",
        includeAnchoringProperties: !0,
        anchoringType: "plane",
        planeAnchoringAlignment: "horizontal",
        modelFileName: "model.usda",
        precision: 5,
        exportCamera: !1,
        cameraSensorWidth: 35,
        ...ws
      };
      "undefined" === typeof fflate && await ns.Tools.LoadScriptAsync(cs.fflateUrl);
      const Es = {};
      Es[cs.modelFileName] = null;
      let Ks = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      Ks += function(ss) {
        return `def Xform "Root"\n    {\n        def Scope "Scenes" (\n            kind = "sceneLibrary"\n        )\n        {\n            def Xform "Scene" (\n                customData = {\n                    bool preliminary_collidesWithEnvironment = 0\n                    string sceneName = "Scene"\n                }\n                sceneName = "Scene"\n            )\n            {${!0===ss.includeAnchoringProperties?`\n\t\ttoken preliminary:anchoring:type = "${ss.anchoringType}"\n\t\ttoken preliminary:planeAnchoring:alignment = "${ss.planeAnchoringAlignment}"`:""}\n            `
      }(cs);
      const bs = {};
      for (const us of ss.meshes) {
        if (0 === us.getTotalVertices()) continue;
        const ss = us,
          ws = ss.geometry,
          os = ss.material;
        if (!os || !ws || Gs && !Gs(ss)) continue;
        if (-1 !== ["StandardMaterial", "PBRMaterial", "PBRMetallicRoughnessMaterial"].indexOf(os.getClassName())) {
          const Gs = "geometries/Geometry_" + ws.uniqueId + ".usda",
            {
              matrix: us,
              windingOrder: ns,
              convertToRightHanded: Zs
            } = zE(ss);
          if (!(Gs in Es)) {
            const ss = kE(ws, cs, ns, Zs);
            Es[Gs] = QE(ss)
          }
          os.uniqueId in bs || (bs[os.uniqueId] = os), Ks += CE(ss, us)
        } else ns.Tools.Warn("USDZExportAsync does not support this material type: " + os.getClassName())
      }
      ss.activeCamera && cs.exportCamera && (Ks += function(ss, ws) {
        const Gs = "Camera_" + ss.uniqueId,
          ns = ME(us.Matrix.RotationY(Math.PI).multiply(ss.getWorldMatrix()));
        if (ss.mode === Ds.d.ORTHOGRAPHIC_CAMERA) return `def Camera "${Gs}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${ns}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${ss.minZ.toPrecision(ws.precision)}, ${ss.maxZ.toPrecision(ws.precision)})\n\t\t\tfloat horizontalAperture = ${(10*(Math.abs(ss.orthoLeft||1)+Math.abs(ss.orthoRight||1))).toPrecision(ws.precision)}\n\t\t\tfloat verticalAperture = ${(10*(Math.abs(ss.orthoTop||1)+Math.abs(ss.orthoBottom||1))).toPrecision(ws.precision)}\n\t\t\ttoken projection = "orthographic"\n\t\t}\n\t\n\t`;
        {
          const us = ss.NP().getAspectRatio(ss),
            cs = ws.cameraSensorWidth || 35;
          return `def Camera "${Gs}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${ns}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${ss.minZ.toPrecision(ws.precision)}, ${ss.maxZ.toPrecision(ws.precision)})\n\t\t\tfloat focalLength = ${(cs/(2*Math.tan(.5*ss.fov))).toPrecision(ws.precision)}\n            token projection = "perspective"\n\t\t\tfloat horizontalAperture = ${(cs*us).toPrecision(ws.precision)}\n\t\t\tfloat verticalAperture = ${(cs/us).toPrecision(ws.precision)}            \n\t\t}\n\t\n\t`
        }
      }(ss.activeCamera, cs)), Ks += "\n            }\n        }";
      const os = {};
      Ks += function(ss, ws, Gs) {
        const us = [];
        for (const ns in ss) {
          const cs = ss[ns];
          us.push(FE(cs, ws, Gs))
        }
        return `\n    def "Materials"\n{\n${us.join("")}\n}\n\n`
      }(bs, os, cs), Ks += "\n    }", Es[cs.modelFileName] = fflate.strToU8(Ks);
      for (const us in os) {
        const {
          texture: ss,
          ext: ws,
          mimeType: Gs
        } = os[us], ns = await lG(ss);
        if (ns && DE(ns.mimeType) && ns.mimeType === Gs) Es[`textures/Texture_${us}.${ws}`] = new Uint8Array(ns.data);
        else {
          const ns = ss.getSize(),
            cs = await (0, ms.g)(ss),
            Ks = await ys.DumpTools.DumpDataAsync(ns.width, ns.height, cs, Gs, void 0, !1, !0);
          Es[`textures/Texture_${us}.${ws}`] = new Uint8Array(Ks).slice()
        }
      }
      let Zs = 0;
      for (const us in Es) {
        const ss = Es[us];
        if (!ss) continue;
        Zs += 34 + us.length;
        const ws = 63 & Zs;
        if (4 !== ws) {
          const Gs = new Uint8Array(64 - ws);
          Es[us] = [ss, {
            extra: {
              12345: Gs
            }
          }]
        }
        Zs = ss.length
      }
      return fflate.zipSync(Es, {
        level: 0
      })
    }
    var IE = Gs(45538);
    class eE {
      static Export(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        if (!ss || 0 === ss.bones.length) throw new Error("Invalid or empty skeleton provided");
        let us = ws;
        ws && 0 !== ws.length || (us = ss.animations.map((ss => ss.name)));
        let ns = null;
        for (const os of us) {
          const ws = ss.getAnimationRange(os);
          ws && (ns = ns ? new IE.e("animation-range", Math.min(ns.from, ws.from), Math.max(ns.to, ws.to)) : ws)
        }
        if (!ns && (ss.animations.length > 0 && (ns = ss.getAnimationRange(ss.animations[0].name)), !ns)) throw new Error("No animation range found in skeleton");
        const cs = Gs || 1 / (ss.animations[0]?.framePerSecond || 30),
          Es = this._BuildBoneHierarchy(ss, us);
        let Ks = 0;
        for (const os of Es) os.positionKeys.length > 0 && (Ks = Math.max(Ks, os.positionKeys.length)), os.rotationKeys.length > 0 && (Ks = Math.max(Ks, os.rotationKeys.length));
        0 === Ks && (Ks = Math.floor((ns.to - ns.from) / cs) + 1);
        let bs = "";
        return bs += "HIERARCHY\n", bs += this._ExportHierarchy(Es, 0), bs += "MOTION\n", bs += `Frames: ${Ks}\n`, bs += `Frame Time: ${cs.toFixed(6)}\n`, bs += this._ExportMotionData(Es, Ks, 0, us), bs
      }
      static _BuildBoneHierarchy(ss, ws) {
        const Gs = new Map,
          us = [];
        for (const ns of ss.bones) {
          const ss = {
            bone: ns,
            children: [],
            hasPositionChannels: !1,
            hasRotationChannels: !1,
            positionKeys: [],
            rotationKeys: []
          };
          Gs.set(ns, ss)
        }
        for (const ns of ss.bones) {
          const ss = Gs.get(ns);
          if (ns.animations.length > 0)
            for (const Gs of ns.animations) ws.includes(Gs.name) && ("position" === Gs.targetProperty ? (ss.hasPositionChannels = !0, ss.positionKeys.push(...Gs.getKeys())) : "rotationQuaternion" === Gs.targetProperty && (ss.hasRotationChannels = !0, ss.rotationKeys.push(...Gs.getKeys())));
          if (ns.getParent()) {
            const ws = Gs.get(ns.getParent());
            ws && ws.children.push(ss)
          } else us.push(ss)
        }
        return us
      }
      static _ExportHierarchy(ss, ws) {
        let Gs = "";
        const us = "    ".repeat(ws);
        for (const ns of ss) {
          const ss = ns.bone;
          if (this._IsEndSite(ns)) {
            Gs += `${us}End Site\n`, Gs += `${us}{\n`;
            const ws = this._GetBoneOffset(ss);
            Gs += `${us}    OFFSET ${ws.x.toFixed(6)} ${ws.y.toFixed(6)} ${ws.z.toFixed(6)}\n`, Gs += `${us}}\n`
          } else {
            Gs += `${0===ws?"ROOT":`${us}JOINT`} ${ss.name}\n`, Gs += `${us}{\n`;
            const cs = this._GetBoneOffset(ss);
            Gs += `${us}    OFFSET ${cs.x.toFixed(6)} ${cs.y.toFixed(6)} ${cs.z.toFixed(6)}\n`;
            const Es = [];
            ns.hasPositionChannels && Es.push("Xposition", "Yposition", "Zposition"), ns.hasRotationChannels && Es.push("Zrotation", "Xrotation", "Yrotation"), Es.length > 0 && (Gs += `${us}    CHANNELS ${Es.length} ${Es.join(" ")}\n`), ns.children.length > 0 && (Gs += this._ExportHierarchy(ns.children, ws + 1)), Gs += `${us}}\n`
          }
        }
        return Gs
      }
      static _IsEndSite(ss) {
        return 0 === ss.children.length
      }
      static _GetBoneOffset(ss) {
        try {
          if (!ss.getParent()) return ss.getRestMatrix().getTranslation();
          return ss.getLocalMatrix().getTranslation()
        } catch (ws) {
          return us.AP.Zero()
        }
      }
      static _ExportMotionData(ss, ws, Gs, us) {
        let ns = "";
        for (let cs = 0; cs < ws; cs++) {
          const ws = [];
          this._CollectFrameValues(ss, cs + Gs, ws, us), ns += ws.map((ss => ss.toFixed(6))).join(" ") + "\n"
        }
        return ns
      }
      static _CollectFrameValues(ss, ws, Gs, us) {
        for (const ns of ss)
          if (!this._IsEndSite(ns)) {
            if (ns.hasPositionChannels) {
              const ss = this._GetPositionAtFrameIndex(ns.positionKeys, ws);
              Gs.push(ss.x, ss.y, ss.z)
            }
            if (ns.hasRotationChannels) {
              const ss = this._GetRotationAtFrameIndex(ns.rotationKeys, ws),
                us = this._QuaternionToEuler(ss);
              Gs.push(us.z, us.x, us.y)
            }
            ns.children.length > 0 && this._CollectFrameValues(ns.children, ws, Gs, us)
          }
      }
      static _GetPositionAtFrameIndex(ss, ws) {
        if (0 === ss.length) return us.AP.Zero();
        return ss[Math.max(0, Math.min(ws, ss.length - 1))].value.clone()
      }
      static _GetRotationAtFrameIndex(ss, ws) {
        if (0 === ss.length) return us.Quaternion.Identity();
        return ss[Math.max(0, Math.min(ws, ss.length - 1))].value.clone()
      }
      static _QuaternionToEuler(ss) {
        const ws = new us.Matrix;
        ss.toRotationMatrix(ws);
        const Gs = ws.m;
        let cs, Es, Ks;
        const bs = Math.sqrt(Gs[0] * Gs[0] + Gs[1] * Gs[1]);
        return bs > hG.d ? (cs = Math.atan2(Gs[6], Gs[10]), Es = Math.atan2(-Gs[2], bs), Ks = Math.atan2(Gs[1], Gs[0])) : (cs = Math.atan2(-Gs[9], Gs[5]), Es = Math.atan2(-Gs[2], bs), Ks = 0), new us.AP(ns.Tools.ToDegrees(cs), ns.Tools.ToDegrees(Es), ns.Tools.ToDegrees(Ks))
      }
    }

    function BE(ss) {
      return "string" === typeof ss?.name
    }
    const HE = Symbol("__xml:meta$__"),
      TE = Symbol("__xml:name$__");

    function hE(ss, ws) {
      Object.prototype.hasOwnProperty.call(ss.metadata, HE) || (ss.metadata[HE] = []), ss.metadata[HE].push(ws)
    }

    function SE(ss) {
      return (ws, Gs) => {
        ws[TE] = ss
      }
    }

    function tE() {
      return (ss, ws) => hE(ws, {
        kind: "none",
        prop: String(ws.name),
        ignore: !0
      })
    }

    function RE(ss) {
      return (ws, Gs) => hE(Gs, {
        kind: "attr",
        prop: String(Gs.name),
        ...ss
      })
    }

    function WE(ss) {
      return (ws, Gs) => hE(Gs, {
        kind: "elem",
        prop: String(Gs.name),
        ...ss
      })
    }

    function VE(ss) {
      const ws = "function" === typeof ss ? ss : ss?.constructor,
        Gs = ws?.[Symbol.metadata];
      if (!Gs) return [];
      const us = [];
      let ns = Gs;
      for (; ns;) Object.prototype.hasOwnProperty.call(ns, HE) && us.push(...ns[HE]), ns = Object.getPrototypeOf(ns);
      return us
    }

    function LE(ss) {
      const ws = ss?.constructor?.[TE];
      return ws || void 0
    }

    function pE(ss) {
      return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(ss)
    }

    function vE(ss) {
      if (BE(ss)) return ss;
      const ws = (ss ?? "").trim();
      if (!ws) return {
        name: ""
      };
      const Gs = ws.indexOf(":");
      if (-1 === Gs) return {
        name: ws
      };
      if (-1 !== ws.indexOf(":", Gs + 1)) return {
        name: ws
      };
      const us = ws.slice(0, Gs),
        ns = ws.slice(Gs + 1);
      return pE(us) && pE(ns) ? {
        ns: us,
        name: ns
      } : {
        name: ws
      }
    }

    function YE(ss, ws) {
      return ws ? `${ws}:${ss}` : ss
    }
    const aE = Object.freeze({
        eps: 1e-6,
        maxDecimalsCap: 15,
        trimTrailingZeros: !0,
        allowScientific: !1,
        snapNearZero: !0
      }),
      fE = Object.freeze({
        number: aE
      });

    function NE(ss) {
      const ws = ss?.eps ?? aE.eps;
      return {
        eps: ws,
        maxDecimalsCap: ss?.maxDecimalsCap ?? aE.maxDecimalsCap,
        trimTrailingZeros: ss?.trimTrailingZeros ?? aE.trimTrailingZeros,
        fixedDecimals: ss?.fixedDecimals,
        allowScientific: ss?.allowScientific ?? aE.allowScientific,
        snapNearZero: ss?.snapNearZero ?? aE.snapNearZero,
        zeroThreshold: ss?.zeroThreshold ?? ws,
        perAttributeEps: ss?.perAttributeEps
      }
    }

    function XE(ss) {
      return {
        number: NE(ss?.number)
      }
    }
    class AE {
      constructor(ss) {
        if (this.o = ss, this._o = ss.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
      }
      toString(ss) {
        if (!Number.isFinite(ss)) throw new Error(`Cannot format non-finite number: ${ss}`);
        const ws = this._o,
          Gs = this._clampInt(ws.maxDecimalsCap ?? 15, 0, 20),
          us = ws.trimTrailingZeros ?? !0,
          ns = ws.snapNearZero ?? !0,
          cs = ws.zeroThreshold ?? ws.eps,
          Es = 1 / ws.eps;
        let Ks, bs = Math.round(ss * Es) / Es;
        if (Object.is(bs, -0) && (bs = 0), ns && Math.abs(bs) <= cs && (bs = 0), Ks = void 0 !== ws.fixedDecimals ? this._clampInt(ws.fixedDecimals, 0, Gs) : this._clampInt(Math.ceil(-Math.log10(ws.eps)), 0, Gs), ws.allowScientific, 0 === Ks) return String(Math.trunc(bs));
        let os = bs.toFixed(Ks);
        if (us && void 0 === ws.fixedDecimals && (os = os.replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "").replace(/\.$/, "")), /[eE]/.test(os)) throw new Error(`Scientific notation not allowed in XML output: ${os}`);
        return os
      }
      _clampInt(ss, ws, Gs) {
        return Number.isFinite(ss) ? (ss = Math.trunc(ss), Math.max(ws, Math.min(Gs, ss))) : ws
      }
    }

    function dE(ss) {
      return ss instanceof Date
    }

    function iE(ss) {
      return "string" === typeof ss
    }

    function sJ(ss) {
      return "string" === typeof ss || "number" === typeof ss || "boolean" === typeof ss || "bigint" === typeof ss || dE(ss)
    }

    function wJ(ss) {
      return "number" === typeof ss || "boolean" === typeof ss || "bigint" === typeof ss || dE(ss)
    }
    class GJ {
      constructor(ss, ws) {
        this._ns = new Map, this._prefixCount = 0, this._builder = ss, this._format = XE(ws), this._nFmt = new AE(this._format)
      }
      withNamespace() {
        for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
        for (const us of ws) this._assignNamespace(us);
        return this
      }
      serialize(ss, ws) {
        if (!(ws = ws ?? LE(ss))) throw new Error("can not find name for given object");
        const Gs = vE(ws);
        Gs.ns && this._assignNamespace(Gs.ns, "xmlns"), this._gatherNamespaces(ss, new WeakSet);
        const us = this._builder.ele(null, Gs.name);
        for (const [ns, cs] of Array.from(this._ns.entries())) us.att("xmlns", cs, ns);
        this._writeObjectContent(us, ss, (new WeakSet).add(ss)), this._builder.end()
      }
      _writeObject(ss, ws, Gs) {
        if (Gs.has(ws)) return;
        if (Gs.add(ws), Array.isArray(ws)) {
          for (const us of ws) wJ(us) || (iE(us) ? this._builder.text(us) : this._writeObject(ss, us, Gs));
          return
        }
        const us = LE(ws);
        if (!us) return;
        const ns = vE(us),
          cs = this._getPrefix(ns),
          Es = YE(ns.name, cs);
        ss.ele(null, Es), this._writeObjectContent(ss, ws, Gs), this._builder.end()
      }
      _getPrefix(ss) {
        if (ss.ns) {
          const ws = this._ns.get(ss.ns.toLowerCase());
          if ("xmlns" !== ws) return ws
        }
      }
      _writeObjectContent(ss, ws, Gs) {
        const us = VE(ws) ?? [],
          ns = new Map;
        for (const Es of us) {
          const ss = ns.get(Es.prop) ?? [];
          ss.push(Es), ns.set(Es.prop, ss)
        }
        const cs = Object.keys(ws).sort(((ss, ws) => {
          const Gs = (ns.get(ss) ?? []).some((ss => "attr" === ss.kind));
          return Gs === (ns.get(ws) ?? []).some((ss => "attr" === ss.kind)) ? 0 : Gs ? -1 : 1
        }));
        for (const Es of cs) {
          const us = ws[Es];
          if (null === us || void 0 === us) continue;
          const cs = ns.get(Es);
          if (cs) {
            if (cs.some((ss => !0 === ss.ignore || "none" === ss.kind))) continue;
            for (const ws of cs) {
              const Gs = ws.name ?? ws.prop.toLowerCase();
              if (Gs) switch (ws.kind) {
                case "attr": {
                  let ns = null;
                  if ("number" === typeof us && this._nFmt && (ns = this._nFmt.toString(us)), ws.formatter) {
                    ns = new ws.formatter(this._format).toString(us)
                  }
                  if (ns = ns ?? us.toString(), ns) {
                    const ws = vE(Gs),
                      us = this._getPrefix(ws),
                      cs = YE(ws.name, us);
                    ss.att(null, cs, ns)
                  }
                  break
                }
              }
            }
          } else wJ(us) || (iE(us) ? this._builder.text(us) : this._writeObject(ss, us, Gs))
        }
      }
      _gatherNamespaces(ss, ws) {
        if (ws.has(ss)) return;
        if (ws.add(ss), Array.isArray(ss)) {
          for (const Gs of ss) sJ(Gs) || this._gatherNamespaces(Gs, ws);
          return
        }
        const Gs = LE(ss);
        Gs && this._assignNamespace(Gs);
        const us = VE(ss) ?? [],
          ns = new Map;
        for (const Es of us) {
          const ss = ns.get(Es.prop) ?? [];
          ss.push(Es), ns.set(Es.prop, ss)
        }
        const cs = [];
        for (const Es of Object.keys(ss)) {
          const ws = ss[Es];
          if (null === ws || void 0 === ws) continue;
          const Gs = ns.get(Es);
          if (Gs) {
            if (Gs.some((ss => !0 === ss.ignore || "none" === ss.kind))) continue;
            for (const ss of Gs) ss.name && this._assignNamespace(ss.name)
          }
          cs.push(ws)
        }
        for (const Es of cs) sJ(Es) || this._gatherNamespaces(Es, ws)
      }
      _assignNamespace(ss, ws) {
        const Gs = vE(ss);
        if (Gs?.ns) {
          const ss = Gs.ns.toLowerCase();
          this._ns.get(ss) || this._ns.set(ss, ws ?? this._buildNsPrefix(ss))
        } else if ("xmlns" === ws) {
          const ss = Gs.name.toLowerCase();
          this._ns.get(ss) || this._ns.set(ss, ws ?? this._buildNsPrefix(ss))
        }
      }
      _buildNsPrefix(ss) {
        let ws, Gs = !1;
        do {
          ws = "ns" + this._prefixCount++;
          for (const ss of Array.from(this._ns.values()))
            if (ss === ws) {
              Gs = !0;
              break
            }
        } while (Gs);
        return ws
      }
    }
    class uJ {}
    var nJ;
    uJ.OpenTag = "<", uJ.CloseTag = ">", uJ.Slash = "/", uJ.Question = "?", uJ.Quote = '"', uJ.Equal = "=", uJ.Space = " ", uJ.Semicolon = ":", uJ.Dec = "<?xml", uJ.Xml = "xml", uJ.Xmlns = "xmlns", uJ.Xsi = "xsi", uJ.VersionKeyword = "version", uJ.EncodingKeyword = "encoding", uJ.StandaloneKeyword = "standalone",
      function(ss) {
        ss[ss.Declaration = 0] = "Declaration", ss[ss.Tag = 1] = "Tag", ss[ss.Attribute = 2] = "Attribute", ss[ss.Text = 3] = "Text"
      }(nJ || (nJ = {}));
    class cJ {
      constructor(ss) {
        this._ctxStack = [], this._d = 0, this._w = ss
      }
      dec(ss, ws, Gs) {
        return this._w.write(uJ.Dec), this._writeAttStr(uJ.VersionKeyword, ss), ws && this._writeAttStr(uJ.EncodingKeyword, ws), void 0 !== Gs && this._writeAttStr(uJ.StandaloneKeyword, Gs ? "yes" : "no"), this._w.write(uJ.Question, uJ.CloseTag), this
      }
      att(ss, ws, Gs) {
        const us = this._peekContext();
        if (!us) throw new Error("att() without open element");
        if (us.closed) throw new Error(`att() after start tag closed for <${us.name}>`);
        if (this._isXmlnsDecl(ss, ws)) {
          if (ws === uJ.Xmlns) us.defaultNs = Gs, this._registerNamespace(us, "", Gs), this._writeAttStr(uJ.Xmlns, Gs);
          else if (ss) this._registerNamespace(us, ws, Gs), this._writeAttStr(`${ss}:${ws}`, Gs);
          else {
            const ss = ws.slice(6);
            this._registerNamespace(us, ss, Gs), this._writeAttStr(ws, Gs)
          }
          return us.lastToken = nJ.Attribute, this
        }
        let ns = ws;
        if (ss) {
          ns = `${this._ensurePrefixDeclared(us,ss)}:${ws}`
        }
        return us.lastToken = nJ.Attribute, this._writeAttStr(ns, Gs), this
      }
      ele(ss, ws) {
        const Gs = this._peekContext();
        Gs && this._closeOpenTagIfNeeded(Gs);
        let us = ws;
        if (ss) {
          us = `${this._lookupPrefix(ss)??ss}:${ws}`
        }
        return this._pushContext(us, ++this._d), this._w.write(uJ.OpenTag, us), this
      }
      text(ss) {
        const ws = this._peekContext();
        if (!ws) throw new Error("text() without open element");
        return this._closeOpenTagIfNeeded(ws), ws.lastToken = nJ.Text, this._w.write(this._escText(ss)), this
      }
      end() {
        const ss = this._popContext();
        return ss && (this._d--, ss.closed ? this._w.write(uJ.OpenTag, uJ.Slash, ss.name, uJ.CloseTag) : this._w.write(uJ.Slash, uJ.CloseTag)), this
      }
      _pushContext(ss, ws) {
        const Gs = new cJ.Context(ss, ws);
        return this._ctxStack.push(Gs), Gs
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
      _writeAttStr(ss, ws) {
        this._w.write(uJ.Space, ss, uJ.Equal, uJ.Quote, this._escAttr(ws), uJ.Quote)
      }
      _lookupPrefix(ss) {
        let ws = this._ctxStack.length - 1;
        if (ws >= 0)
          do {
            const Gs = this._ctxStack[ws--],
              us = Gs.ns2prefix?.get(ss);
            if (us) return us
          } while (ws >= 0)
      }
      _escText(ss) {
        return ss.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      }
      _escAttr(ss) {
        return this._escText(ss).replace(/"/g, "&quot;").replace(/'/g, "&apos;")
      }
      _isXmlnsDecl(ss, ws) {
        if (ss) return ss === uJ.Xmlns;
        const Gs = ws.length,
          us = uJ.Xmlns.length;
        return Gs >= us && (ws.startsWith(uJ.Xmlns) && (ws.length == us || ws[us] == uJ.Semicolon))
      }
      _registerNamespace(ss, ws, Gs) {
        if (ws === uJ.Xml || ws === uJ.Xmlns) throw new Error(`reserved prefix '${ws}'`);
        const us = ss.prefix2ns.get(ws);
        if (us && us !== Gs) throw new Error(`prefix '${ws}' already bound to a different namespace`);
        ss.ns2prefix.get(Gs) || ss.ns2prefix.set(Gs, ws), ss.prefix2ns.set(ws, Gs)
      }
      _allocPrefix(ss) {
        let ws = 1;
        for (;;) {
          const Gs = "ns" + ws++;
          if (!ss.prefix2ns.has(Gs)) return Gs
        }
      }
      _ensurePrefixDeclared(ss, ws) {
        const Gs = this._lookupPrefix(ws);
        if (Gs) return Gs;
        if (ss.closed) throw new Error(`can not declare namespace after start tag closed for <${ss.name}>`);
        const us = this._allocPrefix(ss);
        return this._writeAttStr(`${uJ.Xmlns}:${us}`, ws), this._registerNamespace(ss, us, ws), us
      }
      _closeOpenTagIfNeeded(ss) {
        ss.closed || (this._w.write(uJ.CloseTag), ss.closed = !0)
      }
    }
    cJ.Context = class {
      constructor(ss, ws) {
        this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = ss, this.depth = ws
      }
    };
    class EJ {
      constructor() {
        this.count = 0, this._chunks = []
      }
      write() {
        for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
        if (0 === ws.length) return this;
        const us = ws.join("");
        return this._chunks.push(us), this.count += us.length, this
      }
      toString() {
        return this._chunks.join("")
      }
      clear() {
        this._chunks = [], this.count = 0
      }
    }
    class JJ {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._sink = ss, this._opts = ws, this.count = 0, this._encoder = new TextEncoder, this._pending = "", this._pendingChars = 0
      }
      write() {
        for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
        if (0 === ws.length) return this;
        const us = ws.join("");
        if (0 === us.length) return this;
        this._pending += us, this._pendingChars += us.length;
        const ns = this._opts.flushChars ?? 65536;
        return this._pendingChars >= ns && this.flush(), this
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
    const KJ = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02",
      jJ = "http://schemas.microsoft.com/3dmanufacturing/trianglesets/2021/07";
    var bJ, oJ;
    ! function(ss) {
      ss.micron = "micron", ss.millimeter = "millimeter", ss.centimeter = "centimeter", ss.inch = "inch", ss.foot = "foot", ss.meter = "meter"
    }(bJ || (bJ = {})),
    function(ss) {
      ss.model = "model", ss.solidsupport = "solidsupport", ss.support = "support", ss.surface = "surface", ss.other = "other"
    }(oJ || (oJ = {}));
    const ZJ = "http://schemas.openxmlformats.org/package/2006/content-types",
      UJ = "http://schemas.openxmlformats.org/package/2006/relationships";
    var PJ;
    ! function(ss) {
      ss.Relationships = "application/vnd.openxmlformats-package.relationships+xml", ss.Model = "application/vnd.ms-package.3dmanufacturing-3dmodel+xml", ss.Materials = "application/vnd.ms-package.3dmanufacturing-material+xml", ss.Colors = "application/vnd.ms-package.3dmanufacturing-colors+xml", ss.Texture = "application/vnd.ms-package.3dmanufacturing-texture+xml", ss.Texture2D = "application/vnd.ms-package.3dmanufacturing-texture2d+xml", ss.Production = "application/vnd.ms-package.3dmanufacturing-production+xml", ss.Slice = "application/vnd.ms-package.3dmanufacturing-slice+xml", ss.BeamLattice = "application/vnd.ms-package.3dmanufacturing-beamlattice+xml", ss.SecureContent = "application/vnd.ms-package.3dmanufacturing-securecontent+xml", ss.Png = "image/png", ss.Jpeg = "image/jpeg", ss.Tiff = "image/tiff", ss.Xml = "application/xml"
    }(PJ || (PJ = {}));
    const xJ = "_rels/",
      qJ = "3D/",
      kJ = "3dmodel.model",
      QJ = ".rels",
      MJ = "[Content_Types].xml";
    class lJ {
      static IsKnown(ss) {
        return lJ.Known.has(ss)
      }
      static IsThreeDimModel(ss) {
        return ss === lJ.ThreeDimModel
      }
    }
    lJ.ThreeDimModel = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel", lJ.Thumbnail = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail", lJ.PrintTicket = "http://schemas.microsoft.com/3dmanufacturing/2013/01/printticket", lJ.MustPreserve = "http://schemas.openxmlformats.org/package/2006/relationships/mustpreserve", lJ.Known = new Set([lJ.ThreeDimModel, lJ.Thumbnail, lJ.PrintTicket, lJ.MustPreserve]);
    let CJ = (() => {
        let ss, ws, Gs = [SE({
            ns: ZJ,
            name: "Types"
          })],
          us = [];
        ws = class {
          constructor() {
            this.items = []
          }
        };
        return (0, Fs.j)(ws, "ThreeMfContentTypes"), (() => {
          const ns = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Fs.f)(null, ss = {
            value: ws
          }, Gs, {
            kind: "class",
            name: ws.name,
            metadata: ns
          }, null, us), ws = ss.value, ns && Object.defineProperty(ws, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ns
          }), (0, Fs.g)(ws, us)
        })(), ws
      })(),
      mJ = (() => {
        let ss, ws, Gs, us, ns = [SE({
            ns: ZJ,
            name: "Default"
          })],
          cs = [],
          Es = [],
          Ks = [],
          bs = [],
          os = [];
        ws = class {
          constructor(ss, ws) {
            this.ext = (0, Fs.g)(this, Es, void 0), this.ct = ((0, Fs.g)(this, Ks), (0, Fs.g)(this, bs, void 0)), (0, Fs.g)(this, os), this.ext = ss, this.ct = ws
          }
        };
        return (0, Fs.j)(ws, "ThreeMfContentType"), (() => {
          const Zs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Gs = [RE({
            name: {
              ns: ZJ,
              name: "Extension"
            }
          })], us = [RE({
            name: {
              ns: ZJ,
              name: "ContentType"
            }
          })], (0, Fs.f)(null, null, Gs, {
            kind: "field",
            name: "ext",
            static: !1,
            private: !1,
            access: {
              has: ss => "ext" in ss,
              get: ss => ss.ext,
              set: (ss, ws) => {
                ss.ext = ws
              }
            },
            metadata: Zs
          }, Es, Ks), (0, Fs.f)(null, null, us, {
            kind: "field",
            name: "ct",
            static: !1,
            private: !1,
            access: {
              has: ss => "ct" in ss,
              get: ss => ss.ct,
              set: (ss, ws) => {
                ss.ct = ws
              }
            },
            metadata: Zs
          }, bs, os), (0, Fs.f)(null, ss = {
            value: ws
          }, ns, {
            kind: "class",
            name: ws.name,
            metadata: Zs
          }, null, cs), ws = ss.value, Zs && Object.defineProperty(ws, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Zs
          }), (0, Fs.g)(ws, cs)
        })(), ws
      })(),
      gJ = (() => {
        let ss, ws, Gs = [SE({
            ns: UJ,
            name: "Relationships"
          })],
          us = [];
        ws = class {
          constructor() {
            this.items = []
          }
        };
        return (0, Fs.j)(ws, "ThreeMfRelationships"), (() => {
          const ns = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Fs.f)(null, ss = {
            value: ws
          }, Gs, {
            kind: "class",
            name: ws.name,
            metadata: ns
          }, null, us), ws = ss.value, ns && Object.defineProperty(ws, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ns
          }), (0, Fs.g)(ws, us)
        })(), ws
      })(),
      rJ = (() => {
        let ss, ws, Gs, us, ns, cs = [SE({
            ns: UJ,
            name: "Relationship"
          })],
          Es = [],
          Ks = [],
          bs = [],
          os = [],
          Zs = [],
          Us = [],
          Ps = [];
        ws = class {
          constructor(ss, ws, Gs) {
            this.id = (0, Fs.g)(this, Ks, void 0), this.type = ((0, Fs.g)(this, bs), (0, Fs.g)(this, os, void 0)), this.target = ((0, Fs.g)(this, Zs), (0, Fs.g)(this, Us, void 0)), (0, Fs.g)(this, Ps), this.id = ss, this.type = ws, this.target = Gs
          }
        };
        return (0, Fs.j)(ws, "ThreeMfRelationship"), (() => {
          const xs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Gs = [RE({
            name: "Id"
          })], us = [RE({
            name: "Type"
          })], ns = [RE({
            name: "Target"
          })], (0, Fs.f)(null, null, Gs, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: ss => "id" in ss,
              get: ss => ss.id,
              set: (ss, ws) => {
                ss.id = ws
              }
            },
            metadata: xs
          }, Ks, bs), (0, Fs.f)(null, null, us, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: ss => "type" in ss,
              get: ss => ss.type,
              set: (ss, ws) => {
                ss.type = ws
              }
            },
            metadata: xs
          }, os, Zs), (0, Fs.f)(null, null, ns, {
            kind: "field",
            name: "target",
            static: !1,
            private: !1,
            access: {
              has: ss => "target" in ss,
              get: ss => ss.target,
              set: (ss, ws) => {
                ss.target = ws
              }
            },
            metadata: xs
          }, Us, Ps), (0, Fs.f)(null, ss = {
            value: ws
          }, cs, {
            kind: "class",
            name: ws.name,
            metadata: xs
          }, null, Es), ws = ss.value, xs && Object.defineProperty(ws, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: xs
          }), (0, Fs.g)(ws, Es)
        })(), ws
      })();
    class DJ {
      constructor(ss, ws, Gs) {
        this.contentTypes = ss, this.relationships = ws, this.model = Gs
      }
    }
    class yJ {
      static Zero() {
        return new yJ([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
      }
      constructor(ss) {
        this.values = ss
      }
      toString() {
        return this.values.join(" ")
      }
    }
    class FJ {
      constructor(ss) {
        this.o = ss, this._f = new AE(ss)
      }
      toString(ss) {
        return ss.values.map((ss => this._f.toString(ss))).join(" ")
      }
    }
    let zJ = (() => {
        let ss, ws, Gs, us, ns, cs = [SE({
            ns: KJ,
            name: "model"
          })],
          Es = [],
          Ks = [],
          bs = [],
          os = [],
          Zs = [],
          Us = [],
          Ps = [];
        ws = class {
          constructor() {
            this.unit = (0, Fs.g)(this, Ks, bJ.millimeter), this.requiredextensions = ((0, Fs.g)(this, bs), (0, Fs.g)(this, os, void 0)), this.recommendedextensions = ((0, Fs.g)(this, Zs), (0, Fs.g)(this, Us, void 0)), this.metadata = (0, Fs.g)(this, Ps)
          }
        };
        return (0, Fs.j)(ws, "ThreeMfModel"), (() => {
          const xs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Gs = [RE({
            name: "unit"
          })], us = [RE({
            name: "requiredextensions"
          })], ns = [RE({
            name: "recommendedextensions"
          })], (0, Fs.f)(null, null, Gs, {
            kind: "field",
            name: "unit",
            static: !1,
            private: !1,
            access: {
              has: ss => "unit" in ss,
              get: ss => ss.unit,
              set: (ss, ws) => {
                ss.unit = ws
              }
            },
            metadata: xs
          }, Ks, bs), (0, Fs.f)(null, null, us, {
            kind: "field",
            name: "requiredextensions",
            static: !1,
            private: !1,
            access: {
              has: ss => "requiredextensions" in ss,
              get: ss => ss.requiredextensions,
              set: (ss, ws) => {
                ss.requiredextensions = ws
              }
            },
            metadata: xs
          }, os, Zs), (0, Fs.f)(null, null, ns, {
            kind: "field",
            name: "recommendedextensions",
            static: !1,
            private: !1,
            access: {
              has: ss => "recommendedextensions" in ss,
              get: ss => ss.recommendedextensions,
              set: (ss, ws) => {
                ss.recommendedextensions = ws
              }
            },
            metadata: xs
          }, Us, Ps), (0, Fs.f)(null, ss = {
            value: ws
          }, cs, {
            kind: "class",
            name: ws.name,
            metadata: xs
          }, null, Es), ws = ss.value, xs && Object.defineProperty(ws, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: xs
          })
        })(), ws.KnownMeta = ["Title", "Designer", "Description", "Copyright", "LicenseTerms", "Rating", "CreationDate", "ModificationDate", "Application"], (0, Fs.g)(ws, Es), ws
      })(),
      OJ = (() => {
        let ss, ws, Gs, us, ns, cs = [SE({
            ns: KJ,
            name: "meta"
          })],
          Es = [],
          Ks = [],
          bs = [],
          os = [],
          Zs = [],
          Us = [],
          Ps = [];
        ws = class {
          constructor(ss, ws, Gs, us) {
            this.name = (0, Fs.g)(this, Ks, void 0), this.preserve = ((0, Fs.g)(this, bs), (0, Fs.g)(this, os, void 0)), this.type = ((0, Fs.g)(this, Zs), (0, Fs.g)(this, Us, void 0)), this.value = (0, Fs.g)(this, Ps), this.name = ss, this.value = ws, this.preserve = Gs, this.type = us
          }
        };
        return (0, Fs.j)(ws, "ThreeMfMeta"), (() => {
          const xs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Gs = [RE({
            name: "name"
          })], us = [RE({
            name: "preserve"
          })], ns = [RE({
            name: "type"
          })], (0, Fs.f)(null, null, Gs, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ss => "name" in ss,
              get: ss => ss.name,
              set: (ss, ws) => {
                ss.name = ws
              }
            },
            metadata: xs
          }, Ks, bs), (0, Fs.f)(null, null, us, {
            kind: "field",
            name: "preserve",
            static: !1,
            private: !1,
            access: {
              has: ss => "preserve" in ss,
              get: ss => ss.preserve,
              set: (ss, ws) => {
                ss.preserve = ws
              }
            },
            metadata: xs
          }, os, Zs), (0, Fs.f)(null, null, ns, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: ss => "type" in ss,
              get: ss => ss.type,
              set: (ss, ws) => {
                ss.type = ws
              }
            },
            metadata: xs
          }, Us, Ps), (0, Fs.f)(null, ss = {
            value: ws
          }, cs, {
            kind: "class",
            name: ws.name,
            metadata: xs
          }, null, Es), ws = ss.value, xs && Object.defineProperty(ws, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: xs
          }), (0, Fs.g)(ws, Es)
        })(), ws
      })(),
      IJ = (() => {
        let ss, ws, Gs = [SE({
            ns: KJ,
            name: "metadatagroup"
          })],
          us = [];
        ws = class {
          constructor() {
            this.metadata = []
          }
        };
        return (0, Fs.j)(ws, "ThreeMfMetadataGroup"), (() => {
          const ns = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Fs.f)(null, ss = {
            value: ws
          }, Gs, {
            kind: "class",
            name: ws.name,
            metadata: ns
          }, null, us), ws = ss.value, ns && Object.defineProperty(ws, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ns
          }), (0, Fs.g)(ws, us)
        })(), ws
      })(),
      eJ = (() => {
        let ss, ws, Gs = [SE({
            ns: KJ,
            name: "resources"
          })],
          us = [];
        ws = class {
          constructor() {
            this.object = []
          }
        };
        return (0, Fs.j)(ws, "ThreeMfResources"), (() => {
          const ns = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Fs.f)(null, ss = {
            value: ws
          }, Gs, {
            kind: "class",
            name: ws.name,
            metadata: ns
          }, null, us), ws = ss.value, ns && Object.defineProperty(ws, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ns
          }), (0, Fs.g)(ws, us)
        })(), ws
      })(),
      BJ = (() => {
        let ss, ws, Gs, us, ns, cs, Es, Ks, bs, os = [SE({
            ns: KJ,
            name: "object"
          })],
          Zs = [],
          Us = [],
          Ps = [],
          xs = [],
          qs = [],
          ks = [],
          Qs = [],
          Ms = [],
          ls = [],
          Cs = [],
          ms = [],
          gs = [],
          rs = [],
          Ds = [],
          ys = [];
        ws = class {
          constructor(ss) {
            let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oJ.model;
            this.id = (0, Fs.g)(this, Us, void 0), this.type = ((0, Fs.g)(this, Ps), (0, Fs.g)(this, xs, void 0)), this.thumbnail = ((0, Fs.g)(this, qs), (0, Fs.g)(this, ks, void 0)), this.partnumber = ((0, Fs.g)(this, Qs), (0, Fs.g)(this, Ms, void 0)), this.name = ((0, Fs.g)(this, ls), (0, Fs.g)(this, Cs, void 0)), this.pid = ((0, Fs.g)(this, ms), (0, Fs.g)(this, gs, void 0)), this.pindex = ((0, Fs.g)(this, rs), (0, Fs.g)(this, Ds, void 0)), this.metadatagroup = (0, Fs.g)(this, ys), this.id = ss, this.type = ws
          }
        };
        return (0, Fs.j)(ws, "ThreeMfObject"), (() => {
          const zs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Gs = [RE({
            name: "id"
          })], us = [RE({
            name: "type"
          })], ns = [RE({
            name: "thumbnail"
          })], cs = [RE({
            name: "partnumber"
          })], Es = [RE({
            name: "name"
          })], Ks = [RE({
            name: "pid"
          })], bs = [RE({
            name: "pindex"
          })], (0, Fs.f)(null, null, Gs, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: ss => "id" in ss,
              get: ss => ss.id,
              set: (ss, ws) => {
                ss.id = ws
              }
            },
            metadata: zs
          }, Us, Ps), (0, Fs.f)(null, null, us, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: ss => "type" in ss,
              get: ss => ss.type,
              set: (ss, ws) => {
                ss.type = ws
              }
            },
            metadata: zs
          }, xs, qs), (0, Fs.f)(null, null, ns, {
            kind: "field",
            name: "thumbnail",
            static: !1,
            private: !1,
            access: {
              has: ss => "thumbnail" in ss,
              get: ss => ss.thumbnail,
              set: (ss, ws) => {
                ss.thumbnail = ws
              }
            },
            metadata: zs
          }, ks, Qs), (0, Fs.f)(null, null, cs, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: ss => "partnumber" in ss,
              get: ss => ss.partnumber,
              set: (ss, ws) => {
                ss.partnumber = ws
              }
            },
            metadata: zs
          }, Ms, ls), (0, Fs.f)(null, null, Es, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ss => "name" in ss,
              get: ss => ss.name,
              set: (ss, ws) => {
                ss.name = ws
              }
            },
            metadata: zs
          }, Cs, ms), (0, Fs.f)(null, null, Ks, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: ss => "pid" in ss,
              get: ss => ss.pid,
              set: (ss, ws) => {
                ss.pid = ws
              }
            },
            metadata: zs
          }, gs, rs), (0, Fs.f)(null, null, bs, {
            kind: "field",
            name: "pindex",
            static: !1,
            private: !1,
            access: {
              has: ss => "pindex" in ss,
              get: ss => ss.pindex,
              set: (ss, ws) => {
                ss.pindex = ws
              }
            },
            metadata: zs
          }, Ds, ys), (0, Fs.f)(null, ss = {
            value: ws
          }, os, {
            kind: "class",
            name: ws.name,
            metadata: zs
          }, null, Zs), ws = ss.value, zs && Object.defineProperty(ws, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: zs
          }), (0, Fs.g)(ws, Zs)
        })(), ws
      })(),
      HJ = (() => {
        let ss, ws, Gs = [SE({
            ns: KJ,
            name: "mesh"
          })],
          us = [];
        ws = class {
          constructor(ss, ws) {
            this.vertices = ss ?? new TJ, this.triangles = ws ?? new SJ
          }
        };
        return (0, Fs.j)(ws, "ThreeMfMesh"), (() => {
          const ns = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Fs.f)(null, ss = {
            value: ws
          }, Gs, {
            kind: "class",
            name: ws.name,
            metadata: ns
          }, null, us), ws = ss.value, ns && Object.defineProperty(ws, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ns
          }), (0, Fs.g)(ws, us)
        })(), ws
      })(),
      TJ = (() => {
        let ss, ws, Gs = [SE({
            ns: KJ,
            name: "vertices"
          })],
          us = [];
        ws = class {
          constructor() {
            this.vertex = []
          }
        };
        return (0, Fs.j)(ws, "ThreeMfVertices"), (() => {
          const ns = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Fs.f)(null, ss = {
            value: ws
          }, Gs, {
            kind: "class",
            name: ws.name,
            metadata: ns
          }, null, us), ws = ss.value, ns && Object.defineProperty(ws, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ns
          }), (0, Fs.g)(ws, us)
        })(), ws
      })(),
      hJ = (() => {
        let ss, ws, Gs, us, ns, cs = [SE({
            ns: KJ,
            name: "vertex"
          })],
          Es = [],
          Ks = [],
          bs = [],
          os = [],
          Zs = [],
          Us = [],
          Ps = [];
        ws = class {
          constructor() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
              ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
              Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.x = (0, Fs.g)(this, Ks, void 0), this.y = ((0, Fs.g)(this, bs), (0, Fs.g)(this, os, void 0)), this.z = ((0, Fs.g)(this, Zs), (0, Fs.g)(this, Us, void 0)), (0, Fs.g)(this, Ps), this.x = ss, this.y = ws, this.z = Gs
          }
        };
        return (0, Fs.j)(ws, "ThreeMfVertex"), (() => {
          const xs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Gs = [RE({
            name: "x"
          })], us = [RE({
            name: "y"
          })], ns = [RE({
            name: "z"
          })], (0, Fs.f)(null, null, Gs, {
            kind: "field",
            name: "x",
            static: !1,
            private: !1,
            access: {
              has: ss => "x" in ss,
              get: ss => ss.x,
              set: (ss, ws) => {
                ss.x = ws
              }
            },
            metadata: xs
          }, Ks, bs), (0, Fs.f)(null, null, us, {
            kind: "field",
            name: "y",
            static: !1,
            private: !1,
            access: {
              has: ss => "y" in ss,
              get: ss => ss.y,
              set: (ss, ws) => {
                ss.y = ws
              }
            },
            metadata: xs
          }, os, Zs), (0, Fs.f)(null, null, ns, {
            kind: "field",
            name: "z",
            static: !1,
            private: !1,
            access: {
              has: ss => "z" in ss,
              get: ss => ss.z,
              set: (ss, ws) => {
                ss.z = ws
              }
            },
            metadata: xs
          }, Us, Ps), (0, Fs.f)(null, ss = {
            value: ws
          }, cs, {
            kind: "class",
            name: ws.name,
            metadata: xs
          }, null, Es), ws = ss.value, xs && Object.defineProperty(ws, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: xs
          }), (0, Fs.g)(ws, Es)
        })(), ws
      })(),
      SJ = (() => {
        let ss, ws, Gs = [SE({
            ns: KJ,
            name: "triangles"
          })],
          us = [];
        ws = class {
          constructor() {
            this.triangle = []
          }
        };
        return (0, Fs.j)(ws, "ThreeMfTriangles"), (() => {
          const ns = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Fs.f)(null, ss = {
            value: ws
          }, Gs, {
            kind: "class",
            name: ws.name,
            metadata: ns
          }, null, us), ws = ss.value, ns && Object.defineProperty(ws, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ns
          }), (0, Fs.g)(ws, us)
        })(), ws
      })(),
      tJ = (() => {
        let ss, ws, Gs, us, ns, cs, Es, Ks, bs, os = [SE({
            ns: KJ,
            name: "triangle"
          })],
          Zs = [],
          Us = [],
          Ps = [],
          xs = [],
          qs = [],
          ks = [],
          Qs = [],
          Ms = [],
          ls = [],
          Cs = [],
          ms = [],
          gs = [],
          rs = [],
          Ds = [],
          ys = [];
        ws = class {
          constructor(ss, ws, Gs) {
            this.v1 = (0, Fs.g)(this, Us, void 0), this.v2 = ((0, Fs.g)(this, Ps), (0, Fs.g)(this, xs, void 0)), this.v3 = ((0, Fs.g)(this, qs), (0, Fs.g)(this, ks, void 0)), this.p1 = ((0, Fs.g)(this, Qs), (0, Fs.g)(this, Ms, void 0)), this.p2 = ((0, Fs.g)(this, ls), (0, Fs.g)(this, Cs, void 0)), this.p3 = ((0, Fs.g)(this, ms), (0, Fs.g)(this, gs, void 0)), this.pid = ((0, Fs.g)(this, rs), (0, Fs.g)(this, Ds, void 0)), (0, Fs.g)(this, ys), this.v1 = ss, this.v2 = ws, this.v3 = Gs
          }
        };
        return (0, Fs.j)(ws, "ThreeMfTriangle"), (() => {
          const zs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Gs = [RE({
            name: "v1"
          })], us = [RE({
            name: "v2"
          })], ns = [RE({
            name: "v3"
          })], cs = [RE({
            name: "p1"
          })], Es = [RE({
            name: "p2"
          })], Ks = [RE({
            name: "p3"
          })], bs = [RE({
            name: "pid"
          })], (0, Fs.f)(null, null, Gs, {
            kind: "field",
            name: "v1",
            static: !1,
            private: !1,
            access: {
              has: ss => "v1" in ss,
              get: ss => ss.v1,
              set: (ss, ws) => {
                ss.v1 = ws
              }
            },
            metadata: zs
          }, Us, Ps), (0, Fs.f)(null, null, us, {
            kind: "field",
            name: "v2",
            static: !1,
            private: !1,
            access: {
              has: ss => "v2" in ss,
              get: ss => ss.v2,
              set: (ss, ws) => {
                ss.v2 = ws
              }
            },
            metadata: zs
          }, xs, qs), (0, Fs.f)(null, null, ns, {
            kind: "field",
            name: "v3",
            static: !1,
            private: !1,
            access: {
              has: ss => "v3" in ss,
              get: ss => ss.v3,
              set: (ss, ws) => {
                ss.v3 = ws
              }
            },
            metadata: zs
          }, ks, Qs), (0, Fs.f)(null, null, cs, {
            kind: "field",
            name: "p1",
            static: !1,
            private: !1,
            access: {
              has: ss => "p1" in ss,
              get: ss => ss.p1,
              set: (ss, ws) => {
                ss.p1 = ws
              }
            },
            metadata: zs
          }, Ms, ls), (0, Fs.f)(null, null, Es, {
            kind: "field",
            name: "p2",
            static: !1,
            private: !1,
            access: {
              has: ss => "p2" in ss,
              get: ss => ss.p2,
              set: (ss, ws) => {
                ss.p2 = ws
              }
            },
            metadata: zs
          }, Cs, ms), (0, Fs.f)(null, null, Ks, {
            kind: "field",
            name: "p3",
            static: !1,
            private: !1,
            access: {
              has: ss => "p3" in ss,
              get: ss => ss.p3,
              set: (ss, ws) => {
                ss.p3 = ws
              }
            },
            metadata: zs
          }, gs, rs), (0, Fs.f)(null, null, bs, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: ss => "pid" in ss,
              get: ss => ss.pid,
              set: (ss, ws) => {
                ss.pid = ws
              }
            },
            metadata: zs
          }, Ds, ys), (0, Fs.f)(null, ss = {
            value: ws
          }, os, {
            kind: "class",
            name: ws.name,
            metadata: zs
          }, null, Zs), ws = ss.value, zs && Object.defineProperty(ws, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: zs
          }), (0, Fs.g)(ws, Zs)
        })(), ws
      })(),
      RJ = (() => {
        let ss, ws, Gs = [SE({
            ns: KJ,
            name: "components"
          })],
          us = [];
        ws = class {
          constructor() {
            this.component = []
          }
        };
        return (0, Fs.j)(ws, "ThreeMfComponents"), (() => {
          const ns = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Fs.f)(null, ss = {
            value: ws
          }, Gs, {
            kind: "class",
            name: ws.name,
            metadata: ns
          }, null, us), ws = ss.value, ns && Object.defineProperty(ws, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ns
          }), (0, Fs.g)(ws, us)
        })(), ws
      })(),
      WJ = (() => {
        let ss, ws, Gs, us, ns = [SE({
            ns: KJ,
            name: "component"
          })],
          cs = [],
          Es = [],
          Ks = [],
          bs = [],
          os = [];
        ws = class {
          constructor(ss, ws) {
            this.objectid = (0, Fs.g)(this, Es, void 0), this.transform = ((0, Fs.g)(this, Ks), (0, Fs.g)(this, bs, void 0)), (0, Fs.g)(this, os), this.objectid = ss, this.transform = ws
          }
        };
        return (0, Fs.j)(ws, "ThreeMfComponent"), (() => {
          const Zs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Gs = [RE({
            name: "objectid"
          })], us = [RE({
            name: "transform",
            formatter: FJ
          })], (0, Fs.f)(null, null, Gs, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: ss => "objectid" in ss,
              get: ss => ss.objectid,
              set: (ss, ws) => {
                ss.objectid = ws
              }
            },
            metadata: Zs
          }, Es, Ks), (0, Fs.f)(null, null, us, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: ss => "transform" in ss,
              get: ss => ss.transform,
              set: (ss, ws) => {
                ss.transform = ws
              }
            },
            metadata: Zs
          }, bs, os), (0, Fs.f)(null, ss = {
            value: ws
          }, ns, {
            kind: "class",
            name: ws.name,
            metadata: Zs
          }, null, cs), ws = ss.value, Zs && Object.defineProperty(ws, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Zs
          }), (0, Fs.g)(ws, cs)
        })(), ws
      })(),
      VJ = (() => {
        let ss, ws, Gs, us = [SE({
            ns: KJ,
            name: "basematerials"
          })],
          ns = [],
          cs = [],
          Es = [];
        ws = class {
          constructor(ss) {
            this.id = (0, Fs.g)(this, cs, void 0), this.base = ((0, Fs.g)(this, Es), []), this.id = ss
          }
        };
        return (0, Fs.j)(ws, "ThreeMfBaseMaterials"), (() => {
          const Ks = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Gs = [RE({
            name: "id"
          })], (0, Fs.f)(null, null, Gs, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: ss => "id" in ss,
              get: ss => ss.id,
              set: (ss, ws) => {
                ss.id = ws
              }
            },
            metadata: Ks
          }, cs, Es), (0, Fs.f)(null, ss = {
            value: ws
          }, us, {
            kind: "class",
            name: ws.name,
            metadata: Ks
          }, null, ns), ws = ss.value, Ks && Object.defineProperty(ws, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ks
          }), (0, Fs.g)(ws, ns)
        })(), ws
      })(),
      LJ = (() => {
        let ss, ws, Gs, us, ns = [SE({
            ns: KJ,
            name: "base"
          })],
          cs = [],
          Es = [],
          Ks = [],
          bs = [],
          os = [];
        ws = class {
          constructor(ss, ws) {
            this.name = (0, Fs.g)(this, Es, void 0), this.displaycolor = ((0, Fs.g)(this, Ks), (0, Fs.g)(this, bs, void 0)), (0, Fs.g)(this, os), this.name = ss, this.displaycolor = ws
          }
        };
        return (0, Fs.j)(ws, "ThreeMfBase"), (() => {
          const Zs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Gs = [RE({
            name: "name"
          })], us = [RE({
            name: "displaycolor"
          })], (0, Fs.f)(null, null, Gs, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ss => "name" in ss,
              get: ss => ss.name,
              set: (ss, ws) => {
                ss.name = ws
              }
            },
            metadata: Zs
          }, Es, Ks), (0, Fs.f)(null, null, us, {
            kind: "field",
            name: "displaycolor",
            static: !1,
            private: !1,
            access: {
              has: ss => "displaycolor" in ss,
              get: ss => ss.displaycolor,
              set: (ss, ws) => {
                ss.displaycolor = ws
              }
            },
            metadata: Zs
          }, bs, os), (0, Fs.f)(null, ss = {
            value: ws
          }, ns, {
            kind: "class",
            name: ws.name,
            metadata: Zs
          }, null, cs), ws = ss.value, Zs && Object.defineProperty(ws, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Zs
          }), (0, Fs.g)(ws, cs)
        })(), ws
      })(),
      pJ = (() => {
        let ss, ws, Gs = [SE({
            ns: KJ,
            name: "build"
          })],
          us = [];
        ws = class {
          constructor() {
            this.item = []
          }
        };
        return (0, Fs.j)(ws, "ThreeMfBuild"), (() => {
          const ns = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Fs.f)(null, ss = {
            value: ws
          }, Gs, {
            kind: "class",
            name: ws.name,
            metadata: ns
          }, null, us), ws = ss.value, ns && Object.defineProperty(ws, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ns
          }), (0, Fs.g)(ws, us)
        })(), ws
      })(),
      vJ = (() => {
        let ss, ws, Gs, us, ns, cs = [SE({
            ns: KJ,
            name: "item"
          })],
          Es = [],
          Ks = [],
          bs = [],
          os = [],
          Zs = [],
          Us = [],
          Ps = [];
        ws = class {
          constructor(ss, ws, Gs) {
            this.objectid = (0, Fs.g)(this, Ks, void 0), this.transform = ((0, Fs.g)(this, bs), (0, Fs.g)(this, os, void 0)), this.partnumber = ((0, Fs.g)(this, Zs), (0, Fs.g)(this, Us, void 0)), this.metadatagroup = (0, Fs.g)(this, Ps), this.objectid = ss, this.transform = ws, this.partnumber = Gs
          }
        };
        return (0, Fs.j)(ws, "ThreeMfItem"), (() => {
          const xs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Gs = [RE({
            name: "objectid"
          })], us = [RE({
            name: "transform",
            formatter: FJ
          })], ns = [RE({
            name: "partnumber"
          })], (0, Fs.f)(null, null, Gs, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: ss => "objectid" in ss,
              get: ss => ss.objectid,
              set: (ss, ws) => {
                ss.objectid = ws
              }
            },
            metadata: xs
          }, Ks, bs), (0, Fs.f)(null, null, us, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: ss => "transform" in ss,
              get: ss => ss.transform,
              set: (ss, ws) => {
                ss.transform = ws
              }
            },
            metadata: xs
          }, os, Zs), (0, Fs.f)(null, null, ns, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: ss => "partnumber" in ss,
              get: ss => ss.partnumber,
              set: (ss, ws) => {
                ss.partnumber = ws
              }
            },
            metadata: xs
          }, Us, Ps), (0, Fs.f)(null, ss = {
            value: ws
          }, cs, {
            kind: "class",
            name: ws.name,
            metadata: xs
          }, null, Es), ws = ss.value, xs && Object.defineProperty(ws, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: xs
          }), (0, Fs.g)(ws, Es)
        })(), ws
      })();
    class YJ {
      constructor(ss, ws) {
        this._object = new BJ(ss, ws)
      }
      withName(ss) {
        return this._object.name = ss, this
      }
      withThumbnail(ss) {
        return this._object.thumbnail = ss, this
      }
      withProperty(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._object.pid = ss, this._object.id = ws, this
      }
      build() {
        return this._object
      }
      reset(ss, ws) {
        this._object = new BJ(ss, ws)
      }
    }
    class aJ extends YJ {
      constructor(ss) {
        super(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oJ.model), this._object.content = new RJ
      }
      withComponent(ss, ws) {
        return this._object.content.component.push(new WJ(ss, ws)), this
      }
    }
    class fJ extends YJ {
      constructor(ss) {
        super(ss, oJ.model)
      }
      withPostProcessHandlers(ss, ws) {
        return this._vh = ss, this._th = ws, this
      }
      withData(ss) {
        return this._object.content = this._buildMesh(ss), this
      }
      withMaterial(ss, ws) {
        return this._object.pid = ss, this._object.pindex = ws, this
      }
      _buildMesh(ss) {
        const ws = this._buildVertices(ss.positions),
          Gs = this._buildTriangle(ss.indices);
        return new HJ(ws, Gs)
      }
      _buildVertices(ss) {
        const ws = new TJ;
        if (ss)
          for (let Gs = 0; Gs < ss.length;) {
            const us = ss[Gs++],
              ns = ss[Gs++],
              cs = ss[Gs++];
            let Es = new hJ(us, ns, cs);
            this._vh && (Es = this._vh(Es)), ws.vertex.push(Es)
          }
        return ws
      }
      _buildTriangle(ss) {
        const ws = new SJ;
        if (ss)
          for (let Gs = 0; Gs < ss.length;) {
            const us = ss[Gs++],
              ns = ss[Gs++],
              cs = ss[Gs++];
            let Es = new tJ(us, ns, cs);
            this._th && (Es = this._th(Es)), ws.triangle.push(Es)
          }
        return ws
      }
    }
    class NJ {
      constructor(ss) {
        this._m = new VJ(ss)
      }
      withColor(ss, ws) {
        this._m.base = this._m.base ?? [];
        let Gs = this._m.base.find((ws => ws.name.toLowerCase() === ss.toLowerCase()));
        return Gs ? (Gs.displaycolor = this._rgbaToHex(ws), this) : (Gs = new LJ(ss, this._rgbaToHex(ws)), this._m.base.push(Gs), this)
      }
      build() {
        return this._m
      }
      _rgbaToHex(ss) {
        const ws = ss => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(ss, 1 / 2.2)))),
          Gs = ws(ss.r).toString(16).padStart(2, "0").toUpperCase(),
          us = ws(ss.g).toString(16).padStart(2, "0").toUpperCase(),
          ns = ws(ss.b).toString(16).padStart(2, "0").toUpperCase();
        if ("number" === typeof ss.a) {
          return `#${Gs}${us}${ns}${Math.round(Math.min(255,Math.max(0,255*ss.a))).toString(16).padStart(2,"0").toUpperCase()}`
        }
        return `#${Gs}${us}${ns}`
      }
    }
    class XJ {
      constructor() {
        this._model = new zJ, this._objects = new Map
      }
      withMetaData(ss, ws, Gs, us) {
        return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new OJ(ss, ws, Gs, us)), this
      }
      withMaterial(ss) {
        return ss instanceof NJ && (ss = ss.build()), ss && (this._model.resources = this._model.resources ?? new eJ, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(ss)), this
      }
      withMesh(ss) {
        return ss instanceof fJ && (ss = ss.build()), this._model.resources = this._model.resources ?? new eJ, this._model.resources.object.push(ss), this
      }
      withComponents(ss) {
        return ss instanceof aJ && (ss = ss.build()), this._model.resources = this._model.resources ?? new eJ, this._model.resources.object.push(ss), this
      }
      withBuild(ss, ws, Gs) {
        return this._model.build = this._model.build ?? new pJ, this._model.build.item?.push(new vJ(ss, ws, Gs)), this
      }
      withUnit(ss) {
        return this._model.unit = ss, this
      }
      reset() {
        return this._model = new zJ, this._objects = new Map, this
      }
      build() {
        if (!this._model.resources?.object?.length) throw new Error("Invalid state: resources MUST be defined ");
        if (!this._model.build?.item?.length) throw new Error("Invalid state: Build MUST be defined ");
        return this._model
      }
    }
    XJ.KnownMetaSet = new Set(zJ.KnownMeta.map((ss => ss.toLowerCase())));
    class AJ {
      withContentType(ss) {
        this._cts || (this._cts = new CJ);
        const ws = this._cts.items;
        return ws.some((ws => ws.ext === ss.ext && ws.ct === ss.ct)) || ws.push(ss), this
      }
      withRelationship(ss) {
        this._rs || (this._rs = new gJ);
        const ws = this._rs.items;
        return ws.some((ws => ws.id === ss.id)) || ws.push(ss), this.withContentType(new mJ("rels", PJ.Relationships)), this
      }
      withModel(ss) {
        return ss instanceof XJ && (ss = ss.build()), this._m = ss, this.withContentType(new mJ("model", PJ.Model)), this
      }
      build() {
        if (!this._m) throw new Error("Invalid state: you Must provide at least a model.");
        const ss = `${qJ}${kJ}`;
        if (!this._rs) {
          const ws = `/${ss}`;
          this.withRelationship(new rJ("rel0", lJ.ThreeDimModel, ws))
        }
        return new DJ(this._cts, this._rs, this._m)
      }
    }
    class dJ {
      constructor(ss) {
        this._o = ss
      }
      get options() {
        return this._o
      }
      async serializeAsync(ss) {
        const ws = await this.ensureZipLibReadyAsync();
        if (!ws) return;
        const Gs = ws.Zip,
          us = ws.ZipDeflate;
        if (!Gs || !us) throw new Error("fflate Zip / ZipDeflate not available");
        const ns = function(ss, ws, Gs) {
          const ns = new us(ws, {
            level: 6
          });
          ss.add(ns);
          const cs = function(ss) {
              return {
                push: (ws, Gs) => ss.push(ws, Gs)
              }
            }(ns),
            Es = new JJ(cs),
            Ks = new cJ(Es).dec("1.0", "UTF-8");
          new GJ(Ks).serialize(Gs), Es.finish()
        };
        for (var cs = arguments.length, Es = new Array(cs > 1 ? cs - 1 : 0), Ks = 1; Ks < cs; Ks++) Es[Ks - 1] = arguments[Ks];
        const bs = this.toDocument(...Es);
        if (!bs) return;
        const os = new Gs(ss);
        ns(os, MJ, bs.contentTypes), ns(os, `${xJ}${QJ}`, bs.relationships), ns(os, `${qJ}${kJ}`, bs.model), os.end()
      }
      toDocument() {
        const ss = (new XJ).withUnit(this._o?.unit ?? bJ.millimeter);
        if (this.options.metadata)
          for (const ns in this.options.metadata) ss.withMetaData(ns, this.options.metadata[ns]);
        for (var ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
        return (new AJ).withModel(this.toModel(ss, ...Gs)).build()
      }
    }
    class iJ {
      static async SerializeToMemoryAsync(ss) {
        const ws = new Array;
        let Gs = 0;
        for (var us = arguments.length, ns = new Array(us > 1 ? us - 1 : 0), cs = 1; cs < us; cs++) ns[cs - 1] = arguments[cs];
        if (await ss.serializeAsync((function(ss, us, ns) {
            ws.push(us), Gs += us.length
          }), ...ns), !Gs) return;
        const Es = new Uint8Array(Gs);
        let Ks = 0;
        for (const bs of ws) Es.set(bs, Ks), Ks += bs.length;
        return Es
      }
    }
    class sK {}
    sK.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class wK {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._from = ss, this._to = ws, this._step = Gs, this._i = ss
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
    class GK extends dJ {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super({
          ...GK.DefaultOptions,
          ...ss
        })
      }
      toModel(ss) {
        for (var ws = arguments.length, Gs = new Array(ws > 1 ? ws - 1 : 0), us = 1; us < ws; us++) Gs[us - 1] = arguments[us];
        Gs = Gs.filter((ss => ss instanceof Zu.b || ss instanceof xs.d));
        const ns = new wK,
          cs = ss,
          Es = new Map,
          Ks = this.options.exportInstances ? [] : null;
        for (let bs = 0; bs < Gs.length; bs++) {
          const ss = Gs[bs];
          if (ss instanceof xs.d) {
            Ks?.push(ss);
            continue
          }
          const ws = ss.name || `mesh${bs}`,
            us = ss.getWorldMatrix(),
            os = this._handleBabylonTo3mfMatrixTransformToRef(us, yJ.Zero()),
            Zs = ss.JI;
          if (void 0 === Zs) continue;
          const Us = 1 == Zs.length;
          for (let Gs = 0; Gs < Zs.length; Gs++) {
            const us = Zs[Gs],
              Ks = this._extractSubMesh(ss, us);
            if (Ks) {
              const ss = Us ? `${ws}` : `${ws}_${Gs}`,
                bs = new fJ(ns.next()).withData(Ks).withName(ss).build();
              cs.withMesh(bs), cs.withBuild(bs.id, os), Es.set(us, bs)
            }
          }
        }
        if (Ks && Ks.length) {
          const ss = this._groupBy(Ks, (ss => ss.dbs));
          for (const [ws, Gs] of Array.from(ss.entries()))
            if (Gs && Gs.length)
              for (let ss = 0; ss < Gs.length; ss++) {
                const us = Gs[ss].getWorldMatrix(),
                  ns = ws.JI;
                for (let ss = 0; ss < ns.length; ss++) {
                  const ws = ns[ss],
                    Gs = Es.get(ws);
                  Gs && cs.withBuild(Gs.id, this._handleBabylonTo3mfMatrixTransformToRef(us, yJ.Zero()))
                }
              }
        }
        return cs.build()
      }
      async ensureZipLibReadyAsync() {
        return this._fflateReadyPromise || (this._fflateReadyPromise = (async () => {
          const ss = globalThis;
          return ss.fflate || await ns.Tools.LoadScriptAsync(sK.FFLATEUrl), ss.fflate
        })()), await this._fflateReadyPromise
      }
      _extractSubMesh(ss, ws) {
        const Gs = ss.lJs();
        if (!Gs) return;
        const us = ss.getVerticesData(GK._PositionKind);
        if (!us) return;
        if (0 == ws.indexStart && ws.indexCount == Gs.length) return {
          positions: us,
          indices: Gs
        };
        const ns = ws.indexStart,
          cs = new Map,
          Es = [],
          Ks = new Uint32Array(ws.indexCount);
        for (let bs = 0; bs < ws.indexCount; bs++) {
          const ss = Gs[ns + bs];
          let ws = cs.get(ss);
          if (void 0 === ws) {
            ws = cs.size, cs.set(ss, ws);
            const Gs = 3 * ss;
            Es.push(us[Gs], us[Gs + 1], us[Gs + 2])
          }
          Ks[bs] = ws
        }
        return {
          positions: new Float32Array(Es),
          indices: Ks
        }
      }
      _groupBy(ss, ws) {
        const Gs = new Map;
        for (const us of ss) {
          const ss = ws(us),
            ns = Gs.get(ss);
          ns ? ns.push(us) : Gs.set(ss, [us])
        }
        return Gs
      }
      _handleBabylonTo3mfMatrixTransformToRef(ss, ws) {
        const Gs = ss.multiplyToRef(GK._R_BJS_TO_3MF, Ws.d.Zero()).m;
        return ws.values = [Gs[0], Gs[1], Gs[2], Gs[4], Gs[5], Gs[6], Gs[8], Gs[9], Gs[10], Gs[12], Gs[13], Gs[14]], ws
      }
    }
    GK.DefaultOptions = {
      unit: bJ.meter,
      exportInstances: !1
    }, GK._PositionKind = "position", GK._R_BJS_TO_3MF = Ws.d.RotationX(Math.PI / 2).multiply(Ws.d.Scaling(1, -1, 1))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);