export const id = 284;
export const ids = [284, 285];
export const modules = {
  43260: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ue,
      d: () => ke
    });
    var Be = Pe(43010),
      fe = Pe(43017),
      Ee = Pe(39549),
      Ne = Pe(39674),
      Qe = Pe(43268),
      Fe = Pe(43225),
      ge = Pe(39593);
    let Ue = (() => {
        var ee;
        let Me, Pe, Fe = Qe.e,
          ge = [],
          Ue = [],
          Ke = [],
          ke = [];
        return ee = class extends Fe {
          constructor(ee, Me, Pe, fe) {
            super(ee, Pe, fe), this.groundColor = (0, Be.m)(this, ge, new Ne.b(0, 0, 0)), this.direction = ((0, Be.m)(this, Ue), (0, Be.m)(this, Ke, void 0)), (0, Be.m)(this, ke), this.direction = Me || Ee.v.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(ee) {
            return this.direction = Ee.v.Normalize(ee.subtract(Ee.v.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(ee, Me) {
            const Pe = Ee.v.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", Pe.x, Pe.y, Pe.z, 0, Me), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), Me), this
          }
          transferToNodeMaterialEffect(ee, Me) {
            const Pe = Ee.v.Normalize(this.direction);
            return ee.setFloat3(Me, Pe.x, Pe.y, Pe.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = Ee.e.Identity()), this._worldMatrix
          }
          getTypeID() {
            return Qe.e.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(ee, Me) {
            ee["HEMILIGHT" + Me] = !0
          }
        }, (() => {
          const Ee = "function" === typeof Symbol && Symbol.metadata ? Object.create(Fe[Symbol.metadata] ?? null) : void 0;
          Me = [(0, fe.l)()], Pe = [(0, fe.H)()], (0, Be.j)(null, null, Me, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: ee => "groundColor" in ee,
              get: ee => ee.groundColor,
              set: (ee, Me) => {
                ee.groundColor = Me
              }
            },
            metadata: Ee
          }, ge, Ue), (0, Be.j)(null, null, Pe, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: ee => "direction" in ee,
              get: ee => ee.direction,
              set: (ee, Me) => {
                ee.direction = Me
              }
            },
            metadata: Ee
          }, Ke, ke), Ee && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ee
          })
        })(), ee
      })(),
      Ke = !1;

    function ke() {
      Ke || (Ke = !0, Fe.c.AddNodeConstructor("Light_Type_3", ((ee, Me) => () => new Ue(ee, Ee.v.Zero(), Me))), (0, ge.h)("BABYLON.HemisphericLight", Ue))
    }
  },
  40247: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => fe
    });
    var Be = Pe(40253);
    class fe {
      static GetPlanes(ee) {
        const Me = [];
        for (let Pe = 0; Pe < 6; Pe++) Me.push(new Be.d(0, 0, 0, 0));
        return fe.GetPlanesToRef(ee, Me), Me
      }
      static GetNearPlaneToRef(ee, Me) {
        const Pe = ee.m;
        Me.normal.x = Pe[3] + Pe[2], Me.normal.y = Pe[7] + Pe[6], Me.normal.z = Pe[11] + Pe[10], Me.d = Pe[15] + Pe[14], Me.normalize()
      }
      static GetFarPlaneToRef(ee, Me) {
        const Pe = ee.m;
        Me.normal.x = Pe[3] - Pe[2], Me.normal.y = Pe[7] - Pe[6], Me.normal.z = Pe[11] - Pe[10], Me.d = Pe[15] - Pe[14], Me.normalize()
      }
      static GetLeftPlaneToRef(ee, Me) {
        const Pe = ee.m;
        Me.normal.x = Pe[3] + Pe[0], Me.normal.y = Pe[7] + Pe[4], Me.normal.z = Pe[11] + Pe[8], Me.d = Pe[15] + Pe[12], Me.normalize()
      }
      static GetRightPlaneToRef(ee, Me) {
        const Pe = ee.m;
        Me.normal.x = Pe[3] - Pe[0], Me.normal.y = Pe[7] - Pe[4], Me.normal.z = Pe[11] - Pe[8], Me.d = Pe[15] - Pe[12], Me.normalize()
      }
      static GetTopPlaneToRef(ee, Me) {
        const Pe = ee.m;
        Me.normal.x = Pe[3] - Pe[1], Me.normal.y = Pe[7] - Pe[5], Me.normal.z = Pe[11] - Pe[9], Me.d = Pe[15] - Pe[13], Me.normalize()
      }
      static GetBottomPlaneToRef(ee, Me) {
        const Pe = ee.m;
        Me.normal.x = Pe[3] + Pe[1], Me.normal.y = Pe[7] + Pe[5], Me.normal.z = Pe[11] + Pe[9], Me.d = Pe[15] + Pe[13], Me.normalize()
      }
      static GetPlanesToRef(ee, Me) {
        fe.GetNearPlaneToRef(ee, Me[0]), fe.GetFarPlaneToRef(ee, Me[1]), fe.GetLeftPlaneToRef(ee, Me[2]), fe.GetRightPlaneToRef(ee, Me[3]), fe.GetTopPlaneToRef(ee, Me[4]), fe.GetBottomPlaneToRef(ee, Me[5])
      }
      static IsPointInFrustum(ee, Me) {
        for (let Pe = 0; Pe < 6; Pe++)
          if (Me[Pe].dotCoordinate(ee) < 0) return !1;
        return !0
      }
    }
  },
  40253: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => fe
    });
    var Be = Pe(39549);
    class fe {
      constructor(ee, Me, Pe, fe) {
        this.normal = new Be.v(ee, Me, Pe), this.d = fe
      }
      GEe() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new fe(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let ee = this.normal.getHashCode();
        return ee = 397 * ee ^ this.d, ee
      }
      normalize() {
        const ee = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let Me = 0;
        return 0 !== ee && (Me = 1 / ee), this.normal.x *= Me, this.normal.y *= Me, this.normal.z *= Me, this.d *= Me, this
      }
      transform(ee) {
        const Me = fe._TmpMatrix;
        ee.invertToRef(Me);
        const Pe = Me.m,
          Be = this.normal.x,
          Ee = this.normal.y,
          Ne = this.normal.z,
          Qe = this.d,
          Fe = Be * Pe[0] + Ee * Pe[1] + Ne * Pe[2] + Qe * Pe[3],
          ge = Be * Pe[4] + Ee * Pe[5] + Ne * Pe[6] + Qe * Pe[7],
          Ue = Be * Pe[8] + Ee * Pe[9] + Ne * Pe[10] + Qe * Pe[11],
          Ke = Be * Pe[12] + Ee * Pe[13] + Ne * Pe[14] + Qe * Pe[15];
        return new fe(Fe, ge, Ue, Ke)
      }
      dotCoordinate(ee) {
        return this.normal.x * ee.x + this.normal.y * ee.y + this.normal.z * ee.z + this.d
      }
      copyFromPoints(ee, Me, Pe) {
        const Be = Me.x - ee.x,
          fe = Me.y - ee.y,
          Ee = Me.z - ee.z,
          Ne = Pe.x - ee.x,
          Qe = Pe.y - ee.y,
          Fe = Pe.z - ee.z,
          ge = fe * Fe - Ee * Qe,
          Ue = Ee * Ne - Be * Fe,
          Ke = Be * Qe - fe * Ne,
          ke = Math.sqrt(ge * ge + Ue * Ue + Ke * Ke);
        let ie;
        return ie = 0 !== ke ? 1 / ke : 0, this.normal.x = ge * ie, this.normal.y = Ue * ie, this.normal.z = Ke * ie, this.d = -(this.normal.x * ee.x + this.normal.y * ee.y + this.normal.z * ee.z), this
      }
      isFrontFacingTo(ee, Me) {
        return Be.v.Dot(this.normal, ee) <= Me
      }
      signedDistanceTo(ee) {
        return Be.v.Dot(ee, this.normal) + this.d
      }
      static FromArray(ee) {
        return new fe(ee[0], ee[1], ee[2], ee[3])
      }
      static FromPoints(ee, Me, Pe) {
        const Be = new fe(0, 0, 0, 0);
        return Be.copyFromPoints(ee, Me, Pe), Be
      }
      static FromPositionAndNormal(ee, Me) {
        const Pe = new fe(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(ee, Me, Pe)
      }
      static FromPositionAndNormalToRef(ee, Me, Pe) {
        return Pe.normal.tV(Me), Pe.normal.normalize(), Pe.d = -ee.dot(Pe.normal), Pe
      }
      static SignedDistanceToPlaneFromPositionAndNormal(ee, Me, Pe) {
        const fe = -(Me.x * ee.x + Me.y * ee.y + Me.z * ee.z);
        return Be.v.Dot(Pe, Me) + fe
      }
    }
    fe._TmpMatrix = Be.e.Identity()
  },
  40608: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Be
    });
    class Be {
      constructor(ee, Me, Pe, Be) {
        this.x = ee, this.y = Me, this.width = Pe, this.height = Be
      }
      toGlobal(ee, Me) {
        return new Be(this.x * ee, this.y * Me, this.width * ee, this.height * Me)
      }
      toGlobalToRef(ee, Me, Pe) {
        return Pe.x = this.x * ee, Pe.y = this.y * Me, Pe.width = this.width * ee, Pe.height = this.height * Me, this
      }
      clone() {
        return new Be(this.x, this.y, this.width, this.height)
      }
    }
  },
  41285: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee
    });
    var Be = Pe(41287);
    const fe = (ee, Me, Pe) => ee ? ee.getClassName && "Mesh" === ee.getClassName() ? null : !ee.getClassName || "SubMesh" !== ee.getClassName() && "PhysicsBody" !== ee.getClassName() ? ee.clone ? ee.clone() : Array.isArray(ee) ? ee.slice() : Pe && "object" === typeof ee ? {
      ...ee
    } : null : ee.clone(Me) : null;
    class Ee {
      static DeepCopy(ee, Me, Pe, Ee) {
        let Ne = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Qe = function(ee) {
          const Me = [];
          do {
            const Pe = Object.getOwnPropertyNames(ee);
            for (const ee of Pe) - 1 === Me.indexOf(ee) && Me.push(ee)
          } while (ee = Object.getPrototypeOf(ee));
          return Me
        }(ee);
        for (const ge of Qe) {
          if ("_" === ge[0] && (!Ee || -1 === Ee.indexOf(ge))) continue;
          if (ge.endsWith("Observable")) continue;
          if (Pe && -1 !== Pe.indexOf(ge)) continue;
          const Qe = ee[ge],
            Ue = typeof Qe;
          if ("function" !== Ue) try {
            if ("object" === Ue)
              if (Qe instanceof Uint8Array) Me[ge] = Uint8Array.from(Qe);
              else if (Qe instanceof Array) {
              if (Me[ge] = [], Qe.length > 0)
                if ("object" == typeof Qe[0])
                  for (let ee = 0; ee < Qe.length; ee++) {
                    const Pe = fe(Qe[ee], Me, Ne); - 1 === Me[ge].indexOf(Pe) && Me[ge].push(Pe)
                  } else Me[ge] = Qe.slice(0)
            } else Me[ge] = fe(Qe, Me, Ne);
            else Me[ge] = Qe
          } catch (Fe) {
            Be.d.Warn(Fe.message)
          }
        }
      }
    }
  },
  40391: (ee, Me, Pe) => {
    function Be() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ee => {
        const Me = 16 * Math.random() | 0;
        return ("x" === ee ? Me : 3 & Me | 8).toString(16)
      }))
    }
    Pe.d(Me, {
      e: () => Be
    })
  },
  41287: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be
    });
    class Be {
      static _CheckLimit(ee, Me) {
        let Pe = Be._LogLimitOutputs[ee];
        return Pe ? Pe.current++ : (Pe = {
          limit: Me,
          current: 1
        }, Be._LogLimitOutputs[ee] = Pe), Pe.current <= Pe.limit
      }
      static _GenerateLimitMessage(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Pe = Be._LogLimitOutputs[ee];
        if (!Pe || !Be.MessageLimitReached) return;
        const fe = this._Levels[Me];
        Pe.current === Pe.limit && Be[fe.name](Be.MessageLimitReached.replace(/%LIMIT%/g, "" + Pe.limit).replace(/%TYPE%/g, fe.name ?? ""))
      }
      static _AddLogEntry(ee) {
        Be._LogCache = ee + Be._LogCache, Be.OnNewCacheEntry && Be.OnNewCacheEntry(ee)
      }
      static _FormatMessage(ee) {
        const Me = ee => ee < 10 ? "0" + ee : "" + ee,
          Pe = new Date;
        return "[" + Me(Pe.getHours()) + ":" + Me(Pe.getMinutes()) + ":" + Me(Pe.getSeconds()) + "]: " + ee
      }
      static _LogDisabled(ee, Me) {}
      static _LogEnabled() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Me = arguments.length > 1 ? arguments[1] : void 0,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        const fe = Array.isArray(Me) ? Me[0] : Me;
        if (void 0 !== Pe && !Be._CheckLimit(fe, Pe)) return;
        const Ee = Be._FormatMessage(fe),
          Ne = this._Levels[ee],
          Qe = Array.isArray(Me) ? Me.slice(1) : [];
        Ne.logFunc && Ne.logFunc("BJS - " + Ee, ...Qe);
        const Fe = `<div style='color:${Ne.color}'>${Ee}</div><br>`;
        Be._AddLogEntry(Fe), Be._GenerateLimitMessage(fe, ee)
      }
      static get LogCache() {
        return Be._LogCache
      }
      static ClearLogCache() {
        Be._LogCache = "", Be._LogLimitOutputs = {}, Be.errorsCount = 0
      }
      static set LogLevels(ee) {
        Be.Log = Be._LogDisabled, Be.Warn = Be._LogDisabled, Be.Error = Be._LogDisabled;
        const Me = [Be.MessageLogLevel, Be.WarningLogLevel, Be.ErrorLogLevel];
        for (const Pe of Me)
          if ((ee & Pe) === Pe) {
            const ee = this._Levels[Pe];
            Be[ee.name] = Be._LogEnabled.bind(Be, Pe)
          }
      }
    }
    Be.NoneLogLevel = 0, Be.MessageLogLevel = 1, Be.WarningLogLevel = 2, Be.ErrorLogLevel = 4, Be.AllLogLevel = 7, Be.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Be._LogCache = "", Be._LogLimitOutputs = {}, Be._Levels = [{}, {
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
    }], Be.errorsCount = 0, Be.Log = Be._LogEnabled.bind(Be, Be.MessageLogLevel), Be.Warn = Be._LogEnabled.bind(Be, Be.WarningLogLevel), Be.Error = Be._LogEnabled.bind(Be, Be.ErrorLogLevel)
  },
  65991: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      CreateScreenshot: () => Ve,
      CreateScreenshotAsync: () => ye,
      CreateScreenshotForFrameGraphAsync: () => Ye,
      CreateScreenshotUsingRenderTarget: () => Ce,
      CreateScreenshotUsingRenderTargetAsync: () => We,
      CreateScreenshotWithResizeAsync: () => Le,
      RegisterScreenshotTools: () => qe,
      ScreenshotTools: () => xe
    });
    var Be = Pe(43489),
      fe = Pe(55482),
      Ee = Pe(55465),
      Ne = Pe(43032),
      Qe = Pe(55468),
      Fe = Pe(39574),
      ge = Pe(39549);
    class Ue extends Qe.e {
      static _GetDefines(ee) {
        if (!ee) return null;
        return ee.extractDriverInfo().toLowerCase().indexOf("mali") > -1 ? "#define MALI 1\n" : null
      }
      _gatherImports(ee, Me) {
        ee ? (this._webGPUReady = !0, Me.push(Promise.all([Pe.e(708).then((() => Pe(66218))), Pe.e(709).then((() => Pe(66226)))]))) : Me.push(Promise.all([Pe.e(710).then((() => Pe(66233))), Pe.e(711).then((() => Pe(66236)))]))
      }
      constructor(ee) {
        const Me = {
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: ee,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Fe.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          vertexShader: Ue.VertexUrl,
          fragmentShader: Ue.FragmentUrl,
          uniforms: Ue.Uniforms
        };
        super({
          ...Me,
          defines: Ue._GetDefines(Me.engine)
        }), this.texelSize = new ge.s(0, 0)
      }
      bind() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        super.bind(ee), this._drawWrapper.effect.setFloat2("texelSize", this.texelSize.x, this.texelSize.y)
      }
    }
    Ue.VertexUrl = "fxaa", Ue.FragmentUrl = "fxaa", Ue.Uniforms = ["texelSize"];
    class Ke extends Ee.e {
      getClassName() {
        return "FxaaPostProcess"
      }
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          fe = arguments.length > 3 ? arguments[3] : void 0,
          Ee = arguments.length > 4 ? arguments[4] : void 0,
          Ne = arguments.length > 5 ? arguments[5] : void 0,
          Qe = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const Fe = {
          uniforms: Ue.Uniforms,
          size: "number" === typeof Me ? Me : void 0,
          camera: Pe,
          samplingMode: fe || Be.d.BILINEAR_SAMPLINGMODE,
          engine: Ee,
          reusable: Ne,
          textureType: Qe,
          ...Me
        };
        super(ee, Ue.FragmentUrl, {
          effectWrapper: "number" !== typeof Me && Me.effectWrapper ? void 0 : new Ue(ee, Ee, Fe),
          ...Fe
        }), this.onApplyObservable.add((ee => {
          this._effectWrapper.texelSize = this.texelSize
        }))
      }
      static _Parse(ee, Me, Pe, Be) {
        return Ne.e.Parse((() => new Ke(ee.name, ee.options, Me, ee.renderTargetSamplingMode, Pe.xd(), ee.reusable)), ee, Pe, Be)
      }
    }
    var ke = Pe(41287),
      ie = Pe(43104),
      de = Pe(55493),
      me = Pe(55475),
      Oe = Pe(42909);
    const Re = 0;
    class ue {
      constructor(ee, Me, Pe) {
        this.name = ee, this._parentTask = Me, this._context = Pe, this.disabled = !1
      }
      setInitializeFunc(ee) {
        this._initFunc = ee
      }
      setExecuteFunc(ee) {
        this._executeFunc = ee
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
    class Ze extends ue {
      static IsObjectListPass(ee) {
        return void 0 !== ee.setObjectList
      }
      get objectList() {
        return this._objectList
      }
      setObjectList(ee) {
        this._objectList = ee
      }
      constructor(ee, Me, Pe, Be) {
        super(ee, Me, Pe), this._engine = Be
      }
      _isValid() {
        const ee = super._isValid();
        return ee || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
      }
    }
    class Se extends ue {
      static IsRenderPass(ee) {
        return void 0 !== ee.setRenderTarget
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
      constructor(ee, Me, Pe, Be) {
        super(ee, Me, Pe), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = Be
      }
      setRenderTarget(ee) {
        this._renderTarget = ee
      }
      setRenderTargetDepth(ee) {
        this._renderTargetDepth = ee
      }
      addDependencies(ee) {
        if (void 0 !== ee)
          if (Array.isArray(ee))
            for (const Me of ee) this._dependencies.add(Me);
          else this._dependencies.add(ee)
      }
      collectDependencies(ee) {
        const Me = this._dependencies.keys();
        for (let Pe = Me.next(); !0 !== Pe.done; Pe = Me.next()) ee.add(Pe.value);
        if (void 0 !== this._renderTarget)
          if (Array.isArray(this._renderTarget))
            for (const Pe of this._renderTarget) void 0 !== Pe && ee.add(Pe);
          else ee.add(this._renderTarget);
        void 0 !== this._renderTargetDepth && ee.add(this._renderTargetDepth)
      }
      setOutputLayerAndFaceIndices(ee) {
        const Me = this.frameGraphRenderTarget.renderTargetWrapper;
        if (Me)
          for (const Pe of ee) Me.setLayerAndFaceIndex(Pe.targetIndex, Pe.layerIndex, Pe.faceIndex)
      }
      _initialize() {
        this._frameGraphRenderTarget = this._context.createRenderTarget(this.name, this._renderTarget, this._renderTargetDepth, this.depthReadOnly, this.stencilReadOnly), super._initialize()
      }
      _execute() {
        this._context.bindRenderTarget(this._frameGraphRenderTarget), super._execute(), this._context.restoreDefaultFramebuffer()
      }
      _isValid() {
        const ee = super._isValid();
        return ee || (void 0 !== this._renderTarget || void 0 !== this.renderTargetDepth ? null : "Render target and render target depth cannot both be undefined.")
      }
      _dispose() {
        this._frameGraphRenderTarget?.dispose()
      }
    }
    var re = Pe(39579);
    class Ie {
      get name() {
        return this._name
      }
      set name(ee) {
        this._name = ee
      }
      get disabled() {
        return this._disabled
      }
      set disabled(ee) {
        this._disabled = ee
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
      constructor(ee, Me) {
        this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new re.d, this.onBeforeTaskExecute = new re.d, this.onAfterTaskExecute = new re.d, this.name = ee, this._frameGraph = Me, this._reset()
      }
      _reset() {
        for (const ee of this._passes) ee._dispose();
        for (const ee of this._passesDisabled) ee._dispose();
        this._passes.length = 0, this._passesDisabled.length = 0
      }
      _addPass(ee, Me) {
        Me ? this._passesDisabled.push(ee) : this._passes.push(ee)
      }
      _checkTask() {
        let ee, Me = null,
          Pe = null;
        for (const Qe of this._passes) {
          const Be = Qe._isValid();
          if (Be) throw new Error(`Pass "${Qe.name}" is not valid. ${Be}`);
          if (Se.IsRenderPass(Qe)) {
            const ee = Array.isArray(Qe.renderTarget) ? Qe.renderTarget : [Qe.renderTarget];
            Me = [];
            for (const Pe of ee) void 0 !== Pe && Me.push(this._frameGraph.textureManager.getTextureFromHandle(Pe));
            Pe = void 0 !== Qe.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(Qe.renderTargetDepth) : null
          } else Ze.IsObjectListPass(Qe) && (ee = Qe.objectList)
        }
        let Be, fe = null,
          Ee = [],
          Ne = null;
        for (const Qe of this._passesDisabled) {
          const ee = Qe._isValid();
          if (ee) throw new Error(`Pass "${Qe.name}" is not valid. ${ee}`);
          if (Se.IsRenderPass(Qe)) {
            const ee = Array.isArray(Qe.renderTarget) ? Qe.renderTarget : [Qe.renderTarget];
            fe = [];
            for (const Me of ee) void 0 !== Me && fe.push(this._frameGraph.textureManager.getTextureFromHandle(Me));
            Ee = ee, Ne = void 0 !== Qe.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(Qe.renderTargetDepth) : null
          } else Ze.IsObjectListPass(Qe) && (Be = Qe.objectList)
        }
        if (this._passesDisabled.length > 0) {
          if (!this._checkSameRenderTarget(Me, fe)) {
            let ee = !0;
            for (const Me of Ee)
              if (void 0 !== Me && !this._frameGraph.textureManager.isHistoryTexture(Me)) {
                ee = !1;
                break
              } if (!ee) throw new Error(`The output texture of the task "${this.name}" is different when it is enabled or disabled.`)
          }
          if (Pe !== Ne && null !== Ne) throw new Error(`The output depth texture of the task "${this.name}" is different when it is enabled or disabled.`);
          if (ee !== Be && null !== Be) throw new Error(`The output object list of the task "${this.name}" is different when it is enabled or disabled.`)
        }
      }
      _execute() {
        const ee = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
        this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const Me of ee) Me._execute()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
        this.onAfterTaskExecute.notifyObservers(this)
      }
      _initializePasses() {
        this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const ee of this._passes) ee._initialize();
          for (const ee of this._passesDisabled) ee._initialize()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
      }
      _checkSameRenderTarget(ee, Me) {
        if (null === ee || null === Me) return ee === Me;
        if (ee.length !== Me.length) return !1;
        for (let Pe = 0; Pe < ee.length; Pe++)
          if (ee[Pe] !== Me[Pe]) return !1;
        return !0
      }
    }
    class De extends Ie {
      get alphaMode() {
        return this.postProcess.alphaMode
      }
      set alphaMode(ee) {
        this.postProcess.alphaMode = ee
      }
      get drawWrapper() {
        return this._postProcessDrawWrapper
      }
      constructor(ee, Me, Pe) {
        super(ee, Me), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = Pe, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture = this._frameGraph.textureManager.createDanglingHandle(), this.outputDepthAttachmentTexture = this._frameGraph.textureManager.createDanglingHandle()
      }
      isReady() {
        return this.postProcess.isReady()
      }
      getClassName() {
        return "FrameGraphPostProcessTask"
      }
      record() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Me = arguments.length > 1 ? arguments[1] : void 0,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
        const Be = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
        if (Be && (Be.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, Be), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentTexture, this.depthAttachmentTexture), Be) {
          const ee = this._frameGraph.textureManager.getTextureAbsoluteDimensions(Be);
          this._sourceWidth = ee.width, this._sourceHeight = ee.height
        }
        const fe = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
        this._outputWidth = fe.size.width, this._outputHeight = fe.size.height;
        const Ee = this._frameGraph.addRenderPass(this.name);
        if (Ee.depthReadOnly = this.depthReadOnly, Ee.stencilReadOnly = this.stencilReadOnly, Ee.addDependencies(this.sourceTexture), Ee.setRenderTarget(this.outputTexture), Ee.setRenderTargetDepth(this.depthAttachmentTexture), Ee.setExecuteFunc((ee => {
            ee.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && ee.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), Me?.(ee), this.viewport && ee.setViewport(this.viewport), ee.applyFullScreenEffect(this._postProcessDrawWrapper, (() => {
              void 0 !== this.sourceTexture && ee.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), Pe?.(ee), this.postProcess.bind()
            }), this.stencilState, this.disableColorWrite, this.drawBackFace, this.depthTest, void 0 !== this.viewport), ee.restoreDefaultFramebuffer(), ee.popDebugGroup()
          })), !ee) {
          const ee = this._frameGraph.addRenderPass(this.name + "_disabled", !0);
          ee.depthReadOnly = this.depthReadOnly, ee.stencilReadOnly = this.stencilReadOnly, ee.addDependencies(this.sourceTexture), ee.setRenderTarget(this.outputTexture), ee.setRenderTargetDepth(this.depthAttachmentTexture), ee.setExecuteFunc((ee => {
            void 0 !== this.sourceTexture && 0 === this.alphaMode && (this.viewport && ee.setViewport(this.viewport), ee.copyTexture(this.sourceTexture, void 0, void 0 !== this.viewport))
          }))
        }
        return Ee
      }
      dispose() {
        this.postProcess.dispose(), super.dispose()
      }
    }
    class be extends De {
      constructor(ee, Me, Pe) {
        super(ee, Me, Pe || new Ue(ee, Me.engine))
      }
      getClassName() {
        return "FrameGraphFXAATask"
      }
      record() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Me = arguments.length > 1 ? arguments[1] : void 0,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        const Be = super.record(ee, Me, Pe);
        return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, Be
      }
    }
    var ve = Pe(55490);
    class ne extends De {
      constructor(ee, Me, Pe) {
        super(ee, Me, Pe || new ve.f(ee, Me.engine))
      }
      getClassName() {
        return "FrameGraphPassTask"
      }
    }
    var Ae = Pe(43100),
      ae = Pe(43177),
      oe = Pe(43142),
      we = Pe(43260),
      Je = Pe(39674);
    class Xe {
      getRenderCamera(ee) {
        if (this._renderCamera) return this._renderCamera;
        {
          let Me;
          return Me = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, ee && Me && Me.isRigCamera ? Me.rigParent : Me
        }
      }
      setRenderCamera(ee) {
        this._renderCamera = ee
      }
      _getSharedGizmoLight() {
        return this._sharedGizmoLight || (this._sharedGizmoLight = new we.c("shared gizmo light", new ge.v(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = Je.b.Gray()), this._sharedGizmoLight
      }
      static get DefaultUtilityLayer() {
        return null == Xe._DefaultUtilityLayer ? Xe._CreateDefaultUtilityLayerFromScene(Fe.c.LastCreatedScene) : Xe._DefaultUtilityLayer
      }
      static _CreateDefaultUtilityLayerFromScene(ee) {
        return Xe._DefaultUtilityLayer = new Xe(ee), Xe._DefaultUtilityLayer.originalScene.zW.addOnce((() => {
          Xe._DefaultUtilityLayer = null
        })), Xe._DefaultUtilityLayer
      }
      static get DefaultKeepDepthUtilityLayer() {
        return null == Xe._DefaultKeepDepthUtilityLayer ? Xe._CreateDefaultKeepUtilityLayerFromScene(Fe.c.LastCreatedScene) : Xe._DefaultKeepDepthUtilityLayer
      }
      static _CreateDefaultKeepUtilityLayerFromScene(ee) {
        return Xe._DefaultKeepDepthUtilityLayer = new Xe(ee), Xe._DefaultKeepDepthUtilityLayer.utilityLayerScene.autoClearDepthAndStencil = !1, Xe._DefaultKeepDepthUtilityLayer.originalScene.zW.addOnce((() => {
          Xe._DefaultKeepDepthUtilityLayer = null
        })), Xe._DefaultKeepDepthUtilityLayer
      }
      constructor(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.originalScene = ee, this.handleEvents = Me, this._pointerCaptures = {}, this._lastPointerEvents = {}, this._sharedGizmoLight = null, this._renderCamera = null, this.pickUtilitySceneFirst = !0, this.shouldRender = !0, this.onlyCheckPointerDownEvents = !0, this.processAllEvents = !1, this.pickingEnabled = !0, this.onPointerOutObservable = new re.d, this.utilityLayerScene = new Ae.d(ee.xd(), {
          virtual: !0,
          useFloatingOrigin: ee.floatingOriginMode
        }), this.utilityLayerScene.useRightHandedSystem = ee.useRightHandedSystem, this.utilityLayerScene._allowPostProcessClearColor = !1, this.utilityLayerScene.postProcessesEnabled = !1, this.utilityLayerScene.detachControl(), Me && (this._originalPointerObserver = ee.onPrePointerObservable.add((Me => {
          if (!this.utilityLayerScene.activeCamera) return;
          if (!this.pickingEnabled) return;
          if (!this.processAllEvents && Me.type !== ae.c.POINTERMOVE && Me.type !== ae.c.POINTERUP && Me.type !== ae.c.POINTERDOWN && Me.type !== ae.c.POINTERDOUBLETAP) return;
          this.utilityLayerScene.pointerX = ee.pointerX, this.utilityLayerScene.pointerY = ee.pointerY;
          const Pe = Me.event;
          if (ee.isPointerCaptured(Pe.pointerId)) return void(this._pointerCaptures[Pe.pointerId] = !1);
          const Be = Pe => {
              let Be;
              if (Me.nearInteractionPickingInfo) Be = Me.nearInteractionPickingInfo.pickedMesh.oW() == Pe ? Me.nearInteractionPickingInfo : new oe.e;
              else if (Pe !== this.utilityLayerScene && Me.originalPickingInfo) Be = Me.originalPickingInfo;
              else {
                let fe = null;
                this._renderCamera && (fe = Pe._activeCamera, Pe._activeCamera = this._renderCamera, Me.ray = null), Be = Me.ray ? Pe.pickWithRay(Me.ray) : Pe.ki(ee.pointerX, ee.pointerY), fe && (Pe._activeCamera = fe)
              }
              return Be
            },
            fe = Be(this.utilityLayerScene);
          if (!Me.ray && fe && (Me.ray = fe.ray), Me.originalPickingInfo?.aimTransform && fe && (fe.aimTransform = Me.originalPickingInfo.aimTransform, fe.gripTransform = Me.originalPickingInfo.gripTransform), this.utilityLayerScene.onPrePointerObservable.notifyObservers(Me), this.onlyCheckPointerDownEvents && Me.type != ae.c.POINTERDOWN) return Me.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new ae.e(Me.type, Me.event, fe), Me.type), void(Me.type === ae.c.POINTERUP && this._pointerCaptures[Pe.pointerId] && (this._pointerCaptures[Pe.pointerId] = !1));
          if (this.utilityLayerScene.autoClearDepthAndStencil || this.pickUtilitySceneFirst) fe && fe.hit && (Me.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new ae.e(Me.type, Me.event, fe), Me.type), Me.skipOnPointerObservable = !0);
          else {
            const Pe = Be(ee),
              Ee = Me.event;
            Pe && fe && (0 === fe.distance && Pe.pickedMesh ? this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(Pe.pickedMesh) ? (this._notifyObservers(Me, Pe, Ee), Me.skipOnPointerObservable = !0) : Me.type === ae.c.POINTERDOWN ? (this._pointerCaptures[Ee.pointerId] = !0, this._notifyObservers(Me, Pe, Ee)) : Me.type !== ae.c.POINTERMOVE && Me.type !== ae.c.POINTERUP || (this._lastPointerEvents[Ee.pointerId] && (this.onPointerOutObservable.notifyObservers(Ee.pointerId), delete this._lastPointerEvents[Ee.pointerId]), this._notifyObservers(Me, Pe, Ee)) : !this._pointerCaptures[Ee.pointerId] && (fe.distance < Pe.distance || 0 === Pe.distance) ? (this._notifyObservers(Me, fe, Ee), Me.skipOnPointerObservable || (Me.skipOnPointerObservable = fe.distance > 0)) : !this._pointerCaptures[Ee.pointerId] && fe.distance >= Pe.distance && (this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(Pe.pickedMesh) ? (this._notifyObservers(Me, Pe, Ee), Me.skipOnPointerObservable = !0) : (Me.type !== ae.c.POINTERMOVE && Me.type !== ae.c.POINTERUP || this._lastPointerEvents[Ee.pointerId] && (this.onPointerOutObservable.notifyObservers(Ee.pointerId), delete this._lastPointerEvents[Ee.pointerId]), this._notifyObservers(Me, fe, Ee))), Me.type === ae.c.POINTERUP && this._pointerCaptures[Ee.pointerId] && (this._pointerCaptures[Ee.pointerId] = !1))
          }
        })), this._originalPointerObserver && ee.onPrePointerObservable.makeObserverTopPriority(this._originalPointerObserver)), this.utilityLayerScene.autoClear = !1, Pe || (this._afterRenderObserver = this.originalScene.onAfterRenderCameraObservable.add((ee => {
          this.shouldRender && ee == this.getRenderCamera() && this.render()
        }))), this._sceneDisposeObserver = this.originalScene.zW.add((() => {
          this.dispose()
        })), this._updateCamera()
      }
      _notifyObservers(ee, Me, Pe) {
        ee.skipOnPointerObservable || (this.utilityLayerScene.onPointerObservable.notifyObservers(new ae.e(ee.type, ee.event, Me), ee.type), this._lastPointerEvents[Pe.pointerId] = !0)
      }
      render() {
        if (this._updateCamera(), this.utilityLayerScene.activeCamera) {
          const ee = this.utilityLayerScene.activeCamera.oW(),
            Me = this.utilityLayerScene.activeCamera;
          Me._scene = this.utilityLayerScene, Me.leftCamera && (Me.leftCamera._scene = this.utilityLayerScene), Me.rightCamera && (Me.rightCamera._scene = this.utilityLayerScene), this.utilityLayerScene.render(!1), Me._scene = ee, Me.leftCamera && (Me.leftCamera._scene = ee), Me.rightCamera && (Me.rightCamera._scene = ee)
        }
      }
      dispose() {
        this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.zW.remove(this._sceneDisposeObserver), this._originalPointerObserver && this.originalScene.onPrePointerObservable.remove(this._originalPointerObserver), this.utilityLayerScene.dispose()
      }
      _updateCamera() {
        this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
      }
    }
    Xe._DefaultUtilityLayer = null, Xe._DefaultKeepDepthUtilityLayer = null;
    const le = {
      FindMainCamera: function(ee) {
        return ee.findMainCamera()
      },
      FindMainObjectRenderer: function(ee) {
        return ee.findMainObjectRenderer()
      },
      CreateUtilityLayerRenderer: function(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Pe = ee.PO,
          Be = new Xe(Pe, Me, !0);
        Be.utilityLayerScene.activeCamera = Pe.activeCamera;
        let fe = le.FindMainCamera(Pe.frameGraph);
        !fe && Pe.cameras.length > 0 && (fe = Pe.cameras[0]), fe && (Be.setRenderCamera(fe), Be.utilityLayerScene.activeCamera = fe);
        const Ee = Pe.onAfterRenderObservable.add((() => {
          Be.render()
        }));
        return Be.utilityLayerScene.zW.addOnce((() => {
          Pe.onAfterRenderObservable.remove(Ee)
        })), Be
      }
    };
    let Ge = null;

    function Ve(ee, Me, Pe, Be) {
      let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ne = arguments.length > 6 ? arguments[6] : void 0,
        Qe = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Fe = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
      const {
        height: ge,
        width: Ue
      } = Te(ee, Me, Pe);
      if (!ge || !Ue) return void ke.d.Error("Invalid 'size' parameter !");
      const Ke = Me.oW();
      let de = Ke.activeCamera !== Me;
      if (Ke.frameGraph) {
        const ee = le.FindMainObjectRenderer(Ke.frameGraph);
        ee && (de = ee.camera !== Me)
      }
      de ? Ce(ee, Me, Pe, (ee => {
        if (Ee) {
          const Me = new Blob([ee]);
          ie.f.DownloadBlob(Me), Be && Be("")
        } else Be && Be(ee)
      }), fe, 1, ee.getCreationOptions().antialias, void 0, void 0, void 0, void 0, Ne) : ee.onEndFrameObservable.addOnce((() => {
        Ge || (Ge = document.createElement("canvas")), Ge.width = Ue, Ge.height = ge;
        const Me = Ge.getContext("2d"),
          Pe = ee.getRenderingCanvas();
        if (!Me || !Pe) return void ke.d.Error("Failed to create screenshot. Rendering context or rendering canvas is not available.");
        const de = Pe.width,
          me = Pe.height,
          Oe = Ge.width,
          Re = Ge.height,
          ue = Oe / de,
          Ze = Re / me,
          Se = Qe ? Math.max(ue, Ze) : Math.min(ue, Ze),
          re = de * Se,
          Ie = me * Se,
          De = (Oe - re) / 2,
          be = (Re - Ie) / 2;
        Me.save(), Me.fillStyle = Fe ? Ke.clearColor.toHexString() : "rgba(0, 0, 0, 0)", Me.fillRect(0, 0, Ue, ge), Me.restore(), Me.drawImage(Pe, 0, 0, de, me, De, be, re, Ie), Ee ? (ie.f.EncodeScreenshotCanvasData(Ge, void 0, fe, void 0, Ne), Be && Be("")) : ie.f.EncodeScreenshotCanvasData(Ge, Be, fe, void 0, Ne)
      }))
    }
    async function ye(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        fe = arguments.length > 4 ? arguments[4] : void 0,
        Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ne = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Qe = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      return await new Promise(((Fe, ge) => {
        Ve(ee, Me, Pe, (ee => {
          "undefined" !== typeof ee ? Fe(ee) : ge(new Error("Data is undefined"))
        }), Be, Qe, fe, Ee, Ne)
      }))
    }
    async function Le(ee, Me, Pe, Be) {
      let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Ee = arguments.length > 5 ? arguments[5] : void 0,
        Ne = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return await new Promise((Qe => {
        Ve(ee, Me, {
          width: Pe,
          height: Be
        }, (() => {
          Qe()
        }), fe, !0, Ee, Ne)
      }))
    }

    function Ce(ee, Me, Ee, Ne) {
      let Qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Fe = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
        ge = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Ue = arguments.length > 7 ? arguments[7] : void 0,
        ie = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Re = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        ue = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
        Ze = arguments.length > 11 ? arguments[11] : void 0,
        Se = arguments.length > 12 ? arguments[12] : void 0,
        re = arguments.length > 13 ? arguments[13] : void 0,
        Ie = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
        De = arguments.length > 15 ? arguments[15] : void 0;
      const be = Me.oW();
      if (be.frameGraph) return void Ye(be.frameGraph, Me, Ee, Qe, Fe, ge, Ue, Ze, re, !Ne).then((ee => {
        Ne && Ne(ee)
      }));
      const {
        height: ve,
        width: ne,
        finalWidth: Ae,
        finalHeight: ae
      } = Te(ee, Me, Ee), oe = {
        width: ne,
        height: ve
      };
      if (!ve || !ne) return void ke.d.Error("Invalid 'size' parameter !");
      ee.skipFrameRender = !0;
      const we = ee.getRenderWidth,
        Je = ee.getRenderHeight;
      ee.getRenderWidth = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && ee._currentRenderTarget ? ee._currentRenderTarget.width : ne
      }, ee.getRenderHeight = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && ee._currentRenderTarget ? ee._currentRenderTarget.height : ve
      }, ee.onResizeObservable.hasObservers() && ee.onResizeObservable.notifyObservers(ee);
      const Xe = new fe.e("screenShot", oe, be, !1, !1, 0, !1, Be.d.BILINEAR_SAMPLINGMODE, void 0, Re, void 0, void 0, void 0, Fe);
      Xe.renderList = be.meshes.slice(), Xe.samples = Fe, Xe.renderSprites = ie, Xe.activeCamera = Me, Xe.forceLayerMaskCheck = ue, Se?.(Xe);
      const le = re || de.DumpData,
        Ge = () => {
          be.incrementRenderId(), be.resetCachedMaterial(), (0, Oe.i)((() => Xe.isReadyForRendering() && Me.isReady(!0)), (() => {
            ee.onEndFrameObservable.addOnce((() => {
              Ae === ne && ae === ve ? Xe.readPixels(void 0, void 0, void 0, !1).then((ee => {
                le(ne, ve, ee, Ne, Qe, Ue, !0, void 0, Ze), Xe.dispose()
              })) : (ee.isWebGPU ? Pe.e(704).then((() => Pe(66186))) : Pe.e(705).then((() => Pe(66189)))).then((async () => await (0, me.c)("pass", Xe.getInternalTexture(), be, void 0, void 0, void 0, Ae, ae).then((Me => {
                ee._readTexturePixels(Me, Ae, ae, -1, 0, null, !0, !1, 0, 0).then((ee => {
                  le(Ae, ae, ee, Ne, Qe, Ue, !0, void 0, Ze), Me.dispose()
                }))
              }))))
            })), be.incrementRenderId(), be.resetCachedMaterial();
            const Be = be.activeCamera,
              fe = be.activeCameras,
              Ee = Me.outputRenderTarget,
              Fe = be.spritesEnabled;
            be.activeCamera = Me, be.activeCameras = null, Me.outputRenderTarget = Xe, be.spritesEnabled = ie;
            const ge = be.meshes;
            be.meshes = Xe.renderList || be.meshes;
            try {
              be.render()
            } finally {
              be.activeCamera = Be, be.activeCameras = fe, Me.outputRenderTarget = Ee, be.spritesEnabled = Fe, be.meshes = ge, ee.getRenderWidth = we, ee.getRenderHeight = Je, ee.onResizeObservable.hasObservers() && ee.onResizeObservable.notifyObservers(ee), Me.getProjectionMatrix(!0), ee.skipFrameRender = !1
            }
          }), (() => {
            ee.skipFrameRender = !1, ee.getRenderWidth = we, ee.getRenderHeight = Je, De?.()
          }), void 0, Ie)
        };
      if (ge) {
        const ee = new Ke("antialiasing", 1, be.activeCamera);
        Xe.addPostProcess(ee), ee.autoClear = !0, ee.onEffectCreatedObservable.addOnce((ee => {
          ee.isReady() ? Ge() : ee.onCompiled = () => {
            Ge()
          }
        }))
      } else Ge()
    }
    async function We(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ne = arguments.length > 6 ? arguments[6] : void 0,
        Qe = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Fe = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        ge = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
        Ue = arguments.length > 10 ? arguments[10] : void 0,
        Ke = arguments.length > 11 ? arguments[11] : void 0,
        ke = arguments.length > 12 ? arguments[12] : void 0;
      return await new Promise(((ie, de) => {
        Ce(ee, Me, Pe, (ee => {
          "undefined" !== typeof ee ? ie(ee) : de(new Error("Data is undefined"))
        }), Be, fe, Ee, Ne, Qe, Fe, ge, Ue, Ke, ke)
      }))
    }
    async function Ye(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ne = arguments.length > 6 ? arguments[6] : void 0,
        Qe = arguments.length > 7 ? arguments[7] : void 0,
        Fe = arguments.length > 8 ? arguments[8] : void 0,
        ge = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        Ue = arguments.length > 10 ? arguments[10] : void 0;
      const Ke = ee.engine,
        ke = ee.textureManager,
        {
          height: ie,
          width: me,
          finalWidth: Oe,
          finalHeight: ue
        } = Te(Ke, Me, Pe),
        Ze = {
          width: me,
          height: ie
        },
        Se = Fe || de.DumpData,
        re = ee.tasks,
        Ie = re.length,
        De = ee.pausedExecution,
        ve = Ke.getCaps().parallelShaderCompile;
      ke.setBackBufferTextures(0, 0, {
        size: Ze,
        options: {
          createMipMaps: !1,
          samples: fe,
          types: [0],
          formats: [5],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot color"]
        },
        sizeIsPercentage: !1
      }, {
        size: Ze,
        options: {
          createMipMaps: !1,
          samples: fe,
          types: [0],
          formats: [Ke.isStencilEnable ? 13 : 14],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot depth"]
        },
        sizeIsPercentage: !1
      });
      let Ae = Re;
      if (Ee) {
        const Me = new be("fxaa", ee);
        Me.sourceTexture = Ae, Ae = Me.outputTexture, ee.addTask(Me)
      }
      if (Oe !== me || ue !== ie) {
        const Me = new ne("pass", ee);
        Me.sourceTexture = Ae, Me.targetTexture = ee.textureManager.createRenderTargetTexture("pass_output", {
          size: {
            width: Oe,
            height: ue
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
        }), Ae = Me.outputTexture, ee.addTask(Me)
      }
      const ae = le.FindMainObjectRenderer(ee);
      let oe = null;
      ae && (oe = ae.camera, ae.camera = Me), Ke.getCaps().parallelShaderCompile = void 0, await ee.buildAsync();
      const we = Ue ?? (ke.hasHistoryTextures ? 32 : 1);
      for (let de = 0; de < we; ++de) ee.execute();
      ee.pausedExecution = !0, Ke.getCaps().parallelShaderCompile = ve;
      for (let de = Ie; de < re.length; ++de) ee.tasks[de].dispose();
      ee.tasks.length = Ie, ae && oe && (ae.camera = oe);
      const Je = ee.textureManager.getTextureFromHandle(Ae);
      return Je.incrementReferences(), ke.resetBackBufferTextures(), await ee.buildAsync(), ee.pausedExecution = De, new Promise((ee => {
        Ke._readTexturePixels(Je, Oe, ue, -1, 0, null, !0, !1, 0, 0).then((async Me => {
          Je.dispose(), Se(Oe, ue, Me, ge ? void 0 : Me => ee(Me), Be, Ne, !0, void 0, Qe), ge && ee(null)
        }))
      }))
    }

    function Te(ee, Me, Pe) {
      let Be = 0,
        fe = 0,
        Ee = 0,
        Ne = 0;
      if ("object" === typeof Pe) {
        const Qe = Pe.precision ? Math.abs(Pe.precision) : 1;
        Pe.width && Pe.height ? (Be = Pe.height * Qe, fe = Pe.width * Qe) : Pe.width && !Pe.height ? (fe = Pe.width * Qe, Be = Math.round(fe / ee.getAspectRatio(Me))) : Pe.height && !Pe.width ? (Be = Pe.height * Qe, fe = Math.round(Be * ee.getAspectRatio(Me))) : (fe = Math.round(ee.getRenderWidth() * Qe), Be = Math.round(fe / ee.getAspectRatio(Me))), Pe.finalWidth && Pe.finalHeight ? (Ne = Pe.finalHeight, Ee = Pe.finalWidth) : Pe.finalWidth && !Pe.finalHeight ? (Ee = Pe.finalWidth, Ne = Math.round(Ee / ee.getAspectRatio(Me))) : Pe.finalHeight && !Pe.finalWidth ? (Ne = Pe.finalHeight, Ee = Math.round(Ne * ee.getAspectRatio(Me))) : (Ee = fe, Ne = Be)
      } else isNaN(Pe) || (Be = Pe, fe = Pe, Ee = Pe, Ne = Pe);
      return fe && (fe = Math.floor(fe)), Be && (Be = Math.floor(Be)), Ee && (Ee = Math.floor(Ee)), Ne && (Ne = Math.floor(Ne)), {
        height: 0 | Be,
        width: 0 | fe,
        finalWidth: 0 | Ee,
        finalHeight: 0 | Ne
      }
    }
    const xe = {
      CreateScreenshot: Ve,
      CreateScreenshotAsync: ye,
      CreateScreenshotWithResizeAsync: Le,
      CreateScreenshotUsingRenderTarget: Ce,
      CreateScreenshotUsingRenderTargetAsync: We,
      CreateScreenshotForFrameGraphAsync: Ye
    };
    let He = !1;

    function qe() {
      if (He) return;
      He = !0;
      ie.f.CreateScreenshot = Ve, ie.f.CreateScreenshotAsync = ye, ie.f.CreateScreenshotUsingRenderTarget = Ce, ie.f.CreateScreenshotUsingRenderTargetAsync = We
    }
    qe()
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);