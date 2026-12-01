export const id = 312;
export const ids = [312];
export const modules = {
  43242: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => OF,
      h: () => hF,
      k: () => RF,
      o: () => DF,
      r: () => JF,
      t: () => yF
    });
    var HF = pF(42835),
      oF = pF(42907),
      vF = pF(39410),
      WF = pF(42944),
      tF = pF(43248),
      KF = pF(43131),
      zF = pF(42860),
      CF = pF(43129),
      qF = pF(39427),
      gF = pF(43121),
      iF = pF(43115),
      lF = pF(43154),
      sF = pF(39443);
    const ZF = {
      effect: null,
      subMesh: null
    };
    class yF extends CF.c {
      constructor(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(FF, jF, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new vF.e, this._cachedWorldViewProjectionMatrix = new vF.e, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = pF, this._options = {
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
          ...HF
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
      setTexture(FF, jF) {
        return -1 === this._options.samplers.indexOf(FF) && this._options.samplers.push(FF), this._textures[FF] = jF, this
      }
      setInternalTexture(FF, jF) {
        return -1 === this._options.samplers.indexOf(FF) && this._options.samplers.push(FF), this._internalTextures[FF] = jF, this
      }
      removeTexture(FF) {
        delete this._textures[FF]
      }
      setTextureArray(FF, jF) {
        return -1 === this._options.samplers.indexOf(FF) && this._options.samplers.push(FF), this._checkUniform(FF), this._textureArrays[FF] = jF, this
      }
      setExternalTexture(FF, jF) {
        return -1 === this._options.externalTextures.indexOf(FF) && this._options.externalTextures.push(FF), this._externalTextures[FF] = jF, this
      }
      setFloat(FF, jF) {
        return this._checkUniform(FF), this._floats[FF] = jF, this
      }
      setInt(FF, jF) {
        return this._checkUniform(FF), this._ints[FF] = jF, this
      }
      setUInt(FF, jF) {
        return this._checkUniform(FF), this._uints[FF] = jF, this
      }
      setFloats(FF, jF) {
        return this._checkUniform(FF), this._floatsArrays[FF] = jF, this
      }
      setColor3(FF, jF) {
        return this._checkUniform(FF), this._colors3[FF] = jF, this
      }
      setColor3Array(FF, jF) {
        return this._checkUniform(FF), this._colors3Arrays[FF] = jF.reduce(((FF, jF) => (FF.push(jF.r, jF.g, jF.b), FF)), []), this
      }
      setColor4(FF, jF) {
        return this._checkUniform(FF), this._colors4[FF] = jF, this
      }
      setColor4Array(FF, jF) {
        return this._checkUniform(FF), this._colors4Arrays[FF] = jF.reduce(((FF, jF) => (FF.push(jF.r, jF.g, jF.b, jF.a), FF)), []), this
      }
      setVector2(FF, jF) {
        return this._checkUniform(FF), this._vectors2[FF] = jF, this
      }
      setVector3(FF, jF) {
        return this._checkUniform(FF), this._vectors3[FF] = jF, this
      }
      setVector4(FF, jF) {
        return this._checkUniform(FF), this._vectors4[FF] = jF, this
      }
      setQuaternion(FF, jF) {
        return this._checkUniform(FF), this._quaternions[FF] = jF, this
      }
      setQuaternionArray(FF, jF) {
        return this._checkUniform(FF), this._quaternionsArrays[FF] = jF.reduce(((FF, jF) => (jF.toArray(FF, FF.length), FF)), []), this
      }
      setMatrix(FF, jF) {
        return this._checkUniform(FF), this._matrices[FF] = jF, this
      }
      setMatrices(FF, jF) {
        this._checkUniform(FF);
        const pF = new Float32Array(16 * jF.length);
        for (let HF = 0; HF < jF.length; HF++) {
          jF[HF].copyToArray(pF, 16 * HF)
        }
        return this._matrixArrays[FF] = pF, this
      }
      setMatrix3x3(FF, jF) {
        return this._checkUniform(FF), this._matrices3x3[FF] = jF, this
      }
      setMatrix2x2(FF, jF) {
        return this._checkUniform(FF), this._matrices2x2[FF] = jF, this
      }
      setArray2(FF, jF) {
        return this._checkUniform(FF), this._vectors2Arrays[FF] = jF, this
      }
      setArray3(FF, jF) {
        return this._checkUniform(FF), this._vectors3Arrays[FF] = jF, this
      }
      setArray4(FF, jF) {
        return this._checkUniform(FF), this._vectors4Arrays[FF] = jF, this
      }
      setUniformBuffer(FF, jF) {
        return -1 === this._options.uniformBuffers.indexOf(FF) && this._options.uniformBuffers.push(FF), this._uniformBuffers[FF] = jF, this
      }
      setTextureSampler(FF, jF) {
        return -1 === this._options.samplerObjects.indexOf(FF) && this._options.samplerObjects.push(FF), this._textureSamplers[FF] = jF, this
      }
      setStorageBuffer(FF, jF) {
        return -1 === this._options.storageBuffers.indexOf(FF) && this._options.storageBuffers.push(FF), this._storageBuffers[FF] = jF, this
      }
      setDefine(FF, jF) {
        const pF = FF.trimEnd() + " ",
          HF = this.options.defines.findIndex((jF => jF === FF || jF.startsWith(pF)));
        return HF >= 0 && this.options.defines.splice(HF, 1), ("boolean" !== typeof jF || jF) && this.options.defines.push(pF + jF), this
      }
      isReadyForSubMesh(FF, jF, pF) {
        return this.isReady(FF, pF, jF)
      }
      isReady(FF, jF, pF) {
        const HF = pF && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const FF = HF ? pF._drawWrapper : this._drawWrapper;
          if (FF.effect && FF._wasPreviouslyReady && FF._wasPreviouslyUsingInstances === jF) return !0
        }
        const vF = this.TE(),
          tF = vF.Gl(),
          zF = [],
          CF = [];
        let qF = null,
          sF = this._shaderPath,
          yF = this._options.uniforms,
          JF = this._options.uniformBuffers,
          RF = this._options.samplers;
        tF.getCaps().multiview && vF.activeCamera && vF.activeCamera.outputRenderTarget && vF.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, zF.push("#define MULTIVIEW"), -1 !== yF.indexOf("viewProjection") && -1 === yF.indexOf("viewProjectionR") && yF.push("viewProjectionR"));
        for (let oF = 0; oF < this._options.defines.length; oF++) {
          const FF = 0 === this._options.defines[oF].indexOf("#define") ? this._options.defines[oF] : `#define ${this._options.defines[oF]}`;
          zF.push(FF)
        }
        for (let oF = 0; oF < this._options.attributes.length; oF++) CF.push(this._options.attributes[oF]);
        if (FF && FF.isVerticesDataPresent(WF.j.ColorKind) && (-1 === CF.indexOf(WF.j.ColorKind) && CF.push(WF.j.ColorKind), zF.push("#define VERTEXCOLOR")), jF && (zF.push("#define INSTANCES"), (0, iF.mb)(CF, this._materialHelperNeedsPreviousMatrices), FF?.hasThinInstances && (zF.push("#define THIN_INSTANCES"), FF && FF.isVerticesDataPresent(WF.j.ColorInstanceKind) && (CF.push(WF.j.ColorInstanceKind), zF.push("#define INSTANCESCOLOR")))), FF && FF.useBones && FF.computeBonesUsingShaders && FF.skeleton) {
          CF.push(WF.j.MatricesIndicesKind), CF.push(WF.j.MatricesWeightsKind), FF.numBoneInfluencers > 4 && (CF.push(WF.j.MatricesIndicesExtraKind), CF.push(WF.j.MatricesWeightsExtraKind));
          const jF = FF.skeleton;
          zF.push("#define NUM_BONE_INFLUENCERS " + FF.numBoneInfluencers), qF = new KF.b, qF.addCPUSkinningFallback(0, FF), jF.isUsingTextureForMatrices ? (zF.push("#define BONETEXTURE"), -1 === yF.indexOf("boneTextureInfo") && yF.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (zF.push("#define BonesPerMesh " + (jF.bones.length + 1)), -1 === yF.indexOf("mBones") && yF.push("mBones"))
        } else zF.push("#define NUM_BONE_INFLUENCERS 0");
        let DF = 0;
        const hF = FF ? FF.morphTargetManager : null;
        if (hF) {
          const jF = -1 !== zF.indexOf("#define UV1"),
            pF = -1 !== zF.indexOf("#define UV2"),
            HF = -1 !== zF.indexOf("#define TANGENT"),
            oF = -1 !== zF.indexOf("#define NORMAL"),
            vF = -1 !== zF.indexOf("#define VERTEXCOLOR");
          DF = (0, iF.N)(hF, zF, CF, FF, !0, oF, HF, jF, pF, vF), hF.isUsingTextureForTargets && (-1 === yF.indexOf("morphTargetTextureIndices") && yF.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), DF > 0 && (yF = yF.slice(), yF.push("morphTargetInfluences"), yF.push("morphTargetCount"), yF.push("morphTargetTextureInfo"), yF.push("morphTargetTextureIndices"))
        } else zF.push("#define NUM_MORPH_INFLUENCERS 0");
        if (FF) {
          const pF = FF.bakedVertexAnimationManager;
          pF && pF.isEnabled && (zF.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === yF.indexOf("bakedVertexAnimationSettings") && yF.push("bakedVertexAnimationSettings"), -1 === yF.indexOf("bakedVertexAnimationTextureSizeInverted") && yF.push("bakedVertexAnimationTextureSizeInverted"), -1 === yF.indexOf("bakedVertexAnimationTime") && yF.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), jF && CF.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const oF in this._textures)
          if (!this._textures[oF].isReady()) return !1;
        for (const oF in this._internalTextures)
          if (!this._internalTextures[oF].isReady) return !1;
        FF && this.needAlphaTestingForMesh(FF) && zF.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, gF.d)(yF), (0, gF.n)(this, vF, zF)), vF.fogEnabled && FF?.applyFog && vF.fogMode !== oF.e.FOGMODE_NONE && (zF.push("#define FOG"), -1 === yF.indexOf("view") && yF.push("view"), -1 === yF.indexOf("vFogInfos") && yF.push("vFogInfos"), -1 === yF.indexOf("vFogColor") && yF.push("vFogColor")), this._useLogarithmicDepth && (zF.push("#define LOGARITHMICDEPTH"), -1 === yF.indexOf("logarithmicDepthConstant") && yF.push("logarithmicDepthConstant"));
        const bF = pF ? pF.getRenderingMesh() : FF;
        if (bF && this.useVertexPulling) {
          const FF = bF.geometry;
          FF && (this._vertexPullingMetadata = (0, lF.i)(FF), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((FF, jF) => {
            yF.push(`vp_${jF}_info`)
          }))), zF.push("#define USE_VERTEX_PULLING");
          const jF = bF.geometry?.getIndexBuffer();
          jF && !bF.isUnIndexed && (zF.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), jF.is32Bits && zF.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (yF = yF.slice(), JF = JF.slice(), RF = RF.slice(), sF = this.customShaderNameResolve(this.name, yF, JF, RF, zF, CF));
        const OF = HF ? pF._getDrawWrapper(void 0, !0) : this._drawWrapper,
          YF = OF?.effect ?? null,
          XF = OF?.defines ?? null,
          QF = zF.join("\n");
        let mF = YF;
        return XF !== QF && (mF = tF.createEffect(sF, {
          attributes: CF,
          uniformsNames: yF,
          uniformBuffersNames: JF,
          samplers: RF,
          defines: QF,
          fallbacks: qF,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: DF
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, tF), HF ? pF.setEffect(mF, QF, this._materialContext) : OF && OF.setEffect(mF, QF), this._onEffectCreatedObservable && (ZF.effect = mF, ZF.subMesh = pF ?? FF?.hY[0] ?? null, this._onEffectCreatedObservable.notifyObservers(ZF))), OF._wasPreviouslyUsingInstances = !!jF, !!mF?.isReady() && (YF !== mF && vF.resetCachedMaterial(), OF._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(FF, jF) {
        const pF = jF ?? this.getEffect();
        if (!pF) return;
        const HF = this._options.uniforms; - 1 !== HF.indexOf("world") && pF.setMatrix("world", FF);
        const oF = this.TE(); - 1 !== HF.indexOf("worldView") && (FF.multiplyToRef(oF.getViewMatrix(), this._cachedWorldViewMatrix), pF.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== HF.indexOf("worldViewProjection") && (FF.multiplyToRef(oF.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), pF.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== HF.indexOf("view") && pF.setMatrix("view", oF.getViewMatrix())
      }
      bindForSubMesh(FF, jF, pF) {
        this.bind(FF, jF, pF._drawWrapperOverride?.effect, pF)
      }
      bind(FF, jF, pF, HF) {
        const oF = HF && this._storeEffectOnSubMeshes,
          vF = pF ?? (oF ? HF.effect : this.getEffect());
        if (!vF) return;
        const WF = this.TE();
        this._activeEffect = vF, this.bindOnlyWorldMatrix(FF, pF);
        const tF = this._options.uniformBuffers;
        let KF = !1;
        if (vF && tF && tF.length > 0 && WF.Gl().supportsUniformBuffers)
          for (let CF = 0; CF < tF.length; ++CF) {
            switch (tF[CF]) {
              case "Mesh":
                jF && (jF.getMeshUniformBuffer().bindToEffect(vF, "Mesh"), jF.transferToEffect(FF));
                break;
              case "Scene":
                (0, iF.w)(vF, WF.getSceneUniformBuffer()), WF.finalizeSceneUbo(), KF = !0
            }
          }
        const zF = jF && oF ? this._mustRebind(WF, vF, HF, jF.visibility) : WF.getCachedMaterial() !== this;
        if (vF && zF) {
          let FF;
          for (FF in KF || -1 === this._options.uniforms.indexOf("view") || vF.setMatrix("view", WF.getViewMatrix()), KF || -1 === this._options.uniforms.indexOf("projection") || vF.setMatrix("projection", WF.getProjectionMatrix()), KF || -1 === this._options.uniforms.indexOf("viewProjection") || (vF.setMatrix("viewProjection", WF.getTransformMatrix()), this._multiview && vF.setMatrix("viewProjectionR", WF._transformMatrixR)), WF.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && vF.setVector3("cameraPosition", WF.activeCamera.globalPosition), (0, iF.g)(jF, vF), (0, gF.g)(vF, this, WF), this._vertexPullingMetadata && (0, lF.e)(vF, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, iF.r)(oF ? HF.materialDefines : vF.defines, vF, WF), jF && (0, iF.h)(WF, jF, vF), this._textures) vF.setTexture(FF, this._textures[FF]);
          for (FF in this._internalTextures) vF._bindTexture(FF, this._internalTextures[FF]);
          for (FF in this._textureArrays) vF.setTextureArray(FF, this._textureArrays[FF]);
          for (FF in this._ints) vF.setInt(FF, this._ints[FF]);
          for (FF in this._uints) vF.setUInt(FF, this._uints[FF]);
          for (FF in this._floats) vF.setFloat(FF, this._floats[FF]);
          for (FF in this._floatsArrays) vF.setArray(FF, this._floatsArrays[FF]);
          for (FF in this._colors3) vF.setColor3(FF, this._colors3[FF]);
          for (FF in this._colors3Arrays) vF.setArray3(FF, this._colors3Arrays[FF]);
          for (FF in this._colors4) {
            const jF = this._colors4[FF];
            vF.setFloat4(FF, jF.r, jF.g, jF.b, jF.a)
          }
          for (FF in this._colors4Arrays) vF.setArray4(FF, this._colors4Arrays[FF]);
          for (FF in this._vectors2) vF.setVector2(FF, this._vectors2[FF]);
          for (FF in this._vectors3) vF.setVector3(FF, this._vectors3[FF]);
          for (FF in this._vectors4) vF.setVector4(FF, this._vectors4[FF]);
          for (FF in this._quaternions) vF.setQuaternion(FF, this._quaternions[FF]);
          for (FF in this._matrices) vF.setMatrix(FF, this._matrices[FF]);
          for (FF in this._matrixArrays) vF.setMatrices(FF, this._matrixArrays[FF]);
          for (FF in this._matrices3x3) vF.setMatrix3x3(FF, this._matrices3x3[FF]);
          for (FF in this._matrices2x2) vF.setMatrix2x2(FF, this._matrices2x2[FF]);
          for (FF in this._vectors2Arrays) vF.setArray2(FF, this._vectors2Arrays[FF]);
          for (FF in this._vectors3Arrays) vF.setArray3(FF, this._vectors3Arrays[FF]);
          for (FF in this._vectors4Arrays) vF.setArray4(FF, this._vectors4Arrays[FF]);
          for (FF in this._quaternionsArrays) vF.setArray4(FF, this._quaternionsArrays[FF]);
          for (FF in this._uniformBuffers) {
            const jF = this._uniformBuffers[FF].getBuffer();
            jF && vF.bindUniformBuffer(jF, FF)
          }
          const pF = WF.Gl(),
            tF = pF.setExternalTexture;
          if (tF)
            for (FF in this._externalTextures) tF.call(pF, FF, this._externalTextures[FF]);
          const zF = pF.setTextureSampler;
          if (zF)
            for (FF in this._textureSamplers) zF.call(pF, FF, this._textureSamplers[FF]);
          const CF = pF.setStorageBuffer;
          if (CF)
            for (FF in this._storageBuffers) CF.call(pF, FF, this._storageBuffers[FF])
        }
        if (vF && jF && (zF || !this.isFrozen)) {
          (0, iF.s)(jF, vF), jF.morphTargetManager && jF.morphTargetManager.isUsingTextureForTargets && jF.morphTargetManager._bind(vF);
          const FF = jF.bakedVertexAnimationManager;
          if (FF && FF.isEnabled) {
            const FF = oF ? HF._drawWrapper : this._drawWrapper;
            jF.bakedVertexAnimationManager?.bind(vF, !!FF._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(jF, vF, HF)
      }
      getActiveTextures() {
        const FF = super.getActiveTextures();
        for (const jF in this._textures) FF.push(this._textures[jF]);
        for (const jF in this._textureArrays) {
          const pF = this._textureArrays[jF];
          for (let jF = 0; jF < pF.length; jF++) FF.push(pF[jF])
        }
        return FF
      }
      hasTexture(FF) {
        if (super.hasTexture(FF)) return !0;
        for (const pF in this._textures)
          if (this._textures[pF] === FF) return !0;
        const jF = FF.getInternalTexture();
        for (const pF in this._internalTextures)
          if (this._internalTextures[pF] === jF) return !0;
        for (const pF in this._textureArrays) {
          const jF = this._textureArrays[pF];
          for (let pF = 0; pF < jF.length; pF++)
            if (jF[pF] === FF) return !0
        }
        return !1
      }
      clone(FF) {
        const jF = HF.b.Clone((() => new yF(FF, this.TE(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        jF.name = FF, jF.id = FF, "object" === typeof jF._shaderPath && (jF._shaderPath = {
          ...jF._shaderPath
        }), this._options = {
          ...this._options
        };
        const pF = Object.keys(this._options);
        for (const HF of pF) {
          const FF = this._options[HF];
          Array.isArray(FF) && (this._options[HF] = FF.slice(0))
        }
        this.stencil.copyTo(jF.stencil);
        for (const HF in this._textures) jF.setTexture(HF, this._textures[HF]);
        for (const HF in this._internalTextures) jF.setInternalTexture(HF, this._internalTextures[HF]);
        for (const HF in this._textureArrays) jF.setTextureArray(HF, this._textureArrays[HF]);
        for (const HF in this._externalTextures) jF.setExternalTexture(HF, this._externalTextures[HF]);
        for (const HF in this._ints) jF.setInt(HF, this._ints[HF]);
        for (const HF in this._uints) jF.setUInt(HF, this._uints[HF]);
        for (const HF in this._floats) jF.setFloat(HF, this._floats[HF]);
        for (const HF in this._floatsArrays) jF.setFloats(HF, this._floatsArrays[HF]);
        for (const HF in this._colors3) jF.setColor3(HF, this._colors3[HF]);
        for (const HF in this._colors3Arrays) jF._colors3Arrays[HF] = this._colors3Arrays[HF];
        for (const HF in this._colors4) jF.setColor4(HF, this._colors4[HF]);
        for (const HF in this._colors4Arrays) jF._colors4Arrays[HF] = this._colors4Arrays[HF];
        for (const HF in this._vectors2) jF.setVector2(HF, this._vectors2[HF]);
        for (const HF in this._vectors3) jF.setVector3(HF, this._vectors3[HF]);
        for (const HF in this._vectors4) jF.setVector4(HF, this._vectors4[HF]);
        for (const HF in this._quaternions) jF.setQuaternion(HF, this._quaternions[HF]);
        for (const HF in this._quaternionsArrays) jF._quaternionsArrays[HF] = this._quaternionsArrays[HF];
        for (const HF in this._matrices) jF.setMatrix(HF, this._matrices[HF]);
        for (const HF in this._matrixArrays) jF._matrixArrays[HF] = this._matrixArrays[HF].slice();
        for (const HF in this._matrices3x3) jF.setMatrix3x3(HF, this._matrices3x3[HF]);
        for (const HF in this._matrices2x2) jF.setMatrix2x2(HF, this._matrices2x2[HF]);
        for (const HF in this._vectors2Arrays) jF.setArray2(HF, this._vectors2Arrays[HF]);
        for (const HF in this._vectors3Arrays) jF.setArray3(HF, this._vectors3Arrays[HF]);
        for (const HF in this._vectors4Arrays) jF.setArray4(HF, this._vectors4Arrays[HF]);
        for (const HF in this._uniformBuffers) jF.setUniformBuffer(HF, this._uniformBuffers[HF]);
        for (const HF in this._textureSamplers) jF.setTextureSampler(HF, this._textureSamplers[HF]);
        for (const HF in this._storageBuffers) jF.setStorageBuffer(HF, this._storageBuffers[HF]);
        return jF
      }
      dispose(FF, jF, pF) {
        if (jF) {
          let FF;
          for (FF in this._textures) this._textures[FF].dispose();
          for (FF in this._internalTextures) this._internalTextures[FF].dispose();
          for (FF in this._textureArrays) {
            const jF = this._textureArrays[FF];
            for (let FF = 0; FF < jF.length; FF++) jF[FF].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(FF, jF, pF)
      }
      serialize() {
        const FF = HF.b.Serialize(this);
        let jF;
        for (jF in FF.customType = "BABYLON.ShaderMaterial", FF.uniqueId = this.uniqueId, FF.options = this._options, FF.shaderPath = this._shaderPath, FF.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, FF.stencil = this.stencil.serialize(), FF.textures = {}, this._textures) FF.textures[jF] = this._textures[jF].serialize();
        for (jF in FF.textureArrays = {}, this._textureArrays) {
          FF.textureArrays[jF] = [];
          const pF = this._textureArrays[jF];
          for (let HF = 0; HF < pF.length; HF++) FF.textureArrays[jF].push(pF[HF].serialize())
        }
        for (jF in FF.ints = {}, this._ints) FF.ints[jF] = this._ints[jF];
        for (jF in FF.uints = {}, this._uints) FF.uints[jF] = this._uints[jF];
        for (jF in FF.floats = {}, this._floats) FF.floats[jF] = this._floats[jF];
        for (jF in FF.floatsArrays = {}, this._floatsArrays) FF.floatsArrays[jF] = this._floatsArrays[jF];
        for (jF in FF.colors3 = {}, this._colors3) {
          const pF = this._colors3[jF];
          FF.colors3[jF] = [pF.r, pF.g, pF.b]
        }
        for (jF in FF.colors3Arrays = {}, this._colors3Arrays) FF.colors3Arrays[jF] = this._colors3Arrays[jF];
        for (jF in FF.colors4 = {}, this._colors4) {
          const pF = this._colors4[jF];
          FF.colors4[jF] = [pF.r, pF.g, pF.b, pF.a]
        }
        for (jF in FF.colors4Arrays = {}, this._colors4Arrays) FF.colors4Arrays[jF] = this._colors4Arrays[jF];
        for (jF in FF.vectors2 = {}, this._vectors2) {
          const pF = this._vectors2[jF];
          FF.vectors2[jF] = [pF.x, pF.y]
        }
        for (jF in FF.vectors3 = {}, this._vectors3) {
          const pF = this._vectors3[jF];
          FF.vectors3[jF] = [pF.x, pF.y, pF.z]
        }
        for (jF in FF.vectors4 = {}, this._vectors4) {
          const pF = this._vectors4[jF];
          FF.vectors4[jF] = [pF.x, pF.y, pF.z, pF.w]
        }
        for (jF in FF.quaternions = {}, this._quaternions) FF.quaternions[jF] = this._quaternions[jF].RvF();
        for (jF in FF.matrices = {}, this._matrices) FF.matrices[jF] = this._matrices[jF].RvF();
        for (jF in FF.matrixArray = {}, this._matrixArrays) FF.matrixArray[jF] = this._matrixArrays[jF];
        for (jF in FF.matrices3x3 = {}, this._matrices3x3) FF.matrices3x3[jF] = this._matrices3x3[jF];
        for (jF in FF.matrices2x2 = {}, this._matrices2x2) FF.matrices2x2[jF] = this._matrices2x2[jF];
        for (jF in FF.vectors2Arrays = {}, this._vectors2Arrays) FF.vectors2Arrays[jF] = this._vectors2Arrays[jF];
        for (jF in FF.vectors3Arrays = {}, this._vectors3Arrays) FF.vectors3Arrays[jF] = this._vectors3Arrays[jF];
        for (jF in FF.vectors4Arrays = {}, this._vectors4Arrays) FF.vectors4Arrays[jF] = this._vectors4Arrays[jF];
        for (jF in FF.quaternionsArrays = {}, this._quaternionsArrays) FF.quaternionsArrays[jF] = this._quaternionsArrays[jF];
        return FF
      }
    }

    function JF(FF, jF, pF) {
      const oF = HF.b.Parse((() => new yF(FF.name, jF, FF.shaderPath, FF.options, FF.storeEffectOnSubMeshes)), FF, jF, pF);
      let WF;
      for (WF in FF.stencil && oF.stencil.parse(FF.stencil, jF, pF), FF.textures) oF.setTexture(WF, tF.g.Parse(FF.textures[WF], jF, pF));
      for (WF in FF.textureArrays) {
        const HF = FF.textureArrays[WF],
          vF = [];
        for (let FF = 0; FF < HF.length; FF++) vF.push(tF.g.Parse(HF[FF], jF, pF));
        oF.setTextureArray(WF, vF)
      }
      for (WF in FF.ints) oF.setInt(WF, FF.ints[WF]);
      for (WF in FF.uints) oF.setUInt(WF, FF.uints[WF]);
      for (WF in FF.floats) oF.setFloat(WF, FF.floats[WF]);
      for (WF in FF.floatsArrays) oF.setFloats(WF, FF.floatsArrays[WF]);
      for (WF in FF.colors3) {
        const jF = FF.colors3[WF];
        oF.setColor3(WF, {
          r: jF[0],
          g: jF[1],
          b: jF[2]
        })
      }
      for (WF in FF.colors3Arrays) {
        const jF = FF.colors3Arrays[WF].reduce(((FF, jF, pF) => (pF % 3 === 0 ? FF.push([jF]) : FF[FF.length - 1].push(jF), FF)), []).map((FF => ({
          r: FF[0],
          g: FF[1],
          b: FF[2]
        })));
        oF.setColor3Array(WF, jF)
      }
      for (WF in FF.colors4) {
        const jF = FF.colors4[WF];
        oF.setColor4(WF, {
          r: jF[0],
          g: jF[1],
          b: jF[2],
          a: jF[3]
        })
      }
      for (WF in FF.colors4Arrays) {
        const jF = FF.colors4Arrays[WF].reduce(((FF, jF, pF) => (pF % 4 === 0 ? FF.push([jF]) : FF[FF.length - 1].push(jF), FF)), []).map((FF => ({
          r: FF[0],
          g: FF[1],
          b: FF[2],
          a: FF[3]
        })));
        oF.setColor4Array(WF, jF)
      }
      for (WF in FF.vectors2) {
        const jF = FF.vectors2[WF];
        oF.setVector2(WF, {
          x: jF[0],
          y: jF[1]
        })
      }
      for (WF in FF.vectors3) {
        const jF = FF.vectors3[WF];
        oF.setVector3(WF, {
          x: jF[0],
          y: jF[1],
          z: jF[2]
        })
      }
      for (WF in FF.vectors4) {
        const jF = FF.vectors4[WF];
        oF.setVector4(WF, {
          x: jF[0],
          y: jF[1],
          z: jF[2],
          w: jF[3]
        })
      }
      for (WF in FF.quaternions) oF.setQuaternion(WF, vF.f.FromArray(FF.quaternions[WF]));
      for (WF in FF.matrices) oF.setMatrix(WF, vF.e.FromArray(FF.matrices[WF]));
      const KF = oF;
      for (WF in FF.matrixArray) KF._matrixArrays[WF] = new Float32Array(FF.matrixArray[WF]);
      for (WF in FF.matrices3x3) oF.setMatrix3x3(WF, FF.matrices3x3[WF]);
      for (WF in FF.matrices2x2) oF.setMatrix2x2(WF, FF.matrices2x2[WF]);
      for (WF in FF.vectors2Arrays) oF.setArray2(WF, FF.vectors2Arrays[WF]);
      for (WF in FF.vectors3Arrays) oF.setArray3(WF, FF.vectors3Arrays[WF]);
      for (WF in FF.vectors4Arrays) oF.setArray4(WF, FF.vectors4Arrays[WF]);
      for (WF in FF.quaternionsArrays) oF.setArray4(WF, FF.quaternionsArrays[WF]);
      return oF
    }
    async function RF(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
      return await new Promise(((oF, vF) => {
        const WF = new zF.e;
        WF.addEventListener("readystatechange", (() => {
          if (4 == WF.readyState)
            if (200 == WF.status) {
              const jF = JF(JSON.parse(WF.responseText), pF || qF.e.LastCreatedScene, HF);
              FF && (jF.name = FF), oF(jF)
            } else vF("Unable to load the ShaderMaterial")
        })), WF.open("GET", jF), WF.send()
      }))
    }
    async function DF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const HF = this?.SnippetUrl ?? yF.SnippetUrl;
      return await new Promise(((oF, vF) => {
        const WF = new zF.e;
        WF.addEventListener("readystatechange", (() => {
          if (4 == WF.readyState)
            if (200 == WF.status) {
              const HF = JSON.parse(JSON.parse(WF.responseText).jsonPayload),
                vF = JF(JSON.parse(HF.shaderMaterial), jF || qF.e.LastCreatedScene, pF);
              vF.snippetId = FF, oF(vF)
            } else vF("Unable to load the snippet " + FF)
        })), WF.open("GET", HF + "/" + FF.replace(/#/g, "/")), WF.send()
      }))
    }
    yF.SnippetUrl = "https://snippet.babylonjs.com";
    const hF = DF;
    let bF = !1;

    function OF() {
      bF || (bF = !0, yF.Parse = JF, yF.ParseFromFileAsync = RF, yF.ParseFromSnippetAsync = DF, yF.CreateFromSnippetAsync = hF, (0, sF.d)("BABYLON.ShaderMaterial", yF))
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);