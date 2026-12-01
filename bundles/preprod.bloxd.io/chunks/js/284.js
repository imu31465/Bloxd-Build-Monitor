export const id = 284;
export const ids = [284, 285];
export const modules = {
  43039: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => CF,
      f: () => gF
    });
    var HF = pF(42813),
      oF = pF(42815),
      vF = pF(39410),
      WF = pF(39509),
      tF = pF(43046),
      KF = pF(43015),
      zF = pF(39443);
    let CF = (() => {
        var FF;
        let jF, pF, KF = tF.d,
          zF = [],
          CF = [],
          qF = [],
          gF = [];
        return FF = class extends KF {
          constructor(FF, jF, pF, oF) {
            super(FF, pF, oF), this.groundColor = (0, HF.k)(this, zF, new WF.e(0, 0, 0)), this.direction = ((0, HF.k)(this, CF), (0, HF.k)(this, qF, void 0)), (0, HF.k)(this, gF), this.direction = jF || vF.q.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(FF) {
            return this.direction = vF.q.Normalize(FF.subtract(vF.q.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(FF, jF) {
            const pF = vF.q.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", pF.x, pF.y, pF.z, 0, jF), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), jF), this
          }
          transferToNodeMaterialEffect(FF, jF) {
            const pF = vF.q.Normalize(this.direction);
            return FF.setFloat3(jF, pF.x, pF.y, pF.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = vF.e.Identity()), this._worldMatrix
          }
          getTypeID() {
            return tF.d.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(FF, jF) {
            FF["HEMILIGHT" + jF] = !0
          }
        }, (() => {
          const vF = "function" === typeof Symbol && Symbol.metadata ? Object.create(KF[Symbol.metadata] ?? null) : void 0;
          jF = [(0, oF.h)()], pF = [(0, oF.F)()], (0, HF.i)(null, null, jF, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: FF => "groundColor" in FF,
              get: FF => FF.groundColor,
              set: (FF, jF) => {
                FF.groundColor = jF
              }
            },
            metadata: vF
          }, zF, CF), (0, HF.i)(null, null, pF, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: FF => "direction" in FF,
              get: FF => FF.direction,
              set: (FF, jF) => {
                FF.direction = jF
              }
            },
            metadata: vF
          }, qF, gF), vF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: vF
          })
        })(), FF
      })(),
      qF = !1;

    function gF() {
      qF || (qF = !0, KF.d.AddNodeConstructor("Light_Type_3", ((FF, jF) => () => new CF(FF, vF.q.Zero(), jF))), (0, zF.d)("BABYLON.HemisphericLight", CF))
    }
  },
  40065: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF
    });
    var HF = pF(40074);
    class oF {
      static GetPlanes(FF) {
        const jF = [];
        for (let pF = 0; pF < 6; pF++) jF.push(new HF.d(0, 0, 0, 0));
        return oF.GetPlanesToRef(FF, jF), jF
      }
      static GetNearPlaneToRef(FF, jF) {
        const pF = FF.m;
        jF.normal.x = pF[3] + pF[2], jF.normal.y = pF[7] + pF[6], jF.normal.z = pF[11] + pF[10], jF.d = pF[15] + pF[14], jF.normalize()
      }
      static GetFarPlaneToRef(FF, jF) {
        const pF = FF.m;
        jF.normal.x = pF[3] - pF[2], jF.normal.y = pF[7] - pF[6], jF.normal.z = pF[11] - pF[10], jF.d = pF[15] - pF[14], jF.normalize()
      }
      static GetLeftPlaneToRef(FF, jF) {
        const pF = FF.m;
        jF.normal.x = pF[3] + pF[0], jF.normal.y = pF[7] + pF[4], jF.normal.z = pF[11] + pF[8], jF.d = pF[15] + pF[12], jF.normalize()
      }
      static GetRightPlaneToRef(FF, jF) {
        const pF = FF.m;
        jF.normal.x = pF[3] - pF[0], jF.normal.y = pF[7] - pF[4], jF.normal.z = pF[11] - pF[8], jF.d = pF[15] - pF[12], jF.normalize()
      }
      static GetTopPlaneToRef(FF, jF) {
        const pF = FF.m;
        jF.normal.x = pF[3] - pF[1], jF.normal.y = pF[7] - pF[5], jF.normal.z = pF[11] - pF[9], jF.d = pF[15] - pF[13], jF.normalize()
      }
      static GetBottomPlaneToRef(FF, jF) {
        const pF = FF.m;
        jF.normal.x = pF[3] + pF[1], jF.normal.y = pF[7] + pF[5], jF.normal.z = pF[11] + pF[9], jF.d = pF[15] + pF[13], jF.normalize()
      }
      static GetPlanesToRef(FF, jF) {
        oF.GetNearPlaneToRef(FF, jF[0]), oF.GetFarPlaneToRef(FF, jF[1]), oF.GetLeftPlaneToRef(FF, jF[2]), oF.GetRightPlaneToRef(FF, jF[3]), oF.GetTopPlaneToRef(FF, jF[4]), oF.GetBottomPlaneToRef(FF, jF[5])
      }
      static IsPointInFrustum(FF, jF) {
        for (let pF = 0; pF < 6; pF++)
          if (jF[pF].dotCoordinate(FF) < 0) return !1;
        return !0
      }
    }
  },
  40074: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => oF
    });
    var HF = pF(39410);
    class oF {
      constructor(FF, jF, pF, oF) {
        this.normal = new HF.q(FF, jF, pF), this.d = oF
      }
      RvF() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new oF(this.normal.x, this.normal.y, this.normal.z, this.d)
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
        let jF = 0;
        return 0 !== FF && (jF = 1 / FF), this.normal.x *= jF, this.normal.y *= jF, this.normal.z *= jF, this.d *= jF, this
      }
      transform(FF) {
        const jF = oF._TmpMatrix;
        FF.invertToRef(jF);
        const pF = jF.m,
          HF = this.normal.x,
          vF = this.normal.y,
          WF = this.normal.z,
          tF = this.d,
          KF = HF * pF[0] + vF * pF[1] + WF * pF[2] + tF * pF[3],
          zF = HF * pF[4] + vF * pF[5] + WF * pF[6] + tF * pF[7],
          CF = HF * pF[8] + vF * pF[9] + WF * pF[10] + tF * pF[11],
          qF = HF * pF[12] + vF * pF[13] + WF * pF[14] + tF * pF[15];
        return new oF(KF, zF, CF, qF)
      }
      dotCoordinate(FF) {
        return this.normal.x * FF.x + this.normal.y * FF.y + this.normal.z * FF.z + this.d
      }
      copyFromPoints(FF, jF, pF) {
        const HF = jF.x - FF.x,
          oF = jF.y - FF.y,
          vF = jF.z - FF.z,
          WF = pF.x - FF.x,
          tF = pF.y - FF.y,
          KF = pF.z - FF.z,
          zF = oF * KF - vF * tF,
          CF = vF * WF - HF * KF,
          qF = HF * tF - oF * WF,
          gF = Math.sqrt(zF * zF + CF * CF + qF * qF);
        let iF;
        return iF = 0 !== gF ? 1 / gF : 0, this.normal.x = zF * iF, this.normal.y = CF * iF, this.normal.z = qF * iF, this.d = -(this.normal.x * FF.x + this.normal.y * FF.y + this.normal.z * FF.z), this
      }
      isFrontFacingTo(FF, jF) {
        return HF.q.Dot(this.normal, FF) <= jF
      }
      signedDistanceTo(FF) {
        return HF.q.Dot(FF, this.normal) + this.d
      }
      static FromArray(FF) {
        return new oF(FF[0], FF[1], FF[2], FF[3])
      }
      static FromPoints(FF, jF, pF) {
        const HF = new oF(0, 0, 0, 0);
        return HF.copyFromPoints(FF, jF, pF), HF
      }
      static FromPositionAndNormal(FF, jF) {
        const pF = new oF(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(FF, jF, pF)
      }
      static FromPositionAndNormalToRef(FF, jF, pF) {
        return pF.normal.wT(jF), pF.normal.normalize(), pF.d = -FF.dot(pF.normal), pF
      }
      static SignedDistanceToPlaneFromPositionAndNormal(FF, jF, pF) {
        const oF = -(jF.x * FF.x + jF.y * FF.y + jF.z * FF.z);
        return HF.q.Dot(pF, jF) + oF
      }
    }
    oF._TmpMatrix = HF.e.Identity()
  },
  40411: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF
    });
    class HF {
      constructor(FF, jF, pF, HF) {
        this.x = FF, this.y = jF, this.width = pF, this.height = HF
      }
      toGlobal(FF, jF) {
        return new HF(this.x * FF, this.y * jF, this.width * FF, this.height * jF)
      }
      toGlobalToRef(FF, jF, pF) {
        return pF.x = this.x * FF, pF.y = this.y * jF, pF.width = this.width * FF, pF.height = this.height * jF, this
      }
      clone() {
        return new HF(this.x, this.y, this.width, this.height)
      }
    }
  },
  41087: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF
    });
    var HF = pF(41093);
    const oF = (FF, jF, pF) => FF ? FF.getClassName && "Mesh" === FF.getClassName() ? null : !FF.getClassName || "SubMesh" !== FF.getClassName() && "PhysicsBody" !== FF.getClassName() ? FF.clone ? FF.clone() : Array.isArray(FF) ? FF.slice() : pF && "object" === typeof FF ? {
      ...FF
    } : null : FF.clone(jF) : null;
    class vF {
      static DeepCopy(FF, jF, pF, vF) {
        let WF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const tF = function(FF) {
          const jF = [];
          do {
            const pF = Object.getOwnPropertyNames(FF);
            for (const FF of pF) - 1 === jF.indexOf(FF) && jF.push(FF)
          } while (FF = Object.getPrototypeOf(FF));
          return jF
        }(FF);
        for (const zF of tF) {
          if ("_" === zF[0] && (!vF || -1 === vF.indexOf(zF))) continue;
          if (zF.endsWith("Observable")) continue;
          if (pF && -1 !== pF.indexOf(zF)) continue;
          const tF = FF[zF],
            CF = typeof tF;
          if ("function" !== CF) try {
            if ("object" === CF)
              if (tF instanceof Uint8Array) jF[zF] = Uint8Array.from(tF);
              else if (tF instanceof Array) {
              if (jF[zF] = [], tF.length > 0)
                if ("object" == typeof tF[0])
                  for (let FF = 0; FF < tF.length; FF++) {
                    const pF = oF(tF[FF], jF, WF); - 1 === jF[zF].indexOf(pF) && jF[zF].push(pF)
                  } else jF[zF] = tF.slice(0)
            } else jF[zF] = oF(tF, jF, WF);
            else jF[zF] = tF
          } catch (KF) {
            HF.e.Warn(KF.message)
          }
        }
      }
    }
  },
  40227: (FF, jF, pF) => {
    function HF() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (FF => {
        const jF = 16 * Math.random() | 0;
        return ("x" === FF ? jF : 3 & jF | 8).toString(16)
      }))
    }
    pF.d(jF, {
      b: () => HF
    })
  },
  41093: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => HF
    });
    class HF {
      static _CheckLimit(FF, jF) {
        let pF = HF._LogLimitOutputs[FF];
        return pF ? pF.current++ : (pF = {
          limit: jF,
          current: 1
        }, HF._LogLimitOutputs[FF] = pF), pF.current <= pF.limit
      }
      static _GenerateLimitMessage(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const pF = HF._LogLimitOutputs[FF];
        if (!pF || !HF.MessageLimitReached) return;
        const oF = this._Levels[jF];
        pF.current === pF.limit && HF[oF.name](HF.MessageLimitReached.replace(/%LIMIT%/g, "" + pF.limit).replace(/%TYPE%/g, oF.name ?? ""))
      }
      static _AddLogEntry(FF) {
        HF._LogCache = FF + HF._LogCache, HF.OnNewCacheEntry && HF.OnNewCacheEntry(FF)
      }
      static _FormatMessage(FF) {
        const jF = FF => FF < 10 ? "0" + FF : "" + FF,
          pF = new Date;
        return "[" + jF(pF.getHours()) + ":" + jF(pF.getMinutes()) + ":" + jF(pF.getSeconds()) + "]: " + FF
      }
      static _LogDisabled(FF, jF) {}
      static _LogEnabled() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jF = arguments.length > 1 ? arguments[1] : void 0,
          pF = arguments.length > 2 ? arguments[2] : void 0;
        const oF = Array.isArray(jF) ? jF[0] : jF;
        if (void 0 !== pF && !HF._CheckLimit(oF, pF)) return;
        const vF = HF._FormatMessage(oF),
          WF = this._Levels[FF],
          tF = Array.isArray(jF) ? jF.slice(1) : [];
        WF.logFunc && WF.logFunc("BJS - " + vF, ...tF);
        const KF = `<div style='color:${WF.color}'>${vF}</div><br>`;
        HF._AddLogEntry(KF), HF._GenerateLimitMessage(oF, FF)
      }
      static get LogCache() {
        return HF._LogCache
      }
      static ClearLogCache() {
        HF._LogCache = "", HF._LogLimitOutputs = {}, HF.errorsCount = 0
      }
      static set LogLevels(FF) {
        HF.Log = HF._LogDisabled, HF.Warn = HF._LogDisabled, HF.Error = HF._LogDisabled;
        const jF = [HF.MessageLogLevel, HF.WarningLogLevel, HF.ErrorLogLevel];
        for (const pF of jF)
          if ((FF & pF) === pF) {
            const FF = this._Levels[pF];
            HF[FF.name] = HF._LogEnabled.bind(HF, pF)
          }
      }
    }
    HF.NoneLogLevel = 0, HF.MessageLogLevel = 1, HF.WarningLogLevel = 2, HF.ErrorLogLevel = 4, HF.AllLogLevel = 7, HF.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", HF._LogCache = "", HF._LogLimitOutputs = {}, HF._Levels = [{}, {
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
    }], HF.errorsCount = 0, HF.Log = HF._LogEnabled.bind(HF, HF.MessageLogLevel), HF.Warn = HF._LogEnabled.bind(HF, HF.WarningLogLevel), HF.Error = HF._LogEnabled.bind(HF, HF.ErrorLogLevel)
  },
  65694: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      CreateScreenshot: () => VF,
      CreateScreenshotAsync: () => EF,
      CreateScreenshotForFrameGraphAsync: () => AF,
      CreateScreenshotUsingRenderTarget: () => nF,
      CreateScreenshotUsingRenderTargetAsync: () => BF,
      CreateScreenshotWithResizeAsync: () => dF,
      RegisterScreenshotTools: () => SF,
      ScreenshotTools: () => eF
    });
    var HF = pF(43248),
      oF = pF(55221),
      vF = pF(55202),
      WF = pF(42835),
      tF = pF(55210),
      KF = pF(39427),
      zF = pF(39410);
    class CF extends tF.c {
      static _GetDefines(FF) {
        if (!FF) return null;
        return FF.extractDriverInfo().toLowerCase().indexOf("mali") > -1 ? "#define MALI 1\n" : null
      }
      _gatherImports(FF, jF) {
        FF ? (this._webGPUReady = !0, jF.push(Promise.all([pF.e(708).then((() => pF(65949))), pF.e(709).then((() => pF(65952)))]))) : jF.push(Promise.all([pF.e(710).then((() => pF(65955))), pF.e(711).then((() => pF(65958)))]))
      }
      constructor(FF) {
        const jF = {
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: FF,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || KF.e.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          vertexShader: CF.VertexUrl,
          fragmentShader: CF.FragmentUrl,
          uniforms: CF.Uniforms
        };
        super({
          ...jF,
          defines: CF._GetDefines(jF.engine)
        }), this.texelSize = new zF.o(0, 0)
      }
      bind() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        super.bind(FF), this._drawWrapper.effect.setFloat2("texelSize", this.texelSize.x, this.texelSize.y)
      }
    }
    CF.VertexUrl = "fxaa", CF.FragmentUrl = "fxaa", CF.Uniforms = ["texelSize"];
    class qF extends vF.c {
      getClassName() {
        return "FxaaPostProcess"
      }
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          oF = arguments.length > 3 ? arguments[3] : void 0,
          vF = arguments.length > 4 ? arguments[4] : void 0,
          WF = arguments.length > 5 ? arguments[5] : void 0,
          tF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const KF = {
          uniforms: CF.Uniforms,
          size: "number" === typeof jF ? jF : void 0,
          camera: pF,
          samplingMode: oF || HF.g.BILINEAR_SAMPLINGMODE,
          engine: vF,
          reusable: WF,
          textureType: tF,
          ...jF
        };
        super(FF, CF.FragmentUrl, {
          effectWrapper: "number" !== typeof jF && jF.effectWrapper ? void 0 : new CF(FF, vF, KF),
          ...KF
        }), this.onApplyObservable.add((FF => {
          this._effectWrapper.texelSize = this.texelSize
        }))
      }
      static _Parse(FF, jF, pF, HF) {
        return WF.b.Parse((() => new qF(FF.name, FF.options, jF, FF.renderTargetSamplingMode, pF.Gl(), FF.reusable)), FF, pF, HF)
      }
    }
    var gF = pF(41093),
      iF = pF(42910),
      lF = pF(55228),
      sF = pF(55217),
      ZF = pF(42701);
    const yF = 0;
    class JF {
      constructor(FF, jF, pF) {
        this.name = FF, this._parentTask = jF, this._context = pF, this.disabled = !1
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
    class RF extends JF {
      static IsObjectListPass(FF) {
        return void 0 !== FF.setObjectList
      }
      get objectList() {
        return this._objectList
      }
      setObjectList(FF) {
        this._objectList = FF
      }
      constructor(FF, jF, pF, HF) {
        super(FF, jF, pF), this._engine = HF
      }
      _isValid() {
        const FF = super._isValid();
        return FF || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
      }
    }
    class DF extends JF {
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
      constructor(FF, jF, pF, HF) {
        super(FF, jF, pF), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = HF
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
            for (const jF of FF) this._dependencies.add(jF);
          else this._dependencies.add(FF)
      }
      collectDependencies(FF) {
        const jF = this._dependencies.keys();
        for (let pF = jF.next(); !0 !== pF.done; pF = jF.next()) FF.add(pF.value);
        if (void 0 !== this._renderTarget)
          if (Array.isArray(this._renderTarget))
            for (const pF of this._renderTarget) void 0 !== pF && FF.add(pF);
          else FF.add(this._renderTarget);
        void 0 !== this._renderTargetDepth && FF.add(this._renderTargetDepth)
      }
      setOutputLayerAndFaceIndices(FF) {
        const jF = this.frameGraphRenderTarget.renderTargetWrapper;
        if (jF)
          for (const pF of FF) jF.setLayerAndFaceIndex(pF.targetIndex, pF.layerIndex, pF.faceIndex)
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
    var hF = pF(39429);
    class bF {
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
      constructor(FF, jF) {
        this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new hF.d, this.onBeforeTaskExecute = new hF.d, this.onAfterTaskExecute = new hF.d, this.name = FF, this._frameGraph = jF, this._reset()
      }
      _reset() {
        for (const FF of this._passes) FF._dispose();
        for (const FF of this._passesDisabled) FF._dispose();
        this._passes.length = 0, this._passesDisabled.length = 0
      }
      _addPass(FF, jF) {
        jF ? this._passesDisabled.push(FF) : this._passes.push(FF)
      }
      _checkTask() {
        let FF, jF = null,
          pF = null;
        for (const tF of this._passes) {
          const HF = tF._isValid();
          if (HF) throw new Error(`Pass "${tF.name}" is not valid. ${HF}`);
          if (DF.IsRenderPass(tF)) {
            const FF = Array.isArray(tF.renderTarget) ? tF.renderTarget : [tF.renderTarget];
            jF = [];
            for (const pF of FF) void 0 !== pF && jF.push(this._frameGraph.textureManager.getTextureFromHandle(pF));
            pF = void 0 !== tF.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(tF.renderTargetDepth) : null
          } else RF.IsObjectListPass(tF) && (FF = tF.objectList)
        }
        let HF, oF = null,
          vF = [],
          WF = null;
        for (const tF of this._passesDisabled) {
          const FF = tF._isValid();
          if (FF) throw new Error(`Pass "${tF.name}" is not valid. ${FF}`);
          if (DF.IsRenderPass(tF)) {
            const FF = Array.isArray(tF.renderTarget) ? tF.renderTarget : [tF.renderTarget];
            oF = [];
            for (const jF of FF) void 0 !== jF && oF.push(this._frameGraph.textureManager.getTextureFromHandle(jF));
            vF = FF, WF = void 0 !== tF.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(tF.renderTargetDepth) : null
          } else RF.IsObjectListPass(tF) && (HF = tF.objectList)
        }
        if (this._passesDisabled.length > 0) {
          if (!this._checkSameRenderTarget(jF, oF)) {
            let FF = !0;
            for (const jF of vF)
              if (void 0 !== jF && !this._frameGraph.textureManager.isHistoryTexture(jF)) {
                FF = !1;
                break
              } if (!FF) throw new Error(`The output texture of the task "${this.name}" is different when it is enabled or disabled.`)
          }
          if (pF !== WF && null !== WF) throw new Error(`The output depth texture of the task "${this.name}" is different when it is enabled or disabled.`);
          if (FF !== HF && null !== HF) throw new Error(`The output object list of the task "${this.name}" is different when it is enabled or disabled.`)
        }
      }
      _execute() {
        const FF = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
        this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const jF of FF) jF._execute()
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
      _checkSameRenderTarget(FF, jF) {
        if (null === FF || null === jF) return FF === jF;
        if (FF.length !== jF.length) return !1;
        for (let pF = 0; pF < FF.length; pF++)
          if (FF[pF] !== jF[pF]) return !1;
        return !0
      }
    }
    class OF extends bF {
      get alphaMode() {
        return this.postProcess.alphaMode
      }
      set alphaMode(FF) {
        this.postProcess.alphaMode = FF
      }
      get drawWrapper() {
        return this._postProcessDrawWrapper
      }
      constructor(FF, jF, pF) {
        super(FF, jF), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = pF, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture = this._frameGraph.textureManager.createDanglingHandle(), this.outputDepthAttachmentTexture = this._frameGraph.textureManager.createDanglingHandle()
      }
      isReady() {
        return this.postProcess.isReady()
      }
      getClassName() {
        return "FrameGraphPostProcessTask"
      }
      record() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          jF = arguments.length > 1 ? arguments[1] : void 0,
          pF = arguments.length > 2 ? arguments[2] : void 0;
        if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
        const HF = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
        if (HF && (HF.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, HF), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentTexture, this.depthAttachmentTexture), HF) {
          const FF = this._frameGraph.textureManager.getTextureAbsoluteDimensions(HF);
          this._sourceWidth = FF.width, this._sourceHeight = FF.height
        }
        const oF = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
        this._outputWidth = oF.size.width, this._outputHeight = oF.size.height;
        const vF = this._frameGraph.addRenderPass(this.name);
        if (vF.depthReadOnly = this.depthReadOnly, vF.stencilReadOnly = this.stencilReadOnly, vF.addDependencies(this.sourceTexture), vF.setRenderTarget(this.outputTexture), vF.setRenderTargetDepth(this.depthAttachmentTexture), vF.setExecuteFunc((FF => {
            FF.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && FF.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), jF?.(FF), this.viewport && FF.setViewport(this.viewport), FF.applyFullScreenEffect(this._postProcessDrawWrapper, (() => {
              void 0 !== this.sourceTexture && FF.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), pF?.(FF), this.postProcess.bind()
            }), this.stencilState, this.disableColorWrite, this.drawBackFace, this.depthTest, void 0 !== this.viewport), FF.restoreDefaultFramebuffer(), FF.popDebugGroup()
          })), !FF) {
          const FF = this._frameGraph.addRenderPass(this.name + "_disabled", !0);
          FF.depthReadOnly = this.depthReadOnly, FF.stencilReadOnly = this.stencilReadOnly, FF.addDependencies(this.sourceTexture), FF.setRenderTarget(this.outputTexture), FF.setRenderTargetDepth(this.depthAttachmentTexture), FF.setExecuteFunc((FF => {
            void 0 !== this.sourceTexture && 0 === this.alphaMode && (this.viewport && FF.setViewport(this.viewport), FF.copyTexture(this.sourceTexture, void 0, void 0 !== this.viewport))
          }))
        }
        return vF
      }
      dispose() {
        this.postProcess.dispose(), super.dispose()
      }
    }
    class YF extends OF {
      constructor(FF, jF, pF) {
        super(FF, jF, pF || new CF(FF, jF.engine))
      }
      getClassName() {
        return "FrameGraphFXAATask"
      }
      record() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          jF = arguments.length > 1 ? arguments[1] : void 0,
          pF = arguments.length > 2 ? arguments[2] : void 0;
        const HF = super.record(FF, jF, pF);
        return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, HF
      }
    }
    var XF = pF(55226);
    class QF extends OF {
      constructor(FF, jF, pF) {
        super(FF, jF, pF || new XF.h(FF, jF.engine))
      }
      getClassName() {
        return "FrameGraphPassTask"
      }
    }
    var mF = pF(42907),
      IF = pF(42975),
      MF = pF(42938),
      TF = pF(43039),
      LF = pF(39509);
    class xF {
      getRenderCamera(FF) {
        if (this._renderCamera) return this._renderCamera;
        {
          let jF;
          return jF = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, FF && jF && jF.isRigCamera ? jF.rigParent : jF
        }
      }
      setRenderCamera(FF) {
        this._renderCamera = FF
      }
      _getSharedGizmoLight() {
        return this._sharedGizmoLight || (this._sharedGizmoLight = new TF.b("shared gizmo light", new zF.q(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = LF.e.Gray()), this._sharedGizmoLight
      }
      static get DefaultUtilityLayer() {
        return null == xF._DefaultUtilityLayer ? xF._CreateDefaultUtilityLayerFromScene(KF.e.LastCreatedScene) : xF._DefaultUtilityLayer
      }
      static _CreateDefaultUtilityLayerFromScene(FF) {
        return xF._DefaultUtilityLayer = new xF(FF), xF._DefaultUtilityLayer.originalScene.aE.addOnce((() => {
          xF._DefaultUtilityLayer = null
        })), xF._DefaultUtilityLayer
      }
      static get DefaultKeepDepthUtilityLayer() {
        return null == xF._DefaultKeepDepthUtilityLayer ? xF._CreateDefaultKeepUtilityLayerFromScene(KF.e.LastCreatedScene) : xF._DefaultKeepDepthUtilityLayer
      }
      static _CreateDefaultKeepUtilityLayerFromScene(FF) {
        return xF._DefaultKeepDepthUtilityLayer = new xF(FF), xF._DefaultKeepDepthUtilityLayer.utilityLayerScene.autoClearDepthAndStencil = !1, xF._DefaultKeepDepthUtilityLayer.originalScene.aE.addOnce((() => {
          xF._DefaultKeepDepthUtilityLayer = null
        })), xF._DefaultKeepDepthUtilityLayer
      }
      constructor(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.originalScene = FF, this.handleEvents = jF, this._pointerCaptures = {}, this._lastPointerEvents = {}, this._sharedGizmoLight = null, this._renderCamera = null, this.pickUtilitySceneFirst = !0, this.shouldRender = !0, this.onlyCheckPointerDownEvents = !0, this.processAllEvents = !1, this.pickingEnabled = !0, this.onPointerOutObservable = new hF.d, this.utilityLayerScene = new mF.e(FF.Gl(), {
          virtual: !0,
          useFloatingOrigin: FF.floatingOriginMode
        }), this.utilityLayerScene.useRightHandedSystem = FF.useRightHandedSystem, this.utilityLayerScene._allowPostProcessClearColor = !1, this.utilityLayerScene.postProcessesEnabled = !1, this.utilityLayerScene.detachControl(), jF && (this._originalPointerObserver = FF.onPrePointerObservable.add((jF => {
          if (!this.utilityLayerScene.activeCamera) return;
          if (!this.pickingEnabled) return;
          if (!this.processAllEvents && jF.type !== IF.c.POINTERMOVE && jF.type !== IF.c.POINTERUP && jF.type !== IF.c.POINTERDOWN && jF.type !== IF.c.POINTERDOUBLETAP) return;
          this.utilityLayerScene.pointerX = FF.pointerX, this.utilityLayerScene.pointerY = FF.pointerY;
          const pF = jF.event;
          if (FF.isPointerCaptured(pF.pointerId)) return void(this._pointerCaptures[pF.pointerId] = !1);
          const HF = pF => {
              let HF;
              if (jF.nearInteractionPickingInfo) HF = jF.nearInteractionPickingInfo.pickedMesh.TE() == pF ? jF.nearInteractionPickingInfo : new MF.d;
              else if (pF !== this.utilityLayerScene && jF.originalPickingInfo) HF = jF.originalPickingInfo;
              else {
                let oF = null;
                this._renderCamera && (oF = pF._activeCamera, pF._activeCamera = this._renderCamera, jF.ray = null), HF = jF.ray ? pF.pickWithRay(jF.ray) : pF.Di(FF.pointerX, FF.pointerY), oF && (pF._activeCamera = oF)
              }
              return HF
            },
            oF = HF(this.utilityLayerScene);
          if (!jF.ray && oF && (jF.ray = oF.ray), jF.originalPickingInfo?.aimTransform && oF && (oF.aimTransform = jF.originalPickingInfo.aimTransform, oF.gripTransform = jF.originalPickingInfo.gripTransform), this.utilityLayerScene.onPrePointerObservable.notifyObservers(jF), this.onlyCheckPointerDownEvents && jF.type != IF.c.POINTERDOWN) return jF.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new IF.f(jF.type, jF.event, oF), jF.type), void(jF.type === IF.c.POINTERUP && this._pointerCaptures[pF.pointerId] && (this._pointerCaptures[pF.pointerId] = !1));
          if (this.utilityLayerScene.autoClearDepthAndStencil || this.pickUtilitySceneFirst) oF && oF.hit && (jF.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new IF.f(jF.type, jF.event, oF), jF.type), jF.skipOnPointerObservable = !0);
          else {
            const pF = HF(FF),
              vF = jF.event;
            pF && oF && (0 === oF.distance && pF.pickedMesh ? this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(pF.pickedMesh) ? (this._notifyObservers(jF, pF, vF), jF.skipOnPointerObservable = !0) : jF.type === IF.c.POINTERDOWN ? (this._pointerCaptures[vF.pointerId] = !0, this._notifyObservers(jF, pF, vF)) : jF.type !== IF.c.POINTERMOVE && jF.type !== IF.c.POINTERUP || (this._lastPointerEvents[vF.pointerId] && (this.onPointerOutObservable.notifyObservers(vF.pointerId), delete this._lastPointerEvents[vF.pointerId]), this._notifyObservers(jF, pF, vF)) : !this._pointerCaptures[vF.pointerId] && (oF.distance < pF.distance || 0 === pF.distance) ? (this._notifyObservers(jF, oF, vF), jF.skipOnPointerObservable || (jF.skipOnPointerObservable = oF.distance > 0)) : !this._pointerCaptures[vF.pointerId] && oF.distance >= pF.distance && (this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(pF.pickedMesh) ? (this._notifyObservers(jF, pF, vF), jF.skipOnPointerObservable = !0) : (jF.type !== IF.c.POINTERMOVE && jF.type !== IF.c.POINTERUP || this._lastPointerEvents[vF.pointerId] && (this.onPointerOutObservable.notifyObservers(vF.pointerId), delete this._lastPointerEvents[vF.pointerId]), this._notifyObservers(jF, oF, vF))), jF.type === IF.c.POINTERUP && this._pointerCaptures[vF.pointerId] && (this._pointerCaptures[vF.pointerId] = !1))
          }
        })), this._originalPointerObserver && FF.onPrePointerObservable.makeObserverTopPriority(this._originalPointerObserver)), this.utilityLayerScene.autoClear = !1, pF || (this._afterRenderObserver = this.originalScene.onAfterRenderCameraObservable.add((FF => {
          this.shouldRender && FF == this.getRenderCamera() && this.render()
        }))), this._sceneDisposeObserver = this.originalScene.aE.add((() => {
          this.dispose()
        })), this._updateCamera()
      }
      _notifyObservers(FF, jF, pF) {
        FF.skipOnPointerObservable || (this.utilityLayerScene.onPointerObservable.notifyObservers(new IF.f(FF.type, FF.event, jF), FF.type), this._lastPointerEvents[pF.pointerId] = !0)
      }
      render() {
        if (this._updateCamera(), this.utilityLayerScene.activeCamera) {
          const FF = this.utilityLayerScene.activeCamera.TE(),
            jF = this.utilityLayerScene.activeCamera;
          jF._scene = this.utilityLayerScene, jF.leftCamera && (jF.leftCamera._scene = this.utilityLayerScene), jF.rightCamera && (jF.rightCamera._scene = this.utilityLayerScene), this.utilityLayerScene.render(!1), jF._scene = FF, jF.leftCamera && (jF.leftCamera._scene = FF), jF.rightCamera && (jF.rightCamera._scene = FF)
        }
      }
      dispose() {
        this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.aE.remove(this._sceneDisposeObserver), this._originalPointerObserver && this.originalScene.onPrePointerObservable.remove(this._originalPointerObserver), this.utilityLayerScene.dispose()
      }
      _updateCamera() {
        this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
      }
    }
    xF._DefaultUtilityLayer = null, xF._DefaultKeepDepthUtilityLayer = null;
    const fF = {
      FindMainCamera: function(FF) {
        return FF.findMainCamera()
      },
      FindMainObjectRenderer: function(FF) {
        return FF.findMainObjectRenderer()
      },
      CreateUtilityLayerRenderer: function(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const pF = FF.CZ,
          HF = new xF(pF, jF, !0);
        HF.utilityLayerScene.activeCamera = pF.activeCamera;
        let oF = fF.FindMainCamera(pF.frameGraph);
        !oF && pF.cameras.length > 0 && (oF = pF.cameras[0]), oF && (HF.setRenderCamera(oF), HF.utilityLayerScene.activeCamera = oF);
        const vF = pF.onAfterRenderObservable.add((() => {
          HF.render()
        }));
        return HF.utilityLayerScene.aE.addOnce((() => {
          pF.onAfterRenderObservable.remove(vF)
        })), HF
      }
    };
    let aF = null;

    function VF(FF, jF, pF, HF) {
      let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        vF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        WF = arguments.length > 6 ? arguments[6] : void 0,
        tF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        KF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
      const {
        height: zF,
        width: CF
      } = UF(FF, jF, pF);
      if (!zF || !CF) return void gF.e.Error("Invalid 'size' parameter !");
      const qF = jF.TE();
      let lF = qF.activeCamera !== jF;
      if (qF.frameGraph) {
        const FF = fF.FindMainObjectRenderer(qF.frameGraph);
        FF && (lF = FF.camera !== jF)
      }
      lF ? nF(FF, jF, pF, (FF => {
        if (vF) {
          const jF = new Blob([FF]);
          iF.l.DownloadBlob(jF), HF && HF("")
        } else HF && HF(FF)
      }), oF, 1, FF.getCreationOptions().antialias, void 0, void 0, void 0, void 0, WF) : FF.onEndFrameObservable.addOnce((() => {
        aF || (aF = document.createElement("canvas")), aF.width = CF, aF.height = zF;
        const jF = aF.getContext("2d"),
          pF = FF.getRenderingCanvas();
        if (!jF || !pF) return void gF.e.Error("Failed to create screenshot. Rendering context or rendering canvas is not available.");
        const lF = pF.width,
          sF = pF.height,
          ZF = aF.width,
          yF = aF.height,
          JF = ZF / lF,
          RF = yF / sF,
          DF = tF ? Math.max(JF, RF) : Math.min(JF, RF),
          hF = lF * DF,
          bF = sF * DF,
          OF = (ZF - hF) / 2,
          YF = (yF - bF) / 2;
        jF.save(), jF.fillStyle = KF ? qF.clearColor.toHexString() : "rgba(0, 0, 0, 0)", jF.fillRect(0, 0, CF, zF), jF.restore(), jF.drawImage(pF, 0, 0, lF, sF, OF, YF, hF, bF), vF ? (iF.l.EncodeScreenshotCanvasData(aF, void 0, oF, void 0, WF), HF && HF("")) : iF.l.EncodeScreenshotCanvasData(aF, HF, oF, void 0, WF)
      }))
    }
    async function EF(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        oF = arguments.length > 4 ? arguments[4] : void 0,
        vF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        WF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        tF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      return await new Promise(((KF, zF) => {
        VF(FF, jF, pF, (FF => {
          "undefined" !== typeof FF ? KF(FF) : zF(new Error("Data is undefined"))
        }), HF, tF, oF, vF, WF)
      }))
    }
    async function dF(FF, jF, pF, HF) {
      let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        vF = arguments.length > 5 ? arguments[5] : void 0,
        WF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return await new Promise((tF => {
        VF(FF, jF, {
          width: pF,
          height: HF
        }, (() => {
          tF()
        }), oF, !0, vF, WF)
      }))
    }

    function nF(FF, jF, vF, WF) {
      let tF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        KF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
        zF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        CF = arguments.length > 7 ? arguments[7] : void 0,
        iF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        yF = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        JF = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
        RF = arguments.length > 11 ? arguments[11] : void 0,
        DF = arguments.length > 12 ? arguments[12] : void 0,
        hF = arguments.length > 13 ? arguments[13] : void 0,
        bF = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
        OF = arguments.length > 15 ? arguments[15] : void 0;
      const YF = jF.TE();
      if (YF.frameGraph) return void AF(YF.frameGraph, jF, vF, tF, KF, zF, CF, RF, hF, !WF).then((FF => {
        WF && WF(FF)
      }));
      const {
        height: XF,
        width: QF,
        finalWidth: mF,
        finalHeight: IF
      } = UF(FF, jF, vF), MF = {
        width: QF,
        height: XF
      };
      if (!XF || !QF) return void gF.e.Error("Invalid 'size' parameter !");
      FF.skipFrameRender = !0;
      const TF = FF.getRenderWidth,
        LF = FF.getRenderHeight;
      FF.getRenderWidth = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && FF._currentRenderTarget ? FF._currentRenderTarget.width : QF
      }, FF.getRenderHeight = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && FF._currentRenderTarget ? FF._currentRenderTarget.height : XF
      }, FF.onResizeObservable.hasObservers() && FF.onResizeObservable.notifyObservers(FF);
      const xF = new oF.d("screenShot", MF, YF, !1, !1, 0, !1, HF.g.BILINEAR_SAMPLINGMODE, void 0, yF, void 0, void 0, void 0, KF);
      xF.renderList = YF.meshes.slice(), xF.samples = KF, xF.renderSprites = iF, xF.activeCamera = jF, xF.forceLayerMaskCheck = JF, DF?.(xF);
      const fF = hF || lF.DumpData,
        aF = () => {
          YF.incrementRenderId(), YF.resetCachedMaterial(), (0, ZF.f)((() => xF.isReadyForRendering() && jF.isReady(!0)), (() => {
            FF.onEndFrameObservable.addOnce((() => {
              mF === QF && IF === XF ? xF.readPixels(void 0, void 0, void 0, !1).then((FF => {
                fF(QF, XF, FF, WF, tF, CF, !0, void 0, RF), xF.dispose()
              })) : (FF.isWebGPU ? pF.e(704).then((() => pF(65908))) : pF.e(705).then((() => pF(65917)))).then((async () => await (0, sF.d)("pass", xF.getInternalTexture(), YF, void 0, void 0, void 0, mF, IF).then((jF => {
                FF._readTexturePixels(jF, mF, IF, -1, 0, null, !0, !1, 0, 0).then((FF => {
                  fF(mF, IF, FF, WF, tF, CF, !0, void 0, RF), jF.dispose()
                }))
              }))))
            })), YF.incrementRenderId(), YF.resetCachedMaterial();
            const HF = YF.activeCamera,
              oF = YF.activeCameras,
              vF = jF.outputRenderTarget,
              KF = YF.spritesEnabled;
            YF.activeCamera = jF, YF.activeCameras = null, jF.outputRenderTarget = xF, YF.spritesEnabled = iF;
            const zF = YF.meshes;
            YF.meshes = xF.renderList || YF.meshes;
            try {
              YF.render()
            } finally {
              YF.activeCamera = HF, YF.activeCameras = oF, jF.outputRenderTarget = vF, YF.spritesEnabled = KF, YF.meshes = zF, FF.getRenderWidth = TF, FF.getRenderHeight = LF, FF.onResizeObservable.hasObservers() && FF.onResizeObservable.notifyObservers(FF), jF.getProjectionMatrix(!0), FF.skipFrameRender = !1
            }
          }), (() => {
            FF.skipFrameRender = !1, FF.getRenderWidth = TF, FF.getRenderHeight = LF, OF?.()
          }), void 0, bF)
        };
      if (zF) {
        const FF = new qF("antialiasing", 1, YF.activeCamera);
        xF.addPostProcess(FF), FF.autoClear = !0, FF.onEffectCreatedObservable.addOnce((FF => {
          FF.isReady() ? aF() : FF.onCompiled = () => {
            aF()
          }
        }))
      } else aF()
    }
    async function BF(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        vF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        WF = arguments.length > 6 ? arguments[6] : void 0,
        tF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        KF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        zF = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
        CF = arguments.length > 10 ? arguments[10] : void 0,
        qF = arguments.length > 11 ? arguments[11] : void 0,
        gF = arguments.length > 12 ? arguments[12] : void 0;
      return await new Promise(((iF, lF) => {
        nF(FF, jF, pF, (FF => {
          "undefined" !== typeof FF ? iF(FF) : lF(new Error("Data is undefined"))
        }), HF, oF, vF, WF, tF, KF, zF, CF, qF, gF)
      }))
    }
    async function AF(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        vF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        WF = arguments.length > 6 ? arguments[6] : void 0,
        tF = arguments.length > 7 ? arguments[7] : void 0,
        KF = arguments.length > 8 ? arguments[8] : void 0,
        zF = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        CF = arguments.length > 10 ? arguments[10] : void 0;
      const qF = FF.engine,
        gF = FF.textureManager,
        {
          height: iF,
          width: sF,
          finalWidth: ZF,
          finalHeight: JF
        } = UF(qF, jF, pF),
        RF = {
          width: sF,
          height: iF
        },
        DF = KF || lF.DumpData,
        hF = FF.tasks,
        bF = hF.length,
        OF = FF.pausedExecution,
        XF = qF.getCaps().parallelShaderCompile;
      gF.setBackBufferTextures(0, 0, {
        size: RF,
        options: {
          createMipMaps: !1,
          samples: oF,
          types: [0],
          formats: [5],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot color"]
        },
        sizeIsPercentage: !1
      }, {
        size: RF,
        options: {
          createMipMaps: !1,
          samples: oF,
          types: [0],
          formats: [qF.isStencilEnable ? 13 : 14],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot depth"]
        },
        sizeIsPercentage: !1
      });
      let mF = yF;
      if (vF) {
        const jF = new YF("fxaa", FF);
        jF.sourceTexture = mF, mF = jF.outputTexture, FF.addTask(jF)
      }
      if (ZF !== sF || JF !== iF) {
        const jF = new QF("pass", FF);
        jF.sourceTexture = mF, jF.targetTexture = FF.textureManager.createRenderTargetTexture("pass_output", {
          size: {
            width: ZF,
            height: JF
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
        }), mF = jF.outputTexture, FF.addTask(jF)
      }
      const IF = fF.FindMainObjectRenderer(FF);
      let MF = null;
      IF && (MF = IF.camera, IF.camera = jF), qF.getCaps().parallelShaderCompile = void 0, await FF.buildAsync();
      const TF = CF ?? (gF.hasHistoryTextures ? 32 : 1);
      for (let lF = 0; lF < TF; ++lF) FF.execute();
      FF.pausedExecution = !0, qF.getCaps().parallelShaderCompile = XF;
      for (let lF = bF; lF < hF.length; ++lF) FF.tasks[lF].dispose();
      FF.tasks.length = bF, IF && MF && (IF.camera = MF);
      const LF = FF.textureManager.getTextureFromHandle(mF);
      return LF.incrementReferences(), gF.resetBackBufferTextures(), await FF.buildAsync(), FF.pausedExecution = OF, new Promise((FF => {
        qF._readTexturePixels(LF, ZF, JF, -1, 0, null, !0, !1, 0, 0).then((async jF => {
          LF.dispose(), DF(ZF, JF, jF, zF ? void 0 : jF => FF(jF), HF, WF, !0, void 0, tF), zF && FF(null)
        }))
      }))
    }

    function UF(FF, jF, pF) {
      let HF = 0,
        oF = 0,
        vF = 0,
        WF = 0;
      if ("object" === typeof pF) {
        const tF = pF.precision ? Math.abs(pF.precision) : 1;
        pF.width && pF.height ? (HF = pF.height * tF, oF = pF.width * tF) : pF.width && !pF.height ? (oF = pF.width * tF, HF = Math.round(oF / FF.getAspectRatio(jF))) : pF.height && !pF.width ? (HF = pF.height * tF, oF = Math.round(HF * FF.getAspectRatio(jF))) : (oF = Math.round(FF.getRenderWidth() * tF), HF = Math.round(oF / FF.getAspectRatio(jF))), pF.finalWidth && pF.finalHeight ? (WF = pF.finalHeight, vF = pF.finalWidth) : pF.finalWidth && !pF.finalHeight ? (vF = pF.finalWidth, WF = Math.round(vF / FF.getAspectRatio(jF))) : pF.finalHeight && !pF.finalWidth ? (WF = pF.finalHeight, vF = Math.round(WF * FF.getAspectRatio(jF))) : (vF = oF, WF = HF)
      } else isNaN(pF) || (HF = pF, oF = pF, vF = pF, WF = pF);
      return oF && (oF = Math.floor(oF)), HF && (HF = Math.floor(HF)), vF && (vF = Math.floor(vF)), WF && (WF = Math.floor(WF)), {
        height: 0 | HF,
        width: 0 | oF,
        finalWidth: 0 | vF,
        finalHeight: 0 | WF
      }
    }
    const eF = {
      CreateScreenshot: VF,
      CreateScreenshotAsync: EF,
      CreateScreenshotWithResizeAsync: dF,
      CreateScreenshotUsingRenderTarget: nF,
      CreateScreenshotUsingRenderTargetAsync: BF,
      CreateScreenshotForFrameGraphAsync: AF
    };
    let GF = !1;

    function SF() {
      if (GF) return;
      GF = !0;
      iF.l.CreateScreenshot = VF, iF.l.CreateScreenshotAsync = EF, iF.l.CreateScreenshotUsingRenderTarget = nF, iF.l.CreateScreenshotUsingRenderTargetAsync = BF
    }
    SF()
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);