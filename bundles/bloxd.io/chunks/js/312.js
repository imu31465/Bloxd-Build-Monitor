export const id = 312;
export const ids = [312];
export const modules = {
  43480: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => De,
      d: () => re,
      g: () => Ze,
      h: () => Se,
      j: () => ue,
      l: () => Re
    });
    var Be = Pe(43032),
      fe = Pe(43100),
      Ee = Pe(39549),
      Ne = Pe(43146),
      Qe = Pe(43489),
      Fe = Pe(43360),
      ge = Pe(43062),
      Ue = Pe(43356),
      Ke = Pe(39574),
      ke = Pe(43338),
      ie = Pe(43331),
      de = Pe(43371),
      me = Pe(39593);
    const Oe = {
      effect: null,
      subMesh: null
    };
    class Re extends Ue.e {
      constructor(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(ee, Me, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new Ee.e, this._cachedWorldViewProjectionMatrix = new Ee.e, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = Pe, this._options = {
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
          ...Be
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
      setTexture(ee, Me) {
        return -1 === this._options.samplers.indexOf(ee) && this._options.samplers.push(ee), this._textures[ee] = Me, this
      }
      setInternalTexture(ee, Me) {
        return -1 === this._options.samplers.indexOf(ee) && this._options.samplers.push(ee), this._internalTextures[ee] = Me, this
      }
      removeTexture(ee) {
        delete this._textures[ee]
      }
      setTextureArray(ee, Me) {
        return -1 === this._options.samplers.indexOf(ee) && this._options.samplers.push(ee), this._checkUniform(ee), this._textureArrays[ee] = Me, this
      }
      setExternalTexture(ee, Me) {
        return -1 === this._options.externalTextures.indexOf(ee) && this._options.externalTextures.push(ee), this._externalTextures[ee] = Me, this
      }
      setFloat(ee, Me) {
        return this._checkUniform(ee), this._floats[ee] = Me, this
      }
      setInt(ee, Me) {
        return this._checkUniform(ee), this._ints[ee] = Me, this
      }
      setUInt(ee, Me) {
        return this._checkUniform(ee), this._uints[ee] = Me, this
      }
      setFloats(ee, Me) {
        return this._checkUniform(ee), this._floatsArrays[ee] = Me, this
      }
      setColor3(ee, Me) {
        return this._checkUniform(ee), this._colors3[ee] = Me, this
      }
      setColor3Array(ee, Me) {
        return this._checkUniform(ee), this._colors3Arrays[ee] = Me.reduce(((ee, Me) => (ee.push(Me.r, Me.g, Me.b), ee)), []), this
      }
      setColor4(ee, Me) {
        return this._checkUniform(ee), this._colors4[ee] = Me, this
      }
      setColor4Array(ee, Me) {
        return this._checkUniform(ee), this._colors4Arrays[ee] = Me.reduce(((ee, Me) => (ee.push(Me.r, Me.g, Me.b, Me.a), ee)), []), this
      }
      setVector2(ee, Me) {
        return this._checkUniform(ee), this._vectors2[ee] = Me, this
      }
      setVector3(ee, Me) {
        return this._checkUniform(ee), this._vectors3[ee] = Me, this
      }
      setVector4(ee, Me) {
        return this._checkUniform(ee), this._vectors4[ee] = Me, this
      }
      setQuaternion(ee, Me) {
        return this._checkUniform(ee), this._quaternions[ee] = Me, this
      }
      setQuaternionArray(ee, Me) {
        return this._checkUniform(ee), this._quaternionsArrays[ee] = Me.reduce(((ee, Me) => (Me.toArray(ee, ee.length), ee)), []), this
      }
      setMatrix(ee, Me) {
        return this._checkUniform(ee), this._matrices[ee] = Me, this
      }
      setMatrices(ee, Me) {
        this._checkUniform(ee);
        const Pe = new Float32Array(16 * Me.length);
        for (let Be = 0; Be < Me.length; Be++) {
          Me[Be].copyToArray(Pe, 16 * Be)
        }
        return this._matrixArrays[ee] = Pe, this
      }
      setMatrix3x3(ee, Me) {
        return this._checkUniform(ee), this._matrices3x3[ee] = Me, this
      }
      setMatrix2x2(ee, Me) {
        return this._checkUniform(ee), this._matrices2x2[ee] = Me, this
      }
      setArray2(ee, Me) {
        return this._checkUniform(ee), this._vectors2Arrays[ee] = Me, this
      }
      setArray3(ee, Me) {
        return this._checkUniform(ee), this._vectors3Arrays[ee] = Me, this
      }
      setArray4(ee, Me) {
        return this._checkUniform(ee), this._vectors4Arrays[ee] = Me, this
      }
      setUniformBuffer(ee, Me) {
        return -1 === this._options.uniformBuffers.indexOf(ee) && this._options.uniformBuffers.push(ee), this._uniformBuffers[ee] = Me, this
      }
      setTextureSampler(ee, Me) {
        return -1 === this._options.samplerObjects.indexOf(ee) && this._options.samplerObjects.push(ee), this._textureSamplers[ee] = Me, this
      }
      setStorageBuffer(ee, Me) {
        return -1 === this._options.storageBuffers.indexOf(ee) && this._options.storageBuffers.push(ee), this._storageBuffers[ee] = Me, this
      }
      setDefine(ee, Me) {
        const Pe = ee.trimEnd() + " ",
          Be = this.options.defines.findIndex((Me => Me === ee || Me.startsWith(Pe)));
        return Be >= 0 && this.options.defines.splice(Be, 1), ("boolean" !== typeof Me || Me) && this.options.defines.push(Pe + Me), this
      }
      isReadyForSubMesh(ee, Me, Pe) {
        return this.isReady(ee, Pe, Me)
      }
      isReady(ee, Me, Pe) {
        const Be = Pe && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const ee = Be ? Pe._drawWrapper : this._drawWrapper;
          if (ee.effect && ee._wasPreviouslyReady && ee._wasPreviouslyUsingInstances === Me) return !0
        }
        const Ee = this.oW(),
          Qe = Ee.xd(),
          ge = [],
          Ue = [];
        let Ke = null,
          me = this._shaderPath,
          Re = this._options.uniforms,
          ue = this._options.uniformBuffers,
          Ze = this._options.samplers;
        Qe.getCaps().multiview && Ee.activeCamera && Ee.activeCamera.outputRenderTarget && Ee.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, ge.push("#define MULTIVIEW"), -1 !== Re.indexOf("viewProjection") && -1 === Re.indexOf("viewProjectionR") && Re.push("viewProjectionR"));
        for (let fe = 0; fe < this._options.defines.length; fe++) {
          const ee = 0 === this._options.defines[fe].indexOf("#define") ? this._options.defines[fe] : `#define ${this._options.defines[fe]}`;
          ge.push(ee)
        }
        for (let fe = 0; fe < this._options.attributes.length; fe++) Ue.push(this._options.attributes[fe]);
        if (ee && ee.isVerticesDataPresent(Ne.k.ColorKind) && (-1 === Ue.indexOf(Ne.k.ColorKind) && Ue.push(Ne.k.ColorKind), ge.push("#define VERTEXCOLOR")), Me && (ge.push("#define INSTANCES"), (0, ie.vb)(Ue, this._materialHelperNeedsPreviousMatrices), ee?.hasThinInstances && (ge.push("#define THIN_INSTANCES"), ee && ee.isVerticesDataPresent(Ne.k.ColorInstanceKind) && (Ue.push(Ne.k.ColorInstanceKind), ge.push("#define INSTANCESCOLOR")))), ee && ee.useBones && ee.computeBonesUsingShaders && ee.skeleton) {
          Ue.push(Ne.k.MatricesIndicesKind), Ue.push(Ne.k.MatricesWeightsKind), ee.numBoneInfluencers > 4 && (Ue.push(Ne.k.MatricesIndicesExtraKind), Ue.push(Ne.k.MatricesWeightsExtraKind));
          const Me = ee.skeleton;
          ge.push("#define NUM_BONE_INFLUENCERS " + ee.numBoneInfluencers), Ke = new Fe.d, Ke.addCPUSkinningFallback(0, ee), Me.isUsingTextureForMatrices ? (ge.push("#define BONETEXTURE"), -1 === Re.indexOf("boneTextureInfo") && Re.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (ge.push("#define BonesPerMesh " + (Me.bones.length + 1)), -1 === Re.indexOf("mBones") && Re.push("mBones"))
        } else ge.push("#define NUM_BONE_INFLUENCERS 0");
        let Se = 0;
        const re = ee ? ee.morphTargetManager : null;
        if (re) {
          const Me = -1 !== ge.indexOf("#define UV1"),
            Pe = -1 !== ge.indexOf("#define UV2"),
            Be = -1 !== ge.indexOf("#define TANGENT"),
            fe = -1 !== ge.indexOf("#define NORMAL"),
            Ee = -1 !== ge.indexOf("#define VERTEXCOLOR");
          Se = (0, ie.N)(re, ge, Ue, ee, !0, fe, Be, Me, Pe, Ee), re.isUsingTextureForTargets && (-1 === Re.indexOf("morphTargetTextureIndices") && Re.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), Se > 0 && (Re = Re.slice(), Re.push("morphTargetInfluences"), Re.push("morphTargetCount"), Re.push("morphTargetTextureInfo"), Re.push("morphTargetTextureIndices"))
        } else ge.push("#define NUM_MORPH_INFLUENCERS 0");
        if (ee) {
          const Pe = ee.bakedVertexAnimationManager;
          Pe && Pe.isEnabled && (ge.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === Re.indexOf("bakedVertexAnimationSettings") && Re.push("bakedVertexAnimationSettings"), -1 === Re.indexOf("bakedVertexAnimationTextureSizeInverted") && Re.push("bakedVertexAnimationTextureSizeInverted"), -1 === Re.indexOf("bakedVertexAnimationTime") && Re.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), Me && Ue.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const fe in this._textures)
          if (!this._textures[fe].isReady()) return !1;
        for (const fe in this._internalTextures)
          if (!this._internalTextures[fe].isReady) return !1;
        ee && this.needAlphaTestingForMesh(ee) && ge.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, ke.d)(Re), (0, ke.k)(this, Ee, ge)), Ee.fogEnabled && ee?.applyFog && Ee.fogMode !== fe.d.FOGMODE_NONE && (ge.push("#define FOG"), -1 === Re.indexOf("view") && Re.push("view"), -1 === Re.indexOf("vFogInfos") && Re.push("vFogInfos"), -1 === Re.indexOf("vFogColor") && Re.push("vFogColor")), this._useLogarithmicDepth && (ge.push("#define LOGARITHMICDEPTH"), -1 === Re.indexOf("logarithmicDepthConstant") && Re.push("logarithmicDepthConstant"));
        const Ie = Pe ? Pe.getRenderingMesh() : ee;
        if (Ie && this.useVertexPulling) {
          const ee = Ie.geometry;
          ee && (this._vertexPullingMetadata = (0, de.c)(ee), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ee, Me) => {
            Re.push(`vp_${Me}_info`)
          }))), ge.push("#define USE_VERTEX_PULLING");
          const Me = Ie.geometry?.getIndexBuffer();
          Me && !Ie.isUnIndexed && (ge.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), Me.is32Bits && ge.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (Re = Re.slice(), ue = ue.slice(), Ze = Ze.slice(), me = this.customShaderNameResolve(this.name, Re, ue, Ze, ge, Ue));
        const De = Be ? Pe._getDrawWrapper(void 0, !0) : this._drawWrapper,
          be = De?.effect ?? null,
          ve = De?.defines ?? null,
          ne = ge.join("\n");
        let Ae = be;
        return ve !== ne && (Ae = Qe.createEffect(me, {
          attributes: Ue,
          uniformsNames: Re,
          uniformBuffersNames: ue,
          samplers: Ze,
          defines: ne,
          fallbacks: Ke,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: Se
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, Qe), Be ? Pe.setEffect(Ae, ne, this._materialContext) : De && De.setEffect(Ae, ne), this._onEffectCreatedObservable && (Oe.effect = Ae, Oe.subMesh = Pe ?? ee?.aJ[0] ?? null, this._onEffectCreatedObservable.notifyObservers(Oe))), De._wasPreviouslyUsingInstances = !!Me, !!Ae?.isReady() && (be !== Ae && Ee.resetCachedMaterial(), De._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(ee, Me) {
        const Pe = Me ?? this.getEffect();
        if (!Pe) return;
        const Be = this._options.uniforms; - 1 !== Be.indexOf("world") && Pe.setMatrix("world", ee);
        const fe = this.oW(); - 1 !== Be.indexOf("worldView") && (ee.multiplyToRef(fe.getViewMatrix(), this._cachedWorldViewMatrix), Pe.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== Be.indexOf("worldViewProjection") && (ee.multiplyToRef(fe.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), Pe.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== Be.indexOf("view") && Pe.setMatrix("view", fe.getViewMatrix())
      }
      bindForSubMesh(ee, Me, Pe) {
        this.bind(ee, Me, Pe._drawWrapperOverride?.effect, Pe)
      }
      bind(ee, Me, Pe, Be) {
        const fe = Be && this._storeEffectOnSubMeshes,
          Ee = Pe ?? (fe ? Be.effect : this.getEffect());
        if (!Ee) return;
        const Ne = this.oW();
        this._activeEffect = Ee, this.bindOnlyWorldMatrix(ee, Pe);
        const Qe = this._options.uniformBuffers;
        let Fe = !1;
        if (Ee && Qe && Qe.length > 0 && Ne.xd().supportsUniformBuffers)
          for (let Ue = 0; Ue < Qe.length; ++Ue) {
            switch (Qe[Ue]) {
              case "Mesh":
                Me && (Me.getMeshUniformBuffer().bindToEffect(Ee, "Mesh"), Me.transferToEffect(ee));
                break;
              case "Scene":
                (0, ie.v)(Ee, Ne.getSceneUniformBuffer()), Ne.finalizeSceneUbo(), Fe = !0
            }
          }
        const ge = Me && fe ? this._mustRebind(Ne, Ee, Be, Me.visibility) : Ne.getCachedMaterial() !== this;
        if (Ee && ge) {
          let ee;
          for (ee in Fe || -1 === this._options.uniforms.indexOf("view") || Ee.setMatrix("view", Ne.getViewMatrix()), Fe || -1 === this._options.uniforms.indexOf("projection") || Ee.setMatrix("projection", Ne.getProjectionMatrix()), Fe || -1 === this._options.uniforms.indexOf("viewProjection") || (Ee.setMatrix("viewProjection", Ne.getTransformMatrix()), this._multiview && Ee.setMatrix("viewProjectionR", Ne._transformMatrixR)), Ne.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && Ee.setVector3("cameraPosition", Ne.activeCamera.globalPosition), (0, ie.h)(Me, Ee), (0, ke.e)(Ee, this, Ne), this._vertexPullingMetadata && (0, de.b)(Ee, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, ie.r)(fe ? Be.materialDefines : Ee.defines, Ee, Ne), Me && (0, ie.j)(Ne, Me, Ee), this._textures) Ee.setTexture(ee, this._textures[ee]);
          for (ee in this._internalTextures) Ee._bindTexture(ee, this._internalTextures[ee]);
          for (ee in this._textureArrays) Ee.setTextureArray(ee, this._textureArrays[ee]);
          for (ee in this._ints) Ee.setInt(ee, this._ints[ee]);
          for (ee in this._uints) Ee.setUInt(ee, this._uints[ee]);
          for (ee in this._floats) Ee.setFloat(ee, this._floats[ee]);
          for (ee in this._floatsArrays) Ee.setArray(ee, this._floatsArrays[ee]);
          for (ee in this._colors3) Ee.setColor3(ee, this._colors3[ee]);
          for (ee in this._colors3Arrays) Ee.setArray3(ee, this._colors3Arrays[ee]);
          for (ee in this._colors4) {
            const Me = this._colors4[ee];
            Ee.setFloat4(ee, Me.r, Me.g, Me.b, Me.a)
          }
          for (ee in this._colors4Arrays) Ee.setArray4(ee, this._colors4Arrays[ee]);
          for (ee in this._vectors2) Ee.setVector2(ee, this._vectors2[ee]);
          for (ee in this._vectors3) Ee.setVector3(ee, this._vectors3[ee]);
          for (ee in this._vectors4) Ee.setVector4(ee, this._vectors4[ee]);
          for (ee in this._quaternions) Ee.setQuaternion(ee, this._quaternions[ee]);
          for (ee in this._matrices) Ee.setMatrix(ee, this._matrices[ee]);
          for (ee in this._matrixArrays) Ee.setMatrices(ee, this._matrixArrays[ee]);
          for (ee in this._matrices3x3) Ee.setMatrix3x3(ee, this._matrices3x3[ee]);
          for (ee in this._matrices2x2) Ee.setMatrix2x2(ee, this._matrices2x2[ee]);
          for (ee in this._vectors2Arrays) Ee.setArray2(ee, this._vectors2Arrays[ee]);
          for (ee in this._vectors3Arrays) Ee.setArray3(ee, this._vectors3Arrays[ee]);
          for (ee in this._vectors4Arrays) Ee.setArray4(ee, this._vectors4Arrays[ee]);
          for (ee in this._quaternionsArrays) Ee.setArray4(ee, this._quaternionsArrays[ee]);
          for (ee in this._uniformBuffers) {
            const Me = this._uniformBuffers[ee].getBuffer();
            Me && Ee.bindUniformBuffer(Me, ee)
          }
          const Pe = Ne.xd(),
            Qe = Pe.setExternalTexture;
          if (Qe)
            for (ee in this._externalTextures) Qe.call(Pe, ee, this._externalTextures[ee]);
          const ge = Pe.setTextureSampler;
          if (ge)
            for (ee in this._textureSamplers) ge.call(Pe, ee, this._textureSamplers[ee]);
          const Ue = Pe.setStorageBuffer;
          if (Ue)
            for (ee in this._storageBuffers) Ue.call(Pe, ee, this._storageBuffers[ee])
        }
        if (Ee && Me && (ge || !this.isFrozen)) {
          (0, ie.t)(Me, Ee), Me.morphTargetManager && Me.morphTargetManager.isUsingTextureForTargets && Me.morphTargetManager._bind(Ee);
          const ee = Me.bakedVertexAnimationManager;
          if (ee && ee.isEnabled) {
            const ee = fe ? Be._drawWrapper : this._drawWrapper;
            Me.bakedVertexAnimationManager?.bind(Ee, !!ee._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(Me, Ee, Be)
      }
      getActiveTextures() {
        const ee = super.getActiveTextures();
        for (const Me in this._textures) ee.push(this._textures[Me]);
        for (const Me in this._textureArrays) {
          const Pe = this._textureArrays[Me];
          for (let Me = 0; Me < Pe.length; Me++) ee.push(Pe[Me])
        }
        return ee
      }
      hasTexture(ee) {
        if (super.hasTexture(ee)) return !0;
        for (const Pe in this._textures)
          if (this._textures[Pe] === ee) return !0;
        const Me = ee.getInternalTexture();
        for (const Pe in this._internalTextures)
          if (this._internalTextures[Pe] === Me) return !0;
        for (const Pe in this._textureArrays) {
          const Me = this._textureArrays[Pe];
          for (let Pe = 0; Pe < Me.length; Pe++)
            if (Me[Pe] === ee) return !0
        }
        return !1
      }
      clone(ee) {
        const Me = Be.e.Clone((() => new Re(ee, this.oW(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        Me.name = ee, Me.id = ee, "object" === typeof Me._shaderPath && (Me._shaderPath = {
          ...Me._shaderPath
        }), this._options = {
          ...this._options
        };
        const Pe = Object.keys(this._options);
        for (const Be of Pe) {
          const ee = this._options[Be];
          Array.isArray(ee) && (this._options[Be] = ee.slice(0))
        }
        this.stencil.copyTo(Me.stencil);
        for (const Be in this._textures) Me.setTexture(Be, this._textures[Be]);
        for (const Be in this._internalTextures) Me.setInternalTexture(Be, this._internalTextures[Be]);
        for (const Be in this._textureArrays) Me.setTextureArray(Be, this._textureArrays[Be]);
        for (const Be in this._externalTextures) Me.setExternalTexture(Be, this._externalTextures[Be]);
        for (const Be in this._ints) Me.setInt(Be, this._ints[Be]);
        for (const Be in this._uints) Me.setUInt(Be, this._uints[Be]);
        for (const Be in this._floats) Me.setFloat(Be, this._floats[Be]);
        for (const Be in this._floatsArrays) Me.setFloats(Be, this._floatsArrays[Be]);
        for (const Be in this._colors3) Me.setColor3(Be, this._colors3[Be]);
        for (const Be in this._colors3Arrays) Me._colors3Arrays[Be] = this._colors3Arrays[Be];
        for (const Be in this._colors4) Me.setColor4(Be, this._colors4[Be]);
        for (const Be in this._colors4Arrays) Me._colors4Arrays[Be] = this._colors4Arrays[Be];
        for (const Be in this._vectors2) Me.setVector2(Be, this._vectors2[Be]);
        for (const Be in this._vectors3) Me.setVector3(Be, this._vectors3[Be]);
        for (const Be in this._vectors4) Me.setVector4(Be, this._vectors4[Be]);
        for (const Be in this._quaternions) Me.setQuaternion(Be, this._quaternions[Be]);
        for (const Be in this._quaternionsArrays) Me._quaternionsArrays[Be] = this._quaternionsArrays[Be];
        for (const Be in this._matrices) Me.setMatrix(Be, this._matrices[Be]);
        for (const Be in this._matrixArrays) Me._matrixArrays[Be] = this._matrixArrays[Be].slice();
        for (const Be in this._matrices3x3) Me.setMatrix3x3(Be, this._matrices3x3[Be]);
        for (const Be in this._matrices2x2) Me.setMatrix2x2(Be, this._matrices2x2[Be]);
        for (const Be in this._vectors2Arrays) Me.setArray2(Be, this._vectors2Arrays[Be]);
        for (const Be in this._vectors3Arrays) Me.setArray3(Be, this._vectors3Arrays[Be]);
        for (const Be in this._vectors4Arrays) Me.setArray4(Be, this._vectors4Arrays[Be]);
        for (const Be in this._uniformBuffers) Me.setUniformBuffer(Be, this._uniformBuffers[Be]);
        for (const Be in this._textureSamplers) Me.setTextureSampler(Be, this._textureSamplers[Be]);
        for (const Be in this._storageBuffers) Me.setStorageBuffer(Be, this._storageBuffers[Be]);
        return Me
      }
      dispose(ee, Me, Pe) {
        if (Me) {
          let ee;
          for (ee in this._textures) this._textures[ee].dispose();
          for (ee in this._internalTextures) this._internalTextures[ee].dispose();
          for (ee in this._textureArrays) {
            const Me = this._textureArrays[ee];
            for (let ee = 0; ee < Me.length; ee++) Me[ee].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(ee, Me, Pe)
      }
      serialize() {
        const ee = Be.e.Serialize(this);
        let Me;
        for (Me in ee.customType = "BABYLON.ShaderMaterial", ee.uniqueId = this.uniqueId, ee.options = this._options, ee.shaderPath = this._shaderPath, ee.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, ee.stencil = this.stencil.serialize(), ee.textures = {}, this._textures) ee.textures[Me] = this._textures[Me].serialize();
        for (Me in ee.textureArrays = {}, this._textureArrays) {
          ee.textureArrays[Me] = [];
          const Pe = this._textureArrays[Me];
          for (let Be = 0; Be < Pe.length; Be++) ee.textureArrays[Me].push(Pe[Be].serialize())
        }
        for (Me in ee.ints = {}, this._ints) ee.ints[Me] = this._ints[Me];
        for (Me in ee.uints = {}, this._uints) ee.uints[Me] = this._uints[Me];
        for (Me in ee.floats = {}, this._floats) ee.floats[Me] = this._floats[Me];
        for (Me in ee.floatsArrays = {}, this._floatsArrays) ee.floatsArrays[Me] = this._floatsArrays[Me];
        for (Me in ee.colors3 = {}, this._colors3) {
          const Pe = this._colors3[Me];
          ee.colors3[Me] = [Pe.r, Pe.g, Pe.b]
        }
        for (Me in ee.colors3Arrays = {}, this._colors3Arrays) ee.colors3Arrays[Me] = this._colors3Arrays[Me];
        for (Me in ee.colors4 = {}, this._colors4) {
          const Pe = this._colors4[Me];
          ee.colors4[Me] = [Pe.r, Pe.g, Pe.b, Pe.a]
        }
        for (Me in ee.colors4Arrays = {}, this._colors4Arrays) ee.colors4Arrays[Me] = this._colors4Arrays[Me];
        for (Me in ee.vectors2 = {}, this._vectors2) {
          const Pe = this._vectors2[Me];
          ee.vectors2[Me] = [Pe.x, Pe.y]
        }
        for (Me in ee.vectors3 = {}, this._vectors3) {
          const Pe = this._vectors3[Me];
          ee.vectors3[Me] = [Pe.x, Pe.y, Pe.z]
        }
        for (Me in ee.vectors4 = {}, this._vectors4) {
          const Pe = this._vectors4[Me];
          ee.vectors4[Me] = [Pe.x, Pe.y, Pe.z, Pe.w]
        }
        for (Me in ee.quaternions = {}, this._quaternions) ee.quaternions[Me] = this._quaternions[Me].GEe();
        for (Me in ee.matrices = {}, this._matrices) ee.matrices[Me] = this._matrices[Me].GEe();
        for (Me in ee.matrixArray = {}, this._matrixArrays) ee.matrixArray[Me] = this._matrixArrays[Me];
        for (Me in ee.matrices3x3 = {}, this._matrices3x3) ee.matrices3x3[Me] = this._matrices3x3[Me];
        for (Me in ee.matrices2x2 = {}, this._matrices2x2) ee.matrices2x2[Me] = this._matrices2x2[Me];
        for (Me in ee.vectors2Arrays = {}, this._vectors2Arrays) ee.vectors2Arrays[Me] = this._vectors2Arrays[Me];
        for (Me in ee.vectors3Arrays = {}, this._vectors3Arrays) ee.vectors3Arrays[Me] = this._vectors3Arrays[Me];
        for (Me in ee.vectors4Arrays = {}, this._vectors4Arrays) ee.vectors4Arrays[Me] = this._vectors4Arrays[Me];
        for (Me in ee.quaternionsArrays = {}, this._quaternionsArrays) ee.quaternionsArrays[Me] = this._quaternionsArrays[Me];
        return ee
      }
    }

    function ue(ee, Me, Pe) {
      const fe = Be.e.Parse((() => new Re(ee.name, Me, ee.shaderPath, ee.options, ee.storeEffectOnSubMeshes)), ee, Me, Pe);
      let Ne;
      for (Ne in ee.stencil && fe.stencil.parse(ee.stencil, Me, Pe), ee.textures) fe.setTexture(Ne, Qe.d.Parse(ee.textures[Ne], Me, Pe));
      for (Ne in ee.textureArrays) {
        const Be = ee.textureArrays[Ne],
          Ee = [];
        for (let ee = 0; ee < Be.length; ee++) Ee.push(Qe.d.Parse(Be[ee], Me, Pe));
        fe.setTextureArray(Ne, Ee)
      }
      for (Ne in ee.ints) fe.setInt(Ne, ee.ints[Ne]);
      for (Ne in ee.uints) fe.setUInt(Ne, ee.uints[Ne]);
      for (Ne in ee.floats) fe.setFloat(Ne, ee.floats[Ne]);
      for (Ne in ee.floatsArrays) fe.setFloats(Ne, ee.floatsArrays[Ne]);
      for (Ne in ee.colors3) {
        const Me = ee.colors3[Ne];
        fe.setColor3(Ne, {
          r: Me[0],
          g: Me[1],
          b: Me[2]
        })
      }
      for (Ne in ee.colors3Arrays) {
        const Me = ee.colors3Arrays[Ne].reduce(((ee, Me, Pe) => (Pe % 3 === 0 ? ee.push([Me]) : ee[ee.length - 1].push(Me), ee)), []).map((ee => ({
          r: ee[0],
          g: ee[1],
          b: ee[2]
        })));
        fe.setColor3Array(Ne, Me)
      }
      for (Ne in ee.colors4) {
        const Me = ee.colors4[Ne];
        fe.setColor4(Ne, {
          r: Me[0],
          g: Me[1],
          b: Me[2],
          a: Me[3]
        })
      }
      for (Ne in ee.colors4Arrays) {
        const Me = ee.colors4Arrays[Ne].reduce(((ee, Me, Pe) => (Pe % 4 === 0 ? ee.push([Me]) : ee[ee.length - 1].push(Me), ee)), []).map((ee => ({
          r: ee[0],
          g: ee[1],
          b: ee[2],
          a: ee[3]
        })));
        fe.setColor4Array(Ne, Me)
      }
      for (Ne in ee.vectors2) {
        const Me = ee.vectors2[Ne];
        fe.setVector2(Ne, {
          x: Me[0],
          y: Me[1]
        })
      }
      for (Ne in ee.vectors3) {
        const Me = ee.vectors3[Ne];
        fe.setVector3(Ne, {
          x: Me[0],
          y: Me[1],
          z: Me[2]
        })
      }
      for (Ne in ee.vectors4) {
        const Me = ee.vectors4[Ne];
        fe.setVector4(Ne, {
          x: Me[0],
          y: Me[1],
          z: Me[2],
          w: Me[3]
        })
      }
      for (Ne in ee.quaternions) fe.setQuaternion(Ne, Ee.g.FromArray(ee.quaternions[Ne]));
      for (Ne in ee.matrices) fe.setMatrix(Ne, Ee.e.FromArray(ee.matrices[Ne]));
      const Fe = fe;
      for (Ne in ee.matrixArray) Fe._matrixArrays[Ne] = new Float32Array(ee.matrixArray[Ne]);
      for (Ne in ee.matrices3x3) fe.setMatrix3x3(Ne, ee.matrices3x3[Ne]);
      for (Ne in ee.matrices2x2) fe.setMatrix2x2(Ne, ee.matrices2x2[Ne]);
      for (Ne in ee.vectors2Arrays) fe.setArray2(Ne, ee.vectors2Arrays[Ne]);
      for (Ne in ee.vectors3Arrays) fe.setArray3(Ne, ee.vectors3Arrays[Ne]);
      for (Ne in ee.vectors4Arrays) fe.setArray4(Ne, ee.vectors4Arrays[Ne]);
      for (Ne in ee.quaternionsArrays) fe.setArray4(Ne, ee.quaternionsArrays[Ne]);
      return fe
    }
    async function Ze(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
      return await new Promise(((fe, Ee) => {
        const Ne = new ge.b;
        Ne.addEventListener("readystatechange", (() => {
          if (4 == Ne.readyState)
            if (200 == Ne.status) {
              const Me = ue(JSON.parse(Ne.responseText), Pe || Ke.c.LastCreatedScene, Be);
              ee && (Me.name = ee), fe(Me)
            } else Ee("Unable to load the ShaderMaterial")
        })), Ne.open("GET", Me), Ne.send()
      }))
    }
    async function Se(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const Be = this?.SnippetUrl ?? Re.SnippetUrl;
      return await new Promise(((fe, Ee) => {
        const Ne = new ge.b;
        Ne.addEventListener("readystatechange", (() => {
          if (4 == Ne.readyState)
            if (200 == Ne.status) {
              const Be = JSON.parse(JSON.parse(Ne.responseText).jsonPayload),
                Ee = ue(JSON.parse(Be.shaderMaterial), Me || Ke.c.LastCreatedScene, Pe);
              Ee.snippetId = ee, fe(Ee)
            } else Ee("Unable to load the snippet " + ee)
        })), Ne.open("GET", Be + "/" + ee.replace(/#/g, "/")), Ne.send()
      }))
    }
    Re.SnippetUrl = "https://snippet.babylonjs.com";
    const re = Se;
    let Ie = !1;

    function De() {
      Ie || (Ie = !0, Re.Parse = ue, Re.ParseFromFileAsync = Ze, Re.ParseFromSnippetAsync = Se, Re.CreateFromSnippetAsync = re, (0, me.h)("BABYLON.ShaderMaterial", Re))
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);