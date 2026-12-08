export const id = 305;
export const ids = [305, 306];
export const modules = {
  44805: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => IP,
      f: () => jP
    });
    var AP = RP(44547),
      fP = RP(44553),
      sP = RP(40968),
      SP = RP(41088),
      GP = RP(44813),
      lP = RP(44769),
      wP = RP(41014);
    let IP = (() => {
        var PP;
        let JP, RP, lP = GP.d,
          wP = [],
          IP = [],
          gP = [],
          jP = [];
        return PP = class extends lP {
          constructor(PP, JP, RP, fP) {
            super(PP, RP, fP), this.groundColor = (0, AP.l)(this, wP, new SP.c(0, 0, 0)), this.direction = ((0, AP.l)(this, IP), (0, AP.l)(this, gP, void 0)), (0, AP.l)(this, jP), this.direction = JP || sP.s.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(PP) {
            return this.direction = sP.s.Normalize(PP.subtract(sP.s.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(PP, JP) {
            const RP = sP.s.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", RP.x, RP.y, RP.z, 0, JP), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), JP), this
          }
          transferToNodeMaterialEffect(PP, JP) {
            const RP = sP.s.Normalize(this.direction);
            return PP.setFloat3(JP, RP.x, RP.y, RP.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = sP.d.Identity()), this._worldMatrix
          }
          getTypeID() {
            return GP.d.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(PP, JP) {
            PP["HEMILIGHT" + JP] = !0
          }
        }, (() => {
          const sP = "function" === typeof Symbol && Symbol.metadata ? Object.create(lP[Symbol.metadata] ?? null) : void 0;
          JP = [(0, fP.k)()], RP = [(0, fP.D)()], (0, AP.j)(null, null, JP, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: PP => "groundColor" in PP,
              get: PP => PP.groundColor,
              set: (PP, JP) => {
                PP.groundColor = JP
              }
            },
            metadata: sP
          }, wP, IP), (0, AP.j)(null, null, RP, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: PP => "direction" in PP,
              get: PP => PP.direction,
              set: (PP, JP) => {
                PP.direction = JP
              }
            },
            metadata: sP
          }, gP, jP), sP && Object.defineProperty(PP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sP
          })
        })(), PP
      })(),
      gP = !1;

    function jP() {
      gP || (gP = !0, lP.e.AddNodeConstructor("Light_Type_3", ((PP, JP) => () => new IP(PP, sP.s.Zero(), JP))), (0, wP.f)("BABYLON.HemisphericLight", IP))
    }
  },
  41681: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP
    });
    var AP = RP(41688);
    class fP {
      static GetPlanes(PP) {
        const JP = [];
        for (let RP = 0; RP < 6; RP++) JP.push(new AP.b(0, 0, 0, 0));
        return fP.GetPlanesToRef(PP, JP), JP
      }
      static GetNearPlaneToRef(PP, JP) {
        const RP = PP.m;
        JP.normal.x = RP[3] + RP[2], JP.normal.y = RP[7] + RP[6], JP.normal.z = RP[11] + RP[10], JP.d = RP[15] + RP[14], JP.normalize()
      }
      static GetFarPlaneToRef(PP, JP) {
        const RP = PP.m;
        JP.normal.x = RP[3] - RP[2], JP.normal.y = RP[7] - RP[6], JP.normal.z = RP[11] - RP[10], JP.d = RP[15] - RP[14], JP.normalize()
      }
      static GetLeftPlaneToRef(PP, JP) {
        const RP = PP.m;
        JP.normal.x = RP[3] + RP[0], JP.normal.y = RP[7] + RP[4], JP.normal.z = RP[11] + RP[8], JP.d = RP[15] + RP[12], JP.normalize()
      }
      static GetRightPlaneToRef(PP, JP) {
        const RP = PP.m;
        JP.normal.x = RP[3] - RP[0], JP.normal.y = RP[7] - RP[4], JP.normal.z = RP[11] - RP[8], JP.d = RP[15] - RP[12], JP.normalize()
      }
      static GetTopPlaneToRef(PP, JP) {
        const RP = PP.m;
        JP.normal.x = RP[3] - RP[1], JP.normal.y = RP[7] - RP[5], JP.normal.z = RP[11] - RP[9], JP.d = RP[15] - RP[13], JP.normalize()
      }
      static GetBottomPlaneToRef(PP, JP) {
        const RP = PP.m;
        JP.normal.x = RP[3] + RP[1], JP.normal.y = RP[7] + RP[5], JP.normal.z = RP[11] + RP[9], JP.d = RP[15] + RP[13], JP.normalize()
      }
      static GetPlanesToRef(PP, JP) {
        fP.GetNearPlaneToRef(PP, JP[0]), fP.GetFarPlaneToRef(PP, JP[1]), fP.GetLeftPlaneToRef(PP, JP[2]), fP.GetRightPlaneToRef(PP, JP[3]), fP.GetTopPlaneToRef(PP, JP[4]), fP.GetBottomPlaneToRef(PP, JP[5])
      }
      static IsPointInFrustum(PP, JP) {
        for (let RP = 0; RP < 6; RP++)
          if (JP[RP].dotCoordinate(PP) < 0) return !1;
        return !0
      }
    }
  },
  41688: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP
    });
    var AP = RP(40968);
    class fP {
      constructor(PP, JP, RP, fP) {
        this.normal = new AP.s(PP, JP, RP), this.d = fP
      }
      sGP() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new fP(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let PP = this.normal.getHashCode();
        return PP = 397 * PP ^ this.d, PP
      }
      normalize() {
        const PP = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let JP = 0;
        return 0 !== PP && (JP = 1 / PP), this.normal.x *= JP, this.normal.y *= JP, this.normal.z *= JP, this.d *= JP, this
      }
      transform(PP) {
        const JP = fP._TmpMatrix;
        PP.invertToRef(JP);
        const RP = JP.m,
          AP = this.normal.x,
          sP = this.normal.y,
          SP = this.normal.z,
          GP = this.d,
          lP = AP * RP[0] + sP * RP[1] + SP * RP[2] + GP * RP[3],
          wP = AP * RP[4] + sP * RP[5] + SP * RP[6] + GP * RP[7],
          IP = AP * RP[8] + sP * RP[9] + SP * RP[10] + GP * RP[11],
          gP = AP * RP[12] + sP * RP[13] + SP * RP[14] + GP * RP[15];
        return new fP(lP, wP, IP, gP)
      }
      dotCoordinate(PP) {
        return this.normal.x * PP.x + this.normal.y * PP.y + this.normal.z * PP.z + this.d
      }
      copyFromPoints(PP, JP, RP) {
        const AP = JP.x - PP.x,
          fP = JP.y - PP.y,
          sP = JP.z - PP.z,
          SP = RP.x - PP.x,
          GP = RP.y - PP.y,
          lP = RP.z - PP.z,
          wP = fP * lP - sP * GP,
          IP = sP * SP - AP * lP,
          gP = AP * GP - fP * SP,
          jP = Math.sqrt(wP * wP + IP * IP + gP * gP);
        let vP;
        return vP = 0 !== jP ? 1 / jP : 0, this.normal.x = wP * vP, this.normal.y = IP * vP, this.normal.z = gP * vP, this.d = -(this.normal.x * PP.x + this.normal.y * PP.y + this.normal.z * PP.z), this
      }
      isFrontFacingTo(PP, JP) {
        return AP.s.Dot(this.normal, PP) <= JP
      }
      signedDistanceTo(PP) {
        return AP.s.Dot(PP, this.normal) + this.d
      }
      static FromArray(PP) {
        return new fP(PP[0], PP[1], PP[2], PP[3])
      }
      static FromPoints(PP, JP, RP) {
        const AP = new fP(0, 0, 0, 0);
        return AP.copyFromPoints(PP, JP, RP), AP
      }
      static FromPositionAndNormal(PP, JP) {
        const RP = new fP(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(PP, JP, RP)
      }
      static FromPositionAndNormalToRef(PP, JP, RP) {
        return RP.normal.Wk(JP), RP.normal.normalize(), RP.d = -PP.dot(RP.normal), RP
      }
      static SignedDistanceToPlaneFromPositionAndNormal(PP, JP, RP) {
        const fP = -(JP.x * PP.x + JP.y * PP.y + JP.z * PP.z);
        return AP.s.Dot(RP, JP) + fP
      }
    }
    fP._TmpMatrix = AP.d.Identity()
  },
  42036: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP
    });
    class AP {
      constructor(PP, JP, RP, AP) {
        this.x = PP, this.y = JP, this.width = RP, this.height = AP
      }
      toGlobal(PP, JP) {
        return new AP(this.x * PP, this.y * JP, this.width * PP, this.height * JP)
      }
      toGlobalToRef(PP, JP, RP) {
        return RP.x = this.x * PP, RP.y = this.y * JP, RP.width = this.width * PP, RP.height = this.height * JP, this
      }
      clone() {
        return new AP(this.x, this.y, this.width, this.height)
      }
    }
  },
  42694: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP
    });
    var AP = RP(42702);
    const fP = (PP, JP, RP) => PP ? PP.getClassName && "Mesh" === PP.getClassName() ? null : !PP.getClassName || "SubMesh" !== PP.getClassName() && "PhysicsBody" !== PP.getClassName() ? PP.clone ? PP.clone() : Array.isArray(PP) ? PP.slice() : RP && "object" === typeof PP ? {
      ...PP
    } : null : PP.clone(JP) : null;
    class sP {
      static DeepCopy(PP, JP, RP, sP) {
        let SP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const GP = function(PP) {
          const JP = [];
          do {
            const RP = Object.getOwnPropertyNames(PP);
            for (const PP of RP) - 1 === JP.indexOf(PP) && JP.push(PP)
          } while (PP = Object.getPrototypeOf(PP));
          return JP
        }(PP);
        for (const wP of GP) {
          if ("_" === wP[0] && (!sP || -1 === sP.indexOf(wP))) continue;
          if (wP.endsWith("Observable")) continue;
          if (RP && -1 !== RP.indexOf(wP)) continue;
          const GP = PP[wP],
            IP = typeof GP;
          if ("function" !== IP) try {
            if ("object" === IP)
              if (GP instanceof Uint8Array) JP[wP] = Uint8Array.from(GP);
              else if (GP instanceof Array) {
              if (JP[wP] = [], GP.length > 0)
                if ("object" == typeof GP[0])
                  for (let PP = 0; PP < GP.length; PP++) {
                    const RP = fP(GP[PP], JP, SP); - 1 === JP[wP].indexOf(RP) && JP[wP].push(RP)
                  } else JP[wP] = GP.slice(0)
            } else JP[wP] = fP(GP, JP, SP);
            else JP[wP] = GP
          } catch (lP) {
            AP.e.Warn(lP.message)
          }
        }
      }
    }
  },
  41835: (PP, JP, RP) => {
    function AP() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (PP => {
        const JP = 16 * Math.random() | 0;
        return ("x" === PP ? JP : 3 & JP | 8).toString(16)
      }))
    }
    RP.d(JP, {
      e: () => AP
    })
  },
  42702: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP
    });
    class AP {
      static _CheckLimit(PP, JP) {
        let RP = AP._LogLimitOutputs[PP];
        return RP ? RP.current++ : (RP = {
          limit: JP,
          current: 1
        }, AP._LogLimitOutputs[PP] = RP), RP.current <= RP.limit
      }
      static _GenerateLimitMessage(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const RP = AP._LogLimitOutputs[PP];
        if (!RP || !AP.MessageLimitReached) return;
        const fP = this._Levels[JP];
        RP.current === RP.limit && AP[fP.name](AP.MessageLimitReached.replace(/%LIMIT%/g, "" + RP.limit).replace(/%TYPE%/g, fP.name ?? ""))
      }
      static _AddLogEntry(PP) {
        AP._LogCache = PP + AP._LogCache, AP.OnNewCacheEntry && AP.OnNewCacheEntry(PP)
      }
      static _FormatMessage(PP) {
        const JP = PP => PP < 10 ? "0" + PP : "" + PP,
          RP = new Date;
        return "[" + JP(RP.getHours()) + ":" + JP(RP.getMinutes()) + ":" + JP(RP.getSeconds()) + "]: " + PP
      }
      static _LogDisabled(PP, JP) {}
      static _LogEnabled() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          JP = arguments.length > 1 ? arguments[1] : void 0,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        const fP = Array.isArray(JP) ? JP[0] : JP;
        if (void 0 !== RP && !AP._CheckLimit(fP, RP)) return;
        const sP = AP._FormatMessage(fP),
          SP = this._Levels[PP],
          GP = Array.isArray(JP) ? JP.slice(1) : [];
        SP.logFunc && SP.logFunc("BJS - " + sP, ...GP);
        const lP = `<div style='color:${SP.color}'>${sP}</div><br>`;
        AP._AddLogEntry(lP), AP._GenerateLimitMessage(fP, PP)
      }
      static get LogCache() {
        return AP._LogCache
      }
      static ClearLogCache() {
        AP._LogCache = "", AP._LogLimitOutputs = {}, AP.errorsCount = 0
      }
      static set LogLevels(PP) {
        AP.Log = AP._LogDisabled, AP.Warn = AP._LogDisabled, AP.Error = AP._LogDisabled;
        const JP = [AP.MessageLogLevel, AP.WarningLogLevel, AP.ErrorLogLevel];
        for (const RP of JP)
          if ((PP & RP) === RP) {
            const PP = this._Levels[RP];
            AP[PP.name] = AP._LogEnabled.bind(AP, RP)
          }
      }
    }
    AP.NoneLogLevel = 0, AP.MessageLogLevel = 1, AP.WarningLogLevel = 2, AP.ErrorLogLevel = 4, AP.AllLogLevel = 7, AP.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", AP._LogCache = "", AP._LogLimitOutputs = {}, AP._Levels = [{}, {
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
    }], AP.errorsCount = 0, AP.Log = AP._LogEnabled.bind(AP, AP.MessageLogLevel), AP.Warn = AP._LogEnabled.bind(AP, AP.WarningLogLevel), AP.Error = AP._LogEnabled.bind(AP, AP.ErrorLogLevel)
  },
  68228: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      CreateScreenshot: () => cP,
      CreateScreenshotAsync: () => FP,
      CreateScreenshotForFrameGraphAsync: () => dP,
      CreateScreenshotUsingRenderTarget: () => qP,
      CreateScreenshotUsingRenderTargetAsync: () => eP,
      CreateScreenshotWithResizeAsync: () => kP,
      RegisterScreenshotTools: () => CP,
      ScreenshotTools: () => BP
    });
    var AP = RP(45023),
      fP = RP(57872),
      sP = RP(57846),
      SP = RP(44574),
      GP = RP(57852),
      lP = RP(40988),
      wP = RP(40968);
    class IP extends GP.g {
      static _GetDefines(PP) {
        if (!PP) return null;
        return PP.extractDriverInfo().toLowerCase().indexOf("mali") > -1 ? "#define MALI 1\n" : null
      }
      _gatherImports(PP, JP) {
        PP ? (this._webGPUReady = !0, JP.push(Promise.all([RP.e(737).then((() => RP(68476))), RP.e(738).then((() => RP(68482)))]))) : JP.push(Promise.all([RP.e(739).then((() => RP(68485))), RP.e(740).then((() => RP(68489)))]))
      }
      constructor(PP) {
        const JP = {
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: PP,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || lP.b.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          vertexShader: IP.VertexUrl,
          fragmentShader: IP.FragmentUrl,
          uniforms: IP.Uniforms
        };
        super({
          ...JP,
          defines: IP._GetDefines(JP.engine)
        }), this.texelSize = new wP.o(0, 0)
      }
      bind() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        super.bind(PP), this._drawWrapper.effect.setFloat2("texelSize", this.texelSize.x, this.texelSize.y)
      }
    }
    IP.VertexUrl = "fxaa", IP.FragmentUrl = "fxaa", IP.Uniforms = ["texelSize"];
    class gP extends sP.b {
      getClassName() {
        return "FxaaPostProcess"
      }
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          fP = arguments.length > 3 ? arguments[3] : void 0,
          sP = arguments.length > 4 ? arguments[4] : void 0,
          SP = arguments.length > 5 ? arguments[5] : void 0,
          GP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const lP = {
          uniforms: IP.Uniforms,
          size: "number" === typeof JP ? JP : void 0,
          camera: RP,
          samplingMode: fP || AP.h.BILINEAR_SAMPLINGMODE,
          engine: sP,
          reusable: SP,
          textureType: GP,
          ...JP
        };
        super(PP, IP.FragmentUrl, {
          effectWrapper: "number" !== typeof JP && JP.effectWrapper ? void 0 : new IP(PP, sP, lP),
          ...lP
        }), this.onApplyObservable.add((PP => {
          this._effectWrapper.texelSize = this.texelSize
        }))
      }
      static _Parse(PP, JP, RP, AP) {
        return SP.d.Parse((() => new gP(PP.name, PP.options, JP, PP.renderTargetSamplingMode, RP.Ky(), PP.reusable)), PP, RP, AP)
      }
    }
    var jP = RP(42702),
      vP = RP(44651),
      yP = RP(57884),
      zP = RP(57865),
      pP = RP(44446);
    const xP = 0;
    class LP {
      constructor(PP, JP, RP) {
        this.name = PP, this._parentTask = JP, this._context = RP, this.disabled = !1
      }
      setInitializeFunc(PP) {
        this._initFunc = PP
      }
      setExecuteFunc(PP) {
        this._executeFunc = PP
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
    class HP extends LP {
      static IsObjectListPass(PP) {
        return void 0 !== PP.setObjectList
      }
      get objectList() {
        return this._objectList
      }
      setObjectList(PP) {
        this._objectList = PP
      }
      constructor(PP, JP, RP, AP) {
        super(PP, JP, RP), this._engine = AP
      }
      _isValid() {
        const PP = super._isValid();
        return PP || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
      }
    }
    class ZP extends LP {
      static IsRenderPass(PP) {
        return void 0 !== PP.setRenderTarget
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
      constructor(PP, JP, RP, AP) {
        super(PP, JP, RP), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = AP
      }
      setRenderTarget(PP) {
        this._renderTarget = PP
      }
      setRenderTargetDepth(PP) {
        this._renderTargetDepth = PP
      }
      addDependencies(PP) {
        if (void 0 !== PP)
          if (Array.isArray(PP))
            for (const JP of PP) this._dependencies.add(JP);
          else this._dependencies.add(PP)
      }
      collectDependencies(PP) {
        const JP = this._dependencies.keys();
        for (let RP = JP.next(); !0 !== RP.done; RP = JP.next()) PP.add(RP.value);
        if (void 0 !== this._renderTarget)
          if (Array.isArray(this._renderTarget))
            for (const RP of this._renderTarget) void 0 !== RP && PP.add(RP);
          else PP.add(this._renderTarget);
        void 0 !== this._renderTargetDepth && PP.add(this._renderTargetDepth)
      }
      setOutputLayerAndFaceIndices(PP) {
        const JP = this.frameGraphRenderTarget.renderTargetWrapper;
        if (JP)
          for (const RP of PP) JP.setLayerAndFaceIndex(RP.targetIndex, RP.layerIndex, RP.faceIndex)
      }
      _initialize() {
        this._frameGraphRenderTarget = this._context.createRenderTarget(this.name, this._renderTarget, this._renderTargetDepth, this.depthReadOnly, this.stencilReadOnly), super._initialize()
      }
      _execute() {
        this._context.bindRenderTarget(this._frameGraphRenderTarget), super._execute(), this._context.restoreDefaultFramebuffer()
      }
      _isValid() {
        const PP = super._isValid();
        return PP || (void 0 !== this._renderTarget || void 0 !== this.renderTargetDepth ? null : "Render target and render target depth cannot both be undefined.")
      }
      _dispose() {
        this._frameGraphRenderTarget?.dispose()
      }
    }
    var nP = RP(40997);
    class DP {
      get name() {
        return this._name
      }
      set name(PP) {
        this._name = PP
      }
      get disabled() {
        return this._disabled
      }
      set disabled(PP) {
        this._disabled = PP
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
      constructor(PP, JP) {
        this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new nP.b, this.onBeforeTaskExecute = new nP.b, this.onAfterTaskExecute = new nP.b, this.name = PP, this._frameGraph = JP, this._reset()
      }
      _reset() {
        for (const PP of this._passes) PP._dispose();
        for (const PP of this._passesDisabled) PP._dispose();
        this._passes.length = 0, this._passesDisabled.length = 0
      }
      _addPass(PP, JP) {
        JP ? this._passesDisabled.push(PP) : this._passes.push(PP)
      }
      _checkTask() {
        let PP, JP = null,
          RP = null;
        for (const GP of this._passes) {
          const AP = GP._isValid();
          if (AP) throw new Error(`Pass "${GP.name}" is not valid. ${AP}`);
          if (ZP.IsRenderPass(GP)) {
            const PP = Array.isArray(GP.renderTarget) ? GP.renderTarget : [GP.renderTarget];
            JP = [];
            for (const RP of PP) void 0 !== RP && JP.push(this._frameGraph.textureManager.getTextureFromHandle(RP));
            RP = void 0 !== GP.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(GP.renderTargetDepth) : null
          } else HP.IsObjectListPass(GP) && (PP = GP.objectList)
        }
        let AP, fP = null,
          sP = [],
          SP = null;
        for (const GP of this._passesDisabled) {
          const PP = GP._isValid();
          if (PP) throw new Error(`Pass "${GP.name}" is not valid. ${PP}`);
          if (ZP.IsRenderPass(GP)) {
            const PP = Array.isArray(GP.renderTarget) ? GP.renderTarget : [GP.renderTarget];
            fP = [];
            for (const JP of PP) void 0 !== JP && fP.push(this._frameGraph.textureManager.getTextureFromHandle(JP));
            sP = PP, SP = void 0 !== GP.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(GP.renderTargetDepth) : null
          } else HP.IsObjectListPass(GP) && (AP = GP.objectList)
        }
        if (this._passesDisabled.length > 0) {
          if (!this._checkSameRenderTarget(JP, fP)) {
            let PP = !0;
            for (const JP of sP)
              if (void 0 !== JP && !this._frameGraph.textureManager.isHistoryTexture(JP)) {
                PP = !1;
                break
              } if (!PP) throw new Error(`The output texture of the task "${this.name}" is different when it is enabled or disabled.`)
          }
          if (RP !== SP && null !== SP) throw new Error(`The output depth texture of the task "${this.name}" is different when it is enabled or disabled.`);
          if (PP !== AP && null !== AP) throw new Error(`The output object list of the task "${this.name}" is different when it is enabled or disabled.`)
        }
      }
      _execute() {
        const PP = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
        this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const JP of PP) JP._execute()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
        this.onAfterTaskExecute.notifyObservers(this)
      }
      _initializePasses() {
        this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const PP of this._passes) PP._initialize();
          for (const PP of this._passesDisabled) PP._initialize()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
      }
      _checkSameRenderTarget(PP, JP) {
        if (null === PP || null === JP) return PP === JP;
        if (PP.length !== JP.length) return !1;
        for (let RP = 0; RP < PP.length; RP++)
          if (PP[RP] !== JP[RP]) return !1;
        return !0
      }
    }
    class TP extends DP {
      get alphaMode() {
        return this.postProcess.alphaMode
      }
      set alphaMode(PP) {
        this.postProcess.alphaMode = PP
      }
      get drawWrapper() {
        return this._postProcessDrawWrapper
      }
      constructor(PP, JP, RP) {
        super(PP, JP), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = RP, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture = this._frameGraph.textureManager.createDanglingHandle(), this.outputDepthAttachmentTexture = this._frameGraph.textureManager.createDanglingHandle()
      }
      isReady() {
        return this.postProcess.isReady()
      }
      getClassName() {
        return "FrameGraphPostProcessTask"
      }
      record() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          JP = arguments.length > 1 ? arguments[1] : void 0,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
        const AP = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
        if (AP && (AP.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, AP), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentTexture, this.depthAttachmentTexture), AP) {
          const PP = this._frameGraph.textureManager.getTextureAbsoluteDimensions(AP);
          this._sourceWidth = PP.width, this._sourceHeight = PP.height
        }
        const fP = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
        this._outputWidth = fP.size.width, this._outputHeight = fP.size.height;
        const sP = this._frameGraph.addRenderPass(this.name);
        if (sP.depthReadOnly = this.depthReadOnly, sP.stencilReadOnly = this.stencilReadOnly, sP.addDependencies(this.sourceTexture), sP.setRenderTarget(this.outputTexture), sP.setRenderTargetDepth(this.depthAttachmentTexture), sP.setExecuteFunc((PP => {
            PP.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && PP.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), JP?.(PP), this.viewport && PP.setViewport(this.viewport), PP.applyFullScreenEffect(this._postProcessDrawWrapper, (() => {
              void 0 !== this.sourceTexture && PP.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), RP?.(PP), this.postProcess.bind()
            }), this.stencilState, this.disableColorWrite, this.drawBackFace, this.depthTest, void 0 !== this.viewport), PP.restoreDefaultFramebuffer(), PP.popDebugGroup()
          })), !PP) {
          const PP = this._frameGraph.addRenderPass(this.name + "_disabled", !0);
          PP.depthReadOnly = this.depthReadOnly, PP.stencilReadOnly = this.stencilReadOnly, PP.addDependencies(this.sourceTexture), PP.setRenderTarget(this.outputTexture), PP.setRenderTargetDepth(this.depthAttachmentTexture), PP.setExecuteFunc((PP => {
            void 0 !== this.sourceTexture && 0 === this.alphaMode && (this.viewport && PP.setViewport(this.viewport), PP.copyTexture(this.sourceTexture, void 0, void 0 !== this.viewport))
          }))
        }
        return sP
      }
      dispose() {
        this.postProcess.dispose(), super.dispose()
      }
    }
    class hP extends TP {
      constructor(PP, JP, RP) {
        super(PP, JP, RP || new IP(PP, JP.engine))
      }
      getClassName() {
        return "FrameGraphFXAATask"
      }
      record() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          JP = arguments.length > 1 ? arguments[1] : void 0,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        const AP = super.record(PP, JP, RP);
        return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, AP
      }
    }
    var aP = RP(57879);
    class YP extends TP {
      constructor(PP, JP, RP) {
        super(PP, JP, RP || new aP.d(PP, JP.engine))
      }
      getClassName() {
        return "FrameGraphPassTask"
      }
    }
    var iP = RP(44646),
      WP = RP(44722),
      mP = RP(44677),
      OP = RP(44805),
      rP = RP(41088);
    class XP {
      getRenderCamera(PP) {
        if (this._renderCamera) return this._renderCamera;
        {
          let JP;
          return JP = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, PP && JP && JP.isRigCamera ? JP.rigParent : JP
        }
      }
      setRenderCamera(PP) {
        this._renderCamera = PP
      }
      _getSharedGizmoLight() {
        return this._sharedGizmoLight || (this._sharedGizmoLight = new OP.c("shared gizmo light", new wP.s(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = rP.c.Gray()), this._sharedGizmoLight
      }
      static get DefaultUtilityLayer() {
        return null == XP._DefaultUtilityLayer ? XP._CreateDefaultUtilityLayerFromScene(lP.b.LastCreatedScene) : XP._DefaultUtilityLayer
      }
      static _CreateDefaultUtilityLayerFromScene(PP) {
        return XP._DefaultUtilityLayer = new XP(PP), XP._DefaultUtilityLayer.originalScene.PU.addOnce((() => {
          XP._DefaultUtilityLayer = null
        })), XP._DefaultUtilityLayer
      }
      static get DefaultKeepDepthUtilityLayer() {
        return null == XP._DefaultKeepDepthUtilityLayer ? XP._CreateDefaultKeepUtilityLayerFromScene(lP.b.LastCreatedScene) : XP._DefaultKeepDepthUtilityLayer
      }
      static _CreateDefaultKeepUtilityLayerFromScene(PP) {
        return XP._DefaultKeepDepthUtilityLayer = new XP(PP), XP._DefaultKeepDepthUtilityLayer.utilityLayerScene.autoClearDepthAndStencil = !1, XP._DefaultKeepDepthUtilityLayer.originalScene.PU.addOnce((() => {
          XP._DefaultKeepDepthUtilityLayer = null
        })), XP._DefaultKeepDepthUtilityLayer
      }
      constructor(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.originalScene = PP, this.handleEvents = JP, this._pointerCaptures = {}, this._lastPointerEvents = {}, this._sharedGizmoLight = null, this._renderCamera = null, this.pickUtilitySceneFirst = !0, this.shouldRender = !0, this.onlyCheckPointerDownEvents = !0, this.processAllEvents = !1, this.pickingEnabled = !0, this.onPointerOutObservable = new nP.b, this.utilityLayerScene = new iP.f(PP.Ky(), {
          virtual: !0,
          useFloatingOrigin: PP.floatingOriginMode
        }), this.utilityLayerScene.useRightHandedSystem = PP.useRightHandedSystem, this.utilityLayerScene._allowPostProcessClearColor = !1, this.utilityLayerScene.postProcessesEnabled = !1, this.utilityLayerScene.detachControl(), JP && (this._originalPointerObserver = PP.onPrePointerObservable.add((JP => {
          if (!this.utilityLayerScene.activeCamera) return;
          if (!this.pickingEnabled) return;
          if (!this.processAllEvents && JP.type !== WP.b.POINTERMOVE && JP.type !== WP.b.POINTERUP && JP.type !== WP.b.POINTERDOWN && JP.type !== WP.b.POINTERDOUBLETAP) return;
          this.utilityLayerScene.pointerX = PP.pointerX, this.utilityLayerScene.pointerY = PP.pointerY;
          const RP = JP.event;
          if (PP.isPointerCaptured(RP.pointerId)) return void(this._pointerCaptures[RP.pointerId] = !1);
          const AP = RP => {
              let AP;
              if (JP.nearInteractionPickingInfo) AP = JP.nearInteractionPickingInfo.pickedMesh.YM() == RP ? JP.nearInteractionPickingInfo : new mP.d;
              else if (RP !== this.utilityLayerScene && JP.originalPickingInfo) AP = JP.originalPickingInfo;
              else {
                let fP = null;
                this._renderCamera && (fP = RP._activeCamera, RP._activeCamera = this._renderCamera, JP.ray = null), AP = JP.ray ? RP.pickWithRay(JP.ray) : RP.pv(PP.pointerX, PP.pointerY), fP && (RP._activeCamera = fP)
              }
              return AP
            },
            fP = AP(this.utilityLayerScene);
          if (!JP.ray && fP && (JP.ray = fP.ray), JP.originalPickingInfo?.aimTransform && fP && (fP.aimTransform = JP.originalPickingInfo.aimTransform, fP.gripTransform = JP.originalPickingInfo.gripTransform), this.utilityLayerScene.onPrePointerObservable.notifyObservers(JP), this.onlyCheckPointerDownEvents && JP.type != WP.b.POINTERDOWN) return JP.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new WP.j(JP.type, JP.event, fP), JP.type), void(JP.type === WP.b.POINTERUP && this._pointerCaptures[RP.pointerId] && (this._pointerCaptures[RP.pointerId] = !1));
          if (this.utilityLayerScene.autoClearDepthAndStencil || this.pickUtilitySceneFirst) fP && fP.hit && (JP.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new WP.j(JP.type, JP.event, fP), JP.type), JP.skipOnPointerObservable = !0);
          else {
            const RP = AP(PP),
              sP = JP.event;
            RP && fP && (0 === fP.distance && RP.pickedMesh ? this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(RP.pickedMesh) ? (this._notifyObservers(JP, RP, sP), JP.skipOnPointerObservable = !0) : JP.type === WP.b.POINTERDOWN ? (this._pointerCaptures[sP.pointerId] = !0, this._notifyObservers(JP, RP, sP)) : JP.type !== WP.b.POINTERMOVE && JP.type !== WP.b.POINTERUP || (this._lastPointerEvents[sP.pointerId] && (this.onPointerOutObservable.notifyObservers(sP.pointerId), delete this._lastPointerEvents[sP.pointerId]), this._notifyObservers(JP, RP, sP)) : !this._pointerCaptures[sP.pointerId] && (fP.distance < RP.distance || 0 === RP.distance) ? (this._notifyObservers(JP, fP, sP), JP.skipOnPointerObservable || (JP.skipOnPointerObservable = fP.distance > 0)) : !this._pointerCaptures[sP.pointerId] && fP.distance >= RP.distance && (this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(RP.pickedMesh) ? (this._notifyObservers(JP, RP, sP), JP.skipOnPointerObservable = !0) : (JP.type !== WP.b.POINTERMOVE && JP.type !== WP.b.POINTERUP || this._lastPointerEvents[sP.pointerId] && (this.onPointerOutObservable.notifyObservers(sP.pointerId), delete this._lastPointerEvents[sP.pointerId]), this._notifyObservers(JP, fP, sP))), JP.type === WP.b.POINTERUP && this._pointerCaptures[sP.pointerId] && (this._pointerCaptures[sP.pointerId] = !1))
          }
        })), this._originalPointerObserver && PP.onPrePointerObservable.makeObserverTopPriority(this._originalPointerObserver)), this.utilityLayerScene.autoClear = !1, RP || (this._afterRenderObserver = this.originalScene.onAfterRenderCameraObservable.add((PP => {
          this.shouldRender && PP == this.getRenderCamera() && this.render()
        }))), this._sceneDisposeObserver = this.originalScene.PU.add((() => {
          this.dispose()
        })), this._updateCamera()
      }
      _notifyObservers(PP, JP, RP) {
        PP.skipOnPointerObservable || (this.utilityLayerScene.onPointerObservable.notifyObservers(new WP.j(PP.type, PP.event, JP), PP.type), this._lastPointerEvents[RP.pointerId] = !0)
      }
      render() {
        if (this._updateCamera(), this.utilityLayerScene.activeCamera) {
          const PP = this.utilityLayerScene.activeCamera.YM(),
            JP = this.utilityLayerScene.activeCamera;
          JP._scene = this.utilityLayerScene, JP.leftCamera && (JP.leftCamera._scene = this.utilityLayerScene), JP.rightCamera && (JP.rightCamera._scene = this.utilityLayerScene), this.utilityLayerScene.render(!1), JP._scene = PP, JP.leftCamera && (JP.leftCamera._scene = PP), JP.rightCamera && (JP.rightCamera._scene = PP)
        }
      }
      dispose() {
        this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.PU.remove(this._sceneDisposeObserver), this._originalPointerObserver && this.originalScene.onPrePointerObservable.remove(this._originalPointerObserver), this.utilityLayerScene.dispose()
      }
      _updateCamera() {
        this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
      }
    }
    XP._DefaultUtilityLayer = null, XP._DefaultKeepDepthUtilityLayer = null;
    const oP = {
      FindMainCamera: function(PP) {
        return PP.findMainCamera()
      },
      FindMainObjectRenderer: function(PP) {
        return PP.findMainObjectRenderer()
      },
      CreateUtilityLayerRenderer: function(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const RP = PP.Rp,
          AP = new XP(RP, JP, !0);
        AP.utilityLayerScene.activeCamera = RP.activeCamera;
        let fP = oP.FindMainCamera(RP.frameGraph);
        !fP && RP.cameras.length > 0 && (fP = RP.cameras[0]), fP && (AP.setRenderCamera(fP), AP.utilityLayerScene.activeCamera = fP);
        const sP = RP.onAfterRenderObservable.add((() => {
          AP.render()
        }));
        return AP.utilityLayerScene.PU.addOnce((() => {
          RP.onAfterRenderObservable.remove(sP)
        })), AP
      }
    };
    let NP = null;

    function cP(PP, JP, RP, AP) {
      let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        sP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        SP = arguments.length > 6 ? arguments[6] : void 0,
        GP = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        lP = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
      const {
        height: wP,
        width: IP
      } = KP(PP, JP, RP);
      if (!wP || !IP) return void jP.e.Error("Invalid 'size' parameter !");
      const gP = JP.YM();
      let yP = gP.activeCamera !== JP;
      if (gP.frameGraph) {
        const PP = oP.FindMainObjectRenderer(gP.frameGraph);
        PP && (yP = PP.camera !== JP)
      }
      yP ? qP(PP, JP, RP, (PP => {
        if (sP) {
          const JP = new Blob([PP]);
          vP.e.DownloadBlob(JP), AP && AP("")
        } else AP && AP(PP)
      }), fP, 1, PP.getCreationOptions().antialias, void 0, void 0, void 0, void 0, SP) : PP.onEndFrameObservable.addOnce((() => {
        NP || (NP = document.createElement("canvas")), NP.width = IP, NP.height = wP;
        const JP = NP.getContext("2d"),
          RP = PP.getRenderingCanvas();
        if (!JP || !RP) return void jP.e.Error("Failed to create screenshot. Rendering context or rendering canvas is not available.");
        const yP = RP.width,
          zP = RP.height,
          pP = NP.width,
          xP = NP.height,
          LP = pP / yP,
          HP = xP / zP,
          ZP = GP ? Math.max(LP, HP) : Math.min(LP, HP),
          nP = yP * ZP,
          DP = zP * ZP,
          TP = (pP - nP) / 2,
          hP = (xP - DP) / 2;
        JP.save(), JP.fillStyle = lP ? gP.clearColor.toHexString() : "rgba(0, 0, 0, 0)", JP.fillRect(0, 0, IP, wP), JP.restore(), JP.drawImage(RP, 0, 0, yP, zP, TP, hP, nP, DP), sP ? (vP.e.EncodeScreenshotCanvasData(NP, void 0, fP, void 0, SP), AP && AP("")) : vP.e.EncodeScreenshotCanvasData(NP, AP, fP, void 0, SP)
      }))
    }
    async function FP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        fP = arguments.length > 4 ? arguments[4] : void 0,
        sP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        SP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        GP = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      return await new Promise(((lP, wP) => {
        cP(PP, JP, RP, (PP => {
          "undefined" !== typeof PP ? lP(PP) : wP(new Error("Data is undefined"))
        }), AP, GP, fP, sP, SP)
      }))
    }
    async function kP(PP, JP, RP, AP) {
      let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        sP = arguments.length > 5 ? arguments[5] : void 0,
        SP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return await new Promise((GP => {
        cP(PP, JP, {
          width: RP,
          height: AP
        }, (() => {
          GP()
        }), fP, !0, sP, SP)
      }))
    }

    function qP(PP, JP, sP, SP) {
      let GP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        lP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
        wP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        IP = arguments.length > 7 ? arguments[7] : void 0,
        vP = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        xP = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        LP = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
        HP = arguments.length > 11 ? arguments[11] : void 0,
        ZP = arguments.length > 12 ? arguments[12] : void 0,
        nP = arguments.length > 13 ? arguments[13] : void 0,
        DP = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
        TP = arguments.length > 15 ? arguments[15] : void 0;
      const hP = JP.YM();
      if (hP.frameGraph) return void dP(hP.frameGraph, JP, sP, GP, lP, wP, IP, HP, nP, !SP).then((PP => {
        SP && SP(PP)
      }));
      const {
        height: aP,
        width: YP,
        finalWidth: iP,
        finalHeight: WP
      } = KP(PP, JP, sP), mP = {
        width: YP,
        height: aP
      };
      if (!aP || !YP) return void jP.e.Error("Invalid 'size' parameter !");
      PP.skipFrameRender = !0;
      const OP = PP.getRenderWidth,
        rP = PP.getRenderHeight;
      PP.getRenderWidth = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && PP._currentRenderTarget ? PP._currentRenderTarget.width : YP
      }, PP.getRenderHeight = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && PP._currentRenderTarget ? PP._currentRenderTarget.height : aP
      }, PP.onResizeObservable.hasObservers() && PP.onResizeObservable.notifyObservers(PP);
      const XP = new fP.d("screenShot", mP, hP, !1, !1, 0, !1, AP.h.BILINEAR_SAMPLINGMODE, void 0, xP, void 0, void 0, void 0, lP);
      XP.renderList = hP.meshes.slice(), XP.samples = lP, XP.renderSprites = vP, XP.activeCamera = JP, XP.forceLayerMaskCheck = LP, ZP?.(XP);
      const oP = nP || yP.DumpData,
        NP = () => {
          hP.incrementRenderId(), hP.resetCachedMaterial(), (0, pP.d)((() => XP.isReadyForRendering() && JP.isReady(!0)), (() => {
            PP.onEndFrameObservable.addOnce((() => {
              iP === YP && WP === aP ? XP.readPixels(void 0, void 0, void 0, !1).then((PP => {
                oP(YP, aP, PP, SP, GP, IP, !0, void 0, HP), XP.dispose()
              })) : (PP.isWebGPU ? RP.e(733).then((() => RP(68435))) : RP.e(734).then((() => RP(68444)))).then((async () => await (0, zP.d)("pass", XP.getInternalTexture(), hP, void 0, void 0, void 0, iP, WP).then((JP => {
                PP._readTexturePixels(JP, iP, WP, -1, 0, null, !0, !1, 0, 0).then((PP => {
                  oP(iP, WP, PP, SP, GP, IP, !0, void 0, HP), JP.dispose()
                }))
              }))))
            })), hP.incrementRenderId(), hP.resetCachedMaterial();
            const AP = hP.activeCamera,
              fP = hP.activeCameras,
              sP = JP.outputRenderTarget,
              lP = hP.spritesEnabled;
            hP.activeCamera = JP, hP.activeCameras = null, JP.outputRenderTarget = XP, hP.spritesEnabled = vP;
            const wP = hP.meshes;
            hP.meshes = XP.renderList || hP.meshes;
            try {
              hP.render()
            } finally {
              hP.activeCamera = AP, hP.activeCameras = fP, JP.outputRenderTarget = sP, hP.spritesEnabled = lP, hP.meshes = wP, PP.getRenderWidth = OP, PP.getRenderHeight = rP, PP.onResizeObservable.hasObservers() && PP.onResizeObservable.notifyObservers(PP), JP.getProjectionMatrix(!0), PP.skipFrameRender = !1
            }
          }), (() => {
            PP.skipFrameRender = !1, PP.getRenderWidth = OP, PP.getRenderHeight = rP, TP?.()
          }), void 0, DP)
        };
      if (wP) {
        const PP = new gP("antialiasing", 1, hP.activeCamera);
        XP.addPostProcess(PP), PP.autoClear = !0, PP.onEffectCreatedObservable.addOnce((PP => {
          PP.isReady() ? NP() : PP.onCompiled = () => {
            NP()
          }
        }))
      } else NP()
    }
    async function eP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        sP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        SP = arguments.length > 6 ? arguments[6] : void 0,
        GP = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        lP = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        wP = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
        IP = arguments.length > 10 ? arguments[10] : void 0,
        gP = arguments.length > 11 ? arguments[11] : void 0,
        jP = arguments.length > 12 ? arguments[12] : void 0;
      return await new Promise(((vP, yP) => {
        qP(PP, JP, RP, (PP => {
          "undefined" !== typeof PP ? vP(PP) : yP(new Error("Data is undefined"))
        }), AP, fP, sP, SP, GP, lP, wP, IP, gP, jP)
      }))
    }
    async function dP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        sP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        SP = arguments.length > 6 ? arguments[6] : void 0,
        GP = arguments.length > 7 ? arguments[7] : void 0,
        lP = arguments.length > 8 ? arguments[8] : void 0,
        wP = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        IP = arguments.length > 10 ? arguments[10] : void 0;
      const gP = PP.engine,
        jP = PP.textureManager,
        {
          height: vP,
          width: zP,
          finalWidth: pP,
          finalHeight: LP
        } = KP(gP, JP, RP),
        HP = {
          width: zP,
          height: vP
        },
        ZP = lP || yP.DumpData,
        nP = PP.tasks,
        DP = nP.length,
        TP = PP.pausedExecution,
        aP = gP.getCaps().parallelShaderCompile;
      jP.setBackBufferTextures(0, 0, {
        size: HP,
        options: {
          createMipMaps: !1,
          samples: fP,
          types: [0],
          formats: [5],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot color"]
        },
        sizeIsPercentage: !1
      }, {
        size: HP,
        options: {
          createMipMaps: !1,
          samples: fP,
          types: [0],
          formats: [gP.isStencilEnable ? 13 : 14],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot depth"]
        },
        sizeIsPercentage: !1
      });
      let iP = xP;
      if (sP) {
        const JP = new hP("fxaa", PP);
        JP.sourceTexture = iP, iP = JP.outputTexture, PP.addTask(JP)
      }
      if (pP !== zP || LP !== vP) {
        const JP = new YP("pass", PP);
        JP.sourceTexture = iP, JP.targetTexture = PP.textureManager.createRenderTargetTexture("pass_output", {
          size: {
            width: pP,
            height: LP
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
        }), iP = JP.outputTexture, PP.addTask(JP)
      }
      const WP = oP.FindMainObjectRenderer(PP);
      let mP = null;
      WP && (mP = WP.camera, WP.camera = JP), gP.getCaps().parallelShaderCompile = void 0, await PP.buildAsync();
      const OP = IP ?? (jP.hasHistoryTextures ? 32 : 1);
      for (let yP = 0; yP < OP; ++yP) PP.execute();
      PP.pausedExecution = !0, gP.getCaps().parallelShaderCompile = aP;
      for (let yP = DP; yP < nP.length; ++yP) PP.tasks[yP].dispose();
      PP.tasks.length = DP, WP && mP && (WP.camera = mP);
      const rP = PP.textureManager.getTextureFromHandle(iP);
      return rP.incrementReferences(), jP.resetBackBufferTextures(), await PP.buildAsync(), PP.pausedExecution = TP, new Promise((PP => {
        gP._readTexturePixels(rP, pP, LP, -1, 0, null, !0, !1, 0, 0).then((async JP => {
          rP.dispose(), ZP(pP, LP, JP, wP ? void 0 : JP => PP(JP), AP, SP, !0, void 0, GP), wP && PP(null)
        }))
      }))
    }

    function KP(PP, JP, RP) {
      let AP = 0,
        fP = 0,
        sP = 0,
        SP = 0;
      if ("object" === typeof RP) {
        const GP = RP.precision ? Math.abs(RP.precision) : 1;
        RP.width && RP.height ? (AP = RP.height * GP, fP = RP.width * GP) : RP.width && !RP.height ? (fP = RP.width * GP, AP = Math.round(fP / PP.getAspectRatio(JP))) : RP.height && !RP.width ? (AP = RP.height * GP, fP = Math.round(AP * PP.getAspectRatio(JP))) : (fP = Math.round(PP.getRenderWidth() * GP), AP = Math.round(fP / PP.getAspectRatio(JP))), RP.finalWidth && RP.finalHeight ? (SP = RP.finalHeight, sP = RP.finalWidth) : RP.finalWidth && !RP.finalHeight ? (sP = RP.finalWidth, SP = Math.round(sP / PP.getAspectRatio(JP))) : RP.finalHeight && !RP.finalWidth ? (SP = RP.finalHeight, sP = Math.round(SP * PP.getAspectRatio(JP))) : (sP = fP, SP = AP)
      } else isNaN(RP) || (AP = RP, fP = RP, sP = RP, SP = RP);
      return fP && (fP = Math.floor(fP)), AP && (AP = Math.floor(AP)), sP && (sP = Math.floor(sP)), SP && (SP = Math.floor(SP)), {
        height: 0 | AP,
        width: 0 | fP,
        finalWidth: 0 | sP,
        finalHeight: 0 | SP
      }
    }
    const BP = {
      CreateScreenshot: cP,
      CreateScreenshotAsync: FP,
      CreateScreenshotWithResizeAsync: kP,
      CreateScreenshotUsingRenderTarget: qP,
      CreateScreenshotUsingRenderTargetAsync: eP,
      CreateScreenshotForFrameGraphAsync: dP
    };
    let QP = !1;

    function CP() {
      if (QP) return;
      QP = !0;
      vP.e.CreateScreenshot = cP, vP.e.CreateScreenshotAsync = FP, vP.e.CreateScreenshotUsingRenderTarget = qP, vP.e.CreateScreenshotUsingRenderTargetAsync = eP
    }
    CP()
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);