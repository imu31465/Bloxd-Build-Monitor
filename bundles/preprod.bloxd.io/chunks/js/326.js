export const id = 326;
export const ids = [326];
export const modules = {
  44115: (II, RI, sI) => {
    sI.d(RI, {
      e: () => HI,
      i: () => xI,
      j: () => kI,
      m: () => bI,
      n: () => EI,
      o: () => wI
    });
    var WI = sI(43645),
      QI = sI(43714),
      TI = sI(40244),
      eI = sI(43774),
      gI = sI(44123),
      MI = sI(44e3),
      OI = sI(43675),
      lI = sI(43993),
      AI = sI(40261),
      cI = sI(43982),
      zI = sI(43974),
      JI = sI(44018),
      qI = sI(40277);
    const XI = {
      effect: null,
      subMesh: null
    };
    class wI extends lI.e {
      constructor(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(II, RI, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new TI.c, this._cachedWorldViewProjectionMatrix = new TI.c, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = sI, this._options = {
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
          ...WI
        }
      }
      get shaderPath() {
        return this._shaderPath
      }
      set shaderPath(II) {
        this._shaderPath = II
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
      _checkUniform(II) {
        -1 === this._options.uniforms.indexOf(II) && this._options.uniforms.push(II)
      }
      setTexture(II, RI) {
        return -1 === this._options.samplers.indexOf(II) && this._options.samplers.push(II), this._textures[II] = RI, this
      }
      setInternalTexture(II, RI) {
        return -1 === this._options.samplers.indexOf(II) && this._options.samplers.push(II), this._internalTextures[II] = RI, this
      }
      removeTexture(II) {
        delete this._textures[II]
      }
      setTextureArray(II, RI) {
        return -1 === this._options.samplers.indexOf(II) && this._options.samplers.push(II), this._checkUniform(II), this._textureArrays[II] = RI, this
      }
      setExternalTexture(II, RI) {
        return -1 === this._options.externalTextures.indexOf(II) && this._options.externalTextures.push(II), this._externalTextures[II] = RI, this
      }
      setFloat(II, RI) {
        return this._checkUniform(II), this._floats[II] = RI, this
      }
      setInt(II, RI) {
        return this._checkUniform(II), this._ints[II] = RI, this
      }
      setUInt(II, RI) {
        return this._checkUniform(II), this._uints[II] = RI, this
      }
      setFloats(II, RI) {
        return this._checkUniform(II), this._floatsArrays[II] = RI, this
      }
      setColor3(II, RI) {
        return this._checkUniform(II), this._colors3[II] = RI, this
      }
      setColor3Array(II, RI) {
        return this._checkUniform(II), this._colors3Arrays[II] = RI.reduce(((II, RI) => (II.push(RI.r, RI.g, RI.b), II)), []), this
      }
      setColor4(II, RI) {
        return this._checkUniform(II), this._colors4[II] = RI, this
      }
      setColor4Array(II, RI) {
        return this._checkUniform(II), this._colors4Arrays[II] = RI.reduce(((II, RI) => (II.push(RI.r, RI.g, RI.b, RI.a), II)), []), this
      }
      setVector2(II, RI) {
        return this._checkUniform(II), this._vectors2[II] = RI, this
      }
      setVector3(II, RI) {
        return this._checkUniform(II), this._vectors3[II] = RI, this
      }
      setVector4(II, RI) {
        return this._checkUniform(II), this._vectors4[II] = RI, this
      }
      setQuaternion(II, RI) {
        return this._checkUniform(II), this._quaternions[II] = RI, this
      }
      setQuaternionArray(II, RI) {
        return this._checkUniform(II), this._quaternionsArrays[II] = RI.reduce(((II, RI) => (RI.toArray(II, II.length), II)), []), this
      }
      setMatrix(II, RI) {
        return this._checkUniform(II), this._matrices[II] = RI, this
      }
      setMatrices(II, RI) {
        this._checkUniform(II);
        const sI = new Float32Array(16 * RI.length);
        for (let WI = 0; WI < RI.length; WI++) {
          RI[WI].copyToArray(sI, 16 * WI)
        }
        return this._matrixArrays[II] = sI, this
      }
      setMatrix3x3(II, RI) {
        return this._checkUniform(II), this._matrices3x3[II] = RI, this
      }
      setMatrix2x2(II, RI) {
        return this._checkUniform(II), this._matrices2x2[II] = RI, this
      }
      setArray2(II, RI) {
        return this._checkUniform(II), this._vectors2Arrays[II] = RI, this
      }
      setArray3(II, RI) {
        return this._checkUniform(II), this._vectors3Arrays[II] = RI, this
      }
      setArray4(II, RI) {
        return this._checkUniform(II), this._vectors4Arrays[II] = RI, this
      }
      setUniformBuffer(II, RI) {
        return -1 === this._options.uniformBuffers.indexOf(II) && this._options.uniformBuffers.push(II), this._uniformBuffers[II] = RI, this
      }
      setTextureSampler(II, RI) {
        return -1 === this._options.samplerObjects.indexOf(II) && this._options.samplerObjects.push(II), this._textureSamplers[II] = RI, this
      }
      setStorageBuffer(II, RI) {
        return -1 === this._options.storageBuffers.indexOf(II) && this._options.storageBuffers.push(II), this._storageBuffers[II] = RI, this
      }
      setDefine(II, RI) {
        const sI = II.trimEnd() + " ",
          WI = this.options.defines.findIndex((RI => RI === II || RI.startsWith(sI)));
        return WI >= 0 && this.options.defines.splice(WI, 1), ("boolean" !== typeof RI || RI) && this.options.defines.push(sI + RI), this
      }
      isReadyForSubMesh(II, RI, sI) {
        return this.isReady(II, sI, RI)
      }
      isReady(II, RI, sI) {
        const WI = sI && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const II = WI ? sI._drawWrapper : this._drawWrapper;
          if (II.effect && II._wasPreviouslyReady && II._wasPreviouslyUsingInstances === RI) return !0
        }
        const TI = this.rU(),
          gI = TI.iJ(),
          OI = [],
          lI = [];
        let AI = null,
          qI = this._shaderPath,
          wI = this._options.uniforms,
          EI = this._options.uniformBuffers,
          kI = this._options.samplers;
        gI.getCaps().multiview && TI.activeCamera && TI.activeCamera.outputRenderTarget && TI.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, OI.push("#define MULTIVIEW"), -1 !== wI.indexOf("viewProjection") && -1 === wI.indexOf("viewProjectionR") && wI.push("viewProjectionR"));
        for (let QI = 0; QI < this._options.defines.length; QI++) {
          const II = 0 === this._options.defines[QI].indexOf("#define") ? this._options.defines[QI] : `#define ${this._options.defines[QI]}`;
          OI.push(II)
        }
        for (let QI = 0; QI < this._options.attributes.length; QI++) lI.push(this._options.attributes[QI]);
        if (II && II.isVerticesDataPresent(eI.i.ColorKind) && (-1 === lI.indexOf(eI.i.ColorKind) && lI.push(eI.i.ColorKind), OI.push("#define VERTEXCOLOR")), RI && (OI.push("#define INSTANCES"), (0, zI.sb)(lI, this._materialHelperNeedsPreviousMatrices), II?.hasThinInstances && (OI.push("#define THIN_INSTANCES"), II && II.isVerticesDataPresent(eI.i.ColorInstanceKind) && (lI.push(eI.i.ColorInstanceKind), OI.push("#define INSTANCESCOLOR")))), II && II.useBones && II.computeBonesUsingShaders && II.skeleton) {
          lI.push(eI.i.MatricesIndicesKind), lI.push(eI.i.MatricesWeightsKind), II.numBoneInfluencers > 4 && (lI.push(eI.i.MatricesIndicesExtraKind), lI.push(eI.i.MatricesWeightsExtraKind));
          const RI = II.skeleton;
          OI.push("#define NUM_BONE_INFLUENCERS " + II.numBoneInfluencers), AI = new MI.d, AI.addCPUSkinningFallback(0, II), RI.isUsingTextureForMatrices ? (OI.push("#define BONETEXTURE"), -1 === wI.indexOf("boneTextureInfo") && wI.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (OI.push("#define BonesPerMesh " + (RI.bones.length + 1)), -1 === wI.indexOf("mBones") && wI.push("mBones"))
        } else OI.push("#define NUM_BONE_INFLUENCERS 0");
        let bI = 0;
        const xI = II ? II.morphTargetManager : null;
        if (xI) {
          const RI = -1 !== OI.indexOf("#define UV1"),
            sI = -1 !== OI.indexOf("#define UV2"),
            WI = -1 !== OI.indexOf("#define TANGENT"),
            QI = -1 !== OI.indexOf("#define NORMAL"),
            TI = -1 !== OI.indexOf("#define VERTEXCOLOR");
          bI = (0, zI.P)(xI, OI, lI, II, !0, QI, WI, RI, sI, TI), xI.isUsingTextureForTargets && (-1 === wI.indexOf("morphTargetTextureIndices") && wI.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), bI > 0 && (wI = wI.slice(), wI.push("morphTargetInfluences"), wI.push("morphTargetCount"), wI.push("morphTargetTextureInfo"), wI.push("morphTargetTextureIndices"))
        } else OI.push("#define NUM_MORPH_INFLUENCERS 0");
        if (II) {
          const sI = II.bakedVertexAnimationManager;
          sI && sI.isEnabled && (OI.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === wI.indexOf("bakedVertexAnimationSettings") && wI.push("bakedVertexAnimationSettings"), -1 === wI.indexOf("bakedVertexAnimationTextureSizeInverted") && wI.push("bakedVertexAnimationTextureSizeInverted"), -1 === wI.indexOf("bakedVertexAnimationTime") && wI.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), RI && lI.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const QI in this._textures)
          if (!this._textures[QI].isReady()) return !1;
        for (const QI in this._internalTextures)
          if (!this._internalTextures[QI].isReady) return !1;
        II && this.needAlphaTestingForMesh(II) && OI.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, cI.d)(wI), (0, cI.m)(this, TI, OI)), TI.fogEnabled && II?.applyFog && TI.fogMode !== QI.g.FOGMODE_NONE && (OI.push("#define FOG"), -1 === wI.indexOf("view") && wI.push("view"), -1 === wI.indexOf("vFogInfos") && wI.push("vFogInfos"), -1 === wI.indexOf("vFogColor") && wI.push("vFogColor")), this._useLogarithmicDepth && (OI.push("#define LOGARITHMICDEPTH"), -1 === wI.indexOf("logarithmicDepthConstant") && wI.push("logarithmicDepthConstant"));
        const SI = sI ? sI.getRenderingMesh() : II;
        if (SI && this.useVertexPulling) {
          const II = SI.geometry;
          II && (this._vertexPullingMetadata = (0, JI.e)(II), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((II, RI) => {
            wI.push(`vp_${RI}_info`)
          }))), OI.push("#define USE_VERTEX_PULLING");
          const RI = SI.geometry?.getIndexBuffer();
          RI && !SI.isUnIndexed && (OI.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), RI.is32Bits && OI.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (wI = wI.slice(), EI = EI.slice(), kI = kI.slice(), qI = this.customShaderNameResolve(this.name, wI, EI, kI, OI, lI));
        const HI = WI ? sI._getDrawWrapper(void 0, !0) : this._drawWrapper,
          pI = HI?.effect ?? null,
          vI = HI?.defines ?? null,
          KI = OI.join("\n");
        let rI = pI;
        return vI !== KI && (rI = gI.createEffect(qI, {
          attributes: lI,
          uniformsNames: wI,
          uniformBuffersNames: EI,
          samplers: kI,
          defines: KI,
          fallbacks: AI,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: bI
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, gI), WI ? sI.setEffect(rI, KI, this._materialContext) : HI && HI.setEffect(rI, KI), this._onEffectCreatedObservable && (XI.effect = rI, XI.subMesh = sI ?? II?.HZ[0] ?? null, this._onEffectCreatedObservable.notifyObservers(XI))), HI._wasPreviouslyUsingInstances = !!RI, !!rI?.isReady() && (pI !== rI && TI.resetCachedMaterial(), HI._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(II, RI) {
        const sI = RI ?? this.getEffect();
        if (!sI) return;
        const WI = this._options.uniforms; - 1 !== WI.indexOf("world") && sI.setMatrix("world", II);
        const QI = this.rU(); - 1 !== WI.indexOf("worldView") && (II.multiplyToRef(QI.getViewMatrix(), this._cachedWorldViewMatrix), sI.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== WI.indexOf("worldViewProjection") && (II.multiplyToRef(QI.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), sI.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== WI.indexOf("view") && sI.setMatrix("view", QI.getViewMatrix())
      }
      bindForSubMesh(II, RI, sI) {
        this.bind(II, RI, sI._drawWrapperOverride?.effect, sI)
      }
      bind(II, RI, sI, WI) {
        const QI = WI && this._storeEffectOnSubMeshes,
          TI = sI ?? (QI ? WI.effect : this.getEffect());
        if (!TI) return;
        const eI = this.rU();
        this._activeEffect = TI, this.bindOnlyWorldMatrix(II, sI);
        const gI = this._options.uniformBuffers;
        let MI = !1;
        if (TI && gI && gI.length > 0 && eI.iJ().supportsUniformBuffers)
          for (let lI = 0; lI < gI.length; ++lI) {
            switch (gI[lI]) {
              case "Mesh":
                RI && (RI.getMeshUniformBuffer().bindToEffect(TI, "Mesh"), RI.transferToEffect(II));
                break;
              case "Scene":
                (0, zI.u)(TI, eI.getSceneUniformBuffer()), eI.finalizeSceneUbo(), MI = !0
            }
          }
        const OI = RI && QI ? this._mustRebind(eI, TI, WI, RI.visibility) : eI.getCachedMaterial() !== this;
        if (TI && OI) {
          let II;
          for (II in MI || -1 === this._options.uniforms.indexOf("view") || TI.setMatrix("view", eI.getViewMatrix()), MI || -1 === this._options.uniforms.indexOf("projection") || TI.setMatrix("projection", eI.getProjectionMatrix()), MI || -1 === this._options.uniforms.indexOf("viewProjection") || (TI.setMatrix("viewProjection", eI.getTransformMatrix()), this._multiview && TI.setMatrix("viewProjectionR", eI._transformMatrixR)), eI.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && TI.setVector3("cameraPosition", eI.activeCamera.globalPosition), (0, zI.e)(RI, TI), (0, cI.h)(TI, this, eI), this._vertexPullingMetadata && (0, JI.d)(TI, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, zI.p)(QI ? WI.materialDefines : TI.defines, TI, eI), RI && (0, zI.g)(eI, RI, TI), this._textures) TI.setTexture(II, this._textures[II]);
          for (II in this._internalTextures) TI._bindTexture(II, this._internalTextures[II]);
          for (II in this._textureArrays) TI.setTextureArray(II, this._textureArrays[II]);
          for (II in this._ints) TI.setInt(II, this._ints[II]);
          for (II in this._uints) TI.setUInt(II, this._uints[II]);
          for (II in this._floats) TI.setFloat(II, this._floats[II]);
          for (II in this._floatsArrays) TI.setArray(II, this._floatsArrays[II]);
          for (II in this._colors3) TI.setColor3(II, this._colors3[II]);
          for (II in this._colors3Arrays) TI.setArray3(II, this._colors3Arrays[II]);
          for (II in this._colors4) {
            const RI = this._colors4[II];
            TI.setFloat4(II, RI.r, RI.g, RI.b, RI.a)
          }
          for (II in this._colors4Arrays) TI.setArray4(II, this._colors4Arrays[II]);
          for (II in this._vectors2) TI.setVector2(II, this._vectors2[II]);
          for (II in this._vectors3) TI.setVector3(II, this._vectors3[II]);
          for (II in this._vectors4) TI.setVector4(II, this._vectors4[II]);
          for (II in this._quaternions) TI.setQuaternion(II, this._quaternions[II]);
          for (II in this._matrices) TI.setMatrix(II, this._matrices[II]);
          for (II in this._matrixArrays) TI.setMatrices(II, this._matrixArrays[II]);
          for (II in this._matrices3x3) TI.setMatrix3x3(II, this._matrices3x3[II]);
          for (II in this._matrices2x2) TI.setMatrix2x2(II, this._matrices2x2[II]);
          for (II in this._vectors2Arrays) TI.setArray2(II, this._vectors2Arrays[II]);
          for (II in this._vectors3Arrays) TI.setArray3(II, this._vectors3Arrays[II]);
          for (II in this._vectors4Arrays) TI.setArray4(II, this._vectors4Arrays[II]);
          for (II in this._quaternionsArrays) TI.setArray4(II, this._quaternionsArrays[II]);
          for (II in this._uniformBuffers) {
            const RI = this._uniformBuffers[II].getBuffer();
            RI && TI.bindUniformBuffer(RI, II)
          }
          const sI = eI.iJ(),
            gI = sI.setExternalTexture;
          if (gI)
            for (II in this._externalTextures) gI.call(sI, II, this._externalTextures[II]);
          const OI = sI.setTextureSampler;
          if (OI)
            for (II in this._textureSamplers) OI.call(sI, II, this._textureSamplers[II]);
          const lI = sI.setStorageBuffer;
          if (lI)
            for (II in this._storageBuffers) lI.call(sI, II, this._storageBuffers[II])
        }
        if (TI && RI && (OI || !this.isFrozen)) {
          (0, zI.q)(RI, TI), RI.morphTargetManager && RI.morphTargetManager.isUsingTextureForTargets && RI.morphTargetManager._bind(TI);
          const II = RI.bakedVertexAnimationManager;
          if (II && II.isEnabled) {
            const II = QI ? WI._drawWrapper : this._drawWrapper;
            RI.bakedVertexAnimationManager?.bind(TI, !!II._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(RI, TI, WI)
      }
      getActiveTextures() {
        const II = super.getActiveTextures();
        for (const RI in this._textures) II.push(this._textures[RI]);
        for (const RI in this._textureArrays) {
          const sI = this._textureArrays[RI];
          for (let RI = 0; RI < sI.length; RI++) II.push(sI[RI])
        }
        return II
      }
      hasTexture(II) {
        if (super.hasTexture(II)) return !0;
        for (const sI in this._textures)
          if (this._textures[sI] === II) return !0;
        const RI = II.getInternalTexture();
        for (const sI in this._internalTextures)
          if (this._internalTextures[sI] === RI) return !0;
        for (const sI in this._textureArrays) {
          const RI = this._textureArrays[sI];
          for (let sI = 0; sI < RI.length; sI++)
            if (RI[sI] === II) return !0
        }
        return !1
      }
      clone(II) {
        const RI = WI.c.Clone((() => new wI(II, this.rU(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        RI.name = II, RI.id = II, "object" === typeof RI._shaderPath && (RI._shaderPath = {
          ...RI._shaderPath
        }), this._options = {
          ...this._options
        };
        const sI = Object.keys(this._options);
        for (const WI of sI) {
          const II = this._options[WI];
          Array.isArray(II) && (this._options[WI] = II.slice(0))
        }
        this.stencil.copyTo(RI.stencil);
        for (const WI in this._textures) RI.setTexture(WI, this._textures[WI]);
        for (const WI in this._internalTextures) RI.setInternalTexture(WI, this._internalTextures[WI]);
        for (const WI in this._textureArrays) RI.setTextureArray(WI, this._textureArrays[WI]);
        for (const WI in this._externalTextures) RI.setExternalTexture(WI, this._externalTextures[WI]);
        for (const WI in this._ints) RI.setInt(WI, this._ints[WI]);
        for (const WI in this._uints) RI.setUInt(WI, this._uints[WI]);
        for (const WI in this._floats) RI.setFloat(WI, this._floats[WI]);
        for (const WI in this._floatsArrays) RI.setFloats(WI, this._floatsArrays[WI]);
        for (const WI in this._colors3) RI.setColor3(WI, this._colors3[WI]);
        for (const WI in this._colors3Arrays) RI._colors3Arrays[WI] = this._colors3Arrays[WI];
        for (const WI in this._colors4) RI.setColor4(WI, this._colors4[WI]);
        for (const WI in this._colors4Arrays) RI._colors4Arrays[WI] = this._colors4Arrays[WI];
        for (const WI in this._vectors2) RI.setVector2(WI, this._vectors2[WI]);
        for (const WI in this._vectors3) RI.setVector3(WI, this._vectors3[WI]);
        for (const WI in this._vectors4) RI.setVector4(WI, this._vectors4[WI]);
        for (const WI in this._quaternions) RI.setQuaternion(WI, this._quaternions[WI]);
        for (const WI in this._quaternionsArrays) RI._quaternionsArrays[WI] = this._quaternionsArrays[WI];
        for (const WI in this._matrices) RI.setMatrix(WI, this._matrices[WI]);
        for (const WI in this._matrixArrays) RI._matrixArrays[WI] = this._matrixArrays[WI].slice();
        for (const WI in this._matrices3x3) RI.setMatrix3x3(WI, this._matrices3x3[WI]);
        for (const WI in this._matrices2x2) RI.setMatrix2x2(WI, this._matrices2x2[WI]);
        for (const WI in this._vectors2Arrays) RI.setArray2(WI, this._vectors2Arrays[WI]);
        for (const WI in this._vectors3Arrays) RI.setArray3(WI, this._vectors3Arrays[WI]);
        for (const WI in this._vectors4Arrays) RI.setArray4(WI, this._vectors4Arrays[WI]);
        for (const WI in this._uniformBuffers) RI.setUniformBuffer(WI, this._uniformBuffers[WI]);
        for (const WI in this._textureSamplers) RI.setTextureSampler(WI, this._textureSamplers[WI]);
        for (const WI in this._storageBuffers) RI.setStorageBuffer(WI, this._storageBuffers[WI]);
        return RI
      }
      dispose(II, RI, sI) {
        if (RI) {
          let II;
          for (II in this._textures) this._textures[II].dispose();
          for (II in this._internalTextures) this._internalTextures[II].dispose();
          for (II in this._textureArrays) {
            const RI = this._textureArrays[II];
            for (let II = 0; II < RI.length; II++) RI[II].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(II, RI, sI)
      }
      serialize() {
        const II = WI.c.Serialize(this);
        let RI;
        for (RI in II.customType = "BABYLON.ShaderMaterial", II.uniqueId = this.uniqueId, II.options = this._options, II.shaderPath = this._shaderPath, II.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, II.stencil = this.stencil.serialize(), II.textures = {}, this._textures) II.textures[RI] = this._textures[RI].serialize();
        for (RI in II.textureArrays = {}, this._textureArrays) {
          II.textureArrays[RI] = [];
          const sI = this._textureArrays[RI];
          for (let WI = 0; WI < sI.length; WI++) II.textureArrays[RI].push(sI[WI].serialize())
        }
        for (RI in II.ints = {}, this._ints) II.ints[RI] = this._ints[RI];
        for (RI in II.uints = {}, this._uints) II.uints[RI] = this._uints[RI];
        for (RI in II.floats = {}, this._floats) II.floats[RI] = this._floats[RI];
        for (RI in II.floatsArrays = {}, this._floatsArrays) II.floatsArrays[RI] = this._floatsArrays[RI];
        for (RI in II.colors3 = {}, this._colors3) {
          const sI = this._colors3[RI];
          II.colors3[RI] = [sI.r, sI.g, sI.b]
        }
        for (RI in II.colors3Arrays = {}, this._colors3Arrays) II.colors3Arrays[RI] = this._colors3Arrays[RI];
        for (RI in II.colors4 = {}, this._colors4) {
          const sI = this._colors4[RI];
          II.colors4[RI] = [sI.r, sI.g, sI.b, sI.a]
        }
        for (RI in II.colors4Arrays = {}, this._colors4Arrays) II.colors4Arrays[RI] = this._colors4Arrays[RI];
        for (RI in II.vectors2 = {}, this._vectors2) {
          const sI = this._vectors2[RI];
          II.vectors2[RI] = [sI.x, sI.y]
        }
        for (RI in II.vectors3 = {}, this._vectors3) {
          const sI = this._vectors3[RI];
          II.vectors3[RI] = [sI.x, sI.y, sI.z]
        }
        for (RI in II.vectors4 = {}, this._vectors4) {
          const sI = this._vectors4[RI];
          II.vectors4[RI] = [sI.x, sI.y, sI.z, sI.w]
        }
        for (RI in II.quaternions = {}, this._quaternions) II.quaternions[RI] = this._quaternions[RI].AeI();
        for (RI in II.matrices = {}, this._matrices) II.matrices[RI] = this._matrices[RI].AeI();
        for (RI in II.matrixArray = {}, this._matrixArrays) II.matrixArray[RI] = this._matrixArrays[RI];
        for (RI in II.matrices3x3 = {}, this._matrices3x3) II.matrices3x3[RI] = this._matrices3x3[RI];
        for (RI in II.matrices2x2 = {}, this._matrices2x2) II.matrices2x2[RI] = this._matrices2x2[RI];
        for (RI in II.vectors2Arrays = {}, this._vectors2Arrays) II.vectors2Arrays[RI] = this._vectors2Arrays[RI];
        for (RI in II.vectors3Arrays = {}, this._vectors3Arrays) II.vectors3Arrays[RI] = this._vectors3Arrays[RI];
        for (RI in II.vectors4Arrays = {}, this._vectors4Arrays) II.vectors4Arrays[RI] = this._vectors4Arrays[RI];
        for (RI in II.quaternionsArrays = {}, this._quaternionsArrays) II.quaternionsArrays[RI] = this._quaternionsArrays[RI];
        return II
      }
    }

    function EI(II, RI, sI) {
      const QI = WI.c.Parse((() => new wI(II.name, RI, II.shaderPath, II.options, II.storeEffectOnSubMeshes)), II, RI, sI);
      let eI;
      for (eI in II.stencil && QI.stencil.parse(II.stencil, RI, sI), II.textures) QI.setTexture(eI, gI.d.Parse(II.textures[eI], RI, sI));
      for (eI in II.textureArrays) {
        const WI = II.textureArrays[eI],
          TI = [];
        for (let II = 0; II < WI.length; II++) TI.push(gI.d.Parse(WI[II], RI, sI));
        QI.setTextureArray(eI, TI)
      }
      for (eI in II.ints) QI.setInt(eI, II.ints[eI]);
      for (eI in II.uints) QI.setUInt(eI, II.uints[eI]);
      for (eI in II.floats) QI.setFloat(eI, II.floats[eI]);
      for (eI in II.floatsArrays) QI.setFloats(eI, II.floatsArrays[eI]);
      for (eI in II.colors3) {
        const RI = II.colors3[eI];
        QI.setColor3(eI, {
          r: RI[0],
          g: RI[1],
          b: RI[2]
        })
      }
      for (eI in II.colors3Arrays) {
        const RI = II.colors3Arrays[eI].reduce(((II, RI, sI) => (sI % 3 === 0 ? II.push([RI]) : II[II.length - 1].push(RI), II)), []).map((II => ({
          r: II[0],
          g: II[1],
          b: II[2]
        })));
        QI.setColor3Array(eI, RI)
      }
      for (eI in II.colors4) {
        const RI = II.colors4[eI];
        QI.setColor4(eI, {
          r: RI[0],
          g: RI[1],
          b: RI[2],
          a: RI[3]
        })
      }
      for (eI in II.colors4Arrays) {
        const RI = II.colors4Arrays[eI].reduce(((II, RI, sI) => (sI % 4 === 0 ? II.push([RI]) : II[II.length - 1].push(RI), II)), []).map((II => ({
          r: II[0],
          g: II[1],
          b: II[2],
          a: II[3]
        })));
        QI.setColor4Array(eI, RI)
      }
      for (eI in II.vectors2) {
        const RI = II.vectors2[eI];
        QI.setVector2(eI, {
          x: RI[0],
          y: RI[1]
        })
      }
      for (eI in II.vectors3) {
        const RI = II.vectors3[eI];
        QI.setVector3(eI, {
          x: RI[0],
          y: RI[1],
          z: RI[2]
        })
      }
      for (eI in II.vectors4) {
        const RI = II.vectors4[eI];
        QI.setVector4(eI, {
          x: RI[0],
          y: RI[1],
          z: RI[2],
          w: RI[3]
        })
      }
      for (eI in II.quaternions) QI.setQuaternion(eI, TI.d.FromArray(II.quaternions[eI]));
      for (eI in II.matrices) QI.setMatrix(eI, TI.c.FromArray(II.matrices[eI]));
      const MI = QI;
      for (eI in II.matrixArray) MI._matrixArrays[eI] = new Float32Array(II.matrixArray[eI]);
      for (eI in II.matrices3x3) QI.setMatrix3x3(eI, II.matrices3x3[eI]);
      for (eI in II.matrices2x2) QI.setMatrix2x2(eI, II.matrices2x2[eI]);
      for (eI in II.vectors2Arrays) QI.setArray2(eI, II.vectors2Arrays[eI]);
      for (eI in II.vectors3Arrays) QI.setArray3(eI, II.vectors3Arrays[eI]);
      for (eI in II.vectors4Arrays) QI.setArray4(eI, II.vectors4Arrays[eI]);
      for (eI in II.quaternionsArrays) QI.setArray4(eI, II.quaternionsArrays[eI]);
      return QI
    }
    async function kI(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
      return await new Promise(((QI, TI) => {
        const eI = new OI.c;
        eI.addEventListener("readystatechange", (() => {
          if (4 == eI.readyState)
            if (200 == eI.status) {
              const RI = EI(JSON.parse(eI.responseText), sI || AI.e.LastCreatedScene, WI);
              II && (RI.name = II), QI(RI)
            } else TI("Unable to load the ShaderMaterial")
        })), eI.open("GET", RI), eI.send()
      }))
    }
    async function bI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const WI = this?.SnippetUrl ?? wI.SnippetUrl;
      return await new Promise(((QI, TI) => {
        const eI = new OI.c;
        eI.addEventListener("readystatechange", (() => {
          if (4 == eI.readyState)
            if (200 == eI.status) {
              const WI = JSON.parse(JSON.parse(eI.responseText).jsonPayload),
                TI = EI(JSON.parse(WI.shaderMaterial), RI || AI.e.LastCreatedScene, sI);
              TI.snippetId = II, QI(TI)
            } else TI("Unable to load the snippet " + II)
        })), eI.open("GET", WI + "/" + II.replace(/#/g, "/")), eI.send()
      }))
    }
    wI.SnippetUrl = "https://snippet.babylonjs.com";
    const xI = bI;
    let SI = !1;

    function HI() {
      SI || (SI = !0, wI.Parse = EI, wI.ParseFromFileAsync = kI, wI.ParseFromSnippetAsync = bI, wI.CreateFromSnippetAsync = xI, (0, qI.e)("BABYLON.ShaderMaterial", wI))
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);