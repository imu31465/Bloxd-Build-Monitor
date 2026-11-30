export const id = 278;
export const ids = [278, 279];
export const modules = {
  42796: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => bC,
      h: () => hC
    });
    var oC = lC(42530),
      aC = lC(42534),
      PC = lC(39144),
      AC = lC(39268),
      KC = lC(42801),
      LC = lC(42763),
      vC = lC(39182);
    let bC = (() => {
        var CC;
        let DC, lC, LC = KC.e,
          vC = [],
          bC = [],
          cC = [],
          hC = [];
        return CC = class extends LC {
          constructor(CC, DC, lC, aC) {
            super(CC, lC, aC), this.groundColor = (0, oC.k)(this, vC, new AC.e(0, 0, 0)), this.direction = ((0, oC.k)(this, bC), (0, oC.k)(this, cC, void 0)), (0, oC.k)(this, hC), this.direction = DC || PC.k.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(CC) {
            return this.direction = PC.k.Normalize(CC.subtract(PC.k.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(CC, DC) {
            const lC = PC.k.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", lC.x, lC.y, lC.z, 0, DC), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), DC), this
          }
          transferToNodeMaterialEffect(CC, DC) {
            const lC = PC.k.Normalize(this.direction);
            return CC.setFloat3(DC, lC.x, lC.y, lC.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = PC.d.Identity()), this._worldMatrix
          }
          getTypeID() {
            return KC.e.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(CC, DC) {
            CC["HEMILIGHT" + DC] = !0
          }
        }, (() => {
          const PC = "function" === typeof Symbol && Symbol.metadata ? Object.create(LC[Symbol.metadata] ?? null) : void 0;
          DC = [(0, aC.l)()], lC = [(0, aC.F)()], (0, oC.g)(null, null, DC, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: CC => "groundColor" in CC,
              get: CC => CC.groundColor,
              set: (CC, DC) => {
                CC.groundColor = DC
              }
            },
            metadata: PC
          }, vC, bC), (0, oC.g)(null, null, lC, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: CC => "direction" in CC,
              get: CC => CC.direction,
              set: (CC, DC) => {
                CC.direction = DC
              }
            },
            metadata: PC
          }, cC, hC), PC && Object.defineProperty(CC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: PC
          })
        })(), CC
      })(),
      cC = !1;

    function hC() {
      cC || (cC = !0, LC.c.AddNodeConstructor("Light_Type_3", ((CC, DC) => () => new bC(CC, PC.k.Zero(), DC))), (0, vC.f)("BABYLON.HemisphericLight", bC))
    }
  },
  39847: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => aC
    });
    var oC = lC(39854);
    class aC {
      static GetPlanes(CC) {
        const DC = [];
        for (let lC = 0; lC < 6; lC++) DC.push(new oC.c(0, 0, 0, 0));
        return aC.GetPlanesToRef(CC, DC), DC
      }
      static GetNearPlaneToRef(CC, DC) {
        const lC = CC.m;
        DC.normal.x = lC[3] + lC[2], DC.normal.y = lC[7] + lC[6], DC.normal.z = lC[11] + lC[10], DC.d = lC[15] + lC[14], DC.normalize()
      }
      static GetFarPlaneToRef(CC, DC) {
        const lC = CC.m;
        DC.normal.x = lC[3] - lC[2], DC.normal.y = lC[7] - lC[6], DC.normal.z = lC[11] - lC[10], DC.d = lC[15] - lC[14], DC.normalize()
      }
      static GetLeftPlaneToRef(CC, DC) {
        const lC = CC.m;
        DC.normal.x = lC[3] + lC[0], DC.normal.y = lC[7] + lC[4], DC.normal.z = lC[11] + lC[8], DC.d = lC[15] + lC[12], DC.normalize()
      }
      static GetRightPlaneToRef(CC, DC) {
        const lC = CC.m;
        DC.normal.x = lC[3] - lC[0], DC.normal.y = lC[7] - lC[4], DC.normal.z = lC[11] - lC[8], DC.d = lC[15] - lC[12], DC.normalize()
      }
      static GetTopPlaneToRef(CC, DC) {
        const lC = CC.m;
        DC.normal.x = lC[3] - lC[1], DC.normal.y = lC[7] - lC[5], DC.normal.z = lC[11] - lC[9], DC.d = lC[15] - lC[13], DC.normalize()
      }
      static GetBottomPlaneToRef(CC, DC) {
        const lC = CC.m;
        DC.normal.x = lC[3] + lC[1], DC.normal.y = lC[7] + lC[5], DC.normal.z = lC[11] + lC[9], DC.d = lC[15] + lC[13], DC.normalize()
      }
      static GetPlanesToRef(CC, DC) {
        aC.GetNearPlaneToRef(CC, DC[0]), aC.GetFarPlaneToRef(CC, DC[1]), aC.GetLeftPlaneToRef(CC, DC[2]), aC.GetRightPlaneToRef(CC, DC[3]), aC.GetTopPlaneToRef(CC, DC[4]), aC.GetBottomPlaneToRef(CC, DC[5])
      }
      static IsPointInFrustum(CC, DC) {
        for (let lC = 0; lC < 6; lC++)
          if (DC[lC].dotCoordinate(CC) < 0) return !1;
        return !0
      }
    }
  },
  39854: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => aC
    });
    var oC = lC(39144);
    class aC {
      constructor(CC, DC, lC, aC) {
        this.normal = new oC.k(CC, DC, lC), this.d = aC
      }
      OaC() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new aC(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let CC = this.normal.getHashCode();
        return CC = 397 * CC ^ this.d, CC
      }
      normalize() {
        const CC = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let DC = 0;
        return 0 !== CC && (DC = 1 / CC), this.normal.x *= DC, this.normal.y *= DC, this.normal.z *= DC, this.d *= DC, this
      }
      transform(CC) {
        const DC = aC._TmpMatrix;
        CC.invertToRef(DC);
        const lC = DC.m,
          oC = this.normal.x,
          PC = this.normal.y,
          AC = this.normal.z,
          KC = this.d,
          LC = oC * lC[0] + PC * lC[1] + AC * lC[2] + KC * lC[3],
          vC = oC * lC[4] + PC * lC[5] + AC * lC[6] + KC * lC[7],
          bC = oC * lC[8] + PC * lC[9] + AC * lC[10] + KC * lC[11],
          cC = oC * lC[12] + PC * lC[13] + AC * lC[14] + KC * lC[15];
        return new aC(LC, vC, bC, cC)
      }
      dotCoordinate(CC) {
        return this.normal.x * CC.x + this.normal.y * CC.y + this.normal.z * CC.z + this.d
      }
      copyFromPoints(CC, DC, lC) {
        const oC = DC.x - CC.x,
          aC = DC.y - CC.y,
          PC = DC.z - CC.z,
          AC = lC.x - CC.x,
          KC = lC.y - CC.y,
          LC = lC.z - CC.z,
          vC = aC * LC - PC * KC,
          bC = PC * AC - oC * LC,
          cC = oC * KC - aC * AC,
          hC = Math.sqrt(vC * vC + bC * bC + cC * cC);
        let kC;
        return kC = 0 !== hC ? 1 / hC : 0, this.normal.x = vC * kC, this.normal.y = bC * kC, this.normal.z = cC * kC, this.d = -(this.normal.x * CC.x + this.normal.y * CC.y + this.normal.z * CC.z), this
      }
      isFrontFacingTo(CC, DC) {
        return oC.k.Dot(this.normal, CC) <= DC
      }
      signedDistanceTo(CC) {
        return oC.k.Dot(CC, this.normal) + this.d
      }
      static FromArray(CC) {
        return new aC(CC[0], CC[1], CC[2], CC[3])
      }
      static FromPoints(CC, DC, lC) {
        const oC = new aC(0, 0, 0, 0);
        return oC.copyFromPoints(CC, DC, lC), oC
      }
      static FromPositionAndNormal(CC, DC) {
        const lC = new aC(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(CC, DC, lC)
      }
      static FromPositionAndNormalToRef(CC, DC, lC) {
        return lC.normal.mF(DC), lC.normal.normalize(), lC.d = -CC.dot(lC.normal), lC
      }
      static SignedDistanceToPlaneFromPositionAndNormal(CC, DC, lC) {
        const aC = -(DC.x * CC.x + DC.y * CC.y + DC.z * CC.z);
        return oC.k.Dot(lC, DC) + aC
      }
    }
    aC._TmpMatrix = oC.d.Identity()
  },
  40182: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC
    });
    class oC {
      constructor(CC, DC, lC, oC) {
        this.x = CC, this.y = DC, this.width = lC, this.height = oC
      }
      toGlobal(CC, DC) {
        return new oC(this.x * CC, this.y * DC, this.width * CC, this.height * DC)
      }
      toGlobalToRef(CC, DC, lC) {
        return lC.x = this.x * CC, lC.y = this.y * DC, lC.width = this.width * CC, lC.height = this.height * DC, this
      }
      clone() {
        return new oC(this.x, this.y, this.width, this.height)
      }
    }
  },
  40806: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC
    });
    var oC = lC(40814);
    const aC = (CC, DC, lC) => CC ? CC.getClassName && "Mesh" === CC.getClassName() ? null : !CC.getClassName || "SubMesh" !== CC.getClassName() && "PhysicsBody" !== CC.getClassName() ? CC.clone ? CC.clone() : Array.isArray(CC) ? CC.slice() : lC && "object" === typeof CC ? {
      ...CC
    } : null : CC.clone(DC) : null;
    class PC {
      static DeepCopy(CC, DC, lC, PC) {
        let AC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const KC = function(CC) {
          const DC = [];
          do {
            const lC = Object.getOwnPropertyNames(CC);
            for (const CC of lC) - 1 === DC.indexOf(CC) && DC.push(CC)
          } while (CC = Object.getPrototypeOf(CC));
          return DC
        }(CC);
        for (const vC of KC) {
          if ("_" === vC[0] && (!PC || -1 === PC.indexOf(vC))) continue;
          if (vC.endsWith("Observable")) continue;
          if (lC && -1 !== lC.indexOf(vC)) continue;
          const KC = CC[vC],
            bC = typeof KC;
          if ("function" !== bC) try {
            if ("object" === bC)
              if (KC instanceof Uint8Array) DC[vC] = Uint8Array.from(KC);
              else if (KC instanceof Array) {
              if (DC[vC] = [], KC.length > 0)
                if ("object" == typeof KC[0])
                  for (let CC = 0; CC < KC.length; CC++) {
                    const lC = aC(KC[CC], DC, AC); - 1 === DC[vC].indexOf(lC) && DC[vC].push(lC)
                  } else DC[vC] = KC.slice(0)
            } else DC[vC] = aC(KC, DC, AC);
            else DC[vC] = KC
          } catch (LC) {
            oC.c.Warn(LC.message)
          }
        }
      }
    }
  },
  40003: (CC, DC, lC) => {
    function oC() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (CC => {
        const DC = 16 * Math.random() | 0;
        return ("x" === CC ? DC : 3 & DC | 8).toString(16)
      }))
    }
    lC.d(DC, {
      e: () => oC
    })
  },
  40814: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => oC
    });
    class oC {
      static _CheckLimit(CC, DC) {
        let lC = oC._LogLimitOutputs[CC];
        return lC ? lC.current++ : (lC = {
          limit: DC,
          current: 1
        }, oC._LogLimitOutputs[CC] = lC), lC.current <= lC.limit
      }
      static _GenerateLimitMessage(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const lC = oC._LogLimitOutputs[CC];
        if (!lC || !oC.MessageLimitReached) return;
        const aC = this._Levels[DC];
        lC.current === lC.limit && oC[aC.name](oC.MessageLimitReached.replace(/%LIMIT%/g, "" + lC.limit).replace(/%TYPE%/g, aC.name ?? ""))
      }
      static _AddLogEntry(CC) {
        oC._LogCache = CC + oC._LogCache, oC.OnNewCacheEntry && oC.OnNewCacheEntry(CC)
      }
      static _FormatMessage(CC) {
        const DC = CC => CC < 10 ? "0" + CC : "" + CC,
          lC = new Date;
        return "[" + DC(lC.getHours()) + ":" + DC(lC.getMinutes()) + ":" + DC(lC.getSeconds()) + "]: " + CC
      }
      static _LogDisabled(CC, DC) {}
      static _LogEnabled() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          DC = arguments.length > 1 ? arguments[1] : void 0,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        const aC = Array.isArray(DC) ? DC[0] : DC;
        if (void 0 !== lC && !oC._CheckLimit(aC, lC)) return;
        const PC = oC._FormatMessage(aC),
          AC = this._Levels[CC],
          KC = Array.isArray(DC) ? DC.slice(1) : [];
        AC.logFunc && AC.logFunc("BJS - " + PC, ...KC);
        const LC = `<div style='color:${AC.color}'>${PC}</div><br>`;
        oC._AddLogEntry(LC), oC._GenerateLimitMessage(aC, CC)
      }
      static get LogCache() {
        return oC._LogCache
      }
      static ClearLogCache() {
        oC._LogCache = "", oC._LogLimitOutputs = {}, oC.errorsCount = 0
      }
      static set LogLevels(CC) {
        oC.Log = oC._LogDisabled, oC.Warn = oC._LogDisabled, oC.Error = oC._LogDisabled;
        const DC = [oC.MessageLogLevel, oC.WarningLogLevel, oC.ErrorLogLevel];
        for (const lC of DC)
          if ((CC & lC) === lC) {
            const CC = this._Levels[lC];
            oC[CC.name] = oC._LogEnabled.bind(oC, lC)
          }
      }
    }
    oC.NoneLogLevel = 0, oC.MessageLogLevel = 1, oC.WarningLogLevel = 2, oC.ErrorLogLevel = 4, oC.AllLogLevel = 7, oC.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", oC._LogCache = "", oC._LogLimitOutputs = {}, oC._Levels = [{}, {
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
    }], oC.errorsCount = 0, oC.Log = oC._LogEnabled.bind(oC, oC.MessageLogLevel), oC.Warn = oC._LogEnabled.bind(oC, oC.WarningLogLevel), oC.Error = oC._LogEnabled.bind(oC, oC.ErrorLogLevel)
  },
  65028: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      CreateScreenshot: () => eC,
      CreateScreenshotAsync: () => qC,
      CreateScreenshotForFrameGraphAsync: () => OC,
      CreateScreenshotUsingRenderTarget: () => FC,
      CreateScreenshotUsingRenderTargetAsync: () => JC,
      CreateScreenshotWithResizeAsync: () => tC,
      RegisterScreenshotTools: () => mC,
      ScreenshotTools: () => HC
    });
    var oC = lC(43006),
      aC = lC(54694),
      PC = lC(54675),
      AC = lC(42557),
      KC = lC(54683),
      LC = lC(39165),
      vC = lC(39144);
    class bC extends KC.g {
      static _GetDefines(CC) {
        if (!CC) return null;
        return CC.extractDriverInfo().toLowerCase().indexOf("mali") > -1 ? "#define MALI 1\n" : null
      }
      _gatherImports(CC, DC) {
        CC ? (this._webGPUReady = !0, DC.push(Promise.all([lC.e(698).then((() => lC(65279))), lC.e(699).then((() => lC(65283)))]))) : DC.push(Promise.all([lC.e(700).then((() => lC(65286))), lC.e(701).then((() => lC(65295)))]))
      }
      constructor(CC) {
        const DC = {
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: CC,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || LC.b.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          vertexShader: bC.VertexUrl,
          fragmentShader: bC.FragmentUrl,
          uniforms: bC.Uniforms
        };
        super({
          ...DC,
          defines: bC._GetDefines(DC.engine)
        }), this.texelSize = new vC.i(0, 0)
      }
      bind() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        super.bind(CC), this._drawWrapper.effect.setFloat2("texelSize", this.texelSize.x, this.texelSize.y)
      }
    }
    bC.VertexUrl = "fxaa", bC.FragmentUrl = "fxaa", bC.Uniforms = ["texelSize"];
    class cC extends PC.d {
      getClassName() {
        return "FxaaPostProcess"
      }
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          aC = arguments.length > 3 ? arguments[3] : void 0,
          PC = arguments.length > 4 ? arguments[4] : void 0,
          AC = arguments.length > 5 ? arguments[5] : void 0,
          KC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const LC = {
          uniforms: bC.Uniforms,
          size: "number" === typeof DC ? DC : void 0,
          camera: lC,
          samplingMode: aC || oC.c.BILINEAR_SAMPLINGMODE,
          engine: PC,
          reusable: AC,
          textureType: KC,
          ...DC
        };
        super(CC, bC.FragmentUrl, {
          effectWrapper: "number" !== typeof DC && DC.effectWrapper ? void 0 : new bC(CC, PC, LC),
          ...LC
        }), this.onApplyObservable.add((CC => {
          this._effectWrapper.texelSize = this.texelSize
        }))
      }
      static _Parse(CC, DC, lC, oC) {
        return AC.e.Parse((() => new cC(CC.name, CC.options, DC, CC.renderTargetSamplingMode, lC.eQ(), CC.reusable)), CC, lC, oC)
      }
    }
    var hC = lC(40814),
      kC = lC(42651),
      QC = lC(54708),
      rC = lC(54691),
      yC = lC(42417);
    const iC = 0;
    class XC {
      constructor(CC, DC, lC) {
        this.name = CC, this._parentTask = DC, this._context = lC, this.disabled = !1
      }
      setInitializeFunc(CC) {
        this._initFunc = CC
      }
      setExecuteFunc(CC) {
        this._executeFunc = CC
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
    class RC extends XC {
      static IsObjectListPass(CC) {
        return void 0 !== CC.setObjectList
      }
      get objectList() {
        return this._objectList
      }
      setObjectList(CC) {
        this._objectList = CC
      }
      constructor(CC, DC, lC, oC) {
        super(CC, DC, lC), this._engine = oC
      }
      _isValid() {
        const CC = super._isValid();
        return CC || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
      }
    }
    class EC extends XC {
      static IsRenderPass(CC) {
        return void 0 !== CC.setRenderTarget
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
      constructor(CC, DC, lC, oC) {
        super(CC, DC, lC), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = oC
      }
      setRenderTarget(CC) {
        this._renderTarget = CC
      }
      setRenderTargetDepth(CC) {
        this._renderTargetDepth = CC
      }
      addDependencies(CC) {
        if (void 0 !== CC)
          if (Array.isArray(CC))
            for (const DC of CC) this._dependencies.add(DC);
          else this._dependencies.add(CC)
      }
      collectDependencies(CC) {
        const DC = this._dependencies.keys();
        for (let lC = DC.next(); !0 !== lC.done; lC = DC.next()) CC.add(lC.value);
        if (void 0 !== this._renderTarget)
          if (Array.isArray(this._renderTarget))
            for (const lC of this._renderTarget) void 0 !== lC && CC.add(lC);
          else CC.add(this._renderTarget);
        void 0 !== this._renderTargetDepth && CC.add(this._renderTargetDepth)
      }
      setOutputLayerAndFaceIndices(CC) {
        const DC = this.frameGraphRenderTarget.renderTargetWrapper;
        if (DC)
          for (const lC of CC) DC.setLayerAndFaceIndex(lC.targetIndex, lC.layerIndex, lC.faceIndex)
      }
      _initialize() {
        this._frameGraphRenderTarget = this._context.createRenderTarget(this.name, this._renderTarget, this._renderTargetDepth, this.depthReadOnly, this.stencilReadOnly), super._initialize()
      }
      _execute() {
        this._context.bindRenderTarget(this._frameGraphRenderTarget), super._execute(), this._context.restoreDefaultFramebuffer()
      }
      _isValid() {
        const CC = super._isValid();
        return CC || (void 0 !== this._renderTarget || void 0 !== this.renderTargetDepth ? null : "Render target and render target depth cannot both be undefined.")
      }
      _dispose() {
        this._frameGraphRenderTarget?.dispose()
      }
    }
    var xC = lC(39174);
    class nC {
      get name() {
        return this._name
      }
      set name(CC) {
        this._name = CC
      }
      get disabled() {
        return this._disabled
      }
      set disabled(CC) {
        this._disabled = CC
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
      constructor(CC, DC) {
        this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new xC.c, this.onBeforeTaskExecute = new xC.c, this.onAfterTaskExecute = new xC.c, this.name = CC, this._frameGraph = DC, this._reset()
      }
      _reset() {
        for (const CC of this._passes) CC._dispose();
        for (const CC of this._passesDisabled) CC._dispose();
        this._passes.length = 0, this._passesDisabled.length = 0
      }
      _addPass(CC, DC) {
        DC ? this._passesDisabled.push(CC) : this._passes.push(CC)
      }
      _checkTask() {
        let CC, DC = null,
          lC = null;
        for (const KC of this._passes) {
          const oC = KC._isValid();
          if (oC) throw new Error(`Pass "${KC.name}" is not valid. ${oC}`);
          if (EC.IsRenderPass(KC)) {
            const CC = Array.isArray(KC.renderTarget) ? KC.renderTarget : [KC.renderTarget];
            DC = [];
            for (const lC of CC) void 0 !== lC && DC.push(this._frameGraph.textureManager.getTextureFromHandle(lC));
            lC = void 0 !== KC.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(KC.renderTargetDepth) : null
          } else RC.IsObjectListPass(KC) && (CC = KC.objectList)
        }
        let oC, aC = null,
          PC = [],
          AC = null;
        for (const KC of this._passesDisabled) {
          const CC = KC._isValid();
          if (CC) throw new Error(`Pass "${KC.name}" is not valid. ${CC}`);
          if (EC.IsRenderPass(KC)) {
            const CC = Array.isArray(KC.renderTarget) ? KC.renderTarget : [KC.renderTarget];
            aC = [];
            for (const DC of CC) void 0 !== DC && aC.push(this._frameGraph.textureManager.getTextureFromHandle(DC));
            PC = CC, AC = void 0 !== KC.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(KC.renderTargetDepth) : null
          } else RC.IsObjectListPass(KC) && (oC = KC.objectList)
        }
        if (this._passesDisabled.length > 0) {
          if (!this._checkSameRenderTarget(DC, aC)) {
            let CC = !0;
            for (const DC of PC)
              if (void 0 !== DC && !this._frameGraph.textureManager.isHistoryTexture(DC)) {
                CC = !1;
                break
              } if (!CC) throw new Error(`The output texture of the task "${this.name}" is different when it is enabled or disabled.`)
          }
          if (lC !== AC && null !== AC) throw new Error(`The output depth texture of the task "${this.name}" is different when it is enabled or disabled.`);
          if (CC !== oC && null !== oC) throw new Error(`The output object list of the task "${this.name}" is different when it is enabled or disabled.`)
        }
      }
      _execute() {
        const CC = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
        this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const DC of CC) DC._execute()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
        this.onAfterTaskExecute.notifyObservers(this)
      }
      _initializePasses() {
        this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const CC of this._passes) CC._initialize();
          for (const CC of this._passesDisabled) CC._initialize()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
      }
      _checkSameRenderTarget(CC, DC) {
        if (null === CC || null === DC) return CC === DC;
        if (CC.length !== DC.length) return !1;
        for (let lC = 0; lC < CC.length; lC++)
          if (CC[lC] !== DC[lC]) return !1;
        return !0
      }
    }
    class wC extends nC {
      get alphaMode() {
        return this.postProcess.alphaMode
      }
      set alphaMode(CC) {
        this.postProcess.alphaMode = CC
      }
      get drawWrapper() {
        return this._postProcessDrawWrapper
      }
      constructor(CC, DC, lC) {
        super(CC, DC), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = lC, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture = this._frameGraph.textureManager.createDanglingHandle(), this.outputDepthAttachmentTexture = this._frameGraph.textureManager.createDanglingHandle()
      }
      isReady() {
        return this.postProcess.isReady()
      }
      getClassName() {
        return "FrameGraphPostProcessTask"
      }
      record() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          DC = arguments.length > 1 ? arguments[1] : void 0,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
        const oC = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
        if (oC && (oC.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, oC), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentTexture, this.depthAttachmentTexture), oC) {
          const CC = this._frameGraph.textureManager.getTextureAbsoluteDimensions(oC);
          this._sourceWidth = CC.width, this._sourceHeight = CC.height
        }
        const aC = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
        this._outputWidth = aC.size.width, this._outputHeight = aC.size.height;
        const PC = this._frameGraph.addRenderPass(this.name);
        if (PC.depthReadOnly = this.depthReadOnly, PC.stencilReadOnly = this.stencilReadOnly, PC.addDependencies(this.sourceTexture), PC.setRenderTarget(this.outputTexture), PC.setRenderTargetDepth(this.depthAttachmentTexture), PC.setExecuteFunc((CC => {
            CC.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && CC.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), DC?.(CC), this.viewport && CC.setViewport(this.viewport), CC.applyFullScreenEffect(this._postProcessDrawWrapper, (() => {
              void 0 !== this.sourceTexture && CC.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), lC?.(CC), this.postProcess.bind()
            }), this.stencilState, this.disableColorWrite, this.drawBackFace, this.depthTest, void 0 !== this.viewport), CC.restoreDefaultFramebuffer(), CC.popDebugGroup()
          })), !CC) {
          const CC = this._frameGraph.addRenderPass(this.name + "_disabled", !0);
          CC.depthReadOnly = this.depthReadOnly, CC.stencilReadOnly = this.stencilReadOnly, CC.addDependencies(this.sourceTexture), CC.setRenderTarget(this.outputTexture), CC.setRenderTargetDepth(this.depthAttachmentTexture), CC.setExecuteFunc((CC => {
            void 0 !== this.sourceTexture && 0 === this.alphaMode && (this.viewport && CC.setViewport(this.viewport), CC.copyTexture(this.sourceTexture, void 0, void 0 !== this.viewport))
          }))
        }
        return PC
      }
      dispose() {
        this.postProcess.dispose(), super.dispose()
      }
    }
    class uC extends wC {
      constructor(CC, DC, lC) {
        super(CC, DC, lC || new bC(CC, DC.engine))
      }
      getClassName() {
        return "FrameGraphFXAATask"
      }
      record() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          DC = arguments.length > 1 ? arguments[1] : void 0,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        const oC = super.record(CC, DC, lC);
        return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, oC
      }
    }
    var jC = lC(54699);
    class SC extends wC {
      constructor(CC, DC, lC) {
        super(CC, DC, lC || new jC.f(CC, DC.engine))
      }
      getClassName() {
        return "FrameGraphPassTask"
      }
    }
    var BC = lC(42644),
      sC = lC(42724),
      ZC = lC(42701),
      UC = lC(42796),
      TC = lC(39268);
    class dC {
      getRenderCamera(CC) {
        if (this._renderCamera) return this._renderCamera;
        {
          let DC;
          return DC = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, CC && DC && DC.isRigCamera ? DC.rigParent : DC
        }
      }
      setRenderCamera(CC) {
        this._renderCamera = CC
      }
      _getSharedGizmoLight() {
        return this._sharedGizmoLight || (this._sharedGizmoLight = new UC.d("shared gizmo light", new vC.k(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = TC.e.Gray()), this._sharedGizmoLight
      }
      static get DefaultUtilityLayer() {
        return null == dC._DefaultUtilityLayer ? dC._CreateDefaultUtilityLayerFromScene(LC.b.LastCreatedScene) : dC._DefaultUtilityLayer
      }
      static _CreateDefaultUtilityLayerFromScene(CC) {
        return dC._DefaultUtilityLayer = new dC(CC), dC._DefaultUtilityLayer.originalScene.DH.addOnce((() => {
          dC._DefaultUtilityLayer = null
        })), dC._DefaultUtilityLayer
      }
      static get DefaultKeepDepthUtilityLayer() {
        return null == dC._DefaultKeepDepthUtilityLayer ? dC._CreateDefaultKeepUtilityLayerFromScene(LC.b.LastCreatedScene) : dC._DefaultKeepDepthUtilityLayer
      }
      static _CreateDefaultKeepUtilityLayerFromScene(CC) {
        return dC._DefaultKeepDepthUtilityLayer = new dC(CC), dC._DefaultKeepDepthUtilityLayer.utilityLayerScene.autoClearDepthAndStencil = !1, dC._DefaultKeepDepthUtilityLayer.originalScene.DH.addOnce((() => {
          dC._DefaultKeepDepthUtilityLayer = null
        })), dC._DefaultKeepDepthUtilityLayer
      }
      constructor(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.originalScene = CC, this.handleEvents = DC, this._pointerCaptures = {}, this._lastPointerEvents = {}, this._sharedGizmoLight = null, this._renderCamera = null, this.pickUtilitySceneFirst = !0, this.shouldRender = !0, this.onlyCheckPointerDownEvents = !0, this.processAllEvents = !1, this.pickingEnabled = !0, this.onPointerOutObservable = new xC.c, this.utilityLayerScene = new BC.e(CC.eQ(), {
          virtual: !0,
          useFloatingOrigin: CC.floatingOriginMode
        }), this.utilityLayerScene.useRightHandedSystem = CC.useRightHandedSystem, this.utilityLayerScene._allowPostProcessClearColor = !1, this.utilityLayerScene.postProcessesEnabled = !1, this.utilityLayerScene.detachControl(), DC && (this._originalPointerObserver = CC.onPrePointerObservable.add((DC => {
          if (!this.utilityLayerScene.activeCamera) return;
          if (!this.pickingEnabled) return;
          if (!this.processAllEvents && DC.type !== sC.c.POINTERMOVE && DC.type !== sC.c.POINTERUP && DC.type !== sC.c.POINTERDOWN && DC.type !== sC.c.POINTERDOUBLETAP) return;
          this.utilityLayerScene.pointerX = CC.pointerX, this.utilityLayerScene.pointerY = CC.pointerY;
          const lC = DC.event;
          if (CC.isPointerCaptured(lC.pointerId)) return void(this._pointerCaptures[lC.pointerId] = !1);
          const oC = lC => {
              let oC;
              if (DC.nearInteractionPickingInfo) oC = DC.nearInteractionPickingInfo.pickedMesh.YV() == lC ? DC.nearInteractionPickingInfo : new ZC.d;
              else if (lC !== this.utilityLayerScene && DC.originalPickingInfo) oC = DC.originalPickingInfo;
              else {
                let aC = null;
                this._renderCamera && (aC = lC._activeCamera, lC._activeCamera = this._renderCamera, DC.ray = null), oC = DC.ray ? lC.pickWithRay(DC.ray) : lC.yk(CC.pointerX, CC.pointerY), aC && (lC._activeCamera = aC)
              }
              return oC
            },
            aC = oC(this.utilityLayerScene);
          if (!DC.ray && aC && (DC.ray = aC.ray), DC.originalPickingInfo?.aimTransform && aC && (aC.aimTransform = DC.originalPickingInfo.aimTransform, aC.gripTransform = DC.originalPickingInfo.gripTransform), this.utilityLayerScene.onPrePointerObservable.notifyObservers(DC), this.onlyCheckPointerDownEvents && DC.type != sC.c.POINTERDOWN) return DC.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new sC.i(DC.type, DC.event, aC), DC.type), void(DC.type === sC.c.POINTERUP && this._pointerCaptures[lC.pointerId] && (this._pointerCaptures[lC.pointerId] = !1));
          if (this.utilityLayerScene.autoClearDepthAndStencil || this.pickUtilitySceneFirst) aC && aC.hit && (DC.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new sC.i(DC.type, DC.event, aC), DC.type), DC.skipOnPointerObservable = !0);
          else {
            const lC = oC(CC),
              PC = DC.event;
            lC && aC && (0 === aC.distance && lC.pickedMesh ? this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(lC.pickedMesh) ? (this._notifyObservers(DC, lC, PC), DC.skipOnPointerObservable = !0) : DC.type === sC.c.POINTERDOWN ? (this._pointerCaptures[PC.pointerId] = !0, this._notifyObservers(DC, lC, PC)) : DC.type !== sC.c.POINTERMOVE && DC.type !== sC.c.POINTERUP || (this._lastPointerEvents[PC.pointerId] && (this.onPointerOutObservable.notifyObservers(PC.pointerId), delete this._lastPointerEvents[PC.pointerId]), this._notifyObservers(DC, lC, PC)) : !this._pointerCaptures[PC.pointerId] && (aC.distance < lC.distance || 0 === lC.distance) ? (this._notifyObservers(DC, aC, PC), DC.skipOnPointerObservable || (DC.skipOnPointerObservable = aC.distance > 0)) : !this._pointerCaptures[PC.pointerId] && aC.distance >= lC.distance && (this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(lC.pickedMesh) ? (this._notifyObservers(DC, lC, PC), DC.skipOnPointerObservable = !0) : (DC.type !== sC.c.POINTERMOVE && DC.type !== sC.c.POINTERUP || this._lastPointerEvents[PC.pointerId] && (this.onPointerOutObservable.notifyObservers(PC.pointerId), delete this._lastPointerEvents[PC.pointerId]), this._notifyObservers(DC, aC, PC))), DC.type === sC.c.POINTERUP && this._pointerCaptures[PC.pointerId] && (this._pointerCaptures[PC.pointerId] = !1))
          }
        })), this._originalPointerObserver && CC.onPrePointerObservable.makeObserverTopPriority(this._originalPointerObserver)), this.utilityLayerScene.autoClear = !1, lC || (this._afterRenderObserver = this.originalScene.onAfterRenderCameraObservable.add((CC => {
          this.shouldRender && CC == this.getRenderCamera() && this.render()
        }))), this._sceneDisposeObserver = this.originalScene.DH.add((() => {
          this.dispose()
        })), this._updateCamera()
      }
      _notifyObservers(CC, DC, lC) {
        CC.skipOnPointerObservable || (this.utilityLayerScene.onPointerObservable.notifyObservers(new sC.i(CC.type, CC.event, DC), CC.type), this._lastPointerEvents[lC.pointerId] = !0)
      }
      render() {
        if (this._updateCamera(), this.utilityLayerScene.activeCamera) {
          const CC = this.utilityLayerScene.activeCamera.YV(),
            DC = this.utilityLayerScene.activeCamera;
          DC._scene = this.utilityLayerScene, DC.leftCamera && (DC.leftCamera._scene = this.utilityLayerScene), DC.rightCamera && (DC.rightCamera._scene = this.utilityLayerScene), this.utilityLayerScene.render(!1), DC._scene = CC, DC.leftCamera && (DC.leftCamera._scene = CC), DC.rightCamera && (DC.rightCamera._scene = CC)
        }
      }
      dispose() {
        this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.DH.remove(this._sceneDisposeObserver), this._originalPointerObserver && this.originalScene.onPrePointerObservable.remove(this._originalPointerObserver), this.utilityLayerScene.dispose()
      }
      _updateCamera() {
        this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
      }
    }
    dC._DefaultUtilityLayer = null, dC._DefaultKeepDepthUtilityLayer = null;
    const MC = {
      FindMainCamera: function(CC) {
        return CC.findMainCamera()
      },
      FindMainObjectRenderer: function(CC) {
        return CC.findMainObjectRenderer()
      },
      CreateUtilityLayerRenderer: function(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const lC = CC.mr,
          oC = new dC(lC, DC, !0);
        oC.utilityLayerScene.activeCamera = lC.activeCamera;
        let aC = MC.FindMainCamera(lC.frameGraph);
        !aC && lC.cameras.length > 0 && (aC = lC.cameras[0]), aC && (oC.setRenderCamera(aC), oC.utilityLayerScene.activeCamera = aC);
        const PC = lC.onAfterRenderObservable.add((() => {
          oC.render()
        }));
        return oC.utilityLayerScene.DH.addOnce((() => {
          lC.onAfterRenderObservable.remove(PC)
        })), oC
      }
    };
    let IC = null;

    function eC(CC, DC, lC, oC) {
      let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        AC = arguments.length > 6 ? arguments[6] : void 0,
        KC = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        LC = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
      const {
        height: vC,
        width: bC
      } = VC(CC, DC, lC);
      if (!vC || !bC) return void hC.c.Error("Invalid 'size' parameter !");
      const cC = DC.YV();
      let QC = cC.activeCamera !== DC;
      if (cC.frameGraph) {
        const CC = MC.FindMainObjectRenderer(cC.frameGraph);
        CC && (QC = CC.camera !== DC)
      }
      QC ? FC(CC, DC, lC, (CC => {
        if (PC) {
          const DC = new Blob([CC]);
          kC.j.DownloadBlob(DC), oC && oC("")
        } else oC && oC(CC)
      }), aC, 1, CC.getCreationOptions().antialias, void 0, void 0, void 0, void 0, AC) : CC.onEndFrameObservable.addOnce((() => {
        IC || (IC = document.createElement("canvas")), IC.width = bC, IC.height = vC;
        const DC = IC.getContext("2d"),
          lC = CC.getRenderingCanvas();
        if (!DC || !lC) return void hC.c.Error("Failed to create screenshot. Rendering context or rendering canvas is not available.");
        const QC = lC.width,
          rC = lC.height,
          yC = IC.width,
          iC = IC.height,
          XC = yC / QC,
          RC = iC / rC,
          EC = KC ? Math.max(XC, RC) : Math.min(XC, RC),
          xC = QC * EC,
          nC = rC * EC,
          wC = (yC - xC) / 2,
          uC = (iC - nC) / 2;
        DC.save(), DC.fillStyle = LC ? cC.clearColor.toHexString() : "rgba(0, 0, 0, 0)", DC.fillRect(0, 0, bC, vC), DC.restore(), DC.drawImage(lC, 0, 0, QC, rC, wC, uC, xC, nC), PC ? (kC.j.EncodeScreenshotCanvasData(IC, void 0, aC, void 0, AC), oC && oC("")) : kC.j.EncodeScreenshotCanvasData(IC, oC, aC, void 0, AC)
      }))
    }
    async function qC(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        aC = arguments.length > 4 ? arguments[4] : void 0,
        PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        AC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        KC = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      return await new Promise(((LC, vC) => {
        eC(CC, DC, lC, (CC => {
          "undefined" !== typeof CC ? LC(CC) : vC(new Error("Data is undefined"))
        }), oC, KC, aC, PC, AC)
      }))
    }
    async function tC(CC, DC, lC, oC) {
      let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        PC = arguments.length > 5 ? arguments[5] : void 0,
        AC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return await new Promise((KC => {
        eC(CC, DC, {
          width: lC,
          height: oC
        }, (() => {
          KC()
        }), aC, !0, PC, AC)
      }))
    }

    function FC(CC, DC, PC, AC) {
      let KC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        LC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
        vC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        bC = arguments.length > 7 ? arguments[7] : void 0,
        kC = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        iC = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        XC = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
        RC = arguments.length > 11 ? arguments[11] : void 0,
        EC = arguments.length > 12 ? arguments[12] : void 0,
        xC = arguments.length > 13 ? arguments[13] : void 0,
        nC = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
        wC = arguments.length > 15 ? arguments[15] : void 0;
      const uC = DC.YV();
      if (uC.frameGraph) return void OC(uC.frameGraph, DC, PC, KC, LC, vC, bC, RC, xC, !AC).then((CC => {
        AC && AC(CC)
      }));
      const {
        height: jC,
        width: SC,
        finalWidth: BC,
        finalHeight: sC
      } = VC(CC, DC, PC), ZC = {
        width: SC,
        height: jC
      };
      if (!jC || !SC) return void hC.c.Error("Invalid 'size' parameter !");
      CC.skipFrameRender = !0;
      const UC = CC.getRenderWidth,
        TC = CC.getRenderHeight;
      CC.getRenderWidth = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && CC._currentRenderTarget ? CC._currentRenderTarget.width : SC
      }, CC.getRenderHeight = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && CC._currentRenderTarget ? CC._currentRenderTarget.height : jC
      }, CC.onResizeObservable.hasObservers() && CC.onResizeObservable.notifyObservers(CC);
      const dC = new aC.c("screenShot", ZC, uC, !1, !1, 0, !1, oC.c.BILINEAR_SAMPLINGMODE, void 0, iC, void 0, void 0, void 0, LC);
      dC.renderList = uC.meshes.slice(), dC.samples = LC, dC.renderSprites = kC, dC.activeCamera = DC, dC.forceLayerMaskCheck = XC, EC?.(dC);
      const MC = xC || QC.DumpData,
        IC = () => {
          uC.incrementRenderId(), uC.resetCachedMaterial(), (0, yC.h)((() => dC.isReadyForRendering() && DC.isReady(!0)), (() => {
            CC.onEndFrameObservable.addOnce((() => {
              BC === SC && sC === jC ? dC.readPixels(void 0, void 0, void 0, !1).then((CC => {
                MC(SC, jC, CC, AC, KC, bC, !0, void 0, RC), dC.dispose()
              })) : (CC.isWebGPU ? lC.e(694).then((() => lC(65246))) : lC.e(695).then((() => lC(65249)))).then((async () => await (0, rC.d)("pass", dC.getInternalTexture(), uC, void 0, void 0, void 0, BC, sC).then((DC => {
                CC._readTexturePixels(DC, BC, sC, -1, 0, null, !0, !1, 0, 0).then((CC => {
                  MC(BC, sC, CC, AC, KC, bC, !0, void 0, RC), DC.dispose()
                }))
              }))))
            })), uC.incrementRenderId(), uC.resetCachedMaterial();
            const oC = uC.activeCamera,
              aC = uC.activeCameras,
              PC = DC.outputRenderTarget,
              LC = uC.spritesEnabled;
            uC.activeCamera = DC, uC.activeCameras = null, DC.outputRenderTarget = dC, uC.spritesEnabled = kC;
            const vC = uC.meshes;
            uC.meshes = dC.renderList || uC.meshes;
            try {
              uC.render()
            } finally {
              uC.activeCamera = oC, uC.activeCameras = aC, DC.outputRenderTarget = PC, uC.spritesEnabled = LC, uC.meshes = vC, CC.getRenderWidth = UC, CC.getRenderHeight = TC, CC.onResizeObservable.hasObservers() && CC.onResizeObservable.notifyObservers(CC), DC.getProjectionMatrix(!0), CC.skipFrameRender = !1
            }
          }), (() => {
            CC.skipFrameRender = !1, CC.getRenderWidth = UC, CC.getRenderHeight = TC, wC?.()
          }), void 0, nC)
        };
      if (vC) {
        const CC = new cC("antialiasing", 1, uC.activeCamera);
        dC.addPostProcess(CC), CC.autoClear = !0, CC.onEffectCreatedObservable.addOnce((CC => {
          CC.isReady() ? IC() : CC.onCompiled = () => {
            IC()
          }
        }))
      } else IC()
    }
    async function JC(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        AC = arguments.length > 6 ? arguments[6] : void 0,
        KC = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        LC = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        vC = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
        bC = arguments.length > 10 ? arguments[10] : void 0,
        cC = arguments.length > 11 ? arguments[11] : void 0,
        hC = arguments.length > 12 ? arguments[12] : void 0;
      return await new Promise(((kC, QC) => {
        FC(CC, DC, lC, (CC => {
          "undefined" !== typeof CC ? kC(CC) : QC(new Error("Data is undefined"))
        }), oC, aC, PC, AC, KC, LC, vC, bC, cC, hC)
      }))
    }
    async function OC(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        AC = arguments.length > 6 ? arguments[6] : void 0,
        KC = arguments.length > 7 ? arguments[7] : void 0,
        LC = arguments.length > 8 ? arguments[8] : void 0,
        vC = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        bC = arguments.length > 10 ? arguments[10] : void 0;
      const cC = CC.engine,
        hC = CC.textureManager,
        {
          height: kC,
          width: rC,
          finalWidth: yC,
          finalHeight: XC
        } = VC(cC, DC, lC),
        RC = {
          width: rC,
          height: kC
        },
        EC = LC || QC.DumpData,
        xC = CC.tasks,
        nC = xC.length,
        wC = CC.pausedExecution,
        jC = cC.getCaps().parallelShaderCompile;
      hC.setBackBufferTextures(0, 0, {
        size: RC,
        options: {
          createMipMaps: !1,
          samples: aC,
          types: [0],
          formats: [5],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot color"]
        },
        sizeIsPercentage: !1
      }, {
        size: RC,
        options: {
          createMipMaps: !1,
          samples: aC,
          types: [0],
          formats: [cC.isStencilEnable ? 13 : 14],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot depth"]
        },
        sizeIsPercentage: !1
      });
      let BC = iC;
      if (PC) {
        const DC = new uC("fxaa", CC);
        DC.sourceTexture = BC, BC = DC.outputTexture, CC.addTask(DC)
      }
      if (yC !== rC || XC !== kC) {
        const DC = new SC("pass", CC);
        DC.sourceTexture = BC, DC.targetTexture = CC.textureManager.createRenderTargetTexture("pass_output", {
          size: {
            width: yC,
            height: XC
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
        }), BC = DC.outputTexture, CC.addTask(DC)
      }
      const sC = MC.FindMainObjectRenderer(CC);
      let ZC = null;
      sC && (ZC = sC.camera, sC.camera = DC), cC.getCaps().parallelShaderCompile = void 0, await CC.buildAsync();
      const UC = bC ?? (hC.hasHistoryTextures ? 32 : 1);
      for (let QC = 0; QC < UC; ++QC) CC.execute();
      CC.pausedExecution = !0, cC.getCaps().parallelShaderCompile = jC;
      for (let QC = nC; QC < xC.length; ++QC) CC.tasks[QC].dispose();
      CC.tasks.length = nC, sC && ZC && (sC.camera = ZC);
      const TC = CC.textureManager.getTextureFromHandle(BC);
      return TC.incrementReferences(), hC.resetBackBufferTextures(), await CC.buildAsync(), CC.pausedExecution = wC, new Promise((CC => {
        cC._readTexturePixels(TC, yC, XC, -1, 0, null, !0, !1, 0, 0).then((async DC => {
          TC.dispose(), EC(yC, XC, DC, vC ? void 0 : DC => CC(DC), oC, AC, !0, void 0, KC), vC && CC(null)
        }))
      }))
    }

    function VC(CC, DC, lC) {
      let oC = 0,
        aC = 0,
        PC = 0,
        AC = 0;
      if ("object" === typeof lC) {
        const KC = lC.precision ? Math.abs(lC.precision) : 1;
        lC.width && lC.height ? (oC = lC.height * KC, aC = lC.width * KC) : lC.width && !lC.height ? (aC = lC.width * KC, oC = Math.round(aC / CC.getAspectRatio(DC))) : lC.height && !lC.width ? (oC = lC.height * KC, aC = Math.round(oC * CC.getAspectRatio(DC))) : (aC = Math.round(CC.getRenderWidth() * KC), oC = Math.round(aC / CC.getAspectRatio(DC))), lC.finalWidth && lC.finalHeight ? (AC = lC.finalHeight, PC = lC.finalWidth) : lC.finalWidth && !lC.finalHeight ? (PC = lC.finalWidth, AC = Math.round(PC / CC.getAspectRatio(DC))) : lC.finalHeight && !lC.finalWidth ? (AC = lC.finalHeight, PC = Math.round(AC * CC.getAspectRatio(DC))) : (PC = aC, AC = oC)
      } else isNaN(lC) || (oC = lC, aC = lC, PC = lC, AC = lC);
      return aC && (aC = Math.floor(aC)), oC && (oC = Math.floor(oC)), PC && (PC = Math.floor(PC)), AC && (AC = Math.floor(AC)), {
        height: 0 | oC,
        width: 0 | aC,
        finalWidth: 0 | PC,
        finalHeight: 0 | AC
      }
    }
    const HC = {
      CreateScreenshot: eC,
      CreateScreenshotAsync: qC,
      CreateScreenshotWithResizeAsync: tC,
      CreateScreenshotUsingRenderTarget: FC,
      CreateScreenshotUsingRenderTargetAsync: JC,
      CreateScreenshotForFrameGraphAsync: OC
    };
    let WC = !1;

    function mC() {
      if (WC) return;
      WC = !0;
      kC.j.CreateScreenshot = eC, kC.j.CreateScreenshotAsync = qC, kC.j.CreateScreenshotUsingRenderTarget = FC, kC.j.CreateScreenshotUsingRenderTargetAsync = JC
    }
    mC()
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);