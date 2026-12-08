export const id = 334;
export const ids = [334];
export const modules = {
  45017: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => TP,
      f: () => nP,
      i: () => HP,
      m: () => ZP,
      q: () => LP,
      s: () => xP
    });
    var AP = RP(44574),
      fP = RP(44646),
      sP = RP(40968),
      SP = RP(44680),
      GP = RP(45023),
      lP = RP(44902),
      wP = RP(44597),
      IP = RP(44897),
      gP = RP(40988),
      jP = RP(44884),
      vP = RP(44875),
      yP = RP(44919),
      zP = RP(41014);
    const pP = {
      effect: null,
      subMesh: null
    };
    class xP extends IP.c {
      constructor(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(PP, JP, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new sP.d, this._cachedWorldViewProjectionMatrix = new sP.d, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = RP, this._options = {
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
          ...AP
        }
      }
      get shaderPath() {
        return this._shaderPath
      }
      set shaderPath(PP) {
        this._shaderPath = PP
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
      _checkUniform(PP) {
        -1 === this._options.uniforms.indexOf(PP) && this._options.uniforms.push(PP)
      }
      setTexture(PP, JP) {
        return -1 === this._options.samplers.indexOf(PP) && this._options.samplers.push(PP), this._textures[PP] = JP, this
      }
      setInternalTexture(PP, JP) {
        return -1 === this._options.samplers.indexOf(PP) && this._options.samplers.push(PP), this._internalTextures[PP] = JP, this
      }
      removeTexture(PP) {
        delete this._textures[PP]
      }
      setTextureArray(PP, JP) {
        return -1 === this._options.samplers.indexOf(PP) && this._options.samplers.push(PP), this._checkUniform(PP), this._textureArrays[PP] = JP, this
      }
      setExternalTexture(PP, JP) {
        return -1 === this._options.externalTextures.indexOf(PP) && this._options.externalTextures.push(PP), this._externalTextures[PP] = JP, this
      }
      setFloat(PP, JP) {
        return this._checkUniform(PP), this._floats[PP] = JP, this
      }
      setInt(PP, JP) {
        return this._checkUniform(PP), this._ints[PP] = JP, this
      }
      setUInt(PP, JP) {
        return this._checkUniform(PP), this._uints[PP] = JP, this
      }
      setFloats(PP, JP) {
        return this._checkUniform(PP), this._floatsArrays[PP] = JP, this
      }
      setColor3(PP, JP) {
        return this._checkUniform(PP), this._colors3[PP] = JP, this
      }
      setColor3Array(PP, JP) {
        return this._checkUniform(PP), this._colors3Arrays[PP] = JP.reduce(((PP, JP) => (PP.push(JP.r, JP.g, JP.b), PP)), []), this
      }
      setColor4(PP, JP) {
        return this._checkUniform(PP), this._colors4[PP] = JP, this
      }
      setColor4Array(PP, JP) {
        return this._checkUniform(PP), this._colors4Arrays[PP] = JP.reduce(((PP, JP) => (PP.push(JP.r, JP.g, JP.b, JP.a), PP)), []), this
      }
      setVector2(PP, JP) {
        return this._checkUniform(PP), this._vectors2[PP] = JP, this
      }
      setVector3(PP, JP) {
        return this._checkUniform(PP), this._vectors3[PP] = JP, this
      }
      setVector4(PP, JP) {
        return this._checkUniform(PP), this._vectors4[PP] = JP, this
      }
      setQuaternion(PP, JP) {
        return this._checkUniform(PP), this._quaternions[PP] = JP, this
      }
      setQuaternionArray(PP, JP) {
        return this._checkUniform(PP), this._quaternionsArrays[PP] = JP.reduce(((PP, JP) => (JP.toArray(PP, PP.length), PP)), []), this
      }
      setMatrix(PP, JP) {
        return this._checkUniform(PP), this._matrices[PP] = JP, this
      }
      setMatrices(PP, JP) {
        this._checkUniform(PP);
        const RP = new Float32Array(16 * JP.length);
        for (let AP = 0; AP < JP.length; AP++) {
          JP[AP].copyToArray(RP, 16 * AP)
        }
        return this._matrixArrays[PP] = RP, this
      }
      setMatrix3x3(PP, JP) {
        return this._checkUniform(PP), this._matrices3x3[PP] = JP, this
      }
      setMatrix2x2(PP, JP) {
        return this._checkUniform(PP), this._matrices2x2[PP] = JP, this
      }
      setArray2(PP, JP) {
        return this._checkUniform(PP), this._vectors2Arrays[PP] = JP, this
      }
      setArray3(PP, JP) {
        return this._checkUniform(PP), this._vectors3Arrays[PP] = JP, this
      }
      setArray4(PP, JP) {
        return this._checkUniform(PP), this._vectors4Arrays[PP] = JP, this
      }
      setUniformBuffer(PP, JP) {
        return -1 === this._options.uniformBuffers.indexOf(PP) && this._options.uniformBuffers.push(PP), this._uniformBuffers[PP] = JP, this
      }
      setTextureSampler(PP, JP) {
        return -1 === this._options.samplerObjects.indexOf(PP) && this._options.samplerObjects.push(PP), this._textureSamplers[PP] = JP, this
      }
      setStorageBuffer(PP, JP) {
        return -1 === this._options.storageBuffers.indexOf(PP) && this._options.storageBuffers.push(PP), this._storageBuffers[PP] = JP, this
      }
      setDefine(PP, JP) {
        const RP = PP.trimEnd() + " ",
          AP = this.options.defines.findIndex((JP => JP === PP || JP.startsWith(RP)));
        return AP >= 0 && this.options.defines.splice(AP, 1), ("boolean" !== typeof JP || JP) && this.options.defines.push(RP + JP), this
      }
      isReadyForSubMesh(PP, JP, RP) {
        return this.isReady(PP, RP, JP)
      }
      isReady(PP, JP, RP) {
        const AP = RP && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const PP = AP ? RP._drawWrapper : this._drawWrapper;
          if (PP.effect && PP._wasPreviouslyReady && PP._wasPreviouslyUsingInstances === JP) return !0
        }
        const sP = this.YM(),
          GP = sP.Ky(),
          wP = [],
          IP = [];
        let gP = null,
          zP = this._shaderPath,
          xP = this._options.uniforms,
          LP = this._options.uniformBuffers,
          HP = this._options.samplers;
        GP.getCaps().multiview && sP.activeCamera && sP.activeCamera.outputRenderTarget && sP.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, wP.push("#define MULTIVIEW"), -1 !== xP.indexOf("viewProjection") && -1 === xP.indexOf("viewProjectionR") && xP.push("viewProjectionR"));
        for (let fP = 0; fP < this._options.defines.length; fP++) {
          const PP = 0 === this._options.defines[fP].indexOf("#define") ? this._options.defines[fP] : `#define ${this._options.defines[fP]}`;
          wP.push(PP)
        }
        for (let fP = 0; fP < this._options.attributes.length; fP++) IP.push(this._options.attributes[fP]);
        if (PP && PP.isVerticesDataPresent(SP.k.ColorKind) && (-1 === IP.indexOf(SP.k.ColorKind) && IP.push(SP.k.ColorKind), wP.push("#define VERTEXCOLOR")), JP && (wP.push("#define INSTANCES"), (0, vP.ib)(IP, this._materialHelperNeedsPreviousMatrices), PP?.hasThinInstances && (wP.push("#define THIN_INSTANCES"), PP && PP.isVerticesDataPresent(SP.k.ColorInstanceKind) && (IP.push(SP.k.ColorInstanceKind), wP.push("#define INSTANCESCOLOR")))), PP && PP.useBones && PP.computeBonesUsingShaders && PP.skeleton) {
          IP.push(SP.k.MatricesIndicesKind), IP.push(SP.k.MatricesWeightsKind), PP.numBoneInfluencers > 4 && (IP.push(SP.k.MatricesIndicesExtraKind), IP.push(SP.k.MatricesWeightsExtraKind));
          const JP = PP.skeleton;
          wP.push("#define NUM_BONE_INFLUENCERS " + PP.numBoneInfluencers), gP = new lP.c, gP.addCPUSkinningFallback(0, PP), JP.isUsingTextureForMatrices ? (wP.push("#define BONETEXTURE"), -1 === xP.indexOf("boneTextureInfo") && xP.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (wP.push("#define BonesPerMesh " + (JP.bones.length + 1)), -1 === xP.indexOf("mBones") && xP.push("mBones"))
        } else wP.push("#define NUM_BONE_INFLUENCERS 0");
        let ZP = 0;
        const nP = PP ? PP.morphTargetManager : null;
        if (nP) {
          const JP = -1 !== wP.indexOf("#define UV1"),
            RP = -1 !== wP.indexOf("#define UV2"),
            AP = -1 !== wP.indexOf("#define TANGENT"),
            fP = -1 !== wP.indexOf("#define NORMAL"),
            sP = -1 !== wP.indexOf("#define VERTEXCOLOR");
          ZP = (0, vP.L)(nP, wP, IP, PP, !0, fP, AP, JP, RP, sP), nP.isUsingTextureForTargets && (-1 === xP.indexOf("morphTargetTextureIndices") && xP.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), ZP > 0 && (xP = xP.slice(), xP.push("morphTargetInfluences"), xP.push("morphTargetCount"), xP.push("morphTargetTextureInfo"), xP.push("morphTargetTextureIndices"))
        } else wP.push("#define NUM_MORPH_INFLUENCERS 0");
        if (PP) {
          const RP = PP.bakedVertexAnimationManager;
          RP && RP.isEnabled && (wP.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === xP.indexOf("bakedVertexAnimationSettings") && xP.push("bakedVertexAnimationSettings"), -1 === xP.indexOf("bakedVertexAnimationTextureSizeInverted") && xP.push("bakedVertexAnimationTextureSizeInverted"), -1 === xP.indexOf("bakedVertexAnimationTime") && xP.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), JP && IP.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const fP in this._textures)
          if (!this._textures[fP].isReady()) return !1;
        for (const fP in this._internalTextures)
          if (!this._internalTextures[fP].isReady) return !1;
        PP && this.needAlphaTestingForMesh(PP) && wP.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, jP.e)(xP), (0, jP.m)(this, sP, wP)), sP.fogEnabled && PP?.applyFog && sP.fogMode !== fP.f.FOGMODE_NONE && (wP.push("#define FOG"), -1 === xP.indexOf("view") && xP.push("view"), -1 === xP.indexOf("vFogInfos") && xP.push("vFogInfos"), -1 === xP.indexOf("vFogColor") && xP.push("vFogColor")), this._useLogarithmicDepth && (wP.push("#define LOGARITHMICDEPTH"), -1 === xP.indexOf("logarithmicDepthConstant") && xP.push("logarithmicDepthConstant"));
        const DP = RP ? RP.getRenderingMesh() : PP;
        if (DP && this.useVertexPulling) {
          const PP = DP.geometry;
          PP && (this._vertexPullingMetadata = (0, yP.e)(PP), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((PP, JP) => {
            xP.push(`vp_${JP}_info`)
          }))), wP.push("#define USE_VERTEX_PULLING");
          const JP = DP.geometry?.getIndexBuffer();
          JP && !DP.isUnIndexed && (wP.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), JP.is32Bits && wP.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (xP = xP.slice(), LP = LP.slice(), HP = HP.slice(), zP = this.customShaderNameResolve(this.name, xP, LP, HP, wP, IP));
        const TP = AP ? RP._getDrawWrapper(void 0, !0) : this._drawWrapper,
          hP = TP?.effect ?? null,
          aP = TP?.defines ?? null,
          YP = wP.join("\n");
        let iP = hP;
        return aP !== YP && (iP = GP.createEffect(zP, {
          attributes: IP,
          uniformsNames: xP,
          uniformBuffersNames: LP,
          samplers: HP,
          defines: YP,
          fallbacks: gP,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: ZP
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, GP), AP ? RP.setEffect(iP, YP, this._materialContext) : TP && TP.setEffect(iP, YP), this._onEffectCreatedObservable && (pP.effect = iP, pP.subMesh = RP ?? PP?.wW[0] ?? null, this._onEffectCreatedObservable.notifyObservers(pP))), TP._wasPreviouslyUsingInstances = !!JP, !!iP?.isReady() && (hP !== iP && sP.resetCachedMaterial(), TP._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(PP, JP) {
        const RP = JP ?? this.getEffect();
        if (!RP) return;
        const AP = this._options.uniforms; - 1 !== AP.indexOf("world") && RP.setMatrix("world", PP);
        const fP = this.YM(); - 1 !== AP.indexOf("worldView") && (PP.multiplyToRef(fP.getViewMatrix(), this._cachedWorldViewMatrix), RP.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== AP.indexOf("worldViewProjection") && (PP.multiplyToRef(fP.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), RP.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== AP.indexOf("view") && RP.setMatrix("view", fP.getViewMatrix())
      }
      bindForSubMesh(PP, JP, RP) {
        this.bind(PP, JP, RP._drawWrapperOverride?.effect, RP)
      }
      bind(PP, JP, RP, AP) {
        const fP = AP && this._storeEffectOnSubMeshes,
          sP = RP ?? (fP ? AP.effect : this.getEffect());
        if (!sP) return;
        const SP = this.YM();
        this._activeEffect = sP, this.bindOnlyWorldMatrix(PP, RP);
        const GP = this._options.uniformBuffers;
        let lP = !1;
        if (sP && GP && GP.length > 0 && SP.Ky().supportsUniformBuffers)
          for (let IP = 0; IP < GP.length; ++IP) {
            switch (GP[IP]) {
              case "Mesh":
                JP && (JP.getMeshUniformBuffer().bindToEffect(sP, "Mesh"), JP.transferToEffect(PP));
                break;
              case "Scene":
                (0, vP.u)(sP, SP.getSceneUniformBuffer()), SP.finalizeSceneUbo(), lP = !0
            }
          }
        const wP = JP && fP ? this._mustRebind(SP, sP, AP, JP.visibility) : SP.getCachedMaterial() !== this;
        if (sP && wP) {
          let PP;
          for (PP in lP || -1 === this._options.uniforms.indexOf("view") || sP.setMatrix("view", SP.getViewMatrix()), lP || -1 === this._options.uniforms.indexOf("projection") || sP.setMatrix("projection", SP.getProjectionMatrix()), lP || -1 === this._options.uniforms.indexOf("viewProjection") || (sP.setMatrix("viewProjection", SP.getTransformMatrix()), this._multiview && sP.setMatrix("viewProjectionR", SP._transformMatrixR)), SP.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && sP.setVector3("cameraPosition", SP.activeCamera.globalPosition), (0, vP.d)(JP, sP), (0, jP.g)(sP, this, SP), this._vertexPullingMetadata && (0, yP.c)(sP, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, vP.s)(fP ? AP.materialDefines : sP.defines, sP, SP), JP && (0, vP.e)(SP, JP, sP), this._textures) sP.setTexture(PP, this._textures[PP]);
          for (PP in this._internalTextures) sP._bindTexture(PP, this._internalTextures[PP]);
          for (PP in this._textureArrays) sP.setTextureArray(PP, this._textureArrays[PP]);
          for (PP in this._ints) sP.setInt(PP, this._ints[PP]);
          for (PP in this._uints) sP.setUInt(PP, this._uints[PP]);
          for (PP in this._floats) sP.setFloat(PP, this._floats[PP]);
          for (PP in this._floatsArrays) sP.setArray(PP, this._floatsArrays[PP]);
          for (PP in this._colors3) sP.setColor3(PP, this._colors3[PP]);
          for (PP in this._colors3Arrays) sP.setArray3(PP, this._colors3Arrays[PP]);
          for (PP in this._colors4) {
            const JP = this._colors4[PP];
            sP.setFloat4(PP, JP.r, JP.g, JP.b, JP.a)
          }
          for (PP in this._colors4Arrays) sP.setArray4(PP, this._colors4Arrays[PP]);
          for (PP in this._vectors2) sP.setVector2(PP, this._vectors2[PP]);
          for (PP in this._vectors3) sP.setVector3(PP, this._vectors3[PP]);
          for (PP in this._vectors4) sP.setVector4(PP, this._vectors4[PP]);
          for (PP in this._quaternions) sP.setQuaternion(PP, this._quaternions[PP]);
          for (PP in this._matrices) sP.setMatrix(PP, this._matrices[PP]);
          for (PP in this._matrixArrays) sP.setMatrices(PP, this._matrixArrays[PP]);
          for (PP in this._matrices3x3) sP.setMatrix3x3(PP, this._matrices3x3[PP]);
          for (PP in this._matrices2x2) sP.setMatrix2x2(PP, this._matrices2x2[PP]);
          for (PP in this._vectors2Arrays) sP.setArray2(PP, this._vectors2Arrays[PP]);
          for (PP in this._vectors3Arrays) sP.setArray3(PP, this._vectors3Arrays[PP]);
          for (PP in this._vectors4Arrays) sP.setArray4(PP, this._vectors4Arrays[PP]);
          for (PP in this._quaternionsArrays) sP.setArray4(PP, this._quaternionsArrays[PP]);
          for (PP in this._uniformBuffers) {
            const JP = this._uniformBuffers[PP].getBuffer();
            JP && sP.bindUniformBuffer(JP, PP)
          }
          const RP = SP.Ky(),
            GP = RP.setExternalTexture;
          if (GP)
            for (PP in this._externalTextures) GP.call(RP, PP, this._externalTextures[PP]);
          const wP = RP.setTextureSampler;
          if (wP)
            for (PP in this._textureSamplers) wP.call(RP, PP, this._textureSamplers[PP]);
          const IP = RP.setStorageBuffer;
          if (IP)
            for (PP in this._storageBuffers) IP.call(RP, PP, this._storageBuffers[PP])
        }
        if (sP && JP && (wP || !this.isFrozen)) {
          (0, vP.t)(JP, sP), JP.morphTargetManager && JP.morphTargetManager.isUsingTextureForTargets && JP.morphTargetManager._bind(sP);
          const PP = JP.bakedVertexAnimationManager;
          if (PP && PP.isEnabled) {
            const PP = fP ? AP._drawWrapper : this._drawWrapper;
            JP.bakedVertexAnimationManager?.bind(sP, !!PP._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(JP, sP, AP)
      }
      getActiveTextures() {
        const PP = super.getActiveTextures();
        for (const JP in this._textures) PP.push(this._textures[JP]);
        for (const JP in this._textureArrays) {
          const RP = this._textureArrays[JP];
          for (let JP = 0; JP < RP.length; JP++) PP.push(RP[JP])
        }
        return PP
      }
      hasTexture(PP) {
        if (super.hasTexture(PP)) return !0;
        for (const RP in this._textures)
          if (this._textures[RP] === PP) return !0;
        const JP = PP.getInternalTexture();
        for (const RP in this._internalTextures)
          if (this._internalTextures[RP] === JP) return !0;
        for (const RP in this._textureArrays) {
          const JP = this._textureArrays[RP];
          for (let RP = 0; RP < JP.length; RP++)
            if (JP[RP] === PP) return !0
        }
        return !1
      }
      clone(PP) {
        const JP = AP.d.Clone((() => new xP(PP, this.YM(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        JP.name = PP, JP.id = PP, "object" === typeof JP._shaderPath && (JP._shaderPath = {
          ...JP._shaderPath
        }), this._options = {
          ...this._options
        };
        const RP = Object.keys(this._options);
        for (const AP of RP) {
          const PP = this._options[AP];
          Array.isArray(PP) && (this._options[AP] = PP.slice(0))
        }
        this.stencil.copyTo(JP.stencil);
        for (const AP in this._textures) JP.setTexture(AP, this._textures[AP]);
        for (const AP in this._internalTextures) JP.setInternalTexture(AP, this._internalTextures[AP]);
        for (const AP in this._textureArrays) JP.setTextureArray(AP, this._textureArrays[AP]);
        for (const AP in this._externalTextures) JP.setExternalTexture(AP, this._externalTextures[AP]);
        for (const AP in this._ints) JP.setInt(AP, this._ints[AP]);
        for (const AP in this._uints) JP.setUInt(AP, this._uints[AP]);
        for (const AP in this._floats) JP.setFloat(AP, this._floats[AP]);
        for (const AP in this._floatsArrays) JP.setFloats(AP, this._floatsArrays[AP]);
        for (const AP in this._colors3) JP.setColor3(AP, this._colors3[AP]);
        for (const AP in this._colors3Arrays) JP._colors3Arrays[AP] = this._colors3Arrays[AP];
        for (const AP in this._colors4) JP.setColor4(AP, this._colors4[AP]);
        for (const AP in this._colors4Arrays) JP._colors4Arrays[AP] = this._colors4Arrays[AP];
        for (const AP in this._vectors2) JP.setVector2(AP, this._vectors2[AP]);
        for (const AP in this._vectors3) JP.setVector3(AP, this._vectors3[AP]);
        for (const AP in this._vectors4) JP.setVector4(AP, this._vectors4[AP]);
        for (const AP in this._quaternions) JP.setQuaternion(AP, this._quaternions[AP]);
        for (const AP in this._quaternionsArrays) JP._quaternionsArrays[AP] = this._quaternionsArrays[AP];
        for (const AP in this._matrices) JP.setMatrix(AP, this._matrices[AP]);
        for (const AP in this._matrixArrays) JP._matrixArrays[AP] = this._matrixArrays[AP].slice();
        for (const AP in this._matrices3x3) JP.setMatrix3x3(AP, this._matrices3x3[AP]);
        for (const AP in this._matrices2x2) JP.setMatrix2x2(AP, this._matrices2x2[AP]);
        for (const AP in this._vectors2Arrays) JP.setArray2(AP, this._vectors2Arrays[AP]);
        for (const AP in this._vectors3Arrays) JP.setArray3(AP, this._vectors3Arrays[AP]);
        for (const AP in this._vectors4Arrays) JP.setArray4(AP, this._vectors4Arrays[AP]);
        for (const AP in this._uniformBuffers) JP.setUniformBuffer(AP, this._uniformBuffers[AP]);
        for (const AP in this._textureSamplers) JP.setTextureSampler(AP, this._textureSamplers[AP]);
        for (const AP in this._storageBuffers) JP.setStorageBuffer(AP, this._storageBuffers[AP]);
        return JP
      }
      dispose(PP, JP, RP) {
        if (JP) {
          let PP;
          for (PP in this._textures) this._textures[PP].dispose();
          for (PP in this._internalTextures) this._internalTextures[PP].dispose();
          for (PP in this._textureArrays) {
            const JP = this._textureArrays[PP];
            for (let PP = 0; PP < JP.length; PP++) JP[PP].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(PP, JP, RP)
      }
      serialize() {
        const PP = AP.d.Serialize(this);
        let JP;
        for (JP in PP.customType = "BABYLON.ShaderMaterial", PP.uniqueId = this.uniqueId, PP.options = this._options, PP.shaderPath = this._shaderPath, PP.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, PP.stencil = this.stencil.serialize(), PP.textures = {}, this._textures) PP.textures[JP] = this._textures[JP].serialize();
        for (JP in PP.textureArrays = {}, this._textureArrays) {
          PP.textureArrays[JP] = [];
          const RP = this._textureArrays[JP];
          for (let AP = 0; AP < RP.length; AP++) PP.textureArrays[JP].push(RP[AP].serialize())
        }
        for (JP in PP.ints = {}, this._ints) PP.ints[JP] = this._ints[JP];
        for (JP in PP.uints = {}, this._uints) PP.uints[JP] = this._uints[JP];
        for (JP in PP.floats = {}, this._floats) PP.floats[JP] = this._floats[JP];
        for (JP in PP.floatsArrays = {}, this._floatsArrays) PP.floatsArrays[JP] = this._floatsArrays[JP];
        for (JP in PP.colors3 = {}, this._colors3) {
          const RP = this._colors3[JP];
          PP.colors3[JP] = [RP.r, RP.g, RP.b]
        }
        for (JP in PP.colors3Arrays = {}, this._colors3Arrays) PP.colors3Arrays[JP] = this._colors3Arrays[JP];
        for (JP in PP.colors4 = {}, this._colors4) {
          const RP = this._colors4[JP];
          PP.colors4[JP] = [RP.r, RP.g, RP.b, RP.a]
        }
        for (JP in PP.colors4Arrays = {}, this._colors4Arrays) PP.colors4Arrays[JP] = this._colors4Arrays[JP];
        for (JP in PP.vectors2 = {}, this._vectors2) {
          const RP = this._vectors2[JP];
          PP.vectors2[JP] = [RP.x, RP.y]
        }
        for (JP in PP.vectors3 = {}, this._vectors3) {
          const RP = this._vectors3[JP];
          PP.vectors3[JP] = [RP.x, RP.y, RP.z]
        }
        for (JP in PP.vectors4 = {}, this._vectors4) {
          const RP = this._vectors4[JP];
          PP.vectors4[JP] = [RP.x, RP.y, RP.z, RP.w]
        }
        for (JP in PP.quaternions = {}, this._quaternions) PP.quaternions[JP] = this._quaternions[JP].sGP();
        for (JP in PP.matrices = {}, this._matrices) PP.matrices[JP] = this._matrices[JP].sGP();
        for (JP in PP.matrixArray = {}, this._matrixArrays) PP.matrixArray[JP] = this._matrixArrays[JP];
        for (JP in PP.matrices3x3 = {}, this._matrices3x3) PP.matrices3x3[JP] = this._matrices3x3[JP];
        for (JP in PP.matrices2x2 = {}, this._matrices2x2) PP.matrices2x2[JP] = this._matrices2x2[JP];
        for (JP in PP.vectors2Arrays = {}, this._vectors2Arrays) PP.vectors2Arrays[JP] = this._vectors2Arrays[JP];
        for (JP in PP.vectors3Arrays = {}, this._vectors3Arrays) PP.vectors3Arrays[JP] = this._vectors3Arrays[JP];
        for (JP in PP.vectors4Arrays = {}, this._vectors4Arrays) PP.vectors4Arrays[JP] = this._vectors4Arrays[JP];
        for (JP in PP.quaternionsArrays = {}, this._quaternionsArrays) PP.quaternionsArrays[JP] = this._quaternionsArrays[JP];
        return PP
      }
    }

    function LP(PP, JP, RP) {
      const fP = AP.d.Parse((() => new xP(PP.name, JP, PP.shaderPath, PP.options, PP.storeEffectOnSubMeshes)), PP, JP, RP);
      let SP;
      for (SP in PP.stencil && fP.stencil.parse(PP.stencil, JP, RP), PP.textures) fP.setTexture(SP, GP.h.Parse(PP.textures[SP], JP, RP));
      for (SP in PP.textureArrays) {
        const AP = PP.textureArrays[SP],
          sP = [];
        for (let PP = 0; PP < AP.length; PP++) sP.push(GP.h.Parse(AP[PP], JP, RP));
        fP.setTextureArray(SP, sP)
      }
      for (SP in PP.ints) fP.setInt(SP, PP.ints[SP]);
      for (SP in PP.uints) fP.setUInt(SP, PP.uints[SP]);
      for (SP in PP.floats) fP.setFloat(SP, PP.floats[SP]);
      for (SP in PP.floatsArrays) fP.setFloats(SP, PP.floatsArrays[SP]);
      for (SP in PP.colors3) {
        const JP = PP.colors3[SP];
        fP.setColor3(SP, {
          r: JP[0],
          g: JP[1],
          b: JP[2]
        })
      }
      for (SP in PP.colors3Arrays) {
        const JP = PP.colors3Arrays[SP].reduce(((PP, JP, RP) => (RP % 3 === 0 ? PP.push([JP]) : PP[PP.length - 1].push(JP), PP)), []).map((PP => ({
          r: PP[0],
          g: PP[1],
          b: PP[2]
        })));
        fP.setColor3Array(SP, JP)
      }
      for (SP in PP.colors4) {
        const JP = PP.colors4[SP];
        fP.setColor4(SP, {
          r: JP[0],
          g: JP[1],
          b: JP[2],
          a: JP[3]
        })
      }
      for (SP in PP.colors4Arrays) {
        const JP = PP.colors4Arrays[SP].reduce(((PP, JP, RP) => (RP % 4 === 0 ? PP.push([JP]) : PP[PP.length - 1].push(JP), PP)), []).map((PP => ({
          r: PP[0],
          g: PP[1],
          b: PP[2],
          a: PP[3]
        })));
        fP.setColor4Array(SP, JP)
      }
      for (SP in PP.vectors2) {
        const JP = PP.vectors2[SP];
        fP.setVector2(SP, {
          x: JP[0],
          y: JP[1]
        })
      }
      for (SP in PP.vectors3) {
        const JP = PP.vectors3[SP];
        fP.setVector3(SP, {
          x: JP[0],
          y: JP[1],
          z: JP[2]
        })
      }
      for (SP in PP.vectors4) {
        const JP = PP.vectors4[SP];
        fP.setVector4(SP, {
          x: JP[0],
          y: JP[1],
          z: JP[2],
          w: JP[3]
        })
      }
      for (SP in PP.quaternions) fP.setQuaternion(SP, sP.g.FromArray(PP.quaternions[SP]));
      for (SP in PP.matrices) fP.setMatrix(SP, sP.d.FromArray(PP.matrices[SP]));
      const lP = fP;
      for (SP in PP.matrixArray) lP._matrixArrays[SP] = new Float32Array(PP.matrixArray[SP]);
      for (SP in PP.matrices3x3) fP.setMatrix3x3(SP, PP.matrices3x3[SP]);
      for (SP in PP.matrices2x2) fP.setMatrix2x2(SP, PP.matrices2x2[SP]);
      for (SP in PP.vectors2Arrays) fP.setArray2(SP, PP.vectors2Arrays[SP]);
      for (SP in PP.vectors3Arrays) fP.setArray3(SP, PP.vectors3Arrays[SP]);
      for (SP in PP.vectors4Arrays) fP.setArray4(SP, PP.vectors4Arrays[SP]);
      for (SP in PP.quaternionsArrays) fP.setArray4(SP, PP.quaternionsArrays[SP]);
      return fP
    }
    async function HP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
      return await new Promise(((fP, sP) => {
        const SP = new wP.e;
        SP.addEventListener("readystatechange", (() => {
          if (4 == SP.readyState)
            if (200 == SP.status) {
              const JP = LP(JSON.parse(SP.responseText), RP || gP.b.LastCreatedScene, AP);
              PP && (JP.name = PP), fP(JP)
            } else sP("Unable to load the ShaderMaterial")
        })), SP.open("GET", JP), SP.send()
      }))
    }
    async function ZP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const AP = this?.SnippetUrl ?? xP.SnippetUrl;
      return await new Promise(((fP, sP) => {
        const SP = new wP.e;
        SP.addEventListener("readystatechange", (() => {
          if (4 == SP.readyState)
            if (200 == SP.status) {
              const AP = JSON.parse(JSON.parse(SP.responseText).jsonPayload),
                sP = LP(JSON.parse(AP.shaderMaterial), JP || gP.b.LastCreatedScene, RP);
              sP.snippetId = PP, fP(sP)
            } else sP("Unable to load the snippet " + PP)
        })), SP.open("GET", AP + "/" + PP.replace(/#/g, "/")), SP.send()
      }))
    }
    xP.SnippetUrl = "https://snippet.babylonjs.com";
    const nP = ZP;
    let DP = !1;

    function TP() {
      DP || (DP = !0, xP.Parse = LP, xP.ParseFromFileAsync = HP, xP.ParseFromSnippetAsync = ZP, xP.CreateFromSnippetAsync = nP, (0, zP.f)("BABYLON.ShaderMaterial", xP))
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);