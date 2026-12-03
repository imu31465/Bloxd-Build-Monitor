export const id = 326;
export const ids = [326];
export const modules = {
  44256: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => GU,
      g: () => iU,
      h: () => CU,
      l: () => vU,
      n: () => qU,
      q: () => bU
    });
    var tU = FU(43795),
      aU = FU(43850),
      gU = FU(40401),
      pU = FU(43903),
      nU = FU(44262),
      NU = FU(44120),
      dU = FU(43813),
      AU = FU(44113),
      oU = FU(40425),
      WU = FU(44102),
      KU = FU(44099),
      xU = FU(44137),
      LU = FU(40440);
    const eU = {
      effect: null,
      subMesh: null
    };
    class bU extends AU.e {
      constructor(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(UU, uU, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new gU.e, this._cachedWorldViewProjectionMatrix = new gU.e, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = FU, this._options = {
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
          ...tU
        }
      }
      get shaderPath() {
        return this._shaderPath
      }
      set shaderPath(UU) {
        this._shaderPath = UU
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
      _checkUniform(UU) {
        -1 === this._options.uniforms.indexOf(UU) && this._options.uniforms.push(UU)
      }
      setTexture(UU, uU) {
        return -1 === this._options.samplers.indexOf(UU) && this._options.samplers.push(UU), this._textures[UU] = uU, this
      }
      setInternalTexture(UU, uU) {
        return -1 === this._options.samplers.indexOf(UU) && this._options.samplers.push(UU), this._internalTextures[UU] = uU, this
      }
      removeTexture(UU) {
        delete this._textures[UU]
      }
      setTextureArray(UU, uU) {
        return -1 === this._options.samplers.indexOf(UU) && this._options.samplers.push(UU), this._checkUniform(UU), this._textureArrays[UU] = uU, this
      }
      setExternalTexture(UU, uU) {
        return -1 === this._options.externalTextures.indexOf(UU) && this._options.externalTextures.push(UU), this._externalTextures[UU] = uU, this
      }
      setFloat(UU, uU) {
        return this._checkUniform(UU), this._floats[UU] = uU, this
      }
      setInt(UU, uU) {
        return this._checkUniform(UU), this._ints[UU] = uU, this
      }
      setUInt(UU, uU) {
        return this._checkUniform(UU), this._uints[UU] = uU, this
      }
      setFloats(UU, uU) {
        return this._checkUniform(UU), this._floatsArrays[UU] = uU, this
      }
      setColor3(UU, uU) {
        return this._checkUniform(UU), this._colors3[UU] = uU, this
      }
      setColor3Array(UU, uU) {
        return this._checkUniform(UU), this._colors3Arrays[UU] = uU.reduce(((UU, uU) => (UU.push(uU.r, uU.g, uU.b), UU)), []), this
      }
      setColor4(UU, uU) {
        return this._checkUniform(UU), this._colors4[UU] = uU, this
      }
      setColor4Array(UU, uU) {
        return this._checkUniform(UU), this._colors4Arrays[UU] = uU.reduce(((UU, uU) => (UU.push(uU.r, uU.g, uU.b, uU.a), UU)), []), this
      }
      setVector2(UU, uU) {
        return this._checkUniform(UU), this._vectors2[UU] = uU, this
      }
      setVector3(UU, uU) {
        return this._checkUniform(UU), this._vectors3[UU] = uU, this
      }
      setVector4(UU, uU) {
        return this._checkUniform(UU), this._vectors4[UU] = uU, this
      }
      setQuaternion(UU, uU) {
        return this._checkUniform(UU), this._quaternions[UU] = uU, this
      }
      setQuaternionArray(UU, uU) {
        return this._checkUniform(UU), this._quaternionsArrays[UU] = uU.reduce(((UU, uU) => (uU.toArray(UU, UU.length), UU)), []), this
      }
      setMatrix(UU, uU) {
        return this._checkUniform(UU), this._matrices[UU] = uU, this
      }
      setMatrices(UU, uU) {
        this._checkUniform(UU);
        const FU = new Float32Array(16 * uU.length);
        for (let tU = 0; tU < uU.length; tU++) {
          uU[tU].copyToArray(FU, 16 * tU)
        }
        return this._matrixArrays[UU] = FU, this
      }
      setMatrix3x3(UU, uU) {
        return this._checkUniform(UU), this._matrices3x3[UU] = uU, this
      }
      setMatrix2x2(UU, uU) {
        return this._checkUniform(UU), this._matrices2x2[UU] = uU, this
      }
      setArray2(UU, uU) {
        return this._checkUniform(UU), this._vectors2Arrays[UU] = uU, this
      }
      setArray3(UU, uU) {
        return this._checkUniform(UU), this._vectors3Arrays[UU] = uU, this
      }
      setArray4(UU, uU) {
        return this._checkUniform(UU), this._vectors4Arrays[UU] = uU, this
      }
      setUniformBuffer(UU, uU) {
        return -1 === this._options.uniformBuffers.indexOf(UU) && this._options.uniformBuffers.push(UU), this._uniformBuffers[UU] = uU, this
      }
      setTextureSampler(UU, uU) {
        return -1 === this._options.samplerObjects.indexOf(UU) && this._options.samplerObjects.push(UU), this._textureSamplers[UU] = uU, this
      }
      setStorageBuffer(UU, uU) {
        return -1 === this._options.storageBuffers.indexOf(UU) && this._options.storageBuffers.push(UU), this._storageBuffers[UU] = uU, this
      }
      setDefine(UU, uU) {
        const FU = UU.trimEnd() + " ",
          tU = this.options.defines.findIndex((uU => uU === UU || uU.startsWith(FU)));
        return tU >= 0 && this.options.defines.splice(tU, 1), ("boolean" !== typeof uU || uU) && this.options.defines.push(FU + uU), this
      }
      isReadyForSubMesh(UU, uU, FU) {
        return this.isReady(UU, FU, uU)
      }
      isReady(UU, uU, FU) {
        const tU = FU && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const UU = tU ? FU._drawWrapper : this._drawWrapper;
          if (UU.effect && UU._wasPreviouslyReady && UU._wasPreviouslyUsingInstances === uU) return !0
        }
        const gU = this.vY(),
          nU = gU.uL(),
          dU = [],
          AU = [];
        let oU = null,
          LU = this._shaderPath,
          bU = this._options.uniforms,
          qU = this._options.uniformBuffers,
          CU = this._options.samplers;
        nU.getCaps().multiview && gU.activeCamera && gU.activeCamera.outputRenderTarget && gU.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, dU.push("#define MULTIVIEW"), -1 !== bU.indexOf("viewProjection") && -1 === bU.indexOf("viewProjectionR") && bU.push("viewProjectionR"));
        for (let aU = 0; aU < this._options.defines.length; aU++) {
          const UU = 0 === this._options.defines[aU].indexOf("#define") ? this._options.defines[aU] : `#define ${this._options.defines[aU]}`;
          dU.push(UU)
        }
        for (let aU = 0; aU < this._options.attributes.length; aU++) AU.push(this._options.attributes[aU]);
        if (UU && UU.isVerticesDataPresent(pU.n.ColorKind) && (-1 === AU.indexOf(pU.n.ColorKind) && AU.push(pU.n.ColorKind), dU.push("#define VERTEXCOLOR")), uU && (dU.push("#define INSTANCES"), (0, KU.zb)(AU, this._materialHelperNeedsPreviousMatrices), UU?.hasThinInstances && (dU.push("#define THIN_INSTANCES"), UU && UU.isVerticesDataPresent(pU.n.ColorInstanceKind) && (AU.push(pU.n.ColorInstanceKind), dU.push("#define INSTANCESCOLOR")))), UU && UU.useBones && UU.computeBonesUsingShaders && UU.skeleton) {
          AU.push(pU.n.MatricesIndicesKind), AU.push(pU.n.MatricesWeightsKind), UU.numBoneInfluencers > 4 && (AU.push(pU.n.MatricesIndicesExtraKind), AU.push(pU.n.MatricesWeightsExtraKind));
          const uU = UU.skeleton;
          dU.push("#define NUM_BONE_INFLUENCERS " + UU.numBoneInfluencers), oU = new NU.e, oU.addCPUSkinningFallback(0, UU), uU.isUsingTextureForMatrices ? (dU.push("#define BONETEXTURE"), -1 === bU.indexOf("boneTextureInfo") && bU.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (dU.push("#define BonesPerMesh " + (uU.bones.length + 1)), -1 === bU.indexOf("mBones") && bU.push("mBones"))
        } else dU.push("#define NUM_BONE_INFLUENCERS 0");
        let vU = 0;
        const iU = UU ? UU.morphTargetManager : null;
        if (iU) {
          const uU = -1 !== dU.indexOf("#define UV1"),
            FU = -1 !== dU.indexOf("#define UV2"),
            tU = -1 !== dU.indexOf("#define TANGENT"),
            aU = -1 !== dU.indexOf("#define NORMAL"),
            gU = -1 !== dU.indexOf("#define VERTEXCOLOR");
          vU = (0, KU.O)(iU, dU, AU, UU, !0, aU, tU, uU, FU, gU), iU.isUsingTextureForTargets && (-1 === bU.indexOf("morphTargetTextureIndices") && bU.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), vU > 0 && (bU = bU.slice(), bU.push("morphTargetInfluences"), bU.push("morphTargetCount"), bU.push("morphTargetTextureInfo"), bU.push("morphTargetTextureIndices"))
        } else dU.push("#define NUM_MORPH_INFLUENCERS 0");
        if (UU) {
          const FU = UU.bakedVertexAnimationManager;
          FU && FU.isEnabled && (dU.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === bU.indexOf("bakedVertexAnimationSettings") && bU.push("bakedVertexAnimationSettings"), -1 === bU.indexOf("bakedVertexAnimationTextureSizeInverted") && bU.push("bakedVertexAnimationTextureSizeInverted"), -1 === bU.indexOf("bakedVertexAnimationTime") && bU.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), uU && AU.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const aU in this._textures)
          if (!this._textures[aU].isReady()) return !1;
        for (const aU in this._internalTextures)
          if (!this._internalTextures[aU].isReady) return !1;
        UU && this.needAlphaTestingForMesh(UU) && dU.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, WU.e)(bU), (0, WU.k)(this, gU, dU)), gU.fogEnabled && UU?.applyFog && gU.fogMode !== aU.g.FOGMODE_NONE && (dU.push("#define FOG"), -1 === bU.indexOf("view") && bU.push("view"), -1 === bU.indexOf("vFogInfos") && bU.push("vFogInfos"), -1 === bU.indexOf("vFogColor") && bU.push("vFogColor")), this._useLogarithmicDepth && (dU.push("#define LOGARITHMICDEPTH"), -1 === bU.indexOf("logarithmicDepthConstant") && bU.push("logarithmicDepthConstant"));
        const sU = FU ? FU.getRenderingMesh() : UU;
        if (sU && this.useVertexPulling) {
          const UU = sU.geometry;
          UU && (this._vertexPullingMetadata = (0, xU.e)(UU), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((UU, uU) => {
            bU.push(`vp_${uU}_info`)
          }))), dU.push("#define USE_VERTEX_PULLING");
          const uU = sU.geometry?.getIndexBuffer();
          uU && !sU.isUnIndexed && (dU.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), uU.is32Bits && dU.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (bU = bU.slice(), qU = qU.slice(), CU = CU.slice(), LU = this.customShaderNameResolve(this.name, bU, qU, CU, dU, AU));
        const GU = tU ? FU._getDrawWrapper(void 0, !0) : this._drawWrapper,
          PU = GU?.effect ?? null,
          hU = GU?.defines ?? null,
          EU = dU.join("\n");
        let yU = PU;
        return hU !== EU && (yU = nU.createEffect(LU, {
          attributes: AU,
          uniformsNames: bU,
          uniformBuffersNames: qU,
          samplers: CU,
          defines: EU,
          fallbacks: oU,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: vU
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, nU), tU ? FU.setEffect(yU, EU, this._materialContext) : GU && GU.setEffect(yU, EU), this._onEffectCreatedObservable && (eU.effect = yU, eU.subMesh = FU ?? UU?.LJ[0] ?? null, this._onEffectCreatedObservable.notifyObservers(eU))), GU._wasPreviouslyUsingInstances = !!uU, !!yU?.isReady() && (PU !== yU && gU.resetCachedMaterial(), GU._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(UU, uU) {
        const FU = uU ?? this.getEffect();
        if (!FU) return;
        const tU = this._options.uniforms; - 1 !== tU.indexOf("world") && FU.setMatrix("world", UU);
        const aU = this.vY(); - 1 !== tU.indexOf("worldView") && (UU.multiplyToRef(aU.getViewMatrix(), this._cachedWorldViewMatrix), FU.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== tU.indexOf("worldViewProjection") && (UU.multiplyToRef(aU.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), FU.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== tU.indexOf("view") && FU.setMatrix("view", aU.getViewMatrix())
      }
      bindForSubMesh(UU, uU, FU) {
        this.bind(UU, uU, FU._drawWrapperOverride?.effect, FU)
      }
      bind(UU, uU, FU, tU) {
        const aU = tU && this._storeEffectOnSubMeshes,
          gU = FU ?? (aU ? tU.effect : this.getEffect());
        if (!gU) return;
        const pU = this.vY();
        this._activeEffect = gU, this.bindOnlyWorldMatrix(UU, FU);
        const nU = this._options.uniformBuffers;
        let NU = !1;
        if (gU && nU && nU.length > 0 && pU.uL().supportsUniformBuffers)
          for (let AU = 0; AU < nU.length; ++AU) {
            switch (nU[AU]) {
              case "Mesh":
                uU && (uU.getMeshUniformBuffer().bindToEffect(gU, "Mesh"), uU.transferToEffect(UU));
                break;
              case "Scene":
                (0, KU.t)(gU, pU.getSceneUniformBuffer()), pU.finalizeSceneUbo(), NU = !0
            }
          }
        const dU = uU && aU ? this._mustRebind(pU, gU, tU, uU.visibility) : pU.getCachedMaterial() !== this;
        if (gU && dU) {
          let UU;
          for (UU in NU || -1 === this._options.uniforms.indexOf("view") || gU.setMatrix("view", pU.getViewMatrix()), NU || -1 === this._options.uniforms.indexOf("projection") || gU.setMatrix("projection", pU.getProjectionMatrix()), NU || -1 === this._options.uniforms.indexOf("viewProjection") || (gU.setMatrix("viewProjection", pU.getTransformMatrix()), this._multiview && gU.setMatrix("viewProjectionR", pU._transformMatrixR)), pU.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && gU.setVector3("cameraPosition", pU.activeCamera.globalPosition), (0, KU.d)(uU, gU), (0, WU.g)(gU, this, pU), this._vertexPullingMetadata && (0, xU.b)(gU, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, KU.p)(aU ? tU.materialDefines : gU.defines, gU, pU), uU && (0, KU.e)(pU, uU, gU), this._textures) gU.setTexture(UU, this._textures[UU]);
          for (UU in this._internalTextures) gU._bindTexture(UU, this._internalTextures[UU]);
          for (UU in this._textureArrays) gU.setTextureArray(UU, this._textureArrays[UU]);
          for (UU in this._ints) gU.setInt(UU, this._ints[UU]);
          for (UU in this._uints) gU.setUInt(UU, this._uints[UU]);
          for (UU in this._floats) gU.setFloat(UU, this._floats[UU]);
          for (UU in this._floatsArrays) gU.setArray(UU, this._floatsArrays[UU]);
          for (UU in this._colors3) gU.setColor3(UU, this._colors3[UU]);
          for (UU in this._colors3Arrays) gU.setArray3(UU, this._colors3Arrays[UU]);
          for (UU in this._colors4) {
            const uU = this._colors4[UU];
            gU.setFloat4(UU, uU.r, uU.g, uU.b, uU.a)
          }
          for (UU in this._colors4Arrays) gU.setArray4(UU, this._colors4Arrays[UU]);
          for (UU in this._vectors2) gU.setVector2(UU, this._vectors2[UU]);
          for (UU in this._vectors3) gU.setVector3(UU, this._vectors3[UU]);
          for (UU in this._vectors4) gU.setVector4(UU, this._vectors4[UU]);
          for (UU in this._quaternions) gU.setQuaternion(UU, this._quaternions[UU]);
          for (UU in this._matrices) gU.setMatrix(UU, this._matrices[UU]);
          for (UU in this._matrixArrays) gU.setMatrices(UU, this._matrixArrays[UU]);
          for (UU in this._matrices3x3) gU.setMatrix3x3(UU, this._matrices3x3[UU]);
          for (UU in this._matrices2x2) gU.setMatrix2x2(UU, this._matrices2x2[UU]);
          for (UU in this._vectors2Arrays) gU.setArray2(UU, this._vectors2Arrays[UU]);
          for (UU in this._vectors3Arrays) gU.setArray3(UU, this._vectors3Arrays[UU]);
          for (UU in this._vectors4Arrays) gU.setArray4(UU, this._vectors4Arrays[UU]);
          for (UU in this._quaternionsArrays) gU.setArray4(UU, this._quaternionsArrays[UU]);
          for (UU in this._uniformBuffers) {
            const uU = this._uniformBuffers[UU].getBuffer();
            uU && gU.bindUniformBuffer(uU, UU)
          }
          const FU = pU.uL(),
            nU = FU.setExternalTexture;
          if (nU)
            for (UU in this._externalTextures) nU.call(FU, UU, this._externalTextures[UU]);
          const dU = FU.setTextureSampler;
          if (dU)
            for (UU in this._textureSamplers) dU.call(FU, UU, this._textureSamplers[UU]);
          const AU = FU.setStorageBuffer;
          if (AU)
            for (UU in this._storageBuffers) AU.call(FU, UU, this._storageBuffers[UU])
        }
        if (gU && uU && (dU || !this.isFrozen)) {
          (0, KU.r)(uU, gU), uU.morphTargetManager && uU.morphTargetManager.isUsingTextureForTargets && uU.morphTargetManager._bind(gU);
          const UU = uU.bakedVertexAnimationManager;
          if (UU && UU.isEnabled) {
            const UU = aU ? tU._drawWrapper : this._drawWrapper;
            uU.bakedVertexAnimationManager?.bind(gU, !!UU._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(uU, gU, tU)
      }
      getActiveTextures() {
        const UU = super.getActiveTextures();
        for (const uU in this._textures) UU.push(this._textures[uU]);
        for (const uU in this._textureArrays) {
          const FU = this._textureArrays[uU];
          for (let uU = 0; uU < FU.length; uU++) UU.push(FU[uU])
        }
        return UU
      }
      hasTexture(UU) {
        if (super.hasTexture(UU)) return !0;
        for (const FU in this._textures)
          if (this._textures[FU] === UU) return !0;
        const uU = UU.getInternalTexture();
        for (const FU in this._internalTextures)
          if (this._internalTextures[FU] === uU) return !0;
        for (const FU in this._textureArrays) {
          const uU = this._textureArrays[FU];
          for (let FU = 0; FU < uU.length; FU++)
            if (uU[FU] === UU) return !0
        }
        return !1
      }
      clone(UU) {
        const uU = tU.b.Clone((() => new bU(UU, this.vY(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        uU.name = UU, uU.id = UU, "object" === typeof uU._shaderPath && (uU._shaderPath = {
          ...uU._shaderPath
        }), this._options = {
          ...this._options
        };
        const FU = Object.keys(this._options);
        for (const tU of FU) {
          const UU = this._options[tU];
          Array.isArray(UU) && (this._options[tU] = UU.slice(0))
        }
        this.stencil.copyTo(uU.stencil);
        for (const tU in this._textures) uU.setTexture(tU, this._textures[tU]);
        for (const tU in this._internalTextures) uU.setInternalTexture(tU, this._internalTextures[tU]);
        for (const tU in this._textureArrays) uU.setTextureArray(tU, this._textureArrays[tU]);
        for (const tU in this._externalTextures) uU.setExternalTexture(tU, this._externalTextures[tU]);
        for (const tU in this._ints) uU.setInt(tU, this._ints[tU]);
        for (const tU in this._uints) uU.setUInt(tU, this._uints[tU]);
        for (const tU in this._floats) uU.setFloat(tU, this._floats[tU]);
        for (const tU in this._floatsArrays) uU.setFloats(tU, this._floatsArrays[tU]);
        for (const tU in this._colors3) uU.setColor3(tU, this._colors3[tU]);
        for (const tU in this._colors3Arrays) uU._colors3Arrays[tU] = this._colors3Arrays[tU];
        for (const tU in this._colors4) uU.setColor4(tU, this._colors4[tU]);
        for (const tU in this._colors4Arrays) uU._colors4Arrays[tU] = this._colors4Arrays[tU];
        for (const tU in this._vectors2) uU.setVector2(tU, this._vectors2[tU]);
        for (const tU in this._vectors3) uU.setVector3(tU, this._vectors3[tU]);
        for (const tU in this._vectors4) uU.setVector4(tU, this._vectors4[tU]);
        for (const tU in this._quaternions) uU.setQuaternion(tU, this._quaternions[tU]);
        for (const tU in this._quaternionsArrays) uU._quaternionsArrays[tU] = this._quaternionsArrays[tU];
        for (const tU in this._matrices) uU.setMatrix(tU, this._matrices[tU]);
        for (const tU in this._matrixArrays) uU._matrixArrays[tU] = this._matrixArrays[tU].slice();
        for (const tU in this._matrices3x3) uU.setMatrix3x3(tU, this._matrices3x3[tU]);
        for (const tU in this._matrices2x2) uU.setMatrix2x2(tU, this._matrices2x2[tU]);
        for (const tU in this._vectors2Arrays) uU.setArray2(tU, this._vectors2Arrays[tU]);
        for (const tU in this._vectors3Arrays) uU.setArray3(tU, this._vectors3Arrays[tU]);
        for (const tU in this._vectors4Arrays) uU.setArray4(tU, this._vectors4Arrays[tU]);
        for (const tU in this._uniformBuffers) uU.setUniformBuffer(tU, this._uniformBuffers[tU]);
        for (const tU in this._textureSamplers) uU.setTextureSampler(tU, this._textureSamplers[tU]);
        for (const tU in this._storageBuffers) uU.setStorageBuffer(tU, this._storageBuffers[tU]);
        return uU
      }
      dispose(UU, uU, FU) {
        if (uU) {
          let UU;
          for (UU in this._textures) this._textures[UU].dispose();
          for (UU in this._internalTextures) this._internalTextures[UU].dispose();
          for (UU in this._textureArrays) {
            const uU = this._textureArrays[UU];
            for (let UU = 0; UU < uU.length; UU++) uU[UU].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(UU, uU, FU)
      }
      serialize() {
        const UU = tU.b.Serialize(this);
        let uU;
        for (uU in UU.customType = "BABYLON.ShaderMaterial", UU.uniqueId = this.uniqueId, UU.options = this._options, UU.shaderPath = this._shaderPath, UU.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, UU.stencil = this.stencil.serialize(), UU.textures = {}, this._textures) UU.textures[uU] = this._textures[uU].serialize();
        for (uU in UU.textureArrays = {}, this._textureArrays) {
          UU.textureArrays[uU] = [];
          const FU = this._textureArrays[uU];
          for (let tU = 0; tU < FU.length; tU++) UU.textureArrays[uU].push(FU[tU].serialize())
        }
        for (uU in UU.ints = {}, this._ints) UU.ints[uU] = this._ints[uU];
        for (uU in UU.uints = {}, this._uints) UU.uints[uU] = this._uints[uU];
        for (uU in UU.floats = {}, this._floats) UU.floats[uU] = this._floats[uU];
        for (uU in UU.floatsArrays = {}, this._floatsArrays) UU.floatsArrays[uU] = this._floatsArrays[uU];
        for (uU in UU.colors3 = {}, this._colors3) {
          const FU = this._colors3[uU];
          UU.colors3[uU] = [FU.r, FU.g, FU.b]
        }
        for (uU in UU.colors3Arrays = {}, this._colors3Arrays) UU.colors3Arrays[uU] = this._colors3Arrays[uU];
        for (uU in UU.colors4 = {}, this._colors4) {
          const FU = this._colors4[uU];
          UU.colors4[uU] = [FU.r, FU.g, FU.b, FU.a]
        }
        for (uU in UU.colors4Arrays = {}, this._colors4Arrays) UU.colors4Arrays[uU] = this._colors4Arrays[uU];
        for (uU in UU.vectors2 = {}, this._vectors2) {
          const FU = this._vectors2[uU];
          UU.vectors2[uU] = [FU.x, FU.y]
        }
        for (uU in UU.vectors3 = {}, this._vectors3) {
          const FU = this._vectors3[uU];
          UU.vectors3[uU] = [FU.x, FU.y, FU.z]
        }
        for (uU in UU.vectors4 = {}, this._vectors4) {
          const FU = this._vectors4[uU];
          UU.vectors4[uU] = [FU.x, FU.y, FU.z, FU.w]
        }
        for (uU in UU.quaternions = {}, this._quaternions) UU.quaternions[uU] = this._quaternions[uU].opU();
        for (uU in UU.matrices = {}, this._matrices) UU.matrices[uU] = this._matrices[uU].opU();
        for (uU in UU.matrixArray = {}, this._matrixArrays) UU.matrixArray[uU] = this._matrixArrays[uU];
        for (uU in UU.matrices3x3 = {}, this._matrices3x3) UU.matrices3x3[uU] = this._matrices3x3[uU];
        for (uU in UU.matrices2x2 = {}, this._matrices2x2) UU.matrices2x2[uU] = this._matrices2x2[uU];
        for (uU in UU.vectors2Arrays = {}, this._vectors2Arrays) UU.vectors2Arrays[uU] = this._vectors2Arrays[uU];
        for (uU in UU.vectors3Arrays = {}, this._vectors3Arrays) UU.vectors3Arrays[uU] = this._vectors3Arrays[uU];
        for (uU in UU.vectors4Arrays = {}, this._vectors4Arrays) UU.vectors4Arrays[uU] = this._vectors4Arrays[uU];
        for (uU in UU.quaternionsArrays = {}, this._quaternionsArrays) UU.quaternionsArrays[uU] = this._quaternionsArrays[uU];
        return UU
      }
    }

    function qU(UU, uU, FU) {
      const aU = tU.b.Parse((() => new bU(UU.name, uU, UU.shaderPath, UU.options, UU.storeEffectOnSubMeshes)), UU, uU, FU);
      let pU;
      for (pU in UU.stencil && aU.stencil.parse(UU.stencil, uU, FU), UU.textures) aU.setTexture(pU, nU.h.Parse(UU.textures[pU], uU, FU));
      for (pU in UU.textureArrays) {
        const tU = UU.textureArrays[pU],
          gU = [];
        for (let UU = 0; UU < tU.length; UU++) gU.push(nU.h.Parse(tU[UU], uU, FU));
        aU.setTextureArray(pU, gU)
      }
      for (pU in UU.ints) aU.setInt(pU, UU.ints[pU]);
      for (pU in UU.uints) aU.setUInt(pU, UU.uints[pU]);
      for (pU in UU.floats) aU.setFloat(pU, UU.floats[pU]);
      for (pU in UU.floatsArrays) aU.setFloats(pU, UU.floatsArrays[pU]);
      for (pU in UU.colors3) {
        const uU = UU.colors3[pU];
        aU.setColor3(pU, {
          r: uU[0],
          g: uU[1],
          b: uU[2]
        })
      }
      for (pU in UU.colors3Arrays) {
        const uU = UU.colors3Arrays[pU].reduce(((UU, uU, FU) => (FU % 3 === 0 ? UU.push([uU]) : UU[UU.length - 1].push(uU), UU)), []).map((UU => ({
          r: UU[0],
          g: UU[1],
          b: UU[2]
        })));
        aU.setColor3Array(pU, uU)
      }
      for (pU in UU.colors4) {
        const uU = UU.colors4[pU];
        aU.setColor4(pU, {
          r: uU[0],
          g: uU[1],
          b: uU[2],
          a: uU[3]
        })
      }
      for (pU in UU.colors4Arrays) {
        const uU = UU.colors4Arrays[pU].reduce(((UU, uU, FU) => (FU % 4 === 0 ? UU.push([uU]) : UU[UU.length - 1].push(uU), UU)), []).map((UU => ({
          r: UU[0],
          g: UU[1],
          b: UU[2],
          a: UU[3]
        })));
        aU.setColor4Array(pU, uU)
      }
      for (pU in UU.vectors2) {
        const uU = UU.vectors2[pU];
        aU.setVector2(pU, {
          x: uU[0],
          y: uU[1]
        })
      }
      for (pU in UU.vectors3) {
        const uU = UU.vectors3[pU];
        aU.setVector3(pU, {
          x: uU[0],
          y: uU[1],
          z: uU[2]
        })
      }
      for (pU in UU.vectors4) {
        const uU = UU.vectors4[pU];
        aU.setVector4(pU, {
          x: uU[0],
          y: uU[1],
          z: uU[2],
          w: uU[3]
        })
      }
      for (pU in UU.quaternions) aU.setQuaternion(pU, gU.h.FromArray(UU.quaternions[pU]));
      for (pU in UU.matrices) aU.setMatrix(pU, gU.e.FromArray(UU.matrices[pU]));
      const NU = aU;
      for (pU in UU.matrixArray) NU._matrixArrays[pU] = new Float32Array(UU.matrixArray[pU]);
      for (pU in UU.matrices3x3) aU.setMatrix3x3(pU, UU.matrices3x3[pU]);
      for (pU in UU.matrices2x2) aU.setMatrix2x2(pU, UU.matrices2x2[pU]);
      for (pU in UU.vectors2Arrays) aU.setArray2(pU, UU.vectors2Arrays[pU]);
      for (pU in UU.vectors3Arrays) aU.setArray3(pU, UU.vectors3Arrays[pU]);
      for (pU in UU.vectors4Arrays) aU.setArray4(pU, UU.vectors4Arrays[pU]);
      for (pU in UU.quaternionsArrays) aU.setArray4(pU, UU.quaternionsArrays[pU]);
      return aU
    }
    async function CU(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
      return await new Promise(((aU, gU) => {
        const pU = new dU.b;
        pU.addEventListener("readystatechange", (() => {
          if (4 == pU.readyState)
            if (200 == pU.status) {
              const uU = qU(JSON.parse(pU.responseText), FU || oU.e.LastCreatedScene, tU);
              UU && (uU.name = UU), aU(uU)
            } else gU("Unable to load the ShaderMaterial")
        })), pU.open("GET", uU), pU.send()
      }))
    }
    async function vU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const tU = this?.SnippetUrl ?? bU.SnippetUrl;
      return await new Promise(((aU, gU) => {
        const pU = new dU.b;
        pU.addEventListener("readystatechange", (() => {
          if (4 == pU.readyState)
            if (200 == pU.status) {
              const tU = JSON.parse(JSON.parse(pU.responseText).jsonPayload),
                gU = qU(JSON.parse(tU.shaderMaterial), uU || oU.e.LastCreatedScene, FU);
              gU.snippetId = UU, aU(gU)
            } else gU("Unable to load the snippet " + UU)
        })), pU.open("GET", tU + "/" + UU.replace(/#/g, "/")), pU.send()
      }))
    }
    bU.SnippetUrl = "https://snippet.babylonjs.com";
    const iU = vU;
    let sU = !1;

    function GU() {
      sU || (sU = !0, bU.Parse = qU, bU.ParseFromFileAsync = CU, bU.ParseFromSnippetAsync = vU, bU.CreateFromSnippetAsync = iU, (0, LU.f)("BABYLON.ShaderMaterial", bU))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);