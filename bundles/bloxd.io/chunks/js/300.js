export const id = 300;
export const ids = [300];
export const modules = {
  42440: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => AJ,
      g: () => wJ,
      k: () => jJ,
      l: () => IJ,
      p: () => qJ,
      r: () => pJ
    });
    var eJ = cJ(41968),
      sJ = cJ(42035),
      nJ = cJ(38579),
      WJ = cJ(42085),
      PJ = cJ(42449),
      xJ = cJ(42314),
      FJ = cJ(41992),
      iJ = cJ(42308),
      hJ = cJ(38604),
      SJ = cJ(42298),
      RJ = cJ(42295),
      CJ = cJ(42334),
      tJ = cJ(38627);
    const gJ = {
      effect: null,
      subMesh: null
    };
    class pJ extends iJ.c {
      constructor(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(JJ, ZJ, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new nJ.e, this._cachedWorldViewProjectionMatrix = new nJ.e, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = cJ, this._options = {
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
          ...eJ
        }
      }
      get shaderPath() {
        return this._shaderPath
      }
      set shaderPath(JJ) {
        this._shaderPath = JJ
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
      _checkUniform(JJ) {
        -1 === this._options.uniforms.indexOf(JJ) && this._options.uniforms.push(JJ)
      }
      setTexture(JJ, ZJ) {
        return -1 === this._options.samplers.indexOf(JJ) && this._options.samplers.push(JJ), this._textures[JJ] = ZJ, this
      }
      setInternalTexture(JJ, ZJ) {
        return -1 === this._options.samplers.indexOf(JJ) && this._options.samplers.push(JJ), this._internalTextures[JJ] = ZJ, this
      }
      removeTexture(JJ) {
        delete this._textures[JJ]
      }
      setTextureArray(JJ, ZJ) {
        return -1 === this._options.samplers.indexOf(JJ) && this._options.samplers.push(JJ), this._checkUniform(JJ), this._textureArrays[JJ] = ZJ, this
      }
      setExternalTexture(JJ, ZJ) {
        return -1 === this._options.externalTextures.indexOf(JJ) && this._options.externalTextures.push(JJ), this._externalTextures[JJ] = ZJ, this
      }
      setFloat(JJ, ZJ) {
        return this._checkUniform(JJ), this._floats[JJ] = ZJ, this
      }
      setInt(JJ, ZJ) {
        return this._checkUniform(JJ), this._ints[JJ] = ZJ, this
      }
      setUInt(JJ, ZJ) {
        return this._checkUniform(JJ), this._uints[JJ] = ZJ, this
      }
      setFloats(JJ, ZJ) {
        return this._checkUniform(JJ), this._floatsArrays[JJ] = ZJ, this
      }
      setColor3(JJ, ZJ) {
        return this._checkUniform(JJ), this._colors3[JJ] = ZJ, this
      }
      setColor3Array(JJ, ZJ) {
        return this._checkUniform(JJ), this._colors3Arrays[JJ] = ZJ.reduce(((JJ, ZJ) => (JJ.push(ZJ.r, ZJ.g, ZJ.b), JJ)), []), this
      }
      setColor4(JJ, ZJ) {
        return this._checkUniform(JJ), this._colors4[JJ] = ZJ, this
      }
      setColor4Array(JJ, ZJ) {
        return this._checkUniform(JJ), this._colors4Arrays[JJ] = ZJ.reduce(((JJ, ZJ) => (JJ.push(ZJ.r, ZJ.g, ZJ.b, ZJ.a), JJ)), []), this
      }
      setVector2(JJ, ZJ) {
        return this._checkUniform(JJ), this._vectors2[JJ] = ZJ, this
      }
      setVector3(JJ, ZJ) {
        return this._checkUniform(JJ), this._vectors3[JJ] = ZJ, this
      }
      setVector4(JJ, ZJ) {
        return this._checkUniform(JJ), this._vectors4[JJ] = ZJ, this
      }
      setQuaternion(JJ, ZJ) {
        return this._checkUniform(JJ), this._quaternions[JJ] = ZJ, this
      }
      setQuaternionArray(JJ, ZJ) {
        return this._checkUniform(JJ), this._quaternionsArrays[JJ] = ZJ.reduce(((JJ, ZJ) => (ZJ.toArray(JJ, JJ.length), JJ)), []), this
      }
      setMatrix(JJ, ZJ) {
        return this._checkUniform(JJ), this._matrices[JJ] = ZJ, this
      }
      setMatrices(JJ, ZJ) {
        this._checkUniform(JJ);
        const cJ = new Float32Array(16 * ZJ.length);
        for (let eJ = 0; eJ < ZJ.length; eJ++) {
          ZJ[eJ].copyToArray(cJ, 16 * eJ)
        }
        return this._matrixArrays[JJ] = cJ, this
      }
      setMatrix3x3(JJ, ZJ) {
        return this._checkUniform(JJ), this._matrices3x3[JJ] = ZJ, this
      }
      setMatrix2x2(JJ, ZJ) {
        return this._checkUniform(JJ), this._matrices2x2[JJ] = ZJ, this
      }
      setArray2(JJ, ZJ) {
        return this._checkUniform(JJ), this._vectors2Arrays[JJ] = ZJ, this
      }
      setArray3(JJ, ZJ) {
        return this._checkUniform(JJ), this._vectors3Arrays[JJ] = ZJ, this
      }
      setArray4(JJ, ZJ) {
        return this._checkUniform(JJ), this._vectors4Arrays[JJ] = ZJ, this
      }
      setUniformBuffer(JJ, ZJ) {
        return -1 === this._options.uniformBuffers.indexOf(JJ) && this._options.uniformBuffers.push(JJ), this._uniformBuffers[JJ] = ZJ, this
      }
      setTextureSampler(JJ, ZJ) {
        return -1 === this._options.samplerObjects.indexOf(JJ) && this._options.samplerObjects.push(JJ), this._textureSamplers[JJ] = ZJ, this
      }
      setStorageBuffer(JJ, ZJ) {
        return -1 === this._options.storageBuffers.indexOf(JJ) && this._options.storageBuffers.push(JJ), this._storageBuffers[JJ] = ZJ, this
      }
      setDefine(JJ, ZJ) {
        const cJ = JJ.trimEnd() + " ",
          eJ = this.options.defines.findIndex((ZJ => ZJ === JJ || ZJ.startsWith(cJ)));
        return eJ >= 0 && this.options.defines.splice(eJ, 1), ("boolean" !== typeof ZJ || ZJ) && this.options.defines.push(cJ + ZJ), this
      }
      isReadyForSubMesh(JJ, ZJ, cJ) {
        return this.isReady(JJ, cJ, ZJ)
      }
      isReady(JJ, ZJ, cJ) {
        const eJ = cJ && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const JJ = eJ ? cJ._drawWrapper : this._drawWrapper;
          if (JJ.effect && JJ._wasPreviouslyReady && JJ._wasPreviouslyUsingInstances === ZJ) return !0
        }
        const nJ = this.rM(),
          PJ = nJ.TC(),
          FJ = [],
          iJ = [];
        let hJ = null,
          tJ = this._shaderPath,
          pJ = this._options.uniforms,
          qJ = this._options.uniformBuffers,
          jJ = this._options.samplers;
        PJ.getCaps().multiview && nJ.activeCamera && nJ.activeCamera.outputRenderTarget && nJ.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, FJ.push("#define MULTIVIEW"), -1 !== pJ.indexOf("viewProjection") && -1 === pJ.indexOf("viewProjectionR") && pJ.push("viewProjectionR"));
        for (let sJ = 0; sJ < this._options.defines.length; sJ++) {
          const JJ = 0 === this._options.defines[sJ].indexOf("#define") ? this._options.defines[sJ] : `#define ${this._options.defines[sJ]}`;
          FJ.push(JJ)
        }
        for (let sJ = 0; sJ < this._options.attributes.length; sJ++) iJ.push(this._options.attributes[sJ]);
        if (JJ && JJ.isVerticesDataPresent(WJ.j.ColorKind) && (-1 === iJ.indexOf(WJ.j.ColorKind) && iJ.push(WJ.j.ColorKind), FJ.push("#define VERTEXCOLOR")), ZJ && (FJ.push("#define INSTANCES"), (0, RJ.jb)(iJ, this._materialHelperNeedsPreviousMatrices), JJ?.hasThinInstances && (FJ.push("#define THIN_INSTANCES"), JJ && JJ.isVerticesDataPresent(WJ.j.ColorInstanceKind) && (iJ.push(WJ.j.ColorInstanceKind), FJ.push("#define INSTANCESCOLOR")))), JJ && JJ.useBones && JJ.computeBonesUsingShaders && JJ.skeleton) {
          iJ.push(WJ.j.MatricesIndicesKind), iJ.push(WJ.j.MatricesWeightsKind), JJ.numBoneInfluencers > 4 && (iJ.push(WJ.j.MatricesIndicesExtraKind), iJ.push(WJ.j.MatricesWeightsExtraKind));
          const ZJ = JJ.skeleton;
          FJ.push("#define NUM_BONE_INFLUENCERS " + JJ.numBoneInfluencers), hJ = new xJ.e, hJ.addCPUSkinningFallback(0, JJ), ZJ.isUsingTextureForMatrices ? (FJ.push("#define BONETEXTURE"), -1 === pJ.indexOf("boneTextureInfo") && pJ.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (FJ.push("#define BonesPerMesh " + (ZJ.bones.length + 1)), -1 === pJ.indexOf("mBones") && pJ.push("mBones"))
        } else FJ.push("#define NUM_BONE_INFLUENCERS 0");
        let IJ = 0;
        const wJ = JJ ? JJ.morphTargetManager : null;
        if (wJ) {
          const ZJ = -1 !== FJ.indexOf("#define UV1"),
            cJ = -1 !== FJ.indexOf("#define UV2"),
            eJ = -1 !== FJ.indexOf("#define TANGENT"),
            sJ = -1 !== FJ.indexOf("#define NORMAL"),
            nJ = -1 !== FJ.indexOf("#define VERTEXCOLOR");
          IJ = (0, RJ.K)(wJ, FJ, iJ, JJ, !0, sJ, eJ, ZJ, cJ, nJ), wJ.isUsingTextureForTargets && (-1 === pJ.indexOf("morphTargetTextureIndices") && pJ.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), IJ > 0 && (pJ = pJ.slice(), pJ.push("morphTargetInfluences"), pJ.push("morphTargetCount"), pJ.push("morphTargetTextureInfo"), pJ.push("morphTargetTextureIndices"))
        } else FJ.push("#define NUM_MORPH_INFLUENCERS 0");
        if (JJ) {
          const cJ = JJ.bakedVertexAnimationManager;
          cJ && cJ.isEnabled && (FJ.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === pJ.indexOf("bakedVertexAnimationSettings") && pJ.push("bakedVertexAnimationSettings"), -1 === pJ.indexOf("bakedVertexAnimationTextureSizeInverted") && pJ.push("bakedVertexAnimationTextureSizeInverted"), -1 === pJ.indexOf("bakedVertexAnimationTime") && pJ.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), ZJ && iJ.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const sJ in this._textures)
          if (!this._textures[sJ].isReady()) return !1;
        for (const sJ in this._internalTextures)
          if (!this._internalTextures[sJ].isReady) return !1;
        JJ && this.needAlphaTestingForMesh(JJ) && FJ.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, SJ.c)(pJ), (0, SJ.o)(this, nJ, FJ)), nJ.fogEnabled && JJ?.applyFog && nJ.fogMode !== sJ.h.FOGMODE_NONE && (FJ.push("#define FOG"), -1 === pJ.indexOf("view") && pJ.push("view"), -1 === pJ.indexOf("vFogInfos") && pJ.push("vFogInfos"), -1 === pJ.indexOf("vFogColor") && pJ.push("vFogColor")), this._useLogarithmicDepth && (FJ.push("#define LOGARITHMICDEPTH"), -1 === pJ.indexOf("logarithmicDepthConstant") && pJ.push("logarithmicDepthConstant"));
        const LJ = cJ ? cJ.getRenderingMesh() : JJ;
        if (LJ && this.useVertexPulling) {
          const JJ = LJ.geometry;
          JJ && (this._vertexPullingMetadata = (0, CJ.f)(JJ), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((JJ, ZJ) => {
            pJ.push(`vp_${ZJ}_info`)
          }))), FJ.push("#define USE_VERTEX_PULLING");
          const ZJ = LJ.geometry?.getIndexBuffer();
          ZJ && !LJ.isUnIndexed && (FJ.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), ZJ.is32Bits && FJ.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (pJ = pJ.slice(), qJ = qJ.slice(), jJ = jJ.slice(), tJ = this.customShaderNameResolve(this.name, pJ, qJ, jJ, FJ, iJ));
        const AJ = eJ ? cJ._getDrawWrapper(void 0, !0) : this._drawWrapper,
          bJ = AJ?.effect ?? null,
          EJ = AJ?.defines ?? null,
          HJ = FJ.join("\n");
        let aJ = bJ;
        return EJ !== HJ && (aJ = PJ.createEffect(tJ, {
          attributes: iJ,
          uniformsNames: pJ,
          uniformBuffersNames: qJ,
          samplers: jJ,
          defines: HJ,
          fallbacks: hJ,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: IJ
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, PJ), eJ ? cJ.setEffect(aJ, HJ, this._materialContext) : AJ && AJ.setEffect(aJ, HJ), this._onEffectCreatedObservable && (gJ.effect = aJ, gJ.subMesh = cJ ?? JJ?.TE[0] ?? null, this._onEffectCreatedObservable.notifyObservers(gJ))), AJ._wasPreviouslyUsingInstances = !!ZJ, !!aJ?.isReady() && (bJ !== aJ && nJ.resetCachedMaterial(), AJ._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(JJ, ZJ) {
        const cJ = ZJ ?? this.getEffect();
        if (!cJ) return;
        const eJ = this._options.uniforms; - 1 !== eJ.indexOf("world") && cJ.setMatrix("world", JJ);
        const sJ = this.rM(); - 1 !== eJ.indexOf("worldView") && (JJ.multiplyToRef(sJ.getViewMatrix(), this._cachedWorldViewMatrix), cJ.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== eJ.indexOf("worldViewProjection") && (JJ.multiplyToRef(sJ.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), cJ.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== eJ.indexOf("view") && cJ.setMatrix("view", sJ.getViewMatrix())
      }
      bindForSubMesh(JJ, ZJ, cJ) {
        this.bind(JJ, ZJ, cJ._drawWrapperOverride?.effect, cJ)
      }
      bind(JJ, ZJ, cJ, eJ) {
        const sJ = eJ && this._storeEffectOnSubMeshes,
          nJ = cJ ?? (sJ ? eJ.effect : this.getEffect());
        if (!nJ) return;
        const WJ = this.rM();
        this._activeEffect = nJ, this.bindOnlyWorldMatrix(JJ, cJ);
        const PJ = this._options.uniformBuffers;
        let xJ = !1;
        if (nJ && PJ && PJ.length > 0 && WJ.TC().supportsUniformBuffers)
          for (let iJ = 0; iJ < PJ.length; ++iJ) {
            switch (PJ[iJ]) {
              case "Mesh":
                ZJ && (ZJ.getMeshUniformBuffer().bindToEffect(nJ, "Mesh"), ZJ.transferToEffect(JJ));
                break;
              case "Scene":
                (0, RJ.u)(nJ, WJ.getSceneUniformBuffer()), WJ.finalizeSceneUbo(), xJ = !0
            }
          }
        const FJ = ZJ && sJ ? this._mustRebind(WJ, nJ, eJ, ZJ.visibility) : WJ.getCachedMaterial() !== this;
        if (nJ && FJ) {
          let JJ;
          for (JJ in xJ || -1 === this._options.uniforms.indexOf("view") || nJ.setMatrix("view", WJ.getViewMatrix()), xJ || -1 === this._options.uniforms.indexOf("projection") || nJ.setMatrix("projection", WJ.getProjectionMatrix()), xJ || -1 === this._options.uniforms.indexOf("viewProjection") || (nJ.setMatrix("viewProjection", WJ.getTransformMatrix()), this._multiview && nJ.setMatrix("viewProjectionR", WJ._transformMatrixR)), WJ.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && nJ.setVector3("cameraPosition", WJ.activeCamera.globalPosition), (0, RJ.f)(ZJ, nJ), (0, SJ.g)(nJ, this, WJ), this._vertexPullingMetadata && (0, CJ.d)(nJ, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, RJ.s)(sJ ? eJ.materialDefines : nJ.defines, nJ, WJ), ZJ && (0, RJ.h)(WJ, ZJ, nJ), this._textures) nJ.setTexture(JJ, this._textures[JJ]);
          for (JJ in this._internalTextures) nJ._bindTexture(JJ, this._internalTextures[JJ]);
          for (JJ in this._textureArrays) nJ.setTextureArray(JJ, this._textureArrays[JJ]);
          for (JJ in this._ints) nJ.setInt(JJ, this._ints[JJ]);
          for (JJ in this._uints) nJ.setUInt(JJ, this._uints[JJ]);
          for (JJ in this._floats) nJ.setFloat(JJ, this._floats[JJ]);
          for (JJ in this._floatsArrays) nJ.setArray(JJ, this._floatsArrays[JJ]);
          for (JJ in this._colors3) nJ.setColor3(JJ, this._colors3[JJ]);
          for (JJ in this._colors3Arrays) nJ.setArray3(JJ, this._colors3Arrays[JJ]);
          for (JJ in this._colors4) {
            const ZJ = this._colors4[JJ];
            nJ.setFloat4(JJ, ZJ.r, ZJ.g, ZJ.b, ZJ.a)
          }
          for (JJ in this._colors4Arrays) nJ.setArray4(JJ, this._colors4Arrays[JJ]);
          for (JJ in this._vectors2) nJ.setVector2(JJ, this._vectors2[JJ]);
          for (JJ in this._vectors3) nJ.setVector3(JJ, this._vectors3[JJ]);
          for (JJ in this._vectors4) nJ.setVector4(JJ, this._vectors4[JJ]);
          for (JJ in this._quaternions) nJ.setQuaternion(JJ, this._quaternions[JJ]);
          for (JJ in this._matrices) nJ.setMatrix(JJ, this._matrices[JJ]);
          for (JJ in this._matrixArrays) nJ.setMatrices(JJ, this._matrixArrays[JJ]);
          for (JJ in this._matrices3x3) nJ.setMatrix3x3(JJ, this._matrices3x3[JJ]);
          for (JJ in this._matrices2x2) nJ.setMatrix2x2(JJ, this._matrices2x2[JJ]);
          for (JJ in this._vectors2Arrays) nJ.setArray2(JJ, this._vectors2Arrays[JJ]);
          for (JJ in this._vectors3Arrays) nJ.setArray3(JJ, this._vectors3Arrays[JJ]);
          for (JJ in this._vectors4Arrays) nJ.setArray4(JJ, this._vectors4Arrays[JJ]);
          for (JJ in this._quaternionsArrays) nJ.setArray4(JJ, this._quaternionsArrays[JJ]);
          for (JJ in this._uniformBuffers) {
            const ZJ = this._uniformBuffers[JJ].getBuffer();
            ZJ && nJ.bindUniformBuffer(ZJ, JJ)
          }
          const cJ = WJ.TC(),
            PJ = cJ.setExternalTexture;
          if (PJ)
            for (JJ in this._externalTextures) PJ.call(cJ, JJ, this._externalTextures[JJ]);
          const FJ = cJ.setTextureSampler;
          if (FJ)
            for (JJ in this._textureSamplers) FJ.call(cJ, JJ, this._textureSamplers[JJ]);
          const iJ = cJ.setStorageBuffer;
          if (iJ)
            for (JJ in this._storageBuffers) iJ.call(cJ, JJ, this._storageBuffers[JJ])
        }
        if (nJ && ZJ && (FJ || !this.isFrozen)) {
          (0, RJ.t)(ZJ, nJ), ZJ.morphTargetManager && ZJ.morphTargetManager.isUsingTextureForTargets && ZJ.morphTargetManager._bind(nJ);
          const JJ = ZJ.bakedVertexAnimationManager;
          if (JJ && JJ.isEnabled) {
            const JJ = sJ ? eJ._drawWrapper : this._drawWrapper;
            ZJ.bakedVertexAnimationManager?.bind(nJ, !!JJ._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(ZJ, nJ, eJ)
      }
      getActiveTextures() {
        const JJ = super.getActiveTextures();
        for (const ZJ in this._textures) JJ.push(this._textures[ZJ]);
        for (const ZJ in this._textureArrays) {
          const cJ = this._textureArrays[ZJ];
          for (let ZJ = 0; ZJ < cJ.length; ZJ++) JJ.push(cJ[ZJ])
        }
        return JJ
      }
      hasTexture(JJ) {
        if (super.hasTexture(JJ)) return !0;
        for (const cJ in this._textures)
          if (this._textures[cJ] === JJ) return !0;
        const ZJ = JJ.getInternalTexture();
        for (const cJ in this._internalTextures)
          if (this._internalTextures[cJ] === ZJ) return !0;
        for (const cJ in this._textureArrays) {
          const ZJ = this._textureArrays[cJ];
          for (let cJ = 0; cJ < ZJ.length; cJ++)
            if (ZJ[cJ] === JJ) return !0
        }
        return !1
      }
      clone(JJ) {
        const ZJ = eJ.e.Clone((() => new pJ(JJ, this.rM(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        ZJ.name = JJ, ZJ.id = JJ, "object" === typeof ZJ._shaderPath && (ZJ._shaderPath = {
          ...ZJ._shaderPath
        }), this._options = {
          ...this._options
        };
        const cJ = Object.keys(this._options);
        for (const eJ of cJ) {
          const JJ = this._options[eJ];
          Array.isArray(JJ) && (this._options[eJ] = JJ.slice(0))
        }
        this.stencil.copyTo(ZJ.stencil);
        for (const eJ in this._textures) ZJ.setTexture(eJ, this._textures[eJ]);
        for (const eJ in this._internalTextures) ZJ.setInternalTexture(eJ, this._internalTextures[eJ]);
        for (const eJ in this._textureArrays) ZJ.setTextureArray(eJ, this._textureArrays[eJ]);
        for (const eJ in this._externalTextures) ZJ.setExternalTexture(eJ, this._externalTextures[eJ]);
        for (const eJ in this._ints) ZJ.setInt(eJ, this._ints[eJ]);
        for (const eJ in this._uints) ZJ.setUInt(eJ, this._uints[eJ]);
        for (const eJ in this._floats) ZJ.setFloat(eJ, this._floats[eJ]);
        for (const eJ in this._floatsArrays) ZJ.setFloats(eJ, this._floatsArrays[eJ]);
        for (const eJ in this._colors3) ZJ.setColor3(eJ, this._colors3[eJ]);
        for (const eJ in this._colors3Arrays) ZJ._colors3Arrays[eJ] = this._colors3Arrays[eJ];
        for (const eJ in this._colors4) ZJ.setColor4(eJ, this._colors4[eJ]);
        for (const eJ in this._colors4Arrays) ZJ._colors4Arrays[eJ] = this._colors4Arrays[eJ];
        for (const eJ in this._vectors2) ZJ.setVector2(eJ, this._vectors2[eJ]);
        for (const eJ in this._vectors3) ZJ.setVector3(eJ, this._vectors3[eJ]);
        for (const eJ in this._vectors4) ZJ.setVector4(eJ, this._vectors4[eJ]);
        for (const eJ in this._quaternions) ZJ.setQuaternion(eJ, this._quaternions[eJ]);
        for (const eJ in this._quaternionsArrays) ZJ._quaternionsArrays[eJ] = this._quaternionsArrays[eJ];
        for (const eJ in this._matrices) ZJ.setMatrix(eJ, this._matrices[eJ]);
        for (const eJ in this._matrixArrays) ZJ._matrixArrays[eJ] = this._matrixArrays[eJ].slice();
        for (const eJ in this._matrices3x3) ZJ.setMatrix3x3(eJ, this._matrices3x3[eJ]);
        for (const eJ in this._matrices2x2) ZJ.setMatrix2x2(eJ, this._matrices2x2[eJ]);
        for (const eJ in this._vectors2Arrays) ZJ.setArray2(eJ, this._vectors2Arrays[eJ]);
        for (const eJ in this._vectors3Arrays) ZJ.setArray3(eJ, this._vectors3Arrays[eJ]);
        for (const eJ in this._vectors4Arrays) ZJ.setArray4(eJ, this._vectors4Arrays[eJ]);
        for (const eJ in this._uniformBuffers) ZJ.setUniformBuffer(eJ, this._uniformBuffers[eJ]);
        for (const eJ in this._textureSamplers) ZJ.setTextureSampler(eJ, this._textureSamplers[eJ]);
        for (const eJ in this._storageBuffers) ZJ.setStorageBuffer(eJ, this._storageBuffers[eJ]);
        return ZJ
      }
      dispose(JJ, ZJ, cJ) {
        if (ZJ) {
          let JJ;
          for (JJ in this._textures) this._textures[JJ].dispose();
          for (JJ in this._internalTextures) this._internalTextures[JJ].dispose();
          for (JJ in this._textureArrays) {
            const ZJ = this._textureArrays[JJ];
            for (let JJ = 0; JJ < ZJ.length; JJ++) ZJ[JJ].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(JJ, ZJ, cJ)
      }
      serialize() {
        const JJ = eJ.e.Serialize(this);
        let ZJ;
        for (ZJ in JJ.customType = "BABYLON.ShaderMaterial", JJ.uniqueId = this.uniqueId, JJ.options = this._options, JJ.shaderPath = this._shaderPath, JJ.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, JJ.stencil = this.stencil.serialize(), JJ.textures = {}, this._textures) JJ.textures[ZJ] = this._textures[ZJ].serialize();
        for (ZJ in JJ.textureArrays = {}, this._textureArrays) {
          JJ.textureArrays[ZJ] = [];
          const cJ = this._textureArrays[ZJ];
          for (let eJ = 0; eJ < cJ.length; eJ++) JJ.textureArrays[ZJ].push(cJ[eJ].serialize())
        }
        for (ZJ in JJ.ints = {}, this._ints) JJ.ints[ZJ] = this._ints[ZJ];
        for (ZJ in JJ.uints = {}, this._uints) JJ.uints[ZJ] = this._uints[ZJ];
        for (ZJ in JJ.floats = {}, this._floats) JJ.floats[ZJ] = this._floats[ZJ];
        for (ZJ in JJ.floatsArrays = {}, this._floatsArrays) JJ.floatsArrays[ZJ] = this._floatsArrays[ZJ];
        for (ZJ in JJ.colors3 = {}, this._colors3) {
          const cJ = this._colors3[ZJ];
          JJ.colors3[ZJ] = [cJ.r, cJ.g, cJ.b]
        }
        for (ZJ in JJ.colors3Arrays = {}, this._colors3Arrays) JJ.colors3Arrays[ZJ] = this._colors3Arrays[ZJ];
        for (ZJ in JJ.colors4 = {}, this._colors4) {
          const cJ = this._colors4[ZJ];
          JJ.colors4[ZJ] = [cJ.r, cJ.g, cJ.b, cJ.a]
        }
        for (ZJ in JJ.colors4Arrays = {}, this._colors4Arrays) JJ.colors4Arrays[ZJ] = this._colors4Arrays[ZJ];
        for (ZJ in JJ.vectors2 = {}, this._vectors2) {
          const cJ = this._vectors2[ZJ];
          JJ.vectors2[ZJ] = [cJ.x, cJ.y]
        }
        for (ZJ in JJ.vectors3 = {}, this._vectors3) {
          const cJ = this._vectors3[ZJ];
          JJ.vectors3[ZJ] = [cJ.x, cJ.y, cJ.z]
        }
        for (ZJ in JJ.vectors4 = {}, this._vectors4) {
          const cJ = this._vectors4[ZJ];
          JJ.vectors4[ZJ] = [cJ.x, cJ.y, cJ.z, cJ.w]
        }
        for (ZJ in JJ.quaternions = {}, this._quaternions) JJ.quaternions[ZJ] = this._quaternions[ZJ].gsJ();
        for (ZJ in JJ.matrices = {}, this._matrices) JJ.matrices[ZJ] = this._matrices[ZJ].gsJ();
        for (ZJ in JJ.matrixArray = {}, this._matrixArrays) JJ.matrixArray[ZJ] = this._matrixArrays[ZJ];
        for (ZJ in JJ.matrices3x3 = {}, this._matrices3x3) JJ.matrices3x3[ZJ] = this._matrices3x3[ZJ];
        for (ZJ in JJ.matrices2x2 = {}, this._matrices2x2) JJ.matrices2x2[ZJ] = this._matrices2x2[ZJ];
        for (ZJ in JJ.vectors2Arrays = {}, this._vectors2Arrays) JJ.vectors2Arrays[ZJ] = this._vectors2Arrays[ZJ];
        for (ZJ in JJ.vectors3Arrays = {}, this._vectors3Arrays) JJ.vectors3Arrays[ZJ] = this._vectors3Arrays[ZJ];
        for (ZJ in JJ.vectors4Arrays = {}, this._vectors4Arrays) JJ.vectors4Arrays[ZJ] = this._vectors4Arrays[ZJ];
        for (ZJ in JJ.quaternionsArrays = {}, this._quaternionsArrays) JJ.quaternionsArrays[ZJ] = this._quaternionsArrays[ZJ];
        return JJ
      }
    }

    function qJ(JJ, ZJ, cJ) {
      const sJ = eJ.e.Parse((() => new pJ(JJ.name, ZJ, JJ.shaderPath, JJ.options, JJ.storeEffectOnSubMeshes)), JJ, ZJ, cJ);
      let WJ;
      for (WJ in JJ.stencil && sJ.stencil.parse(JJ.stencil, ZJ, cJ), JJ.textures) sJ.setTexture(WJ, PJ.f.Parse(JJ.textures[WJ], ZJ, cJ));
      for (WJ in JJ.textureArrays) {
        const eJ = JJ.textureArrays[WJ],
          nJ = [];
        for (let JJ = 0; JJ < eJ.length; JJ++) nJ.push(PJ.f.Parse(eJ[JJ], ZJ, cJ));
        sJ.setTextureArray(WJ, nJ)
      }
      for (WJ in JJ.ints) sJ.setInt(WJ, JJ.ints[WJ]);
      for (WJ in JJ.uints) sJ.setUInt(WJ, JJ.uints[WJ]);
      for (WJ in JJ.floats) sJ.setFloat(WJ, JJ.floats[WJ]);
      for (WJ in JJ.floatsArrays) sJ.setFloats(WJ, JJ.floatsArrays[WJ]);
      for (WJ in JJ.colors3) {
        const ZJ = JJ.colors3[WJ];
        sJ.setColor3(WJ, {
          r: ZJ[0],
          g: ZJ[1],
          b: ZJ[2]
        })
      }
      for (WJ in JJ.colors3Arrays) {
        const ZJ = JJ.colors3Arrays[WJ].reduce(((JJ, ZJ, cJ) => (cJ % 3 === 0 ? JJ.push([ZJ]) : JJ[JJ.length - 1].push(ZJ), JJ)), []).map((JJ => ({
          r: JJ[0],
          g: JJ[1],
          b: JJ[2]
        })));
        sJ.setColor3Array(WJ, ZJ)
      }
      for (WJ in JJ.colors4) {
        const ZJ = JJ.colors4[WJ];
        sJ.setColor4(WJ, {
          r: ZJ[0],
          g: ZJ[1],
          b: ZJ[2],
          a: ZJ[3]
        })
      }
      for (WJ in JJ.colors4Arrays) {
        const ZJ = JJ.colors4Arrays[WJ].reduce(((JJ, ZJ, cJ) => (cJ % 4 === 0 ? JJ.push([ZJ]) : JJ[JJ.length - 1].push(ZJ), JJ)), []).map((JJ => ({
          r: JJ[0],
          g: JJ[1],
          b: JJ[2],
          a: JJ[3]
        })));
        sJ.setColor4Array(WJ, ZJ)
      }
      for (WJ in JJ.vectors2) {
        const ZJ = JJ.vectors2[WJ];
        sJ.setVector2(WJ, {
          x: ZJ[0],
          y: ZJ[1]
        })
      }
      for (WJ in JJ.vectors3) {
        const ZJ = JJ.vectors3[WJ];
        sJ.setVector3(WJ, {
          x: ZJ[0],
          y: ZJ[1],
          z: ZJ[2]
        })
      }
      for (WJ in JJ.vectors4) {
        const ZJ = JJ.vectors4[WJ];
        sJ.setVector4(WJ, {
          x: ZJ[0],
          y: ZJ[1],
          z: ZJ[2],
          w: ZJ[3]
        })
      }
      for (WJ in JJ.quaternions) sJ.setQuaternion(WJ, nJ.f.FromArray(JJ.quaternions[WJ]));
      for (WJ in JJ.matrices) sJ.setMatrix(WJ, nJ.e.FromArray(JJ.matrices[WJ]));
      const xJ = sJ;
      for (WJ in JJ.matrixArray) xJ._matrixArrays[WJ] = new Float32Array(JJ.matrixArray[WJ]);
      for (WJ in JJ.matrices3x3) sJ.setMatrix3x3(WJ, JJ.matrices3x3[WJ]);
      for (WJ in JJ.matrices2x2) sJ.setMatrix2x2(WJ, JJ.matrices2x2[WJ]);
      for (WJ in JJ.vectors2Arrays) sJ.setArray2(WJ, JJ.vectors2Arrays[WJ]);
      for (WJ in JJ.vectors3Arrays) sJ.setArray3(WJ, JJ.vectors3Arrays[WJ]);
      for (WJ in JJ.vectors4Arrays) sJ.setArray4(WJ, JJ.vectors4Arrays[WJ]);
      for (WJ in JJ.quaternionsArrays) sJ.setArray4(WJ, JJ.quaternionsArrays[WJ]);
      return sJ
    }
    async function jJ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
      return await new Promise(((sJ, nJ) => {
        const WJ = new FJ.b;
        WJ.addEventListener("readystatechange", (() => {
          if (4 == WJ.readyState)
            if (200 == WJ.status) {
              const ZJ = qJ(JSON.parse(WJ.responseText), cJ || hJ.d.LastCreatedScene, eJ);
              JJ && (ZJ.name = JJ), sJ(ZJ)
            } else nJ("Unable to load the ShaderMaterial")
        })), WJ.open("GET", ZJ), WJ.send()
      }))
    }
    async function IJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const eJ = this?.SnippetUrl ?? pJ.SnippetUrl;
      return await new Promise(((sJ, nJ) => {
        const WJ = new FJ.b;
        WJ.addEventListener("readystatechange", (() => {
          if (4 == WJ.readyState)
            if (200 == WJ.status) {
              const eJ = JSON.parse(JSON.parse(WJ.responseText).jsonPayload),
                nJ = qJ(JSON.parse(eJ.shaderMaterial), ZJ || hJ.d.LastCreatedScene, cJ);
              nJ.snippetId = JJ, sJ(nJ)
            } else nJ("Unable to load the snippet " + JJ)
        })), WJ.open("GET", eJ + "/" + JJ.replace(/#/g, "/")), WJ.send()
      }))
    }
    pJ.SnippetUrl = "https://snippet.babylonjs.com";
    const wJ = IJ;
    let LJ = !1;

    function AJ() {
      LJ || (LJ = !0, pJ.Parse = qJ, pJ.ParseFromFileAsync = jJ, pJ.ParseFromSnippetAsync = IJ, pJ.CreateFromSnippetAsync = wJ, (0, tJ.f)("BABYLON.ShaderMaterial", pJ))
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);