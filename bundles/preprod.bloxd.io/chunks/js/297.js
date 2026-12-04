export const id = 297;
export const ids = [297, 298];
export const modules = {
  43708: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => rF,
      g: () => kF
    });
    var KF = IF(43459),
      sF = IF(43467),
      AF = IF(40071),
      uF = IF(40184),
      iF = IF(43715),
      bF = IF(43675),
      oF = IF(40111);
    let rF = (() => {
        var FF;
        let cF, IF, bF = iF.c,
          oF = [],
          rF = [],
          GF = [],
          kF = [];
        return FF = class extends bF {
          constructor(FF, cF, IF, sF) {
            super(FF, IF, sF), this.groundColor = (0, KF.h)(this, oF, new uF.d(0, 0, 0)), this.direction = ((0, KF.h)(this, rF), (0, KF.h)(this, GF, void 0)), (0, KF.h)(this, kF), this.direction = cF || AF.o.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(FF) {
            return this.direction = AF.o.Normalize(FF.subtract(AF.o.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(FF, cF) {
            const IF = AF.o.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", IF.x, IF.y, IF.z, 0, cF), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), cF), this
          }
          transferToNodeMaterialEffect(FF, cF) {
            const IF = AF.o.Normalize(this.direction);
            return FF.setFloat3(cF, IF.x, IF.y, IF.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = AF.e.Identity()), this._worldMatrix
          }
          getTypeID() {
            return iF.c.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(FF, cF) {
            FF["HEMILIGHT" + cF] = !0
          }
        }, (() => {
          const AF = "function" === typeof Symbol && Symbol.metadata ? Object.create(bF[Symbol.metadata] ?? null) : void 0;
          cF = [(0, sF.k)()], IF = [(0, sF.I)()], (0, KF.f)(null, null, cF, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: FF => "groundColor" in FF,
              get: FF => FF.groundColor,
              set: (FF, cF) => {
                FF.groundColor = cF
              }
            },
            metadata: AF
          }, oF, rF), (0, KF.f)(null, null, IF, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: FF => "direction" in FF,
              get: FF => FF.direction,
              set: (FF, cF) => {
                FF.direction = cF
              }
            },
            metadata: AF
          }, GF, kF), AF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: AF
          })
        })(), FF
      })(),
      GF = !1;

    function kF() {
      GF || (GF = !0, bF.c.AddNodeConstructor("Light_Type_3", ((FF, cF) => () => new rF(FF, AF.o.Zero(), cF))), (0, oF.i)("BABYLON.HemisphericLight", rF))
    }
  },
  40754: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF
    });
    var KF = IF(40762);
    class sF {
      static GetPlanes(FF) {
        const cF = [];
        for (let IF = 0; IF < 6; IF++) cF.push(new KF.d(0, 0, 0, 0));
        return sF.GetPlanesToRef(FF, cF), cF
      }
      static GetNearPlaneToRef(FF, cF) {
        const IF = FF.m;
        cF.normal.x = IF[3] + IF[2], cF.normal.y = IF[7] + IF[6], cF.normal.z = IF[11] + IF[10], cF.d = IF[15] + IF[14], cF.normalize()
      }
      static GetFarPlaneToRef(FF, cF) {
        const IF = FF.m;
        cF.normal.x = IF[3] - IF[2], cF.normal.y = IF[7] - IF[6], cF.normal.z = IF[11] - IF[10], cF.d = IF[15] - IF[14], cF.normalize()
      }
      static GetLeftPlaneToRef(FF, cF) {
        const IF = FF.m;
        cF.normal.x = IF[3] + IF[0], cF.normal.y = IF[7] + IF[4], cF.normal.z = IF[11] + IF[8], cF.d = IF[15] + IF[12], cF.normalize()
      }
      static GetRightPlaneToRef(FF, cF) {
        const IF = FF.m;
        cF.normal.x = IF[3] - IF[0], cF.normal.y = IF[7] - IF[4], cF.normal.z = IF[11] - IF[8], cF.d = IF[15] - IF[12], cF.normalize()
      }
      static GetTopPlaneToRef(FF, cF) {
        const IF = FF.m;
        cF.normal.x = IF[3] - IF[1], cF.normal.y = IF[7] - IF[5], cF.normal.z = IF[11] - IF[9], cF.d = IF[15] - IF[13], cF.normalize()
      }
      static GetBottomPlaneToRef(FF, cF) {
        const IF = FF.m;
        cF.normal.x = IF[3] + IF[1], cF.normal.y = IF[7] + IF[5], cF.normal.z = IF[11] + IF[9], cF.d = IF[15] + IF[13], cF.normalize()
      }
      static GetPlanesToRef(FF, cF) {
        sF.GetNearPlaneToRef(FF, cF[0]), sF.GetFarPlaneToRef(FF, cF[1]), sF.GetLeftPlaneToRef(FF, cF[2]), sF.GetRightPlaneToRef(FF, cF[3]), sF.GetTopPlaneToRef(FF, cF[4]), sF.GetBottomPlaneToRef(FF, cF[5])
      }
      static IsPointInFrustum(FF, cF) {
        for (let IF = 0; IF < 6; IF++)
          if (cF[IF].dotCoordinate(FF) < 0) return !1;
        return !0
      }
    }
  },
  40762: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF
    });
    var KF = IF(40071);
    class sF {
      constructor(FF, cF, IF, sF) {
        this.normal = new KF.o(FF, cF, IF), this.d = sF
      }
      fuF() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new sF(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let FF = this.normal.getHashCode();
        return FF = 397 * FF ^ this.d, FF
      }
      normalize() {
        const FF = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let cF = 0;
        return 0 !== FF && (cF = 1 / FF), this.normal.x *= cF, this.normal.y *= cF, this.normal.z *= cF, this.d *= cF, this
      }
      transform(FF) {
        const cF = sF._TmpMatrix;
        FF.invertToRef(cF);
        const IF = cF.m,
          KF = this.normal.x,
          AF = this.normal.y,
          uF = this.normal.z,
          iF = this.d,
          bF = KF * IF[0] + AF * IF[1] + uF * IF[2] + iF * IF[3],
          oF = KF * IF[4] + AF * IF[5] + uF * IF[6] + iF * IF[7],
          rF = KF * IF[8] + AF * IF[9] + uF * IF[10] + iF * IF[11],
          GF = KF * IF[12] + AF * IF[13] + uF * IF[14] + iF * IF[15];
        return new sF(bF, oF, rF, GF)
      }
      dotCoordinate(FF) {
        return this.normal.x * FF.x + this.normal.y * FF.y + this.normal.z * FF.z + this.d
      }
      copyFromPoints(FF, cF, IF) {
        const KF = cF.x - FF.x,
          sF = cF.y - FF.y,
          AF = cF.z - FF.z,
          uF = IF.x - FF.x,
          iF = IF.y - FF.y,
          bF = IF.z - FF.z,
          oF = sF * bF - AF * iF,
          rF = AF * uF - KF * bF,
          GF = KF * iF - sF * uF,
          kF = Math.sqrt(oF * oF + rF * rF + GF * GF);
        let QF;
        return QF = 0 !== kF ? 1 / kF : 0, this.normal.x = oF * QF, this.normal.y = rF * QF, this.normal.z = GF * QF, this.d = -(this.normal.x * FF.x + this.normal.y * FF.y + this.normal.z * FF.z), this
      }
      isFrontFacingTo(FF, cF) {
        return KF.o.Dot(this.normal, FF) <= cF
      }
      signedDistanceTo(FF) {
        return KF.o.Dot(FF, this.normal) + this.d
      }
      static FromArray(FF) {
        return new sF(FF[0], FF[1], FF[2], FF[3])
      }
      static FromPoints(FF, cF, IF) {
        const KF = new sF(0, 0, 0, 0);
        return KF.copyFromPoints(FF, cF, IF), KF
      }
      static FromPositionAndNormal(FF, cF) {
        const IF = new sF(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(FF, cF, IF)
      }
      static FromPositionAndNormalToRef(FF, cF, IF) {
        return IF.normal.vy(cF), IF.normal.normalize(), IF.d = -FF.dot(IF.normal), IF
      }
      static SignedDistanceToPlaneFromPositionAndNormal(FF, cF, IF) {
        const sF = -(cF.x * FF.x + cF.y * FF.y + cF.z * FF.z);
        return KF.o.Dot(IF, cF) + sF
      }
    }
    sF._TmpMatrix = KF.e.Identity()
  },
  41073: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => KF
    });
    class KF {
      constructor(FF, cF, IF, KF) {
        this.x = FF, this.y = cF, this.width = IF, this.height = KF
      }
      toGlobal(FF, cF) {
        return new KF(this.x * FF, this.y * cF, this.width * FF, this.height * cF)
      }
      toGlobalToRef(FF, cF, IF) {
        return IF.x = this.x * FF, IF.y = this.y * cF, IF.width = this.width * FF, IF.height = this.height * cF, this
      }
      clone() {
        return new KF(this.x, this.y, this.width, this.height)
      }
    }
  },
  41713: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF
    });
    var KF = IF(41720);
    const sF = (FF, cF, IF) => FF ? FF.getClassName && "Mesh" === FF.getClassName() ? null : !FF.getClassName || "SubMesh" !== FF.getClassName() && "PhysicsBody" !== FF.getClassName() ? FF.clone ? FF.clone() : Array.isArray(FF) ? FF.slice() : IF && "object" === typeof FF ? {
      ...FF
    } : null : FF.clone(cF) : null;
    class AF {
      static DeepCopy(FF, cF, IF, AF) {
        let uF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const iF = function(FF) {
          const cF = [];
          do {
            const IF = Object.getOwnPropertyNames(FF);
            for (const FF of IF) - 1 === cF.indexOf(FF) && cF.push(FF)
          } while (FF = Object.getPrototypeOf(FF));
          return cF
        }(FF);
        for (const oF of iF) {
          if ("_" === oF[0] && (!AF || -1 === AF.indexOf(oF))) continue;
          if (oF.endsWith("Observable")) continue;
          if (IF && -1 !== IF.indexOf(oF)) continue;
          const iF = FF[oF],
            rF = typeof iF;
          if ("function" !== rF) try {
            if ("object" === rF)
              if (iF instanceof Uint8Array) cF[oF] = Uint8Array.from(iF);
              else if (iF instanceof Array) {
              if (cF[oF] = [], iF.length > 0)
                if ("object" == typeof iF[0])
                  for (let FF = 0; FF < iF.length; FF++) {
                    const IF = sF(iF[FF], cF, uF); - 1 === cF[oF].indexOf(IF) && cF[oF].push(IF)
                  } else cF[oF] = iF.slice(0)
            } else cF[oF] = sF(iF, cF, uF);
            else cF[oF] = iF
          } catch (bF) {
            KF.e.Warn(bF.message)
          }
        }
      }
    }
  },
  40896: (FF, cF, IF) => {
    function KF() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (FF => {
        const cF = 16 * Math.random() | 0;
        return ("x" === FF ? cF : 3 & cF | 8).toString(16)
      }))
    }
    IF.d(cF, {
      c: () => KF
    })
  },
  41720: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => KF
    });
    class KF {
      static _CheckLimit(FF, cF) {
        let IF = KF._LogLimitOutputs[FF];
        return IF ? IF.current++ : (IF = {
          limit: cF,
          current: 1
        }, KF._LogLimitOutputs[FF] = IF), IF.current <= IF.limit
      }
      static _GenerateLimitMessage(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const IF = KF._LogLimitOutputs[FF];
        if (!IF || !KF.MessageLimitReached) return;
        const sF = this._Levels[cF];
        IF.current === IF.limit && KF[sF.name](KF.MessageLimitReached.replace(/%LIMIT%/g, "" + IF.limit).replace(/%TYPE%/g, sF.name ?? ""))
      }
      static _AddLogEntry(FF) {
        KF._LogCache = FF + KF._LogCache, KF.OnNewCacheEntry && KF.OnNewCacheEntry(FF)
      }
      static _FormatMessage(FF) {
        const cF = FF => FF < 10 ? "0" + FF : "" + FF,
          IF = new Date;
        return "[" + cF(IF.getHours()) + ":" + cF(IF.getMinutes()) + ":" + cF(IF.getSeconds()) + "]: " + FF
      }
      static _LogDisabled(FF, cF) {}
      static _LogEnabled() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          cF = arguments.length > 1 ? arguments[1] : void 0,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        const sF = Array.isArray(cF) ? cF[0] : cF;
        if (void 0 !== IF && !KF._CheckLimit(sF, IF)) return;
        const AF = KF._FormatMessage(sF),
          uF = this._Levels[FF],
          iF = Array.isArray(cF) ? cF.slice(1) : [];
        uF.logFunc && uF.logFunc("BJS - " + AF, ...iF);
        const bF = `<div style='color:${uF.color}'>${AF}</div><br>`;
        KF._AddLogEntry(bF), KF._GenerateLimitMessage(sF, FF)
      }
      static get LogCache() {
        return KF._LogCache
      }
      static ClearLogCache() {
        KF._LogCache = "", KF._LogLimitOutputs = {}, KF.errorsCount = 0
      }
      static set LogLevels(FF) {
        KF.Log = KF._LogDisabled, KF.Warn = KF._LogDisabled, KF.Error = KF._LogDisabled;
        const cF = [KF.MessageLogLevel, KF.WarningLogLevel, KF.ErrorLogLevel];
        for (const IF of cF)
          if ((FF & IF) === IF) {
            const FF = this._Levels[IF];
            KF[FF.name] = KF._LogEnabled.bind(KF, IF)
          }
      }
    }
    KF.NoneLogLevel = 0, KF.MessageLogLevel = 1, KF.WarningLogLevel = 2, KF.ErrorLogLevel = 4, KF.AllLogLevel = 7, KF.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", KF._LogCache = "", KF._LogLimitOutputs = {}, KF._Levels = [{}, {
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
    }], KF.errorsCount = 0, KF.Log = KF._LogEnabled.bind(KF, KF.MessageLogLevel), KF.Warn = KF._LogEnabled.bind(KF, KF.WarningLogLevel), KF.Error = KF._LogEnabled.bind(KF, KF.ErrorLogLevel)
  },
  67020: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      CreateScreenshot: () => XF,
      CreateScreenshotAsync: () => yF,
      CreateScreenshotForFrameGraphAsync: () => UF,
      CreateScreenshotUsingRenderTarget: () => HF,
      CreateScreenshotUsingRenderTargetAsync: () => OF,
      CreateScreenshotWithResizeAsync: () => lF,
      RegisterScreenshotTools: () => ZF,
      ScreenshotTools: () => mF
    });
    var KF = IF(43929),
      sF = IF(56646),
      AF = IF(56626),
      uF = IF(43481),
      iF = IF(56629),
      bF = IF(40093),
      oF = IF(40071);
    class rF extends iF.h {
      static _GetDefines(FF) {
        if (!FF) return null;
        return FF.extractDriverInfo().toLowerCase().indexOf("mali") > -1 ? "#define MALI 1\n" : null
      }
      _gatherImports(FF, cF) {
        FF ? (this._webGPUReady = !0, cF.push(Promise.all([IF.e(727).then((() => IF(67291))), IF.e(728).then((() => IF(67296)))]))) : cF.push(Promise.all([IF.e(729).then((() => IF(67298))), IF.e(730).then((() => IF(67301)))]))
      }
      constructor(FF) {
        const cF = {
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: FF,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || bF.e.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          vertexShader: rF.VertexUrl,
          fragmentShader: rF.FragmentUrl,
          uniforms: rF.Uniforms
        };
        super({
          ...cF,
          defines: rF._GetDefines(cF.engine)
        }), this.texelSize = new oF.n(0, 0)
      }
      bind() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        super.bind(FF), this._drawWrapper.effect.setFloat2("texelSize", this.texelSize.x, this.texelSize.y)
      }
    }
    rF.VertexUrl = "fxaa", rF.FragmentUrl = "fxaa", rF.Uniforms = ["texelSize"];
    class GF extends AF.c {
      getClassName() {
        return "FxaaPostProcess"
      }
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          sF = arguments.length > 3 ? arguments[3] : void 0,
          AF = arguments.length > 4 ? arguments[4] : void 0,
          uF = arguments.length > 5 ? arguments[5] : void 0,
          iF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const bF = {
          uniforms: rF.Uniforms,
          size: "number" === typeof cF ? cF : void 0,
          camera: IF,
          samplingMode: sF || KF.e.BILINEAR_SAMPLINGMODE,
          engine: AF,
          reusable: uF,
          textureType: iF,
          ...cF
        };
        super(FF, rF.FragmentUrl, {
          effectWrapper: "number" !== typeof cF && cF.effectWrapper ? void 0 : new rF(FF, AF, bF),
          ...bF
        }), this.onApplyObservable.add((FF => {
          this._effectWrapper.texelSize = this.texelSize
        }))
      }
      static _Parse(FF, cF, IF, KF) {
        return uF.b.Parse((() => new GF(FF.name, FF.options, cF, FF.renderTargetSamplingMode, IF.gY(), FF.reusable)), FF, IF, KF)
      }
    }
    var kF = IF(41720),
      QF = IF(43558),
      YF = IF(56655),
      zF = IF(56637),
      BF = IF(43358);
    const JF = 0;
    class SF {
      constructor(FF, cF, IF) {
        this.name = FF, this._parentTask = cF, this._context = IF, this.disabled = !1
      }
      setInitializeFunc(FF) {
        this._initFunc = FF
      }
      setExecuteFunc(FF) {
        this._executeFunc = FF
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
    class VF extends SF {
      static IsObjectListPass(FF) {
        return void 0 !== FF.setObjectList
      }
      get objectList() {
        return this._objectList
      }
      setObjectList(FF) {
        this._objectList = FF
      }
      constructor(FF, cF, IF, KF) {
        super(FF, cF, IF), this._engine = KF
      }
      _isValid() {
        const FF = super._isValid();
        return FF || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
      }
    }
    class tF extends SF {
      static IsRenderPass(FF) {
        return void 0 !== FF.setRenderTarget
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
      constructor(FF, cF, IF, KF) {
        super(FF, cF, IF), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = KF
      }
      setRenderTarget(FF) {
        this._renderTarget = FF
      }
      setRenderTargetDepth(FF) {
        this._renderTargetDepth = FF
      }
      addDependencies(FF) {
        if (void 0 !== FF)
          if (Array.isArray(FF))
            for (const cF of FF) this._dependencies.add(cF);
          else this._dependencies.add(FF)
      }
      collectDependencies(FF) {
        const cF = this._dependencies.keys();
        for (let IF = cF.next(); !0 !== IF.done; IF = cF.next()) FF.add(IF.value);
        if (void 0 !== this._renderTarget)
          if (Array.isArray(this._renderTarget))
            for (const IF of this._renderTarget) void 0 !== IF && FF.add(IF);
          else FF.add(this._renderTarget);
        void 0 !== this._renderTargetDepth && FF.add(this._renderTargetDepth)
      }
      setOutputLayerAndFaceIndices(FF) {
        const cF = this.frameGraphRenderTarget.renderTargetWrapper;
        if (cF)
          for (const IF of FF) cF.setLayerAndFaceIndex(IF.targetIndex, IF.layerIndex, IF.faceIndex)
      }
      _initialize() {
        this._frameGraphRenderTarget = this._context.createRenderTarget(this.name, this._renderTarget, this._renderTargetDepth, this.depthReadOnly, this.stencilReadOnly), super._initialize()
      }
      _execute() {
        this._context.bindRenderTarget(this._frameGraphRenderTarget), super._execute(), this._context.restoreDefaultFramebuffer()
      }
      _isValid() {
        const FF = super._isValid();
        return FF || (void 0 !== this._renderTarget || void 0 !== this.renderTargetDepth ? null : "Render target and render target depth cannot both be undefined.")
      }
      _dispose() {
        this._frameGraphRenderTarget?.dispose()
      }
    }
    var RF = IF(40097);
    class pF {
      get name() {
        return this._name
      }
      set name(FF) {
        this._name = FF
      }
      get disabled() {
        return this._disabled
      }
      set disabled(FF) {
        this._disabled = FF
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
      constructor(FF, cF) {
        this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new RF.c, this.onBeforeTaskExecute = new RF.c, this.onAfterTaskExecute = new RF.c, this.name = FF, this._frameGraph = cF, this._reset()
      }
      _reset() {
        for (const FF of this._passes) FF._dispose();
        for (const FF of this._passesDisabled) FF._dispose();
        this._passes.length = 0, this._passesDisabled.length = 0
      }
      _addPass(FF, cF) {
        cF ? this._passesDisabled.push(FF) : this._passes.push(FF)
      }
      _checkTask() {
        let FF, cF = null,
          IF = null;
        for (const iF of this._passes) {
          const KF = iF._isValid();
          if (KF) throw new Error(`Pass "${iF.name}" is not valid. ${KF}`);
          if (tF.IsRenderPass(iF)) {
            const FF = Array.isArray(iF.renderTarget) ? iF.renderTarget : [iF.renderTarget];
            cF = [];
            for (const IF of FF) void 0 !== IF && cF.push(this._frameGraph.textureManager.getTextureFromHandle(IF));
            IF = void 0 !== iF.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(iF.renderTargetDepth) : null
          } else VF.IsObjectListPass(iF) && (FF = iF.objectList)
        }
        let KF, sF = null,
          AF = [],
          uF = null;
        for (const iF of this._passesDisabled) {
          const FF = iF._isValid();
          if (FF) throw new Error(`Pass "${iF.name}" is not valid. ${FF}`);
          if (tF.IsRenderPass(iF)) {
            const FF = Array.isArray(iF.renderTarget) ? iF.renderTarget : [iF.renderTarget];
            sF = [];
            for (const cF of FF) void 0 !== cF && sF.push(this._frameGraph.textureManager.getTextureFromHandle(cF));
            AF = FF, uF = void 0 !== iF.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(iF.renderTargetDepth) : null
          } else VF.IsObjectListPass(iF) && (KF = iF.objectList)
        }
        if (this._passesDisabled.length > 0) {
          if (!this._checkSameRenderTarget(cF, sF)) {
            let FF = !0;
            for (const cF of AF)
              if (void 0 !== cF && !this._frameGraph.textureManager.isHistoryTexture(cF)) {
                FF = !1;
                break
              } if (!FF) throw new Error(`The output texture of the task "${this.name}" is different when it is enabled or disabled.`)
          }
          if (IF !== uF && null !== uF) throw new Error(`The output depth texture of the task "${this.name}" is different when it is enabled or disabled.`);
          if (FF !== KF && null !== KF) throw new Error(`The output object list of the task "${this.name}" is different when it is enabled or disabled.`)
        }
      }
      _execute() {
        const FF = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
        this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const cF of FF) cF._execute()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
        this.onAfterTaskExecute.notifyObservers(this)
      }
      _initializePasses() {
        this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const FF of this._passes) FF._initialize();
          for (const FF of this._passesDisabled) FF._initialize()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
      }
      _checkSameRenderTarget(FF, cF) {
        if (null === FF || null === cF) return FF === cF;
        if (FF.length !== cF.length) return !1;
        for (let IF = 0; IF < FF.length; IF++)
          if (FF[IF] !== cF[IF]) return !1;
        return !0
      }
    }
    class fF extends pF {
      get alphaMode() {
        return this.postProcess.alphaMode
      }
      set alphaMode(FF) {
        this.postProcess.alphaMode = FF
      }
      get drawWrapper() {
        return this._postProcessDrawWrapper
      }
      constructor(FF, cF, IF) {
        super(FF, cF), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = IF, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture = this._frameGraph.textureManager.createDanglingHandle(), this.outputDepthAttachmentTexture = this._frameGraph.textureManager.createDanglingHandle()
      }
      isReady() {
        return this.postProcess.isReady()
      }
      getClassName() {
        return "FrameGraphPostProcessTask"
      }
      record() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          cF = arguments.length > 1 ? arguments[1] : void 0,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
        const KF = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
        if (KF && (KF.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, KF), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentTexture, this.depthAttachmentTexture), KF) {
          const FF = this._frameGraph.textureManager.getTextureAbsoluteDimensions(KF);
          this._sourceWidth = FF.width, this._sourceHeight = FF.height
        }
        const sF = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
        this._outputWidth = sF.size.width, this._outputHeight = sF.size.height;
        const AF = this._frameGraph.addRenderPass(this.name);
        if (AF.depthReadOnly = this.depthReadOnly, AF.stencilReadOnly = this.stencilReadOnly, AF.addDependencies(this.sourceTexture), AF.setRenderTarget(this.outputTexture), AF.setRenderTargetDepth(this.depthAttachmentTexture), AF.setExecuteFunc((FF => {
            FF.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && FF.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), cF?.(FF), this.viewport && FF.setViewport(this.viewport), FF.applyFullScreenEffect(this._postProcessDrawWrapper, (() => {
              void 0 !== this.sourceTexture && FF.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), IF?.(FF), this.postProcess.bind()
            }), this.stencilState, this.disableColorWrite, this.drawBackFace, this.depthTest, void 0 !== this.viewport), FF.restoreDefaultFramebuffer(), FF.popDebugGroup()
          })), !FF) {
          const FF = this._frameGraph.addRenderPass(this.name + "_disabled", !0);
          FF.depthReadOnly = this.depthReadOnly, FF.stencilReadOnly = this.stencilReadOnly, FF.addDependencies(this.sourceTexture), FF.setRenderTarget(this.outputTexture), FF.setRenderTargetDepth(this.depthAttachmentTexture), FF.setExecuteFunc((FF => {
            void 0 !== this.sourceTexture && 0 === this.alphaMode && (this.viewport && FF.setViewport(this.viewport), FF.copyTexture(this.sourceTexture, void 0, void 0 !== this.viewport))
          }))
        }
        return AF
      }
      dispose() {
        this.postProcess.dispose(), super.dispose()
      }
    }
    class MF extends fF {
      constructor(FF, cF, IF) {
        super(FF, cF, IF || new rF(FF, cF.engine))
      }
      getClassName() {
        return "FrameGraphFXAATask"
      }
      record() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          cF = arguments.length > 1 ? arguments[1] : void 0,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        const KF = super.record(FF, cF, IF);
        return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, KF
      }
    }
    var eF = IF(56650);
    class DF extends fF {
      constructor(FF, cF, IF) {
        super(FF, cF, IF || new eF.e(FF, cF.engine))
      }
      getClassName() {
        return "FrameGraphPassTask"
      }
    }
    var LF = IF(43549),
      CF = IF(43623),
      xF = IF(43589),
      aF = IF(43708),
      qF = IF(40184);
    class PF {
      getRenderCamera(FF) {
        if (this._renderCamera) return this._renderCamera;
        {
          let cF;
          return cF = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, FF && cF && cF.isRigCamera ? cF.rigParent : cF
        }
      }
      setRenderCamera(FF) {
        this._renderCamera = FF
      }
      _getSharedGizmoLight() {
        return this._sharedGizmoLight || (this._sharedGizmoLight = new aF.e("shared gizmo light", new oF.o(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = qF.d.Gray()), this._sharedGizmoLight
      }
      static get DefaultUtilityLayer() {
        return null == PF._DefaultUtilityLayer ? PF._CreateDefaultUtilityLayerFromScene(bF.e.LastCreatedScene) : PF._DefaultUtilityLayer
      }
      static _CreateDefaultUtilityLayerFromScene(FF) {
        return PF._DefaultUtilityLayer = new PF(FF), PF._DefaultUtilityLayer.originalScene.Iw.addOnce((() => {
          PF._DefaultUtilityLayer = null
        })), PF._DefaultUtilityLayer
      }
      static get DefaultKeepDepthUtilityLayer() {
        return null == PF._DefaultKeepDepthUtilityLayer ? PF._CreateDefaultKeepUtilityLayerFromScene(bF.e.LastCreatedScene) : PF._DefaultKeepDepthUtilityLayer
      }
      static _CreateDefaultKeepUtilityLayerFromScene(FF) {
        return PF._DefaultKeepDepthUtilityLayer = new PF(FF), PF._DefaultKeepDepthUtilityLayer.utilityLayerScene.autoClearDepthAndStencil = !1, PF._DefaultKeepDepthUtilityLayer.originalScene.Iw.addOnce((() => {
          PF._DefaultKeepDepthUtilityLayer = null
        })), PF._DefaultKeepDepthUtilityLayer
      }
      constructor(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.originalScene = FF, this.handleEvents = cF, this._pointerCaptures = {}, this._lastPointerEvents = {}, this._sharedGizmoLight = null, this._renderCamera = null, this.pickUtilitySceneFirst = !0, this.shouldRender = !0, this.onlyCheckPointerDownEvents = !0, this.processAllEvents = !1, this.pickingEnabled = !0, this.onPointerOutObservable = new RF.c, this.utilityLayerScene = new LF.g(FF.gY(), {
          virtual: !0,
          useFloatingOrigin: FF.floatingOriginMode
        }), this.utilityLayerScene.useRightHandedSystem = FF.useRightHandedSystem, this.utilityLayerScene._allowPostProcessClearColor = !1, this.utilityLayerScene.postProcessesEnabled = !1, this.utilityLayerScene.detachControl(), cF && (this._originalPointerObserver = FF.onPrePointerObservable.add((cF => {
          if (!this.utilityLayerScene.activeCamera) return;
          if (!this.pickingEnabled) return;
          if (!this.processAllEvents && cF.type !== CF.d.POINTERMOVE && cF.type !== CF.d.POINTERUP && cF.type !== CF.d.POINTERDOWN && cF.type !== CF.d.POINTERDOUBLETAP) return;
          this.utilityLayerScene.pointerX = FF.pointerX, this.utilityLayerScene.pointerY = FF.pointerY;
          const IF = cF.event;
          if (FF.isPointerCaptured(IF.pointerId)) return void(this._pointerCaptures[IF.pointerId] = !1);
          const KF = IF => {
              let KF;
              if (cF.nearInteractionPickingInfo) KF = cF.nearInteractionPickingInfo.pickedMesh.vN() == IF ? cF.nearInteractionPickingInfo : new xF.e;
              else if (IF !== this.utilityLayerScene && cF.originalPickingInfo) KF = cF.originalPickingInfo;
              else {
                let sF = null;
                this._renderCamera && (sF = IF._activeCamera, IF._activeCamera = this._renderCamera, cF.ray = null), KF = cF.ray ? IF.pickWithRay(cF.ray) : IF.qQ(FF.pointerX, FF.pointerY), sF && (IF._activeCamera = sF)
              }
              return KF
            },
            sF = KF(this.utilityLayerScene);
          if (!cF.ray && sF && (cF.ray = sF.ray), cF.originalPickingInfo?.aimTransform && sF && (sF.aimTransform = cF.originalPickingInfo.aimTransform, sF.gripTransform = cF.originalPickingInfo.gripTransform), this.utilityLayerScene.onPrePointerObservable.notifyObservers(cF), this.onlyCheckPointerDownEvents && cF.type != CF.d.POINTERDOWN) return cF.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new CF.i(cF.type, cF.event, sF), cF.type), void(cF.type === CF.d.POINTERUP && this._pointerCaptures[IF.pointerId] && (this._pointerCaptures[IF.pointerId] = !1));
          if (this.utilityLayerScene.autoClearDepthAndStencil || this.pickUtilitySceneFirst) sF && sF.hit && (cF.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new CF.i(cF.type, cF.event, sF), cF.type), cF.skipOnPointerObservable = !0);
          else {
            const IF = KF(FF),
              AF = cF.event;
            IF && sF && (0 === sF.distance && IF.pickedMesh ? this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(IF.pickedMesh) ? (this._notifyObservers(cF, IF, AF), cF.skipOnPointerObservable = !0) : cF.type === CF.d.POINTERDOWN ? (this._pointerCaptures[AF.pointerId] = !0, this._notifyObservers(cF, IF, AF)) : cF.type !== CF.d.POINTERMOVE && cF.type !== CF.d.POINTERUP || (this._lastPointerEvents[AF.pointerId] && (this.onPointerOutObservable.notifyObservers(AF.pointerId), delete this._lastPointerEvents[AF.pointerId]), this._notifyObservers(cF, IF, AF)) : !this._pointerCaptures[AF.pointerId] && (sF.distance < IF.distance || 0 === IF.distance) ? (this._notifyObservers(cF, sF, AF), cF.skipOnPointerObservable || (cF.skipOnPointerObservable = sF.distance > 0)) : !this._pointerCaptures[AF.pointerId] && sF.distance >= IF.distance && (this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(IF.pickedMesh) ? (this._notifyObservers(cF, IF, AF), cF.skipOnPointerObservable = !0) : (cF.type !== CF.d.POINTERMOVE && cF.type !== CF.d.POINTERUP || this._lastPointerEvents[AF.pointerId] && (this.onPointerOutObservable.notifyObservers(AF.pointerId), delete this._lastPointerEvents[AF.pointerId]), this._notifyObservers(cF, sF, AF))), cF.type === CF.d.POINTERUP && this._pointerCaptures[AF.pointerId] && (this._pointerCaptures[AF.pointerId] = !1))
          }
        })), this._originalPointerObserver && FF.onPrePointerObservable.makeObserverTopPriority(this._originalPointerObserver)), this.utilityLayerScene.autoClear = !1, IF || (this._afterRenderObserver = this.originalScene.onAfterRenderCameraObservable.add((FF => {
          this.shouldRender && FF == this.getRenderCamera() && this.render()
        }))), this._sceneDisposeObserver = this.originalScene.Iw.add((() => {
          this.dispose()
        })), this._updateCamera()
      }
      _notifyObservers(FF, cF, IF) {
        FF.skipOnPointerObservable || (this.utilityLayerScene.onPointerObservable.notifyObservers(new CF.i(FF.type, FF.event, cF), FF.type), this._lastPointerEvents[IF.pointerId] = !0)
      }
      render() {
        if (this._updateCamera(), this.utilityLayerScene.activeCamera) {
          const FF = this.utilityLayerScene.activeCamera.vN(),
            cF = this.utilityLayerScene.activeCamera;
          cF._scene = this.utilityLayerScene, cF.leftCamera && (cF.leftCamera._scene = this.utilityLayerScene), cF.rightCamera && (cF.rightCamera._scene = this.utilityLayerScene), this.utilityLayerScene.render(!1), cF._scene = FF, cF.leftCamera && (cF.leftCamera._scene = FF), cF.rightCamera && (cF.rightCamera._scene = FF)
        }
      }
      dispose() {
        this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.Iw.remove(this._sceneDisposeObserver), this._originalPointerObserver && this.originalScene.onPrePointerObservable.remove(this._originalPointerObserver), this.utilityLayerScene.dispose()
      }
      _updateCamera() {
        this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
      }
    }
    PF._DefaultUtilityLayer = null, PF._DefaultKeepDepthUtilityLayer = null;
    const TF = {
      FindMainCamera: function(FF) {
        return FF.findMainCamera()
      },
      FindMainObjectRenderer: function(FF) {
        return FF.findMainObjectRenderer()
      },
      CreateUtilityLayerRenderer: function(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const IF = FF.bB,
          KF = new PF(IF, cF, !0);
        KF.utilityLayerScene.activeCamera = IF.activeCamera;
        let sF = TF.FindMainCamera(IF.frameGraph);
        !sF && IF.cameras.length > 0 && (sF = IF.cameras[0]), sF && (KF.setRenderCamera(sF), KF.utilityLayerScene.activeCamera = sF);
        const AF = IF.onAfterRenderObservable.add((() => {
          KF.render()
        }));
        return KF.utilityLayerScene.Iw.addOnce((() => {
          IF.onAfterRenderObservable.remove(AF)
        })), KF
      }
    };
    let dF = null;

    function XF(FF, cF, IF, KF) {
      let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        AF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        uF = arguments.length > 6 ? arguments[6] : void 0,
        iF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        bF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
      const {
        height: oF,
        width: rF
      } = hF(FF, cF, IF);
      if (!oF || !rF) return void kF.e.Error("Invalid 'size' parameter !");
      const GF = cF.vN();
      let YF = GF.activeCamera !== cF;
      if (GF.frameGraph) {
        const FF = TF.FindMainObjectRenderer(GF.frameGraph);
        FF && (YF = FF.camera !== cF)
      }
      YF ? HF(FF, cF, IF, (FF => {
        if (AF) {
          const cF = new Blob([FF]);
          QF.l.DownloadBlob(cF), KF && KF("")
        } else KF && KF(FF)
      }), sF, 1, FF.getCreationOptions().antialias, void 0, void 0, void 0, void 0, uF) : FF.onEndFrameObservable.addOnce((() => {
        dF || (dF = document.createElement("canvas")), dF.width = rF, dF.height = oF;
        const cF = dF.getContext("2d"),
          IF = FF.getRenderingCanvas();
        if (!cF || !IF) return void kF.e.Error("Failed to create screenshot. Rendering context or rendering canvas is not available.");
        const YF = IF.width,
          zF = IF.height,
          BF = dF.width,
          JF = dF.height,
          SF = BF / YF,
          VF = JF / zF,
          tF = iF ? Math.max(SF, VF) : Math.min(SF, VF),
          RF = YF * tF,
          pF = zF * tF,
          fF = (BF - RF) / 2,
          MF = (JF - pF) / 2;
        cF.save(), cF.fillStyle = bF ? GF.clearColor.toHexString() : "rgba(0, 0, 0, 0)", cF.fillRect(0, 0, rF, oF), cF.restore(), cF.drawImage(IF, 0, 0, YF, zF, fF, MF, RF, pF), AF ? (QF.l.EncodeScreenshotCanvasData(dF, void 0, sF, void 0, uF), KF && KF("")) : QF.l.EncodeScreenshotCanvasData(dF, KF, sF, void 0, uF)
      }))
    }
    async function yF(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        sF = arguments.length > 4 ? arguments[4] : void 0,
        AF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        uF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        iF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      return await new Promise(((bF, oF) => {
        XF(FF, cF, IF, (FF => {
          "undefined" !== typeof FF ? bF(FF) : oF(new Error("Data is undefined"))
        }), KF, iF, sF, AF, uF)
      }))
    }
    async function lF(FF, cF, IF, KF) {
      let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        AF = arguments.length > 5 ? arguments[5] : void 0,
        uF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return await new Promise((iF => {
        XF(FF, cF, {
          width: IF,
          height: KF
        }, (() => {
          iF()
        }), sF, !0, AF, uF)
      }))
    }

    function HF(FF, cF, AF, uF) {
      let iF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        bF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
        oF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        rF = arguments.length > 7 ? arguments[7] : void 0,
        QF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        JF = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        SF = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
        VF = arguments.length > 11 ? arguments[11] : void 0,
        tF = arguments.length > 12 ? arguments[12] : void 0,
        RF = arguments.length > 13 ? arguments[13] : void 0,
        pF = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
        fF = arguments.length > 15 ? arguments[15] : void 0;
      const MF = cF.vN();
      if (MF.frameGraph) return void UF(MF.frameGraph, cF, AF, iF, bF, oF, rF, VF, RF, !uF).then((FF => {
        uF && uF(FF)
      }));
      const {
        height: eF,
        width: DF,
        finalWidth: LF,
        finalHeight: CF
      } = hF(FF, cF, AF), xF = {
        width: DF,
        height: eF
      };
      if (!eF || !DF) return void kF.e.Error("Invalid 'size' parameter !");
      FF.skipFrameRender = !0;
      const aF = FF.getRenderWidth,
        qF = FF.getRenderHeight;
      FF.getRenderWidth = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && FF._currentRenderTarget ? FF._currentRenderTarget.width : DF
      }, FF.getRenderHeight = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && FF._currentRenderTarget ? FF._currentRenderTarget.height : eF
      }, FF.onResizeObservable.hasObservers() && FF.onResizeObservable.notifyObservers(FF);
      const PF = new sF.e("screenShot", xF, MF, !1, !1, 0, !1, KF.e.BILINEAR_SAMPLINGMODE, void 0, JF, void 0, void 0, void 0, bF);
      PF.renderList = MF.meshes.slice(), PF.samples = bF, PF.renderSprites = QF, PF.activeCamera = cF, PF.forceLayerMaskCheck = SF, tF?.(PF);
      const TF = RF || YF.DumpData,
        dF = () => {
          MF.incrementRenderId(), MF.resetCachedMaterial(), (0, BF.c)((() => PF.isReadyForRendering() && cF.isReady(!0)), (() => {
            FF.onEndFrameObservable.addOnce((() => {
              LF === DF && CF === eF ? PF.readPixels(void 0, void 0, void 0, !1).then((FF => {
                TF(DF, eF, FF, uF, iF, rF, !0, void 0, VF), PF.dispose()
              })) : (FF.isWebGPU ? IF.e(723).then((() => IF(67257))) : IF.e(724).then((() => IF(67263)))).then((async () => await (0, zF.c)("pass", PF.getInternalTexture(), MF, void 0, void 0, void 0, LF, CF).then((cF => {
                FF._readTexturePixels(cF, LF, CF, -1, 0, null, !0, !1, 0, 0).then((FF => {
                  TF(LF, CF, FF, uF, iF, rF, !0, void 0, VF), cF.dispose()
                }))
              }))))
            })), MF.incrementRenderId(), MF.resetCachedMaterial();
            const KF = MF.activeCamera,
              sF = MF.activeCameras,
              AF = cF.outputRenderTarget,
              bF = MF.spritesEnabled;
            MF.activeCamera = cF, MF.activeCameras = null, cF.outputRenderTarget = PF, MF.spritesEnabled = QF;
            const oF = MF.meshes;
            MF.meshes = PF.renderList || MF.meshes;
            try {
              MF.render()
            } finally {
              MF.activeCamera = KF, MF.activeCameras = sF, cF.outputRenderTarget = AF, MF.spritesEnabled = bF, MF.meshes = oF, FF.getRenderWidth = aF, FF.getRenderHeight = qF, FF.onResizeObservable.hasObservers() && FF.onResizeObservable.notifyObservers(FF), cF.getProjectionMatrix(!0), FF.skipFrameRender = !1
            }
          }), (() => {
            FF.skipFrameRender = !1, FF.getRenderWidth = aF, FF.getRenderHeight = qF, fF?.()
          }), void 0, pF)
        };
      if (oF) {
        const FF = new GF("antialiasing", 1, MF.activeCamera);
        PF.addPostProcess(FF), FF.autoClear = !0, FF.onEffectCreatedObservable.addOnce((FF => {
          FF.isReady() ? dF() : FF.onCompiled = () => {
            dF()
          }
        }))
      } else dF()
    }
    async function OF(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        AF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        uF = arguments.length > 6 ? arguments[6] : void 0,
        iF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        bF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        oF = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
        rF = arguments.length > 10 ? arguments[10] : void 0,
        GF = arguments.length > 11 ? arguments[11] : void 0,
        kF = arguments.length > 12 ? arguments[12] : void 0;
      return await new Promise(((QF, YF) => {
        HF(FF, cF, IF, (FF => {
          "undefined" !== typeof FF ? QF(FF) : YF(new Error("Data is undefined"))
        }), KF, sF, AF, uF, iF, bF, oF, rF, GF, kF)
      }))
    }
    async function UF(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        AF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        uF = arguments.length > 6 ? arguments[6] : void 0,
        iF = arguments.length > 7 ? arguments[7] : void 0,
        bF = arguments.length > 8 ? arguments[8] : void 0,
        oF = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        rF = arguments.length > 10 ? arguments[10] : void 0;
      const GF = FF.engine,
        kF = FF.textureManager,
        {
          height: QF,
          width: zF,
          finalWidth: BF,
          finalHeight: SF
        } = hF(GF, cF, IF),
        VF = {
          width: zF,
          height: QF
        },
        tF = bF || YF.DumpData,
        RF = FF.tasks,
        pF = RF.length,
        fF = FF.pausedExecution,
        eF = GF.getCaps().parallelShaderCompile;
      kF.setBackBufferTextures(0, 0, {
        size: VF,
        options: {
          createMipMaps: !1,
          samples: sF,
          types: [0],
          formats: [5],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot color"]
        },
        sizeIsPercentage: !1
      }, {
        size: VF,
        options: {
          createMipMaps: !1,
          samples: sF,
          types: [0],
          formats: [GF.isStencilEnable ? 13 : 14],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot depth"]
        },
        sizeIsPercentage: !1
      });
      let LF = JF;
      if (AF) {
        const cF = new MF("fxaa", FF);
        cF.sourceTexture = LF, LF = cF.outputTexture, FF.addTask(cF)
      }
      if (BF !== zF || SF !== QF) {
        const cF = new DF("pass", FF);
        cF.sourceTexture = LF, cF.targetTexture = FF.textureManager.createRenderTargetTexture("pass_output", {
          size: {
            width: BF,
            height: SF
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
        }), LF = cF.outputTexture, FF.addTask(cF)
      }
      const CF = TF.FindMainObjectRenderer(FF);
      let xF = null;
      CF && (xF = CF.camera, CF.camera = cF), GF.getCaps().parallelShaderCompile = void 0, await FF.buildAsync();
      const aF = rF ?? (kF.hasHistoryTextures ? 32 : 1);
      for (let YF = 0; YF < aF; ++YF) FF.execute();
      FF.pausedExecution = !0, GF.getCaps().parallelShaderCompile = eF;
      for (let YF = pF; YF < RF.length; ++YF) FF.tasks[YF].dispose();
      FF.tasks.length = pF, CF && xF && (CF.camera = xF);
      const qF = FF.textureManager.getTextureFromHandle(LF);
      return qF.incrementReferences(), kF.resetBackBufferTextures(), await FF.buildAsync(), FF.pausedExecution = fF, new Promise((FF => {
        GF._readTexturePixels(qF, BF, SF, -1, 0, null, !0, !1, 0, 0).then((async cF => {
          qF.dispose(), tF(BF, SF, cF, oF ? void 0 : cF => FF(cF), KF, uF, !0, void 0, iF), oF && FF(null)
        }))
      }))
    }

    function hF(FF, cF, IF) {
      let KF = 0,
        sF = 0,
        AF = 0,
        uF = 0;
      if ("object" === typeof IF) {
        const iF = IF.precision ? Math.abs(IF.precision) : 1;
        IF.width && IF.height ? (KF = IF.height * iF, sF = IF.width * iF) : IF.width && !IF.height ? (sF = IF.width * iF, KF = Math.round(sF / FF.getAspectRatio(cF))) : IF.height && !IF.width ? (KF = IF.height * iF, sF = Math.round(KF * FF.getAspectRatio(cF))) : (sF = Math.round(FF.getRenderWidth() * iF), KF = Math.round(sF / FF.getAspectRatio(cF))), IF.finalWidth && IF.finalHeight ? (uF = IF.finalHeight, AF = IF.finalWidth) : IF.finalWidth && !IF.finalHeight ? (AF = IF.finalWidth, uF = Math.round(AF / FF.getAspectRatio(cF))) : IF.finalHeight && !IF.finalWidth ? (uF = IF.finalHeight, AF = Math.round(uF * FF.getAspectRatio(cF))) : (AF = sF, uF = KF)
      } else isNaN(IF) || (KF = IF, sF = IF, AF = IF, uF = IF);
      return sF && (sF = Math.floor(sF)), KF && (KF = Math.floor(KF)), AF && (AF = Math.floor(AF)), uF && (uF = Math.floor(uF)), {
        height: 0 | KF,
        width: 0 | sF,
        finalWidth: 0 | AF,
        finalHeight: 0 | uF
      }
    }
    const mF = {
      CreateScreenshot: XF,
      CreateScreenshotAsync: yF,
      CreateScreenshotWithResizeAsync: lF,
      CreateScreenshotUsingRenderTarget: HF,
      CreateScreenshotUsingRenderTargetAsync: OF,
      CreateScreenshotForFrameGraphAsync: UF
    };
    let nF = !1;

    function ZF() {
      if (nF) return;
      nF = !0;
      QF.l.CreateScreenshot = XF, QF.l.CreateScreenshotAsync = yF, QF.l.CreateScreenshotUsingRenderTarget = HF, QF.l.CreateScreenshotUsingRenderTargetAsync = OF
    }
    ZF()
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);