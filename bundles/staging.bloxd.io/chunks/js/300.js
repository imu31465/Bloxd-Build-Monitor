export const id = 300;
export const ids = [300];
export const modules = {
  42445: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => zX,
      f: () => jX,
      g: () => TX,
      k: () => uX,
      o: () => QX,
      r: () => bX
    });
    var fX = CX(41994),
      aX = CX(42062),
      nX = CX(38547),
      AX = CX(42111),
      oX = CX(42447),
      iX = CX(42322),
      LX = CX(42025),
      cX = CX(42316),
      dX = CX(38574),
      hX = CX(42302),
      PX = CX(42297),
      GX = CX(42339),
      NX = CX(38593);
    const eX = {
      effect: null,
      subMesh: null
    };
    class bX extends cX.d {
      constructor(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(XX, RX, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new nX.b, this._cachedWorldViewProjectionMatrix = new nX.b, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = CX, this._options = {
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
          ...fX
        }
      }
      get shaderPath() {
        return this._shaderPath
      }
      set shaderPath(XX) {
        this._shaderPath = XX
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
      _checkUniform(XX) {
        -1 === this._options.uniforms.indexOf(XX) && this._options.uniforms.push(XX)
      }
      setTexture(XX, RX) {
        return -1 === this._options.samplers.indexOf(XX) && this._options.samplers.push(XX), this._textures[XX] = RX, this
      }
      setInternalTexture(XX, RX) {
        return -1 === this._options.samplers.indexOf(XX) && this._options.samplers.push(XX), this._internalTextures[XX] = RX, this
      }
      removeTexture(XX) {
        delete this._textures[XX]
      }
      setTextureArray(XX, RX) {
        return -1 === this._options.samplers.indexOf(XX) && this._options.samplers.push(XX), this._checkUniform(XX), this._textureArrays[XX] = RX, this
      }
      setExternalTexture(XX, RX) {
        return -1 === this._options.externalTextures.indexOf(XX) && this._options.externalTextures.push(XX), this._externalTextures[XX] = RX, this
      }
      setFloat(XX, RX) {
        return this._checkUniform(XX), this._floats[XX] = RX, this
      }
      setInt(XX, RX) {
        return this._checkUniform(XX), this._ints[XX] = RX, this
      }
      setUInt(XX, RX) {
        return this._checkUniform(XX), this._uints[XX] = RX, this
      }
      setFloats(XX, RX) {
        return this._checkUniform(XX), this._floatsArrays[XX] = RX, this
      }
      setColor3(XX, RX) {
        return this._checkUniform(XX), this._colors3[XX] = RX, this
      }
      setColor3Array(XX, RX) {
        return this._checkUniform(XX), this._colors3Arrays[XX] = RX.reduce(((XX, RX) => (XX.push(RX.r, RX.g, RX.b), XX)), []), this
      }
      setColor4(XX, RX) {
        return this._checkUniform(XX), this._colors4[XX] = RX, this
      }
      setColor4Array(XX, RX) {
        return this._checkUniform(XX), this._colors4Arrays[XX] = RX.reduce(((XX, RX) => (XX.push(RX.r, RX.g, RX.b, RX.a), XX)), []), this
      }
      setVector2(XX, RX) {
        return this._checkUniform(XX), this._vectors2[XX] = RX, this
      }
      setVector3(XX, RX) {
        return this._checkUniform(XX), this._vectors3[XX] = RX, this
      }
      setVector4(XX, RX) {
        return this._checkUniform(XX), this._vectors4[XX] = RX, this
      }
      setQuaternion(XX, RX) {
        return this._checkUniform(XX), this._quaternions[XX] = RX, this
      }
      setQuaternionArray(XX, RX) {
        return this._checkUniform(XX), this._quaternionsArrays[XX] = RX.reduce(((XX, RX) => (RX.toArray(XX, XX.length), XX)), []), this
      }
      setMatrix(XX, RX) {
        return this._checkUniform(XX), this._matrices[XX] = RX, this
      }
      setMatrices(XX, RX) {
        this._checkUniform(XX);
        const CX = new Float32Array(16 * RX.length);
        for (let fX = 0; fX < RX.length; fX++) {
          RX[fX].copyToArray(CX, 16 * fX)
        }
        return this._matrixArrays[XX] = CX, this
      }
      setMatrix3x3(XX, RX) {
        return this._checkUniform(XX), this._matrices3x3[XX] = RX, this
      }
      setMatrix2x2(XX, RX) {
        return this._checkUniform(XX), this._matrices2x2[XX] = RX, this
      }
      setArray2(XX, RX) {
        return this._checkUniform(XX), this._vectors2Arrays[XX] = RX, this
      }
      setArray3(XX, RX) {
        return this._checkUniform(XX), this._vectors3Arrays[XX] = RX, this
      }
      setArray4(XX, RX) {
        return this._checkUniform(XX), this._vectors4Arrays[XX] = RX, this
      }
      setUniformBuffer(XX, RX) {
        return -1 === this._options.uniformBuffers.indexOf(XX) && this._options.uniformBuffers.push(XX), this._uniformBuffers[XX] = RX, this
      }
      setTextureSampler(XX, RX) {
        return -1 === this._options.samplerObjects.indexOf(XX) && this._options.samplerObjects.push(XX), this._textureSamplers[XX] = RX, this
      }
      setStorageBuffer(XX, RX) {
        return -1 === this._options.storageBuffers.indexOf(XX) && this._options.storageBuffers.push(XX), this._storageBuffers[XX] = RX, this
      }
      setDefine(XX, RX) {
        const CX = XX.trimEnd() + " ",
          fX = this.options.defines.findIndex((RX => RX === XX || RX.startsWith(CX)));
        return fX >= 0 && this.options.defines.splice(fX, 1), ("boolean" !== typeof RX || RX) && this.options.defines.push(CX + RX), this
      }
      isReadyForSubMesh(XX, RX, CX) {
        return this.isReady(XX, CX, RX)
      }
      isReady(XX, RX, CX) {
        const fX = CX && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const XX = fX ? CX._drawWrapper : this._drawWrapper;
          if (XX.effect && XX._wasPreviouslyReady && XX._wasPreviouslyUsingInstances === RX) return !0
        }
        const nX = this.Bx(),
          oX = nX.gG(),
          LX = [],
          cX = [];
        let dX = null,
          NX = this._shaderPath,
          bX = this._options.uniforms,
          QX = this._options.uniformBuffers,
          TX = this._options.samplers;
        oX.getCaps().multiview && nX.activeCamera && nX.activeCamera.outputRenderTarget && nX.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, LX.push("#define MULTIVIEW"), -1 !== bX.indexOf("viewProjection") && -1 === bX.indexOf("viewProjectionR") && bX.push("viewProjectionR"));
        for (let aX = 0; aX < this._options.defines.length; aX++) {
          const XX = 0 === this._options.defines[aX].indexOf("#define") ? this._options.defines[aX] : `#define ${this._options.defines[aX]}`;
          LX.push(XX)
        }
        for (let aX = 0; aX < this._options.attributes.length; aX++) cX.push(this._options.attributes[aX]);
        if (XX && XX.isVerticesDataPresent(AX.i.ColorKind) && (-1 === cX.indexOf(AX.i.ColorKind) && cX.push(AX.i.ColorKind), LX.push("#define VERTEXCOLOR")), RX && (LX.push("#define INSTANCES"), (0, PX.wb)(cX, this._materialHelperNeedsPreviousMatrices), XX?.hasThinInstances && (LX.push("#define THIN_INSTANCES"), XX && XX.isVerticesDataPresent(AX.i.ColorInstanceKind) && (cX.push(AX.i.ColorInstanceKind), LX.push("#define INSTANCESCOLOR")))), XX && XX.useBones && XX.computeBonesUsingShaders && XX.skeleton) {
          cX.push(AX.i.MatricesIndicesKind), cX.push(AX.i.MatricesWeightsKind), XX.numBoneInfluencers > 4 && (cX.push(AX.i.MatricesIndicesExtraKind), cX.push(AX.i.MatricesWeightsExtraKind));
          const RX = XX.skeleton;
          LX.push("#define NUM_BONE_INFLUENCERS " + XX.numBoneInfluencers), dX = new iX.c, dX.addCPUSkinningFallback(0, XX), RX.isUsingTextureForMatrices ? (LX.push("#define BONETEXTURE"), -1 === bX.indexOf("boneTextureInfo") && bX.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (LX.push("#define BonesPerMesh " + (RX.bones.length + 1)), -1 === bX.indexOf("mBones") && bX.push("mBones"))
        } else LX.push("#define NUM_BONE_INFLUENCERS 0");
        let uX = 0;
        const jX = XX ? XX.morphTargetManager : null;
        if (jX) {
          const RX = -1 !== LX.indexOf("#define UV1"),
            CX = -1 !== LX.indexOf("#define UV2"),
            fX = -1 !== LX.indexOf("#define TANGENT"),
            aX = -1 !== LX.indexOf("#define NORMAL"),
            nX = -1 !== LX.indexOf("#define VERTEXCOLOR");
          uX = (0, PX.R)(jX, LX, cX, XX, !0, aX, fX, RX, CX, nX), jX.isUsingTextureForTargets && (-1 === bX.indexOf("morphTargetTextureIndices") && bX.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), uX > 0 && (bX = bX.slice(), bX.push("morphTargetInfluences"), bX.push("morphTargetCount"), bX.push("morphTargetTextureInfo"), bX.push("morphTargetTextureIndices"))
        } else LX.push("#define NUM_MORPH_INFLUENCERS 0");
        if (XX) {
          const CX = XX.bakedVertexAnimationManager;
          CX && CX.isEnabled && (LX.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === bX.indexOf("bakedVertexAnimationSettings") && bX.push("bakedVertexAnimationSettings"), -1 === bX.indexOf("bakedVertexAnimationTextureSizeInverted") && bX.push("bakedVertexAnimationTextureSizeInverted"), -1 === bX.indexOf("bakedVertexAnimationTime") && bX.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), RX && cX.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const aX in this._textures)
          if (!this._textures[aX].isReady()) return !1;
        for (const aX in this._internalTextures)
          if (!this._internalTextures[aX].isReady) return !1;
        XX && this.needAlphaTestingForMesh(XX) && LX.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, hX.d)(bX), (0, hX.h)(this, nX, LX)), nX.fogEnabled && XX?.applyFog && nX.fogMode !== aX.g.FOGMODE_NONE && (LX.push("#define FOG"), -1 === bX.indexOf("view") && bX.push("view"), -1 === bX.indexOf("vFogInfos") && bX.push("vFogInfos"), -1 === bX.indexOf("vFogColor") && bX.push("vFogColor")), this._useLogarithmicDepth && (LX.push("#define LOGARITHMICDEPTH"), -1 === bX.indexOf("logarithmicDepthConstant") && bX.push("logarithmicDepthConstant"));
        const SX = CX ? CX.getRenderingMesh() : XX;
        if (SX && this.useVertexPulling) {
          const XX = SX.geometry;
          XX && (this._vertexPullingMetadata = (0, GX.h)(XX), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((XX, RX) => {
            bX.push(`vp_${RX}_info`)
          }))), LX.push("#define USE_VERTEX_PULLING");
          const RX = SX.geometry?.getIndexBuffer();
          RX && !SX.isUnIndexed && (LX.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), RX.is32Bits && LX.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (bX = bX.slice(), QX = QX.slice(), TX = TX.slice(), NX = this.customShaderNameResolve(this.name, bX, QX, TX, LX, cX));
        const zX = fX ? CX._getDrawWrapper(void 0, !0) : this._drawWrapper,
          WX = zX?.effect ?? null,
          ZX = zX?.defines ?? null,
          JX = LX.join("\n");
        let pX = WX;
        return ZX !== JX && (pX = oX.createEffect(NX, {
          attributes: cX,
          uniformsNames: bX,
          uniformBuffersNames: QX,
          samplers: TX,
          defines: JX,
          fallbacks: dX,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: uX
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, oX), fX ? CX.setEffect(pX, JX, this._materialContext) : zX && zX.setEffect(pX, JX), this._onEffectCreatedObservable && (eX.effect = pX, eX.subMesh = CX ?? XX?.yJ[0] ?? null, this._onEffectCreatedObservable.notifyObservers(eX))), zX._wasPreviouslyUsingInstances = !!RX, !!pX?.isReady() && (WX !== pX && nX.resetCachedMaterial(), zX._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(XX, RX) {
        const CX = RX ?? this.getEffect();
        if (!CX) return;
        const fX = this._options.uniforms; - 1 !== fX.indexOf("world") && CX.setMatrix("world", XX);
        const aX = this.Bx(); - 1 !== fX.indexOf("worldView") && (XX.multiplyToRef(aX.getViewMatrix(), this._cachedWorldViewMatrix), CX.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== fX.indexOf("worldViewProjection") && (XX.multiplyToRef(aX.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), CX.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== fX.indexOf("view") && CX.setMatrix("view", aX.getViewMatrix())
      }
      bindForSubMesh(XX, RX, CX) {
        this.bind(XX, RX, CX._drawWrapperOverride?.effect, CX)
      }
      bind(XX, RX, CX, fX) {
        const aX = fX && this._storeEffectOnSubMeshes,
          nX = CX ?? (aX ? fX.effect : this.getEffect());
        if (!nX) return;
        const AX = this.Bx();
        this._activeEffect = nX, this.bindOnlyWorldMatrix(XX, CX);
        const oX = this._options.uniformBuffers;
        let iX = !1;
        if (nX && oX && oX.length > 0 && AX.gG().supportsUniformBuffers)
          for (let cX = 0; cX < oX.length; ++cX) {
            switch (oX[cX]) {
              case "Mesh":
                RX && (RX.getMeshUniformBuffer().bindToEffect(nX, "Mesh"), RX.transferToEffect(XX));
                break;
              case "Scene":
                (0, PX.v)(nX, AX.getSceneUniformBuffer()), AX.finalizeSceneUbo(), iX = !0
            }
          }
        const LX = RX && aX ? this._mustRebind(AX, nX, fX, RX.visibility) : AX.getCachedMaterial() !== this;
        if (nX && LX) {
          let XX;
          for (XX in iX || -1 === this._options.uniforms.indexOf("view") || nX.setMatrix("view", AX.getViewMatrix()), iX || -1 === this._options.uniforms.indexOf("projection") || nX.setMatrix("projection", AX.getProjectionMatrix()), iX || -1 === this._options.uniforms.indexOf("viewProjection") || (nX.setMatrix("viewProjection", AX.getTransformMatrix()), this._multiview && nX.setMatrix("viewProjectionR", AX._transformMatrixR)), AX.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && nX.setVector3("cameraPosition", AX.activeCamera.globalPosition), (0, PX.g)(RX, nX), (0, hX.e)(nX, this, AX), this._vertexPullingMetadata && (0, GX.d)(nX, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, PX.r)(aX ? fX.materialDefines : nX.defines, nX, AX), RX && (0, PX.j)(AX, RX, nX), this._textures) nX.setTexture(XX, this._textures[XX]);
          for (XX in this._internalTextures) nX._bindTexture(XX, this._internalTextures[XX]);
          for (XX in this._textureArrays) nX.setTextureArray(XX, this._textureArrays[XX]);
          for (XX in this._ints) nX.setInt(XX, this._ints[XX]);
          for (XX in this._uints) nX.setUInt(XX, this._uints[XX]);
          for (XX in this._floats) nX.setFloat(XX, this._floats[XX]);
          for (XX in this._floatsArrays) nX.setArray(XX, this._floatsArrays[XX]);
          for (XX in this._colors3) nX.setColor3(XX, this._colors3[XX]);
          for (XX in this._colors3Arrays) nX.setArray3(XX, this._colors3Arrays[XX]);
          for (XX in this._colors4) {
            const RX = this._colors4[XX];
            nX.setFloat4(XX, RX.r, RX.g, RX.b, RX.a)
          }
          for (XX in this._colors4Arrays) nX.setArray4(XX, this._colors4Arrays[XX]);
          for (XX in this._vectors2) nX.setVector2(XX, this._vectors2[XX]);
          for (XX in this._vectors3) nX.setVector3(XX, this._vectors3[XX]);
          for (XX in this._vectors4) nX.setVector4(XX, this._vectors4[XX]);
          for (XX in this._quaternions) nX.setQuaternion(XX, this._quaternions[XX]);
          for (XX in this._matrices) nX.setMatrix(XX, this._matrices[XX]);
          for (XX in this._matrixArrays) nX.setMatrices(XX, this._matrixArrays[XX]);
          for (XX in this._matrices3x3) nX.setMatrix3x3(XX, this._matrices3x3[XX]);
          for (XX in this._matrices2x2) nX.setMatrix2x2(XX, this._matrices2x2[XX]);
          for (XX in this._vectors2Arrays) nX.setArray2(XX, this._vectors2Arrays[XX]);
          for (XX in this._vectors3Arrays) nX.setArray3(XX, this._vectors3Arrays[XX]);
          for (XX in this._vectors4Arrays) nX.setArray4(XX, this._vectors4Arrays[XX]);
          for (XX in this._quaternionsArrays) nX.setArray4(XX, this._quaternionsArrays[XX]);
          for (XX in this._uniformBuffers) {
            const RX = this._uniformBuffers[XX].getBuffer();
            RX && nX.bindUniformBuffer(RX, XX)
          }
          const CX = AX.gG(),
            oX = CX.setExternalTexture;
          if (oX)
            for (XX in this._externalTextures) oX.call(CX, XX, this._externalTextures[XX]);
          const LX = CX.setTextureSampler;
          if (LX)
            for (XX in this._textureSamplers) LX.call(CX, XX, this._textureSamplers[XX]);
          const cX = CX.setStorageBuffer;
          if (cX)
            for (XX in this._storageBuffers) cX.call(CX, XX, this._storageBuffers[XX])
        }
        if (nX && RX && (LX || !this.isFrozen)) {
          (0, PX.s)(RX, nX), RX.morphTargetManager && RX.morphTargetManager.isUsingTextureForTargets && RX.morphTargetManager._bind(nX);
          const XX = RX.bakedVertexAnimationManager;
          if (XX && XX.isEnabled) {
            const XX = aX ? fX._drawWrapper : this._drawWrapper;
            RX.bakedVertexAnimationManager?.bind(nX, !!XX._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(RX, nX, fX)
      }
      getActiveTextures() {
        const XX = super.getActiveTextures();
        for (const RX in this._textures) XX.push(this._textures[RX]);
        for (const RX in this._textureArrays) {
          const CX = this._textureArrays[RX];
          for (let RX = 0; RX < CX.length; RX++) XX.push(CX[RX])
        }
        return XX
      }
      hasTexture(XX) {
        if (super.hasTexture(XX)) return !0;
        for (const CX in this._textures)
          if (this._textures[CX] === XX) return !0;
        const RX = XX.getInternalTexture();
        for (const CX in this._internalTextures)
          if (this._internalTextures[CX] === RX) return !0;
        for (const CX in this._textureArrays) {
          const RX = this._textureArrays[CX];
          for (let CX = 0; CX < RX.length; CX++)
            if (RX[CX] === XX) return !0
        }
        return !1
      }
      clone(XX) {
        const RX = fX.d.Clone((() => new bX(XX, this.Bx(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        RX.name = XX, RX.id = XX, "object" === typeof RX._shaderPath && (RX._shaderPath = {
          ...RX._shaderPath
        }), this._options = {
          ...this._options
        };
        const CX = Object.keys(this._options);
        for (const fX of CX) {
          const XX = this._options[fX];
          Array.isArray(XX) && (this._options[fX] = XX.slice(0))
        }
        this.stencil.copyTo(RX.stencil);
        for (const fX in this._textures) RX.setTexture(fX, this._textures[fX]);
        for (const fX in this._internalTextures) RX.setInternalTexture(fX, this._internalTextures[fX]);
        for (const fX in this._textureArrays) RX.setTextureArray(fX, this._textureArrays[fX]);
        for (const fX in this._externalTextures) RX.setExternalTexture(fX, this._externalTextures[fX]);
        for (const fX in this._ints) RX.setInt(fX, this._ints[fX]);
        for (const fX in this._uints) RX.setUInt(fX, this._uints[fX]);
        for (const fX in this._floats) RX.setFloat(fX, this._floats[fX]);
        for (const fX in this._floatsArrays) RX.setFloats(fX, this._floatsArrays[fX]);
        for (const fX in this._colors3) RX.setColor3(fX, this._colors3[fX]);
        for (const fX in this._colors3Arrays) RX._colors3Arrays[fX] = this._colors3Arrays[fX];
        for (const fX in this._colors4) RX.setColor4(fX, this._colors4[fX]);
        for (const fX in this._colors4Arrays) RX._colors4Arrays[fX] = this._colors4Arrays[fX];
        for (const fX in this._vectors2) RX.setVector2(fX, this._vectors2[fX]);
        for (const fX in this._vectors3) RX.setVector3(fX, this._vectors3[fX]);
        for (const fX in this._vectors4) RX.setVector4(fX, this._vectors4[fX]);
        for (const fX in this._quaternions) RX.setQuaternion(fX, this._quaternions[fX]);
        for (const fX in this._quaternionsArrays) RX._quaternionsArrays[fX] = this._quaternionsArrays[fX];
        for (const fX in this._matrices) RX.setMatrix(fX, this._matrices[fX]);
        for (const fX in this._matrixArrays) RX._matrixArrays[fX] = this._matrixArrays[fX].slice();
        for (const fX in this._matrices3x3) RX.setMatrix3x3(fX, this._matrices3x3[fX]);
        for (const fX in this._matrices2x2) RX.setMatrix2x2(fX, this._matrices2x2[fX]);
        for (const fX in this._vectors2Arrays) RX.setArray2(fX, this._vectors2Arrays[fX]);
        for (const fX in this._vectors3Arrays) RX.setArray3(fX, this._vectors3Arrays[fX]);
        for (const fX in this._vectors4Arrays) RX.setArray4(fX, this._vectors4Arrays[fX]);
        for (const fX in this._uniformBuffers) RX.setUniformBuffer(fX, this._uniformBuffers[fX]);
        for (const fX in this._textureSamplers) RX.setTextureSampler(fX, this._textureSamplers[fX]);
        for (const fX in this._storageBuffers) RX.setStorageBuffer(fX, this._storageBuffers[fX]);
        return RX
      }
      dispose(XX, RX, CX) {
        if (RX) {
          let XX;
          for (XX in this._textures) this._textures[XX].dispose();
          for (XX in this._internalTextures) this._internalTextures[XX].dispose();
          for (XX in this._textureArrays) {
            const RX = this._textureArrays[XX];
            for (let XX = 0; XX < RX.length; XX++) RX[XX].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(XX, RX, CX)
      }
      serialize() {
        const XX = fX.d.Serialize(this);
        let RX;
        for (RX in XX.customType = "BABYLON.ShaderMaterial", XX.uniqueId = this.uniqueId, XX.options = this._options, XX.shaderPath = this._shaderPath, XX.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, XX.stencil = this.stencil.serialize(), XX.textures = {}, this._textures) XX.textures[RX] = this._textures[RX].serialize();
        for (RX in XX.textureArrays = {}, this._textureArrays) {
          XX.textureArrays[RX] = [];
          const CX = this._textureArrays[RX];
          for (let fX = 0; fX < CX.length; fX++) XX.textureArrays[RX].push(CX[fX].serialize())
        }
        for (RX in XX.ints = {}, this._ints) XX.ints[RX] = this._ints[RX];
        for (RX in XX.uints = {}, this._uints) XX.uints[RX] = this._uints[RX];
        for (RX in XX.floats = {}, this._floats) XX.floats[RX] = this._floats[RX];
        for (RX in XX.floatsArrays = {}, this._floatsArrays) XX.floatsArrays[RX] = this._floatsArrays[RX];
        for (RX in XX.colors3 = {}, this._colors3) {
          const CX = this._colors3[RX];
          XX.colors3[RX] = [CX.r, CX.g, CX.b]
        }
        for (RX in XX.colors3Arrays = {}, this._colors3Arrays) XX.colors3Arrays[RX] = this._colors3Arrays[RX];
        for (RX in XX.colors4 = {}, this._colors4) {
          const CX = this._colors4[RX];
          XX.colors4[RX] = [CX.r, CX.g, CX.b, CX.a]
        }
        for (RX in XX.colors4Arrays = {}, this._colors4Arrays) XX.colors4Arrays[RX] = this._colors4Arrays[RX];
        for (RX in XX.vectors2 = {}, this._vectors2) {
          const CX = this._vectors2[RX];
          XX.vectors2[RX] = [CX.x, CX.y]
        }
        for (RX in XX.vectors3 = {}, this._vectors3) {
          const CX = this._vectors3[RX];
          XX.vectors3[RX] = [CX.x, CX.y, CX.z]
        }
        for (RX in XX.vectors4 = {}, this._vectors4) {
          const CX = this._vectors4[RX];
          XX.vectors4[RX] = [CX.x, CX.y, CX.z, CX.w]
        }
        for (RX in XX.quaternions = {}, this._quaternions) XX.quaternions[RX] = this._quaternions[RX].CaX();
        for (RX in XX.matrices = {}, this._matrices) XX.matrices[RX] = this._matrices[RX].CaX();
        for (RX in XX.matrixArray = {}, this._matrixArrays) XX.matrixArray[RX] = this._matrixArrays[RX];
        for (RX in XX.matrices3x3 = {}, this._matrices3x3) XX.matrices3x3[RX] = this._matrices3x3[RX];
        for (RX in XX.matrices2x2 = {}, this._matrices2x2) XX.matrices2x2[RX] = this._matrices2x2[RX];
        for (RX in XX.vectors2Arrays = {}, this._vectors2Arrays) XX.vectors2Arrays[RX] = this._vectors2Arrays[RX];
        for (RX in XX.vectors3Arrays = {}, this._vectors3Arrays) XX.vectors3Arrays[RX] = this._vectors3Arrays[RX];
        for (RX in XX.vectors4Arrays = {}, this._vectors4Arrays) XX.vectors4Arrays[RX] = this._vectors4Arrays[RX];
        for (RX in XX.quaternionsArrays = {}, this._quaternionsArrays) XX.quaternionsArrays[RX] = this._quaternionsArrays[RX];
        return XX
      }
    }

    function QX(XX, RX, CX) {
      const aX = fX.d.Parse((() => new bX(XX.name, RX, XX.shaderPath, XX.options, XX.storeEffectOnSubMeshes)), XX, RX, CX);
      let AX;
      for (AX in XX.stencil && aX.stencil.parse(XX.stencil, RX, CX), XX.textures) aX.setTexture(AX, oX.e.Parse(XX.textures[AX], RX, CX));
      for (AX in XX.textureArrays) {
        const fX = XX.textureArrays[AX],
          nX = [];
        for (let XX = 0; XX < fX.length; XX++) nX.push(oX.e.Parse(fX[XX], RX, CX));
        aX.setTextureArray(AX, nX)
      }
      for (AX in XX.ints) aX.setInt(AX, XX.ints[AX]);
      for (AX in XX.uints) aX.setUInt(AX, XX.uints[AX]);
      for (AX in XX.floats) aX.setFloat(AX, XX.floats[AX]);
      for (AX in XX.floatsArrays) aX.setFloats(AX, XX.floatsArrays[AX]);
      for (AX in XX.colors3) {
        const RX = XX.colors3[AX];
        aX.setColor3(AX, {
          r: RX[0],
          g: RX[1],
          b: RX[2]
        })
      }
      for (AX in XX.colors3Arrays) {
        const RX = XX.colors3Arrays[AX].reduce(((XX, RX, CX) => (CX % 3 === 0 ? XX.push([RX]) : XX[XX.length - 1].push(RX), XX)), []).map((XX => ({
          r: XX[0],
          g: XX[1],
          b: XX[2]
        })));
        aX.setColor3Array(AX, RX)
      }
      for (AX in XX.colors4) {
        const RX = XX.colors4[AX];
        aX.setColor4(AX, {
          r: RX[0],
          g: RX[1],
          b: RX[2],
          a: RX[3]
        })
      }
      for (AX in XX.colors4Arrays) {
        const RX = XX.colors4Arrays[AX].reduce(((XX, RX, CX) => (CX % 4 === 0 ? XX.push([RX]) : XX[XX.length - 1].push(RX), XX)), []).map((XX => ({
          r: XX[0],
          g: XX[1],
          b: XX[2],
          a: XX[3]
        })));
        aX.setColor4Array(AX, RX)
      }
      for (AX in XX.vectors2) {
        const RX = XX.vectors2[AX];
        aX.setVector2(AX, {
          x: RX[0],
          y: RX[1]
        })
      }
      for (AX in XX.vectors3) {
        const RX = XX.vectors3[AX];
        aX.setVector3(AX, {
          x: RX[0],
          y: RX[1],
          z: RX[2]
        })
      }
      for (AX in XX.vectors4) {
        const RX = XX.vectors4[AX];
        aX.setVector4(AX, {
          x: RX[0],
          y: RX[1],
          z: RX[2],
          w: RX[3]
        })
      }
      for (AX in XX.quaternions) aX.setQuaternion(AX, nX.f.FromArray(XX.quaternions[AX]));
      for (AX in XX.matrices) aX.setMatrix(AX, nX.b.FromArray(XX.matrices[AX]));
      const iX = aX;
      for (AX in XX.matrixArray) iX._matrixArrays[AX] = new Float32Array(XX.matrixArray[AX]);
      for (AX in XX.matrices3x3) aX.setMatrix3x3(AX, XX.matrices3x3[AX]);
      for (AX in XX.matrices2x2) aX.setMatrix2x2(AX, XX.matrices2x2[AX]);
      for (AX in XX.vectors2Arrays) aX.setArray2(AX, XX.vectors2Arrays[AX]);
      for (AX in XX.vectors3Arrays) aX.setArray3(AX, XX.vectors3Arrays[AX]);
      for (AX in XX.vectors4Arrays) aX.setArray4(AX, XX.vectors4Arrays[AX]);
      for (AX in XX.quaternionsArrays) aX.setArray4(AX, XX.quaternionsArrays[AX]);
      return aX
    }
    async function TX(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
      return await new Promise(((aX, nX) => {
        const AX = new LX.c;
        AX.addEventListener("readystatechange", (() => {
          if (4 == AX.readyState)
            if (200 == AX.status) {
              const RX = QX(JSON.parse(AX.responseText), CX || dX.b.LastCreatedScene, fX);
              XX && (RX.name = XX), aX(RX)
            } else nX("Unable to load the ShaderMaterial")
        })), AX.open("GET", RX), AX.send()
      }))
    }
    async function uX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const fX = this?.SnippetUrl ?? bX.SnippetUrl;
      return await new Promise(((aX, nX) => {
        const AX = new LX.c;
        AX.addEventListener("readystatechange", (() => {
          if (4 == AX.readyState)
            if (200 == AX.status) {
              const fX = JSON.parse(JSON.parse(AX.responseText).jsonPayload),
                nX = QX(JSON.parse(fX.shaderMaterial), RX || dX.b.LastCreatedScene, CX);
              nX.snippetId = XX, aX(nX)
            } else nX("Unable to load the snippet " + XX)
        })), AX.open("GET", fX + "/" + XX.replace(/#/g, "/")), AX.send()
      }))
    }
    bX.SnippetUrl = "https://snippet.babylonjs.com";
    const jX = uX;
    let SX = !1;

    function zX() {
      SX || (SX = !0, bX.Parse = QX, bX.ParseFromFileAsync = TX, bX.ParseFromSnippetAsync = uX, bX.CreateFromSnippetAsync = jX, (0, NX.f)("BABYLON.ShaderMaterial", bX))
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);