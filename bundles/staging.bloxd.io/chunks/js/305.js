export const id = 305;
export const ids = [305, 306];
export const modules = {
  44675: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => oe,
      e: () => ie
    });
    var le = je(44416),
      Me = je(44419),
      ae = je(40916),
      Re = je(41046),
      ne = je(44679),
      Ye = je(44643),
      re = je(40959);
    let oe = (() => {
        var ee;
        let Qe, je, Ye = ne.b,
          re = [],
          oe = [],
          Ke = [],
          ie = [];
        return ee = class extends Ye {
          constructor(ee, Qe, je, Me) {
            super(ee, je, Me), this.groundColor = (0, le.k)(this, re, new Re.d(0, 0, 0)), this.direction = ((0, le.k)(this, oe), (0, le.k)(this, Ke, void 0)), (0, le.k)(this, ie), this.direction = Qe || ae.q.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(ee) {
            return this.direction = ae.q.Normalize(ee.subtract(ae.q.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(ee, Qe) {
            const je = ae.q.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", je.x, je.y, je.z, 0, Qe), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), Qe), this
          }
          transferToNodeMaterialEffect(ee, Qe) {
            const je = ae.q.Normalize(this.direction);
            return ee.setFloat3(Qe, je.x, je.y, je.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = ae.b.Identity()), this._worldMatrix
          }
          getTypeID() {
            return ne.b.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(ee, Qe) {
            ee["HEMILIGHT" + Qe] = !0
          }
        }, (() => {
          const ae = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ye[Symbol.metadata] ?? null) : void 0;
          Qe = [(0, Me.l)()], je = [(0, Me.G)()], (0, le.h)(null, null, Qe, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: ee => "groundColor" in ee,
              get: ee => ee.groundColor,
              set: (ee, Qe) => {
                ee.groundColor = Qe
              }
            },
            metadata: ae
          }, re, oe), (0, le.h)(null, null, je, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: ee => "direction" in ee,
              get: ee => ee.direction,
              set: (ee, Qe) => {
                ee.direction = Qe
              }
            },
            metadata: ae
          }, Ke, ie), ae && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ae
          })
        })(), ee
      })(),
      Ke = !1;

    function ie() {
      Ke || (Ke = !0, Ye.b.AddNodeConstructor("Light_Type_3", ((ee, Qe) => () => new oe(ee, ae.q.Zero(), Qe))), (0, re.e)("BABYLON.HemisphericLight", oe))
    }
  },
  41610: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me
    });
    var le = je(41618);
    class Me {
      static GetPlanes(ee) {
        const Qe = [];
        for (let je = 0; je < 6; je++) Qe.push(new le.c(0, 0, 0, 0));
        return Me.GetPlanesToRef(ee, Qe), Qe
      }
      static GetNearPlaneToRef(ee, Qe) {
        const je = ee.m;
        Qe.normal.x = je[3] + je[2], Qe.normal.y = je[7] + je[6], Qe.normal.z = je[11] + je[10], Qe.d = je[15] + je[14], Qe.normalize()
      }
      static GetFarPlaneToRef(ee, Qe) {
        const je = ee.m;
        Qe.normal.x = je[3] - je[2], Qe.normal.y = je[7] - je[6], Qe.normal.z = je[11] - je[10], Qe.d = je[15] - je[14], Qe.normalize()
      }
      static GetLeftPlaneToRef(ee, Qe) {
        const je = ee.m;
        Qe.normal.x = je[3] + je[0], Qe.normal.y = je[7] + je[4], Qe.normal.z = je[11] + je[8], Qe.d = je[15] + je[12], Qe.normalize()
      }
      static GetRightPlaneToRef(ee, Qe) {
        const je = ee.m;
        Qe.normal.x = je[3] - je[0], Qe.normal.y = je[7] - je[4], Qe.normal.z = je[11] - je[8], Qe.d = je[15] - je[12], Qe.normalize()
      }
      static GetTopPlaneToRef(ee, Qe) {
        const je = ee.m;
        Qe.normal.x = je[3] - je[1], Qe.normal.y = je[7] - je[5], Qe.normal.z = je[11] - je[9], Qe.d = je[15] - je[13], Qe.normalize()
      }
      static GetBottomPlaneToRef(ee, Qe) {
        const je = ee.m;
        Qe.normal.x = je[3] + je[1], Qe.normal.y = je[7] + je[5], Qe.normal.z = je[11] + je[9], Qe.d = je[15] + je[13], Qe.normalize()
      }
      static GetPlanesToRef(ee, Qe) {
        Me.GetNearPlaneToRef(ee, Qe[0]), Me.GetFarPlaneToRef(ee, Qe[1]), Me.GetLeftPlaneToRef(ee, Qe[2]), Me.GetRightPlaneToRef(ee, Qe[3]), Me.GetTopPlaneToRef(ee, Qe[4]), Me.GetBottomPlaneToRef(ee, Qe[5])
      }
      static IsPointInFrustum(ee, Qe) {
        for (let je = 0; je < 6; je++)
          if (Qe[je].dotCoordinate(ee) < 0) return !1;
        return !0
      }
    }
  },
  41618: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me
    });
    var le = je(40916);
    class Me {
      constructor(ee, Qe, je, Me) {
        this.normal = new le.q(ee, Qe, je), this.d = Me
      }
      XRe() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new Me(this.normal.x, this.normal.y, this.normal.z, this.d)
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
        let Qe = 0;
        return 0 !== ee && (Qe = 1 / ee), this.normal.x *= Qe, this.normal.y *= Qe, this.normal.z *= Qe, this.d *= Qe, this
      }
      transform(ee) {
        const Qe = Me._TmpMatrix;
        ee.invertToRef(Qe);
        const je = Qe.m,
          le = this.normal.x,
          ae = this.normal.y,
          Re = this.normal.z,
          ne = this.d,
          Ye = le * je[0] + ae * je[1] + Re * je[2] + ne * je[3],
          re = le * je[4] + ae * je[5] + Re * je[6] + ne * je[7],
          oe = le * je[8] + ae * je[9] + Re * je[10] + ne * je[11],
          Ke = le * je[12] + ae * je[13] + Re * je[14] + ne * je[15];
        return new Me(Ye, re, oe, Ke)
      }
      dotCoordinate(ee) {
        return this.normal.x * ee.x + this.normal.y * ee.y + this.normal.z * ee.z + this.d
      }
      copyFromPoints(ee, Qe, je) {
        const le = Qe.x - ee.x,
          Me = Qe.y - ee.y,
          ae = Qe.z - ee.z,
          Re = je.x - ee.x,
          ne = je.y - ee.y,
          Ye = je.z - ee.z,
          re = Me * Ye - ae * ne,
          oe = ae * Re - le * Ye,
          Ke = le * ne - Me * Re,
          ie = Math.sqrt(re * re + oe * oe + Ke * Ke);
        let Ae;
        return Ae = 0 !== ie ? 1 / ie : 0, this.normal.x = re * Ae, this.normal.y = oe * Ae, this.normal.z = Ke * Ae, this.d = -(this.normal.x * ee.x + this.normal.y * ee.y + this.normal.z * ee.z), this
      }
      isFrontFacingTo(ee, Qe) {
        return le.q.Dot(this.normal, ee) <= Qe
      }
      signedDistanceTo(ee) {
        return le.q.Dot(ee, this.normal) + this.d
      }
      static FromArray(ee) {
        return new Me(ee[0], ee[1], ee[2], ee[3])
      }
      static FromPoints(ee, Qe, je) {
        const le = new Me(0, 0, 0, 0);
        return le.copyFromPoints(ee, Qe, je), le
      }
      static FromPositionAndNormal(ee, Qe) {
        const je = new Me(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(ee, Qe, je)
      }
      static FromPositionAndNormalToRef(ee, Qe, je) {
        return je.normal.fC(Qe), je.normal.normalize(), je.d = -ee.dot(je.normal), je
      }
      static SignedDistanceToPlaneFromPositionAndNormal(ee, Qe, je) {
        const Me = -(Qe.x * ee.x + Qe.y * ee.y + Qe.z * ee.z);
        return le.q.Dot(je, Qe) + Me
      }
    }
    Me._TmpMatrix = le.b.Identity()
  },
  41958: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le
    });
    class le {
      constructor(ee, Qe, je, le) {
        this.x = ee, this.y = Qe, this.width = je, this.height = le
      }
      toGlobal(ee, Qe) {
        return new le(this.x * ee, this.y * Qe, this.width * ee, this.height * Qe)
      }
      toGlobalToRef(ee, Qe, je) {
        return je.x = this.x * ee, je.y = this.y * Qe, je.width = this.width * ee, je.height = this.height * Qe, this
      }
      clone() {
        return new le(this.x, this.y, this.width, this.height)
      }
    }
  },
  42664: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae
    });
    var le = je(42668);
    const Me = (ee, Qe, je) => ee ? ee.getClassName && "Mesh" === ee.getClassName() ? null : !ee.getClassName || "SubMesh" !== ee.getClassName() && "PhysicsBody" !== ee.getClassName() ? ee.clone ? ee.clone() : Array.isArray(ee) ? ee.slice() : je && "object" === typeof ee ? {
      ...ee
    } : null : ee.clone(Qe) : null;
    class ae {
      static DeepCopy(ee, Qe, je, ae) {
        let Re = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const ne = function(ee) {
          const Qe = [];
          do {
            const je = Object.getOwnPropertyNames(ee);
            for (const ee of je) - 1 === Qe.indexOf(ee) && Qe.push(ee)
          } while (ee = Object.getPrototypeOf(ee));
          return Qe
        }(ee);
        for (const re of ne) {
          if ("_" === re[0] && (!ae || -1 === ae.indexOf(re))) continue;
          if (re.endsWith("Observable")) continue;
          if (je && -1 !== je.indexOf(re)) continue;
          const ne = ee[re],
            oe = typeof ne;
          if ("function" !== oe) try {
            if ("object" === oe)
              if (ne instanceof Uint8Array) Qe[re] = Uint8Array.from(ne);
              else if (ne instanceof Array) {
              if (Qe[re] = [], ne.length > 0)
                if ("object" == typeof ne[0])
                  for (let ee = 0; ee < ne.length; ee++) {
                    const je = Me(ne[ee], Qe, Re); - 1 === Qe[re].indexOf(je) && Qe[re].push(je)
                  } else Qe[re] = ne.slice(0)
            } else Qe[re] = Me(ne, Qe, Re);
            else Qe[re] = ne
          } catch (Ye) {
            le.d.Warn(Ye.message)
          }
        }
      }
    }
  },
  41789: (ee, Qe, je) => {
    function le() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ee => {
        const Qe = 16 * Math.random() | 0;
        return ("x" === ee ? Qe : 3 & Qe | 8).toString(16)
      }))
    }
    je.d(Qe, {
      d: () => le
    })
  },
  42668: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le
    });
    class le {
      static _CheckLimit(ee, Qe) {
        let je = le._LogLimitOutputs[ee];
        return je ? je.current++ : (je = {
          limit: Qe,
          current: 1
        }, le._LogLimitOutputs[ee] = je), je.current <= je.limit
      }
      static _GenerateLimitMessage(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const je = le._LogLimitOutputs[ee];
        if (!je || !le.MessageLimitReached) return;
        const Me = this._Levels[Qe];
        je.current === je.limit && le[Me.name](le.MessageLimitReached.replace(/%LIMIT%/g, "" + je.limit).replace(/%TYPE%/g, Me.name ?? ""))
      }
      static _AddLogEntry(ee) {
        le._LogCache = ee + le._LogCache, le.OnNewCacheEntry && le.OnNewCacheEntry(ee)
      }
      static _FormatMessage(ee) {
        const Qe = ee => ee < 10 ? "0" + ee : "" + ee,
          je = new Date;
        return "[" + Qe(je.getHours()) + ":" + Qe(je.getMinutes()) + ":" + Qe(je.getSeconds()) + "]: " + ee
      }
      static _LogDisabled(ee, Qe) {}
      static _LogEnabled() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Qe = arguments.length > 1 ? arguments[1] : void 0,
          je = arguments.length > 2 ? arguments[2] : void 0;
        const Me = Array.isArray(Qe) ? Qe[0] : Qe;
        if (void 0 !== je && !le._CheckLimit(Me, je)) return;
        const ae = le._FormatMessage(Me),
          Re = this._Levels[ee],
          ne = Array.isArray(Qe) ? Qe.slice(1) : [];
        Re.logFunc && Re.logFunc("BJS - " + ae, ...ne);
        const Ye = `<div style='color:${Re.color}'>${ae}</div><br>`;
        le._AddLogEntry(Ye), le._GenerateLimitMessage(Me, ee)
      }
      static get LogCache() {
        return le._LogCache
      }
      static ClearLogCache() {
        le._LogCache = "", le._LogLimitOutputs = {}, le.errorsCount = 0
      }
      static set LogLevels(ee) {
        le.Log = le._LogDisabled, le.Warn = le._LogDisabled, le.Error = le._LogDisabled;
        const Qe = [le.MessageLogLevel, le.WarningLogLevel, le.ErrorLogLevel];
        for (const je of Qe)
          if ((ee & je) === je) {
            const ee = this._Levels[je];
            le[ee.name] = le._LogEnabled.bind(le, je)
          }
      }
    }
    le.NoneLogLevel = 0, le.MessageLogLevel = 1, le.WarningLogLevel = 2, le.ErrorLogLevel = 4, le.AllLogLevel = 7, le.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", le._LogCache = "", le._LogLimitOutputs = {}, le._Levels = [{}, {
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
    }], le.errorsCount = 0, le.Log = le._LogEnabled.bind(le, le.MessageLogLevel), le.Warn = le._LogEnabled.bind(le, le.WarningLogLevel), le.Error = le._LogEnabled.bind(le, le.ErrorLogLevel)
  },
  68143: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      CreateScreenshot: () => We,
      CreateScreenshotAsync: () => Ce,
      CreateScreenshotForFrameGraphAsync: () => se,
      CreateScreenshotUsingRenderTarget: () => Ie,
      CreateScreenshotUsingRenderTargetAsync: () => He,
      CreateScreenshotWithResizeAsync: () => ye,
      RegisterScreenshotTools: () => Oe,
      ScreenshotTools: () => de
    });
    var le = je(44912),
      Me = je(57627),
      ae = je(57604),
      Re = je(44441),
      ne = je(57611),
      Ye = je(40933),
      re = je(40916);
    class oe extends ne.f {
      static _GetDefines(ee) {
        if (!ee) return null;
        return ee.extractDriverInfo().toLowerCase().indexOf("mali") > -1 ? "#define MALI 1\n" : null
      }
      _gatherImports(ee, Qe) {
        ee ? (this._webGPUReady = !0, Qe.push(Promise.all([je.e(737).then((() => je(68402))), je.e(738).then((() => je(68406)))]))) : Qe.push(Promise.all([je.e(739).then((() => je(68415))), je.e(740).then((() => je(68422)))]))
      }
      constructor(ee) {
        const Qe = {
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: ee,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Ye.b.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          vertexShader: oe.VertexUrl,
          fragmentShader: oe.FragmentUrl,
          uniforms: oe.Uniforms
        };
        super({
          ...Qe,
          defines: oe._GetDefines(Qe.engine)
        }), this.texelSize = new re.o(0, 0)
      }
      bind() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        super.bind(ee), this._drawWrapper.effect.setFloat2("texelSize", this.texelSize.x, this.texelSize.y)
      }
    }
    oe.VertexUrl = "fxaa", oe.FragmentUrl = "fxaa", oe.Uniforms = ["texelSize"];
    class Ke extends ae.e {
      getClassName() {
        return "FxaaPostProcess"
      }
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Me = arguments.length > 3 ? arguments[3] : void 0,
          ae = arguments.length > 4 ? arguments[4] : void 0,
          Re = arguments.length > 5 ? arguments[5] : void 0,
          ne = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const Ye = {
          uniforms: oe.Uniforms,
          size: "number" === typeof Qe ? Qe : void 0,
          camera: je,
          samplingMode: Me || le.d.BILINEAR_SAMPLINGMODE,
          engine: ae,
          reusable: Re,
          textureType: ne,
          ...Qe
        };
        super(ee, oe.FragmentUrl, {
          effectWrapper: "number" !== typeof Qe && Qe.effectWrapper ? void 0 : new oe(ee, ae, Ye),
          ...Ye
        }), this.onApplyObservable.add((ee => {
          this._effectWrapper.texelSize = this.texelSize
        }))
      }
      static _Parse(ee, Qe, je, le) {
        return Re.c.Parse((() => new Ke(ee.name, ee.options, Qe, ee.renderTargetSamplingMode, je.Dw(), ee.reusable)), ee, je, le)
      }
    }
    var ie = je(42668),
      Ae = je(44522),
      we = je(57636),
      fe = je(57622),
      Ne = je(44319);
    const Pe = 0;
    class me {
      constructor(ee, Qe, je) {
        this.name = ee, this._parentTask = Qe, this._context = je, this.disabled = !1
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
    class pe extends me {
      static IsObjectListPass(ee) {
        return void 0 !== ee.setObjectList
      }
      get objectList() {
        return this._objectList
      }
      setObjectList(ee) {
        this._objectList = ee
      }
      constructor(ee, Qe, je, le) {
        super(ee, Qe, je), this._engine = le
      }
      _isValid() {
        const ee = super._isValid();
        return ee || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
      }
    }
    class ce extends me {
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
      constructor(ee, Qe, je, le) {
        super(ee, Qe, je), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = le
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
            for (const Qe of ee) this._dependencies.add(Qe);
          else this._dependencies.add(ee)
      }
      collectDependencies(ee) {
        const Qe = this._dependencies.keys();
        for (let je = Qe.next(); !0 !== je.done; je = Qe.next()) ee.add(je.value);
        if (void 0 !== this._renderTarget)
          if (Array.isArray(this._renderTarget))
            for (const je of this._renderTarget) void 0 !== je && ee.add(je);
          else ee.add(this._renderTarget);
        void 0 !== this._renderTargetDepth && ee.add(this._renderTargetDepth)
      }
      setOutputLayerAndFaceIndices(ee) {
        const Qe = this.frameGraphRenderTarget.renderTargetWrapper;
        if (Qe)
          for (const je of ee) Qe.setLayerAndFaceIndex(je.targetIndex, je.layerIndex, je.faceIndex)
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
    var ve = je(40942);
    class Se {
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
      constructor(ee, Qe) {
        this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new ve.e, this.onBeforeTaskExecute = new ve.e, this.onAfterTaskExecute = new ve.e, this.name = ee, this._frameGraph = Qe, this._reset()
      }
      _reset() {
        for (const ee of this._passes) ee._dispose();
        for (const ee of this._passesDisabled) ee._dispose();
        this._passes.length = 0, this._passesDisabled.length = 0
      }
      _addPass(ee, Qe) {
        Qe ? this._passesDisabled.push(ee) : this._passes.push(ee)
      }
      _checkTask() {
        let ee, Qe = null,
          je = null;
        for (const ne of this._passes) {
          const le = ne._isValid();
          if (le) throw new Error(`Pass "${ne.name}" is not valid. ${le}`);
          if (ce.IsRenderPass(ne)) {
            const ee = Array.isArray(ne.renderTarget) ? ne.renderTarget : [ne.renderTarget];
            Qe = [];
            for (const je of ee) void 0 !== je && Qe.push(this._frameGraph.textureManager.getTextureFromHandle(je));
            je = void 0 !== ne.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(ne.renderTargetDepth) : null
          } else pe.IsObjectListPass(ne) && (ee = ne.objectList)
        }
        let le, Me = null,
          ae = [],
          Re = null;
        for (const ne of this._passesDisabled) {
          const ee = ne._isValid();
          if (ee) throw new Error(`Pass "${ne.name}" is not valid. ${ee}`);
          if (ce.IsRenderPass(ne)) {
            const ee = Array.isArray(ne.renderTarget) ? ne.renderTarget : [ne.renderTarget];
            Me = [];
            for (const Qe of ee) void 0 !== Qe && Me.push(this._frameGraph.textureManager.getTextureFromHandle(Qe));
            ae = ee, Re = void 0 !== ne.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(ne.renderTargetDepth) : null
          } else pe.IsObjectListPass(ne) && (le = ne.objectList)
        }
        if (this._passesDisabled.length > 0) {
          if (!this._checkSameRenderTarget(Qe, Me)) {
            let ee = !0;
            for (const Qe of ae)
              if (void 0 !== Qe && !this._frameGraph.textureManager.isHistoryTexture(Qe)) {
                ee = !1;
                break
              } if (!ee) throw new Error(`The output texture of the task "${this.name}" is different when it is enabled or disabled.`)
          }
          if (je !== Re && null !== Re) throw new Error(`The output depth texture of the task "${this.name}" is different when it is enabled or disabled.`);
          if (ee !== le && null !== le) throw new Error(`The output object list of the task "${this.name}" is different when it is enabled or disabled.`)
        }
      }
      _execute() {
        const ee = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
        this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const Qe of ee) Qe._execute()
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
      _checkSameRenderTarget(ee, Qe) {
        if (null === ee || null === Qe) return ee === Qe;
        if (ee.length !== Qe.length) return !1;
        for (let je = 0; je < ee.length; je++)
          if (ee[je] !== Qe[je]) return !1;
        return !0
      }
    }
    class he extends Se {
      get alphaMode() {
        return this.postProcess.alphaMode
      }
      set alphaMode(ee) {
        this.postProcess.alphaMode = ee
      }
      get drawWrapper() {
        return this._postProcessDrawWrapper
      }
      constructor(ee, Qe, je) {
        super(ee, Qe), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = je, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture = this._frameGraph.textureManager.createDanglingHandle(), this.outputDepthAttachmentTexture = this._frameGraph.textureManager.createDanglingHandle()
      }
      isReady() {
        return this.postProcess.isReady()
      }
      getClassName() {
        return "FrameGraphPostProcessTask"
      }
      record() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Qe = arguments.length > 1 ? arguments[1] : void 0,
          je = arguments.length > 2 ? arguments[2] : void 0;
        if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
        const le = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
        if (le && (le.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, le), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentTexture, this.depthAttachmentTexture), le) {
          const ee = this._frameGraph.textureManager.getTextureAbsoluteDimensions(le);
          this._sourceWidth = ee.width, this._sourceHeight = ee.height
        }
        const Me = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
        this._outputWidth = Me.size.width, this._outputHeight = Me.size.height;
        const ae = this._frameGraph.addRenderPass(this.name);
        if (ae.depthReadOnly = this.depthReadOnly, ae.stencilReadOnly = this.stencilReadOnly, ae.addDependencies(this.sourceTexture), ae.setRenderTarget(this.outputTexture), ae.setRenderTargetDepth(this.depthAttachmentTexture), ae.setExecuteFunc((ee => {
            ee.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && ee.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), Qe?.(ee), this.viewport && ee.setViewport(this.viewport), ee.applyFullScreenEffect(this._postProcessDrawWrapper, (() => {
              void 0 !== this.sourceTexture && ee.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), je?.(ee), this.postProcess.bind()
            }), this.stencilState, this.disableColorWrite, this.drawBackFace, this.depthTest, void 0 !== this.viewport), ee.restoreDefaultFramebuffer(), ee.popDebugGroup()
          })), !ee) {
          const ee = this._frameGraph.addRenderPass(this.name + "_disabled", !0);
          ee.depthReadOnly = this.depthReadOnly, ee.stencilReadOnly = this.stencilReadOnly, ee.addDependencies(this.sourceTexture), ee.setRenderTarget(this.outputTexture), ee.setRenderTargetDepth(this.depthAttachmentTexture), ee.setExecuteFunc((ee => {
            void 0 !== this.sourceTexture && 0 === this.alphaMode && (this.viewport && ee.setViewport(this.viewport), ee.copyTexture(this.sourceTexture, void 0, void 0 !== this.viewport))
          }))
        }
        return ae
      }
      dispose() {
        this.postProcess.dispose(), super.dispose()
      }
    }
    class Ge extends he {
      constructor(ee, Qe, je) {
        super(ee, Qe, je || new oe(ee, Qe.engine))
      }
      getClassName() {
        return "FrameGraphFXAATask"
      }
      record() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Qe = arguments.length > 1 ? arguments[1] : void 0,
          je = arguments.length > 2 ? arguments[2] : void 0;
        const le = super.record(ee, Qe, je);
        return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, le
      }
    }
    var Fe = je(57634);
    class ge extends he {
      constructor(ee, Qe, je) {
        super(ee, Qe, je || new Fe.e(ee, Qe.engine))
      }
      getClassName() {
        return "FrameGraphPassTask"
      }
    }
    var te = je(44513),
      Be = je(44594),
      ze = je(44554),
      Le = je(44675),
      Te = je(41046);
    class Ue {
      getRenderCamera(ee) {
        if (this._renderCamera) return this._renderCamera;
        {
          let Qe;
          return Qe = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, ee && Qe && Qe.isRigCamera ? Qe.rigParent : Qe
        }
      }
      setRenderCamera(ee) {
        this._renderCamera = ee
      }
      _getSharedGizmoLight() {
        return this._sharedGizmoLight || (this._sharedGizmoLight = new Le.c("shared gizmo light", new re.q(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = Te.d.Gray()), this._sharedGizmoLight
      }
      static get DefaultUtilityLayer() {
        return null == Ue._DefaultUtilityLayer ? Ue._CreateDefaultUtilityLayerFromScene(Ye.b.LastCreatedScene) : Ue._DefaultUtilityLayer
      }
      static _CreateDefaultUtilityLayerFromScene(ee) {
        return Ue._DefaultUtilityLayer = new Ue(ee), Ue._DefaultUtilityLayer.originalScene.sE.addOnce((() => {
          Ue._DefaultUtilityLayer = null
        })), Ue._DefaultUtilityLayer
      }
      static get DefaultKeepDepthUtilityLayer() {
        return null == Ue._DefaultKeepDepthUtilityLayer ? Ue._CreateDefaultKeepUtilityLayerFromScene(Ye.b.LastCreatedScene) : Ue._DefaultKeepDepthUtilityLayer
      }
      static _CreateDefaultKeepUtilityLayerFromScene(ee) {
        return Ue._DefaultKeepDepthUtilityLayer = new Ue(ee), Ue._DefaultKeepDepthUtilityLayer.utilityLayerScene.autoClearDepthAndStencil = !1, Ue._DefaultKeepDepthUtilityLayer.originalScene.sE.addOnce((() => {
          Ue._DefaultKeepDepthUtilityLayer = null
        })), Ue._DefaultKeepDepthUtilityLayer
      }
      constructor(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.originalScene = ee, this.handleEvents = Qe, this._pointerCaptures = {}, this._lastPointerEvents = {}, this._sharedGizmoLight = null, this._renderCamera = null, this.pickUtilitySceneFirst = !0, this.shouldRender = !0, this.onlyCheckPointerDownEvents = !0, this.processAllEvents = !1, this.pickingEnabled = !0, this.onPointerOutObservable = new ve.e, this.utilityLayerScene = new te.i(ee.Dw(), {
          virtual: !0,
          useFloatingOrigin: ee.floatingOriginMode
        }), this.utilityLayerScene.useRightHandedSystem = ee.useRightHandedSystem, this.utilityLayerScene._allowPostProcessClearColor = !1, this.utilityLayerScene.postProcessesEnabled = !1, this.utilityLayerScene.detachControl(), Qe && (this._originalPointerObserver = ee.onPrePointerObservable.add((Qe => {
          if (!this.utilityLayerScene.activeCamera) return;
          if (!this.pickingEnabled) return;
          if (!this.processAllEvents && Qe.type !== Be.c.POINTERMOVE && Qe.type !== Be.c.POINTERUP && Qe.type !== Be.c.POINTERDOWN && Qe.type !== Be.c.POINTERDOUBLETAP) return;
          this.utilityLayerScene.pointerX = ee.pointerX, this.utilityLayerScene.pointerY = ee.pointerY;
          const je = Qe.event;
          if (ee.isPointerCaptured(je.pointerId)) return void(this._pointerCaptures[je.pointerId] = !1);
          const le = je => {
              let le;
              if (Qe.nearInteractionPickingInfo) le = Qe.nearInteractionPickingInfo.pickedMesh.yE() == je ? Qe.nearInteractionPickingInfo : new ze.d;
              else if (je !== this.utilityLayerScene && Qe.originalPickingInfo) le = Qe.originalPickingInfo;
              else {
                let Me = null;
                this._renderCamera && (Me = je._activeCamera, je._activeCamera = this._renderCamera, Qe.ray = null), le = Qe.ray ? je.pickWithRay(Qe.ray) : je.UA(ee.pointerX, ee.pointerY), Me && (je._activeCamera = Me)
              }
              return le
            },
            Me = le(this.utilityLayerScene);
          if (!Qe.ray && Me && (Qe.ray = Me.ray), Qe.originalPickingInfo?.aimTransform && Me && (Me.aimTransform = Qe.originalPickingInfo.aimTransform, Me.gripTransform = Qe.originalPickingInfo.gripTransform), this.utilityLayerScene.onPrePointerObservable.notifyObservers(Qe), this.onlyCheckPointerDownEvents && Qe.type != Be.c.POINTERDOWN) return Qe.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new Be.h(Qe.type, Qe.event, Me), Qe.type), void(Qe.type === Be.c.POINTERUP && this._pointerCaptures[je.pointerId] && (this._pointerCaptures[je.pointerId] = !1));
          if (this.utilityLayerScene.autoClearDepthAndStencil || this.pickUtilitySceneFirst) Me && Me.hit && (Qe.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new Be.h(Qe.type, Qe.event, Me), Qe.type), Qe.skipOnPointerObservable = !0);
          else {
            const je = le(ee),
              ae = Qe.event;
            je && Me && (0 === Me.distance && je.pickedMesh ? this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(je.pickedMesh) ? (this._notifyObservers(Qe, je, ae), Qe.skipOnPointerObservable = !0) : Qe.type === Be.c.POINTERDOWN ? (this._pointerCaptures[ae.pointerId] = !0, this._notifyObservers(Qe, je, ae)) : Qe.type !== Be.c.POINTERMOVE && Qe.type !== Be.c.POINTERUP || (this._lastPointerEvents[ae.pointerId] && (this.onPointerOutObservable.notifyObservers(ae.pointerId), delete this._lastPointerEvents[ae.pointerId]), this._notifyObservers(Qe, je, ae)) : !this._pointerCaptures[ae.pointerId] && (Me.distance < je.distance || 0 === je.distance) ? (this._notifyObservers(Qe, Me, ae), Qe.skipOnPointerObservable || (Qe.skipOnPointerObservable = Me.distance > 0)) : !this._pointerCaptures[ae.pointerId] && Me.distance >= je.distance && (this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(je.pickedMesh) ? (this._notifyObservers(Qe, je, ae), Qe.skipOnPointerObservable = !0) : (Qe.type !== Be.c.POINTERMOVE && Qe.type !== Be.c.POINTERUP || this._lastPointerEvents[ae.pointerId] && (this.onPointerOutObservable.notifyObservers(ae.pointerId), delete this._lastPointerEvents[ae.pointerId]), this._notifyObservers(Qe, Me, ae))), Qe.type === Be.c.POINTERUP && this._pointerCaptures[ae.pointerId] && (this._pointerCaptures[ae.pointerId] = !1))
          }
        })), this._originalPointerObserver && ee.onPrePointerObservable.makeObserverTopPriority(this._originalPointerObserver)), this.utilityLayerScene.autoClear = !1, je || (this._afterRenderObserver = this.originalScene.onAfterRenderCameraObservable.add((ee => {
          this.shouldRender && ee == this.getRenderCamera() && this.render()
        }))), this._sceneDisposeObserver = this.originalScene.sE.add((() => {
          this.dispose()
        })), this._updateCamera()
      }
      _notifyObservers(ee, Qe, je) {
        ee.skipOnPointerObservable || (this.utilityLayerScene.onPointerObservable.notifyObservers(new Be.h(ee.type, ee.event, Qe), ee.type), this._lastPointerEvents[je.pointerId] = !0)
      }
      render() {
        if (this._updateCamera(), this.utilityLayerScene.activeCamera) {
          const ee = this.utilityLayerScene.activeCamera.yE(),
            Qe = this.utilityLayerScene.activeCamera;
          Qe._scene = this.utilityLayerScene, Qe.leftCamera && (Qe.leftCamera._scene = this.utilityLayerScene), Qe.rightCamera && (Qe.rightCamera._scene = this.utilityLayerScene), this.utilityLayerScene.render(!1), Qe._scene = ee, Qe.leftCamera && (Qe.leftCamera._scene = ee), Qe.rightCamera && (Qe.rightCamera._scene = ee)
        }
      }
      dispose() {
        this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.sE.remove(this._sceneDisposeObserver), this._originalPointerObserver && this.originalScene.onPrePointerObservable.remove(this._originalPointerObserver), this.utilityLayerScene.dispose()
      }
      _updateCamera() {
        this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
      }
    }
    Ue._DefaultUtilityLayer = null, Ue._DefaultKeepDepthUtilityLayer = null;
    const qe = {
      FindMainCamera: function(ee) {
        return ee.findMainCamera()
      },
      FindMainObjectRenderer: function(ee) {
        return ee.findMainObjectRenderer()
      },
      CreateUtilityLayerRenderer: function(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const je = ee.KN,
          le = new Ue(je, Qe, !0);
        le.utilityLayerScene.activeCamera = je.activeCamera;
        let Me = qe.FindMainCamera(je.frameGraph);
        !Me && je.cameras.length > 0 && (Me = je.cameras[0]), Me && (le.setRenderCamera(Me), le.utilityLayerScene.activeCamera = Me);
        const ae = je.onAfterRenderObservable.add((() => {
          le.render()
        }));
        return le.utilityLayerScene.sE.addOnce((() => {
          je.onAfterRenderObservable.remove(ae)
        })), le
      }
    };
    let Je = null;

    function We(ee, Qe, je, le) {
      let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        ae = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Re = arguments.length > 6 ? arguments[6] : void 0,
        ne = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Ye = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
      const {
        height: re,
        width: oe
      } = be(ee, Qe, je);
      if (!re || !oe) return void ie.d.Error("Invalid 'size' parameter !");
      const Ke = Qe.yE();
      let we = Ke.activeCamera !== Qe;
      if (Ke.frameGraph) {
        const ee = qe.FindMainObjectRenderer(Ke.frameGraph);
        ee && (we = ee.camera !== Qe)
      }
      we ? Ie(ee, Qe, je, (ee => {
        if (ae) {
          const Qe = new Blob([ee]);
          Ae.f.DownloadBlob(Qe), le && le("")
        } else le && le(ee)
      }), Me, 1, ee.getCreationOptions().antialias, void 0, void 0, void 0, void 0, Re) : ee.onEndFrameObservable.addOnce((() => {
        Je || (Je = document.createElement("canvas")), Je.width = oe, Je.height = re;
        const Qe = Je.getContext("2d"),
          je = ee.getRenderingCanvas();
        if (!Qe || !je) return void ie.d.Error("Failed to create screenshot. Rendering context or rendering canvas is not available.");
        const we = je.width,
          fe = je.height,
          Ne = Je.width,
          Pe = Je.height,
          me = Ne / we,
          pe = Pe / fe,
          ce = ne ? Math.max(me, pe) : Math.min(me, pe),
          ve = we * ce,
          Se = fe * ce,
          he = (Ne - ve) / 2,
          Ge = (Pe - Se) / 2;
        Qe.save(), Qe.fillStyle = Ye ? Ke.clearColor.toHexString() : "rgba(0, 0, 0, 0)", Qe.fillRect(0, 0, oe, re), Qe.restore(), Qe.drawImage(je, 0, 0, we, fe, he, Ge, ve, Se), ae ? (Ae.f.EncodeScreenshotCanvasData(Je, void 0, Me, void 0, Re), le && le("")) : Ae.f.EncodeScreenshotCanvasData(Je, le, Me, void 0, Re)
      }))
    }
    async function Ce(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        Me = arguments.length > 4 ? arguments[4] : void 0,
        ae = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Re = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        ne = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      return await new Promise(((Ye, re) => {
        We(ee, Qe, je, (ee => {
          "undefined" !== typeof ee ? Ye(ee) : re(new Error("Data is undefined"))
        }), le, ne, Me, ae, Re)
      }))
    }
    async function ye(ee, Qe, je, le) {
      let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        ae = arguments.length > 5 ? arguments[5] : void 0,
        Re = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return await new Promise((ne => {
        We(ee, Qe, {
          width: je,
          height: le
        }, (() => {
          ne()
        }), Me, !0, ae, Re)
      }))
    }

    function Ie(ee, Qe, ae, Re) {
      let ne = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Ye = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
        re = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        oe = arguments.length > 7 ? arguments[7] : void 0,
        Ae = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Pe = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        me = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
        pe = arguments.length > 11 ? arguments[11] : void 0,
        ce = arguments.length > 12 ? arguments[12] : void 0,
        ve = arguments.length > 13 ? arguments[13] : void 0,
        Se = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
        he = arguments.length > 15 ? arguments[15] : void 0;
      const Ge = Qe.yE();
      if (Ge.frameGraph) return void se(Ge.frameGraph, Qe, ae, ne, Ye, re, oe, pe, ve, !Re).then((ee => {
        Re && Re(ee)
      }));
      const {
        height: Fe,
        width: ge,
        finalWidth: te,
        finalHeight: Be
      } = be(ee, Qe, ae), ze = {
        width: ge,
        height: Fe
      };
      if (!Fe || !ge) return void ie.d.Error("Invalid 'size' parameter !");
      ee.skipFrameRender = !0;
      const Le = ee.getRenderWidth,
        Te = ee.getRenderHeight;
      ee.getRenderWidth = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && ee._currentRenderTarget ? ee._currentRenderTarget.width : ge
      }, ee.getRenderHeight = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && ee._currentRenderTarget ? ee._currentRenderTarget.height : Fe
      }, ee.onResizeObservable.hasObservers() && ee.onResizeObservable.notifyObservers(ee);
      const Ue = new Me.b("screenShot", ze, Ge, !1, !1, 0, !1, le.d.BILINEAR_SAMPLINGMODE, void 0, Pe, void 0, void 0, void 0, Ye);
      Ue.renderList = Ge.meshes.slice(), Ue.samples = Ye, Ue.renderSprites = Ae, Ue.activeCamera = Qe, Ue.forceLayerMaskCheck = me, ce?.(Ue);
      const qe = ve || we.DumpData,
        Je = () => {
          Ge.incrementRenderId(), Ge.resetCachedMaterial(), (0, Ne.h)((() => Ue.isReadyForRendering() && Qe.isReady(!0)), (() => {
            ee.onEndFrameObservable.addOnce((() => {
              te === ge && Be === Fe ? Ue.readPixels(void 0, void 0, void 0, !1).then((ee => {
                qe(ge, Fe, ee, Re, ne, oe, !0, void 0, pe), Ue.dispose()
              })) : (ee.isWebGPU ? je.e(733).then((() => je(68370))) : je.e(734).then((() => je(68373)))).then((async () => await (0, fe.d)("pass", Ue.getInternalTexture(), Ge, void 0, void 0, void 0, te, Be).then((Qe => {
                ee._readTexturePixels(Qe, te, Be, -1, 0, null, !0, !1, 0, 0).then((ee => {
                  qe(te, Be, ee, Re, ne, oe, !0, void 0, pe), Qe.dispose()
                }))
              }))))
            })), Ge.incrementRenderId(), Ge.resetCachedMaterial();
            const le = Ge.activeCamera,
              Me = Ge.activeCameras,
              ae = Qe.outputRenderTarget,
              Ye = Ge.spritesEnabled;
            Ge.activeCamera = Qe, Ge.activeCameras = null, Qe.outputRenderTarget = Ue, Ge.spritesEnabled = Ae;
            const re = Ge.meshes;
            Ge.meshes = Ue.renderList || Ge.meshes;
            try {
              Ge.render()
            } finally {
              Ge.activeCamera = le, Ge.activeCameras = Me, Qe.outputRenderTarget = ae, Ge.spritesEnabled = Ye, Ge.meshes = re, ee.getRenderWidth = Le, ee.getRenderHeight = Te, ee.onResizeObservable.hasObservers() && ee.onResizeObservable.notifyObservers(ee), Qe.getProjectionMatrix(!0), ee.skipFrameRender = !1
            }
          }), (() => {
            ee.skipFrameRender = !1, ee.getRenderWidth = Le, ee.getRenderHeight = Te, he?.()
          }), void 0, Se)
        };
      if (re) {
        const ee = new Ke("antialiasing", 1, Ge.activeCamera);
        Ue.addPostProcess(ee), ee.autoClear = !0, ee.onEffectCreatedObservable.addOnce((ee => {
          ee.isReady() ? Je() : ee.onCompiled = () => {
            Je()
          }
        }))
      } else Je()
    }
    async function He(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        ae = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Re = arguments.length > 6 ? arguments[6] : void 0,
        ne = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Ye = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        re = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
        oe = arguments.length > 10 ? arguments[10] : void 0,
        Ke = arguments.length > 11 ? arguments[11] : void 0,
        ie = arguments.length > 12 ? arguments[12] : void 0;
      return await new Promise(((Ae, we) => {
        Ie(ee, Qe, je, (ee => {
          "undefined" !== typeof ee ? Ae(ee) : we(new Error("Data is undefined"))
        }), le, Me, ae, Re, ne, Ye, re, oe, Ke, ie)
      }))
    }
    async function se(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        ae = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Re = arguments.length > 6 ? arguments[6] : void 0,
        ne = arguments.length > 7 ? arguments[7] : void 0,
        Ye = arguments.length > 8 ? arguments[8] : void 0,
        re = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        oe = arguments.length > 10 ? arguments[10] : void 0;
      const Ke = ee.engine,
        ie = ee.textureManager,
        {
          height: Ae,
          width: fe,
          finalWidth: Ne,
          finalHeight: me
        } = be(Ke, Qe, je),
        pe = {
          width: fe,
          height: Ae
        },
        ce = Ye || we.DumpData,
        ve = ee.tasks,
        Se = ve.length,
        he = ee.pausedExecution,
        Fe = Ke.getCaps().parallelShaderCompile;
      ie.setBackBufferTextures(0, 0, {
        size: pe,
        options: {
          createMipMaps: !1,
          samples: Me,
          types: [0],
          formats: [5],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot color"]
        },
        sizeIsPercentage: !1
      }, {
        size: pe,
        options: {
          createMipMaps: !1,
          samples: Me,
          types: [0],
          formats: [Ke.isStencilEnable ? 13 : 14],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot depth"]
        },
        sizeIsPercentage: !1
      });
      let te = Pe;
      if (ae) {
        const Qe = new Ge("fxaa", ee);
        Qe.sourceTexture = te, te = Qe.outputTexture, ee.addTask(Qe)
      }
      if (Ne !== fe || me !== Ae) {
        const Qe = new ge("pass", ee);
        Qe.sourceTexture = te, Qe.targetTexture = ee.textureManager.createRenderTargetTexture("pass_output", {
          size: {
            width: Ne,
            height: me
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
        }), te = Qe.outputTexture, ee.addTask(Qe)
      }
      const Be = qe.FindMainObjectRenderer(ee);
      let ze = null;
      Be && (ze = Be.camera, Be.camera = Qe), Ke.getCaps().parallelShaderCompile = void 0, await ee.buildAsync();
      const Le = oe ?? (ie.hasHistoryTextures ? 32 : 1);
      for (let we = 0; we < Le; ++we) ee.execute();
      ee.pausedExecution = !0, Ke.getCaps().parallelShaderCompile = Fe;
      for (let we = Se; we < ve.length; ++we) ee.tasks[we].dispose();
      ee.tasks.length = Se, Be && ze && (Be.camera = ze);
      const Te = ee.textureManager.getTextureFromHandle(te);
      return Te.incrementReferences(), ie.resetBackBufferTextures(), await ee.buildAsync(), ee.pausedExecution = he, new Promise((ee => {
        Ke._readTexturePixels(Te, Ne, me, -1, 0, null, !0, !1, 0, 0).then((async Qe => {
          Te.dispose(), ce(Ne, me, Qe, re ? void 0 : Qe => ee(Qe), le, Re, !0, void 0, ne), re && ee(null)
        }))
      }))
    }

    function be(ee, Qe, je) {
      let le = 0,
        Me = 0,
        ae = 0,
        Re = 0;
      if ("object" === typeof je) {
        const ne = je.precision ? Math.abs(je.precision) : 1;
        je.width && je.height ? (le = je.height * ne, Me = je.width * ne) : je.width && !je.height ? (Me = je.width * ne, le = Math.round(Me / ee.getAspectRatio(Qe))) : je.height && !je.width ? (le = je.height * ne, Me = Math.round(le * ee.getAspectRatio(Qe))) : (Me = Math.round(ee.getRenderWidth() * ne), le = Math.round(Me / ee.getAspectRatio(Qe))), je.finalWidth && je.finalHeight ? (Re = je.finalHeight, ae = je.finalWidth) : je.finalWidth && !je.finalHeight ? (ae = je.finalWidth, Re = Math.round(ae / ee.getAspectRatio(Qe))) : je.finalHeight && !je.finalWidth ? (Re = je.finalHeight, ae = Math.round(Re * ee.getAspectRatio(Qe))) : (ae = Me, Re = le)
      } else isNaN(je) || (le = je, Me = je, ae = je, Re = je);
      return Me && (Me = Math.floor(Me)), le && (le = Math.floor(le)), ae && (ae = Math.floor(ae)), Re && (Re = Math.floor(Re)), {
        height: 0 | le,
        width: 0 | Me,
        finalWidth: 0 | ae,
        finalHeight: 0 | Re
      }
    }
    const de = {
      CreateScreenshot: We,
      CreateScreenshotAsync: Ce,
      CreateScreenshotWithResizeAsync: ye,
      CreateScreenshotUsingRenderTarget: Ie,
      CreateScreenshotUsingRenderTargetAsync: He,
      CreateScreenshotForFrameGraphAsync: se
    };
    let ke = !1;

    function Oe() {
      if (ke) return;
      ke = !0;
      Ae.f.CreateScreenshot = We, Ae.f.CreateScreenshotAsync = Ce, Ae.f.CreateScreenshotUsingRenderTarget = Ie, Ae.f.CreateScreenshotUsingRenderTargetAsync = He
    }
    Oe()
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);