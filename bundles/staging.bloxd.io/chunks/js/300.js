export const id = 300;
export const ids = [300];
export const modules = {
  42289: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Yt,
      e: () => lt,
      h: () => Rt,
      l: () => zt,
      m: () => it,
      q: () => rt
    });
    var dt = bt(41818),
      qt = bt(41904),
      Kt = bt(38548),
      Wt = bt(41955),
      Dt = bt(42298),
      Qt = bt(42162),
      Ct = bt(41849),
      Jt = bt(42159),
      Vt = bt(38570),
      pt = bt(42144),
      It = bt(42136),
      Tt = bt(42175),
      nt = bt(38591);
    const ot = {
      effect: null,
      subMesh: null
    };
    class rt extends Jt.c {
      constructor(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(tt, jt, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new Kt.c, this._cachedWorldViewProjectionMatrix = new Kt.c, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = bt, this._options = {
          needAlphaBlending: !1,
          needAlphaTesting: !1,
          attributes: ["position", "normal", "uv"],
          uniforms: ["worldViewProjection"],
          uniformBuffers: [],
          samplers: [],
          externalTextures: [],
          samplerObjects: [],
          storageBuffers: [],
          defines: [],
          useClipPlane: !1,
          ...dt
        }
      }
      get shaderPath() {
        return this._shaderPath
      }
      set shaderPath(tt) {
        this._shaderPath = tt
      }
      get options() {
        return this._options
      }
      get isMultiview() {
        return this._multiview
      }
      getClassName() {
        return "ShaderMaterial"
      }
      needAlphaBlending() {
        return this.alpha < 1 || this._options.needAlphaBlending
      }
      needAlphaTesting() {
        return this._options.needAlphaTesting
      }
      _checkUniform(tt) {
        -1 === this._options.uniforms.indexOf(tt) && this._options.uniforms.push(tt)
      }
      setTexture(tt, jt) {
        return -1 === this._options.samplers.indexOf(tt) && this._options.samplers.push(tt), this._textures[tt] = jt, this
      }
      setInternalTexture(tt, jt) {
        return -1 === this._options.samplers.indexOf(tt) && this._options.samplers.push(tt), this._internalTextures[tt] = jt, this
      }
      removeTexture(tt) {
        delete this._textures[tt]
      }
      setTextureArray(tt, jt) {
        return -1 === this._options.samplers.indexOf(tt) && this._options.samplers.push(tt), this._checkUniform(tt), this._textureArrays[tt] = jt, this
      }
      setExternalTexture(tt, jt) {
        return -1 === this._options.externalTextures.indexOf(tt) && this._options.externalTextures.push(tt), this._externalTextures[tt] = jt, this
      }
      setFloat(tt, jt) {
        return this._checkUniform(tt), this._floats[tt] = jt, this
      }
      setInt(tt, jt) {
        return this._checkUniform(tt), this._ints[tt] = jt, this
      }
      setUInt(tt, jt) {
        return this._checkUniform(tt), this._uints[tt] = jt, this
      }
      setFloats(tt, jt) {
        return this._checkUniform(tt), this._floatsArrays[tt] = jt, this
      }
      setColor3(tt, jt) {
        return this._checkUniform(tt), this._colors3[tt] = jt, this
      }
      setColor3Array(tt, jt) {
        return this._checkUniform(tt), this._colors3Arrays[tt] = jt.reduce(((tt, jt) => (tt.push(jt.r, jt.g, jt.b), tt)), []), this
      }
      setColor4(tt, jt) {
        return this._checkUniform(tt), this._colors4[tt] = jt, this
      }
      setColor4Array(tt, jt) {
        return this._checkUniform(tt), this._colors4Arrays[tt] = jt.reduce(((tt, jt) => (tt.push(jt.r, jt.g, jt.b, jt.a), tt)), []), this
      }
      setVector2(tt, jt) {
        return this._checkUniform(tt), this._vectors2[tt] = jt, this
      }
      setVector3(tt, jt) {
        return this._checkUniform(tt), this._vectors3[tt] = jt, this
      }
      setVector4(tt, jt) {
        return this._checkUniform(tt), this._vectors4[tt] = jt, this
      }
      setQuaternion(tt, jt) {
        return this._checkUniform(tt), this._quaternions[tt] = jt, this
      }
      setQuaternionArray(tt, jt) {
        return this._checkUniform(tt), this._quaternionsArrays[tt] = jt.reduce(((tt, jt) => (jt.toArray(tt, tt.length), tt)), []), this
      }
      setMatrix(tt, jt) {
        return this._checkUniform(tt), this._matrices[tt] = jt, this
      }
      setMatrices(tt, jt) {
        this._checkUniform(tt);
        const bt = new Float32Array(16 * jt.length);
        for (let dt = 0; dt < jt.length; dt++) {
          jt[dt].copyToArray(bt, 16 * dt)
        }
        return this._matrixArrays[tt] = bt, this
      }
      setMatrix3x3(tt, jt) {
        return this._checkUniform(tt), this._matrices3x3[tt] = jt, this
      }
      setMatrix2x2(tt, jt) {
        return this._checkUniform(tt), this._matrices2x2[tt] = jt, this
      }
      setArray2(tt, jt) {
        return this._checkUniform(tt), this._vectors2Arrays[tt] = jt, this
      }
      setArray3(tt, jt) {
        return this._checkUniform(tt), this._vectors3Arrays[tt] = jt, this
      }
      setArray4(tt, jt) {
        return this._checkUniform(tt), this._vectors4Arrays[tt] = jt, this
      }
      setUniformBuffer(tt, jt) {
        return -1 === this._options.uniformBuffers.indexOf(tt) && this._options.uniformBuffers.push(tt), this._uniformBuffers[tt] = jt, this
      }
      setTextureSampler(tt, jt) {
        return -1 === this._options.samplerObjects.indexOf(tt) && this._options.samplerObjects.push(tt), this._textureSamplers[tt] = jt, this
      }
      setStorageBuffer(tt, jt) {
        return -1 === this._options.storageBuffers.indexOf(tt) && this._options.storageBuffers.push(tt), this._storageBuffers[tt] = jt, this
      }
      setDefine(tt, jt) {
        const bt = tt.trimEnd() + " ",
          dt = this.options.defines.findIndex((jt => jt === tt || jt.startsWith(bt)));
        return dt >= 0 && this.options.defines.splice(dt, 1), ("boolean" !== typeof jt || jt) && this.options.defines.push(bt + jt), this
      }
      isReadyForSubMesh(tt, jt, bt) {
        return this.isReady(tt, bt, jt)
      }
      isReady(tt, jt, bt) {
        const dt = bt && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const tt = dt ? bt._drawWrapper : this._drawWrapper;
          if (tt.effect && tt._wasPreviouslyReady && tt._wasPreviouslyUsingInstances === jt) return !0
        }
        const Kt = this.Hx(),
          Dt = Kt.HI(),
          Ct = [],
          Jt = [];
        let Vt = null,
          nt = this._shaderPath,
          rt = this._options.uniforms,
          it = this._options.uniformBuffers,
          Rt = this._options.samplers;
        Dt.getCaps().multiview && Kt.activeCamera && Kt.activeCamera.outputRenderTarget && Kt.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, Ct.push("#define MULTIVIEW"), -1 !== rt.indexOf("viewProjection") && -1 === rt.indexOf("viewProjectionR") && rt.push("viewProjectionR"));
        for (let qt = 0; qt < this._options.defines.length; qt++) {
          const tt = 0 === this._options.defines[qt].indexOf("#define") ? this._options.defines[qt] : `#define ${this._options.defines[qt]}`;
          Ct.push(tt)
        }
        for (let qt = 0; qt < this._options.attributes.length; qt++) Jt.push(this._options.attributes[qt]);
        if (tt && tt.isVerticesDataPresent(Wt.m.ColorKind) && (-1 === Jt.indexOf(Wt.m.ColorKind) && Jt.push(Wt.m.ColorKind), Ct.push("#define VERTEXCOLOR")), jt && (Ct.push("#define INSTANCES"), (0, It.ib)(Jt, this._materialHelperNeedsPreviousMatrices), tt?.hasThinInstances && (Ct.push("#define THIN_INSTANCES"), tt && tt.isVerticesDataPresent(Wt.m.ColorInstanceKind) && (Jt.push(Wt.m.ColorInstanceKind), Ct.push("#define INSTANCESCOLOR")))), tt && tt.useBones && tt.computeBonesUsingShaders && tt.skeleton) {
          Jt.push(Wt.m.MatricesIndicesKind), Jt.push(Wt.m.MatricesWeightsKind), tt.numBoneInfluencers > 4 && (Jt.push(Wt.m.MatricesIndicesExtraKind), Jt.push(Wt.m.MatricesWeightsExtraKind));
          const jt = tt.skeleton;
          Ct.push("#define NUM_BONE_INFLUENCERS " + tt.numBoneInfluencers), Vt = new Qt.b, Vt.addCPUSkinningFallback(0, tt), jt.isUsingTextureForMatrices ? (Ct.push("#define BONETEXTURE"), -1 === rt.indexOf("boneTextureInfo") && rt.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (Ct.push("#define BonesPerMesh " + (jt.bones.length + 1)), -1 === rt.indexOf("mBones") && rt.push("mBones"))
        } else Ct.push("#define NUM_BONE_INFLUENCERS 0");
        let zt = 0;
        const lt = tt ? tt.morphTargetManager : null;
        if (lt) {
          const jt = -1 !== Ct.indexOf("#define UV1"),
            bt = -1 !== Ct.indexOf("#define UV2"),
            dt = -1 !== Ct.indexOf("#define TANGENT"),
            qt = -1 !== Ct.indexOf("#define NORMAL"),
            Kt = -1 !== Ct.indexOf("#define VERTEXCOLOR");
          zt = (0, It.J)(lt, Ct, Jt, tt, !0, qt, dt, jt, bt, Kt), lt.isUsingTextureForTargets && (-1 === rt.indexOf("morphTargetTextureIndices") && rt.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), zt > 0 && (rt = rt.slice(), rt.push("morphTargetInfluences"), rt.push("morphTargetCount"), rt.push("morphTargetTextureInfo"), rt.push("morphTargetTextureIndices"))
        } else Ct.push("#define NUM_MORPH_INFLUENCERS 0");
        if (tt) {
          const bt = tt.bakedVertexAnimationManager;
          bt && bt.isEnabled && (Ct.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === rt.indexOf("bakedVertexAnimationSettings") && rt.push("bakedVertexAnimationSettings"), -1 === rt.indexOf("bakedVertexAnimationTextureSizeInverted") && rt.push("bakedVertexAnimationTextureSizeInverted"), -1 === rt.indexOf("bakedVertexAnimationTime") && rt.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), jt && Jt.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const qt in this._textures)
          if (!this._textures[qt].isReady()) return !1;
        for (const qt in this._internalTextures)
          if (!this._internalTextures[qt].isReady) return !1;
        tt && this.needAlphaTestingForMesh(tt) && Ct.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, pt.d)(rt), (0, pt.o)(this, Kt, Ct)), Kt.fogEnabled && tt?.applyFog && Kt.fogMode !== qt.f.FOGMODE_NONE && (Ct.push("#define FOG"), -1 === rt.indexOf("view") && rt.push("view"), -1 === rt.indexOf("vFogInfos") && rt.push("vFogInfos"), -1 === rt.indexOf("vFogColor") && rt.push("vFogColor")), this._useLogarithmicDepth && (Ct.push("#define LOGARITHMICDEPTH"), -1 === rt.indexOf("logarithmicDepthConstant") && rt.push("logarithmicDepthConstant"));
        const Bt = bt ? bt.getRenderingMesh() : tt;
        if (Bt && this.useVertexPulling) {
          const tt = Bt.geometry;
          tt && (this._vertexPullingMetadata = (0, Tt.d)(tt), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((tt, jt) => {
            rt.push(`vp_${jt}_info`)
          }))), Ct.push("#define USE_VERTEX_PULLING");
          const jt = Bt.geometry?.getIndexBuffer();
          jt && !Bt.isUnIndexed && (Ct.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), jt.is32Bits && Ct.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (rt = rt.slice(), it = it.slice(), Rt = Rt.slice(), nt = this.customShaderNameResolve(this.name, rt, it, Rt, Ct, Jt));
        const Yt = dt ? bt._getDrawWrapper(void 0, !0) : this._drawWrapper,
          Nt = Yt?.effect ?? null,
          vt = Yt?.defines ?? null,
          Ot = Ct.join("\n");
        let St = Nt;
        return vt !== Ot && (St = Dt.createEffect(nt, {
          attributes: Jt,
          uniformsNames: rt,
          uniformBuffersNames: it,
          samplers: Rt,
          defines: Ot,
          fallbacks: Vt,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: zt
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, Dt), dt ? bt.setEffect(St, Ot, this._materialContext) : Yt && Yt.setEffect(St, Ot), this._onEffectCreatedObservable && (ot.effect = St, ot.subMesh = bt ?? tt?.kN[0] ?? null, this._onEffectCreatedObservable.notifyObservers(ot))), Yt._wasPreviouslyUsingInstances = !!jt, !!St?.isReady() && (Nt !== St && Kt.resetCachedMaterial(), Yt._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(tt, jt) {
        const bt = jt ?? this.getEffect();
        if (!bt) return;
        const dt = this._options.uniforms; - 1 !== dt.indexOf("world") && bt.setMatrix("world", tt);
        const qt = this.Hx(); - 1 !== dt.indexOf("worldView") && (tt.multiplyToRef(qt.getViewMatrix(), this._cachedWorldViewMatrix), bt.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== dt.indexOf("worldViewProjection") && (tt.multiplyToRef(qt.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), bt.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== dt.indexOf("view") && bt.setMatrix("view", qt.getViewMatrix())
      }
      bindForSubMesh(tt, jt, bt) {
        this.bind(tt, jt, bt._drawWrapperOverride?.effect, bt)
      }
      bind(tt, jt, bt, dt) {
        const qt = dt && this._storeEffectOnSubMeshes,
          Kt = bt ?? (qt ? dt.effect : this.getEffect());
        if (!Kt) return;
        const Wt = this.Hx();
        this._activeEffect = Kt, this.bindOnlyWorldMatrix(tt, bt);
        const Dt = this._options.uniformBuffers;
        let Qt = !1;
        if (Kt && Dt && Dt.length > 0 && Wt.HI().supportsUniformBuffers)
          for (let Jt = 0; Jt < Dt.length; ++Jt) {
            switch (Dt[Jt]) {
              case "Mesh":
                jt && (jt.getMeshUniformBuffer().bindToEffect(Kt, "Mesh"), jt.transferToEffect(tt));
                break;
              case "Scene":
                (0, It.w)(Kt, Wt.getSceneUniformBuffer()), Wt.finalizeSceneUbo(), Qt = !0
            }
          }
        const Ct = jt && qt ? this._mustRebind(Wt, Kt, dt, jt.visibility) : Wt.getCachedMaterial() !== this;
        if (Kt && Ct) {
          let tt;
          for (tt in Qt || -1 === this._options.uniforms.indexOf("view") || Kt.setMatrix("view", Wt.getViewMatrix()), Qt || -1 === this._options.uniforms.indexOf("projection") || Kt.setMatrix("projection", Wt.getProjectionMatrix()), Qt || -1 === this._options.uniforms.indexOf("viewProjection") || (Kt.setMatrix("viewProjection", Wt.getTransformMatrix()), this._multiview && Kt.setMatrix("viewProjectionR", Wt._transformMatrixR)), Wt.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && Kt.setVector3("cameraPosition", Wt.activeCamera.globalPosition), (0, It.g)(jt, Kt), (0, pt.g)(Kt, this, Wt), this._vertexPullingMetadata && (0, Tt.b)(Kt, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, It.s)(qt ? dt.materialDefines : Kt.defines, Kt, Wt), jt && (0, It.k)(Wt, jt, Kt), this._textures) Kt.setTexture(tt, this._textures[tt]);
          for (tt in this._internalTextures) Kt._bindTexture(tt, this._internalTextures[tt]);
          for (tt in this._textureArrays) Kt.setTextureArray(tt, this._textureArrays[tt]);
          for (tt in this._ints) Kt.setInt(tt, this._ints[tt]);
          for (tt in this._uints) Kt.setUInt(tt, this._uints[tt]);
          for (tt in this._floats) Kt.setFloat(tt, this._floats[tt]);
          for (tt in this._floatsArrays) Kt.setArray(tt, this._floatsArrays[tt]);
          for (tt in this._colors3) Kt.setColor3(tt, this._colors3[tt]);
          for (tt in this._colors3Arrays) Kt.setArray3(tt, this._colors3Arrays[tt]);
          for (tt in this._colors4) {
            const jt = this._colors4[tt];
            Kt.setFloat4(tt, jt.r, jt.g, jt.b, jt.a)
          }
          for (tt in this._colors4Arrays) Kt.setArray4(tt, this._colors4Arrays[tt]);
          for (tt in this._vectors2) Kt.setVector2(tt, this._vectors2[tt]);
          for (tt in this._vectors3) Kt.setVector3(tt, this._vectors3[tt]);
          for (tt in this._vectors4) Kt.setVector4(tt, this._vectors4[tt]);
          for (tt in this._quaternions) Kt.setQuaternion(tt, this._quaternions[tt]);
          for (tt in this._matrices) Kt.setMatrix(tt, this._matrices[tt]);
          for (tt in this._matrixArrays) Kt.setMatrices(tt, this._matrixArrays[tt]);
          for (tt in this._matrices3x3) Kt.setMatrix3x3(tt, this._matrices3x3[tt]);
          for (tt in this._matrices2x2) Kt.setMatrix2x2(tt, this._matrices2x2[tt]);
          for (tt in this._vectors2Arrays) Kt.setArray2(tt, this._vectors2Arrays[tt]);
          for (tt in this._vectors3Arrays) Kt.setArray3(tt, this._vectors3Arrays[tt]);
          for (tt in this._vectors4Arrays) Kt.setArray4(tt, this._vectors4Arrays[tt]);
          for (tt in this._quaternionsArrays) Kt.setArray4(tt, this._quaternionsArrays[tt]);
          for (tt in this._uniformBuffers) {
            const jt = this._uniformBuffers[tt].getBuffer();
            jt && Kt.bindUniformBuffer(jt, tt)
          }
          const bt = Wt.HI(),
            Dt = bt.setExternalTexture;
          if (Dt)
            for (tt in this._externalTextures) Dt.call(bt, tt, this._externalTextures[tt]);
          const Ct = bt.setTextureSampler;
          if (Ct)
            for (tt in this._textureSamplers) Ct.call(bt, tt, this._textureSamplers[tt]);
          const Jt = bt.setStorageBuffer;
          if (Jt)
            for (tt in this._storageBuffers) Jt.call(bt, tt, this._storageBuffers[tt])
        }
        if (Kt && jt && (Ct || !this.isFrozen)) {
          (0, It.u)(jt, Kt), jt.morphTargetManager && jt.morphTargetManager.isUsingTextureForTargets && jt.morphTargetManager._bind(Kt);
          const tt = jt.bakedVertexAnimationManager;
          if (tt && tt.isEnabled) {
            const tt = qt ? dt._drawWrapper : this._drawWrapper;
            jt.bakedVertexAnimationManager?.bind(Kt, !!tt._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(jt, Kt, dt)
      }
      getActiveTextures() {
        const tt = super.getActiveTextures();
        for (const jt in this._textures) tt.push(this._textures[jt]);
        for (const jt in this._textureArrays) {
          const bt = this._textureArrays[jt];
          for (let jt = 0; jt < bt.length; jt++) tt.push(bt[jt])
        }
        return tt
      }
      hasTexture(tt) {
        if (super.hasTexture(tt)) return !0;
        for (const bt in this._textures)
          if (this._textures[bt] === tt) return !0;
        const jt = tt.getInternalTexture();
        for (const bt in this._internalTextures)
          if (this._internalTextures[bt] === jt) return !0;
        for (const bt in this._textureArrays) {
          const jt = this._textureArrays[bt];
          for (let bt = 0; bt < jt.length; bt++)
            if (jt[bt] === tt) return !0
        }
        return !1
      }
      clone(tt) {
        const jt = dt.e.Clone((() => new rt(tt, this.Hx(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        jt.name = tt, jt.id = tt, "object" === typeof jt._shaderPath && (jt._shaderPath = {
          ...jt._shaderPath
        }), this._options = {
          ...this._options
        };
        const bt = Object.keys(this._options);
        for (const dt of bt) {
          const tt = this._options[dt];
          Array.isArray(tt) && (this._options[dt] = tt.slice(0))
        }
        this.stencil.copyTo(jt.stencil);
        for (const dt in this._textures) jt.setTexture(dt, this._textures[dt]);
        for (const dt in this._internalTextures) jt.setInternalTexture(dt, this._internalTextures[dt]);
        for (const dt in this._textureArrays) jt.setTextureArray(dt, this._textureArrays[dt]);
        for (const dt in this._externalTextures) jt.setExternalTexture(dt, this._externalTextures[dt]);
        for (const dt in this._ints) jt.setInt(dt, this._ints[dt]);
        for (const dt in this._uints) jt.setUInt(dt, this._uints[dt]);
        for (const dt in this._floats) jt.setFloat(dt, this._floats[dt]);
        for (const dt in this._floatsArrays) jt.setFloats(dt, this._floatsArrays[dt]);
        for (const dt in this._colors3) jt.setColor3(dt, this._colors3[dt]);
        for (const dt in this._colors3Arrays) jt._colors3Arrays[dt] = this._colors3Arrays[dt];
        for (const dt in this._colors4) jt.setColor4(dt, this._colors4[dt]);
        for (const dt in this._colors4Arrays) jt._colors4Arrays[dt] = this._colors4Arrays[dt];
        for (const dt in this._vectors2) jt.setVector2(dt, this._vectors2[dt]);
        for (const dt in this._vectors3) jt.setVector3(dt, this._vectors3[dt]);
        for (const dt in this._vectors4) jt.setVector4(dt, this._vectors4[dt]);
        for (const dt in this._quaternions) jt.setQuaternion(dt, this._quaternions[dt]);
        for (const dt in this._quaternionsArrays) jt._quaternionsArrays[dt] = this._quaternionsArrays[dt];
        for (const dt in this._matrices) jt.setMatrix(dt, this._matrices[dt]);
        for (const dt in this._matrixArrays) jt._matrixArrays[dt] = this._matrixArrays[dt].slice();
        for (const dt in this._matrices3x3) jt.setMatrix3x3(dt, this._matrices3x3[dt]);
        for (const dt in this._matrices2x2) jt.setMatrix2x2(dt, this._matrices2x2[dt]);
        for (const dt in this._vectors2Arrays) jt.setArray2(dt, this._vectors2Arrays[dt]);
        for (const dt in this._vectors3Arrays) jt.setArray3(dt, this._vectors3Arrays[dt]);
        for (const dt in this._vectors4Arrays) jt.setArray4(dt, this._vectors4Arrays[dt]);
        for (const dt in this._uniformBuffers) jt.setUniformBuffer(dt, this._uniformBuffers[dt]);
        for (const dt in this._textureSamplers) jt.setTextureSampler(dt, this._textureSamplers[dt]);
        for (const dt in this._storageBuffers) jt.setStorageBuffer(dt, this._storageBuffers[dt]);
        return jt
      }
      dispose(tt, jt, bt) {
        if (jt) {
          let tt;
          for (tt in this._textures) this._textures[tt].dispose();
          for (tt in this._internalTextures) this._internalTextures[tt].dispose();
          for (tt in this._textureArrays) {
            const jt = this._textureArrays[tt];
            for (let tt = 0; tt < jt.length; tt++) jt[tt].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(tt, jt, bt)
      }
      serialize() {
        const tt = dt.e.Serialize(this);
        let jt;
        for (jt in tt.customType = "BABYLON.ShaderMaterial", tt.uniqueId = this.uniqueId, tt.options = this._options, tt.shaderPath = this._shaderPath, tt.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, tt.stencil = this.stencil.serialize(), tt.textures = {}, this._textures) tt.textures[jt] = this._textures[jt].serialize();
        for (jt in tt.textureArrays = {}, this._textureArrays) {
          tt.textureArrays[jt] = [];
          const bt = this._textureArrays[jt];
          for (let dt = 0; dt < bt.length; dt++) tt.textureArrays[jt].push(bt[dt].serialize())
        }
        for (jt in tt.ints = {}, this._ints) tt.ints[jt] = this._ints[jt];
        for (jt in tt.uints = {}, this._uints) tt.uints[jt] = this._uints[jt];
        for (jt in tt.floats = {}, this._floats) tt.floats[jt] = this._floats[jt];
        for (jt in tt.floatsArrays = {}, this._floatsArrays) tt.floatsArrays[jt] = this._floatsArrays[jt];
        for (jt in tt.colors3 = {}, this._colors3) {
          const bt = this._colors3[jt];
          tt.colors3[jt] = [bt.r, bt.g, bt.b]
        }
        for (jt in tt.colors3Arrays = {}, this._colors3Arrays) tt.colors3Arrays[jt] = this._colors3Arrays[jt];
        for (jt in tt.colors4 = {}, this._colors4) {
          const bt = this._colors4[jt];
          tt.colors4[jt] = [bt.r, bt.g, bt.b, bt.a]
        }
        for (jt in tt.colors4Arrays = {}, this._colors4Arrays) tt.colors4Arrays[jt] = this._colors4Arrays[jt];
        for (jt in tt.vectors2 = {}, this._vectors2) {
          const bt = this._vectors2[jt];
          tt.vectors2[jt] = [bt.x, bt.y]
        }
        for (jt in tt.vectors3 = {}, this._vectors3) {
          const bt = this._vectors3[jt];
          tt.vectors3[jt] = [bt.x, bt.y, bt.z]
        }
        for (jt in tt.vectors4 = {}, this._vectors4) {
          const bt = this._vectors4[jt];
          tt.vectors4[jt] = [bt.x, bt.y, bt.z, bt.w]
        }
        for (jt in tt.quaternions = {}, this._quaternions) tt.quaternions[jt] = this._quaternions[jt].RKt();
        for (jt in tt.matrices = {}, this._matrices) tt.matrices[jt] = this._matrices[jt].RKt();
        for (jt in tt.matrixArray = {}, this._matrixArrays) tt.matrixArray[jt] = this._matrixArrays[jt];
        for (jt in tt.matrices3x3 = {}, this._matrices3x3) tt.matrices3x3[jt] = this._matrices3x3[jt];
        for (jt in tt.matrices2x2 = {}, this._matrices2x2) tt.matrices2x2[jt] = this._matrices2x2[jt];
        for (jt in tt.vectors2Arrays = {}, this._vectors2Arrays) tt.vectors2Arrays[jt] = this._vectors2Arrays[jt];
        for (jt in tt.vectors3Arrays = {}, this._vectors3Arrays) tt.vectors3Arrays[jt] = this._vectors3Arrays[jt];
        for (jt in tt.vectors4Arrays = {}, this._vectors4Arrays) tt.vectors4Arrays[jt] = this._vectors4Arrays[jt];
        for (jt in tt.quaternionsArrays = {}, this._quaternionsArrays) tt.quaternionsArrays[jt] = this._quaternionsArrays[jt];
        return tt
      }
    }

    function it(tt, jt, bt) {
      const qt = dt.e.Parse((() => new rt(tt.name, jt, tt.shaderPath, tt.options, tt.storeEffectOnSubMeshes)), tt, jt, bt);
      let Wt;
      for (Wt in tt.stencil && qt.stencil.parse(tt.stencil, jt, bt), tt.textures) qt.setTexture(Wt, Dt.g.Parse(tt.textures[Wt], jt, bt));
      for (Wt in tt.textureArrays) {
        const dt = tt.textureArrays[Wt],
          Kt = [];
        for (let tt = 0; tt < dt.length; tt++) Kt.push(Dt.g.Parse(dt[tt], jt, bt));
        qt.setTextureArray(Wt, Kt)
      }
      for (Wt in tt.ints) qt.setInt(Wt, tt.ints[Wt]);
      for (Wt in tt.uints) qt.setUInt(Wt, tt.uints[Wt]);
      for (Wt in tt.floats) qt.setFloat(Wt, tt.floats[Wt]);
      for (Wt in tt.floatsArrays) qt.setFloats(Wt, tt.floatsArrays[Wt]);
      for (Wt in tt.colors3) {
        const jt = tt.colors3[Wt];
        qt.setColor3(Wt, {
          r: jt[0],
          g: jt[1],
          b: jt[2]
        })
      }
      for (Wt in tt.colors3Arrays) {
        const jt = tt.colors3Arrays[Wt].reduce(((tt, jt, bt) => (bt % 3 === 0 ? tt.push([jt]) : tt[tt.length - 1].push(jt), tt)), []).map((tt => ({
          r: tt[0],
          g: tt[1],
          b: tt[2]
        })));
        qt.setColor3Array(Wt, jt)
      }
      for (Wt in tt.colors4) {
        const jt = tt.colors4[Wt];
        qt.setColor4(Wt, {
          r: jt[0],
          g: jt[1],
          b: jt[2],
          a: jt[3]
        })
      }
      for (Wt in tt.colors4Arrays) {
        const jt = tt.colors4Arrays[Wt].reduce(((tt, jt, bt) => (bt % 4 === 0 ? tt.push([jt]) : tt[tt.length - 1].push(jt), tt)), []).map((tt => ({
          r: tt[0],
          g: tt[1],
          b: tt[2],
          a: tt[3]
        })));
        qt.setColor4Array(Wt, jt)
      }
      for (Wt in tt.vectors2) {
        const jt = tt.vectors2[Wt];
        qt.setVector2(Wt, {
          x: jt[0],
          y: jt[1]
        })
      }
      for (Wt in tt.vectors3) {
        const jt = tt.vectors3[Wt];
        qt.setVector3(Wt, {
          x: jt[0],
          y: jt[1],
          z: jt[2]
        })
      }
      for (Wt in tt.vectors4) {
        const jt = tt.vectors4[Wt];
        qt.setVector4(Wt, {
          x: jt[0],
          y: jt[1],
          z: jt[2],
          w: jt[3]
        })
      }
      for (Wt in tt.quaternions) qt.setQuaternion(Wt, Kt.e.FromArray(tt.quaternions[Wt]));
      for (Wt in tt.matrices) qt.setMatrix(Wt, Kt.c.FromArray(tt.matrices[Wt]));
      const Qt = qt;
      for (Wt in tt.matrixArray) Qt._matrixArrays[Wt] = new Float32Array(tt.matrixArray[Wt]);
      for (Wt in tt.matrices3x3) qt.setMatrix3x3(Wt, tt.matrices3x3[Wt]);
      for (Wt in tt.matrices2x2) qt.setMatrix2x2(Wt, tt.matrices2x2[Wt]);
      for (Wt in tt.vectors2Arrays) qt.setArray2(Wt, tt.vectors2Arrays[Wt]);
      for (Wt in tt.vectors3Arrays) qt.setArray3(Wt, tt.vectors3Arrays[Wt]);
      for (Wt in tt.vectors4Arrays) qt.setArray4(Wt, tt.vectors4Arrays[Wt]);
      for (Wt in tt.quaternionsArrays) qt.setArray4(Wt, tt.quaternionsArrays[Wt]);
      return qt
    }
    async function Rt(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
      return await new Promise(((qt, Kt) => {
        const Wt = new Ct.b;
        Wt.addEventListener("readystatechange", (() => {
          if (4 == Wt.readyState)
            if (200 == Wt.status) {
              const jt = it(JSON.parse(Wt.responseText), bt || Vt.d.LastCreatedScene, dt);
              tt && (jt.name = tt), qt(jt)
            } else Kt("Unable to load the ShaderMaterial")
        })), Wt.open("GET", jt), Wt.send()
      }))
    }
    async function zt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const dt = this?.SnippetUrl ?? rt.SnippetUrl;
      return await new Promise(((qt, Kt) => {
        const Wt = new Ct.b;
        Wt.addEventListener("readystatechange", (() => {
          if (4 == Wt.readyState)
            if (200 == Wt.status) {
              const dt = JSON.parse(JSON.parse(Wt.responseText).jsonPayload),
                Kt = it(JSON.parse(dt.shaderMaterial), jt || Vt.d.LastCreatedScene, bt);
              Kt.snippetId = tt, qt(Kt)
            } else Kt("Unable to load the snippet " + tt)
        })), Wt.open("GET", dt + "/" + tt.replace(/#/g, "/")), Wt.send()
      }))
    }
    rt.SnippetUrl = "https://snippet.babylonjs.com";
    const lt = zt;
    let Bt = !1;

    function Yt() {
      Bt || (Bt = !0, rt.Parse = it, rt.ParseFromFileAsync = Rt, rt.ParseFromSnippetAsync = zt, rt.CreateFromSnippetAsync = lt, (0, nt.g)("BABYLON.ShaderMaterial", rt))
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);