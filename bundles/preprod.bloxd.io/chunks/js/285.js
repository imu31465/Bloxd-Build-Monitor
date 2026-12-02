export const id = 285;
export const ids = [285, 286];
export const modules = {
  43573: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => ZV,
      f: () => bV
    });
    var tV = PV(43335),
      pV = PV(43343),
      fV = PV(39969),
      IV = PV(40089),
      SV = PV(43582),
      gV = PV(43549),
      jV = PV(40011);
    let ZV = (() => {
        var VV;
        let XV, PV, gV = SV.e,
          jV = [],
          ZV = [],
          cV = [],
          bV = [];
        return VV = class extends gV {
          constructor(VV, XV, PV, pV) {
            super(VV, PV, pV), this.groundColor = (0, tV.k)(this, jV, new IV.d(0, 0, 0)), this.direction = ((0, tV.k)(this, ZV), (0, tV.k)(this, cV, void 0)), (0, tV.k)(this, bV), this.direction = XV || fV.o.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(VV) {
            return this.direction = fV.o.Normalize(VV.subtract(fV.o.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(VV, XV) {
            const PV = fV.o.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", PV.x, PV.y, PV.z, 0, XV), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), XV), this
          }
          transferToNodeMaterialEffect(VV, XV) {
            const PV = fV.o.Normalize(this.direction);
            return VV.setFloat3(XV, PV.x, PV.y, PV.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = fV.b.Identity()), this._worldMatrix
          }
          getTypeID() {
            return SV.e.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(VV, XV) {
            VV["HEMILIGHT" + XV] = !0
          }
        }, (() => {
          const fV = "function" === typeof Symbol && Symbol.metadata ? Object.create(gV[Symbol.metadata] ?? null) : void 0;
          XV = [(0, pV.n)()], PV = [(0, pV.G)()], (0, tV.j)(null, null, XV, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: VV => "groundColor" in VV,
              get: VV => VV.groundColor,
              set: (VV, XV) => {
                VV.groundColor = XV
              }
            },
            metadata: fV
          }, jV, ZV), (0, tV.j)(null, null, PV, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: VV => "direction" in VV,
              get: VV => VV.direction,
              set: (VV, XV) => {
                VV.direction = XV
              }
            },
            metadata: fV
          }, cV, bV), fV && Object.defineProperty(VV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fV
          })
        })(), VV
      })(),
      cV = !1;

    function bV() {
      cV || (cV = !0, gV.e.AddNodeConstructor("Light_Type_3", ((VV, XV) => () => new ZV(VV, fV.o.Zero(), XV))), (0, jV.g)("BABYLON.HemisphericLight", ZV))
    }
  },
  40643: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV
    });
    var tV = PV(40651);
    class pV {
      static GetPlanes(VV) {
        const XV = [];
        for (let PV = 0; PV < 6; PV++) XV.push(new tV.d(0, 0, 0, 0));
        return pV.GetPlanesToRef(VV, XV), XV
      }
      static GetNearPlaneToRef(VV, XV) {
        const PV = VV.m;
        XV.normal.x = PV[3] + PV[2], XV.normal.y = PV[7] + PV[6], XV.normal.z = PV[11] + PV[10], XV.d = PV[15] + PV[14], XV.normalize()
      }
      static GetFarPlaneToRef(VV, XV) {
        const PV = VV.m;
        XV.normal.x = PV[3] - PV[2], XV.normal.y = PV[7] - PV[6], XV.normal.z = PV[11] - PV[10], XV.d = PV[15] - PV[14], XV.normalize()
      }
      static GetLeftPlaneToRef(VV, XV) {
        const PV = VV.m;
        XV.normal.x = PV[3] + PV[0], XV.normal.y = PV[7] + PV[4], XV.normal.z = PV[11] + PV[8], XV.d = PV[15] + PV[12], XV.normalize()
      }
      static GetRightPlaneToRef(VV, XV) {
        const PV = VV.m;
        XV.normal.x = PV[3] - PV[0], XV.normal.y = PV[7] - PV[4], XV.normal.z = PV[11] - PV[8], XV.d = PV[15] - PV[12], XV.normalize()
      }
      static GetTopPlaneToRef(VV, XV) {
        const PV = VV.m;
        XV.normal.x = PV[3] - PV[1], XV.normal.y = PV[7] - PV[5], XV.normal.z = PV[11] - PV[9], XV.d = PV[15] - PV[13], XV.normalize()
      }
      static GetBottomPlaneToRef(VV, XV) {
        const PV = VV.m;
        XV.normal.x = PV[3] + PV[1], XV.normal.y = PV[7] + PV[5], XV.normal.z = PV[11] + PV[9], XV.d = PV[15] + PV[13], XV.normalize()
      }
      static GetPlanesToRef(VV, XV) {
        pV.GetNearPlaneToRef(VV, XV[0]), pV.GetFarPlaneToRef(VV, XV[1]), pV.GetLeftPlaneToRef(VV, XV[2]), pV.GetRightPlaneToRef(VV, XV[3]), pV.GetTopPlaneToRef(VV, XV[4]), pV.GetBottomPlaneToRef(VV, XV[5])
      }
      static IsPointInFrustum(VV, XV) {
        for (let PV = 0; PV < 6; PV++)
          if (XV[PV].dotCoordinate(VV) < 0) return !1;
        return !0
      }
    }
  },
  40651: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV
    });
    var tV = PV(39969);
    class pV {
      constructor(VV, XV, PV, pV) {
        this.normal = new tV.o(VV, XV, PV), this.d = pV
      }
      lfV() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new pV(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let VV = this.normal.getHashCode();
        return VV = 397 * VV ^ this.d, VV
      }
      normalize() {
        const VV = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let XV = 0;
        return 0 !== VV && (XV = 1 / VV), this.normal.x *= XV, this.normal.y *= XV, this.normal.z *= XV, this.d *= XV, this
      }
      transform(VV) {
        const XV = pV._TmpMatrix;
        VV.invertToRef(XV);
        const PV = XV.m,
          tV = this.normal.x,
          fV = this.normal.y,
          IV = this.normal.z,
          SV = this.d,
          gV = tV * PV[0] + fV * PV[1] + IV * PV[2] + SV * PV[3],
          jV = tV * PV[4] + fV * PV[5] + IV * PV[6] + SV * PV[7],
          ZV = tV * PV[8] + fV * PV[9] + IV * PV[10] + SV * PV[11],
          cV = tV * PV[12] + fV * PV[13] + IV * PV[14] + SV * PV[15];
        return new pV(gV, jV, ZV, cV)
      }
      dotCoordinate(VV) {
        return this.normal.x * VV.x + this.normal.y * VV.y + this.normal.z * VV.z + this.d
      }
      copyFromPoints(VV, XV, PV) {
        const tV = XV.x - VV.x,
          pV = XV.y - VV.y,
          fV = XV.z - VV.z,
          IV = PV.x - VV.x,
          SV = PV.y - VV.y,
          gV = PV.z - VV.z,
          jV = pV * gV - fV * SV,
          ZV = fV * IV - tV * gV,
          cV = tV * SV - pV * IV,
          bV = Math.sqrt(jV * jV + ZV * ZV + cV * cV);
        let kV;
        return kV = 0 !== bV ? 1 / bV : 0, this.normal.x = jV * kV, this.normal.y = ZV * kV, this.normal.z = cV * kV, this.d = -(this.normal.x * VV.x + this.normal.y * VV.y + this.normal.z * VV.z), this
      }
      isFrontFacingTo(VV, XV) {
        return tV.o.Dot(this.normal, VV) <= XV
      }
      signedDistanceTo(VV) {
        return tV.o.Dot(VV, this.normal) + this.d
      }
      static FromArray(VV) {
        return new pV(VV[0], VV[1], VV[2], VV[3])
      }
      static FromPoints(VV, XV, PV) {
        const tV = new pV(0, 0, 0, 0);
        return tV.copyFromPoints(VV, XV, PV), tV
      }
      static FromPositionAndNormal(VV, XV) {
        const PV = new pV(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(VV, XV, PV)
      }
      static FromPositionAndNormalToRef(VV, XV, PV) {
        return PV.normal.oB(XV), PV.normal.normalize(), PV.d = -VV.dot(PV.normal), PV
      }
      static SignedDistanceToPlaneFromPositionAndNormal(VV, XV, PV) {
        const pV = -(XV.x * VV.x + XV.y * VV.y + XV.z * VV.z);
        return tV.o.Dot(PV, XV) + pV
      }
    }
    pV._TmpMatrix = tV.b.Identity()
  },
  40991: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => tV
    });
    class tV {
      constructor(VV, XV, PV, tV) {
        this.x = VV, this.y = XV, this.width = PV, this.height = tV
      }
      toGlobal(VV, XV) {
        return new tV(this.x * VV, this.y * XV, this.width * VV, this.height * XV)
      }
      toGlobalToRef(VV, XV, PV) {
        return PV.x = this.x * VV, PV.y = this.y * XV, PV.width = this.width * VV, PV.height = this.height * XV, this
      }
      clone() {
        return new tV(this.x, this.y, this.width, this.height)
      }
    }
  },
  41663: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV
    });
    var tV = PV(41666);
    const pV = (VV, XV, PV) => VV ? VV.getClassName && "Mesh" === VV.getClassName() ? null : !VV.getClassName || "SubMesh" !== VV.getClassName() && "PhysicsBody" !== VV.getClassName() ? VV.clone ? VV.clone() : Array.isArray(VV) ? VV.slice() : PV && "object" === typeof VV ? {
      ...VV
    } : null : VV.clone(XV) : null;
    class fV {
      static DeepCopy(VV, XV, PV, fV) {
        let IV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const SV = function(VV) {
          const XV = [];
          do {
            const PV = Object.getOwnPropertyNames(VV);
            for (const VV of PV) - 1 === XV.indexOf(VV) && XV.push(VV)
          } while (VV = Object.getPrototypeOf(VV));
          return XV
        }(VV);
        for (const jV of SV) {
          if ("_" === jV[0] && (!fV || -1 === fV.indexOf(jV))) continue;
          if (jV.endsWith("Observable")) continue;
          if (PV && -1 !== PV.indexOf(jV)) continue;
          const SV = VV[jV],
            ZV = typeof SV;
          if ("function" !== ZV) try {
            if ("object" === ZV)
              if (SV instanceof Uint8Array) XV[jV] = Uint8Array.from(SV);
              else if (SV instanceof Array) {
              if (XV[jV] = [], SV.length > 0)
                if ("object" == typeof SV[0])
                  for (let VV = 0; VV < SV.length; VV++) {
                    const PV = pV(SV[VV], XV, IV); - 1 === XV[jV].indexOf(PV) && XV[jV].push(PV)
                  } else XV[jV] = SV.slice(0)
            } else XV[jV] = pV(SV, XV, IV);
            else XV[jV] = SV
          } catch (gV) {
            tV.d.Warn(gV.message)
          }
        }
      }
    }
  },
  40790: (VV, XV, PV) => {
    function tV() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (VV => {
        const XV = 16 * Math.random() | 0;
        return ("x" === VV ? XV : 3 & XV | 8).toString(16)
      }))
    }
    PV.d(XV, {
      b: () => tV
    })
  },
  41666: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => tV
    });
    class tV {
      static _CheckLimit(VV, XV) {
        let PV = tV._LogLimitOutputs[VV];
        return PV ? PV.current++ : (PV = {
          limit: XV,
          current: 1
        }, tV._LogLimitOutputs[VV] = PV), PV.current <= PV.limit
      }
      static _GenerateLimitMessage(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const PV = tV._LogLimitOutputs[VV];
        if (!PV || !tV.MessageLimitReached) return;
        const pV = this._Levels[XV];
        PV.current === PV.limit && tV[pV.name](tV.MessageLimitReached.replace(/%LIMIT%/g, "" + PV.limit).replace(/%TYPE%/g, pV.name ?? ""))
      }
      static _AddLogEntry(VV) {
        tV._LogCache = VV + tV._LogCache, tV.OnNewCacheEntry && tV.OnNewCacheEntry(VV)
      }
      static _FormatMessage(VV) {
        const XV = VV => VV < 10 ? "0" + VV : "" + VV,
          PV = new Date;
        return "[" + XV(PV.getHours()) + ":" + XV(PV.getMinutes()) + ":" + XV(PV.getSeconds()) + "]: " + VV
      }
      static _LogDisabled(VV, XV) {}
      static _LogEnabled() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          XV = arguments.length > 1 ? arguments[1] : void 0,
          PV = arguments.length > 2 ? arguments[2] : void 0;
        const pV = Array.isArray(XV) ? XV[0] : XV;
        if (void 0 !== PV && !tV._CheckLimit(pV, PV)) return;
        const fV = tV._FormatMessage(pV),
          IV = this._Levels[VV],
          SV = Array.isArray(XV) ? XV.slice(1) : [];
        IV.logFunc && IV.logFunc("BJS - " + fV, ...SV);
        const gV = `<div style='color:${IV.color}'>${fV}</div><br>`;
        tV._AddLogEntry(gV), tV._GenerateLimitMessage(pV, VV)
      }
      static get LogCache() {
        return tV._LogCache
      }
      static ClearLogCache() {
        tV._LogCache = "", tV._LogLimitOutputs = {}, tV.errorsCount = 0
      }
      static set LogLevels(VV) {
        tV.Log = tV._LogDisabled, tV.Warn = tV._LogDisabled, tV.Error = tV._LogDisabled;
        const XV = [tV.MessageLogLevel, tV.WarningLogLevel, tV.ErrorLogLevel];
        for (const PV of XV)
          if ((VV & PV) === PV) {
            const VV = this._Levels[PV];
            tV[VV.name] = tV._LogEnabled.bind(tV, PV)
          }
      }
    }
    tV.NoneLogLevel = 0, tV.MessageLogLevel = 1, tV.WarningLogLevel = 2, tV.ErrorLogLevel = 4, tV.AllLogLevel = 7, tV.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", tV._LogCache = "", tV._LogLimitOutputs = {}, tV._Levels = [{}, {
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
    }], tV.errorsCount = 0, tV.Log = tV._LogEnabled.bind(tV, tV.MessageLogLevel), tV.Warn = tV._LogEnabled.bind(tV, tV.WarningLogLevel), tV.Error = tV._LogEnabled.bind(tV, tV.ErrorLogLevel)
  },
  65853: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      CreateScreenshot: () => vV,
      CreateScreenshotAsync: () => DV,
      CreateScreenshotForFrameGraphAsync: () => hV,
      CreateScreenshotUsingRenderTarget: () => QV,
      CreateScreenshotUsingRenderTargetAsync: () => oV,
      CreateScreenshotWithResizeAsync: () => BV,
      RegisterScreenshotTools: () => NV,
      ScreenshotTools: () => GV
    });
    var tV = PV(43789),
      pV = PV(55569),
      fV = PV(55549),
      IV = PV(43358),
      SV = PV(55555),
      gV = PV(39991),
      jV = PV(39969);
    class ZV extends SV.g {
      static _GetDefines(VV) {
        if (!VV) return null;
        return VV.extractDriverInfo().toLowerCase().indexOf("mali") > -1 ? "#define MALI 1\n" : null
      }
      _gatherImports(VV, XV) {
        VV ? (this._webGPUReady = !0, XV.push(Promise.all([PV.e(710).then((() => PV(66080))), PV.e(711).then((() => PV(66088)))]))) : XV.push(Promise.all([PV.e(712).then((() => PV(66095))), PV.e(713).then((() => PV(66098)))]))
      }
      constructor(VV) {
        const XV = {
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: VV,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || gV.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          vertexShader: ZV.VertexUrl,
          fragmentShader: ZV.FragmentUrl,
          uniforms: ZV.Uniforms
        };
        super({
          ...XV,
          defines: ZV._GetDefines(XV.engine)
        }), this.texelSize = new jV.n(0, 0)
      }
      bind() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        super.bind(VV), this._drawWrapper.effect.setFloat2("texelSize", this.texelSize.x, this.texelSize.y)
      }
    }
    ZV.VertexUrl = "fxaa", ZV.FragmentUrl = "fxaa", ZV.Uniforms = ["texelSize"];
    class cV extends fV.b {
      getClassName() {
        return "FxaaPostProcess"
      }
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          pV = arguments.length > 3 ? arguments[3] : void 0,
          fV = arguments.length > 4 ? arguments[4] : void 0,
          IV = arguments.length > 5 ? arguments[5] : void 0,
          SV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const gV = {
          uniforms: ZV.Uniforms,
          size: "number" === typeof XV ? XV : void 0,
          camera: PV,
          samplingMode: pV || tV.g.BILINEAR_SAMPLINGMODE,
          engine: fV,
          reusable: IV,
          textureType: SV,
          ...XV
        };
        super(VV, ZV.FragmentUrl, {
          effectWrapper: "number" !== typeof XV && XV.effectWrapper ? void 0 : new ZV(VV, fV, gV),
          ...gV
        }), this.onApplyObservable.add((VV => {
          this._effectWrapper.texelSize = this.texelSize
        }))
      }
      static _Parse(VV, XV, PV, tV) {
        return IV.b.Parse((() => new cV(VV.name, VV.options, XV, VV.renderTargetSamplingMode, PV.QL(), VV.reusable)), VV, PV, tV)
      }
    }
    var bV = PV(41666),
      kV = PV(43439),
      LV = PV(55584),
      TV = PV(55567),
      wV = PV(43232);
    const nV = 0;
    class eV {
      constructor(VV, XV, PV) {
        this.name = VV, this._parentTask = XV, this._context = PV, this.disabled = !1
      }
      setInitializeFunc(VV) {
        this._initFunc = VV
      }
      setExecuteFunc(VV) {
        this._executeFunc = VV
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
    class sV extends eV {
      static IsObjectListPass(VV) {
        return void 0 !== VV.setObjectList
      }
      get objectList() {
        return this._objectList
      }
      setObjectList(VV) {
        this._objectList = VV
      }
      constructor(VV, XV, PV, tV) {
        super(VV, XV, PV), this._engine = tV
      }
      _isValid() {
        const VV = super._isValid();
        return VV || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
      }
    }
    class YV extends eV {
      static IsRenderPass(VV) {
        return void 0 !== VV.setRenderTarget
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
      constructor(VV, XV, PV, tV) {
        super(VV, XV, PV), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = tV
      }
      setRenderTarget(VV) {
        this._renderTarget = VV
      }
      setRenderTargetDepth(VV) {
        this._renderTargetDepth = VV
      }
      addDependencies(VV) {
        if (void 0 !== VV)
          if (Array.isArray(VV))
            for (const XV of VV) this._dependencies.add(XV);
          else this._dependencies.add(VV)
      }
      collectDependencies(VV) {
        const XV = this._dependencies.keys();
        for (let PV = XV.next(); !0 !== PV.done; PV = XV.next()) VV.add(PV.value);
        if (void 0 !== this._renderTarget)
          if (Array.isArray(this._renderTarget))
            for (const PV of this._renderTarget) void 0 !== PV && VV.add(PV);
          else VV.add(this._renderTarget);
        void 0 !== this._renderTargetDepth && VV.add(this._renderTargetDepth)
      }
      setOutputLayerAndFaceIndices(VV) {
        const XV = this.frameGraphRenderTarget.renderTargetWrapper;
        if (XV)
          for (const PV of VV) XV.setLayerAndFaceIndex(PV.targetIndex, PV.layerIndex, PV.faceIndex)
      }
      _initialize() {
        this._frameGraphRenderTarget = this._context.createRenderTarget(this.name, this._renderTarget, this._renderTargetDepth, this.depthReadOnly, this.stencilReadOnly), super._initialize()
      }
      _execute() {
        this._context.bindRenderTarget(this._frameGraphRenderTarget), super._execute(), this._context.restoreDefaultFramebuffer()
      }
      _isValid() {
        const VV = super._isValid();
        return VV || (void 0 !== this._renderTarget || void 0 !== this.renderTargetDepth ? null : "Render target and render target depth cannot both be undefined.")
      }
      _dispose() {
        this._frameGraphRenderTarget?.dispose()
      }
    }
    var UV = PV(39997);
    class CV {
      get name() {
        return this._name
      }
      set name(VV) {
        this._name = VV
      }
      get disabled() {
        return this._disabled
      }
      set disabled(VV) {
        this._disabled = VV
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
      constructor(VV, XV) {
        this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new UV.b, this.onBeforeTaskExecute = new UV.b, this.onAfterTaskExecute = new UV.b, this.name = VV, this._frameGraph = XV, this._reset()
      }
      _reset() {
        for (const VV of this._passes) VV._dispose();
        for (const VV of this._passesDisabled) VV._dispose();
        this._passes.length = 0, this._passesDisabled.length = 0
      }
      _addPass(VV, XV) {
        XV ? this._passesDisabled.push(VV) : this._passes.push(VV)
      }
      _checkTask() {
        let VV, XV = null,
          PV = null;
        for (const SV of this._passes) {
          const tV = SV._isValid();
          if (tV) throw new Error(`Pass "${SV.name}" is not valid. ${tV}`);
          if (YV.IsRenderPass(SV)) {
            const VV = Array.isArray(SV.renderTarget) ? SV.renderTarget : [SV.renderTarget];
            XV = [];
            for (const PV of VV) void 0 !== PV && XV.push(this._frameGraph.textureManager.getTextureFromHandle(PV));
            PV = void 0 !== SV.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(SV.renderTargetDepth) : null
          } else sV.IsObjectListPass(SV) && (VV = SV.objectList)
        }
        let tV, pV = null,
          fV = [],
          IV = null;
        for (const SV of this._passesDisabled) {
          const VV = SV._isValid();
          if (VV) throw new Error(`Pass "${SV.name}" is not valid. ${VV}`);
          if (YV.IsRenderPass(SV)) {
            const VV = Array.isArray(SV.renderTarget) ? SV.renderTarget : [SV.renderTarget];
            pV = [];
            for (const XV of VV) void 0 !== XV && pV.push(this._frameGraph.textureManager.getTextureFromHandle(XV));
            fV = VV, IV = void 0 !== SV.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(SV.renderTargetDepth) : null
          } else sV.IsObjectListPass(SV) && (tV = SV.objectList)
        }
        if (this._passesDisabled.length > 0) {
          if (!this._checkSameRenderTarget(XV, pV)) {
            let VV = !0;
            for (const XV of fV)
              if (void 0 !== XV && !this._frameGraph.textureManager.isHistoryTexture(XV)) {
                VV = !1;
                break
              } if (!VV) throw new Error(`The output texture of the task "${this.name}" is different when it is enabled or disabled.`)
          }
          if (PV !== IV && null !== IV) throw new Error(`The output depth texture of the task "${this.name}" is different when it is enabled or disabled.`);
          if (VV !== tV && null !== tV) throw new Error(`The output object list of the task "${this.name}" is different when it is enabled or disabled.`)
        }
      }
      _execute() {
        const VV = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
        this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const XV of VV) XV._execute()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
        this.onAfterTaskExecute.notifyObservers(this)
      }
      _initializePasses() {
        this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const VV of this._passes) VV._initialize();
          for (const VV of this._passesDisabled) VV._initialize()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
      }
      _checkSameRenderTarget(VV, XV) {
        if (null === VV || null === XV) return VV === XV;
        if (VV.length !== XV.length) return !1;
        for (let PV = 0; PV < VV.length; PV++)
          if (VV[PV] !== XV[PV]) return !1;
        return !0
      }
    }
    class lV extends CV {
      get alphaMode() {
        return this.postProcess.alphaMode
      }
      set alphaMode(VV) {
        this.postProcess.alphaMode = VV
      }
      get drawWrapper() {
        return this._postProcessDrawWrapper
      }
      constructor(VV, XV, PV) {
        super(VV, XV), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = PV, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture = this._frameGraph.textureManager.createDanglingHandle(), this.outputDepthAttachmentTexture = this._frameGraph.textureManager.createDanglingHandle()
      }
      isReady() {
        return this.postProcess.isReady()
      }
      getClassName() {
        return "FrameGraphPostProcessTask"
      }
      record() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          XV = arguments.length > 1 ? arguments[1] : void 0,
          PV = arguments.length > 2 ? arguments[2] : void 0;
        if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
        const tV = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
        if (tV && (tV.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, tV), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentTexture, this.depthAttachmentTexture), tV) {
          const VV = this._frameGraph.textureManager.getTextureAbsoluteDimensions(tV);
          this._sourceWidth = VV.width, this._sourceHeight = VV.height
        }
        const pV = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
        this._outputWidth = pV.size.width, this._outputHeight = pV.size.height;
        const fV = this._frameGraph.addRenderPass(this.name);
        if (fV.depthReadOnly = this.depthReadOnly, fV.stencilReadOnly = this.stencilReadOnly, fV.addDependencies(this.sourceTexture), fV.setRenderTarget(this.outputTexture), fV.setRenderTargetDepth(this.depthAttachmentTexture), fV.setExecuteFunc((VV => {
            VV.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && VV.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), XV?.(VV), this.viewport && VV.setViewport(this.viewport), VV.applyFullScreenEffect(this._postProcessDrawWrapper, (() => {
              void 0 !== this.sourceTexture && VV.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), PV?.(VV), this.postProcess.bind()
            }), this.stencilState, this.disableColorWrite, this.drawBackFace, this.depthTest, void 0 !== this.viewport), VV.restoreDefaultFramebuffer(), VV.popDebugGroup()
          })), !VV) {
          const VV = this._frameGraph.addRenderPass(this.name + "_disabled", !0);
          VV.depthReadOnly = this.depthReadOnly, VV.stencilReadOnly = this.stencilReadOnly, VV.addDependencies(this.sourceTexture), VV.setRenderTarget(this.outputTexture), VV.setRenderTargetDepth(this.depthAttachmentTexture), VV.setExecuteFunc((VV => {
            void 0 !== this.sourceTexture && 0 === this.alphaMode && (this.viewport && VV.setViewport(this.viewport), VV.copyTexture(this.sourceTexture, void 0, void 0 !== this.viewport))
          }))
        }
        return fV
      }
      dispose() {
        this.postProcess.dispose(), super.dispose()
      }
    }
    class EV extends lV {
      constructor(VV, XV, PV) {
        super(VV, XV, PV || new ZV(VV, XV.engine))
      }
      getClassName() {
        return "FrameGraphFXAATask"
      }
      record() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          XV = arguments.length > 1 ? arguments[1] : void 0,
          PV = arguments.length > 2 ? arguments[2] : void 0;
        const tV = super.record(VV, XV, PV);
        return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, tV
      }
    }
    var OV = PV(55578);
    class FV extends lV {
      constructor(VV, XV, PV) {
        super(VV, XV, PV || new OV.f(VV, XV.engine))
      }
      getClassName() {
        return "FrameGraphPassTask"
      }
    }
    var KV = PV(43431),
      rV = PV(43506),
      WV = PV(43476),
      dV = PV(43573),
      aV = PV(40089);
    class iV {
      getRenderCamera(VV) {
        if (this._renderCamera) return this._renderCamera;
        {
          let XV;
          return XV = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, VV && XV && XV.isRigCamera ? XV.rigParent : XV
        }
      }
      setRenderCamera(VV) {
        this._renderCamera = VV
      }
      _getSharedGizmoLight() {
        return this._sharedGizmoLight || (this._sharedGizmoLight = new dV.e("shared gizmo light", new jV.o(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = aV.d.Gray()), this._sharedGizmoLight
      }
      static get DefaultUtilityLayer() {
        return null == iV._DefaultUtilityLayer ? iV._CreateDefaultUtilityLayerFromScene(gV.c.LastCreatedScene) : iV._DefaultUtilityLayer
      }
      static _CreateDefaultUtilityLayerFromScene(VV) {
        return iV._DefaultUtilityLayer = new iV(VV), iV._DefaultUtilityLayer.originalScene.HJ.addOnce((() => {
          iV._DefaultUtilityLayer = null
        })), iV._DefaultUtilityLayer
      }
      static get DefaultKeepDepthUtilityLayer() {
        return null == iV._DefaultKeepDepthUtilityLayer ? iV._CreateDefaultKeepUtilityLayerFromScene(gV.c.LastCreatedScene) : iV._DefaultKeepDepthUtilityLayer
      }
      static _CreateDefaultKeepUtilityLayerFromScene(VV) {
        return iV._DefaultKeepDepthUtilityLayer = new iV(VV), iV._DefaultKeepDepthUtilityLayer.utilityLayerScene.autoClearDepthAndStencil = !1, iV._DefaultKeepDepthUtilityLayer.originalScene.HJ.addOnce((() => {
          iV._DefaultKeepDepthUtilityLayer = null
        })), iV._DefaultKeepDepthUtilityLayer
      }
      constructor(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.originalScene = VV, this.handleEvents = XV, this._pointerCaptures = {}, this._lastPointerEvents = {}, this._sharedGizmoLight = null, this._renderCamera = null, this.pickUtilitySceneFirst = !0, this.shouldRender = !0, this.onlyCheckPointerDownEvents = !0, this.processAllEvents = !1, this.pickingEnabled = !0, this.onPointerOutObservable = new UV.b, this.utilityLayerScene = new KV.f(VV.QL(), {
          virtual: !0,
          useFloatingOrigin: VV.floatingOriginMode
        }), this.utilityLayerScene.useRightHandedSystem = VV.useRightHandedSystem, this.utilityLayerScene._allowPostProcessClearColor = !1, this.utilityLayerScene.postProcessesEnabled = !1, this.utilityLayerScene.detachControl(), XV && (this._originalPointerObserver = VV.onPrePointerObservable.add((XV => {
          if (!this.utilityLayerScene.activeCamera) return;
          if (!this.pickingEnabled) return;
          if (!this.processAllEvents && XV.type !== rV.e.POINTERMOVE && XV.type !== rV.e.POINTERUP && XV.type !== rV.e.POINTERDOWN && XV.type !== rV.e.POINTERDOUBLETAP) return;
          this.utilityLayerScene.pointerX = VV.pointerX, this.utilityLayerScene.pointerY = VV.pointerY;
          const PV = XV.event;
          if (VV.isPointerCaptured(PV.pointerId)) return void(this._pointerCaptures[PV.pointerId] = !1);
          const tV = PV => {
              let tV;
              if (XV.nearInteractionPickingInfo) tV = XV.nearInteractionPickingInfo.pickedMesh.xJ() == PV ? XV.nearInteractionPickingInfo : new WV.d;
              else if (PV !== this.utilityLayerScene && XV.originalPickingInfo) tV = XV.originalPickingInfo;
              else {
                let pV = null;
                this._renderCamera && (pV = PV._activeCamera, PV._activeCamera = this._renderCamera, XV.ray = null), tV = XV.ray ? PV.pickWithRay(XV.ray) : PV.sk(VV.pointerX, VV.pointerY), pV && (PV._activeCamera = pV)
              }
              return tV
            },
            pV = tV(this.utilityLayerScene);
          if (!XV.ray && pV && (XV.ray = pV.ray), XV.originalPickingInfo?.aimTransform && pV && (pV.aimTransform = XV.originalPickingInfo.aimTransform, pV.gripTransform = XV.originalPickingInfo.gripTransform), this.utilityLayerScene.onPrePointerObservable.notifyObservers(XV), this.onlyCheckPointerDownEvents && XV.type != rV.e.POINTERDOWN) return XV.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new rV.h(XV.type, XV.event, pV), XV.type), void(XV.type === rV.e.POINTERUP && this._pointerCaptures[PV.pointerId] && (this._pointerCaptures[PV.pointerId] = !1));
          if (this.utilityLayerScene.autoClearDepthAndStencil || this.pickUtilitySceneFirst) pV && pV.hit && (XV.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new rV.h(XV.type, XV.event, pV), XV.type), XV.skipOnPointerObservable = !0);
          else {
            const PV = tV(VV),
              fV = XV.event;
            PV && pV && (0 === pV.distance && PV.pickedMesh ? this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(PV.pickedMesh) ? (this._notifyObservers(XV, PV, fV), XV.skipOnPointerObservable = !0) : XV.type === rV.e.POINTERDOWN ? (this._pointerCaptures[fV.pointerId] = !0, this._notifyObservers(XV, PV, fV)) : XV.type !== rV.e.POINTERMOVE && XV.type !== rV.e.POINTERUP || (this._lastPointerEvents[fV.pointerId] && (this.onPointerOutObservable.notifyObservers(fV.pointerId), delete this._lastPointerEvents[fV.pointerId]), this._notifyObservers(XV, PV, fV)) : !this._pointerCaptures[fV.pointerId] && (pV.distance < PV.distance || 0 === PV.distance) ? (this._notifyObservers(XV, pV, fV), XV.skipOnPointerObservable || (XV.skipOnPointerObservable = pV.distance > 0)) : !this._pointerCaptures[fV.pointerId] && pV.distance >= PV.distance && (this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(PV.pickedMesh) ? (this._notifyObservers(XV, PV, fV), XV.skipOnPointerObservable = !0) : (XV.type !== rV.e.POINTERMOVE && XV.type !== rV.e.POINTERUP || this._lastPointerEvents[fV.pointerId] && (this.onPointerOutObservable.notifyObservers(fV.pointerId), delete this._lastPointerEvents[fV.pointerId]), this._notifyObservers(XV, pV, fV))), XV.type === rV.e.POINTERUP && this._pointerCaptures[fV.pointerId] && (this._pointerCaptures[fV.pointerId] = !1))
          }
        })), this._originalPointerObserver && VV.onPrePointerObservable.makeObserverTopPriority(this._originalPointerObserver)), this.utilityLayerScene.autoClear = !1, PV || (this._afterRenderObserver = this.originalScene.onAfterRenderCameraObservable.add((VV => {
          this.shouldRender && VV == this.getRenderCamera() && this.render()
        }))), this._sceneDisposeObserver = this.originalScene.HJ.add((() => {
          this.dispose()
        })), this._updateCamera()
      }
      _notifyObservers(VV, XV, PV) {
        VV.skipOnPointerObservable || (this.utilityLayerScene.onPointerObservable.notifyObservers(new rV.h(VV.type, VV.event, XV), VV.type), this._lastPointerEvents[PV.pointerId] = !0)
      }
      render() {
        if (this._updateCamera(), this.utilityLayerScene.activeCamera) {
          const VV = this.utilityLayerScene.activeCamera.xJ(),
            XV = this.utilityLayerScene.activeCamera;
          XV._scene = this.utilityLayerScene, XV.leftCamera && (XV.leftCamera._scene = this.utilityLayerScene), XV.rightCamera && (XV.rightCamera._scene = this.utilityLayerScene), this.utilityLayerScene.render(!1), XV._scene = VV, XV.leftCamera && (XV.leftCamera._scene = VV), XV.rightCamera && (XV.rightCamera._scene = VV)
        }
      }
      dispose() {
        this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.HJ.remove(this._sceneDisposeObserver), this._originalPointerObserver && this.originalScene.onPrePointerObservable.remove(this._originalPointerObserver), this.utilityLayerScene.dispose()
      }
      _updateCamera() {
        this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
      }
    }
    iV._DefaultUtilityLayer = null, iV._DefaultKeepDepthUtilityLayer = null;
    const zV = {
      FindMainCamera: function(VV) {
        return VV.findMainCamera()
      },
      FindMainObjectRenderer: function(VV) {
        return VV.findMainObjectRenderer()
      },
      CreateUtilityLayerRenderer: function(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const PV = VV.RT,
          tV = new iV(PV, XV, !0);
        tV.utilityLayerScene.activeCamera = PV.activeCamera;
        let pV = zV.FindMainCamera(PV.frameGraph);
        !pV && PV.cameras.length > 0 && (pV = PV.cameras[0]), pV && (tV.setRenderCamera(pV), tV.utilityLayerScene.activeCamera = pV);
        const fV = PV.onAfterRenderObservable.add((() => {
          tV.render()
        }));
        return tV.utilityLayerScene.HJ.addOnce((() => {
          PV.onAfterRenderObservable.remove(fV)
        })), tV
      }
    };
    let uV = null;

    function vV(VV, XV, PV, tV) {
      let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        fV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        IV = arguments.length > 6 ? arguments[6] : void 0,
        SV = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        gV = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
      const {
        height: jV,
        width: ZV
      } = qV(VV, XV, PV);
      if (!jV || !ZV) return void bV.d.Error("Invalid 'size' parameter !");
      const cV = XV.xJ();
      let LV = cV.activeCamera !== XV;
      if (cV.frameGraph) {
        const VV = zV.FindMainObjectRenderer(cV.frameGraph);
        VV && (LV = VV.camera !== XV)
      }
      LV ? QV(VV, XV, PV, (VV => {
        if (fV) {
          const XV = new Blob([VV]);
          kV.i.DownloadBlob(XV), tV && tV("")
        } else tV && tV(VV)
      }), pV, 1, VV.getCreationOptions().antialias, void 0, void 0, void 0, void 0, IV) : VV.onEndFrameObservable.addOnce((() => {
        uV || (uV = document.createElement("canvas")), uV.width = ZV, uV.height = jV;
        const XV = uV.getContext("2d"),
          PV = VV.getRenderingCanvas();
        if (!XV || !PV) return void bV.d.Error("Failed to create screenshot. Rendering context or rendering canvas is not available.");
        const LV = PV.width,
          TV = PV.height,
          wV = uV.width,
          nV = uV.height,
          eV = wV / LV,
          sV = nV / TV,
          YV = SV ? Math.max(eV, sV) : Math.min(eV, sV),
          UV = LV * YV,
          CV = TV * YV,
          lV = (wV - UV) / 2,
          EV = (nV - CV) / 2;
        XV.save(), XV.fillStyle = gV ? cV.clearColor.toHexString() : "rgba(0, 0, 0, 0)", XV.fillRect(0, 0, ZV, jV), XV.restore(), XV.drawImage(PV, 0, 0, LV, TV, lV, EV, UV, CV), fV ? (kV.i.EncodeScreenshotCanvasData(uV, void 0, pV, void 0, IV), tV && tV("")) : kV.i.EncodeScreenshotCanvasData(uV, tV, pV, void 0, IV)
      }))
    }
    async function DV(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        pV = arguments.length > 4 ? arguments[4] : void 0,
        fV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        IV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        SV = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      return await new Promise(((gV, jV) => {
        vV(VV, XV, PV, (VV => {
          "undefined" !== typeof VV ? gV(VV) : jV(new Error("Data is undefined"))
        }), tV, SV, pV, fV, IV)
      }))
    }
    async function BV(VV, XV, PV, tV) {
      let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        fV = arguments.length > 5 ? arguments[5] : void 0,
        IV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return await new Promise((SV => {
        vV(VV, XV, {
          width: PV,
          height: tV
        }, (() => {
          SV()
        }), pV, !0, fV, IV)
      }))
    }

    function QV(VV, XV, fV, IV) {
      let SV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        gV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
        jV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        ZV = arguments.length > 7 ? arguments[7] : void 0,
        kV = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        nV = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        eV = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
        sV = arguments.length > 11 ? arguments[11] : void 0,
        YV = arguments.length > 12 ? arguments[12] : void 0,
        UV = arguments.length > 13 ? arguments[13] : void 0,
        CV = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
        lV = arguments.length > 15 ? arguments[15] : void 0;
      const EV = XV.xJ();
      if (EV.frameGraph) return void hV(EV.frameGraph, XV, fV, SV, gV, jV, ZV, sV, UV, !IV).then((VV => {
        IV && IV(VV)
      }));
      const {
        height: OV,
        width: FV,
        finalWidth: KV,
        finalHeight: rV
      } = qV(VV, XV, fV), WV = {
        width: FV,
        height: OV
      };
      if (!OV || !FV) return void bV.d.Error("Invalid 'size' parameter !");
      VV.skipFrameRender = !0;
      const dV = VV.getRenderWidth,
        aV = VV.getRenderHeight;
      VV.getRenderWidth = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && VV._currentRenderTarget ? VV._currentRenderTarget.width : FV
      }, VV.getRenderHeight = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && VV._currentRenderTarget ? VV._currentRenderTarget.height : OV
      }, VV.onResizeObservable.hasObservers() && VV.onResizeObservable.notifyObservers(VV);
      const iV = new pV.e("screenShot", WV, EV, !1, !1, 0, !1, tV.g.BILINEAR_SAMPLINGMODE, void 0, nV, void 0, void 0, void 0, gV);
      iV.renderList = EV.meshes.slice(), iV.samples = gV, iV.renderSprites = kV, iV.activeCamera = XV, iV.forceLayerMaskCheck = eV, YV?.(iV);
      const zV = UV || LV.DumpData,
        uV = () => {
          EV.incrementRenderId(), EV.resetCachedMaterial(), (0, wV.f)((() => iV.isReadyForRendering() && XV.isReady(!0)), (() => {
            VV.onEndFrameObservable.addOnce((() => {
              KV === FV && rV === OV ? iV.readPixels(void 0, void 0, void 0, !1).then((VV => {
                zV(FV, OV, VV, IV, SV, ZV, !0, void 0, sV), iV.dispose()
              })) : (VV.isWebGPU ? PV.e(706).then((() => PV(66054))) : PV.e(707).then((() => PV(66061)))).then((async () => await (0, TV.d)("pass", iV.getInternalTexture(), EV, void 0, void 0, void 0, KV, rV).then((XV => {
                VV._readTexturePixels(XV, KV, rV, -1, 0, null, !0, !1, 0, 0).then((VV => {
                  zV(KV, rV, VV, IV, SV, ZV, !0, void 0, sV), XV.dispose()
                }))
              }))))
            })), EV.incrementRenderId(), EV.resetCachedMaterial();
            const tV = EV.activeCamera,
              pV = EV.activeCameras,
              fV = XV.outputRenderTarget,
              gV = EV.spritesEnabled;
            EV.activeCamera = XV, EV.activeCameras = null, XV.outputRenderTarget = iV, EV.spritesEnabled = kV;
            const jV = EV.meshes;
            EV.meshes = iV.renderList || EV.meshes;
            try {
              EV.render()
            } finally {
              EV.activeCamera = tV, EV.activeCameras = pV, XV.outputRenderTarget = fV, EV.spritesEnabled = gV, EV.meshes = jV, VV.getRenderWidth = dV, VV.getRenderHeight = aV, VV.onResizeObservable.hasObservers() && VV.onResizeObservable.notifyObservers(VV), XV.getProjectionMatrix(!0), VV.skipFrameRender = !1
            }
          }), (() => {
            VV.skipFrameRender = !1, VV.getRenderWidth = dV, VV.getRenderHeight = aV, lV?.()
          }), void 0, CV)
        };
      if (jV) {
        const VV = new cV("antialiasing", 1, EV.activeCamera);
        iV.addPostProcess(VV), VV.autoClear = !0, VV.onEffectCreatedObservable.addOnce((VV => {
          VV.isReady() ? uV() : VV.onCompiled = () => {
            uV()
          }
        }))
      } else uV()
    }
    async function oV(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        fV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        IV = arguments.length > 6 ? arguments[6] : void 0,
        SV = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        gV = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        jV = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
        ZV = arguments.length > 10 ? arguments[10] : void 0,
        cV = arguments.length > 11 ? arguments[11] : void 0,
        bV = arguments.length > 12 ? arguments[12] : void 0;
      return await new Promise(((kV, LV) => {
        QV(VV, XV, PV, (VV => {
          "undefined" !== typeof VV ? kV(VV) : LV(new Error("Data is undefined"))
        }), tV, pV, fV, IV, SV, gV, jV, ZV, cV, bV)
      }))
    }
    async function hV(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        fV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        IV = arguments.length > 6 ? arguments[6] : void 0,
        SV = arguments.length > 7 ? arguments[7] : void 0,
        gV = arguments.length > 8 ? arguments[8] : void 0,
        jV = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        ZV = arguments.length > 10 ? arguments[10] : void 0;
      const cV = VV.engine,
        bV = VV.textureManager,
        {
          height: kV,
          width: TV,
          finalWidth: wV,
          finalHeight: eV
        } = qV(cV, XV, PV),
        sV = {
          width: TV,
          height: kV
        },
        YV = gV || LV.DumpData,
        UV = VV.tasks,
        CV = UV.length,
        lV = VV.pausedExecution,
        OV = cV.getCaps().parallelShaderCompile;
      bV.setBackBufferTextures(0, 0, {
        size: sV,
        options: {
          createMipMaps: !1,
          samples: pV,
          types: [0],
          formats: [5],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot color"]
        },
        sizeIsPercentage: !1
      }, {
        size: sV,
        options: {
          createMipMaps: !1,
          samples: pV,
          types: [0],
          formats: [cV.isStencilEnable ? 13 : 14],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot depth"]
        },
        sizeIsPercentage: !1
      });
      let KV = nV;
      if (fV) {
        const XV = new EV("fxaa", VV);
        XV.sourceTexture = KV, KV = XV.outputTexture, VV.addTask(XV)
      }
      if (wV !== TV || eV !== kV) {
        const XV = new FV("pass", VV);
        XV.sourceTexture = KV, XV.targetTexture = VV.textureManager.createRenderTargetTexture("pass_output", {
          size: {
            width: wV,
            height: eV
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
        }), KV = XV.outputTexture, VV.addTask(XV)
      }
      const rV = zV.FindMainObjectRenderer(VV);
      let WV = null;
      rV && (WV = rV.camera, rV.camera = XV), cV.getCaps().parallelShaderCompile = void 0, await VV.buildAsync();
      const dV = ZV ?? (bV.hasHistoryTextures ? 32 : 1);
      for (let LV = 0; LV < dV; ++LV) VV.execute();
      VV.pausedExecution = !0, cV.getCaps().parallelShaderCompile = OV;
      for (let LV = CV; LV < UV.length; ++LV) VV.tasks[LV].dispose();
      VV.tasks.length = CV, rV && WV && (rV.camera = WV);
      const aV = VV.textureManager.getTextureFromHandle(KV);
      return aV.incrementReferences(), bV.resetBackBufferTextures(), await VV.buildAsync(), VV.pausedExecution = lV, new Promise((VV => {
        cV._readTexturePixels(aV, wV, eV, -1, 0, null, !0, !1, 0, 0).then((async XV => {
          aV.dispose(), YV(wV, eV, XV, jV ? void 0 : XV => VV(XV), tV, IV, !0, void 0, SV), jV && VV(null)
        }))
      }))
    }

    function qV(VV, XV, PV) {
      let tV = 0,
        pV = 0,
        fV = 0,
        IV = 0;
      if ("object" === typeof PV) {
        const SV = PV.precision ? Math.abs(PV.precision) : 1;
        PV.width && PV.height ? (tV = PV.height * SV, pV = PV.width * SV) : PV.width && !PV.height ? (pV = PV.width * SV, tV = Math.round(pV / VV.getAspectRatio(XV))) : PV.height && !PV.width ? (tV = PV.height * SV, pV = Math.round(tV * VV.getAspectRatio(XV))) : (pV = Math.round(VV.getRenderWidth() * SV), tV = Math.round(pV / VV.getAspectRatio(XV))), PV.finalWidth && PV.finalHeight ? (IV = PV.finalHeight, fV = PV.finalWidth) : PV.finalWidth && !PV.finalHeight ? (fV = PV.finalWidth, IV = Math.round(fV / VV.getAspectRatio(XV))) : PV.finalHeight && !PV.finalWidth ? (IV = PV.finalHeight, fV = Math.round(IV * VV.getAspectRatio(XV))) : (fV = pV, IV = tV)
      } else isNaN(PV) || (tV = PV, pV = PV, fV = PV, IV = PV);
      return pV && (pV = Math.floor(pV)), tV && (tV = Math.floor(tV)), fV && (fV = Math.floor(fV)), IV && (IV = Math.floor(IV)), {
        height: 0 | tV,
        width: 0 | pV,
        finalWidth: 0 | fV,
        finalHeight: 0 | IV
      }
    }
    const GV = {
      CreateScreenshot: vV,
      CreateScreenshotAsync: DV,
      CreateScreenshotWithResizeAsync: BV,
      CreateScreenshotUsingRenderTarget: QV,
      CreateScreenshotUsingRenderTargetAsync: oV,
      CreateScreenshotForFrameGraphAsync: hV
    };
    let JV = !1;

    function NV() {
      if (JV) return;
      JV = !0;
      kV.i.CreateScreenshot = vV, kV.i.CreateScreenshotAsync = DV, kV.i.CreateScreenshotUsingRenderTarget = QV, kV.i.CreateScreenshotUsingRenderTargetAsync = oV
    }
    NV()
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);