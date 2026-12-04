export const id = 325;
export const ids = [325];
export const modules = {
  43926: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => fF,
      e: () => RF,
      g: () => VF,
      i: () => tF,
      l: () => SF,
      o: () => JF
    });
    var KF = IF(43481),
      sF = IF(43549),
      AF = IF(40071),
      uF = IF(43592),
      iF = IF(43929),
      bF = IF(43815),
      oF = IF(43511),
      rF = IF(43813),
      GF = IF(40093),
      kF = IF(43805),
      QF = IF(43798),
      YF = IF(43830),
      zF = IF(40111);
    const BF = {
      effect: null,
      subMesh: null
    };
    class JF extends rF.c {
      constructor(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(FF, cF, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new AF.e, this._cachedWorldViewProjectionMatrix = new AF.e, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = IF, this._options = {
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
          ...KF
        }
      }
      get shaderPath() {
        return this._shaderPath
      }
      set shaderPath(FF) {
        this._shaderPath = FF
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
      _checkUniform(FF) {
        -1 === this._options.uniforms.indexOf(FF) && this._options.uniforms.push(FF)
      }
      setTexture(FF, cF) {
        return -1 === this._options.samplers.indexOf(FF) && this._options.samplers.push(FF), this._textures[FF] = cF, this
      }
      setInternalTexture(FF, cF) {
        return -1 === this._options.samplers.indexOf(FF) && this._options.samplers.push(FF), this._internalTextures[FF] = cF, this
      }
      removeTexture(FF) {
        delete this._textures[FF]
      }
      setTextureArray(FF, cF) {
        return -1 === this._options.samplers.indexOf(FF) && this._options.samplers.push(FF), this._checkUniform(FF), this._textureArrays[FF] = cF, this
      }
      setExternalTexture(FF, cF) {
        return -1 === this._options.externalTextures.indexOf(FF) && this._options.externalTextures.push(FF), this._externalTextures[FF] = cF, this
      }
      setFloat(FF, cF) {
        return this._checkUniform(FF), this._floats[FF] = cF, this
      }
      setInt(FF, cF) {
        return this._checkUniform(FF), this._ints[FF] = cF, this
      }
      setUInt(FF, cF) {
        return this._checkUniform(FF), this._uints[FF] = cF, this
      }
      setFloats(FF, cF) {
        return this._checkUniform(FF), this._floatsArrays[FF] = cF, this
      }
      setColor3(FF, cF) {
        return this._checkUniform(FF), this._colors3[FF] = cF, this
      }
      setColor3Array(FF, cF) {
        return this._checkUniform(FF), this._colors3Arrays[FF] = cF.reduce(((FF, cF) => (FF.push(cF.r, cF.g, cF.b), FF)), []), this
      }
      setColor4(FF, cF) {
        return this._checkUniform(FF), this._colors4[FF] = cF, this
      }
      setColor4Array(FF, cF) {
        return this._checkUniform(FF), this._colors4Arrays[FF] = cF.reduce(((FF, cF) => (FF.push(cF.r, cF.g, cF.b, cF.a), FF)), []), this
      }
      setVector2(FF, cF) {
        return this._checkUniform(FF), this._vectors2[FF] = cF, this
      }
      setVector3(FF, cF) {
        return this._checkUniform(FF), this._vectors3[FF] = cF, this
      }
      setVector4(FF, cF) {
        return this._checkUniform(FF), this._vectors4[FF] = cF, this
      }
      setQuaternion(FF, cF) {
        return this._checkUniform(FF), this._quaternions[FF] = cF, this
      }
      setQuaternionArray(FF, cF) {
        return this._checkUniform(FF), this._quaternionsArrays[FF] = cF.reduce(((FF, cF) => (cF.toArray(FF, FF.length), FF)), []), this
      }
      setMatrix(FF, cF) {
        return this._checkUniform(FF), this._matrices[FF] = cF, this
      }
      setMatrices(FF, cF) {
        this._checkUniform(FF);
        const IF = new Float32Array(16 * cF.length);
        for (let KF = 0; KF < cF.length; KF++) {
          cF[KF].copyToArray(IF, 16 * KF)
        }
        return this._matrixArrays[FF] = IF, this
      }
      setMatrix3x3(FF, cF) {
        return this._checkUniform(FF), this._matrices3x3[FF] = cF, this
      }
      setMatrix2x2(FF, cF) {
        return this._checkUniform(FF), this._matrices2x2[FF] = cF, this
      }
      setArray2(FF, cF) {
        return this._checkUniform(FF), this._vectors2Arrays[FF] = cF, this
      }
      setArray3(FF, cF) {
        return this._checkUniform(FF), this._vectors3Arrays[FF] = cF, this
      }
      setArray4(FF, cF) {
        return this._checkUniform(FF), this._vectors4Arrays[FF] = cF, this
      }
      setUniformBuffer(FF, cF) {
        return -1 === this._options.uniformBuffers.indexOf(FF) && this._options.uniformBuffers.push(FF), this._uniformBuffers[FF] = cF, this
      }
      setTextureSampler(FF, cF) {
        return -1 === this._options.samplerObjects.indexOf(FF) && this._options.samplerObjects.push(FF), this._textureSamplers[FF] = cF, this
      }
      setStorageBuffer(FF, cF) {
        return -1 === this._options.storageBuffers.indexOf(FF) && this._options.storageBuffers.push(FF), this._storageBuffers[FF] = cF, this
      }
      setDefine(FF, cF) {
        const IF = FF.trimEnd() + " ",
          KF = this.options.defines.findIndex((cF => cF === FF || cF.startsWith(IF)));
        return KF >= 0 && this.options.defines.splice(KF, 1), ("boolean" !== typeof cF || cF) && this.options.defines.push(IF + cF), this
      }
      isReadyForSubMesh(FF, cF, IF) {
        return this.isReady(FF, IF, cF)
      }
      isReady(FF, cF, IF) {
        const KF = IF && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const FF = KF ? IF._drawWrapper : this._drawWrapper;
          if (FF.effect && FF._wasPreviouslyReady && FF._wasPreviouslyUsingInstances === cF) return !0
        }
        const AF = this.vN(),
          iF = AF.gY(),
          oF = [],
          rF = [];
        let GF = null,
          zF = this._shaderPath,
          JF = this._options.uniforms,
          SF = this._options.uniformBuffers,
          VF = this._options.samplers;
        iF.getCaps().multiview && AF.activeCamera && AF.activeCamera.outputRenderTarget && AF.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, oF.push("#define MULTIVIEW"), -1 !== JF.indexOf("viewProjection") && -1 === JF.indexOf("viewProjectionR") && JF.push("viewProjectionR"));
        for (let sF = 0; sF < this._options.defines.length; sF++) {
          const FF = 0 === this._options.defines[sF].indexOf("#define") ? this._options.defines[sF] : `#define ${this._options.defines[sF]}`;
          oF.push(FF)
        }
        for (let sF = 0; sF < this._options.attributes.length; sF++) rF.push(this._options.attributes[sF]);
        if (FF && FF.isVerticesDataPresent(uF.o.ColorKind) && (-1 === rF.indexOf(uF.o.ColorKind) && rF.push(uF.o.ColorKind), oF.push("#define VERTEXCOLOR")), cF && (oF.push("#define INSTANCES"), (0, QF.Bb)(rF, this._materialHelperNeedsPreviousMatrices), FF?.hasThinInstances && (oF.push("#define THIN_INSTANCES"), FF && FF.isVerticesDataPresent(uF.o.ColorInstanceKind) && (rF.push(uF.o.ColorInstanceKind), oF.push("#define INSTANCESCOLOR")))), FF && FF.useBones && FF.computeBonesUsingShaders && FF.skeleton) {
          rF.push(uF.o.MatricesIndicesKind), rF.push(uF.o.MatricesWeightsKind), FF.numBoneInfluencers > 4 && (rF.push(uF.o.MatricesIndicesExtraKind), rF.push(uF.o.MatricesWeightsExtraKind));
          const cF = FF.skeleton;
          oF.push("#define NUM_BONE_INFLUENCERS " + FF.numBoneInfluencers), GF = new bF.b, GF.addCPUSkinningFallback(0, FF), cF.isUsingTextureForMatrices ? (oF.push("#define BONETEXTURE"), -1 === JF.indexOf("boneTextureInfo") && JF.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (oF.push("#define BonesPerMesh " + (cF.bones.length + 1)), -1 === JF.indexOf("mBones") && JF.push("mBones"))
        } else oF.push("#define NUM_BONE_INFLUENCERS 0");
        let tF = 0;
        const RF = FF ? FF.morphTargetManager : null;
        if (RF) {
          const cF = -1 !== oF.indexOf("#define UV1"),
            IF = -1 !== oF.indexOf("#define UV2"),
            KF = -1 !== oF.indexOf("#define TANGENT"),
            sF = -1 !== oF.indexOf("#define NORMAL"),
            AF = -1 !== oF.indexOf("#define VERTEXCOLOR");
          tF = (0, QF.Z)(RF, oF, rF, FF, !0, sF, KF, cF, IF, AF), RF.isUsingTextureForTargets && (-1 === JF.indexOf("morphTargetTextureIndices") && JF.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), tF > 0 && (JF = JF.slice(), JF.push("morphTargetInfluences"), JF.push("morphTargetCount"), JF.push("morphTargetTextureInfo"), JF.push("morphTargetTextureIndices"))
        } else oF.push("#define NUM_MORPH_INFLUENCERS 0");
        if (FF) {
          const IF = FF.bakedVertexAnimationManager;
          IF && IF.isEnabled && (oF.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === JF.indexOf("bakedVertexAnimationSettings") && JF.push("bakedVertexAnimationSettings"), -1 === JF.indexOf("bakedVertexAnimationTextureSizeInverted") && JF.push("bakedVertexAnimationTextureSizeInverted"), -1 === JF.indexOf("bakedVertexAnimationTime") && JF.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), cF && rF.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const sF in this._textures)
          if (!this._textures[sF].isReady()) return !1;
        for (const sF in this._internalTextures)
          if (!this._internalTextures[sF].isReady) return !1;
        FF && this.needAlphaTestingForMesh(FF) && oF.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, kF.e)(JF), (0, kF.q)(this, AF, oF)), AF.fogEnabled && FF?.applyFog && AF.fogMode !== sF.g.FOGMODE_NONE && (oF.push("#define FOG"), -1 === JF.indexOf("view") && JF.push("view"), -1 === JF.indexOf("vFogInfos") && JF.push("vFogInfos"), -1 === JF.indexOf("vFogColor") && JF.push("vFogColor")), this._useLogarithmicDepth && (oF.push("#define LOGARITHMICDEPTH"), -1 === JF.indexOf("logarithmicDepthConstant") && JF.push("logarithmicDepthConstant"));
        const pF = IF ? IF.getRenderingMesh() : FF;
        if (pF && this.useVertexPulling) {
          const FF = pF.geometry;
          FF && (this._vertexPullingMetadata = (0, YF.f)(FF), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((FF, cF) => {
            JF.push(`vp_${cF}_info`)
          }))), oF.push("#define USE_VERTEX_PULLING");
          const cF = pF.geometry?.getIndexBuffer();
          cF && !pF.isUnIndexed && (oF.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), cF.is32Bits && oF.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (JF = JF.slice(), SF = SF.slice(), VF = VF.slice(), zF = this.customShaderNameResolve(this.name, JF, SF, VF, oF, rF));
        const fF = KF ? IF._getDrawWrapper(void 0, !0) : this._drawWrapper,
          MF = fF?.effect ?? null,
          eF = fF?.defines ?? null,
          DF = oF.join("\n");
        let LF = MF;
        return eF !== DF && (LF = iF.createEffect(zF, {
          attributes: rF,
          uniformsNames: JF,
          uniformBuffersNames: SF,
          samplers: VF,
          defines: DF,
          fallbacks: GF,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: tF
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, iF), KF ? IF.setEffect(LF, DF, this._materialContext) : fF && fF.setEffect(LF, DF), this._onEffectCreatedObservable && (BF.effect = LF, BF.subMesh = IF ?? FF?.dL[0] ?? null, this._onEffectCreatedObservable.notifyObservers(BF))), fF._wasPreviouslyUsingInstances = !!cF, !!LF?.isReady() && (MF !== LF && AF.resetCachedMaterial(), fF._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(FF, cF) {
        const IF = cF ?? this.getEffect();
        if (!IF) return;
        const KF = this._options.uniforms; - 1 !== KF.indexOf("world") && IF.setMatrix("world", FF);
        const sF = this.vN(); - 1 !== KF.indexOf("worldView") && (FF.multiplyToRef(sF.getViewMatrix(), this._cachedWorldViewMatrix), IF.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== KF.indexOf("worldViewProjection") && (FF.multiplyToRef(sF.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), IF.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== KF.indexOf("view") && IF.setMatrix("view", sF.getViewMatrix())
      }
      bindForSubMesh(FF, cF, IF) {
        this.bind(FF, cF, IF._drawWrapperOverride?.effect, IF)
      }
      bind(FF, cF, IF, KF) {
        const sF = KF && this._storeEffectOnSubMeshes,
          AF = IF ?? (sF ? KF.effect : this.getEffect());
        if (!AF) return;
        const uF = this.vN();
        this._activeEffect = AF, this.bindOnlyWorldMatrix(FF, IF);
        const iF = this._options.uniformBuffers;
        let bF = !1;
        if (AF && iF && iF.length > 0 && uF.gY().supportsUniformBuffers)
          for (let rF = 0; rF < iF.length; ++rF) {
            switch (iF[rF]) {
              case "Mesh":
                cF && (cF.getMeshUniformBuffer().bindToEffect(AF, "Mesh"), cF.transferToEffect(FF));
                break;
              case "Scene":
                (0, QF.D)(AF, uF.getSceneUniformBuffer()), uF.finalizeSceneUbo(), bF = !0
            }
          }
        const oF = cF && sF ? this._mustRebind(uF, AF, KF, cF.visibility) : uF.getCachedMaterial() !== this;
        if (AF && oF) {
          let FF;
          for (FF in bF || -1 === this._options.uniforms.indexOf("view") || AF.setMatrix("view", uF.getViewMatrix()), bF || -1 === this._options.uniforms.indexOf("projection") || AF.setMatrix("projection", uF.getProjectionMatrix()), bF || -1 === this._options.uniforms.indexOf("viewProjection") || (AF.setMatrix("viewProjection", uF.getTransformMatrix()), this._multiview && AF.setMatrix("viewProjectionR", uF._transformMatrixR)), uF.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && AF.setVector3("cameraPosition", uF.activeCamera.globalPosition), (0, QF.h)(cF, AF), (0, kF.i)(AF, this, uF), this._vertexPullingMetadata && (0, YF.e)(AF, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, QF.x)(sF ? KF.materialDefines : AF.defines, AF, uF), cF && (0, QF.l)(uF, cF, AF), this._textures) AF.setTexture(FF, this._textures[FF]);
          for (FF in this._internalTextures) AF._bindTexture(FF, this._internalTextures[FF]);
          for (FF in this._textureArrays) AF.setTextureArray(FF, this._textureArrays[FF]);
          for (FF in this._ints) AF.setInt(FF, this._ints[FF]);
          for (FF in this._uints) AF.setUInt(FF, this._uints[FF]);
          for (FF in this._floats) AF.setFloat(FF, this._floats[FF]);
          for (FF in this._floatsArrays) AF.setArray(FF, this._floatsArrays[FF]);
          for (FF in this._colors3) AF.setColor3(FF, this._colors3[FF]);
          for (FF in this._colors3Arrays) AF.setArray3(FF, this._colors3Arrays[FF]);
          for (FF in this._colors4) {
            const cF = this._colors4[FF];
            AF.setFloat4(FF, cF.r, cF.g, cF.b, cF.a)
          }
          for (FF in this._colors4Arrays) AF.setArray4(FF, this._colors4Arrays[FF]);
          for (FF in this._vectors2) AF.setVector2(FF, this._vectors2[FF]);
          for (FF in this._vectors3) AF.setVector3(FF, this._vectors3[FF]);
          for (FF in this._vectors4) AF.setVector4(FF, this._vectors4[FF]);
          for (FF in this._quaternions) AF.setQuaternion(FF, this._quaternions[FF]);
          for (FF in this._matrices) AF.setMatrix(FF, this._matrices[FF]);
          for (FF in this._matrixArrays) AF.setMatrices(FF, this._matrixArrays[FF]);
          for (FF in this._matrices3x3) AF.setMatrix3x3(FF, this._matrices3x3[FF]);
          for (FF in this._matrices2x2) AF.setMatrix2x2(FF, this._matrices2x2[FF]);
          for (FF in this._vectors2Arrays) AF.setArray2(FF, this._vectors2Arrays[FF]);
          for (FF in this._vectors3Arrays) AF.setArray3(FF, this._vectors3Arrays[FF]);
          for (FF in this._vectors4Arrays) AF.setArray4(FF, this._vectors4Arrays[FF]);
          for (FF in this._quaternionsArrays) AF.setArray4(FF, this._quaternionsArrays[FF]);
          for (FF in this._uniformBuffers) {
            const cF = this._uniformBuffers[FF].getBuffer();
            cF && AF.bindUniformBuffer(cF, FF)
          }
          const IF = uF.gY(),
            iF = IF.setExternalTexture;
          if (iF)
            for (FF in this._externalTextures) iF.call(IF, FF, this._externalTextures[FF]);
          const oF = IF.setTextureSampler;
          if (oF)
            for (FF in this._textureSamplers) oF.call(IF, FF, this._textureSamplers[FF]);
          const rF = IF.setStorageBuffer;
          if (rF)
            for (FF in this._storageBuffers) rF.call(IF, FF, this._storageBuffers[FF])
        }
        if (AF && cF && (oF || !this.isFrozen)) {
          (0, QF.A)(cF, AF), cF.morphTargetManager && cF.morphTargetManager.isUsingTextureForTargets && cF.morphTargetManager._bind(AF);
          const FF = cF.bakedVertexAnimationManager;
          if (FF && FF.isEnabled) {
            const FF = sF ? KF._drawWrapper : this._drawWrapper;
            cF.bakedVertexAnimationManager?.bind(AF, !!FF._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(cF, AF, KF)
      }
      getActiveTextures() {
        const FF = super.getActiveTextures();
        for (const cF in this._textures) FF.push(this._textures[cF]);
        for (const cF in this._textureArrays) {
          const IF = this._textureArrays[cF];
          for (let cF = 0; cF < IF.length; cF++) FF.push(IF[cF])
        }
        return FF
      }
      hasTexture(FF) {
        if (super.hasTexture(FF)) return !0;
        for (const IF in this._textures)
          if (this._textures[IF] === FF) return !0;
        const cF = FF.getInternalTexture();
        for (const IF in this._internalTextures)
          if (this._internalTextures[IF] === cF) return !0;
        for (const IF in this._textureArrays) {
          const cF = this._textureArrays[IF];
          for (let IF = 0; IF < cF.length; IF++)
            if (cF[IF] === FF) return !0
        }
        return !1
      }
      clone(FF) {
        const cF = KF.b.Clone((() => new JF(FF, this.vN(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        cF.name = FF, cF.id = FF, "object" === typeof cF._shaderPath && (cF._shaderPath = {
          ...cF._shaderPath
        }), this._options = {
          ...this._options
        };
        const IF = Object.keys(this._options);
        for (const KF of IF) {
          const FF = this._options[KF];
          Array.isArray(FF) && (this._options[KF] = FF.slice(0))
        }
        this.stencil.copyTo(cF.stencil);
        for (const KF in this._textures) cF.setTexture(KF, this._textures[KF]);
        for (const KF in this._internalTextures) cF.setInternalTexture(KF, this._internalTextures[KF]);
        for (const KF in this._textureArrays) cF.setTextureArray(KF, this._textureArrays[KF]);
        for (const KF in this._externalTextures) cF.setExternalTexture(KF, this._externalTextures[KF]);
        for (const KF in this._ints) cF.setInt(KF, this._ints[KF]);
        for (const KF in this._uints) cF.setUInt(KF, this._uints[KF]);
        for (const KF in this._floats) cF.setFloat(KF, this._floats[KF]);
        for (const KF in this._floatsArrays) cF.setFloats(KF, this._floatsArrays[KF]);
        for (const KF in this._colors3) cF.setColor3(KF, this._colors3[KF]);
        for (const KF in this._colors3Arrays) cF._colors3Arrays[KF] = this._colors3Arrays[KF];
        for (const KF in this._colors4) cF.setColor4(KF, this._colors4[KF]);
        for (const KF in this._colors4Arrays) cF._colors4Arrays[KF] = this._colors4Arrays[KF];
        for (const KF in this._vectors2) cF.setVector2(KF, this._vectors2[KF]);
        for (const KF in this._vectors3) cF.setVector3(KF, this._vectors3[KF]);
        for (const KF in this._vectors4) cF.setVector4(KF, this._vectors4[KF]);
        for (const KF in this._quaternions) cF.setQuaternion(KF, this._quaternions[KF]);
        for (const KF in this._quaternionsArrays) cF._quaternionsArrays[KF] = this._quaternionsArrays[KF];
        for (const KF in this._matrices) cF.setMatrix(KF, this._matrices[KF]);
        for (const KF in this._matrixArrays) cF._matrixArrays[KF] = this._matrixArrays[KF].slice();
        for (const KF in this._matrices3x3) cF.setMatrix3x3(KF, this._matrices3x3[KF]);
        for (const KF in this._matrices2x2) cF.setMatrix2x2(KF, this._matrices2x2[KF]);
        for (const KF in this._vectors2Arrays) cF.setArray2(KF, this._vectors2Arrays[KF]);
        for (const KF in this._vectors3Arrays) cF.setArray3(KF, this._vectors3Arrays[KF]);
        for (const KF in this._vectors4Arrays) cF.setArray4(KF, this._vectors4Arrays[KF]);
        for (const KF in this._uniformBuffers) cF.setUniformBuffer(KF, this._uniformBuffers[KF]);
        for (const KF in this._textureSamplers) cF.setTextureSampler(KF, this._textureSamplers[KF]);
        for (const KF in this._storageBuffers) cF.setStorageBuffer(KF, this._storageBuffers[KF]);
        return cF
      }
      dispose(FF, cF, IF) {
        if (cF) {
          let FF;
          for (FF in this._textures) this._textures[FF].dispose();
          for (FF in this._internalTextures) this._internalTextures[FF].dispose();
          for (FF in this._textureArrays) {
            const cF = this._textureArrays[FF];
            for (let FF = 0; FF < cF.length; FF++) cF[FF].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(FF, cF, IF)
      }
      serialize() {
        const FF = KF.b.Serialize(this);
        let cF;
        for (cF in FF.customType = "BABYLON.ShaderMaterial", FF.uniqueId = this.uniqueId, FF.options = this._options, FF.shaderPath = this._shaderPath, FF.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, FF.stencil = this.stencil.serialize(), FF.textures = {}, this._textures) FF.textures[cF] = this._textures[cF].serialize();
        for (cF in FF.textureArrays = {}, this._textureArrays) {
          FF.textureArrays[cF] = [];
          const IF = this._textureArrays[cF];
          for (let KF = 0; KF < IF.length; KF++) FF.textureArrays[cF].push(IF[KF].serialize())
        }
        for (cF in FF.ints = {}, this._ints) FF.ints[cF] = this._ints[cF];
        for (cF in FF.uints = {}, this._uints) FF.uints[cF] = this._uints[cF];
        for (cF in FF.floats = {}, this._floats) FF.floats[cF] = this._floats[cF];
        for (cF in FF.floatsArrays = {}, this._floatsArrays) FF.floatsArrays[cF] = this._floatsArrays[cF];
        for (cF in FF.colors3 = {}, this._colors3) {
          const IF = this._colors3[cF];
          FF.colors3[cF] = [IF.r, IF.g, IF.b]
        }
        for (cF in FF.colors3Arrays = {}, this._colors3Arrays) FF.colors3Arrays[cF] = this._colors3Arrays[cF];
        for (cF in FF.colors4 = {}, this._colors4) {
          const IF = this._colors4[cF];
          FF.colors4[cF] = [IF.r, IF.g, IF.b, IF.a]
        }
        for (cF in FF.colors4Arrays = {}, this._colors4Arrays) FF.colors4Arrays[cF] = this._colors4Arrays[cF];
        for (cF in FF.vectors2 = {}, this._vectors2) {
          const IF = this._vectors2[cF];
          FF.vectors2[cF] = [IF.x, IF.y]
        }
        for (cF in FF.vectors3 = {}, this._vectors3) {
          const IF = this._vectors3[cF];
          FF.vectors3[cF] = [IF.x, IF.y, IF.z]
        }
        for (cF in FF.vectors4 = {}, this._vectors4) {
          const IF = this._vectors4[cF];
          FF.vectors4[cF] = [IF.x, IF.y, IF.z, IF.w]
        }
        for (cF in FF.quaternions = {}, this._quaternions) FF.quaternions[cF] = this._quaternions[cF].fuF();
        for (cF in FF.matrices = {}, this._matrices) FF.matrices[cF] = this._matrices[cF].fuF();
        for (cF in FF.matrixArray = {}, this._matrixArrays) FF.matrixArray[cF] = this._matrixArrays[cF];
        for (cF in FF.matrices3x3 = {}, this._matrices3x3) FF.matrices3x3[cF] = this._matrices3x3[cF];
        for (cF in FF.matrices2x2 = {}, this._matrices2x2) FF.matrices2x2[cF] = this._matrices2x2[cF];
        for (cF in FF.vectors2Arrays = {}, this._vectors2Arrays) FF.vectors2Arrays[cF] = this._vectors2Arrays[cF];
        for (cF in FF.vectors3Arrays = {}, this._vectors3Arrays) FF.vectors3Arrays[cF] = this._vectors3Arrays[cF];
        for (cF in FF.vectors4Arrays = {}, this._vectors4Arrays) FF.vectors4Arrays[cF] = this._vectors4Arrays[cF];
        for (cF in FF.quaternionsArrays = {}, this._quaternionsArrays) FF.quaternionsArrays[cF] = this._quaternionsArrays[cF];
        return FF
      }
    }

    function SF(FF, cF, IF) {
      const sF = KF.b.Parse((() => new JF(FF.name, cF, FF.shaderPath, FF.options, FF.storeEffectOnSubMeshes)), FF, cF, IF);
      let uF;
      for (uF in FF.stencil && sF.stencil.parse(FF.stencil, cF, IF), FF.textures) sF.setTexture(uF, iF.e.Parse(FF.textures[uF], cF, IF));
      for (uF in FF.textureArrays) {
        const KF = FF.textureArrays[uF],
          AF = [];
        for (let FF = 0; FF < KF.length; FF++) AF.push(iF.e.Parse(KF[FF], cF, IF));
        sF.setTextureArray(uF, AF)
      }
      for (uF in FF.ints) sF.setInt(uF, FF.ints[uF]);
      for (uF in FF.uints) sF.setUInt(uF, FF.uints[uF]);
      for (uF in FF.floats) sF.setFloat(uF, FF.floats[uF]);
      for (uF in FF.floatsArrays) sF.setFloats(uF, FF.floatsArrays[uF]);
      for (uF in FF.colors3) {
        const cF = FF.colors3[uF];
        sF.setColor3(uF, {
          r: cF[0],
          g: cF[1],
          b: cF[2]
        })
      }
      for (uF in FF.colors3Arrays) {
        const cF = FF.colors3Arrays[uF].reduce(((FF, cF, IF) => (IF % 3 === 0 ? FF.push([cF]) : FF[FF.length - 1].push(cF), FF)), []).map((FF => ({
          r: FF[0],
          g: FF[1],
          b: FF[2]
        })));
        sF.setColor3Array(uF, cF)
      }
      for (uF in FF.colors4) {
        const cF = FF.colors4[uF];
        sF.setColor4(uF, {
          r: cF[0],
          g: cF[1],
          b: cF[2],
          a: cF[3]
        })
      }
      for (uF in FF.colors4Arrays) {
        const cF = FF.colors4Arrays[uF].reduce(((FF, cF, IF) => (IF % 4 === 0 ? FF.push([cF]) : FF[FF.length - 1].push(cF), FF)), []).map((FF => ({
          r: FF[0],
          g: FF[1],
          b: FF[2],
          a: FF[3]
        })));
        sF.setColor4Array(uF, cF)
      }
      for (uF in FF.vectors2) {
        const cF = FF.vectors2[uF];
        sF.setVector2(uF, {
          x: cF[0],
          y: cF[1]
        })
      }
      for (uF in FF.vectors3) {
        const cF = FF.vectors3[uF];
        sF.setVector3(uF, {
          x: cF[0],
          y: cF[1],
          z: cF[2]
        })
      }
      for (uF in FF.vectors4) {
        const cF = FF.vectors4[uF];
        sF.setVector4(uF, {
          x: cF[0],
          y: cF[1],
          z: cF[2],
          w: cF[3]
        })
      }
      for (uF in FF.quaternions) sF.setQuaternion(uF, AF.h.FromArray(FF.quaternions[uF]));
      for (uF in FF.matrices) sF.setMatrix(uF, AF.e.FromArray(FF.matrices[uF]));
      const bF = sF;
      for (uF in FF.matrixArray) bF._matrixArrays[uF] = new Float32Array(FF.matrixArray[uF]);
      for (uF in FF.matrices3x3) sF.setMatrix3x3(uF, FF.matrices3x3[uF]);
      for (uF in FF.matrices2x2) sF.setMatrix2x2(uF, FF.matrices2x2[uF]);
      for (uF in FF.vectors2Arrays) sF.setArray2(uF, FF.vectors2Arrays[uF]);
      for (uF in FF.vectors3Arrays) sF.setArray3(uF, FF.vectors3Arrays[uF]);
      for (uF in FF.vectors4Arrays) sF.setArray4(uF, FF.vectors4Arrays[uF]);
      for (uF in FF.quaternionsArrays) sF.setArray4(uF, FF.quaternionsArrays[uF]);
      return sF
    }
    async function VF(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
      return await new Promise(((sF, AF) => {
        const uF = new oF.d;
        uF.addEventListener("readystatechange", (() => {
          if (4 == uF.readyState)
            if (200 == uF.status) {
              const cF = SF(JSON.parse(uF.responseText), IF || GF.e.LastCreatedScene, KF);
              FF && (cF.name = FF), sF(cF)
            } else AF("Unable to load the ShaderMaterial")
        })), uF.open("GET", cF), uF.send()
      }))
    }
    async function tF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const KF = this?.SnippetUrl ?? JF.SnippetUrl;
      return await new Promise(((sF, AF) => {
        const uF = new oF.d;
        uF.addEventListener("readystatechange", (() => {
          if (4 == uF.readyState)
            if (200 == uF.status) {
              const KF = JSON.parse(JSON.parse(uF.responseText).jsonPayload),
                AF = SF(JSON.parse(KF.shaderMaterial), cF || GF.e.LastCreatedScene, IF);
              AF.snippetId = FF, sF(AF)
            } else AF("Unable to load the snippet " + FF)
        })), uF.open("GET", KF + "/" + FF.replace(/#/g, "/")), uF.send()
      }))
    }
    JF.SnippetUrl = "https://snippet.babylonjs.com";
    const RF = tF;
    let pF = !1;

    function fF() {
      pF || (pF = !0, JF.Parse = SF, JF.ParseFromFileAsync = VF, JF.ParseFromSnippetAsync = tF, JF.CreateFromSnippetAsync = RF, (0, zF.i)("BABYLON.ShaderMaterial", JF))
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);