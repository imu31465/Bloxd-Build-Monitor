export const id = 297;
export const ids = [297, 298];
export const modules = {
  43782: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => zs,
      f: () => ds
    });
    var Ps = qs(43529),
      as = qs(43533),
      Ys = qs(40067),
      bs = qs(40196),
      gs = qs(43785),
      vs = qs(43753),
      Fs = qs(40115);
    let zs = (() => {
        var ss;
        let Ms, qs, vs = gs.e,
          Fs = [],
          zs = [],
          Xs = [],
          ds = [];
        return ss = class extends vs {
          constructor(ss, Ms, qs, as) {
            super(ss, qs, as), this.groundColor = (0, Ps.m)(this, Fs, new bs.c(0, 0, 0)), this.direction = ((0, Ps.m)(this, zs), (0, Ps.m)(this, Xs, void 0)), (0, Ps.m)(this, ds), this.direction = Ms || Ys.l.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(ss) {
            return this.direction = Ys.l.Normalize(ss.subtract(Ys.l.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(ss, Ms) {
            const qs = Ys.l.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", qs.x, qs.y, qs.z, 0, Ms), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), Ms), this
          }
          transferToNodeMaterialEffect(ss, Ms) {
            const qs = Ys.l.Normalize(this.direction);
            return ss.setFloat3(Ms, qs.x, qs.y, qs.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = Ys.c.Identity()), this._worldMatrix
          }
          getTypeID() {
            return gs.e.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(ss, Ms) {
            ss["HEMILIGHT" + Ms] = !0
          }
        }, (() => {
          const Ys = "function" === typeof Symbol && Symbol.metadata ? Object.create(vs[Symbol.metadata] ?? null) : void 0;
          Ms = [(0, as.o)()], qs = [(0, as.L)()], (0, Ps.i)(null, null, Ms, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "groundColor" in ss,
              get: ss => ss.groundColor,
              set: (ss, Ms) => {
                ss.groundColor = Ms
              }
            },
            metadata: Ys
          }, Fs, zs), (0, Ps.i)(null, null, qs, {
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
            metadata: Ys
          }, Xs, ds), Ys && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ys
          })
        })(), ss
      })(),
      Xs = !1;

    function ds() {
      Xs || (Xs = !0, vs.c.AddNodeConstructor("Light_Type_3", ((ss, Ms) => () => new zs(ss, Ys.l.Zero(), Ms))), (0, Fs.e)("BABYLON.HemisphericLight", zs))
    }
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
  41785: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys
    });
    var Ps = qs(41789);
    const as = (ss, Ms, qs) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : qs && "object" === typeof ss ? {
      ...ss
    } : null : ss.clone(Ms) : null;
    class Ys {
      static DeepCopy(ss, Ms, qs, Ys) {
        let bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const gs = function(ss) {
          const Ms = [];
          do {
            const qs = Object.getOwnPropertyNames(ss);
            for (const ss of qs) - 1 === Ms.indexOf(ss) && Ms.push(ss)
          } while (ss = Object.getPrototypeOf(ss));
          return Ms
        }(ss);
        for (const Fs of gs) {
          if ("_" === Fs[0] && (!Ys || -1 === Ys.indexOf(Fs))) continue;
          if (Fs.endsWith("Observable")) continue;
          if (qs && -1 !== qs.indexOf(Fs)) continue;
          const gs = ss[Fs],
            zs = typeof gs;
          if ("function" !== zs) try {
            if ("object" === zs)
              if (gs instanceof Uint8Array) Ms[Fs] = Uint8Array.from(gs);
              else if (gs instanceof Array) {
              if (Ms[Fs] = [], gs.length > 0)
                if ("object" == typeof gs[0])
                  for (let ss = 0; ss < gs.length; ss++) {
                    const qs = as(gs[ss], Ms, bs); - 1 === Ms[Fs].indexOf(qs) && Ms[Fs].push(qs)
                  } else Ms[Fs] = gs.slice(0)
            } else Ms[Fs] = as(gs, Ms, bs);
            else Ms[Fs] = gs
          } catch (vs) {
            Ps.e.Warn(vs.message)
          }
        }
      }
    }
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
  41789: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ps
    });
    class Ps {
      static _CheckLimit(ss, Ms) {
        let qs = Ps._LogLimitOutputs[ss];
        return qs ? qs.current++ : (qs = {
          limit: Ms,
          current: 1
        }, Ps._LogLimitOutputs[ss] = qs), qs.current <= qs.limit
      }
      static _GenerateLimitMessage(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const qs = Ps._LogLimitOutputs[ss];
        if (!qs || !Ps.MessageLimitReached) return;
        const as = this._Levels[Ms];
        qs.current === qs.limit && Ps[as.name](Ps.MessageLimitReached.replace(/%LIMIT%/g, "" + qs.limit).replace(/%TYPE%/g, as.name ?? ""))
      }
      static _AddLogEntry(ss) {
        Ps._LogCache = ss + Ps._LogCache, Ps.OnNewCacheEntry && Ps.OnNewCacheEntry(ss)
      }
      static _FormatMessage(ss) {
        const Ms = ss => ss < 10 ? "0" + ss : "" + ss,
          qs = new Date;
        return "[" + Ms(qs.getHours()) + ":" + Ms(qs.getMinutes()) + ":" + Ms(qs.getSeconds()) + "]: " + ss
      }
      static _LogDisabled(ss, Ms) {}
      static _LogEnabled() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Ms = arguments.length > 1 ? arguments[1] : void 0,
          qs = arguments.length > 2 ? arguments[2] : void 0;
        const as = Array.isArray(Ms) ? Ms[0] : Ms;
        if (void 0 !== qs && !Ps._CheckLimit(as, qs)) return;
        const Ys = Ps._FormatMessage(as),
          bs = this._Levels[ss],
          gs = Array.isArray(Ms) ? Ms.slice(1) : [];
        bs.logFunc && bs.logFunc("BJS - " + Ys, ...gs);
        const vs = `<div style='color:${bs.color}'>${Ys}</div><br>`;
        Ps._AddLogEntry(vs), Ps._GenerateLimitMessage(as, ss)
      }
      static get LogCache() {
        return Ps._LogCache
      }
      static ClearLogCache() {
        Ps._LogCache = "", Ps._LogLimitOutputs = {}, Ps.errorsCount = 0
      }
      static set LogLevels(ss) {
        Ps.Log = Ps._LogDisabled, Ps.Warn = Ps._LogDisabled, Ps.Error = Ps._LogDisabled;
        const Ms = [Ps.MessageLogLevel, Ps.WarningLogLevel, Ps.ErrorLogLevel];
        for (const qs of Ms)
          if ((ss & qs) === qs) {
            const ss = this._Levels[qs];
            Ps[ss.name] = Ps._LogEnabled.bind(Ps, qs)
          }
      }
    }
    Ps.NoneLogLevel = 0, Ps.MessageLogLevel = 1, Ps.WarningLogLevel = 2, Ps.ErrorLogLevel = 4, Ps.AllLogLevel = 7, Ps.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Ps._LogCache = "", Ps._LogLimitOutputs = {}, Ps._Levels = [{}, {
      color: "white",
      logFunc: console.log,
      name: "Log"
    }, {
      color: "orange",
      logFunc: console.warn,
      name: "Warn"
    }, {}, {
      color: "red",
      logFunc: console.error,
      name: "Error"
    }], Ps.errorsCount = 0, Ps.Log = Ps._LogEnabled.bind(Ps, Ps.MessageLogLevel), Ps.Warn = Ps._LogEnabled.bind(Ps, Ps.WarningLogLevel), Ps.Error = Ps._LogEnabled.bind(Ps, Ps.ErrorLogLevel)
  },
  67264: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      CreateScreenshot: () => Ts,
      CreateScreenshotAsync: () => ls,
      CreateScreenshotForFrameGraphAsync: () => ys,
      CreateScreenshotUsingRenderTarget: () => fs,
      CreateScreenshotUsingRenderTargetAsync: () => Rs,
      CreateScreenshotWithResizeAsync: () => As,
      RegisterScreenshotTools: () => Ns,
      ScreenshotTools: () => es
    });
    var Ps = qs(44014),
      as = qs(56734),
      Ys = qs(56709),
      bs = qs(43552),
      gs = qs(56712),
      vs = qs(40091),
      Fs = qs(40067);
    class zs extends gs.i {
      static _GetDefines(ss) {
        if (!ss) return null;
        return ss.extractDriverInfo().toLowerCase().indexOf("mali") > -1 ? "#define MALI 1\n" : null
      }
      _gatherImports(ss, Ms) {
        ss ? (this._webGPUReady = !0, Ms.push(Promise.all([qs.e(727).then((() => qs(67510))), qs.e(728).then((() => qs(67518)))]))) : Ms.push(Promise.all([qs.e(729).then((() => qs(67526))), qs.e(730).then((() => qs(67529)))]))
      }
      constructor(ss) {
        const Ms = {
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: ss,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || vs.d.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          vertexShader: zs.VertexUrl,
          fragmentShader: zs.FragmentUrl,
          uniforms: zs.Uniforms
        };
        super({
          ...Ms,
          defines: zs._GetDefines(Ms.engine)
        }), this.texelSize = new Fs.k(0, 0)
      }
      bind() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        super.bind(ss), this._drawWrapper.effect.setFloat2("texelSize", this.texelSize.x, this.texelSize.y)
      }
    }
    zs.VertexUrl = "fxaa", zs.FragmentUrl = "fxaa", zs.Uniforms = ["texelSize"];
    class Xs extends Ys.d {
      getClassName() {
        return "FxaaPostProcess"
      }
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          as = arguments.length > 3 ? arguments[3] : void 0,
          Ys = arguments.length > 4 ? arguments[4] : void 0,
          bs = arguments.length > 5 ? arguments[5] : void 0,
          gs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const vs = {
          uniforms: zs.Uniforms,
          size: "number" === typeof Ms ? Ms : void 0,
          camera: qs,
          samplingMode: as || Ps.e.BILINEAR_SAMPLINGMODE,
          engine: Ys,
          reusable: bs,
          textureType: gs,
          ...Ms
        };
        super(ss, zs.FragmentUrl, {
          effectWrapper: "number" !== typeof Ms && Ms.effectWrapper ? void 0 : new zs(ss, Ys, vs),
          ...vs
        }), this.onApplyObservable.add((ss => {
          this._effectWrapper.texelSize = this.texelSize
        }))
      }
      static _Parse(ss, Ms, qs, Ps) {
        return bs.e.Parse((() => new Xs(ss.name, ss.options, Ms, ss.renderTargetSamplingMode, qs.hB(), ss.reusable)), ss, qs, Ps)
      }
    }
    var ds = qs(41789),
      os = qs(43637),
      Bs = qs(56747),
      Os = qs(56727),
      is = qs(43419);
    const Ds = 0;
    class ts {
      constructor(ss, Ms, qs) {
        this.name = ss, this._parentTask = Ms, this._context = qs, this.disabled = !1
      }
      setInitializeFunc(ss) {
        this._initFunc = ss
      }
      setExecuteFunc(ss) {
        this._executeFunc = ss
      }
      _execute() {
        this.disabled || this._executeFunc(this._context)
      }
      _initialize() {
        this._initFunc?.(this._context)
      }
      _isValid() {
        return void 0 !== this._executeFunc ? null : "Execute function is not set (call setExecuteFunc to set it)"
      }
      _dispose() {}
    }
    class Gs extends ts {
      static IsObjectListPass(ss) {
        return void 0 !== ss.setObjectList
      }
      get objectList() {
        return this._objectList
      }
      setObjectList(ss) {
        this._objectList = ss
      }
      constructor(ss, Ms, qs, Ps) {
        super(ss, Ms, qs), this._engine = Ps
      }
      _isValid() {
        const ss = super._isValid();
        return ss || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
      }
    }
    class Zs extends ts {
      static IsRenderPass(ss) {
        return void 0 !== ss.setRenderTarget
      }
      get renderTarget() {
        return this._renderTarget
      }
      get renderTargetDepth() {
        return this._renderTargetDepth
      }
      get frameGraphRenderTarget() {
        return this._frameGraphRenderTarget
      }
      constructor(ss, Ms, qs, Ps) {
        super(ss, Ms, qs), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = Ps
      }
      setRenderTarget(ss) {
        this._renderTarget = ss
      }
      setRenderTargetDepth(ss) {
        this._renderTargetDepth = ss
      }
      addDependencies(ss) {
        if (void 0 !== ss)
          if (Array.isArray(ss))
            for (const Ms of ss) this._dependencies.add(Ms);
          else this._dependencies.add(ss)
      }
      collectDependencies(ss) {
        const Ms = this._dependencies.keys();
        for (let qs = Ms.next(); !0 !== qs.done; qs = Ms.next()) ss.add(qs.value);
        if (void 0 !== this._renderTarget)
          if (Array.isArray(this._renderTarget))
            for (const qs of this._renderTarget) void 0 !== qs && ss.add(qs);
          else ss.add(this._renderTarget);
        void 0 !== this._renderTargetDepth && ss.add(this._renderTargetDepth)
      }
      setOutputLayerAndFaceIndices(ss) {
        const Ms = this.frameGraphRenderTarget.renderTargetWrapper;
        if (Ms)
          for (const qs of ss) Ms.setLayerAndFaceIndex(qs.targetIndex, qs.layerIndex, qs.faceIndex)
      }
      _initialize() {
        this._frameGraphRenderTarget = this._context.createRenderTarget(this.name, this._renderTarget, this._renderTargetDepth, this.depthReadOnly, this.stencilReadOnly), super._initialize()
      }
      _execute() {
        this._context.bindRenderTarget(this._frameGraphRenderTarget), super._execute(), this._context.restoreDefaultFramebuffer()
      }
      _isValid() {
        const ss = super._isValid();
        return ss || (void 0 !== this._renderTarget || void 0 !== this.renderTargetDepth ? null : "Render target and render target depth cannot both be undefined.")
      }
      _dispose() {
        this._frameGraphRenderTarget?.dispose()
      }
    }
    var Us = qs(40093);
    class Qs {
      get name() {
        return this._name
      }
      set name(ss) {
        this._name = ss
      }
      get disabled() {
        return this._disabled
      }
      set disabled(ss) {
        this._disabled = ss
      }
      get passes() {
        return this._passes
      }
      get passesDisabled() {
        return this._passesDisabled
      }
      getClassName() {
        return "FrameGraphTask"
      }
      initAsync() {
        return Promise.resolve()
      }
      isReady() {
        return !0
      }
      dispose() {
        this._reset(), this.onTexturesAllocatedObservable.clear(), this.onBeforeTaskExecute.clear(), this.onAfterTaskExecute.clear()
      }
      constructor(ss, Ms) {
        this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new Us.d, this.onBeforeTaskExecute = new Us.d, this.onAfterTaskExecute = new Us.d, this.name = ss, this._frameGraph = Ms, this._reset()
      }
      _reset() {
        for (const ss of this._passes) ss._dispose();
        for (const ss of this._passesDisabled) ss._dispose();
        this._passes.length = 0, this._passesDisabled.length = 0
      }
      _addPass(ss, Ms) {
        Ms ? this._passesDisabled.push(ss) : this._passes.push(ss)
      }
      _checkTask() {
        let ss, Ms = null,
          qs = null;
        for (const gs of this._passes) {
          const Ps = gs._isValid();
          if (Ps) throw new Error(`Pass "${gs.name}" is not valid. ${Ps}`);
          if (Zs.IsRenderPass(gs)) {
            const ss = Array.isArray(gs.renderTarget) ? gs.renderTarget : [gs.renderTarget];
            Ms = [];
            for (const qs of ss) void 0 !== qs && Ms.push(this._frameGraph.textureManager.getTextureFromHandle(qs));
            qs = void 0 !== gs.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(gs.renderTargetDepth) : null
          } else Gs.IsObjectListPass(gs) && (ss = gs.objectList)
        }
        let Ps, as = null,
          Ys = [],
          bs = null;
        for (const gs of this._passesDisabled) {
          const ss = gs._isValid();
          if (ss) throw new Error(`Pass "${gs.name}" is not valid. ${ss}`);
          if (Zs.IsRenderPass(gs)) {
            const ss = Array.isArray(gs.renderTarget) ? gs.renderTarget : [gs.renderTarget];
            as = [];
            for (const Ms of ss) void 0 !== Ms && as.push(this._frameGraph.textureManager.getTextureFromHandle(Ms));
            Ys = ss, bs = void 0 !== gs.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(gs.renderTargetDepth) : null
          } else Gs.IsObjectListPass(gs) && (Ps = gs.objectList)
        }
        if (this._passesDisabled.length > 0) {
          if (!this._checkSameRenderTarget(Ms, as)) {
            let ss = !0;
            for (const Ms of Ys)
              if (void 0 !== Ms && !this._frameGraph.textureManager.isHistoryTexture(Ms)) {
                ss = !1;
                break
              } if (!ss) throw new Error(`The output texture of the task "${this.name}" is different when it is enabled or disabled.`)
          }
          if (qs !== bs && null !== bs) throw new Error(`The output depth texture of the task "${this.name}" is different when it is enabled or disabled.`);
          if (ss !== Ps && null !== Ps) throw new Error(`The output object list of the task "${this.name}" is different when it is enabled or disabled.`)
        }
      }
      _execute() {
        const ss = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
        this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const Ms of ss) Ms._execute()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
        this.onAfterTaskExecute.notifyObservers(this)
      }
      _initializePasses() {
        this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const ss of this._passes) ss._initialize();
          for (const ss of this._passesDisabled) ss._initialize()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
      }
      _checkSameRenderTarget(ss, Ms) {
        if (null === ss || null === Ms) return ss === Ms;
        if (ss.length !== Ms.length) return !1;
        for (let qs = 0; qs < ss.length; qs++)
          if (ss[qs] !== Ms[qs]) return !1;
        return !0
      }
    }
    class Ws extends Qs {
      get alphaMode() {
        return this.postProcess.alphaMode
      }
      set alphaMode(ss) {
        this.postProcess.alphaMode = ss
      }
      get drawWrapper() {
        return this._postProcessDrawWrapper
      }
      constructor(ss, Ms, qs) {
        super(ss, Ms), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = qs, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture = this._frameGraph.textureManager.createDanglingHandle(), this.outputDepthAttachmentTexture = this._frameGraph.textureManager.createDanglingHandle()
      }
      isReady() {
        return this.postProcess.isReady()
      }
      getClassName() {
        return "FrameGraphPostProcessTask"
      }
      record() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Ms = arguments.length > 1 ? arguments[1] : void 0,
          qs = arguments.length > 2 ? arguments[2] : void 0;
        if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
        const Ps = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
        if (Ps && (Ps.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, Ps), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentTexture, this.depthAttachmentTexture), Ps) {
          const ss = this._frameGraph.textureManager.getTextureAbsoluteDimensions(Ps);
          this._sourceWidth = ss.width, this._sourceHeight = ss.height
        }
        const as = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
        this._outputWidth = as.size.width, this._outputHeight = as.size.height;
        const Ys = this._frameGraph.addRenderPass(this.name);
        if (Ys.depthReadOnly = this.depthReadOnly, Ys.stencilReadOnly = this.stencilReadOnly, Ys.addDependencies(this.sourceTexture), Ys.setRenderTarget(this.outputTexture), Ys.setRenderTargetDepth(this.depthAttachmentTexture), Ys.setExecuteFunc((ss => {
            ss.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && ss.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), Ms?.(ss), this.viewport && ss.setViewport(this.viewport), ss.applyFullScreenEffect(this._postProcessDrawWrapper, (() => {
              void 0 !== this.sourceTexture && ss.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), qs?.(ss), this.postProcess.bind()
            }), this.stencilState, this.disableColorWrite, this.drawBackFace, this.depthTest, void 0 !== this.viewport), ss.restoreDefaultFramebuffer(), ss.popDebugGroup()
          })), !ss) {
          const ss = this._frameGraph.addRenderPass(this.name + "_disabled", !0);
          ss.depthReadOnly = this.depthReadOnly, ss.stencilReadOnly = this.stencilReadOnly, ss.addDependencies(this.sourceTexture), ss.setRenderTarget(this.outputTexture), ss.setRenderTargetDepth(this.depthAttachmentTexture), ss.setExecuteFunc((ss => {
            void 0 !== this.sourceTexture && 0 === this.alphaMode && (this.viewport && ss.setViewport(this.viewport), ss.copyTexture(this.sourceTexture, void 0, void 0 !== this.viewport))
          }))
        }
        return Ys
      }
      dispose() {
        this.postProcess.dispose(), super.dispose()
      }
    }
    class Es extends Ws {
      constructor(ss, Ms, qs) {
        super(ss, Ms, qs || new zs(ss, Ms.engine))
      }
      getClassName() {
        return "FrameGraphFXAATask"
      }
      record() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Ms = arguments.length > 1 ? arguments[1] : void 0,
          qs = arguments.length > 2 ? arguments[2] : void 0;
        const Ps = super.record(ss, Ms, qs);
        return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, Ps
      }
    }
    var cs = qs(56741);
    class Ss extends Ws {
      constructor(ss, Ms, qs) {
        super(ss, Ms, qs || new cs.g(ss, Ms.engine))
      }
      getClassName() {
        return "FrameGraphPassTask"
      }
    }
    var ps = qs(43633),
      Hs = qs(43720),
      Ks = qs(43677),
      ns = qs(43782),
      Is = qs(40196);
    class ks {
      getRenderCamera(ss) {
        if (this._renderCamera) return this._renderCamera;
        {
          let Ms;
          return Ms = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, ss && Ms && Ms.isRigCamera ? Ms.rigParent : Ms
        }
      }
      setRenderCamera(ss) {
        this._renderCamera = ss
      }
      _getSharedGizmoLight() {
        return this._sharedGizmoLight || (this._sharedGizmoLight = new ns.c("shared gizmo light", new Fs.l(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = Is.c.Gray()), this._sharedGizmoLight
      }
      static get DefaultUtilityLayer() {
        return null == ks._DefaultUtilityLayer ? ks._CreateDefaultUtilityLayerFromScene(vs.d.LastCreatedScene) : ks._DefaultUtilityLayer
      }
      static _CreateDefaultUtilityLayerFromScene(ss) {
        return ks._DefaultUtilityLayer = new ks(ss), ks._DefaultUtilityLayer.originalScene.lN.addOnce((() => {
          ks._DefaultUtilityLayer = null
        })), ks._DefaultUtilityLayer
      }
      static get DefaultKeepDepthUtilityLayer() {
        return null == ks._DefaultKeepDepthUtilityLayer ? ks._CreateDefaultKeepUtilityLayerFromScene(vs.d.LastCreatedScene) : ks._DefaultKeepDepthUtilityLayer
      }
      static _CreateDefaultKeepUtilityLayerFromScene(ss) {
        return ks._DefaultKeepDepthUtilityLayer = new ks(ss), ks._DefaultKeepDepthUtilityLayer.utilityLayerScene.autoClearDepthAndStencil = !1, ks._DefaultKeepDepthUtilityLayer.originalScene.lN.addOnce((() => {
          ks._DefaultKeepDepthUtilityLayer = null
        })), ks._DefaultKeepDepthUtilityLayer
      }
      constructor(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.originalScene = ss, this.handleEvents = Ms, this._pointerCaptures = {}, this._lastPointerEvents = {}, this._sharedGizmoLight = null, this._renderCamera = null, this.pickUtilitySceneFirst = !0, this.shouldRender = !0, this.onlyCheckPointerDownEvents = !0, this.processAllEvents = !1, this.pickingEnabled = !0, this.onPointerOutObservable = new Us.d, this.utilityLayerScene = new ps.g(ss.hB(), {
          virtual: !0,
          useFloatingOrigin: ss.floatingOriginMode
        }), this.utilityLayerScene.useRightHandedSystem = ss.useRightHandedSystem, this.utilityLayerScene._allowPostProcessClearColor = !1, this.utilityLayerScene.postProcessesEnabled = !1, this.utilityLayerScene.detachControl(), Ms && (this._originalPointerObserver = ss.onPrePointerObservable.add((Ms => {
          if (!this.utilityLayerScene.activeCamera) return;
          if (!this.pickingEnabled) return;
          if (!this.processAllEvents && Ms.type !== Hs.e.POINTERMOVE && Ms.type !== Hs.e.POINTERUP && Ms.type !== Hs.e.POINTERDOWN && Ms.type !== Hs.e.POINTERDOUBLETAP) return;
          this.utilityLayerScene.pointerX = ss.pointerX, this.utilityLayerScene.pointerY = ss.pointerY;
          const qs = Ms.event;
          if (ss.isPointerCaptured(qs.pointerId)) return void(this._pointerCaptures[qs.pointerId] = !1);
          const Ps = qs => {
              let Ps;
              if (Ms.nearInteractionPickingInfo) Ps = Ms.nearInteractionPickingInfo.pickedMesh.kN() == qs ? Ms.nearInteractionPickingInfo : new Ks.b;
              else if (qs !== this.utilityLayerScene && Ms.originalPickingInfo) Ps = Ms.originalPickingInfo;
              else {
                let as = null;
                this._renderCamera && (as = qs._activeCamera, qs._activeCamera = this._renderCamera, Ms.ray = null), Ps = Ms.ray ? qs.pickWithRay(Ms.ray) : qs.Jo(ss.pointerX, ss.pointerY), as && (qs._activeCamera = as)
              }
              return Ps
            },
            as = Ps(this.utilityLayerScene);
          if (!Ms.ray && as && (Ms.ray = as.ray), Ms.originalPickingInfo?.aimTransform && as && (as.aimTransform = Ms.originalPickingInfo.aimTransform, as.gripTransform = Ms.originalPickingInfo.gripTransform), this.utilityLayerScene.onPrePointerObservable.notifyObservers(Ms), this.onlyCheckPointerDownEvents && Ms.type != Hs.e.POINTERDOWN) return Ms.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new Hs.l(Ms.type, Ms.event, as), Ms.type), void(Ms.type === Hs.e.POINTERUP && this._pointerCaptures[qs.pointerId] && (this._pointerCaptures[qs.pointerId] = !1));
          if (this.utilityLayerScene.autoClearDepthAndStencil || this.pickUtilitySceneFirst) as && as.hit && (Ms.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new Hs.l(Ms.type, Ms.event, as), Ms.type), Ms.skipOnPointerObservable = !0);
          else {
            const qs = Ps(ss),
              Ys = Ms.event;
            qs && as && (0 === as.distance && qs.pickedMesh ? this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(qs.pickedMesh) ? (this._notifyObservers(Ms, qs, Ys), Ms.skipOnPointerObservable = !0) : Ms.type === Hs.e.POINTERDOWN ? (this._pointerCaptures[Ys.pointerId] = !0, this._notifyObservers(Ms, qs, Ys)) : Ms.type !== Hs.e.POINTERMOVE && Ms.type !== Hs.e.POINTERUP || (this._lastPointerEvents[Ys.pointerId] && (this.onPointerOutObservable.notifyObservers(Ys.pointerId), delete this._lastPointerEvents[Ys.pointerId]), this._notifyObservers(Ms, qs, Ys)) : !this._pointerCaptures[Ys.pointerId] && (as.distance < qs.distance || 0 === qs.distance) ? (this._notifyObservers(Ms, as, Ys), Ms.skipOnPointerObservable || (Ms.skipOnPointerObservable = as.distance > 0)) : !this._pointerCaptures[Ys.pointerId] && as.distance >= qs.distance && (this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(qs.pickedMesh) ? (this._notifyObservers(Ms, qs, Ys), Ms.skipOnPointerObservable = !0) : (Ms.type !== Hs.e.POINTERMOVE && Ms.type !== Hs.e.POINTERUP || this._lastPointerEvents[Ys.pointerId] && (this.onPointerOutObservable.notifyObservers(Ys.pointerId), delete this._lastPointerEvents[Ys.pointerId]), this._notifyObservers(Ms, as, Ys))), Ms.type === Hs.e.POINTERUP && this._pointerCaptures[Ys.pointerId] && (this._pointerCaptures[Ys.pointerId] = !1))
          }
        })), this._originalPointerObserver && ss.onPrePointerObservable.makeObserverTopPriority(this._originalPointerObserver)), this.utilityLayerScene.autoClear = !1, qs || (this._afterRenderObserver = this.originalScene.onAfterRenderCameraObservable.add((ss => {
          this.shouldRender && ss == this.getRenderCamera() && this.render()
        }))), this._sceneDisposeObserver = this.originalScene.lN.add((() => {
          this.dispose()
        })), this._updateCamera()
      }
      _notifyObservers(ss, Ms, qs) {
        ss.skipOnPointerObservable || (this.utilityLayerScene.onPointerObservable.notifyObservers(new Hs.l(ss.type, ss.event, Ms), ss.type), this._lastPointerEvents[qs.pointerId] = !0)
      }
      render() {
        if (this._updateCamera(), this.utilityLayerScene.activeCamera) {
          const ss = this.utilityLayerScene.activeCamera.kN(),
            Ms = this.utilityLayerScene.activeCamera;
          Ms._scene = this.utilityLayerScene, Ms.leftCamera && (Ms.leftCamera._scene = this.utilityLayerScene), Ms.rightCamera && (Ms.rightCamera._scene = this.utilityLayerScene), this.utilityLayerScene.render(!1), Ms._scene = ss, Ms.leftCamera && (Ms.leftCamera._scene = ss), Ms.rightCamera && (Ms.rightCamera._scene = ss)
        }
      }
      dispose() {
        this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.lN.remove(this._sceneDisposeObserver), this._originalPointerObserver && this.originalScene.onPrePointerObservable.remove(this._originalPointerObserver), this.utilityLayerScene.dispose()
      }
      _updateCamera() {
        this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
      }
    }
    ks._DefaultUtilityLayer = null, ks._DefaultKeepDepthUtilityLayer = null;
    const xs = {
      FindMainCamera: function(ss) {
        return ss.findMainCamera()
      },
      FindMainObjectRenderer: function(ss) {
        return ss.findMainObjectRenderer()
      },
      CreateUtilityLayerRenderer: function(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const qs = ss.mO,
          Ps = new ks(qs, Ms, !0);
        Ps.utilityLayerScene.activeCamera = qs.activeCamera;
        let as = xs.FindMainCamera(qs.frameGraph);
        !as && qs.cameras.length > 0 && (as = qs.cameras[0]), as && (Ps.setRenderCamera(as), Ps.utilityLayerScene.activeCamera = as);
        const Ys = qs.onAfterRenderObservable.add((() => {
          Ps.render()
        }));
        return Ps.utilityLayerScene.lN.addOnce((() => {
          qs.onAfterRenderObservable.remove(Ys)
        })), Ps
      }
    };
    let Ls = null;

    function Ts(ss, Ms, qs, Ps) {
      let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Ys = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        bs = arguments.length > 6 ? arguments[6] : void 0,
        gs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        vs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
      const {
        height: Fs,
        width: zs
      } = Cs(ss, Ms, qs);
      if (!Fs || !zs) return void ds.e.Error("Invalid 'size' parameter !");
      const Xs = Ms.kN();
      let Bs = Xs.activeCamera !== Ms;
      if (Xs.frameGraph) {
        const ss = xs.FindMainObjectRenderer(Xs.frameGraph);
        ss && (Bs = ss.camera !== Ms)
      }
      Bs ? fs(ss, Ms, qs, (ss => {
        if (Ys) {
          const Ms = new Blob([ss]);
          os.j.DownloadBlob(Ms), Ps && Ps("")
        } else Ps && Ps(ss)
      }), as, 1, ss.getCreationOptions().antialias, void 0, void 0, void 0, void 0, bs) : ss.onEndFrameObservable.addOnce((() => {
        Ls || (Ls = document.createElement("canvas")), Ls.width = zs, Ls.height = Fs;
        const Ms = Ls.getContext("2d"),
          qs = ss.getRenderingCanvas();
        if (!Ms || !qs) return void ds.e.Error("Failed to create screenshot. Rendering context or rendering canvas is not available.");
        const Bs = qs.width,
          Os = qs.height,
          is = Ls.width,
          Ds = Ls.height,
          ts = is / Bs,
          Gs = Ds / Os,
          Zs = gs ? Math.max(ts, Gs) : Math.min(ts, Gs),
          Us = Bs * Zs,
          Qs = Os * Zs,
          Ws = (is - Us) / 2,
          Es = (Ds - Qs) / 2;
        Ms.save(), Ms.fillStyle = vs ? Xs.clearColor.toHexString() : "rgba(0, 0, 0, 0)", Ms.fillRect(0, 0, zs, Fs), Ms.restore(), Ms.drawImage(qs, 0, 0, Bs, Os, Ws, Es, Us, Qs), Ys ? (os.j.EncodeScreenshotCanvasData(Ls, void 0, as, void 0, bs), Ps && Ps("")) : os.j.EncodeScreenshotCanvasData(Ls, Ps, as, void 0, bs)
      }))
    }
    async function ls(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        as = arguments.length > 4 ? arguments[4] : void 0,
        Ys = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        bs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        gs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      return await new Promise(((vs, Fs) => {
        Ts(ss, Ms, qs, (ss => {
          "undefined" !== typeof ss ? vs(ss) : Fs(new Error("Data is undefined"))
        }), Ps, gs, as, Ys, bs)
      }))
    }
    async function As(ss, Ms, qs, Ps) {
      let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Ys = arguments.length > 5 ? arguments[5] : void 0,
        bs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return await new Promise((gs => {
        Ts(ss, Ms, {
          width: qs,
          height: Ps
        }, (() => {
          gs()
        }), as, !0, Ys, bs)
      }))
    }

    function fs(ss, Ms, Ys, bs) {
      let gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        vs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
        Fs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        zs = arguments.length > 7 ? arguments[7] : void 0,
        os = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Ds = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        ts = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
        Gs = arguments.length > 11 ? arguments[11] : void 0,
        Zs = arguments.length > 12 ? arguments[12] : void 0,
        Us = arguments.length > 13 ? arguments[13] : void 0,
        Qs = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
        Ws = arguments.length > 15 ? arguments[15] : void 0;
      const Es = Ms.kN();
      if (Es.frameGraph) return void ys(Es.frameGraph, Ms, Ys, gs, vs, Fs, zs, Gs, Us, !bs).then((ss => {
        bs && bs(ss)
      }));
      const {
        height: cs,
        width: Ss,
        finalWidth: ps,
        finalHeight: Hs
      } = Cs(ss, Ms, Ys), Ks = {
        width: Ss,
        height: cs
      };
      if (!cs || !Ss) return void ds.e.Error("Invalid 'size' parameter !");
      ss.skipFrameRender = !0;
      const ns = ss.getRenderWidth,
        Is = ss.getRenderHeight;
      ss.getRenderWidth = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && ss._currentRenderTarget ? ss._currentRenderTarget.width : Ss
      }, ss.getRenderHeight = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && ss._currentRenderTarget ? ss._currentRenderTarget.height : cs
      }, ss.onResizeObservable.hasObservers() && ss.onResizeObservable.notifyObservers(ss);
      const ks = new as.d("screenShot", Ks, Es, !1, !1, 0, !1, Ps.e.BILINEAR_SAMPLINGMODE, void 0, Ds, void 0, void 0, void 0, vs);
      ks.renderList = Es.meshes.slice(), ks.samples = vs, ks.renderSprites = os, ks.activeCamera = Ms, ks.forceLayerMaskCheck = ts, Zs?.(ks);
      const xs = Us || Bs.DumpData,
        Ls = () => {
          Es.incrementRenderId(), Es.resetCachedMaterial(), (0, is.g)((() => ks.isReadyForRendering() && Ms.isReady(!0)), (() => {
            ss.onEndFrameObservable.addOnce((() => {
              ps === Ss && Hs === cs ? ks.readPixels(void 0, void 0, void 0, !1).then((ss => {
                xs(Ss, cs, ss, bs, gs, zs, !0, void 0, Gs), ks.dispose()
              })) : (ss.isWebGPU ? qs.e(723).then((() => qs(67472))) : qs.e(724).then((() => qs(67478)))).then((async () => await (0, Os.d)("pass", ks.getInternalTexture(), Es, void 0, void 0, void 0, ps, Hs).then((Ms => {
                ss._readTexturePixels(Ms, ps, Hs, -1, 0, null, !0, !1, 0, 0).then((ss => {
                  xs(ps, Hs, ss, bs, gs, zs, !0, void 0, Gs), Ms.dispose()
                }))
              }))))
            })), Es.incrementRenderId(), Es.resetCachedMaterial();
            const Ps = Es.activeCamera,
              as = Es.activeCameras,
              Ys = Ms.outputRenderTarget,
              vs = Es.spritesEnabled;
            Es.activeCamera = Ms, Es.activeCameras = null, Ms.outputRenderTarget = ks, Es.spritesEnabled = os;
            const Fs = Es.meshes;
            Es.meshes = ks.renderList || Es.meshes;
            try {
              Es.render()
            } finally {
              Es.activeCamera = Ps, Es.activeCameras = as, Ms.outputRenderTarget = Ys, Es.spritesEnabled = vs, Es.meshes = Fs, ss.getRenderWidth = ns, ss.getRenderHeight = Is, ss.onResizeObservable.hasObservers() && ss.onResizeObservable.notifyObservers(ss), Ms.getProjectionMatrix(!0), ss.skipFrameRender = !1
            }
          }), (() => {
            ss.skipFrameRender = !1, ss.getRenderWidth = ns, ss.getRenderHeight = Is, Ws?.()
          }), void 0, Qs)
        };
      if (Fs) {
        const ss = new Xs("antialiasing", 1, Es.activeCamera);
        ks.addPostProcess(ss), ss.autoClear = !0, ss.onEffectCreatedObservable.addOnce((ss => {
          ss.isReady() ? Ls() : ss.onCompiled = () => {
            Ls()
          }
        }))
      } else Ls()
    }
    async function Rs(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Ys = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        bs = arguments.length > 6 ? arguments[6] : void 0,
        gs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        vs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Fs = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
        zs = arguments.length > 10 ? arguments[10] : void 0,
        Xs = arguments.length > 11 ? arguments[11] : void 0,
        ds = arguments.length > 12 ? arguments[12] : void 0;
      return await new Promise(((os, Bs) => {
        fs(ss, Ms, qs, (ss => {
          "undefined" !== typeof ss ? os(ss) : Bs(new Error("Data is undefined"))
        }), Ps, as, Ys, bs, gs, vs, Fs, zs, Xs, ds)
      }))
    }
    async function ys(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Ys = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        bs = arguments.length > 6 ? arguments[6] : void 0,
        gs = arguments.length > 7 ? arguments[7] : void 0,
        vs = arguments.length > 8 ? arguments[8] : void 0,
        Fs = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        zs = arguments.length > 10 ? arguments[10] : void 0;
      const Xs = ss.engine,
        ds = ss.textureManager,
        {
          height: os,
          width: Os,
          finalWidth: is,
          finalHeight: ts
        } = Cs(Xs, Ms, qs),
        Gs = {
          width: Os,
          height: os
        },
        Zs = vs || Bs.DumpData,
        Us = ss.tasks,
        Qs = Us.length,
        Ws = ss.pausedExecution,
        cs = Xs.getCaps().parallelShaderCompile;
      ds.setBackBufferTextures(0, 0, {
        size: Gs,
        options: {
          createMipMaps: !1,
          samples: as,
          types: [0],
          formats: [5],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot color"]
        },
        sizeIsPercentage: !1
      }, {
        size: Gs,
        options: {
          createMipMaps: !1,
          samples: as,
          types: [0],
          formats: [Xs.isStencilEnable ? 13 : 14],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot depth"]
        },
        sizeIsPercentage: !1
      });
      let ps = Ds;
      if (Ys) {
        const Ms = new Es("fxaa", ss);
        Ms.sourceTexture = ps, ps = Ms.outputTexture, ss.addTask(Ms)
      }
      if (is !== Os || ts !== os) {
        const Ms = new Ss("pass", ss);
        Ms.sourceTexture = ps, Ms.targetTexture = ss.textureManager.createRenderTargetTexture("pass_output", {
          size: {
            width: is,
            height: ts
          },
          options: {
            createMipMaps: !1,
            types: [0],
            formats: [5],
            samples: 1,
            labels: ["screenshot_final_texture"],
            useSRGBBuffers: [!1]
          },
          sizeIsPercentage: !1
        }), ps = Ms.outputTexture, ss.addTask(Ms)
      }
      const Hs = xs.FindMainObjectRenderer(ss);
      let Ks = null;
      Hs && (Ks = Hs.camera, Hs.camera = Ms), Xs.getCaps().parallelShaderCompile = void 0, await ss.buildAsync();
      const ns = zs ?? (ds.hasHistoryTextures ? 32 : 1);
      for (let Bs = 0; Bs < ns; ++Bs) ss.execute();
      ss.pausedExecution = !0, Xs.getCaps().parallelShaderCompile = cs;
      for (let Bs = Qs; Bs < Us.length; ++Bs) ss.tasks[Bs].dispose();
      ss.tasks.length = Qs, Hs && Ks && (Hs.camera = Ks);
      const Is = ss.textureManager.getTextureFromHandle(ps);
      return Is.incrementReferences(), ds.resetBackBufferTextures(), await ss.buildAsync(), ss.pausedExecution = Ws, new Promise((ss => {
        Xs._readTexturePixels(Is, is, ts, -1, 0, null, !0, !1, 0, 0).then((async Ms => {
          Is.dispose(), Zs(is, ts, Ms, Fs ? void 0 : Ms => ss(Ms), Ps, bs, !0, void 0, gs), Fs && ss(null)
        }))
      }))
    }

    function Cs(ss, Ms, qs) {
      let Ps = 0,
        as = 0,
        Ys = 0,
        bs = 0;
      if ("object" === typeof qs) {
        const gs = qs.precision ? Math.abs(qs.precision) : 1;
        qs.width && qs.height ? (Ps = qs.height * gs, as = qs.width * gs) : qs.width && !qs.height ? (as = qs.width * gs, Ps = Math.round(as / ss.getAspectRatio(Ms))) : qs.height && !qs.width ? (Ps = qs.height * gs, as = Math.round(Ps * ss.getAspectRatio(Ms))) : (as = Math.round(ss.getRenderWidth() * gs), Ps = Math.round(as / ss.getAspectRatio(Ms))), qs.finalWidth && qs.finalHeight ? (bs = qs.finalHeight, Ys = qs.finalWidth) : qs.finalWidth && !qs.finalHeight ? (Ys = qs.finalWidth, bs = Math.round(Ys / ss.getAspectRatio(Ms))) : qs.finalHeight && !qs.finalWidth ? (bs = qs.finalHeight, Ys = Math.round(bs * ss.getAspectRatio(Ms))) : (Ys = as, bs = Ps)
      } else isNaN(qs) || (Ps = qs, as = qs, Ys = qs, bs = qs);
      return as && (as = Math.floor(as)), Ps && (Ps = Math.floor(Ps)), Ys && (Ys = Math.floor(Ys)), bs && (bs = Math.floor(bs)), {
        height: 0 | Ps,
        width: 0 | as,
        finalWidth: 0 | Ys,
        finalHeight: 0 | bs
      }
    }
    const es = {
      CreateScreenshot: Ts,
      CreateScreenshotAsync: ls,
      CreateScreenshotWithResizeAsync: As,
      CreateScreenshotUsingRenderTarget: fs,
      CreateScreenshotUsingRenderTargetAsync: Rs,
      CreateScreenshotForFrameGraphAsync: ys
    };
    let hs = !1;

    function Ns() {
      if (hs) return;
      hs = !0;
      os.j.CreateScreenshot = Ts, os.j.CreateScreenshotAsync = ls, os.j.CreateScreenshotUsingRenderTarget = fs, os.j.CreateScreenshotUsingRenderTargetAsync = Rs
    }
    Ns()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);