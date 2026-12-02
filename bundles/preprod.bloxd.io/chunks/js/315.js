export const id = 315;
export const ids = [315];
export const modules = {
  43787: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => lV,
      d: () => UV,
      g: () => sV,
      h: () => YV,
      i: () => eV,
      m: () => nV
    });
    var tV = PV(43358),
      pV = PV(43431),
      fV = PV(39969),
      IV = PV(43483),
      SV = PV(43789),
      gV = PV(43669),
      jV = PV(43386),
      ZV = PV(43665),
      cV = PV(39991),
      bV = PV(43659),
      kV = PV(43650),
      LV = PV(43678),
      TV = PV(40011);
    const wV = {
      effect: null,
      subMesh: null
    };
    class nV extends ZV.b {
      constructor(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(VV, XV, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new fV.b, this._cachedWorldViewProjectionMatrix = new fV.b, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = PV, this._options = {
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
          ...tV
        }
      }
      get shaderPath() {
        return this._shaderPath
      }
      set shaderPath(VV) {
        this._shaderPath = VV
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
      _checkUniform(VV) {
        -1 === this._options.uniforms.indexOf(VV) && this._options.uniforms.push(VV)
      }
      setTexture(VV, XV) {
        return -1 === this._options.samplers.indexOf(VV) && this._options.samplers.push(VV), this._textures[VV] = XV, this
      }
      setInternalTexture(VV, XV) {
        return -1 === this._options.samplers.indexOf(VV) && this._options.samplers.push(VV), this._internalTextures[VV] = XV, this
      }
      removeTexture(VV) {
        delete this._textures[VV]
      }
      setTextureArray(VV, XV) {
        return -1 === this._options.samplers.indexOf(VV) && this._options.samplers.push(VV), this._checkUniform(VV), this._textureArrays[VV] = XV, this
      }
      setExternalTexture(VV, XV) {
        return -1 === this._options.externalTextures.indexOf(VV) && this._options.externalTextures.push(VV), this._externalTextures[VV] = XV, this
      }
      setFloat(VV, XV) {
        return this._checkUniform(VV), this._floats[VV] = XV, this
      }
      setInt(VV, XV) {
        return this._checkUniform(VV), this._ints[VV] = XV, this
      }
      setUInt(VV, XV) {
        return this._checkUniform(VV), this._uints[VV] = XV, this
      }
      setFloats(VV, XV) {
        return this._checkUniform(VV), this._floatsArrays[VV] = XV, this
      }
      setColor3(VV, XV) {
        return this._checkUniform(VV), this._colors3[VV] = XV, this
      }
      setColor3Array(VV, XV) {
        return this._checkUniform(VV), this._colors3Arrays[VV] = XV.reduce(((VV, XV) => (VV.push(XV.r, XV.g, XV.b), VV)), []), this
      }
      setColor4(VV, XV) {
        return this._checkUniform(VV), this._colors4[VV] = XV, this
      }
      setColor4Array(VV, XV) {
        return this._checkUniform(VV), this._colors4Arrays[VV] = XV.reduce(((VV, XV) => (VV.push(XV.r, XV.g, XV.b, XV.a), VV)), []), this
      }
      setVector2(VV, XV) {
        return this._checkUniform(VV), this._vectors2[VV] = XV, this
      }
      setVector3(VV, XV) {
        return this._checkUniform(VV), this._vectors3[VV] = XV, this
      }
      setVector4(VV, XV) {
        return this._checkUniform(VV), this._vectors4[VV] = XV, this
      }
      setQuaternion(VV, XV) {
        return this._checkUniform(VV), this._quaternions[VV] = XV, this
      }
      setQuaternionArray(VV, XV) {
        return this._checkUniform(VV), this._quaternionsArrays[VV] = XV.reduce(((VV, XV) => (XV.toArray(VV, VV.length), VV)), []), this
      }
      setMatrix(VV, XV) {
        return this._checkUniform(VV), this._matrices[VV] = XV, this
      }
      setMatrices(VV, XV) {
        this._checkUniform(VV);
        const PV = new Float32Array(16 * XV.length);
        for (let tV = 0; tV < XV.length; tV++) {
          XV[tV].copyToArray(PV, 16 * tV)
        }
        return this._matrixArrays[VV] = PV, this
      }
      setMatrix3x3(VV, XV) {
        return this._checkUniform(VV), this._matrices3x3[VV] = XV, this
      }
      setMatrix2x2(VV, XV) {
        return this._checkUniform(VV), this._matrices2x2[VV] = XV, this
      }
      setArray2(VV, XV) {
        return this._checkUniform(VV), this._vectors2Arrays[VV] = XV, this
      }
      setArray3(VV, XV) {
        return this._checkUniform(VV), this._vectors3Arrays[VV] = XV, this
      }
      setArray4(VV, XV) {
        return this._checkUniform(VV), this._vectors4Arrays[VV] = XV, this
      }
      setUniformBuffer(VV, XV) {
        return -1 === this._options.uniformBuffers.indexOf(VV) && this._options.uniformBuffers.push(VV), this._uniformBuffers[VV] = XV, this
      }
      setTextureSampler(VV, XV) {
        return -1 === this._options.samplerObjects.indexOf(VV) && this._options.samplerObjects.push(VV), this._textureSamplers[VV] = XV, this
      }
      setStorageBuffer(VV, XV) {
        return -1 === this._options.storageBuffers.indexOf(VV) && this._options.storageBuffers.push(VV), this._storageBuffers[VV] = XV, this
      }
      setDefine(VV, XV) {
        const PV = VV.trimEnd() + " ",
          tV = this.options.defines.findIndex((XV => XV === VV || XV.startsWith(PV)));
        return tV >= 0 && this.options.defines.splice(tV, 1), ("boolean" !== typeof XV || XV) && this.options.defines.push(PV + XV), this
      }
      isReadyForSubMesh(VV, XV, PV) {
        return this.isReady(VV, PV, XV)
      }
      isReady(VV, XV, PV) {
        const tV = PV && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const VV = tV ? PV._drawWrapper : this._drawWrapper;
          if (VV.effect && VV._wasPreviouslyReady && VV._wasPreviouslyUsingInstances === XV) return !0
        }
        const fV = this.xJ(),
          SV = fV.QL(),
          jV = [],
          ZV = [];
        let cV = null,
          TV = this._shaderPath,
          nV = this._options.uniforms,
          eV = this._options.uniformBuffers,
          sV = this._options.samplers;
        SV.getCaps().multiview && fV.activeCamera && fV.activeCamera.outputRenderTarget && fV.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, jV.push("#define MULTIVIEW"), -1 !== nV.indexOf("viewProjection") && -1 === nV.indexOf("viewProjectionR") && nV.push("viewProjectionR"));
        for (let pV = 0; pV < this._options.defines.length; pV++) {
          const VV = 0 === this._options.defines[pV].indexOf("#define") ? this._options.defines[pV] : `#define ${this._options.defines[pV]}`;
          jV.push(VV)
        }
        for (let pV = 0; pV < this._options.attributes.length; pV++) ZV.push(this._options.attributes[pV]);
        if (VV && VV.isVerticesDataPresent(IV.k.ColorKind) && (-1 === ZV.indexOf(IV.k.ColorKind) && ZV.push(IV.k.ColorKind), jV.push("#define VERTEXCOLOR")), XV && (jV.push("#define INSTANCES"), (0, kV.pb)(ZV, this._materialHelperNeedsPreviousMatrices), VV?.hasThinInstances && (jV.push("#define THIN_INSTANCES"), VV && VV.isVerticesDataPresent(IV.k.ColorInstanceKind) && (ZV.push(IV.k.ColorInstanceKind), jV.push("#define INSTANCESCOLOR")))), VV && VV.useBones && VV.computeBonesUsingShaders && VV.skeleton) {
          ZV.push(IV.k.MatricesIndicesKind), ZV.push(IV.k.MatricesWeightsKind), VV.numBoneInfluencers > 4 && (ZV.push(IV.k.MatricesIndicesExtraKind), ZV.push(IV.k.MatricesWeightsExtraKind));
          const XV = VV.skeleton;
          jV.push("#define NUM_BONE_INFLUENCERS " + VV.numBoneInfluencers), cV = new gV.c, cV.addCPUSkinningFallback(0, VV), XV.isUsingTextureForMatrices ? (jV.push("#define BONETEXTURE"), -1 === nV.indexOf("boneTextureInfo") && nV.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (jV.push("#define BonesPerMesh " + (XV.bones.length + 1)), -1 === nV.indexOf("mBones") && nV.push("mBones"))
        } else jV.push("#define NUM_BONE_INFLUENCERS 0");
        let YV = 0;
        const UV = VV ? VV.morphTargetManager : null;
        if (UV) {
          const XV = -1 !== jV.indexOf("#define UV1"),
            PV = -1 !== jV.indexOf("#define UV2"),
            tV = -1 !== jV.indexOf("#define TANGENT"),
            pV = -1 !== jV.indexOf("#define NORMAL"),
            fV = -1 !== jV.indexOf("#define VERTEXCOLOR");
          YV = (0, kV.L)(UV, jV, ZV, VV, !0, pV, tV, XV, PV, fV), UV.isUsingTextureForTargets && (-1 === nV.indexOf("morphTargetTextureIndices") && nV.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), YV > 0 && (nV = nV.slice(), nV.push("morphTargetInfluences"), nV.push("morphTargetCount"), nV.push("morphTargetTextureInfo"), nV.push("morphTargetTextureIndices"))
        } else jV.push("#define NUM_MORPH_INFLUENCERS 0");
        if (VV) {
          const PV = VV.bakedVertexAnimationManager;
          PV && PV.isEnabled && (jV.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === nV.indexOf("bakedVertexAnimationSettings") && nV.push("bakedVertexAnimationSettings"), -1 === nV.indexOf("bakedVertexAnimationTextureSizeInverted") && nV.push("bakedVertexAnimationTextureSizeInverted"), -1 === nV.indexOf("bakedVertexAnimationTime") && nV.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), XV && ZV.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const pV in this._textures)
          if (!this._textures[pV].isReady()) return !1;
        for (const pV in this._internalTextures)
          if (!this._internalTextures[pV].isReady) return !1;
        VV && this.needAlphaTestingForMesh(VV) && jV.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, bV.e)(nV), (0, bV.l)(this, fV, jV)), fV.fogEnabled && VV?.applyFog && fV.fogMode !== pV.f.FOGMODE_NONE && (jV.push("#define FOG"), -1 === nV.indexOf("view") && nV.push("view"), -1 === nV.indexOf("vFogInfos") && nV.push("vFogInfos"), -1 === nV.indexOf("vFogColor") && nV.push("vFogColor")), this._useLogarithmicDepth && (jV.push("#define LOGARITHMICDEPTH"), -1 === nV.indexOf("logarithmicDepthConstant") && nV.push("logarithmicDepthConstant"));
        const CV = PV ? PV.getRenderingMesh() : VV;
        if (CV && this.useVertexPulling) {
          const VV = CV.geometry;
          VV && (this._vertexPullingMetadata = (0, LV.e)(VV), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((VV, XV) => {
            nV.push(`vp_${XV}_info`)
          }))), jV.push("#define USE_VERTEX_PULLING");
          const XV = CV.geometry?.getIndexBuffer();
          XV && !CV.isUnIndexed && (jV.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), XV.is32Bits && jV.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (nV = nV.slice(), eV = eV.slice(), sV = sV.slice(), TV = this.customShaderNameResolve(this.name, nV, eV, sV, jV, ZV));
        const lV = tV ? PV._getDrawWrapper(void 0, !0) : this._drawWrapper,
          EV = lV?.effect ?? null,
          OV = lV?.defines ?? null,
          FV = jV.join("\n");
        let KV = EV;
        return OV !== FV && (KV = SV.createEffect(TV, {
          attributes: ZV,
          uniformsNames: nV,
          uniformBuffersNames: eV,
          samplers: sV,
          defines: FV,
          fallbacks: cV,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: YV
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, SV), tV ? PV.setEffect(KV, FV, this._materialContext) : lV && lV.setEffect(KV, FV), this._onEffectCreatedObservable && (wV.effect = KV, wV.subMesh = PV ?? VV?.YF[0] ?? null, this._onEffectCreatedObservable.notifyObservers(wV))), lV._wasPreviouslyUsingInstances = !!XV, !!KV?.isReady() && (EV !== KV && fV.resetCachedMaterial(), lV._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(VV, XV) {
        const PV = XV ?? this.getEffect();
        if (!PV) return;
        const tV = this._options.uniforms; - 1 !== tV.indexOf("world") && PV.setMatrix("world", VV);
        const pV = this.xJ(); - 1 !== tV.indexOf("worldView") && (VV.multiplyToRef(pV.getViewMatrix(), this._cachedWorldViewMatrix), PV.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== tV.indexOf("worldViewProjection") && (VV.multiplyToRef(pV.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), PV.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== tV.indexOf("view") && PV.setMatrix("view", pV.getViewMatrix())
      }
      bindForSubMesh(VV, XV, PV) {
        this.bind(VV, XV, PV._drawWrapperOverride?.effect, PV)
      }
      bind(VV, XV, PV, tV) {
        const pV = tV && this._storeEffectOnSubMeshes,
          fV = PV ?? (pV ? tV.effect : this.getEffect());
        if (!fV) return;
        const IV = this.xJ();
        this._activeEffect = fV, this.bindOnlyWorldMatrix(VV, PV);
        const SV = this._options.uniformBuffers;
        let gV = !1;
        if (fV && SV && SV.length > 0 && IV.QL().supportsUniformBuffers)
          for (let ZV = 0; ZV < SV.length; ++ZV) {
            switch (SV[ZV]) {
              case "Mesh":
                XV && (XV.getMeshUniformBuffer().bindToEffect(fV, "Mesh"), XV.transferToEffect(VV));
                break;
              case "Scene":
                (0, kV.v)(fV, IV.getSceneUniformBuffer()), IV.finalizeSceneUbo(), gV = !0
            }
          }
        const jV = XV && pV ? this._mustRebind(IV, fV, tV, XV.visibility) : IV.getCachedMaterial() !== this;
        if (fV && jV) {
          let VV;
          for (VV in gV || -1 === this._options.uniforms.indexOf("view") || fV.setMatrix("view", IV.getViewMatrix()), gV || -1 === this._options.uniforms.indexOf("projection") || fV.setMatrix("projection", IV.getProjectionMatrix()), gV || -1 === this._options.uniforms.indexOf("viewProjection") || (fV.setMatrix("viewProjection", IV.getTransformMatrix()), this._multiview && fV.setMatrix("viewProjectionR", IV._transformMatrixR)), IV.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && fV.setVector3("cameraPosition", IV.activeCamera.globalPosition), (0, kV.e)(XV, fV), (0, bV.i)(fV, this, IV), this._vertexPullingMetadata && (0, LV.c)(fV, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, kV.o)(pV ? tV.materialDefines : fV.defines, fV, IV), XV && (0, kV.h)(IV, XV, fV), this._textures) fV.setTexture(VV, this._textures[VV]);
          for (VV in this._internalTextures) fV._bindTexture(VV, this._internalTextures[VV]);
          for (VV in this._textureArrays) fV.setTextureArray(VV, this._textureArrays[VV]);
          for (VV in this._ints) fV.setInt(VV, this._ints[VV]);
          for (VV in this._uints) fV.setUInt(VV, this._uints[VV]);
          for (VV in this._floats) fV.setFloat(VV, this._floats[VV]);
          for (VV in this._floatsArrays) fV.setArray(VV, this._floatsArrays[VV]);
          for (VV in this._colors3) fV.setColor3(VV, this._colors3[VV]);
          for (VV in this._colors3Arrays) fV.setArray3(VV, this._colors3Arrays[VV]);
          for (VV in this._colors4) {
            const XV = this._colors4[VV];
            fV.setFloat4(VV, XV.r, XV.g, XV.b, XV.a)
          }
          for (VV in this._colors4Arrays) fV.setArray4(VV, this._colors4Arrays[VV]);
          for (VV in this._vectors2) fV.setVector2(VV, this._vectors2[VV]);
          for (VV in this._vectors3) fV.setVector3(VV, this._vectors3[VV]);
          for (VV in this._vectors4) fV.setVector4(VV, this._vectors4[VV]);
          for (VV in this._quaternions) fV.setQuaternion(VV, this._quaternions[VV]);
          for (VV in this._matrices) fV.setMatrix(VV, this._matrices[VV]);
          for (VV in this._matrixArrays) fV.setMatrices(VV, this._matrixArrays[VV]);
          for (VV in this._matrices3x3) fV.setMatrix3x3(VV, this._matrices3x3[VV]);
          for (VV in this._matrices2x2) fV.setMatrix2x2(VV, this._matrices2x2[VV]);
          for (VV in this._vectors2Arrays) fV.setArray2(VV, this._vectors2Arrays[VV]);
          for (VV in this._vectors3Arrays) fV.setArray3(VV, this._vectors3Arrays[VV]);
          for (VV in this._vectors4Arrays) fV.setArray4(VV, this._vectors4Arrays[VV]);
          for (VV in this._quaternionsArrays) fV.setArray4(VV, this._quaternionsArrays[VV]);
          for (VV in this._uniformBuffers) {
            const XV = this._uniformBuffers[VV].getBuffer();
            XV && fV.bindUniformBuffer(XV, VV)
          }
          const PV = IV.QL(),
            SV = PV.setExternalTexture;
          if (SV)
            for (VV in this._externalTextures) SV.call(PV, VV, this._externalTextures[VV]);
          const jV = PV.setTextureSampler;
          if (jV)
            for (VV in this._textureSamplers) jV.call(PV, VV, this._textureSamplers[VV]);
          const ZV = PV.setStorageBuffer;
          if (ZV)
            for (VV in this._storageBuffers) ZV.call(PV, VV, this._storageBuffers[VV])
        }
        if (fV && XV && (jV || !this.isFrozen)) {
          (0, kV.r)(XV, fV), XV.morphTargetManager && XV.morphTargetManager.isUsingTextureForTargets && XV.morphTargetManager._bind(fV);
          const VV = XV.bakedVertexAnimationManager;
          if (VV && VV.isEnabled) {
            const VV = pV ? tV._drawWrapper : this._drawWrapper;
            XV.bakedVertexAnimationManager?.bind(fV, !!VV._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(XV, fV, tV)
      }
      getActiveTextures() {
        const VV = super.getActiveTextures();
        for (const XV in this._textures) VV.push(this._textures[XV]);
        for (const XV in this._textureArrays) {
          const PV = this._textureArrays[XV];
          for (let XV = 0; XV < PV.length; XV++) VV.push(PV[XV])
        }
        return VV
      }
      hasTexture(VV) {
        if (super.hasTexture(VV)) return !0;
        for (const PV in this._textures)
          if (this._textures[PV] === VV) return !0;
        const XV = VV.getInternalTexture();
        for (const PV in this._internalTextures)
          if (this._internalTextures[PV] === XV) return !0;
        for (const PV in this._textureArrays) {
          const XV = this._textureArrays[PV];
          for (let PV = 0; PV < XV.length; PV++)
            if (XV[PV] === VV) return !0
        }
        return !1
      }
      clone(VV) {
        const XV = tV.b.Clone((() => new nV(VV, this.xJ(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        XV.name = VV, XV.id = VV, "object" === typeof XV._shaderPath && (XV._shaderPath = {
          ...XV._shaderPath
        }), this._options = {
          ...this._options
        };
        const PV = Object.keys(this._options);
        for (const tV of PV) {
          const VV = this._options[tV];
          Array.isArray(VV) && (this._options[tV] = VV.slice(0))
        }
        this.stencil.copyTo(XV.stencil);
        for (const tV in this._textures) XV.setTexture(tV, this._textures[tV]);
        for (const tV in this._internalTextures) XV.setInternalTexture(tV, this._internalTextures[tV]);
        for (const tV in this._textureArrays) XV.setTextureArray(tV, this._textureArrays[tV]);
        for (const tV in this._externalTextures) XV.setExternalTexture(tV, this._externalTextures[tV]);
        for (const tV in this._ints) XV.setInt(tV, this._ints[tV]);
        for (const tV in this._uints) XV.setUInt(tV, this._uints[tV]);
        for (const tV in this._floats) XV.setFloat(tV, this._floats[tV]);
        for (const tV in this._floatsArrays) XV.setFloats(tV, this._floatsArrays[tV]);
        for (const tV in this._colors3) XV.setColor3(tV, this._colors3[tV]);
        for (const tV in this._colors3Arrays) XV._colors3Arrays[tV] = this._colors3Arrays[tV];
        for (const tV in this._colors4) XV.setColor4(tV, this._colors4[tV]);
        for (const tV in this._colors4Arrays) XV._colors4Arrays[tV] = this._colors4Arrays[tV];
        for (const tV in this._vectors2) XV.setVector2(tV, this._vectors2[tV]);
        for (const tV in this._vectors3) XV.setVector3(tV, this._vectors3[tV]);
        for (const tV in this._vectors4) XV.setVector4(tV, this._vectors4[tV]);
        for (const tV in this._quaternions) XV.setQuaternion(tV, this._quaternions[tV]);
        for (const tV in this._quaternionsArrays) XV._quaternionsArrays[tV] = this._quaternionsArrays[tV];
        for (const tV in this._matrices) XV.setMatrix(tV, this._matrices[tV]);
        for (const tV in this._matrixArrays) XV._matrixArrays[tV] = this._matrixArrays[tV].slice();
        for (const tV in this._matrices3x3) XV.setMatrix3x3(tV, this._matrices3x3[tV]);
        for (const tV in this._matrices2x2) XV.setMatrix2x2(tV, this._matrices2x2[tV]);
        for (const tV in this._vectors2Arrays) XV.setArray2(tV, this._vectors2Arrays[tV]);
        for (const tV in this._vectors3Arrays) XV.setArray3(tV, this._vectors3Arrays[tV]);
        for (const tV in this._vectors4Arrays) XV.setArray4(tV, this._vectors4Arrays[tV]);
        for (const tV in this._uniformBuffers) XV.setUniformBuffer(tV, this._uniformBuffers[tV]);
        for (const tV in this._textureSamplers) XV.setTextureSampler(tV, this._textureSamplers[tV]);
        for (const tV in this._storageBuffers) XV.setStorageBuffer(tV, this._storageBuffers[tV]);
        return XV
      }
      dispose(VV, XV, PV) {
        if (XV) {
          let VV;
          for (VV in this._textures) this._textures[VV].dispose();
          for (VV in this._internalTextures) this._internalTextures[VV].dispose();
          for (VV in this._textureArrays) {
            const XV = this._textureArrays[VV];
            for (let VV = 0; VV < XV.length; VV++) XV[VV].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(VV, XV, PV)
      }
      serialize() {
        const VV = tV.b.Serialize(this);
        let XV;
        for (XV in VV.customType = "BABYLON.ShaderMaterial", VV.uniqueId = this.uniqueId, VV.options = this._options, VV.shaderPath = this._shaderPath, VV.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, VV.stencil = this.stencil.serialize(), VV.textures = {}, this._textures) VV.textures[XV] = this._textures[XV].serialize();
        for (XV in VV.textureArrays = {}, this._textureArrays) {
          VV.textureArrays[XV] = [];
          const PV = this._textureArrays[XV];
          for (let tV = 0; tV < PV.length; tV++) VV.textureArrays[XV].push(PV[tV].serialize())
        }
        for (XV in VV.ints = {}, this._ints) VV.ints[XV] = this._ints[XV];
        for (XV in VV.uints = {}, this._uints) VV.uints[XV] = this._uints[XV];
        for (XV in VV.floats = {}, this._floats) VV.floats[XV] = this._floats[XV];
        for (XV in VV.floatsArrays = {}, this._floatsArrays) VV.floatsArrays[XV] = this._floatsArrays[XV];
        for (XV in VV.colors3 = {}, this._colors3) {
          const PV = this._colors3[XV];
          VV.colors3[XV] = [PV.r, PV.g, PV.b]
        }
        for (XV in VV.colors3Arrays = {}, this._colors3Arrays) VV.colors3Arrays[XV] = this._colors3Arrays[XV];
        for (XV in VV.colors4 = {}, this._colors4) {
          const PV = this._colors4[XV];
          VV.colors4[XV] = [PV.r, PV.g, PV.b, PV.a]
        }
        for (XV in VV.colors4Arrays = {}, this._colors4Arrays) VV.colors4Arrays[XV] = this._colors4Arrays[XV];
        for (XV in VV.vectors2 = {}, this._vectors2) {
          const PV = this._vectors2[XV];
          VV.vectors2[XV] = [PV.x, PV.y]
        }
        for (XV in VV.vectors3 = {}, this._vectors3) {
          const PV = this._vectors3[XV];
          VV.vectors3[XV] = [PV.x, PV.y, PV.z]
        }
        for (XV in VV.vectors4 = {}, this._vectors4) {
          const PV = this._vectors4[XV];
          VV.vectors4[XV] = [PV.x, PV.y, PV.z, PV.w]
        }
        for (XV in VV.quaternions = {}, this._quaternions) VV.quaternions[XV] = this._quaternions[XV].lfV();
        for (XV in VV.matrices = {}, this._matrices) VV.matrices[XV] = this._matrices[XV].lfV();
        for (XV in VV.matrixArray = {}, this._matrixArrays) VV.matrixArray[XV] = this._matrixArrays[XV];
        for (XV in VV.matrices3x3 = {}, this._matrices3x3) VV.matrices3x3[XV] = this._matrices3x3[XV];
        for (XV in VV.matrices2x2 = {}, this._matrices2x2) VV.matrices2x2[XV] = this._matrices2x2[XV];
        for (XV in VV.vectors2Arrays = {}, this._vectors2Arrays) VV.vectors2Arrays[XV] = this._vectors2Arrays[XV];
        for (XV in VV.vectors3Arrays = {}, this._vectors3Arrays) VV.vectors3Arrays[XV] = this._vectors3Arrays[XV];
        for (XV in VV.vectors4Arrays = {}, this._vectors4Arrays) VV.vectors4Arrays[XV] = this._vectors4Arrays[XV];
        for (XV in VV.quaternionsArrays = {}, this._quaternionsArrays) VV.quaternionsArrays[XV] = this._quaternionsArrays[XV];
        return VV
      }
    }

    function eV(VV, XV, PV) {
      const pV = tV.b.Parse((() => new nV(VV.name, XV, VV.shaderPath, VV.options, VV.storeEffectOnSubMeshes)), VV, XV, PV);
      let IV;
      for (IV in VV.stencil && pV.stencil.parse(VV.stencil, XV, PV), VV.textures) pV.setTexture(IV, SV.g.Parse(VV.textures[IV], XV, PV));
      for (IV in VV.textureArrays) {
        const tV = VV.textureArrays[IV],
          fV = [];
        for (let VV = 0; VV < tV.length; VV++) fV.push(SV.g.Parse(tV[VV], XV, PV));
        pV.setTextureArray(IV, fV)
      }
      for (IV in VV.ints) pV.setInt(IV, VV.ints[IV]);
      for (IV in VV.uints) pV.setUInt(IV, VV.uints[IV]);
      for (IV in VV.floats) pV.setFloat(IV, VV.floats[IV]);
      for (IV in VV.floatsArrays) pV.setFloats(IV, VV.floatsArrays[IV]);
      for (IV in VV.colors3) {
        const XV = VV.colors3[IV];
        pV.setColor3(IV, {
          r: XV[0],
          g: XV[1],
          b: XV[2]
        })
      }
      for (IV in VV.colors3Arrays) {
        const XV = VV.colors3Arrays[IV].reduce(((VV, XV, PV) => (PV % 3 === 0 ? VV.push([XV]) : VV[VV.length - 1].push(XV), VV)), []).map((VV => ({
          r: VV[0],
          g: VV[1],
          b: VV[2]
        })));
        pV.setColor3Array(IV, XV)
      }
      for (IV in VV.colors4) {
        const XV = VV.colors4[IV];
        pV.setColor4(IV, {
          r: XV[0],
          g: XV[1],
          b: XV[2],
          a: XV[3]
        })
      }
      for (IV in VV.colors4Arrays) {
        const XV = VV.colors4Arrays[IV].reduce(((VV, XV, PV) => (PV % 4 === 0 ? VV.push([XV]) : VV[VV.length - 1].push(XV), VV)), []).map((VV => ({
          r: VV[0],
          g: VV[1],
          b: VV[2],
          a: VV[3]
        })));
        pV.setColor4Array(IV, XV)
      }
      for (IV in VV.vectors2) {
        const XV = VV.vectors2[IV];
        pV.setVector2(IV, {
          x: XV[0],
          y: XV[1]
        })
      }
      for (IV in VV.vectors3) {
        const XV = VV.vectors3[IV];
        pV.setVector3(IV, {
          x: XV[0],
          y: XV[1],
          z: XV[2]
        })
      }
      for (IV in VV.vectors4) {
        const XV = VV.vectors4[IV];
        pV.setVector4(IV, {
          x: XV[0],
          y: XV[1],
          z: XV[2],
          w: XV[3]
        })
      }
      for (IV in VV.quaternions) pV.setQuaternion(IV, fV.f.FromArray(VV.quaternions[IV]));
      for (IV in VV.matrices) pV.setMatrix(IV, fV.b.FromArray(VV.matrices[IV]));
      const gV = pV;
      for (IV in VV.matrixArray) gV._matrixArrays[IV] = new Float32Array(VV.matrixArray[IV]);
      for (IV in VV.matrices3x3) pV.setMatrix3x3(IV, VV.matrices3x3[IV]);
      for (IV in VV.matrices2x2) pV.setMatrix2x2(IV, VV.matrices2x2[IV]);
      for (IV in VV.vectors2Arrays) pV.setArray2(IV, VV.vectors2Arrays[IV]);
      for (IV in VV.vectors3Arrays) pV.setArray3(IV, VV.vectors3Arrays[IV]);
      for (IV in VV.vectors4Arrays) pV.setArray4(IV, VV.vectors4Arrays[IV]);
      for (IV in VV.quaternionsArrays) pV.setArray4(IV, VV.quaternionsArrays[IV]);
      return pV
    }
    async function sV(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
      return await new Promise(((pV, fV) => {
        const IV = new jV.e;
        IV.addEventListener("readystatechange", (() => {
          if (4 == IV.readyState)
            if (200 == IV.status) {
              const XV = eV(JSON.parse(IV.responseText), PV || cV.c.LastCreatedScene, tV);
              VV && (XV.name = VV), pV(XV)
            } else fV("Unable to load the ShaderMaterial")
        })), IV.open("GET", XV), IV.send()
      }))
    }
    async function YV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const tV = this?.SnippetUrl ?? nV.SnippetUrl;
      return await new Promise(((pV, fV) => {
        const IV = new jV.e;
        IV.addEventListener("readystatechange", (() => {
          if (4 == IV.readyState)
            if (200 == IV.status) {
              const tV = JSON.parse(JSON.parse(IV.responseText).jsonPayload),
                fV = eV(JSON.parse(tV.shaderMaterial), XV || cV.c.LastCreatedScene, PV);
              fV.snippetId = VV, pV(fV)
            } else fV("Unable to load the snippet " + VV)
        })), IV.open("GET", tV + "/" + VV.replace(/#/g, "/")), IV.send()
      }))
    }
    nV.SnippetUrl = "https://snippet.babylonjs.com";
    const UV = YV;
    let CV = !1;

    function lV() {
      CV || (CV = !0, nV.Parse = eV, nV.ParseFromFileAsync = sV, nV.ParseFromSnippetAsync = YV, nV.CreateFromSnippetAsync = UV, (0, TV.g)("BABYLON.ShaderMaterial", nV))
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);