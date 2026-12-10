export const id = 310;
export const ids = [310, 311];
export const modules = {
  44767: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Zs,
      e: () => Ps
    });
    var us = Gs(44511),
      ns = Gs(44513),
      cs = Gs(41092),
      Es = Gs(41193),
      Ks = Gs(44772),
      bs = Gs(44736),
      os = Gs(41135);
    let Zs = (() => {
        var ss;
        let ws, Gs, bs = Ks.e,
          os = [],
          Zs = [],
          Us = [],
          Ps = [];
        return ss = class extends bs {
          constructor(ss, ws, Gs, ns) {
            super(ss, Gs, ns), this.groundColor = (0, us.g)(this, os, new Es.d(0, 0, 0)), this.direction = ((0, us.g)(this, Zs), (0, us.g)(this, Us, void 0)), (0, us.g)(this, Ps), this.direction = ws || cs.o.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(ss) {
            return this.direction = cs.o.Normalize(ss.subtract(cs.o.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(ss, ws) {
            const Gs = cs.o.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", Gs.x, Gs.y, Gs.z, 0, ws), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), ws), this
          }
          transferToNodeMaterialEffect(ss, ws) {
            const Gs = cs.o.Normalize(this.direction);
            return ss.setFloat3(ws, Gs.x, Gs.y, Gs.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = cs.d.Identity()), this._worldMatrix
          }
          getTypeID() {
            return Ks.e.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(ss, ws) {
            ss["HEMILIGHT" + ws] = !0
          }
        }, (() => {
          const cs = "function" === typeof Symbol && Symbol.metadata ? Object.create(bs[Symbol.metadata] ?? null) : void 0;
          ws = [(0, ns.s)()], Gs = [(0, ns.L)()], (0, us.f)(null, null, ws, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "groundColor" in ss,
              get: ss => ss.groundColor,
              set: (ss, ws) => {
                ss.groundColor = ws
              }
            },
            metadata: cs
          }, os, Zs), (0, us.f)(null, null, Gs, {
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
            metadata: cs
          }, Us, Ps), cs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: cs
          })
        })(), ss
      })(),
      Us = !1;

    function Ps() {
      Us || (Us = !0, bs.b.AddNodeConstructor("Light_Type_3", ((ss, ws) => () => new Zs(ss, cs.o.Zero(), ws))), (0, os.c)("BABYLON.HemisphericLight", Zs))
    }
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
  42718: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs
    });
    var us = Gs(42727);
    const ns = (ss, ws, Gs) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : Gs && "object" === typeof ss ? {
      ...ss
    } : null : ss.clone(ws) : null;
    class cs {
      static DeepCopy(ss, ws, Gs, cs) {
        let Es = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Ks = function(ss) {
          const ws = [];
          do {
            const Gs = Object.getOwnPropertyNames(ss);
            for (const ss of Gs) - 1 === ws.indexOf(ss) && ws.push(ss)
          } while (ss = Object.getPrototypeOf(ss));
          return ws
        }(ss);
        for (const os of Ks) {
          if ("_" === os[0] && (!cs || -1 === cs.indexOf(os))) continue;
          if (os.endsWith("Observable")) continue;
          if (Gs && -1 !== Gs.indexOf(os)) continue;
          const Ks = ss[os],
            Zs = typeof Ks;
          if ("function" !== Zs) try {
            if ("object" === Zs)
              if (Ks instanceof Uint8Array) ws[os] = Uint8Array.from(Ks);
              else if (Ks instanceof Array) {
              if (ws[os] = [], Ks.length > 0)
                if ("object" == typeof Ks[0])
                  for (let ss = 0; ss < Ks.length; ss++) {
                    const Gs = ns(Ks[ss], ws, Es); - 1 === ws[os].indexOf(Gs) && ws[os].push(Gs)
                  } else ws[os] = Ks.slice(0)
            } else ws[os] = ns(Ks, ws, Es);
            else ws[os] = Ks
          } catch (bs) {
            us.c.Warn(bs.message)
          }
        }
      }
    }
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
  42727: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => us
    });
    class us {
      static _CheckLimit(ss, ws) {
        let Gs = us._LogLimitOutputs[ss];
        return Gs ? Gs.current++ : (Gs = {
          limit: ws,
          current: 1
        }, us._LogLimitOutputs[ss] = Gs), Gs.current <= Gs.limit
      }
      static _GenerateLimitMessage(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Gs = us._LogLimitOutputs[ss];
        if (!Gs || !us.MessageLimitReached) return;
        const ns = this._Levels[ws];
        Gs.current === Gs.limit && us[ns.name](us.MessageLimitReached.replace(/%LIMIT%/g, "" + Gs.limit).replace(/%TYPE%/g, ns.name ?? ""))
      }
      static _AddLogEntry(ss) {
        us._LogCache = ss + us._LogCache, us.OnNewCacheEntry && us.OnNewCacheEntry(ss)
      }
      static _FormatMessage(ss) {
        const ws = ss => ss < 10 ? "0" + ss : "" + ss,
          Gs = new Date;
        return "[" + ws(Gs.getHours()) + ":" + ws(Gs.getMinutes()) + ":" + ws(Gs.getSeconds()) + "]: " + ss
      }
      static _LogDisabled(ss, ws) {}
      static _LogEnabled() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ws = arguments.length > 1 ? arguments[1] : void 0,
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        const ns = Array.isArray(ws) ? ws[0] : ws;
        if (void 0 !== Gs && !us._CheckLimit(ns, Gs)) return;
        const cs = us._FormatMessage(ns),
          Es = this._Levels[ss],
          Ks = Array.isArray(ws) ? ws.slice(1) : [];
        Es.logFunc && Es.logFunc("BJS - " + cs, ...Ks);
        const bs = `<div style='color:${Es.color}'>${cs}</div><br>`;
        us._AddLogEntry(bs), us._GenerateLimitMessage(ns, ss)
      }
      static get LogCache() {
        return us._LogCache
      }
      static ClearLogCache() {
        us._LogCache = "", us._LogLimitOutputs = {}, us.errorsCount = 0
      }
      static set LogLevels(ss) {
        us.Log = us._LogDisabled, us.Warn = us._LogDisabled, us.Error = us._LogDisabled;
        const ws = [us.MessageLogLevel, us.WarningLogLevel, us.ErrorLogLevel];
        for (const Gs of ws)
          if ((ss & Gs) === Gs) {
            const ss = this._Levels[Gs];
            us[ss.name] = us._LogEnabled.bind(us, Gs)
          }
      }
    }
    us.NoneLogLevel = 0, us.MessageLogLevel = 1, us.WarningLogLevel = 2, us.ErrorLogLevel = 4, us.AllLogLevel = 7, us.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", us._LogCache = "", us._LogLimitOutputs = {}, us._Levels = [{}, {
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
    }], us.errorsCount = 0, us.Log = us._LogEnabled.bind(us, us.MessageLogLevel), us.Warn = us._LogEnabled.bind(us, us.WarningLogLevel), us.Error = us._LogEnabled.bind(us, us.ErrorLogLevel)
  },
  68205: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      CreateScreenshot: () => ts,
      CreateScreenshotAsync: () => Rs,
      CreateScreenshotForFrameGraphAsync: () => ps,
      CreateScreenshotUsingRenderTarget: () => Vs,
      CreateScreenshotUsingRenderTargetAsync: () => Ls,
      CreateScreenshotWithResizeAsync: () => Ws,
      RegisterScreenshotTools: () => fs,
      ScreenshotTools: () => Ys
    });
    var us = Gs(44985),
      ns = Gs(57712),
      cs = Gs(57691),
      Es = Gs(44535),
      Ks = Gs(57694),
      bs = Gs(41116),
      os = Gs(41092);
    class Zs extends Ks.e {
      static _GetDefines(ss) {
        if (!ss) return null;
        return ss.extractDriverInfo().toLowerCase().indexOf("mali") > -1 ? "#define MALI 1\n" : null
      }
      _gatherImports(ss, ws) {
        ss ? (this._webGPUReady = !0, ws.push(Promise.all([Gs.e(741).then((() => Gs(68451))), Gs.e(742).then((() => Gs(68459)))]))) : ws.push(Promise.all([Gs.e(743).then((() => Gs(68468))), Gs.e(744).then((() => Gs(68473)))]))
      }
      constructor(ss) {
        const ws = {
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: ss,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || bs.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          vertexShader: Zs.VertexUrl,
          fragmentShader: Zs.FragmentUrl,
          uniforms: Zs.Uniforms
        };
        super({
          ...ws,
          defines: Zs._GetDefines(ws.engine)
        }), this.texelSize = new os.m(0, 0)
      }
      bind() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        super.bind(ss), this._drawWrapper.effect.setFloat2("texelSize", this.texelSize.x, this.texelSize.y)
      }
    }
    Zs.VertexUrl = "fxaa", Zs.FragmentUrl = "fxaa", Zs.Uniforms = ["texelSize"];
    class Us extends cs.e {
      getClassName() {
        return "FxaaPostProcess"
      }
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          ns = arguments.length > 3 ? arguments[3] : void 0,
          cs = arguments.length > 4 ? arguments[4] : void 0,
          Es = arguments.length > 5 ? arguments[5] : void 0,
          Ks = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const bs = {
          uniforms: Zs.Uniforms,
          size: "number" === typeof ws ? ws : void 0,
          camera: Gs,
          samplingMode: ns || us.d.BILINEAR_SAMPLINGMODE,
          engine: cs,
          reusable: Es,
          textureType: Ks,
          ...ws
        };
        super(ss, Zs.FragmentUrl, {
          effectWrapper: "number" !== typeof ws && ws.effectWrapper ? void 0 : new Zs(ss, cs, bs),
          ...bs
        }), this.onApplyObservable.add((ss => {
          this._effectWrapper.texelSize = this.texelSize
        }))
      }
      static _Parse(ss, ws, Gs, us) {
        return Es.b.Parse((() => new Us(ss.name, ss.options, ws, ss.renderTargetSamplingMode, Gs.NP(), ss.reusable)), ss, Gs, us)
      }
    }
    var Ps = Gs(42727),
      xs = Gs(44603),
      qs = Gs(57724),
      ks = Gs(57707),
      Qs = Gs(44398);
    const Ms = 0;
    class ls {
      constructor(ss, ws, Gs) {
        this.name = ss, this._parentTask = ws, this._context = Gs, this.disabled = !1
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
    class Cs extends ls {
      static IsObjectListPass(ss) {
        return void 0 !== ss.setObjectList
      }
      get objectList() {
        return this._objectList
      }
      setObjectList(ss) {
        this._objectList = ss
      }
      constructor(ss, ws, Gs, us) {
        super(ss, ws, Gs), this._engine = us
      }
      _isValid() {
        const ss = super._isValid();
        return ss || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
      }
    }
    class ms extends ls {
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
      constructor(ss, ws, Gs, us) {
        super(ss, ws, Gs), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = us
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
            for (const ws of ss) this._dependencies.add(ws);
          else this._dependencies.add(ss)
      }
      collectDependencies(ss) {
        const ws = this._dependencies.keys();
        for (let Gs = ws.next(); !0 !== Gs.done; Gs = ws.next()) ss.add(Gs.value);
        if (void 0 !== this._renderTarget)
          if (Array.isArray(this._renderTarget))
            for (const Gs of this._renderTarget) void 0 !== Gs && ss.add(Gs);
          else ss.add(this._renderTarget);
        void 0 !== this._renderTargetDepth && ss.add(this._renderTargetDepth)
      }
      setOutputLayerAndFaceIndices(ss) {
        const ws = this.frameGraphRenderTarget.renderTargetWrapper;
        if (ws)
          for (const Gs of ss) ws.setLayerAndFaceIndex(Gs.targetIndex, Gs.layerIndex, Gs.faceIndex)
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
    var gs = Gs(41119);
    class rs {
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
      constructor(ss, ws) {
        this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new gs.b, this.onBeforeTaskExecute = new gs.b, this.onAfterTaskExecute = new gs.b, this.name = ss, this._frameGraph = ws, this._reset()
      }
      _reset() {
        for (const ss of this._passes) ss._dispose();
        for (const ss of this._passesDisabled) ss._dispose();
        this._passes.length = 0, this._passesDisabled.length = 0
      }
      _addPass(ss, ws) {
        ws ? this._passesDisabled.push(ss) : this._passes.push(ss)
      }
      _checkTask() {
        let ss, ws = null,
          Gs = null;
        for (const Ks of this._passes) {
          const us = Ks._isValid();
          if (us) throw new Error(`Pass "${Ks.name}" is not valid. ${us}`);
          if (ms.IsRenderPass(Ks)) {
            const ss = Array.isArray(Ks.renderTarget) ? Ks.renderTarget : [Ks.renderTarget];
            ws = [];
            for (const Gs of ss) void 0 !== Gs && ws.push(this._frameGraph.textureManager.getTextureFromHandle(Gs));
            Gs = void 0 !== Ks.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(Ks.renderTargetDepth) : null
          } else Cs.IsObjectListPass(Ks) && (ss = Ks.objectList)
        }
        let us, ns = null,
          cs = [],
          Es = null;
        for (const Ks of this._passesDisabled) {
          const ss = Ks._isValid();
          if (ss) throw new Error(`Pass "${Ks.name}" is not valid. ${ss}`);
          if (ms.IsRenderPass(Ks)) {
            const ss = Array.isArray(Ks.renderTarget) ? Ks.renderTarget : [Ks.renderTarget];
            ns = [];
            for (const ws of ss) void 0 !== ws && ns.push(this._frameGraph.textureManager.getTextureFromHandle(ws));
            cs = ss, Es = void 0 !== Ks.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(Ks.renderTargetDepth) : null
          } else Cs.IsObjectListPass(Ks) && (us = Ks.objectList)
        }
        if (this._passesDisabled.length > 0) {
          if (!this._checkSameRenderTarget(ws, ns)) {
            let ss = !0;
            for (const ws of cs)
              if (void 0 !== ws && !this._frameGraph.textureManager.isHistoryTexture(ws)) {
                ss = !1;
                break
              } if (!ss) throw new Error(`The output texture of the task "${this.name}" is different when it is enabled or disabled.`)
          }
          if (Gs !== Es && null !== Es) throw new Error(`The output depth texture of the task "${this.name}" is different when it is enabled or disabled.`);
          if (ss !== us && null !== us) throw new Error(`The output object list of the task "${this.name}" is different when it is enabled or disabled.`)
        }
      }
      _execute() {
        const ss = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
        this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const ws of ss) ws._execute()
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
      _checkSameRenderTarget(ss, ws) {
        if (null === ss || null === ws) return ss === ws;
        if (ss.length !== ws.length) return !1;
        for (let Gs = 0; Gs < ss.length; Gs++)
          if (ss[Gs] !== ws[Gs]) return !1;
        return !0
      }
    }
    class Ds extends rs {
      get alphaMode() {
        return this.postProcess.alphaMode
      }
      set alphaMode(ss) {
        this.postProcess.alphaMode = ss
      }
      get drawWrapper() {
        return this._postProcessDrawWrapper
      }
      constructor(ss, ws, Gs) {
        super(ss, ws), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = Gs, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture = this._frameGraph.textureManager.createDanglingHandle(), this.outputDepthAttachmentTexture = this._frameGraph.textureManager.createDanglingHandle()
      }
      isReady() {
        return this.postProcess.isReady()
      }
      getClassName() {
        return "FrameGraphPostProcessTask"
      }
      record() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ws = arguments.length > 1 ? arguments[1] : void 0,
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
        const us = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
        if (us && (us.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, us), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentTexture, this.depthAttachmentTexture), us) {
          const ss = this._frameGraph.textureManager.getTextureAbsoluteDimensions(us);
          this._sourceWidth = ss.width, this._sourceHeight = ss.height
        }
        const ns = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
        this._outputWidth = ns.size.width, this._outputHeight = ns.size.height;
        const cs = this._frameGraph.addRenderPass(this.name);
        if (cs.depthReadOnly = this.depthReadOnly, cs.stencilReadOnly = this.stencilReadOnly, cs.addDependencies(this.sourceTexture), cs.setRenderTarget(this.outputTexture), cs.setRenderTargetDepth(this.depthAttachmentTexture), cs.setExecuteFunc((ss => {
            ss.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && ss.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), ws?.(ss), this.viewport && ss.setViewport(this.viewport), ss.applyFullScreenEffect(this._postProcessDrawWrapper, (() => {
              void 0 !== this.sourceTexture && ss.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), Gs?.(ss), this.postProcess.bind()
            }), this.stencilState, this.disableColorWrite, this.drawBackFace, this.depthTest, void 0 !== this.viewport), ss.restoreDefaultFramebuffer(), ss.popDebugGroup()
          })), !ss) {
          const ss = this._frameGraph.addRenderPass(this.name + "_disabled", !0);
          ss.depthReadOnly = this.depthReadOnly, ss.stencilReadOnly = this.stencilReadOnly, ss.addDependencies(this.sourceTexture), ss.setRenderTarget(this.outputTexture), ss.setRenderTargetDepth(this.depthAttachmentTexture), ss.setExecuteFunc((ss => {
            void 0 !== this.sourceTexture && 0 === this.alphaMode && (this.viewport && ss.setViewport(this.viewport), ss.copyTexture(this.sourceTexture, void 0, void 0 !== this.viewport))
          }))
        }
        return cs
      }
      dispose() {
        this.postProcess.dispose(), super.dispose()
      }
    }
    class ys extends Ds {
      constructor(ss, ws, Gs) {
        super(ss, ws, Gs || new Zs(ss, ws.engine))
      }
      getClassName() {
        return "FrameGraphFXAATask"
      }
      record() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ws = arguments.length > 1 ? arguments[1] : void 0,
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        const us = super.record(ss, ws, Gs);
        return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, us
      }
    }
    var Fs = Gs(57719);
    class zs extends Ds {
      constructor(ss, ws, Gs) {
        super(ss, ws, Gs || new Fs.f(ss, ws.engine))
      }
      getClassName() {
        return "FrameGraphPassTask"
      }
    }
    var Os = Gs(44595),
      Is = Gs(44687),
      es = Gs(44652),
      Bs = Gs(44767),
      Hs = Gs(41193);
    class Ts {
      getRenderCamera(ss) {
        if (this._renderCamera) return this._renderCamera;
        {
          let ws;
          return ws = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, ss && ws && ws.isRigCamera ? ws.rigParent : ws
        }
      }
      setRenderCamera(ss) {
        this._renderCamera = ss
      }
      _getSharedGizmoLight() {
        return this._sharedGizmoLight || (this._sharedGizmoLight = new Bs.d("shared gizmo light", new os.o(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = Hs.d.Gray()), this._sharedGizmoLight
      }
      static get DefaultUtilityLayer() {
        return null == Ts._DefaultUtilityLayer ? Ts._CreateDefaultUtilityLayerFromScene(bs.c.LastCreatedScene) : Ts._DefaultUtilityLayer
      }
      static _CreateDefaultUtilityLayerFromScene(ss) {
        return Ts._DefaultUtilityLayer = new Ts(ss), Ts._DefaultUtilityLayer.originalScene.VY.addOnce((() => {
          Ts._DefaultUtilityLayer = null
        })), Ts._DefaultUtilityLayer
      }
      static get DefaultKeepDepthUtilityLayer() {
        return null == Ts._DefaultKeepDepthUtilityLayer ? Ts._CreateDefaultKeepUtilityLayerFromScene(bs.c.LastCreatedScene) : Ts._DefaultKeepDepthUtilityLayer
      }
      static _CreateDefaultKeepUtilityLayerFromScene(ss) {
        return Ts._DefaultKeepDepthUtilityLayer = new Ts(ss), Ts._DefaultKeepDepthUtilityLayer.utilityLayerScene.autoClearDepthAndStencil = !1, Ts._DefaultKeepDepthUtilityLayer.originalScene.VY.addOnce((() => {
          Ts._DefaultKeepDepthUtilityLayer = null
        })), Ts._DefaultKeepDepthUtilityLayer
      }
      constructor(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.originalScene = ss, this.handleEvents = ws, this._pointerCaptures = {}, this._lastPointerEvents = {}, this._sharedGizmoLight = null, this._renderCamera = null, this.pickUtilitySceneFirst = !0, this.shouldRender = !0, this.onlyCheckPointerDownEvents = !0, this.processAllEvents = !1, this.pickingEnabled = !0, this.onPointerOutObservable = new gs.b, this.utilityLayerScene = new Os.c(ss.NP(), {
          virtual: !0,
          useFloatingOrigin: ss.floatingOriginMode
        }), this.utilityLayerScene.useRightHandedSystem = ss.useRightHandedSystem, this.utilityLayerScene._allowPostProcessClearColor = !1, this.utilityLayerScene.postProcessesEnabled = !1, this.utilityLayerScene.detachControl(), ws && (this._originalPointerObserver = ss.onPrePointerObservable.add((ws => {
          if (!this.utilityLayerScene.activeCamera) return;
          if (!this.pickingEnabled) return;
          if (!this.processAllEvents && ws.type !== Is.c.POINTERMOVE && ws.type !== Is.c.POINTERUP && ws.type !== Is.c.POINTERDOWN && ws.type !== Is.c.POINTERDOUBLETAP) return;
          this.utilityLayerScene.pointerX = ss.pointerX, this.utilityLayerScene.pointerY = ss.pointerY;
          const Gs = ws.event;
          if (ss.isPointerCaptured(Gs.pointerId)) return void(this._pointerCaptures[Gs.pointerId] = !1);
          const us = Gs => {
              let us;
              if (ws.nearInteractionPickingInfo) us = ws.nearInteractionPickingInfo.pickedMesh.RY() == Gs ? ws.nearInteractionPickingInfo : new es.b;
              else if (Gs !== this.utilityLayerScene && ws.originalPickingInfo) us = ws.originalPickingInfo;
              else {
                let ns = null;
                this._renderCamera && (ns = Gs._activeCamera, Gs._activeCamera = this._renderCamera, ws.ray = null), us = ws.ray ? Gs.pickWithRay(ws.ray) : Gs.IU(ss.pointerX, ss.pointerY), ns && (Gs._activeCamera = ns)
              }
              return us
            },
            ns = us(this.utilityLayerScene);
          if (!ws.ray && ns && (ws.ray = ns.ray), ws.originalPickingInfo?.aimTransform && ns && (ns.aimTransform = ws.originalPickingInfo.aimTransform, ns.gripTransform = ws.originalPickingInfo.gripTransform), this.utilityLayerScene.onPrePointerObservable.notifyObservers(ws), this.onlyCheckPointerDownEvents && ws.type != Is.c.POINTERDOWN) return ws.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new Is.h(ws.type, ws.event, ns), ws.type), void(ws.type === Is.c.POINTERUP && this._pointerCaptures[Gs.pointerId] && (this._pointerCaptures[Gs.pointerId] = !1));
          if (this.utilityLayerScene.autoClearDepthAndStencil || this.pickUtilitySceneFirst) ns && ns.hit && (ws.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new Is.h(ws.type, ws.event, ns), ws.type), ws.skipOnPointerObservable = !0);
          else {
            const Gs = us(ss),
              cs = ws.event;
            Gs && ns && (0 === ns.oU && Gs.pickedMesh ? this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(Gs.pickedMesh) ? (this._notifyObservers(ws, Gs, cs), ws.skipOnPointerObservable = !0) : ws.type === Is.c.POINTERDOWN ? (this._pointerCaptures[cs.pointerId] = !0, this._notifyObservers(ws, Gs, cs)) : ws.type !== Is.c.POINTERMOVE && ws.type !== Is.c.POINTERUP || (this._lastPointerEvents[cs.pointerId] && (this.onPointerOutObservable.notifyObservers(cs.pointerId), delete this._lastPointerEvents[cs.pointerId]), this._notifyObservers(ws, Gs, cs)) : !this._pointerCaptures[cs.pointerId] && (ns.oU < Gs.oU || 0 === Gs.oU) ? (this._notifyObservers(ws, ns, cs), ws.skipOnPointerObservable || (ws.skipOnPointerObservable = ns.oU > 0)) : !this._pointerCaptures[cs.pointerId] && ns.oU >= Gs.oU && (this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(Gs.pickedMesh) ? (this._notifyObservers(ws, Gs, cs), ws.skipOnPointerObservable = !0) : (ws.type !== Is.c.POINTERMOVE && ws.type !== Is.c.POINTERUP || this._lastPointerEvents[cs.pointerId] && (this.onPointerOutObservable.notifyObservers(cs.pointerId), delete this._lastPointerEvents[cs.pointerId]), this._notifyObservers(ws, ns, cs))), ws.type === Is.c.POINTERUP && this._pointerCaptures[cs.pointerId] && (this._pointerCaptures[cs.pointerId] = !1))
          }
        })), this._originalPointerObserver && ss.onPrePointerObservable.makeObserverTopPriority(this._originalPointerObserver)), this.utilityLayerScene.autoClear = !1, Gs || (this._afterRenderObserver = this.originalScene.onAfterRenderCameraObservable.add((ss => {
          this.shouldRender && ss == this.getRenderCamera() && this.render()
        }))), this._sceneDisposeObserver = this.originalScene.VY.add((() => {
          this.dispose()
        })), this._updateCamera()
      }
      _notifyObservers(ss, ws, Gs) {
        ss.skipOnPointerObservable || (this.utilityLayerScene.onPointerObservable.notifyObservers(new Is.h(ss.type, ss.event, ws), ss.type), this._lastPointerEvents[Gs.pointerId] = !0)
      }
      render() {
        if (this._updateCamera(), this.utilityLayerScene.activeCamera) {
          const ss = this.utilityLayerScene.activeCamera.RY(),
            ws = this.utilityLayerScene.activeCamera;
          ws._scene = this.utilityLayerScene, ws.leftCamera && (ws.leftCamera._scene = this.utilityLayerScene), ws.rightCamera && (ws.rightCamera._scene = this.utilityLayerScene), this.utilityLayerScene.render(!1), ws._scene = ss, ws.leftCamera && (ws.leftCamera._scene = ss), ws.rightCamera && (ws.rightCamera._scene = ss)
        }
      }
      dispose() {
        this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.VY.remove(this._sceneDisposeObserver), this._originalPointerObserver && this.originalScene.onPrePointerObservable.remove(this._originalPointerObserver), this.utilityLayerScene.dispose()
      }
      _updateCamera() {
        this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
      }
    }
    Ts._DefaultUtilityLayer = null, Ts._DefaultKeepDepthUtilityLayer = null;
    const hs = {
      FindMainCamera: function(ss) {
        return ss.findMainCamera()
      },
      FindMainObjectRenderer: function(ss) {
        return ss.findMainObjectRenderer()
      },
      CreateUtilityLayerRenderer: function(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Gs = ss.Zq,
          us = new Ts(Gs, ws, !0);
        us.utilityLayerScene.activeCamera = Gs.activeCamera;
        let ns = hs.FindMainCamera(Gs.frameGraph);
        !ns && Gs.cameras.length > 0 && (ns = Gs.cameras[0]), ns && (us.setRenderCamera(ns), us.utilityLayerScene.activeCamera = ns);
        const cs = Gs.onAfterRenderObservable.add((() => {
          us.render()
        }));
        return us.utilityLayerScene.VY.addOnce((() => {
          Gs.onAfterRenderObservable.remove(cs)
        })), us
      }
    };
    let Ss = null;

    function ts(ss, ws, Gs, us) {
      let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        cs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Es = arguments.length > 6 ? arguments[6] : void 0,
        Ks = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        bs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
      const {
        height: os,
        width: Zs
      } = vs(ss, ws, Gs);
      if (!os || !Zs) return void Ps.c.Error("Invalid 'size' parameter !");
      const Us = ws.RY();
      let qs = Us.activeCamera !== ws;
      if (Us.frameGraph) {
        const ss = hs.FindMainObjectRenderer(Us.frameGraph);
        ss && (qs = ss.camera !== ws)
      }
      qs ? Vs(ss, ws, Gs, (ss => {
        if (cs) {
          const ws = new Blob([ss]);
          xs.h.DownloadBlob(ws), us && us("")
        } else us && us(ss)
      }), ns, 1, ss.getCreationOptions().antialias, void 0, void 0, void 0, void 0, Es) : ss.onEndFrameObservable.addOnce((() => {
        Ss || (Ss = document.createElement("canvas")), Ss.width = Zs, Ss.height = os;
        const ws = Ss.getContext("2d"),
          Gs = ss.getRenderingCanvas();
        if (!ws || !Gs) return void Ps.c.Error("Failed to create screenshot. Rendering context or rendering canvas is not available.");
        const qs = Gs.width,
          ks = Gs.height,
          Qs = Ss.width,
          Ms = Ss.height,
          ls = Qs / qs,
          Cs = Ms / ks,
          ms = Ks ? Math.max(ls, Cs) : Math.min(ls, Cs),
          gs = qs * ms,
          rs = ks * ms,
          Ds = (Qs - gs) / 2,
          ys = (Ms - rs) / 2;
        ws.save(), ws.fillStyle = bs ? Us.clearColor.toHexString() : "rgba(0, 0, 0, 0)", ws.fillRect(0, 0, Zs, os), ws.restore(), ws.drawImage(Gs, 0, 0, qs, ks, Ds, ys, gs, rs), cs ? (xs.h.EncodeScreenshotCanvasData(Ss, void 0, ns, void 0, Es), us && us("")) : xs.h.EncodeScreenshotCanvasData(Ss, us, ns, void 0, Es)
      }))
    }
    async function Rs(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        ns = arguments.length > 4 ? arguments[4] : void 0,
        cs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Es = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Ks = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      return await new Promise(((bs, os) => {
        ts(ss, ws, Gs, (ss => {
          "undefined" !== typeof ss ? bs(ss) : os(new Error("Data is undefined"))
        }), us, Ks, ns, cs, Es)
      }))
    }
    async function Ws(ss, ws, Gs, us) {
      let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        cs = arguments.length > 5 ? arguments[5] : void 0,
        Es = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return await new Promise((Ks => {
        ts(ss, ws, {
          width: Gs,
          height: us
        }, (() => {
          Ks()
        }), ns, !0, cs, Es)
      }))
    }

    function Vs(ss, ws, cs, Es) {
      let Ks = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        bs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
        os = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Zs = arguments.length > 7 ? arguments[7] : void 0,
        xs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Ms = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        ls = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
        Cs = arguments.length > 11 ? arguments[11] : void 0,
        ms = arguments.length > 12 ? arguments[12] : void 0,
        gs = arguments.length > 13 ? arguments[13] : void 0,
        rs = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
        Ds = arguments.length > 15 ? arguments[15] : void 0;
      const ys = ws.RY();
      if (ys.frameGraph) return void ps(ys.frameGraph, ws, cs, Ks, bs, os, Zs, Cs, gs, !Es).then((ss => {
        Es && Es(ss)
      }));
      const {
        height: Fs,
        width: zs,
        finalWidth: Os,
        finalHeight: Is
      } = vs(ss, ws, cs), es = {
        width: zs,
        height: Fs
      };
      if (!Fs || !zs) return void Ps.c.Error("Invalid 'size' parameter !");
      ss.skipFrameRender = !0;
      const Bs = ss.getRenderWidth,
        Hs = ss.getRenderHeight;
      ss.getRenderWidth = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && ss._currentRenderTarget ? ss._currentRenderTarget.width : zs
      }, ss.getRenderHeight = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && ss._currentRenderTarget ? ss._currentRenderTarget.height : Fs
      }, ss.onResizeObservable.hasObservers() && ss.onResizeObservable.notifyObservers(ss);
      const Ts = new ns.b("screenShot", es, ys, !1, !1, 0, !1, us.d.BILINEAR_SAMPLINGMODE, void 0, Ms, void 0, void 0, void 0, bs);
      Ts.renderList = ys.meshes.slice(), Ts.samples = bs, Ts.renderSprites = xs, Ts.activeCamera = ws, Ts.forceLayerMaskCheck = ls, ms?.(Ts);
      const hs = gs || qs.DumpData,
        Ss = () => {
          ys.incrementRenderId(), ys.resetCachedMaterial(), (0, Qs.d)((() => Ts.isReadyForRendering() && ws.isReady(!0)), (() => {
            ss.onEndFrameObservable.addOnce((() => {
              Os === zs && Is === Fs ? Ts.readPixels(void 0, void 0, void 0, !1).then((ss => {
                hs(zs, Fs, ss, Es, Ks, Zs, !0, void 0, Cs), Ts.dispose()
              })) : (ss.isWebGPU ? Gs.e(737).then((() => Gs(68421))) : Gs.e(738).then((() => Gs(68423)))).then((async () => await (0, ks.c)("pass", Ts.getInternalTexture(), ys, void 0, void 0, void 0, Os, Is).then((ws => {
                ss._readTexturePixels(ws, Os, Is, -1, 0, null, !0, !1, 0, 0).then((ss => {
                  hs(Os, Is, ss, Es, Ks, Zs, !0, void 0, Cs), ws.dispose()
                }))
              }))))
            })), ys.incrementRenderId(), ys.resetCachedMaterial();
            const us = ys.activeCamera,
              ns = ys.activeCameras,
              cs = ws.outputRenderTarget,
              bs = ys.spritesEnabled;
            ys.activeCamera = ws, ys.activeCameras = null, ws.outputRenderTarget = Ts, ys.spritesEnabled = xs;
            const os = ys.meshes;
            ys.meshes = Ts.renderList || ys.meshes;
            try {
              ys.render()
            } finally {
              ys.activeCamera = us, ys.activeCameras = ns, ws.outputRenderTarget = cs, ys.spritesEnabled = bs, ys.meshes = os, ss.getRenderWidth = Bs, ss.getRenderHeight = Hs, ss.onResizeObservable.hasObservers() && ss.onResizeObservable.notifyObservers(ss), ws.getProjectionMatrix(!0), ss.skipFrameRender = !1
            }
          }), (() => {
            ss.skipFrameRender = !1, ss.getRenderWidth = Bs, ss.getRenderHeight = Hs, Ds?.()
          }), void 0, rs)
        };
      if (os) {
        const ss = new Us("antialiasing", 1, ys.activeCamera);
        Ts.addPostProcess(ss), ss.autoClear = !0, ss.onEffectCreatedObservable.addOnce((ss => {
          ss.isReady() ? Ss() : ss.onCompiled = () => {
            Ss()
          }
        }))
      } else Ss()
    }
    async function Ls(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        cs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Es = arguments.length > 6 ? arguments[6] : void 0,
        Ks = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        bs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        os = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
        Zs = arguments.length > 10 ? arguments[10] : void 0,
        Us = arguments.length > 11 ? arguments[11] : void 0,
        Ps = arguments.length > 12 ? arguments[12] : void 0;
      return await new Promise(((xs, qs) => {
        Vs(ss, ws, Gs, (ss => {
          "undefined" !== typeof ss ? xs(ss) : qs(new Error("Data is undefined"))
        }), us, ns, cs, Es, Ks, bs, os, Zs, Us, Ps)
      }))
    }
    async function ps(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        cs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Es = arguments.length > 6 ? arguments[6] : void 0,
        Ks = arguments.length > 7 ? arguments[7] : void 0,
        bs = arguments.length > 8 ? arguments[8] : void 0,
        os = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        Zs = arguments.length > 10 ? arguments[10] : void 0;
      const Us = ss.engine,
        Ps = ss.textureManager,
        {
          height: xs,
          width: ks,
          finalWidth: Qs,
          finalHeight: ls
        } = vs(Us, ws, Gs),
        Cs = {
          width: ks,
          height: xs
        },
        ms = bs || qs.DumpData,
        gs = ss.tasks,
        rs = gs.length,
        Ds = ss.pausedExecution,
        Fs = Us.getCaps().parallelShaderCompile;
      Ps.setBackBufferTextures(0, 0, {
        size: Cs,
        options: {
          createMipMaps: !1,
          samples: ns,
          types: [0],
          formats: [5],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot color"]
        },
        sizeIsPercentage: !1
      }, {
        size: Cs,
        options: {
          createMipMaps: !1,
          samples: ns,
          types: [0],
          formats: [Us.isStencilEnable ? 13 : 14],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot depth"]
        },
        sizeIsPercentage: !1
      });
      let Os = Ms;
      if (cs) {
        const ws = new ys("fxaa", ss);
        ws.sourceTexture = Os, Os = ws.outputTexture, ss.addTask(ws)
      }
      if (Qs !== ks || ls !== xs) {
        const ws = new zs("pass", ss);
        ws.sourceTexture = Os, ws.targetTexture = ss.textureManager.createRenderTargetTexture("pass_output", {
          size: {
            width: Qs,
            height: ls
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
        }), Os = ws.outputTexture, ss.addTask(ws)
      }
      const Is = hs.FindMainObjectRenderer(ss);
      let es = null;
      Is && (es = Is.camera, Is.camera = ws), Us.getCaps().parallelShaderCompile = void 0, await ss.buildAsync();
      const Bs = Zs ?? (Ps.hasHistoryTextures ? 32 : 1);
      for (let qs = 0; qs < Bs; ++qs) ss.execute();
      ss.pausedExecution = !0, Us.getCaps().parallelShaderCompile = Fs;
      for (let qs = rs; qs < gs.length; ++qs) ss.tasks[qs].dispose();
      ss.tasks.length = rs, Is && es && (Is.camera = es);
      const Hs = ss.textureManager.getTextureFromHandle(Os);
      return Hs.incrementReferences(), Ps.resetBackBufferTextures(), await ss.buildAsync(), ss.pausedExecution = Ds, new Promise((ss => {
        Us._readTexturePixels(Hs, Qs, ls, -1, 0, null, !0, !1, 0, 0).then((async ws => {
          Hs.dispose(), ms(Qs, ls, ws, os ? void 0 : ws => ss(ws), us, Es, !0, void 0, Ks), os && ss(null)
        }))
      }))
    }

    function vs(ss, ws, Gs) {
      let us = 0,
        ns = 0,
        cs = 0,
        Es = 0;
      if ("object" === typeof Gs) {
        const Ks = Gs.precision ? Math.abs(Gs.precision) : 1;
        Gs.width && Gs.height ? (us = Gs.height * Ks, ns = Gs.width * Ks) : Gs.width && !Gs.height ? (ns = Gs.width * Ks, us = Math.round(ns / ss.getAspectRatio(ws))) : Gs.height && !Gs.width ? (us = Gs.height * Ks, ns = Math.round(us * ss.getAspectRatio(ws))) : (ns = Math.round(ss.getRenderWidth() * Ks), us = Math.round(ns / ss.getAspectRatio(ws))), Gs.finalWidth && Gs.finalHeight ? (Es = Gs.finalHeight, cs = Gs.finalWidth) : Gs.finalWidth && !Gs.finalHeight ? (cs = Gs.finalWidth, Es = Math.round(cs / ss.getAspectRatio(ws))) : Gs.finalHeight && !Gs.finalWidth ? (Es = Gs.finalHeight, cs = Math.round(Es * ss.getAspectRatio(ws))) : (cs = ns, Es = us)
      } else isNaN(Gs) || (us = Gs, ns = Gs, cs = Gs, Es = Gs);
      return ns && (ns = Math.floor(ns)), us && (us = Math.floor(us)), cs && (cs = Math.floor(cs)), Es && (Es = Math.floor(Es)), {
        height: 0 | us,
        width: 0 | ns,
        finalWidth: 0 | cs,
        finalHeight: 0 | Es
      }
    }
    const Ys = {
      CreateScreenshot: ts,
      CreateScreenshotAsync: Rs,
      CreateScreenshotWithResizeAsync: Ws,
      CreateScreenshotUsingRenderTarget: Vs,
      CreateScreenshotUsingRenderTargetAsync: Ls,
      CreateScreenshotForFrameGraphAsync: ps
    };
    let as = !1;

    function fs() {
      if (as) return;
      as = !0;
      xs.h.CreateScreenshot = ts, xs.h.CreateScreenshotAsync = Rs, xs.h.CreateScreenshotUsingRenderTarget = Vs, xs.h.CreateScreenshotUsingRenderTargetAsync = Ls
    }
    fs()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);