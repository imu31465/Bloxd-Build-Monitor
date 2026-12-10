export const id = 338;
export const ids = [338];
export const modules = {
  45228: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => iN,
      h: () => gN,
      l: () => XN,
      o: () => YN,
      q: () => RN,
      t: () => hN
    });
    var tN = eN(44795),
      ON = eN(44867),
      VN = eN(41256),
      uN = eN(44917),
      KN = eN(45237),
      HN = eN(45126),
      FN = eN(44816),
      fN = eN(45120),
      rN = eN(41274),
      dN = eN(45110),
      LN = eN(45104),
      BN = eN(45135),
      jN = eN(41304);
    const TN = {
      effect: null,
      subMesh: null
    };
    class hN extends fN.d {
      constructor(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(NN, nN, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new VN.d, this._cachedWorldViewProjectionMatrix = new VN.d, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = eN, this._options = {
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
          ...tN
        }
      }
      get shaderPath() {
        return this._shaderPath
      }
      set shaderPath(NN) {
        this._shaderPath = NN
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
      _checkUniform(NN) {
        -1 === this._options.uniforms.indexOf(NN) && this._options.uniforms.push(NN)
      }
      setTexture(NN, nN) {
        return -1 === this._options.samplers.indexOf(NN) && this._options.samplers.push(NN), this._textures[NN] = nN, this
      }
      setInternalTexture(NN, nN) {
        return -1 === this._options.samplers.indexOf(NN) && this._options.samplers.push(NN), this._internalTextures[NN] = nN, this
      }
      removeTexture(NN) {
        delete this._textures[NN]
      }
      setTextureArray(NN, nN) {
        return -1 === this._options.samplers.indexOf(NN) && this._options.samplers.push(NN), this._checkUniform(NN), this._textureArrays[NN] = nN, this
      }
      setExternalTexture(NN, nN) {
        return -1 === this._options.externalTextures.indexOf(NN) && this._options.externalTextures.push(NN), this._externalTextures[NN] = nN, this
      }
      setFloat(NN, nN) {
        return this._checkUniform(NN), this._floats[NN] = nN, this
      }
      setInt(NN, nN) {
        return this._checkUniform(NN), this._ints[NN] = nN, this
      }
      setUInt(NN, nN) {
        return this._checkUniform(NN), this._uints[NN] = nN, this
      }
      setFloats(NN, nN) {
        return this._checkUniform(NN), this._floatsArrays[NN] = nN, this
      }
      setColor3(NN, nN) {
        return this._checkUniform(NN), this._colors3[NN] = nN, this
      }
      setColor3Array(NN, nN) {
        return this._checkUniform(NN), this._colors3Arrays[NN] = nN.reduce(((NN, nN) => (NN.push(nN.r, nN.g, nN.b), NN)), []), this
      }
      setColor4(NN, nN) {
        return this._checkUniform(NN), this._colors4[NN] = nN, this
      }
      setColor4Array(NN, nN) {
        return this._checkUniform(NN), this._colors4Arrays[NN] = nN.reduce(((NN, nN) => (NN.push(nN.r, nN.g, nN.b, nN.a), NN)), []), this
      }
      setVector2(NN, nN) {
        return this._checkUniform(NN), this._vectors2[NN] = nN, this
      }
      setVector3(NN, nN) {
        return this._checkUniform(NN), this._vectors3[NN] = nN, this
      }
      setVector4(NN, nN) {
        return this._checkUniform(NN), this._vectors4[NN] = nN, this
      }
      setQuaternion(NN, nN) {
        return this._checkUniform(NN), this._quaternions[NN] = nN, this
      }
      setQuaternionArray(NN, nN) {
        return this._checkUniform(NN), this._quaternionsArrays[NN] = nN.reduce(((NN, nN) => (nN.toArray(NN, NN.length), NN)), []), this
      }
      setMatrix(NN, nN) {
        return this._checkUniform(NN), this._matrices[NN] = nN, this
      }
      setMatrices(NN, nN) {
        this._checkUniform(NN);
        const eN = new Float32Array(16 * nN.length);
        for (let tN = 0; tN < nN.length; tN++) {
          nN[tN].copyToArray(eN, 16 * tN)
        }
        return this._matrixArrays[NN] = eN, this
      }
      setMatrix3x3(NN, nN) {
        return this._checkUniform(NN), this._matrices3x3[NN] = nN, this
      }
      setMatrix2x2(NN, nN) {
        return this._checkUniform(NN), this._matrices2x2[NN] = nN, this
      }
      setArray2(NN, nN) {
        return this._checkUniform(NN), this._vectors2Arrays[NN] = nN, this
      }
      setArray3(NN, nN) {
        return this._checkUniform(NN), this._vectors3Arrays[NN] = nN, this
      }
      setArray4(NN, nN) {
        return this._checkUniform(NN), this._vectors4Arrays[NN] = nN, this
      }
      setUniformBuffer(NN, nN) {
        return -1 === this._options.uniformBuffers.indexOf(NN) && this._options.uniformBuffers.push(NN), this._uniformBuffers[NN] = nN, this
      }
      setTextureSampler(NN, nN) {
        return -1 === this._options.samplerObjects.indexOf(NN) && this._options.samplerObjects.push(NN), this._textureSamplers[NN] = nN, this
      }
      setStorageBuffer(NN, nN) {
        return -1 === this._options.storageBuffers.indexOf(NN) && this._options.storageBuffers.push(NN), this._storageBuffers[NN] = nN, this
      }
      setDefine(NN, nN) {
        const eN = NN.trimEnd() + " ",
          tN = this.options.defines.findIndex((nN => nN === NN || nN.startsWith(eN)));
        return tN >= 0 && this.options.defines.splice(tN, 1), ("boolean" !== typeof nN || nN) && this.options.defines.push(eN + nN), this
      }
      isReadyForSubMesh(NN, nN, eN) {
        return this.isReady(NN, eN, nN)
      }
      isReady(NN, nN, eN) {
        const tN = eN && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const NN = tN ? eN._drawWrapper : this._drawWrapper;
          if (NN.effect && NN._wasPreviouslyReady && NN._wasPreviouslyUsingInstances === nN) return !0
        }
        const VN = this.UW(),
          KN = VN.zB(),
          FN = [],
          fN = [];
        let rN = null,
          jN = this._shaderPath,
          hN = this._options.uniforms,
          RN = this._options.uniformBuffers,
          XN = this._options.samplers;
        KN.getCaps().multiview && VN.activeCamera && VN.activeCamera.outputRenderTarget && VN.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, FN.push("#define MULTIVIEW"), -1 !== hN.indexOf("viewProjection") && -1 === hN.indexOf("viewProjectionR") && hN.push("viewProjectionR"));
        for (let ON = 0; ON < this._options.defines.length; ON++) {
          const NN = 0 === this._options.defines[ON].indexOf("#define") ? this._options.defines[ON] : `#define ${this._options.defines[ON]}`;
          FN.push(NN)
        }
        for (let ON = 0; ON < this._options.attributes.length; ON++) fN.push(this._options.attributes[ON]);
        if (NN && NN.isVerticesDataPresent(uN.i.ColorKind) && (-1 === fN.indexOf(uN.i.ColorKind) && fN.push(uN.i.ColorKind), FN.push("#define VERTEXCOLOR")), nN && (FN.push("#define INSTANCES"), (0, LN.vb)(fN, this._materialHelperNeedsPreviousMatrices), NN?.hasThinInstances && (FN.push("#define THIN_INSTANCES"), NN && NN.isVerticesDataPresent(uN.i.ColorInstanceKind) && (fN.push(uN.i.ColorInstanceKind), FN.push("#define INSTANCESCOLOR")))), NN && NN.useBones && NN.computeBonesUsingShaders && NN.skeleton) {
          fN.push(uN.i.MatricesIndicesKind), fN.push(uN.i.MatricesWeightsKind), NN.numBoneInfluencers > 4 && (fN.push(uN.i.MatricesIndicesExtraKind), fN.push(uN.i.MatricesWeightsExtraKind));
          const nN = NN.skeleton;
          FN.push("#define NUM_BONE_INFLUENCERS " + NN.numBoneInfluencers), rN = new HN.b, rN.addCPUSkinningFallback(0, NN), nN.isUsingTextureForMatrices ? (FN.push("#define BONETEXTURE"), -1 === hN.indexOf("boneTextureInfo") && hN.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (FN.push("#define BonesPerMesh " + (nN.bones.length + 1)), -1 === hN.indexOf("mBones") && hN.push("mBones"))
        } else FN.push("#define NUM_BONE_INFLUENCERS 0");
        let YN = 0;
        const gN = NN ? NN.morphTargetManager : null;
        if (gN) {
          const nN = -1 !== FN.indexOf("#define UV1"),
            eN = -1 !== FN.indexOf("#define UV2"),
            tN = -1 !== FN.indexOf("#define TANGENT"),
            ON = -1 !== FN.indexOf("#define NORMAL"),
            VN = -1 !== FN.indexOf("#define VERTEXCOLOR");
          YN = (0, LN.S)(gN, FN, fN, NN, !0, ON, tN, nN, eN, VN), gN.isUsingTextureForTargets && (-1 === hN.indexOf("morphTargetTextureIndices") && hN.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), YN > 0 && (hN = hN.slice(), hN.push("morphTargetInfluences"), hN.push("morphTargetCount"), hN.push("morphTargetTextureInfo"), hN.push("morphTargetTextureIndices"))
        } else FN.push("#define NUM_MORPH_INFLUENCERS 0");
        if (NN) {
          const eN = NN.bakedVertexAnimationManager;
          eN && eN.isEnabled && (FN.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === hN.indexOf("bakedVertexAnimationSettings") && hN.push("bakedVertexAnimationSettings"), -1 === hN.indexOf("bakedVertexAnimationTextureSizeInverted") && hN.push("bakedVertexAnimationTextureSizeInverted"), -1 === hN.indexOf("bakedVertexAnimationTime") && hN.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), nN && fN.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const ON in this._textures)
          if (!this._textures[ON].isReady()) return !1;
        for (const ON in this._internalTextures)
          if (!this._internalTextures[ON].isReady) return !1;
        NN && this.needAlphaTestingForMesh(NN) && FN.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, dN.b)(hN), (0, dN.f)(this, VN, FN)), VN.fogEnabled && NN?.applyFog && VN.fogMode !== ON.h.FOGMODE_NONE && (FN.push("#define FOG"), -1 === hN.indexOf("view") && hN.push("view"), -1 === hN.indexOf("vFogInfos") && hN.push("vFogInfos"), -1 === hN.indexOf("vFogColor") && hN.push("vFogColor")), this._useLogarithmicDepth && (FN.push("#define LOGARITHMICDEPTH"), -1 === hN.indexOf("logarithmicDepthConstant") && hN.push("logarithmicDepthConstant"));
        const JN = eN ? eN.getRenderingMesh() : NN;
        if (JN && this.useVertexPulling) {
          const NN = JN.geometry;
          NN && (this._vertexPullingMetadata = (0, BN.f)(NN), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((NN, nN) => {
            hN.push(`vp_${nN}_info`)
          }))), FN.push("#define USE_VERTEX_PULLING");
          const nN = JN.geometry?.getIndexBuffer();
          nN && !JN.isUnIndexed && (FN.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), nN.is32Bits && FN.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (hN = hN.slice(), RN = RN.slice(), XN = XN.slice(), jN = this.customShaderNameResolve(this.name, hN, RN, XN, FN, fN));
        const iN = tN ? eN._getDrawWrapper(void 0, !0) : this._drawWrapper,
          wN = iN?.effect ?? null,
          ZN = iN?.defines ?? null,
          bN = FN.join("\n");
        let GN = wN;
        return ZN !== bN && (GN = KN.createEffect(jN, {
          attributes: fN,
          uniformsNames: hN,
          uniformBuffersNames: RN,
          samplers: XN,
          defines: bN,
          fallbacks: rN,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: YN
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, KN), tN ? eN.setEffect(GN, bN, this._materialContext) : iN && iN.setEffect(GN, bN), this._onEffectCreatedObservable && (TN.effect = GN, TN.subMesh = eN ?? NN?.vy[0] ?? null, this._onEffectCreatedObservable.notifyObservers(TN))), iN._wasPreviouslyUsingInstances = !!nN, !!GN?.isReady() && (wN !== GN && VN.resetCachedMaterial(), iN._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(NN, nN) {
        const eN = nN ?? this.getEffect();
        if (!eN) return;
        const tN = this._options.uniforms; - 1 !== tN.indexOf("world") && eN.setMatrix("world", NN);
        const ON = this.UW(); - 1 !== tN.indexOf("worldView") && (NN.multiplyToRef(ON.getViewMatrix(), this._cachedWorldViewMatrix), eN.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== tN.indexOf("worldViewProjection") && (NN.multiplyToRef(ON.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), eN.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== tN.indexOf("view") && eN.setMatrix("view", ON.getViewMatrix())
      }
      bindForSubMesh(NN, nN, eN) {
        this.bind(NN, nN, eN._drawWrapperOverride?.effect, eN)
      }
      bind(NN, nN, eN, tN) {
        const ON = tN && this._storeEffectOnSubMeshes,
          VN = eN ?? (ON ? tN.effect : this.getEffect());
        if (!VN) return;
        const uN = this.UW();
        this._activeEffect = VN, this.bindOnlyWorldMatrix(NN, eN);
        const KN = this._options.uniformBuffers;
        let HN = !1;
        if (VN && KN && KN.length > 0 && uN.zB().supportsUniformBuffers)
          for (let fN = 0; fN < KN.length; ++fN) {
            switch (KN[fN]) {
              case "Mesh":
                nN && (nN.getMeshUniformBuffer().bindToEffect(VN, "Mesh"), nN.transferToEffect(NN));
                break;
              case "Scene":
                (0, LN.C)(VN, uN.getSceneUniformBuffer()), uN.finalizeSceneUbo(), HN = !0
            }
          }
        const FN = nN && ON ? this._mustRebind(uN, VN, tN, nN.visibility) : uN.getCachedMaterial() !== this;
        if (VN && FN) {
          let NN;
          for (NN in HN || -1 === this._options.uniforms.indexOf("view") || VN.setMatrix("view", uN.getViewMatrix()), HN || -1 === this._options.uniforms.indexOf("projection") || VN.setMatrix("projection", uN.getProjectionMatrix()), HN || -1 === this._options.uniforms.indexOf("viewProjection") || (VN.setMatrix("viewProjection", uN.getTransformMatrix()), this._multiview && VN.setMatrix("viewProjectionR", uN._transformMatrixR)), uN.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && VN.setVector3("cameraPosition", uN.activeCamera.globalPosition), (0, LN.f)(nN, VN), (0, dN.d)(VN, this, uN), this._vertexPullingMetadata && (0, BN.c)(VN, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, LN.x)(ON ? tN.materialDefines : VN.defines, VN, uN), nN && (0, LN.j)(uN, nN, VN), this._textures) VN.setTexture(NN, this._textures[NN]);
          for (NN in this._internalTextures) VN._bindTexture(NN, this._internalTextures[NN]);
          for (NN in this._textureArrays) VN.setTextureArray(NN, this._textureArrays[NN]);
          for (NN in this._ints) VN.setInt(NN, this._ints[NN]);
          for (NN in this._uints) VN.setUInt(NN, this._uints[NN]);
          for (NN in this._floats) VN.setFloat(NN, this._floats[NN]);
          for (NN in this._floatsArrays) VN.setArray(NN, this._floatsArrays[NN]);
          for (NN in this._colors3) VN.setColor3(NN, this._colors3[NN]);
          for (NN in this._colors3Arrays) VN.setArray3(NN, this._colors3Arrays[NN]);
          for (NN in this._colors4) {
            const nN = this._colors4[NN];
            VN.setFloat4(NN, nN.r, nN.g, nN.b, nN.a)
          }
          for (NN in this._colors4Arrays) VN.setArray4(NN, this._colors4Arrays[NN]);
          for (NN in this._vectors2) VN.setVector2(NN, this._vectors2[NN]);
          for (NN in this._vectors3) VN.setVector3(NN, this._vectors3[NN]);
          for (NN in this._vectors4) VN.setVector4(NN, this._vectors4[NN]);
          for (NN in this._quaternions) VN.setQuaternion(NN, this._quaternions[NN]);
          for (NN in this._matrices) VN.setMatrix(NN, this._matrices[NN]);
          for (NN in this._matrixArrays) VN.setMatrices(NN, this._matrixArrays[NN]);
          for (NN in this._matrices3x3) VN.setMatrix3x3(NN, this._matrices3x3[NN]);
          for (NN in this._matrices2x2) VN.setMatrix2x2(NN, this._matrices2x2[NN]);
          for (NN in this._vectors2Arrays) VN.setArray2(NN, this._vectors2Arrays[NN]);
          for (NN in this._vectors3Arrays) VN.setArray3(NN, this._vectors3Arrays[NN]);
          for (NN in this._vectors4Arrays) VN.setArray4(NN, this._vectors4Arrays[NN]);
          for (NN in this._quaternionsArrays) VN.setArray4(NN, this._quaternionsArrays[NN]);
          for (NN in this._uniformBuffers) {
            const nN = this._uniformBuffers[NN].getBuffer();
            nN && VN.bindUniformBuffer(nN, NN)
          }
          const eN = uN.zB(),
            KN = eN.setExternalTexture;
          if (KN)
            for (NN in this._externalTextures) KN.call(eN, NN, this._externalTextures[NN]);
          const FN = eN.setTextureSampler;
          if (FN)
            for (NN in this._textureSamplers) FN.call(eN, NN, this._textureSamplers[NN]);
          const fN = eN.setStorageBuffer;
          if (fN)
            for (NN in this._storageBuffers) fN.call(eN, NN, this._storageBuffers[NN])
        }
        if (VN && nN && (FN || !this.isFrozen)) {
          (0, LN.y)(nN, VN), nN.morphTargetManager && nN.morphTargetManager.isUsingTextureForTargets && nN.morphTargetManager._bind(VN);
          const NN = nN.bakedVertexAnimationManager;
          if (NN && NN.isEnabled) {
            const NN = ON ? tN._drawWrapper : this._drawWrapper;
            nN.bakedVertexAnimationManager?.bind(VN, !!NN._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(nN, VN, tN)
      }
      getActiveTextures() {
        const NN = super.getActiveTextures();
        for (const nN in this._textures) NN.push(this._textures[nN]);
        for (const nN in this._textureArrays) {
          const eN = this._textureArrays[nN];
          for (let nN = 0; nN < eN.length; nN++) NN.push(eN[nN])
        }
        return NN
      }
      hasTexture(NN) {
        if (super.hasTexture(NN)) return !0;
        for (const eN in this._textures)
          if (this._textures[eN] === NN) return !0;
        const nN = NN.getInternalTexture();
        for (const eN in this._internalTextures)
          if (this._internalTextures[eN] === nN) return !0;
        for (const eN in this._textureArrays) {
          const nN = this._textureArrays[eN];
          for (let eN = 0; eN < nN.length; eN++)
            if (nN[eN] === NN) return !0
        }
        return !1
      }
      clone(NN) {
        const nN = tN.b.Clone((() => new hN(NN, this.UW(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        nN.name = NN, nN.id = NN, "object" === typeof nN._shaderPath && (nN._shaderPath = {
          ...nN._shaderPath
        }), this._options = {
          ...this._options
        };
        const eN = Object.keys(this._options);
        for (const tN of eN) {
          const NN = this._options[tN];
          Array.isArray(NN) && (this._options[tN] = NN.slice(0))
        }
        this.stencil.copyTo(nN.stencil);
        for (const tN in this._textures) nN.setTexture(tN, this._textures[tN]);
        for (const tN in this._internalTextures) nN.setInternalTexture(tN, this._internalTextures[tN]);
        for (const tN in this._textureArrays) nN.setTextureArray(tN, this._textureArrays[tN]);
        for (const tN in this._externalTextures) nN.setExternalTexture(tN, this._externalTextures[tN]);
        for (const tN in this._ints) nN.setInt(tN, this._ints[tN]);
        for (const tN in this._uints) nN.setUInt(tN, this._uints[tN]);
        for (const tN in this._floats) nN.setFloat(tN, this._floats[tN]);
        for (const tN in this._floatsArrays) nN.setFloats(tN, this._floatsArrays[tN]);
        for (const tN in this._colors3) nN.setColor3(tN, this._colors3[tN]);
        for (const tN in this._colors3Arrays) nN._colors3Arrays[tN] = this._colors3Arrays[tN];
        for (const tN in this._colors4) nN.setColor4(tN, this._colors4[tN]);
        for (const tN in this._colors4Arrays) nN._colors4Arrays[tN] = this._colors4Arrays[tN];
        for (const tN in this._vectors2) nN.setVector2(tN, this._vectors2[tN]);
        for (const tN in this._vectors3) nN.setVector3(tN, this._vectors3[tN]);
        for (const tN in this._vectors4) nN.setVector4(tN, this._vectors4[tN]);
        for (const tN in this._quaternions) nN.setQuaternion(tN, this._quaternions[tN]);
        for (const tN in this._quaternionsArrays) nN._quaternionsArrays[tN] = this._quaternionsArrays[tN];
        for (const tN in this._matrices) nN.setMatrix(tN, this._matrices[tN]);
        for (const tN in this._matrixArrays) nN._matrixArrays[tN] = this._matrixArrays[tN].slice();
        for (const tN in this._matrices3x3) nN.setMatrix3x3(tN, this._matrices3x3[tN]);
        for (const tN in this._matrices2x2) nN.setMatrix2x2(tN, this._matrices2x2[tN]);
        for (const tN in this._vectors2Arrays) nN.setArray2(tN, this._vectors2Arrays[tN]);
        for (const tN in this._vectors3Arrays) nN.setArray3(tN, this._vectors3Arrays[tN]);
        for (const tN in this._vectors4Arrays) nN.setArray4(tN, this._vectors4Arrays[tN]);
        for (const tN in this._uniformBuffers) nN.setUniformBuffer(tN, this._uniformBuffers[tN]);
        for (const tN in this._textureSamplers) nN.setTextureSampler(tN, this._textureSamplers[tN]);
        for (const tN in this._storageBuffers) nN.setStorageBuffer(tN, this._storageBuffers[tN]);
        return nN
      }
      dispose(NN, nN, eN) {
        if (nN) {
          let NN;
          for (NN in this._textures) this._textures[NN].dispose();
          for (NN in this._internalTextures) this._internalTextures[NN].dispose();
          for (NN in this._textureArrays) {
            const nN = this._textureArrays[NN];
            for (let NN = 0; NN < nN.length; NN++) nN[NN].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(NN, nN, eN)
      }
      serialize() {
        const NN = tN.b.Serialize(this);
        let nN;
        for (nN in NN.customType = "BABYLON.ShaderMaterial", NN.uniqueId = this.uniqueId, NN.options = this._options, NN.shaderPath = this._shaderPath, NN.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, NN.stencil = this.stencil.serialize(), NN.textures = {}, this._textures) NN.textures[nN] = this._textures[nN].serialize();
        for (nN in NN.textureArrays = {}, this._textureArrays) {
          NN.textureArrays[nN] = [];
          const eN = this._textureArrays[nN];
          for (let tN = 0; tN < eN.length; tN++) NN.textureArrays[nN].push(eN[tN].serialize())
        }
        for (nN in NN.ints = {}, this._ints) NN.ints[nN] = this._ints[nN];
        for (nN in NN.uints = {}, this._uints) NN.uints[nN] = this._uints[nN];
        for (nN in NN.floats = {}, this._floats) NN.floats[nN] = this._floats[nN];
        for (nN in NN.floatsArrays = {}, this._floatsArrays) NN.floatsArrays[nN] = this._floatsArrays[nN];
        for (nN in NN.colors3 = {}, this._colors3) {
          const eN = this._colors3[nN];
          NN.colors3[nN] = [eN.r, eN.g, eN.b]
        }
        for (nN in NN.colors3Arrays = {}, this._colors3Arrays) NN.colors3Arrays[nN] = this._colors3Arrays[nN];
        for (nN in NN.colors4 = {}, this._colors4) {
          const eN = this._colors4[nN];
          NN.colors4[nN] = [eN.r, eN.g, eN.b, eN.a]
        }
        for (nN in NN.colors4Arrays = {}, this._colors4Arrays) NN.colors4Arrays[nN] = this._colors4Arrays[nN];
        for (nN in NN.vectors2 = {}, this._vectors2) {
          const eN = this._vectors2[nN];
          NN.vectors2[nN] = [eN.x, eN.y]
        }
        for (nN in NN.vectors3 = {}, this._vectors3) {
          const eN = this._vectors3[nN];
          NN.vectors3[nN] = [eN.x, eN.y, eN.z]
        }
        for (nN in NN.vectors4 = {}, this._vectors4) {
          const eN = this._vectors4[nN];
          NN.vectors4[nN] = [eN.x, eN.y, eN.z, eN.w]
        }
        for (nN in NN.quaternions = {}, this._quaternions) NN.quaternions[nN] = this._quaternions[nN].muN();
        for (nN in NN.matrices = {}, this._matrices) NN.matrices[nN] = this._matrices[nN].muN();
        for (nN in NN.matrixArray = {}, this._matrixArrays) NN.matrixArray[nN] = this._matrixArrays[nN];
        for (nN in NN.matrices3x3 = {}, this._matrices3x3) NN.matrices3x3[nN] = this._matrices3x3[nN];
        for (nN in NN.matrices2x2 = {}, this._matrices2x2) NN.matrices2x2[nN] = this._matrices2x2[nN];
        for (nN in NN.vectors2Arrays = {}, this._vectors2Arrays) NN.vectors2Arrays[nN] = this._vectors2Arrays[nN];
        for (nN in NN.vectors3Arrays = {}, this._vectors3Arrays) NN.vectors3Arrays[nN] = this._vectors3Arrays[nN];
        for (nN in NN.vectors4Arrays = {}, this._vectors4Arrays) NN.vectors4Arrays[nN] = this._vectors4Arrays[nN];
        for (nN in NN.quaternionsArrays = {}, this._quaternionsArrays) NN.quaternionsArrays[nN] = this._quaternionsArrays[nN];
        return NN
      }
    }

    function RN(NN, nN, eN) {
      const ON = tN.b.Parse((() => new hN(NN.name, nN, NN.shaderPath, NN.options, NN.storeEffectOnSubMeshes)), NN, nN, eN);
      let uN;
      for (uN in NN.stencil && ON.stencil.parse(NN.stencil, nN, eN), NN.textures) ON.setTexture(uN, KN.d.Parse(NN.textures[uN], nN, eN));
      for (uN in NN.textureArrays) {
        const tN = NN.textureArrays[uN],
          VN = [];
        for (let NN = 0; NN < tN.length; NN++) VN.push(KN.d.Parse(tN[NN], nN, eN));
        ON.setTextureArray(uN, VN)
      }
      for (uN in NN.ints) ON.setInt(uN, NN.ints[uN]);
      for (uN in NN.uints) ON.setUInt(uN, NN.uints[uN]);
      for (uN in NN.floats) ON.setFloat(uN, NN.floats[uN]);
      for (uN in NN.floatsArrays) ON.setFloats(uN, NN.floatsArrays[uN]);
      for (uN in NN.colors3) {
        const nN = NN.colors3[uN];
        ON.setColor3(uN, {
          r: nN[0],
          g: nN[1],
          b: nN[2]
        })
      }
      for (uN in NN.colors3Arrays) {
        const nN = NN.colors3Arrays[uN].reduce(((NN, nN, eN) => (eN % 3 === 0 ? NN.push([nN]) : NN[NN.length - 1].push(nN), NN)), []).map((NN => ({
          r: NN[0],
          g: NN[1],
          b: NN[2]
        })));
        ON.setColor3Array(uN, nN)
      }
      for (uN in NN.colors4) {
        const nN = NN.colors4[uN];
        ON.setColor4(uN, {
          r: nN[0],
          g: nN[1],
          b: nN[2],
          a: nN[3]
        })
      }
      for (uN in NN.colors4Arrays) {
        const nN = NN.colors4Arrays[uN].reduce(((NN, nN, eN) => (eN % 4 === 0 ? NN.push([nN]) : NN[NN.length - 1].push(nN), NN)), []).map((NN => ({
          r: NN[0],
          g: NN[1],
          b: NN[2],
          a: NN[3]
        })));
        ON.setColor4Array(uN, nN)
      }
      for (uN in NN.vectors2) {
        const nN = NN.vectors2[uN];
        ON.setVector2(uN, {
          x: nN[0],
          y: nN[1]
        })
      }
      for (uN in NN.vectors3) {
        const nN = NN.vectors3[uN];
        ON.setVector3(uN, {
          x: nN[0],
          y: nN[1],
          z: nN[2]
        })
      }
      for (uN in NN.vectors4) {
        const nN = NN.vectors4[uN];
        ON.setVector4(uN, {
          x: nN[0],
          y: nN[1],
          z: nN[2],
          w: nN[3]
        })
      }
      for (uN in NN.quaternions) ON.setQuaternion(uN, VN.f.FromArray(NN.quaternions[uN]));
      for (uN in NN.matrices) ON.setMatrix(uN, VN.d.FromArray(NN.matrices[uN]));
      const HN = ON;
      for (uN in NN.matrixArray) HN._matrixArrays[uN] = new Float32Array(NN.matrixArray[uN]);
      for (uN in NN.matrices3x3) ON.setMatrix3x3(uN, NN.matrices3x3[uN]);
      for (uN in NN.matrices2x2) ON.setMatrix2x2(uN, NN.matrices2x2[uN]);
      for (uN in NN.vectors2Arrays) ON.setArray2(uN, NN.vectors2Arrays[uN]);
      for (uN in NN.vectors3Arrays) ON.setArray3(uN, NN.vectors3Arrays[uN]);
      for (uN in NN.vectors4Arrays) ON.setArray4(uN, NN.vectors4Arrays[uN]);
      for (uN in NN.quaternionsArrays) ON.setArray4(uN, NN.quaternionsArrays[uN]);
      return ON
    }
    async function XN(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
      return await new Promise(((ON, VN) => {
        const uN = new FN.b;
        uN.addEventListener("readystatechange", (() => {
          if (4 == uN.readyState)
            if (200 == uN.status) {
              const nN = RN(JSON.parse(uN.responseText), eN || rN.e.LastCreatedScene, tN);
              NN && (nN.name = NN), ON(nN)
            } else VN("Unable to load the ShaderMaterial")
        })), uN.open("GET", nN), uN.send()
      }))
    }
    async function YN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const tN = this?.SnippetUrl ?? hN.SnippetUrl;
      return await new Promise(((ON, VN) => {
        const uN = new FN.b;
        uN.addEventListener("readystatechange", (() => {
          if (4 == uN.readyState)
            if (200 == uN.status) {
              const tN = JSON.parse(JSON.parse(uN.responseText).jsonPayload),
                VN = RN(JSON.parse(tN.shaderMaterial), nN || rN.e.LastCreatedScene, eN);
              VN.snippetId = NN, ON(VN)
            } else VN("Unable to load the snippet " + NN)
        })), uN.open("GET", tN + "/" + NN.replace(/#/g, "/")), uN.send()
      }))
    }
    hN.SnippetUrl = "https://snippet.babylonjs.com";
    const gN = YN;
    let JN = !1;

    function iN() {
      JN || (JN = !0, hN.Parse = RN, hN.ParseFromFileAsync = XN, hN.ParseFromSnippetAsync = YN, hN.CreateFromSnippetAsync = gN, (0, jN.e)("BABYLON.ShaderMaterial", hN))
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);