export const id = 306;
export const ids = [306];
export const modules = {
  43001: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => wC,
      d: () => xC,
      h: () => RC,
      l: () => EC,
      m: () => XC,
      o: () => iC
    });
    var oC = lC(42557),
      aC = lC(42644),
      PC = lC(39144),
      AC = lC(42704),
      KC = lC(43006),
      LC = lC(42892),
      vC = lC(42594),
      bC = lC(42890),
      cC = lC(39165),
      hC = lC(42880),
      kC = lC(42873),
      QC = lC(42902),
      rC = lC(39182);
    const yC = {
      effect: null,
      subMesh: null
    };
    class iC extends bC.b {
      constructor(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(CC, DC, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new PC.d, this._cachedWorldViewProjectionMatrix = new PC.d, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = lC, this._options = {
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
          ...oC
        }
      }
      get shaderPath() {
        return this._shaderPath
      }
      set shaderPath(CC) {
        this._shaderPath = CC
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
      _checkUniform(CC) {
        -1 === this._options.uniforms.indexOf(CC) && this._options.uniforms.push(CC)
      }
      setTexture(CC, DC) {
        return -1 === this._options.samplers.indexOf(CC) && this._options.samplers.push(CC), this._textures[CC] = DC, this
      }
      setInternalTexture(CC, DC) {
        return -1 === this._options.samplers.indexOf(CC) && this._options.samplers.push(CC), this._internalTextures[CC] = DC, this
      }
      removeTexture(CC) {
        delete this._textures[CC]
      }
      setTextureArray(CC, DC) {
        return -1 === this._options.samplers.indexOf(CC) && this._options.samplers.push(CC), this._checkUniform(CC), this._textureArrays[CC] = DC, this
      }
      setExternalTexture(CC, DC) {
        return -1 === this._options.externalTextures.indexOf(CC) && this._options.externalTextures.push(CC), this._externalTextures[CC] = DC, this
      }
      setFloat(CC, DC) {
        return this._checkUniform(CC), this._floats[CC] = DC, this
      }
      setInt(CC, DC) {
        return this._checkUniform(CC), this._ints[CC] = DC, this
      }
      setUInt(CC, DC) {
        return this._checkUniform(CC), this._uints[CC] = DC, this
      }
      setFloats(CC, DC) {
        return this._checkUniform(CC), this._floatsArrays[CC] = DC, this
      }
      setColor3(CC, DC) {
        return this._checkUniform(CC), this._colors3[CC] = DC, this
      }
      setColor3Array(CC, DC) {
        return this._checkUniform(CC), this._colors3Arrays[CC] = DC.reduce(((CC, DC) => (CC.push(DC.r, DC.g, DC.b), CC)), []), this
      }
      setColor4(CC, DC) {
        return this._checkUniform(CC), this._colors4[CC] = DC, this
      }
      setColor4Array(CC, DC) {
        return this._checkUniform(CC), this._colors4Arrays[CC] = DC.reduce(((CC, DC) => (CC.push(DC.r, DC.g, DC.b, DC.a), CC)), []), this
      }
      setVector2(CC, DC) {
        return this._checkUniform(CC), this._vectors2[CC] = DC, this
      }
      setVector3(CC, DC) {
        return this._checkUniform(CC), this._vectors3[CC] = DC, this
      }
      setVector4(CC, DC) {
        return this._checkUniform(CC), this._vectors4[CC] = DC, this
      }
      setQuaternion(CC, DC) {
        return this._checkUniform(CC), this._quaternions[CC] = DC, this
      }
      setQuaternionArray(CC, DC) {
        return this._checkUniform(CC), this._quaternionsArrays[CC] = DC.reduce(((CC, DC) => (DC.toArray(CC, CC.length), CC)), []), this
      }
      setMatrix(CC, DC) {
        return this._checkUniform(CC), this._matrices[CC] = DC, this
      }
      setMatrices(CC, DC) {
        this._checkUniform(CC);
        const lC = new Float32Array(16 * DC.length);
        for (let oC = 0; oC < DC.length; oC++) {
          DC[oC].copyToArray(lC, 16 * oC)
        }
        return this._matrixArrays[CC] = lC, this
      }
      setMatrix3x3(CC, DC) {
        return this._checkUniform(CC), this._matrices3x3[CC] = DC, this
      }
      setMatrix2x2(CC, DC) {
        return this._checkUniform(CC), this._matrices2x2[CC] = DC, this
      }
      setArray2(CC, DC) {
        return this._checkUniform(CC), this._vectors2Arrays[CC] = DC, this
      }
      setArray3(CC, DC) {
        return this._checkUniform(CC), this._vectors3Arrays[CC] = DC, this
      }
      setArray4(CC, DC) {
        return this._checkUniform(CC), this._vectors4Arrays[CC] = DC, this
      }
      setUniformBuffer(CC, DC) {
        return -1 === this._options.uniformBuffers.indexOf(CC) && this._options.uniformBuffers.push(CC), this._uniformBuffers[CC] = DC, this
      }
      setTextureSampler(CC, DC) {
        return -1 === this._options.samplerObjects.indexOf(CC) && this._options.samplerObjects.push(CC), this._textureSamplers[CC] = DC, this
      }
      setStorageBuffer(CC, DC) {
        return -1 === this._options.storageBuffers.indexOf(CC) && this._options.storageBuffers.push(CC), this._storageBuffers[CC] = DC, this
      }
      setDefine(CC, DC) {
        const lC = CC.trimEnd() + " ",
          oC = this.options.defines.findIndex((DC => DC === CC || DC.startsWith(lC)));
        return oC >= 0 && this.options.defines.splice(oC, 1), ("boolean" !== typeof DC || DC) && this.options.defines.push(lC + DC), this
      }
      isReadyForSubMesh(CC, DC, lC) {
        return this.isReady(CC, lC, DC)
      }
      isReady(CC, DC, lC) {
        const oC = lC && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const CC = oC ? lC._drawWrapper : this._drawWrapper;
          if (CC.effect && CC._wasPreviouslyReady && CC._wasPreviouslyUsingInstances === DC) return !0
        }
        const PC = this.YV(),
          KC = PC.eQ(),
          vC = [],
          bC = [];
        let cC = null,
          rC = this._shaderPath,
          iC = this._options.uniforms,
          XC = this._options.uniformBuffers,
          RC = this._options.samplers;
        KC.getCaps().multiview && PC.activeCamera && PC.activeCamera.outputRenderTarget && PC.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, vC.push("#define MULTIVIEW"), -1 !== iC.indexOf("viewProjection") && -1 === iC.indexOf("viewProjectionR") && iC.push("viewProjectionR"));
        for (let aC = 0; aC < this._options.defines.length; aC++) {
          const CC = 0 === this._options.defines[aC].indexOf("#define") ? this._options.defines[aC] : `#define ${this._options.defines[aC]}`;
          vC.push(CC)
        }
        for (let aC = 0; aC < this._options.attributes.length; aC++) bC.push(this._options.attributes[aC]);
        if (CC && CC.isVerticesDataPresent(AC.l.ColorKind) && (-1 === bC.indexOf(AC.l.ColorKind) && bC.push(AC.l.ColorKind), vC.push("#define VERTEXCOLOR")), DC && (vC.push("#define INSTANCES"), (0, kC.vb)(bC, this._materialHelperNeedsPreviousMatrices), CC?.hasThinInstances && (vC.push("#define THIN_INSTANCES"), CC && CC.isVerticesDataPresent(AC.l.ColorInstanceKind) && (bC.push(AC.l.ColorInstanceKind), vC.push("#define INSTANCESCOLOR")))), CC && CC.useBones && CC.computeBonesUsingShaders && CC.skeleton) {
          bC.push(AC.l.MatricesIndicesKind), bC.push(AC.l.MatricesWeightsKind), CC.numBoneInfluencers > 4 && (bC.push(AC.l.MatricesIndicesExtraKind), bC.push(AC.l.MatricesWeightsExtraKind));
          const DC = CC.skeleton;
          vC.push("#define NUM_BONE_INFLUENCERS " + CC.numBoneInfluencers), cC = new LC.b, cC.addCPUSkinningFallback(0, CC), DC.isUsingTextureForMatrices ? (vC.push("#define BONETEXTURE"), -1 === iC.indexOf("boneTextureInfo") && iC.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (vC.push("#define BonesPerMesh " + (DC.bones.length + 1)), -1 === iC.indexOf("mBones") && iC.push("mBones"))
        } else vC.push("#define NUM_BONE_INFLUENCERS 0");
        let EC = 0;
        const xC = CC ? CC.morphTargetManager : null;
        if (xC) {
          const DC = -1 !== vC.indexOf("#define UV1"),
            lC = -1 !== vC.indexOf("#define UV2"),
            oC = -1 !== vC.indexOf("#define TANGENT"),
            aC = -1 !== vC.indexOf("#define NORMAL"),
            PC = -1 !== vC.indexOf("#define VERTEXCOLOR");
          EC = (0, kC.S)(xC, vC, bC, CC, !0, aC, oC, DC, lC, PC), xC.isUsingTextureForTargets && (-1 === iC.indexOf("morphTargetTextureIndices") && iC.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), EC > 0 && (iC = iC.slice(), iC.push("morphTargetInfluences"), iC.push("morphTargetCount"), iC.push("morphTargetTextureInfo"), iC.push("morphTargetTextureIndices"))
        } else vC.push("#define NUM_MORPH_INFLUENCERS 0");
        if (CC) {
          const lC = CC.bakedVertexAnimationManager;
          lC && lC.isEnabled && (vC.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === iC.indexOf("bakedVertexAnimationSettings") && iC.push("bakedVertexAnimationSettings"), -1 === iC.indexOf("bakedVertexAnimationTextureSizeInverted") && iC.push("bakedVertexAnimationTextureSizeInverted"), -1 === iC.indexOf("bakedVertexAnimationTime") && iC.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), DC && bC.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const aC in this._textures)
          if (!this._textures[aC].isReady()) return !1;
        for (const aC in this._internalTextures)
          if (!this._internalTextures[aC].isReady) return !1;
        CC && this.needAlphaTestingForMesh(CC) && vC.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, hC.b)(iC), (0, hC.f)(this, PC, vC)), PC.fogEnabled && CC?.applyFog && PC.fogMode !== aC.e.FOGMODE_NONE && (vC.push("#define FOG"), -1 === iC.indexOf("view") && iC.push("view"), -1 === iC.indexOf("vFogInfos") && iC.push("vFogInfos"), -1 === iC.indexOf("vFogColor") && iC.push("vFogColor")), this._useLogarithmicDepth && (vC.push("#define LOGARITHMICDEPTH"), -1 === iC.indexOf("logarithmicDepthConstant") && iC.push("logarithmicDepthConstant"));
        const nC = lC ? lC.getRenderingMesh() : CC;
        if (nC && this.useVertexPulling) {
          const CC = nC.geometry;
          CC && (this._vertexPullingMetadata = (0, QC.h)(CC), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((CC, DC) => {
            iC.push(`vp_${DC}_info`)
          }))), vC.push("#define USE_VERTEX_PULLING");
          const DC = nC.geometry?.getIndexBuffer();
          DC && !nC.isUnIndexed && (vC.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), DC.is32Bits && vC.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (iC = iC.slice(), XC = XC.slice(), RC = RC.slice(), rC = this.customShaderNameResolve(this.name, iC, XC, RC, vC, bC));
        const wC = oC ? lC._getDrawWrapper(void 0, !0) : this._drawWrapper,
          uC = wC?.effect ?? null,
          jC = wC?.defines ?? null,
          SC = vC.join("\n");
        let BC = uC;
        return jC !== SC && (BC = KC.createEffect(rC, {
          attributes: bC,
          uniformsNames: iC,
          uniformBuffersNames: XC,
          samplers: RC,
          defines: SC,
          fallbacks: cC,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: EC
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, KC), oC ? lC.setEffect(BC, SC, this._materialContext) : wC && wC.setEffect(BC, SC), this._onEffectCreatedObservable && (yC.effect = BC, yC.subMesh = lC ?? CC?.PU[0] ?? null, this._onEffectCreatedObservable.notifyObservers(yC))), wC._wasPreviouslyUsingInstances = !!DC, !!BC?.isReady() && (uC !== BC && PC.resetCachedMaterial(), wC._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(CC, DC) {
        const lC = DC ?? this.getEffect();
        if (!lC) return;
        const oC = this._options.uniforms; - 1 !== oC.indexOf("world") && lC.setMatrix("world", CC);
        const aC = this.YV(); - 1 !== oC.indexOf("worldView") && (CC.multiplyToRef(aC.getViewMatrix(), this._cachedWorldViewMatrix), lC.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== oC.indexOf("worldViewProjection") && (CC.multiplyToRef(aC.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), lC.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== oC.indexOf("view") && lC.setMatrix("view", aC.getViewMatrix())
      }
      bindForSubMesh(CC, DC, lC) {
        this.bind(CC, DC, lC._drawWrapperOverride?.effect, lC)
      }
      bind(CC, DC, lC, oC) {
        const aC = oC && this._storeEffectOnSubMeshes,
          PC = lC ?? (aC ? oC.effect : this.getEffect());
        if (!PC) return;
        const AC = this.YV();
        this._activeEffect = PC, this.bindOnlyWorldMatrix(CC, lC);
        const KC = this._options.uniformBuffers;
        let LC = !1;
        if (PC && KC && KC.length > 0 && AC.eQ().supportsUniformBuffers)
          for (let bC = 0; bC < KC.length; ++bC) {
            switch (KC[bC]) {
              case "Mesh":
                DC && (DC.getMeshUniformBuffer().bindToEffect(PC, "Mesh"), DC.transferToEffect(CC));
                break;
              case "Scene":
                (0, kC.z)(PC, AC.getSceneUniformBuffer()), AC.finalizeSceneUbo(), LC = !0
            }
          }
        const vC = DC && aC ? this._mustRebind(AC, PC, oC, DC.visibility) : AC.getCachedMaterial() !== this;
        if (PC && vC) {
          let CC;
          for (CC in LC || -1 === this._options.uniforms.indexOf("view") || PC.setMatrix("view", AC.getViewMatrix()), LC || -1 === this._options.uniforms.indexOf("projection") || PC.setMatrix("projection", AC.getProjectionMatrix()), LC || -1 === this._options.uniforms.indexOf("viewProjection") || (PC.setMatrix("viewProjection", AC.getTransformMatrix()), this._multiview && PC.setMatrix("viewProjectionR", AC._transformMatrixR)), AC.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && PC.setVector3("cameraPosition", AC.activeCamera.globalPosition), (0, kC.f)(DC, PC), (0, hC.c)(PC, this, AC), this._vertexPullingMetadata && (0, QC.d)(PC, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, kC.u)(aC ? oC.materialDefines : PC.defines, PC, AC), DC && (0, kC.i)(AC, DC, PC), this._textures) PC.setTexture(CC, this._textures[CC]);
          for (CC in this._internalTextures) PC._bindTexture(CC, this._internalTextures[CC]);
          for (CC in this._textureArrays) PC.setTextureArray(CC, this._textureArrays[CC]);
          for (CC in this._ints) PC.setInt(CC, this._ints[CC]);
          for (CC in this._uints) PC.setUInt(CC, this._uints[CC]);
          for (CC in this._floats) PC.setFloat(CC, this._floats[CC]);
          for (CC in this._floatsArrays) PC.setArray(CC, this._floatsArrays[CC]);
          for (CC in this._colors3) PC.setColor3(CC, this._colors3[CC]);
          for (CC in this._colors3Arrays) PC.setArray3(CC, this._colors3Arrays[CC]);
          for (CC in this._colors4) {
            const DC = this._colors4[CC];
            PC.setFloat4(CC, DC.r, DC.g, DC.b, DC.a)
          }
          for (CC in this._colors4Arrays) PC.setArray4(CC, this._colors4Arrays[CC]);
          for (CC in this._vectors2) PC.setVector2(CC, this._vectors2[CC]);
          for (CC in this._vectors3) PC.setVector3(CC, this._vectors3[CC]);
          for (CC in this._vectors4) PC.setVector4(CC, this._vectors4[CC]);
          for (CC in this._quaternions) PC.setQuaternion(CC, this._quaternions[CC]);
          for (CC in this._matrices) PC.setMatrix(CC, this._matrices[CC]);
          for (CC in this._matrixArrays) PC.setMatrices(CC, this._matrixArrays[CC]);
          for (CC in this._matrices3x3) PC.setMatrix3x3(CC, this._matrices3x3[CC]);
          for (CC in this._matrices2x2) PC.setMatrix2x2(CC, this._matrices2x2[CC]);
          for (CC in this._vectors2Arrays) PC.setArray2(CC, this._vectors2Arrays[CC]);
          for (CC in this._vectors3Arrays) PC.setArray3(CC, this._vectors3Arrays[CC]);
          for (CC in this._vectors4Arrays) PC.setArray4(CC, this._vectors4Arrays[CC]);
          for (CC in this._quaternionsArrays) PC.setArray4(CC, this._quaternionsArrays[CC]);
          for (CC in this._uniformBuffers) {
            const DC = this._uniformBuffers[CC].getBuffer();
            DC && PC.bindUniformBuffer(DC, CC)
          }
          const lC = AC.eQ(),
            KC = lC.setExternalTexture;
          if (KC)
            for (CC in this._externalTextures) KC.call(lC, CC, this._externalTextures[CC]);
          const vC = lC.setTextureSampler;
          if (vC)
            for (CC in this._textureSamplers) vC.call(lC, CC, this._textureSamplers[CC]);
          const bC = lC.setStorageBuffer;
          if (bC)
            for (CC in this._storageBuffers) bC.call(lC, CC, this._storageBuffers[CC])
        }
        if (PC && DC && (vC || !this.isFrozen)) {
          (0, kC.v)(DC, PC), DC.morphTargetManager && DC.morphTargetManager.isUsingTextureForTargets && DC.morphTargetManager._bind(PC);
          const CC = DC.bakedVertexAnimationManager;
          if (CC && CC.isEnabled) {
            const CC = aC ? oC._drawWrapper : this._drawWrapper;
            DC.bakedVertexAnimationManager?.bind(PC, !!CC._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(DC, PC, oC)
      }
      getActiveTextures() {
        const CC = super.getActiveTextures();
        for (const DC in this._textures) CC.push(this._textures[DC]);
        for (const DC in this._textureArrays) {
          const lC = this._textureArrays[DC];
          for (let DC = 0; DC < lC.length; DC++) CC.push(lC[DC])
        }
        return CC
      }
      hasTexture(CC) {
        if (super.hasTexture(CC)) return !0;
        for (const lC in this._textures)
          if (this._textures[lC] === CC) return !0;
        const DC = CC.getInternalTexture();
        for (const lC in this._internalTextures)
          if (this._internalTextures[lC] === DC) return !0;
        for (const lC in this._textureArrays) {
          const DC = this._textureArrays[lC];
          for (let lC = 0; lC < DC.length; lC++)
            if (DC[lC] === CC) return !0
        }
        return !1
      }
      clone(CC) {
        const DC = oC.e.Clone((() => new iC(CC, this.YV(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        DC.name = CC, DC.id = CC, "object" === typeof DC._shaderPath && (DC._shaderPath = {
          ...DC._shaderPath
        }), this._options = {
          ...this._options
        };
        const lC = Object.keys(this._options);
        for (const oC of lC) {
          const CC = this._options[oC];
          Array.isArray(CC) && (this._options[oC] = CC.slice(0))
        }
        this.stencil.copyTo(DC.stencil);
        for (const oC in this._textures) DC.setTexture(oC, this._textures[oC]);
        for (const oC in this._internalTextures) DC.setInternalTexture(oC, this._internalTextures[oC]);
        for (const oC in this._textureArrays) DC.setTextureArray(oC, this._textureArrays[oC]);
        for (const oC in this._externalTextures) DC.setExternalTexture(oC, this._externalTextures[oC]);
        for (const oC in this._ints) DC.setInt(oC, this._ints[oC]);
        for (const oC in this._uints) DC.setUInt(oC, this._uints[oC]);
        for (const oC in this._floats) DC.setFloat(oC, this._floats[oC]);
        for (const oC in this._floatsArrays) DC.setFloats(oC, this._floatsArrays[oC]);
        for (const oC in this._colors3) DC.setColor3(oC, this._colors3[oC]);
        for (const oC in this._colors3Arrays) DC._colors3Arrays[oC] = this._colors3Arrays[oC];
        for (const oC in this._colors4) DC.setColor4(oC, this._colors4[oC]);
        for (const oC in this._colors4Arrays) DC._colors4Arrays[oC] = this._colors4Arrays[oC];
        for (const oC in this._vectors2) DC.setVector2(oC, this._vectors2[oC]);
        for (const oC in this._vectors3) DC.setVector3(oC, this._vectors3[oC]);
        for (const oC in this._vectors4) DC.setVector4(oC, this._vectors4[oC]);
        for (const oC in this._quaternions) DC.setQuaternion(oC, this._quaternions[oC]);
        for (const oC in this._quaternionsArrays) DC._quaternionsArrays[oC] = this._quaternionsArrays[oC];
        for (const oC in this._matrices) DC.setMatrix(oC, this._matrices[oC]);
        for (const oC in this._matrixArrays) DC._matrixArrays[oC] = this._matrixArrays[oC].slice();
        for (const oC in this._matrices3x3) DC.setMatrix3x3(oC, this._matrices3x3[oC]);
        for (const oC in this._matrices2x2) DC.setMatrix2x2(oC, this._matrices2x2[oC]);
        for (const oC in this._vectors2Arrays) DC.setArray2(oC, this._vectors2Arrays[oC]);
        for (const oC in this._vectors3Arrays) DC.setArray3(oC, this._vectors3Arrays[oC]);
        for (const oC in this._vectors4Arrays) DC.setArray4(oC, this._vectors4Arrays[oC]);
        for (const oC in this._uniformBuffers) DC.setUniformBuffer(oC, this._uniformBuffers[oC]);
        for (const oC in this._textureSamplers) DC.setTextureSampler(oC, this._textureSamplers[oC]);
        for (const oC in this._storageBuffers) DC.setStorageBuffer(oC, this._storageBuffers[oC]);
        return DC
      }
      dispose(CC, DC, lC) {
        if (DC) {
          let CC;
          for (CC in this._textures) this._textures[CC].dispose();
          for (CC in this._internalTextures) this._internalTextures[CC].dispose();
          for (CC in this._textureArrays) {
            const DC = this._textureArrays[CC];
            for (let CC = 0; CC < DC.length; CC++) DC[CC].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(CC, DC, lC)
      }
      serialize() {
        const CC = oC.e.Serialize(this);
        let DC;
        for (DC in CC.customType = "BABYLON.ShaderMaterial", CC.uniqueId = this.uniqueId, CC.options = this._options, CC.shaderPath = this._shaderPath, CC.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, CC.stencil = this.stencil.serialize(), CC.textures = {}, this._textures) CC.textures[DC] = this._textures[DC].serialize();
        for (DC in CC.textureArrays = {}, this._textureArrays) {
          CC.textureArrays[DC] = [];
          const lC = this._textureArrays[DC];
          for (let oC = 0; oC < lC.length; oC++) CC.textureArrays[DC].push(lC[oC].serialize())
        }
        for (DC in CC.ints = {}, this._ints) CC.ints[DC] = this._ints[DC];
        for (DC in CC.uints = {}, this._uints) CC.uints[DC] = this._uints[DC];
        for (DC in CC.floats = {}, this._floats) CC.floats[DC] = this._floats[DC];
        for (DC in CC.floatsArrays = {}, this._floatsArrays) CC.floatsArrays[DC] = this._floatsArrays[DC];
        for (DC in CC.colors3 = {}, this._colors3) {
          const lC = this._colors3[DC];
          CC.colors3[DC] = [lC.r, lC.g, lC.b]
        }
        for (DC in CC.colors3Arrays = {}, this._colors3Arrays) CC.colors3Arrays[DC] = this._colors3Arrays[DC];
        for (DC in CC.colors4 = {}, this._colors4) {
          const lC = this._colors4[DC];
          CC.colors4[DC] = [lC.r, lC.g, lC.b, lC.a]
        }
        for (DC in CC.colors4Arrays = {}, this._colors4Arrays) CC.colors4Arrays[DC] = this._colors4Arrays[DC];
        for (DC in CC.vectors2 = {}, this._vectors2) {
          const lC = this._vectors2[DC];
          CC.vectors2[DC] = [lC.x, lC.y]
        }
        for (DC in CC.vectors3 = {}, this._vectors3) {
          const lC = this._vectors3[DC];
          CC.vectors3[DC] = [lC.x, lC.y, lC.z]
        }
        for (DC in CC.vectors4 = {}, this._vectors4) {
          const lC = this._vectors4[DC];
          CC.vectors4[DC] = [lC.x, lC.y, lC.z, lC.w]
        }
        for (DC in CC.quaternions = {}, this._quaternions) CC.quaternions[DC] = this._quaternions[DC].OaC();
        for (DC in CC.matrices = {}, this._matrices) CC.matrices[DC] = this._matrices[DC].OaC();
        for (DC in CC.matrixArray = {}, this._matrixArrays) CC.matrixArray[DC] = this._matrixArrays[DC];
        for (DC in CC.matrices3x3 = {}, this._matrices3x3) CC.matrices3x3[DC] = this._matrices3x3[DC];
        for (DC in CC.matrices2x2 = {}, this._matrices2x2) CC.matrices2x2[DC] = this._matrices2x2[DC];
        for (DC in CC.vectors2Arrays = {}, this._vectors2Arrays) CC.vectors2Arrays[DC] = this._vectors2Arrays[DC];
        for (DC in CC.vectors3Arrays = {}, this._vectors3Arrays) CC.vectors3Arrays[DC] = this._vectors3Arrays[DC];
        for (DC in CC.vectors4Arrays = {}, this._vectors4Arrays) CC.vectors4Arrays[DC] = this._vectors4Arrays[DC];
        for (DC in CC.quaternionsArrays = {}, this._quaternionsArrays) CC.quaternionsArrays[DC] = this._quaternionsArrays[DC];
        return CC
      }
    }

    function XC(CC, DC, lC) {
      const aC = oC.e.Parse((() => new iC(CC.name, DC, CC.shaderPath, CC.options, CC.storeEffectOnSubMeshes)), CC, DC, lC);
      let AC;
      for (AC in CC.stencil && aC.stencil.parse(CC.stencil, DC, lC), CC.textures) aC.setTexture(AC, KC.c.Parse(CC.textures[AC], DC, lC));
      for (AC in CC.textureArrays) {
        const oC = CC.textureArrays[AC],
          PC = [];
        for (let CC = 0; CC < oC.length; CC++) PC.push(KC.c.Parse(oC[CC], DC, lC));
        aC.setTextureArray(AC, PC)
      }
      for (AC in CC.ints) aC.setInt(AC, CC.ints[AC]);
      for (AC in CC.uints) aC.setUInt(AC, CC.uints[AC]);
      for (AC in CC.floats) aC.setFloat(AC, CC.floats[AC]);
      for (AC in CC.floatsArrays) aC.setFloats(AC, CC.floatsArrays[AC]);
      for (AC in CC.colors3) {
        const DC = CC.colors3[AC];
        aC.setColor3(AC, {
          r: DC[0],
          g: DC[1],
          b: DC[2]
        })
      }
      for (AC in CC.colors3Arrays) {
        const DC = CC.colors3Arrays[AC].reduce(((CC, DC, lC) => (lC % 3 === 0 ? CC.push([DC]) : CC[CC.length - 1].push(DC), CC)), []).map((CC => ({
          r: CC[0],
          g: CC[1],
          b: CC[2]
        })));
        aC.setColor3Array(AC, DC)
      }
      for (AC in CC.colors4) {
        const DC = CC.colors4[AC];
        aC.setColor4(AC, {
          r: DC[0],
          g: DC[1],
          b: DC[2],
          a: DC[3]
        })
      }
      for (AC in CC.colors4Arrays) {
        const DC = CC.colors4Arrays[AC].reduce(((CC, DC, lC) => (lC % 4 === 0 ? CC.push([DC]) : CC[CC.length - 1].push(DC), CC)), []).map((CC => ({
          r: CC[0],
          g: CC[1],
          b: CC[2],
          a: CC[3]
        })));
        aC.setColor4Array(AC, DC)
      }
      for (AC in CC.vectors2) {
        const DC = CC.vectors2[AC];
        aC.setVector2(AC, {
          x: DC[0],
          y: DC[1]
        })
      }
      for (AC in CC.vectors3) {
        const DC = CC.vectors3[AC];
        aC.setVector3(AC, {
          x: DC[0],
          y: DC[1],
          z: DC[2]
        })
      }
      for (AC in CC.vectors4) {
        const DC = CC.vectors4[AC];
        aC.setVector4(AC, {
          x: DC[0],
          y: DC[1],
          z: DC[2],
          w: DC[3]
        })
      }
      for (AC in CC.quaternions) aC.setQuaternion(AC, PC.e.FromArray(CC.quaternions[AC]));
      for (AC in CC.matrices) aC.setMatrix(AC, PC.d.FromArray(CC.matrices[AC]));
      const LC = aC;
      for (AC in CC.matrixArray) LC._matrixArrays[AC] = new Float32Array(CC.matrixArray[AC]);
      for (AC in CC.matrices3x3) aC.setMatrix3x3(AC, CC.matrices3x3[AC]);
      for (AC in CC.matrices2x2) aC.setMatrix2x2(AC, CC.matrices2x2[AC]);
      for (AC in CC.vectors2Arrays) aC.setArray2(AC, CC.vectors2Arrays[AC]);
      for (AC in CC.vectors3Arrays) aC.setArray3(AC, CC.vectors3Arrays[AC]);
      for (AC in CC.vectors4Arrays) aC.setArray4(AC, CC.vectors4Arrays[AC]);
      for (AC in CC.quaternionsArrays) aC.setArray4(AC, CC.quaternionsArrays[AC]);
      return aC
    }
    async function RC(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
      return await new Promise(((aC, PC) => {
        const AC = new vC.e;
        AC.addEventListener("readystatechange", (() => {
          if (4 == AC.readyState)
            if (200 == AC.status) {
              const DC = XC(JSON.parse(AC.responseText), lC || cC.b.LastCreatedScene, oC);
              CC && (DC.name = CC), aC(DC)
            } else PC("Unable to load the ShaderMaterial")
        })), AC.open("GET", DC), AC.send()
      }))
    }
    async function EC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const oC = this?.SnippetUrl ?? iC.SnippetUrl;
      return await new Promise(((aC, PC) => {
        const AC = new vC.e;
        AC.addEventListener("readystatechange", (() => {
          if (4 == AC.readyState)
            if (200 == AC.status) {
              const oC = JSON.parse(JSON.parse(AC.responseText).jsonPayload),
                PC = XC(JSON.parse(oC.shaderMaterial), DC || cC.b.LastCreatedScene, lC);
              PC.snippetId = CC, aC(PC)
            } else PC("Unable to load the snippet " + CC)
        })), AC.open("GET", oC + "/" + CC.replace(/#/g, "/")), AC.send()
      }))
    }
    iC.SnippetUrl = "https://snippet.babylonjs.com";
    const xC = EC;
    let nC = !1;

    function wC() {
      nC || (nC = !0, iC.Parse = XC, iC.ParseFromFileAsync = RC, iC.ParseFromSnippetAsync = EC, iC.CreateFromSnippetAsync = xC, (0, rC.f)("BABYLON.ShaderMaterial", iC))
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);