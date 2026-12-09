export const id = 334;
export const ids = [334];
export const modules = {
  44909: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => he,
      h: () => ve,
      i: () => pe,
      m: () => ce,
      p: () => me,
      t: () => Pe
    });
    var le = je(44441),
      Me = je(44513),
      ae = je(40916),
      Re = je(44558),
      ne = je(44912),
      Ye = je(44770),
      re = je(44467),
      oe = je(44764),
      Ke = je(40933),
      ie = je(44756),
      Ae = je(44748),
      we = je(44788),
      fe = je(40959);
    const Ne = {
      effect: null,
      subMesh: null
    };
    class Pe extends oe.e {
      constructor(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(ee, Qe, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new ae.b, this._cachedWorldViewProjectionMatrix = new ae.b, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = je, this._options = {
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
          ...le
        }
      }
      get shaderPath() {
        return this._shaderPath
      }
      set shaderPath(ee) {
        this._shaderPath = ee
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
      _checkUniform(ee) {
        -1 === this._options.uniforms.indexOf(ee) && this._options.uniforms.push(ee)
      }
      setTexture(ee, Qe) {
        return -1 === this._options.samplers.indexOf(ee) && this._options.samplers.push(ee), this._textures[ee] = Qe, this
      }
      setInternalTexture(ee, Qe) {
        return -1 === this._options.samplers.indexOf(ee) && this._options.samplers.push(ee), this._internalTextures[ee] = Qe, this
      }
      removeTexture(ee) {
        delete this._textures[ee]
      }
      setTextureArray(ee, Qe) {
        return -1 === this._options.samplers.indexOf(ee) && this._options.samplers.push(ee), this._checkUniform(ee), this._textureArrays[ee] = Qe, this
      }
      setExternalTexture(ee, Qe) {
        return -1 === this._options.externalTextures.indexOf(ee) && this._options.externalTextures.push(ee), this._externalTextures[ee] = Qe, this
      }
      setFloat(ee, Qe) {
        return this._checkUniform(ee), this._floats[ee] = Qe, this
      }
      setInt(ee, Qe) {
        return this._checkUniform(ee), this._ints[ee] = Qe, this
      }
      setUInt(ee, Qe) {
        return this._checkUniform(ee), this._uints[ee] = Qe, this
      }
      setFloats(ee, Qe) {
        return this._checkUniform(ee), this._floatsArrays[ee] = Qe, this
      }
      setColor3(ee, Qe) {
        return this._checkUniform(ee), this._colors3[ee] = Qe, this
      }
      setColor3Array(ee, Qe) {
        return this._checkUniform(ee), this._colors3Arrays[ee] = Qe.reduce(((ee, Qe) => (ee.push(Qe.r, Qe.g, Qe.b), ee)), []), this
      }
      setColor4(ee, Qe) {
        return this._checkUniform(ee), this._colors4[ee] = Qe, this
      }
      setColor4Array(ee, Qe) {
        return this._checkUniform(ee), this._colors4Arrays[ee] = Qe.reduce(((ee, Qe) => (ee.push(Qe.r, Qe.g, Qe.b, Qe.a), ee)), []), this
      }
      setVector2(ee, Qe) {
        return this._checkUniform(ee), this._vectors2[ee] = Qe, this
      }
      setVector3(ee, Qe) {
        return this._checkUniform(ee), this._vectors3[ee] = Qe, this
      }
      setVector4(ee, Qe) {
        return this._checkUniform(ee), this._vectors4[ee] = Qe, this
      }
      setQuaternion(ee, Qe) {
        return this._checkUniform(ee), this._quaternions[ee] = Qe, this
      }
      setQuaternionArray(ee, Qe) {
        return this._checkUniform(ee), this._quaternionsArrays[ee] = Qe.reduce(((ee, Qe) => (Qe.toArray(ee, ee.length), ee)), []), this
      }
      setMatrix(ee, Qe) {
        return this._checkUniform(ee), this._matrices[ee] = Qe, this
      }
      setMatrices(ee, Qe) {
        this._checkUniform(ee);
        const je = new Float32Array(16 * Qe.length);
        for (let le = 0; le < Qe.length; le++) {
          Qe[le].copyToArray(je, 16 * le)
        }
        return this._matrixArrays[ee] = je, this
      }
      setMatrix3x3(ee, Qe) {
        return this._checkUniform(ee), this._matrices3x3[ee] = Qe, this
      }
      setMatrix2x2(ee, Qe) {
        return this._checkUniform(ee), this._matrices2x2[ee] = Qe, this
      }
      setArray2(ee, Qe) {
        return this._checkUniform(ee), this._vectors2Arrays[ee] = Qe, this
      }
      setArray3(ee, Qe) {
        return this._checkUniform(ee), this._vectors3Arrays[ee] = Qe, this
      }
      setArray4(ee, Qe) {
        return this._checkUniform(ee), this._vectors4Arrays[ee] = Qe, this
      }
      setUniformBuffer(ee, Qe) {
        return -1 === this._options.uniformBuffers.indexOf(ee) && this._options.uniformBuffers.push(ee), this._uniformBuffers[ee] = Qe, this
      }
      setTextureSampler(ee, Qe) {
        return -1 === this._options.samplerObjects.indexOf(ee) && this._options.samplerObjects.push(ee), this._textureSamplers[ee] = Qe, this
      }
      setStorageBuffer(ee, Qe) {
        return -1 === this._options.storageBuffers.indexOf(ee) && this._options.storageBuffers.push(ee), this._storageBuffers[ee] = Qe, this
      }
      setDefine(ee, Qe) {
        const je = ee.trimEnd() + " ",
          le = this.options.defines.findIndex((Qe => Qe === ee || Qe.startsWith(je)));
        return le >= 0 && this.options.defines.splice(le, 1), ("boolean" !== typeof Qe || Qe) && this.options.defines.push(je + Qe), this
      }
      isReadyForSubMesh(ee, Qe, je) {
        return this.isReady(ee, je, Qe)
      }
      isReady(ee, Qe, je) {
        const le = je && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const ee = le ? je._drawWrapper : this._drawWrapper;
          if (ee.effect && ee._wasPreviouslyReady && ee._wasPreviouslyUsingInstances === Qe) return !0
        }
        const ae = this.yE(),
          ne = ae.Dw(),
          re = [],
          oe = [];
        let Ke = null,
          fe = this._shaderPath,
          Pe = this._options.uniforms,
          me = this._options.uniformBuffers,
          pe = this._options.samplers;
        ne.getCaps().multiview && ae.activeCamera && ae.activeCamera.outputRenderTarget && ae.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, re.push("#define MULTIVIEW"), -1 !== Pe.indexOf("viewProjection") && -1 === Pe.indexOf("viewProjectionR") && Pe.push("viewProjectionR"));
        for (let Me = 0; Me < this._options.defines.length; Me++) {
          const ee = 0 === this._options.defines[Me].indexOf("#define") ? this._options.defines[Me] : `#define ${this._options.defines[Me]}`;
          re.push(ee)
        }
        for (let Me = 0; Me < this._options.attributes.length; Me++) oe.push(this._options.attributes[Me]);
        if (ee && ee.isVerticesDataPresent(Re.m.ColorKind) && (-1 === oe.indexOf(Re.m.ColorKind) && oe.push(Re.m.ColorKind), re.push("#define VERTEXCOLOR")), Qe && (re.push("#define INSTANCES"), (0, Ae.mb)(oe, this._materialHelperNeedsPreviousMatrices), ee?.hasThinInstances && (re.push("#define THIN_INSTANCES"), ee && ee.isVerticesDataPresent(Re.m.ColorInstanceKind) && (oe.push(Re.m.ColorInstanceKind), re.push("#define INSTANCESCOLOR")))), ee && ee.useBones && ee.computeBonesUsingShaders && ee.skeleton) {
          oe.push(Re.m.MatricesIndicesKind), oe.push(Re.m.MatricesWeightsKind), ee.numBoneInfluencers > 4 && (oe.push(Re.m.MatricesIndicesExtraKind), oe.push(Re.m.MatricesWeightsExtraKind));
          const Qe = ee.skeleton;
          re.push("#define NUM_BONE_INFLUENCERS " + ee.numBoneInfluencers), Ke = new Ye.c, Ke.addCPUSkinningFallback(0, ee), Qe.isUsingTextureForMatrices ? (re.push("#define BONETEXTURE"), -1 === Pe.indexOf("boneTextureInfo") && Pe.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (re.push("#define BonesPerMesh " + (Qe.bones.length + 1)), -1 === Pe.indexOf("mBones") && Pe.push("mBones"))
        } else re.push("#define NUM_BONE_INFLUENCERS 0");
        let ce = 0;
        const ve = ee ? ee.morphTargetManager : null;
        if (ve) {
          const Qe = -1 !== re.indexOf("#define UV1"),
            je = -1 !== re.indexOf("#define UV2"),
            le = -1 !== re.indexOf("#define TANGENT"),
            Me = -1 !== re.indexOf("#define NORMAL"),
            ae = -1 !== re.indexOf("#define VERTEXCOLOR");
          ce = (0, Ae.H)(ve, re, oe, ee, !0, Me, le, Qe, je, ae), ve.isUsingTextureForTargets && (-1 === Pe.indexOf("morphTargetTextureIndices") && Pe.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), ce > 0 && (Pe = Pe.slice(), Pe.push("morphTargetInfluences"), Pe.push("morphTargetCount"), Pe.push("morphTargetTextureInfo"), Pe.push("morphTargetTextureIndices"))
        } else re.push("#define NUM_MORPH_INFLUENCERS 0");
        if (ee) {
          const je = ee.bakedVertexAnimationManager;
          je && je.isEnabled && (re.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === Pe.indexOf("bakedVertexAnimationSettings") && Pe.push("bakedVertexAnimationSettings"), -1 === Pe.indexOf("bakedVertexAnimationTextureSizeInverted") && Pe.push("bakedVertexAnimationTextureSizeInverted"), -1 === Pe.indexOf("bakedVertexAnimationTime") && Pe.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), Qe && oe.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const Me in this._textures)
          if (!this._textures[Me].isReady()) return !1;
        for (const Me in this._internalTextures)
          if (!this._internalTextures[Me].isReady) return !1;
        ee && this.needAlphaTestingForMesh(ee) && re.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, ie.d)(Pe), (0, ie.j)(this, ae, re)), ae.fogEnabled && ee?.applyFog && ae.fogMode !== Me.i.FOGMODE_NONE && (re.push("#define FOG"), -1 === Pe.indexOf("view") && Pe.push("view"), -1 === Pe.indexOf("vFogInfos") && Pe.push("vFogInfos"), -1 === Pe.indexOf("vFogColor") && Pe.push("vFogColor")), this._useLogarithmicDepth && (re.push("#define LOGARITHMICDEPTH"), -1 === Pe.indexOf("logarithmicDepthConstant") && Pe.push("logarithmicDepthConstant"));
        const Se = je ? je.getRenderingMesh() : ee;
        if (Se && this.useVertexPulling) {
          const ee = Se.geometry;
          ee && (this._vertexPullingMetadata = (0, we.f)(ee), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ee, Qe) => {
            Pe.push(`vp_${Qe}_info`)
          }))), re.push("#define USE_VERTEX_PULLING");
          const Qe = Se.geometry?.getIndexBuffer();
          Qe && !Se.isUnIndexed && (re.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), Qe.is32Bits && re.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (Pe = Pe.slice(), me = me.slice(), pe = pe.slice(), fe = this.customShaderNameResolve(this.name, Pe, me, pe, re, oe));
        const he = le ? je._getDrawWrapper(void 0, !0) : this._drawWrapper,
          Ge = he?.effect ?? null,
          Fe = he?.defines ?? null,
          ge = re.join("\n");
        let te = Ge;
        return Fe !== ge && (te = ne.createEffect(fe, {
          attributes: oe,
          uniformsNames: Pe,
          uniformBuffersNames: me,
          samplers: pe,
          defines: ge,
          fallbacks: Ke,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: ce
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, ne), le ? je.setEffect(te, ge, this._materialContext) : he && he.setEffect(te, ge), this._onEffectCreatedObservable && (Ne.effect = te, Ne.subMesh = je ?? ee?.fT[0] ?? null, this._onEffectCreatedObservable.notifyObservers(Ne))), he._wasPreviouslyUsingInstances = !!Qe, !!te?.isReady() && (Ge !== te && ae.resetCachedMaterial(), he._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(ee, Qe) {
        const je = Qe ?? this.getEffect();
        if (!je) return;
        const le = this._options.uniforms; - 1 !== le.indexOf("world") && je.setMatrix("world", ee);
        const Me = this.yE(); - 1 !== le.indexOf("worldView") && (ee.multiplyToRef(Me.getViewMatrix(), this._cachedWorldViewMatrix), je.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== le.indexOf("worldViewProjection") && (ee.multiplyToRef(Me.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), je.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== le.indexOf("view") && je.setMatrix("view", Me.getViewMatrix())
      }
      bindForSubMesh(ee, Qe, je) {
        this.bind(ee, Qe, je._drawWrapperOverride?.effect, je)
      }
      bind(ee, Qe, je, le) {
        const Me = le && this._storeEffectOnSubMeshes,
          ae = je ?? (Me ? le.effect : this.getEffect());
        if (!ae) return;
        const Re = this.yE();
        this._activeEffect = ae, this.bindOnlyWorldMatrix(ee, je);
        const ne = this._options.uniformBuffers;
        let Ye = !1;
        if (ae && ne && ne.length > 0 && Re.Dw().supportsUniformBuffers)
          for (let oe = 0; oe < ne.length; ++oe) {
            switch (ne[oe]) {
              case "Mesh":
                Qe && (Qe.getMeshUniformBuffer().bindToEffect(ae, "Mesh"), Qe.transferToEffect(ee));
                break;
              case "Scene":
                (0, Ae.r)(ae, Re.getSceneUniformBuffer()), Re.finalizeSceneUbo(), Ye = !0
            }
          }
        const re = Qe && Me ? this._mustRebind(Re, ae, le, Qe.visibility) : Re.getCachedMaterial() !== this;
        if (ae && re) {
          let ee;
          for (ee in Ye || -1 === this._options.uniforms.indexOf("view") || ae.setMatrix("view", Re.getViewMatrix()), Ye || -1 === this._options.uniforms.indexOf("projection") || ae.setMatrix("projection", Re.getProjectionMatrix()), Ye || -1 === this._options.uniforms.indexOf("viewProjection") || (ae.setMatrix("viewProjection", Re.getTransformMatrix()), this._multiview && ae.setMatrix("viewProjectionR", Re._transformMatrixR)), Re.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && ae.setVector3("cameraPosition", Re.activeCamera.globalPosition), (0, Ae.d)(Qe, ae), (0, ie.h)(ae, this, Re), this._vertexPullingMetadata && (0, we.d)(ae, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, Ae.m)(Me ? le.materialDefines : ae.defines, ae, Re), Qe && (0, Ae.f)(Re, Qe, ae), this._textures) ae.setTexture(ee, this._textures[ee]);
          for (ee in this._internalTextures) ae._bindTexture(ee, this._internalTextures[ee]);
          for (ee in this._textureArrays) ae.setTextureArray(ee, this._textureArrays[ee]);
          for (ee in this._ints) ae.setInt(ee, this._ints[ee]);
          for (ee in this._uints) ae.setUInt(ee, this._uints[ee]);
          for (ee in this._floats) ae.setFloat(ee, this._floats[ee]);
          for (ee in this._floatsArrays) ae.setArray(ee, this._floatsArrays[ee]);
          for (ee in this._colors3) ae.setColor3(ee, this._colors3[ee]);
          for (ee in this._colors3Arrays) ae.setArray3(ee, this._colors3Arrays[ee]);
          for (ee in this._colors4) {
            const Qe = this._colors4[ee];
            ae.setFloat4(ee, Qe.r, Qe.g, Qe.b, Qe.a)
          }
          for (ee in this._colors4Arrays) ae.setArray4(ee, this._colors4Arrays[ee]);
          for (ee in this._vectors2) ae.setVector2(ee, this._vectors2[ee]);
          for (ee in this._vectors3) ae.setVector3(ee, this._vectors3[ee]);
          for (ee in this._vectors4) ae.setVector4(ee, this._vectors4[ee]);
          for (ee in this._quaternions) ae.setQuaternion(ee, this._quaternions[ee]);
          for (ee in this._matrices) ae.setMatrix(ee, this._matrices[ee]);
          for (ee in this._matrixArrays) ae.setMatrices(ee, this._matrixArrays[ee]);
          for (ee in this._matrices3x3) ae.setMatrix3x3(ee, this._matrices3x3[ee]);
          for (ee in this._matrices2x2) ae.setMatrix2x2(ee, this._matrices2x2[ee]);
          for (ee in this._vectors2Arrays) ae.setArray2(ee, this._vectors2Arrays[ee]);
          for (ee in this._vectors3Arrays) ae.setArray3(ee, this._vectors3Arrays[ee]);
          for (ee in this._vectors4Arrays) ae.setArray4(ee, this._vectors4Arrays[ee]);
          for (ee in this._quaternionsArrays) ae.setArray4(ee, this._quaternionsArrays[ee]);
          for (ee in this._uniformBuffers) {
            const Qe = this._uniformBuffers[ee].getBuffer();
            Qe && ae.bindUniformBuffer(Qe, ee)
          }
          const je = Re.Dw(),
            ne = je.setExternalTexture;
          if (ne)
            for (ee in this._externalTextures) ne.call(je, ee, this._externalTextures[ee]);
          const re = je.setTextureSampler;
          if (re)
            for (ee in this._textureSamplers) re.call(je, ee, this._textureSamplers[ee]);
          const oe = je.setStorageBuffer;
          if (oe)
            for (ee in this._storageBuffers) oe.call(je, ee, this._storageBuffers[ee])
        }
        if (ae && Qe && (re || !this.isFrozen)) {
          (0, Ae.q)(Qe, ae), Qe.morphTargetManager && Qe.morphTargetManager.isUsingTextureForTargets && Qe.morphTargetManager._bind(ae);
          const ee = Qe.bakedVertexAnimationManager;
          if (ee && ee.isEnabled) {
            const ee = Me ? le._drawWrapper : this._drawWrapper;
            Qe.bakedVertexAnimationManager?.bind(ae, !!ee._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(Qe, ae, le)
      }
      getActiveTextures() {
        const ee = super.getActiveTextures();
        for (const Qe in this._textures) ee.push(this._textures[Qe]);
        for (const Qe in this._textureArrays) {
          const je = this._textureArrays[Qe];
          for (let Qe = 0; Qe < je.length; Qe++) ee.push(je[Qe])
        }
        return ee
      }
      hasTexture(ee) {
        if (super.hasTexture(ee)) return !0;
        for (const je in this._textures)
          if (this._textures[je] === ee) return !0;
        const Qe = ee.getInternalTexture();
        for (const je in this._internalTextures)
          if (this._internalTextures[je] === Qe) return !0;
        for (const je in this._textureArrays) {
          const Qe = this._textureArrays[je];
          for (let je = 0; je < Qe.length; je++)
            if (Qe[je] === ee) return !0
        }
        return !1
      }
      clone(ee) {
        const Qe = le.c.Clone((() => new Pe(ee, this.yE(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        Qe.name = ee, Qe.id = ee, "object" === typeof Qe._shaderPath && (Qe._shaderPath = {
          ...Qe._shaderPath
        }), this._options = {
          ...this._options
        };
        const je = Object.keys(this._options);
        for (const le of je) {
          const ee = this._options[le];
          Array.isArray(ee) && (this._options[le] = ee.slice(0))
        }
        this.stencil.copyTo(Qe.stencil);
        for (const le in this._textures) Qe.setTexture(le, this._textures[le]);
        for (const le in this._internalTextures) Qe.setInternalTexture(le, this._internalTextures[le]);
        for (const le in this._textureArrays) Qe.setTextureArray(le, this._textureArrays[le]);
        for (const le in this._externalTextures) Qe.setExternalTexture(le, this._externalTextures[le]);
        for (const le in this._ints) Qe.setInt(le, this._ints[le]);
        for (const le in this._uints) Qe.setUInt(le, this._uints[le]);
        for (const le in this._floats) Qe.setFloat(le, this._floats[le]);
        for (const le in this._floatsArrays) Qe.setFloats(le, this._floatsArrays[le]);
        for (const le in this._colors3) Qe.setColor3(le, this._colors3[le]);
        for (const le in this._colors3Arrays) Qe._colors3Arrays[le] = this._colors3Arrays[le];
        for (const le in this._colors4) Qe.setColor4(le, this._colors4[le]);
        for (const le in this._colors4Arrays) Qe._colors4Arrays[le] = this._colors4Arrays[le];
        for (const le in this._vectors2) Qe.setVector2(le, this._vectors2[le]);
        for (const le in this._vectors3) Qe.setVector3(le, this._vectors3[le]);
        for (const le in this._vectors4) Qe.setVector4(le, this._vectors4[le]);
        for (const le in this._quaternions) Qe.setQuaternion(le, this._quaternions[le]);
        for (const le in this._quaternionsArrays) Qe._quaternionsArrays[le] = this._quaternionsArrays[le];
        for (const le in this._matrices) Qe.setMatrix(le, this._matrices[le]);
        for (const le in this._matrixArrays) Qe._matrixArrays[le] = this._matrixArrays[le].slice();
        for (const le in this._matrices3x3) Qe.setMatrix3x3(le, this._matrices3x3[le]);
        for (const le in this._matrices2x2) Qe.setMatrix2x2(le, this._matrices2x2[le]);
        for (const le in this._vectors2Arrays) Qe.setArray2(le, this._vectors2Arrays[le]);
        for (const le in this._vectors3Arrays) Qe.setArray3(le, this._vectors3Arrays[le]);
        for (const le in this._vectors4Arrays) Qe.setArray4(le, this._vectors4Arrays[le]);
        for (const le in this._uniformBuffers) Qe.setUniformBuffer(le, this._uniformBuffers[le]);
        for (const le in this._textureSamplers) Qe.setTextureSampler(le, this._textureSamplers[le]);
        for (const le in this._storageBuffers) Qe.setStorageBuffer(le, this._storageBuffers[le]);
        return Qe
      }
      dispose(ee, Qe, je) {
        if (Qe) {
          let ee;
          for (ee in this._textures) this._textures[ee].dispose();
          for (ee in this._internalTextures) this._internalTextures[ee].dispose();
          for (ee in this._textureArrays) {
            const Qe = this._textureArrays[ee];
            for (let ee = 0; ee < Qe.length; ee++) Qe[ee].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(ee, Qe, je)
      }
      serialize() {
        const ee = le.c.Serialize(this);
        let Qe;
        for (Qe in ee.customType = "BABYLON.ShaderMaterial", ee.uniqueId = this.uniqueId, ee.options = this._options, ee.shaderPath = this._shaderPath, ee.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, ee.stencil = this.stencil.serialize(), ee.textures = {}, this._textures) ee.textures[Qe] = this._textures[Qe].serialize();
        for (Qe in ee.textureArrays = {}, this._textureArrays) {
          ee.textureArrays[Qe] = [];
          const je = this._textureArrays[Qe];
          for (let le = 0; le < je.length; le++) ee.textureArrays[Qe].push(je[le].serialize())
        }
        for (Qe in ee.ints = {}, this._ints) ee.ints[Qe] = this._ints[Qe];
        for (Qe in ee.uints = {}, this._uints) ee.uints[Qe] = this._uints[Qe];
        for (Qe in ee.floats = {}, this._floats) ee.floats[Qe] = this._floats[Qe];
        for (Qe in ee.floatsArrays = {}, this._floatsArrays) ee.floatsArrays[Qe] = this._floatsArrays[Qe];
        for (Qe in ee.colors3 = {}, this._colors3) {
          const je = this._colors3[Qe];
          ee.colors3[Qe] = [je.r, je.g, je.b]
        }
        for (Qe in ee.colors3Arrays = {}, this._colors3Arrays) ee.colors3Arrays[Qe] = this._colors3Arrays[Qe];
        for (Qe in ee.colors4 = {}, this._colors4) {
          const je = this._colors4[Qe];
          ee.colors4[Qe] = [je.r, je.g, je.b, je.a]
        }
        for (Qe in ee.colors4Arrays = {}, this._colors4Arrays) ee.colors4Arrays[Qe] = this._colors4Arrays[Qe];
        for (Qe in ee.vectors2 = {}, this._vectors2) {
          const je = this._vectors2[Qe];
          ee.vectors2[Qe] = [je.x, je.y]
        }
        for (Qe in ee.vectors3 = {}, this._vectors3) {
          const je = this._vectors3[Qe];
          ee.vectors3[Qe] = [je.x, je.y, je.z]
        }
        for (Qe in ee.vectors4 = {}, this._vectors4) {
          const je = this._vectors4[Qe];
          ee.vectors4[Qe] = [je.x, je.y, je.z, je.w]
        }
        for (Qe in ee.quaternions = {}, this._quaternions) ee.quaternions[Qe] = this._quaternions[Qe].XRe();
        for (Qe in ee.matrices = {}, this._matrices) ee.matrices[Qe] = this._matrices[Qe].XRe();
        for (Qe in ee.matrixArray = {}, this._matrixArrays) ee.matrixArray[Qe] = this._matrixArrays[Qe];
        for (Qe in ee.matrices3x3 = {}, this._matrices3x3) ee.matrices3x3[Qe] = this._matrices3x3[Qe];
        for (Qe in ee.matrices2x2 = {}, this._matrices2x2) ee.matrices2x2[Qe] = this._matrices2x2[Qe];
        for (Qe in ee.vectors2Arrays = {}, this._vectors2Arrays) ee.vectors2Arrays[Qe] = this._vectors2Arrays[Qe];
        for (Qe in ee.vectors3Arrays = {}, this._vectors3Arrays) ee.vectors3Arrays[Qe] = this._vectors3Arrays[Qe];
        for (Qe in ee.vectors4Arrays = {}, this._vectors4Arrays) ee.vectors4Arrays[Qe] = this._vectors4Arrays[Qe];
        for (Qe in ee.quaternionsArrays = {}, this._quaternionsArrays) ee.quaternionsArrays[Qe] = this._quaternionsArrays[Qe];
        return ee
      }
    }

    function me(ee, Qe, je) {
      const Me = le.c.Parse((() => new Pe(ee.name, Qe, ee.shaderPath, ee.options, ee.storeEffectOnSubMeshes)), ee, Qe, je);
      let Re;
      for (Re in ee.stencil && Me.stencil.parse(ee.stencil, Qe, je), ee.textures) Me.setTexture(Re, ne.d.Parse(ee.textures[Re], Qe, je));
      for (Re in ee.textureArrays) {
        const le = ee.textureArrays[Re],
          ae = [];
        for (let ee = 0; ee < le.length; ee++) ae.push(ne.d.Parse(le[ee], Qe, je));
        Me.setTextureArray(Re, ae)
      }
      for (Re in ee.ints) Me.setInt(Re, ee.ints[Re]);
      for (Re in ee.uints) Me.setUInt(Re, ee.uints[Re]);
      for (Re in ee.floats) Me.setFloat(Re, ee.floats[Re]);
      for (Re in ee.floatsArrays) Me.setFloats(Re, ee.floatsArrays[Re]);
      for (Re in ee.colors3) {
        const Qe = ee.colors3[Re];
        Me.setColor3(Re, {
          r: Qe[0],
          g: Qe[1],
          b: Qe[2]
        })
      }
      for (Re in ee.colors3Arrays) {
        const Qe = ee.colors3Arrays[Re].reduce(((ee, Qe, je) => (je % 3 === 0 ? ee.push([Qe]) : ee[ee.length - 1].push(Qe), ee)), []).map((ee => ({
          r: ee[0],
          g: ee[1],
          b: ee[2]
        })));
        Me.setColor3Array(Re, Qe)
      }
      for (Re in ee.colors4) {
        const Qe = ee.colors4[Re];
        Me.setColor4(Re, {
          r: Qe[0],
          g: Qe[1],
          b: Qe[2],
          a: Qe[3]
        })
      }
      for (Re in ee.colors4Arrays) {
        const Qe = ee.colors4Arrays[Re].reduce(((ee, Qe, je) => (je % 4 === 0 ? ee.push([Qe]) : ee[ee.length - 1].push(Qe), ee)), []).map((ee => ({
          r: ee[0],
          g: ee[1],
          b: ee[2],
          a: ee[3]
        })));
        Me.setColor4Array(Re, Qe)
      }
      for (Re in ee.vectors2) {
        const Qe = ee.vectors2[Re];
        Me.setVector2(Re, {
          x: Qe[0],
          y: Qe[1]
        })
      }
      for (Re in ee.vectors3) {
        const Qe = ee.vectors3[Re];
        Me.setVector3(Re, {
          x: Qe[0],
          y: Qe[1],
          z: Qe[2]
        })
      }
      for (Re in ee.vectors4) {
        const Qe = ee.vectors4[Re];
        Me.setVector4(Re, {
          x: Qe[0],
          y: Qe[1],
          z: Qe[2],
          w: Qe[3]
        })
      }
      for (Re in ee.quaternions) Me.setQuaternion(Re, ae.f.FromArray(ee.quaternions[Re]));
      for (Re in ee.matrices) Me.setMatrix(Re, ae.b.FromArray(ee.matrices[Re]));
      const Ye = Me;
      for (Re in ee.matrixArray) Ye._matrixArrays[Re] = new Float32Array(ee.matrixArray[Re]);
      for (Re in ee.matrices3x3) Me.setMatrix3x3(Re, ee.matrices3x3[Re]);
      for (Re in ee.matrices2x2) Me.setMatrix2x2(Re, ee.matrices2x2[Re]);
      for (Re in ee.vectors2Arrays) Me.setArray2(Re, ee.vectors2Arrays[Re]);
      for (Re in ee.vectors3Arrays) Me.setArray3(Re, ee.vectors3Arrays[Re]);
      for (Re in ee.vectors4Arrays) Me.setArray4(Re, ee.vectors4Arrays[Re]);
      for (Re in ee.quaternionsArrays) Me.setArray4(Re, ee.quaternionsArrays[Re]);
      return Me
    }
    async function pe(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
      return await new Promise(((Me, ae) => {
        const Re = new re.b;
        Re.addEventListener("readystatechange", (() => {
          if (4 == Re.readyState)
            if (200 == Re.status) {
              const Qe = me(JSON.parse(Re.responseText), je || Ke.b.LastCreatedScene, le);
              ee && (Qe.name = ee), Me(Qe)
            } else ae("Unable to load the ShaderMaterial")
        })), Re.open("GET", Qe), Re.send()
      }))
    }
    async function ce(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const le = this?.SnippetUrl ?? Pe.SnippetUrl;
      return await new Promise(((Me, ae) => {
        const Re = new re.b;
        Re.addEventListener("readystatechange", (() => {
          if (4 == Re.readyState)
            if (200 == Re.status) {
              const le = JSON.parse(JSON.parse(Re.responseText).jsonPayload),
                ae = me(JSON.parse(le.shaderMaterial), Qe || Ke.b.LastCreatedScene, je);
              ae.snippetId = ee, Me(ae)
            } else ae("Unable to load the snippet " + ee)
        })), Re.open("GET", le + "/" + ee.replace(/#/g, "/")), Re.send()
      }))
    }
    Pe.SnippetUrl = "https://snippet.babylonjs.com";
    const ve = ce;
    let Se = !1;

    function he() {
      Se || (Se = !0, Pe.Parse = me, Pe.ParseFromFileAsync = pe, Pe.ParseFromSnippetAsync = ce, Pe.CreateFromSnippetAsync = ve, (0, fe.e)("BABYLON.ShaderMaterial", Pe))
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);