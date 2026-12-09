export const id = 338;
export const ids = [338];
export const modules = {
  45312: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Bt,
      f: () => Qt,
      i: () => ot,
      j: () => It,
      m: () => qt,
      o: () => it
    });
    var Lt = ht(44854),
      Rt = ht(44923),
      At = ht(41225),
      bt = ht(44980),
      Ut = ht(45318),
      Gt = ht(45188),
      et = ht(44877),
      kt = ht(45179),
      mt = ht(41251),
      Tt = ht(45170),
      Ot = ht(45164),
      rt = ht(45205),
      ft = ht(41278);
    const Kt = {
      effect: null,
      subMesh: null
    };
    class it extends kt.e {
      constructor(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(tt, pt, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new At.c, this._cachedWorldViewProjectionMatrix = new At.c, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = ht, this._options = {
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
          ...Lt
        }
      }
      get shaderPath() {
        return this._shaderPath
      }
      set shaderPath(tt) {
        this._shaderPath = tt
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
      _checkUniform(tt) {
        -1 === this._options.uniforms.indexOf(tt) && this._options.uniforms.push(tt)
      }
      setTexture(tt, pt) {
        return -1 === this._options.samplers.indexOf(tt) && this._options.samplers.push(tt), this._textures[tt] = pt, this
      }
      setInternalTexture(tt, pt) {
        return -1 === this._options.samplers.indexOf(tt) && this._options.samplers.push(tt), this._internalTextures[tt] = pt, this
      }
      removeTexture(tt) {
        delete this._textures[tt]
      }
      setTextureArray(tt, pt) {
        return -1 === this._options.samplers.indexOf(tt) && this._options.samplers.push(tt), this._checkUniform(tt), this._textureArrays[tt] = pt, this
      }
      setExternalTexture(tt, pt) {
        return -1 === this._options.externalTextures.indexOf(tt) && this._options.externalTextures.push(tt), this._externalTextures[tt] = pt, this
      }
      setFloat(tt, pt) {
        return this._checkUniform(tt), this._floats[tt] = pt, this
      }
      setInt(tt, pt) {
        return this._checkUniform(tt), this._ints[tt] = pt, this
      }
      setUInt(tt, pt) {
        return this._checkUniform(tt), this._uints[tt] = pt, this
      }
      setFloats(tt, pt) {
        return this._checkUniform(tt), this._floatsArrays[tt] = pt, this
      }
      setColor3(tt, pt) {
        return this._checkUniform(tt), this._colors3[tt] = pt, this
      }
      setColor3Array(tt, pt) {
        return this._checkUniform(tt), this._colors3Arrays[tt] = pt.reduce(((tt, pt) => (tt.push(pt.r, pt.g, pt.b), tt)), []), this
      }
      setColor4(tt, pt) {
        return this._checkUniform(tt), this._colors4[tt] = pt, this
      }
      setColor4Array(tt, pt) {
        return this._checkUniform(tt), this._colors4Arrays[tt] = pt.reduce(((tt, pt) => (tt.push(pt.r, pt.g, pt.b, pt.a), tt)), []), this
      }
      setVector2(tt, pt) {
        return this._checkUniform(tt), this._vectors2[tt] = pt, this
      }
      setVector3(tt, pt) {
        return this._checkUniform(tt), this._vectors3[tt] = pt, this
      }
      setVector4(tt, pt) {
        return this._checkUniform(tt), this._vectors4[tt] = pt, this
      }
      setQuaternion(tt, pt) {
        return this._checkUniform(tt), this._quaternions[tt] = pt, this
      }
      setQuaternionArray(tt, pt) {
        return this._checkUniform(tt), this._quaternionsArrays[tt] = pt.reduce(((tt, pt) => (pt.toArray(tt, tt.length), tt)), []), this
      }
      setMatrix(tt, pt) {
        return this._checkUniform(tt), this._matrices[tt] = pt, this
      }
      setMatrices(tt, pt) {
        this._checkUniform(tt);
        const ht = new Float32Array(16 * pt.length);
        for (let Lt = 0; Lt < pt.length; Lt++) {
          pt[Lt].copyToArray(ht, 16 * Lt)
        }
        return this._matrixArrays[tt] = ht, this
      }
      setMatrix3x3(tt, pt) {
        return this._checkUniform(tt), this._matrices3x3[tt] = pt, this
      }
      setMatrix2x2(tt, pt) {
        return this._checkUniform(tt), this._matrices2x2[tt] = pt, this
      }
      setArray2(tt, pt) {
        return this._checkUniform(tt), this._vectors2Arrays[tt] = pt, this
      }
      setArray3(tt, pt) {
        return this._checkUniform(tt), this._vectors3Arrays[tt] = pt, this
      }
      setArray4(tt, pt) {
        return this._checkUniform(tt), this._vectors4Arrays[tt] = pt, this
      }
      setUniformBuffer(tt, pt) {
        return -1 === this._options.uniformBuffers.indexOf(tt) && this._options.uniformBuffers.push(tt), this._uniformBuffers[tt] = pt, this
      }
      setTextureSampler(tt, pt) {
        return -1 === this._options.samplerObjects.indexOf(tt) && this._options.samplerObjects.push(tt), this._textureSamplers[tt] = pt, this
      }
      setStorageBuffer(tt, pt) {
        return -1 === this._options.storageBuffers.indexOf(tt) && this._options.storageBuffers.push(tt), this._storageBuffers[tt] = pt, this
      }
      setDefine(tt, pt) {
        const ht = tt.trimEnd() + " ",
          Lt = this.options.defines.findIndex((pt => pt === tt || pt.startsWith(ht)));
        return Lt >= 0 && this.options.defines.splice(Lt, 1), ("boolean" !== typeof pt || pt) && this.options.defines.push(ht + pt), this
      }
      isReadyForSubMesh(tt, pt, ht) {
        return this.isReady(tt, ht, pt)
      }
      isReady(tt, pt, ht) {
        const Lt = ht && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const tt = Lt ? ht._drawWrapper : this._drawWrapper;
          if (tt.effect && tt._wasPreviouslyReady && tt._wasPreviouslyUsingInstances === pt) return !0
        }
        const At = this.bJ(),
          Ut = At.Vr(),
          et = [],
          kt = [];
        let mt = null,
          ft = this._shaderPath,
          it = this._options.uniforms,
          qt = this._options.uniformBuffers,
          ot = this._options.samplers;
        Ut.getCaps().multiview && At.activeCamera && At.activeCamera.outputRenderTarget && At.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, et.push("#define MULTIVIEW"), -1 !== it.indexOf("viewProjection") && -1 === it.indexOf("viewProjectionR") && it.push("viewProjectionR"));
        for (let Rt = 0; Rt < this._options.defines.length; Rt++) {
          const tt = 0 === this._options.defines[Rt].indexOf("#define") ? this._options.defines[Rt] : `#define ${this._options.defines[Rt]}`;
          et.push(tt)
        }
        for (let Rt = 0; Rt < this._options.attributes.length; Rt++) kt.push(this._options.attributes[Rt]);
        if (tt && tt.isVerticesDataPresent(bt.l.ColorKind) && (-1 === kt.indexOf(bt.l.ColorKind) && kt.push(bt.l.ColorKind), et.push("#define VERTEXCOLOR")), pt && (et.push("#define INSTANCES"), (0, Ot.ub)(kt, this._materialHelperNeedsPreviousMatrices), tt?.hasThinInstances && (et.push("#define THIN_INSTANCES"), tt && tt.isVerticesDataPresent(bt.l.ColorInstanceKind) && (kt.push(bt.l.ColorInstanceKind), et.push("#define INSTANCESCOLOR")))), tt && tt.useBones && tt.computeBonesUsingShaders && tt.skeleton) {
          kt.push(bt.l.MatricesIndicesKind), kt.push(bt.l.MatricesWeightsKind), tt.numBoneInfluencers > 4 && (kt.push(bt.l.MatricesIndicesExtraKind), kt.push(bt.l.MatricesWeightsExtraKind));
          const pt = tt.skeleton;
          et.push("#define NUM_BONE_INFLUENCERS " + tt.numBoneInfluencers), mt = new Gt.e, mt.addCPUSkinningFallback(0, tt), pt.isUsingTextureForMatrices ? (et.push("#define BONETEXTURE"), -1 === it.indexOf("boneTextureInfo") && it.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (et.push("#define BonesPerMesh " + (pt.bones.length + 1)), -1 === it.indexOf("mBones") && it.push("mBones"))
        } else et.push("#define NUM_BONE_INFLUENCERS 0");
        let It = 0;
        const Qt = tt ? tt.morphTargetManager : null;
        if (Qt) {
          const pt = -1 !== et.indexOf("#define UV1"),
            ht = -1 !== et.indexOf("#define UV2"),
            Lt = -1 !== et.indexOf("#define TANGENT"),
            Rt = -1 !== et.indexOf("#define NORMAL"),
            At = -1 !== et.indexOf("#define VERTEXCOLOR");
          It = (0, Ot.P)(Qt, et, kt, tt, !0, Rt, Lt, pt, ht, At), Qt.isUsingTextureForTargets && (-1 === it.indexOf("morphTargetTextureIndices") && it.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), It > 0 && (it = it.slice(), it.push("morphTargetInfluences"), it.push("morphTargetCount"), it.push("morphTargetTextureInfo"), it.push("morphTargetTextureIndices"))
        } else et.push("#define NUM_MORPH_INFLUENCERS 0");
        if (tt) {
          const ht = tt.bakedVertexAnimationManager;
          ht && ht.isEnabled && (et.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === it.indexOf("bakedVertexAnimationSettings") && it.push("bakedVertexAnimationSettings"), -1 === it.indexOf("bakedVertexAnimationTextureSizeInverted") && it.push("bakedVertexAnimationTextureSizeInverted"), -1 === it.indexOf("bakedVertexAnimationTime") && it.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), pt && kt.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const Rt in this._textures)
          if (!this._textures[Rt].isReady()) return !1;
        for (const Rt in this._internalTextures)
          if (!this._internalTextures[Rt].isReady) return !1;
        tt && this.needAlphaTestingForMesh(tt) && et.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, Tt.e)(it), (0, Tt.n)(this, At, et)), At.fogEnabled && tt?.applyFog && At.fogMode !== Rt.g.FOGMODE_NONE && (et.push("#define FOG"), -1 === it.indexOf("view") && it.push("view"), -1 === it.indexOf("vFogInfos") && it.push("vFogInfos"), -1 === it.indexOf("vFogColor") && it.push("vFogColor")), this._useLogarithmicDepth && (et.push("#define LOGARITHMICDEPTH"), -1 === it.indexOf("logarithmicDepthConstant") && it.push("logarithmicDepthConstant"));
        const Yt = ht ? ht.getRenderingMesh() : tt;
        if (Yt && this.useVertexPulling) {
          const tt = Yt.geometry;
          tt && (this._vertexPullingMetadata = (0, rt.d)(tt), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((tt, pt) => {
            it.push(`vp_${pt}_info`)
          }))), et.push("#define USE_VERTEX_PULLING");
          const pt = Yt.geometry?.getIndexBuffer();
          pt && !Yt.isUnIndexed && (et.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), pt.is32Bits && et.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (it = it.slice(), qt = qt.slice(), ot = ot.slice(), ft = this.customShaderNameResolve(this.name, it, qt, ot, et, kt));
        const Bt = Lt ? ht._getDrawWrapper(void 0, !0) : this._drawWrapper,
          Dt = Bt?.effect ?? null,
          Mt = Bt?.defines ?? null,
          Ct = et.join("\n");
        let jt = Dt;
        return Mt !== Ct && (jt = Ut.createEffect(ft, {
          attributes: kt,
          uniformsNames: it,
          uniformBuffersNames: qt,
          samplers: ot,
          defines: Ct,
          fallbacks: mt,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: It
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, Ut), Lt ? ht.setEffect(jt, Ct, this._materialContext) : Bt && Bt.setEffect(jt, Ct), this._onEffectCreatedObservable && (Kt.effect = jt, Kt.subMesh = ht ?? tt?.FX[0] ?? null, this._onEffectCreatedObservable.notifyObservers(Kt))), Bt._wasPreviouslyUsingInstances = !!pt, !!jt?.isReady() && (Dt !== jt && At.resetCachedMaterial(), Bt._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(tt, pt) {
        const ht = pt ?? this.getEffect();
        if (!ht) return;
        const Lt = this._options.uniforms; - 1 !== Lt.indexOf("world") && ht.setMatrix("world", tt);
        const Rt = this.bJ(); - 1 !== Lt.indexOf("worldView") && (tt.multiplyToRef(Rt.getViewMatrix(), this._cachedWorldViewMatrix), ht.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== Lt.indexOf("worldViewProjection") && (tt.multiplyToRef(Rt.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), ht.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== Lt.indexOf("view") && ht.setMatrix("view", Rt.getViewMatrix())
      }
      bindForSubMesh(tt, pt, ht) {
        this.bind(tt, pt, ht._drawWrapperOverride?.effect, ht)
      }
      bind(tt, pt, ht, Lt) {
        const Rt = Lt && this._storeEffectOnSubMeshes,
          At = ht ?? (Rt ? Lt.effect : this.getEffect());
        if (!At) return;
        const bt = this.bJ();
        this._activeEffect = At, this.bindOnlyWorldMatrix(tt, ht);
        const Ut = this._options.uniformBuffers;
        let Gt = !1;
        if (At && Ut && Ut.length > 0 && bt.Vr().supportsUniformBuffers)
          for (let kt = 0; kt < Ut.length; ++kt) {
            switch (Ut[kt]) {
              case "Mesh":
                pt && (pt.getMeshUniformBuffer().bindToEffect(At, "Mesh"), pt.transferToEffect(tt));
                break;
              case "Scene":
                (0, Ot.v)(At, bt.getSceneUniformBuffer()), bt.finalizeSceneUbo(), Gt = !0
            }
          }
        const et = pt && Rt ? this._mustRebind(bt, At, Lt, pt.visibility) : bt.getCachedMaterial() !== this;
        if (At && et) {
          let tt;
          for (tt in Gt || -1 === this._options.uniforms.indexOf("view") || At.setMatrix("view", bt.getViewMatrix()), Gt || -1 === this._options.uniforms.indexOf("projection") || At.setMatrix("projection", bt.getProjectionMatrix()), Gt || -1 === this._options.uniforms.indexOf("viewProjection") || (At.setMatrix("viewProjection", bt.getTransformMatrix()), this._multiview && At.setMatrix("viewProjectionR", bt._transformMatrixR)), bt.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && At.setVector3("cameraPosition", bt.activeCamera.globalPosition), (0, Ot.c)(pt, At), (0, Tt.i)(At, this, bt), this._vertexPullingMetadata && (0, rt.b)(At, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, Ot.q)(Rt ? Lt.materialDefines : At.defines, At, bt), pt && (0, Ot.d)(bt, pt, At), this._textures) At.setTexture(tt, this._textures[tt]);
          for (tt in this._internalTextures) At._bindTexture(tt, this._internalTextures[tt]);
          for (tt in this._textureArrays) At.setTextureArray(tt, this._textureArrays[tt]);
          for (tt in this._ints) At.setInt(tt, this._ints[tt]);
          for (tt in this._uints) At.setUInt(tt, this._uints[tt]);
          for (tt in this._floats) At.setFloat(tt, this._floats[tt]);
          for (tt in this._floatsArrays) At.setArray(tt, this._floatsArrays[tt]);
          for (tt in this._colors3) At.setColor3(tt, this._colors3[tt]);
          for (tt in this._colors3Arrays) At.setArray3(tt, this._colors3Arrays[tt]);
          for (tt in this._colors4) {
            const pt = this._colors4[tt];
            At.setFloat4(tt, pt.r, pt.g, pt.b, pt.a)
          }
          for (tt in this._colors4Arrays) At.setArray4(tt, this._colors4Arrays[tt]);
          for (tt in this._vectors2) At.setVector2(tt, this._vectors2[tt]);
          for (tt in this._vectors3) At.setVector3(tt, this._vectors3[tt]);
          for (tt in this._vectors4) At.setVector4(tt, this._vectors4[tt]);
          for (tt in this._quaternions) At.setQuaternion(tt, this._quaternions[tt]);
          for (tt in this._matrices) At.setMatrix(tt, this._matrices[tt]);
          for (tt in this._matrixArrays) At.setMatrices(tt, this._matrixArrays[tt]);
          for (tt in this._matrices3x3) At.setMatrix3x3(tt, this._matrices3x3[tt]);
          for (tt in this._matrices2x2) At.setMatrix2x2(tt, this._matrices2x2[tt]);
          for (tt in this._vectors2Arrays) At.setArray2(tt, this._vectors2Arrays[tt]);
          for (tt in this._vectors3Arrays) At.setArray3(tt, this._vectors3Arrays[tt]);
          for (tt in this._vectors4Arrays) At.setArray4(tt, this._vectors4Arrays[tt]);
          for (tt in this._quaternionsArrays) At.setArray4(tt, this._quaternionsArrays[tt]);
          for (tt in this._uniformBuffers) {
            const pt = this._uniformBuffers[tt].getBuffer();
            pt && At.bindUniformBuffer(pt, tt)
          }
          const ht = bt.Vr(),
            Ut = ht.setExternalTexture;
          if (Ut)
            for (tt in this._externalTextures) Ut.call(ht, tt, this._externalTextures[tt]);
          const et = ht.setTextureSampler;
          if (et)
            for (tt in this._textureSamplers) et.call(ht, tt, this._textureSamplers[tt]);
          const kt = ht.setStorageBuffer;
          if (kt)
            for (tt in this._storageBuffers) kt.call(ht, tt, this._storageBuffers[tt])
        }
        if (At && pt && (et || !this.isFrozen)) {
          (0, Ot.t)(pt, At), pt.morphTargetManager && pt.morphTargetManager.isUsingTextureForTargets && pt.morphTargetManager._bind(At);
          const tt = pt.bakedVertexAnimationManager;
          if (tt && tt.isEnabled) {
            const tt = Rt ? Lt._drawWrapper : this._drawWrapper;
            pt.bakedVertexAnimationManager?.bind(At, !!tt._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(pt, At, Lt)
      }
      getActiveTextures() {
        const tt = super.getActiveTextures();
        for (const pt in this._textures) tt.push(this._textures[pt]);
        for (const pt in this._textureArrays) {
          const ht = this._textureArrays[pt];
          for (let pt = 0; pt < ht.length; pt++) tt.push(ht[pt])
        }
        return tt
      }
      hasTexture(tt) {
        if (super.hasTexture(tt)) return !0;
        for (const ht in this._textures)
          if (this._textures[ht] === tt) return !0;
        const pt = tt.getInternalTexture();
        for (const ht in this._internalTextures)
          if (this._internalTextures[ht] === pt) return !0;
        for (const ht in this._textureArrays) {
          const pt = this._textureArrays[ht];
          for (let ht = 0; ht < pt.length; ht++)
            if (pt[ht] === tt) return !0
        }
        return !1
      }
      clone(tt) {
        const pt = Lt.d.Clone((() => new it(tt, this.bJ(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        pt.name = tt, pt.id = tt, "object" === typeof pt._shaderPath && (pt._shaderPath = {
          ...pt._shaderPath
        }), this._options = {
          ...this._options
        };
        const ht = Object.keys(this._options);
        for (const Lt of ht) {
          const tt = this._options[Lt];
          Array.isArray(tt) && (this._options[Lt] = tt.slice(0))
        }
        this.stencil.copyTo(pt.stencil);
        for (const Lt in this._textures) pt.setTexture(Lt, this._textures[Lt]);
        for (const Lt in this._internalTextures) pt.setInternalTexture(Lt, this._internalTextures[Lt]);
        for (const Lt in this._textureArrays) pt.setTextureArray(Lt, this._textureArrays[Lt]);
        for (const Lt in this._externalTextures) pt.setExternalTexture(Lt, this._externalTextures[Lt]);
        for (const Lt in this._ints) pt.setInt(Lt, this._ints[Lt]);
        for (const Lt in this._uints) pt.setUInt(Lt, this._uints[Lt]);
        for (const Lt in this._floats) pt.setFloat(Lt, this._floats[Lt]);
        for (const Lt in this._floatsArrays) pt.setFloats(Lt, this._floatsArrays[Lt]);
        for (const Lt in this._colors3) pt.setColor3(Lt, this._colors3[Lt]);
        for (const Lt in this._colors3Arrays) pt._colors3Arrays[Lt] = this._colors3Arrays[Lt];
        for (const Lt in this._colors4) pt.setColor4(Lt, this._colors4[Lt]);
        for (const Lt in this._colors4Arrays) pt._colors4Arrays[Lt] = this._colors4Arrays[Lt];
        for (const Lt in this._vectors2) pt.setVector2(Lt, this._vectors2[Lt]);
        for (const Lt in this._vectors3) pt.setVector3(Lt, this._vectors3[Lt]);
        for (const Lt in this._vectors4) pt.setVector4(Lt, this._vectors4[Lt]);
        for (const Lt in this._quaternions) pt.setQuaternion(Lt, this._quaternions[Lt]);
        for (const Lt in this._quaternionsArrays) pt._quaternionsArrays[Lt] = this._quaternionsArrays[Lt];
        for (const Lt in this._matrices) pt.setMatrix(Lt, this._matrices[Lt]);
        for (const Lt in this._matrixArrays) pt._matrixArrays[Lt] = this._matrixArrays[Lt].slice();
        for (const Lt in this._matrices3x3) pt.setMatrix3x3(Lt, this._matrices3x3[Lt]);
        for (const Lt in this._matrices2x2) pt.setMatrix2x2(Lt, this._matrices2x2[Lt]);
        for (const Lt in this._vectors2Arrays) pt.setArray2(Lt, this._vectors2Arrays[Lt]);
        for (const Lt in this._vectors3Arrays) pt.setArray3(Lt, this._vectors3Arrays[Lt]);
        for (const Lt in this._vectors4Arrays) pt.setArray4(Lt, this._vectors4Arrays[Lt]);
        for (const Lt in this._uniformBuffers) pt.setUniformBuffer(Lt, this._uniformBuffers[Lt]);
        for (const Lt in this._textureSamplers) pt.setTextureSampler(Lt, this._textureSamplers[Lt]);
        for (const Lt in this._storageBuffers) pt.setStorageBuffer(Lt, this._storageBuffers[Lt]);
        return pt
      }
      dispose(tt, pt, ht) {
        if (pt) {
          let tt;
          for (tt in this._textures) this._textures[tt].dispose();
          for (tt in this._internalTextures) this._internalTextures[tt].dispose();
          for (tt in this._textureArrays) {
            const pt = this._textureArrays[tt];
            for (let tt = 0; tt < pt.length; tt++) pt[tt].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(tt, pt, ht)
      }
      serialize() {
        const tt = Lt.d.Serialize(this);
        let pt;
        for (pt in tt.customType = "BABYLON.ShaderMaterial", tt.uniqueId = this.uniqueId, tt.options = this._options, tt.shaderPath = this._shaderPath, tt.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, tt.stencil = this.stencil.serialize(), tt.textures = {}, this._textures) tt.textures[pt] = this._textures[pt].serialize();
        for (pt in tt.textureArrays = {}, this._textureArrays) {
          tt.textureArrays[pt] = [];
          const ht = this._textureArrays[pt];
          for (let Lt = 0; Lt < ht.length; Lt++) tt.textureArrays[pt].push(ht[Lt].serialize())
        }
        for (pt in tt.ints = {}, this._ints) tt.ints[pt] = this._ints[pt];
        for (pt in tt.uints = {}, this._uints) tt.uints[pt] = this._uints[pt];
        for (pt in tt.floats = {}, this._floats) tt.floats[pt] = this._floats[pt];
        for (pt in tt.floatsArrays = {}, this._floatsArrays) tt.floatsArrays[pt] = this._floatsArrays[pt];
        for (pt in tt.colors3 = {}, this._colors3) {
          const ht = this._colors3[pt];
          tt.colors3[pt] = [ht.r, ht.g, ht.b]
        }
        for (pt in tt.colors3Arrays = {}, this._colors3Arrays) tt.colors3Arrays[pt] = this._colors3Arrays[pt];
        for (pt in tt.colors4 = {}, this._colors4) {
          const ht = this._colors4[pt];
          tt.colors4[pt] = [ht.r, ht.g, ht.b, ht.a]
        }
        for (pt in tt.colors4Arrays = {}, this._colors4Arrays) tt.colors4Arrays[pt] = this._colors4Arrays[pt];
        for (pt in tt.vectors2 = {}, this._vectors2) {
          const ht = this._vectors2[pt];
          tt.vectors2[pt] = [ht.x, ht.y]
        }
        for (pt in tt.vectors3 = {}, this._vectors3) {
          const ht = this._vectors3[pt];
          tt.vectors3[pt] = [ht.x, ht.y, ht.z]
        }
        for (pt in tt.vectors4 = {}, this._vectors4) {
          const ht = this._vectors4[pt];
          tt.vectors4[pt] = [ht.x, ht.y, ht.z, ht.w]
        }
        for (pt in tt.quaternions = {}, this._quaternions) tt.quaternions[pt] = this._quaternions[pt].bUt();
        for (pt in tt.matrices = {}, this._matrices) tt.matrices[pt] = this._matrices[pt].bUt();
        for (pt in tt.matrixArray = {}, this._matrixArrays) tt.matrixArray[pt] = this._matrixArrays[pt];
        for (pt in tt.matrices3x3 = {}, this._matrices3x3) tt.matrices3x3[pt] = this._matrices3x3[pt];
        for (pt in tt.matrices2x2 = {}, this._matrices2x2) tt.matrices2x2[pt] = this._matrices2x2[pt];
        for (pt in tt.vectors2Arrays = {}, this._vectors2Arrays) tt.vectors2Arrays[pt] = this._vectors2Arrays[pt];
        for (pt in tt.vectors3Arrays = {}, this._vectors3Arrays) tt.vectors3Arrays[pt] = this._vectors3Arrays[pt];
        for (pt in tt.vectors4Arrays = {}, this._vectors4Arrays) tt.vectors4Arrays[pt] = this._vectors4Arrays[pt];
        for (pt in tt.quaternionsArrays = {}, this._quaternionsArrays) tt.quaternionsArrays[pt] = this._quaternionsArrays[pt];
        return tt
      }
    }

    function qt(tt, pt, ht) {
      const Rt = Lt.d.Parse((() => new it(tt.name, pt, tt.shaderPath, tt.options, tt.storeEffectOnSubMeshes)), tt, pt, ht);
      let bt;
      for (bt in tt.stencil && Rt.stencil.parse(tt.stencil, pt, ht), tt.textures) Rt.setTexture(bt, Ut.d.Parse(tt.textures[bt], pt, ht));
      for (bt in tt.textureArrays) {
        const Lt = tt.textureArrays[bt],
          At = [];
        for (let tt = 0; tt < Lt.length; tt++) At.push(Ut.d.Parse(Lt[tt], pt, ht));
        Rt.setTextureArray(bt, At)
      }
      for (bt in tt.ints) Rt.setInt(bt, tt.ints[bt]);
      for (bt in tt.uints) Rt.setUInt(bt, tt.uints[bt]);
      for (bt in tt.floats) Rt.setFloat(bt, tt.floats[bt]);
      for (bt in tt.floatsArrays) Rt.setFloats(bt, tt.floatsArrays[bt]);
      for (bt in tt.colors3) {
        const pt = tt.colors3[bt];
        Rt.setColor3(bt, {
          r: pt[0],
          g: pt[1],
          b: pt[2]
        })
      }
      for (bt in tt.colors3Arrays) {
        const pt = tt.colors3Arrays[bt].reduce(((tt, pt, ht) => (ht % 3 === 0 ? tt.push([pt]) : tt[tt.length - 1].push(pt), tt)), []).map((tt => ({
          r: tt[0],
          g: tt[1],
          b: tt[2]
        })));
        Rt.setColor3Array(bt, pt)
      }
      for (bt in tt.colors4) {
        const pt = tt.colors4[bt];
        Rt.setColor4(bt, {
          r: pt[0],
          g: pt[1],
          b: pt[2],
          a: pt[3]
        })
      }
      for (bt in tt.colors4Arrays) {
        const pt = tt.colors4Arrays[bt].reduce(((tt, pt, ht) => (ht % 4 === 0 ? tt.push([pt]) : tt[tt.length - 1].push(pt), tt)), []).map((tt => ({
          r: tt[0],
          g: tt[1],
          b: tt[2],
          a: tt[3]
        })));
        Rt.setColor4Array(bt, pt)
      }
      for (bt in tt.vectors2) {
        const pt = tt.vectors2[bt];
        Rt.setVector2(bt, {
          x: pt[0],
          y: pt[1]
        })
      }
      for (bt in tt.vectors3) {
        const pt = tt.vectors3[bt];
        Rt.setVector3(bt, {
          x: pt[0],
          y: pt[1],
          z: pt[2]
        })
      }
      for (bt in tt.vectors4) {
        const pt = tt.vectors4[bt];
        Rt.setVector4(bt, {
          x: pt[0],
          y: pt[1],
          z: pt[2],
          w: pt[3]
        })
      }
      for (bt in tt.quaternions) Rt.setQuaternion(bt, At.g.FromArray(tt.quaternions[bt]));
      for (bt in tt.matrices) Rt.setMatrix(bt, At.c.FromArray(tt.matrices[bt]));
      const Gt = Rt;
      for (bt in tt.matrixArray) Gt._matrixArrays[bt] = new Float32Array(tt.matrixArray[bt]);
      for (bt in tt.matrices3x3) Rt.setMatrix3x3(bt, tt.matrices3x3[bt]);
      for (bt in tt.matrices2x2) Rt.setMatrix2x2(bt, tt.matrices2x2[bt]);
      for (bt in tt.vectors2Arrays) Rt.setArray2(bt, tt.vectors2Arrays[bt]);
      for (bt in tt.vectors3Arrays) Rt.setArray3(bt, tt.vectors3Arrays[bt]);
      for (bt in tt.vectors4Arrays) Rt.setArray4(bt, tt.vectors4Arrays[bt]);
      for (bt in tt.quaternionsArrays) Rt.setArray4(bt, tt.quaternionsArrays[bt]);
      return Rt
    }
    async function ot(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
      return await new Promise(((Rt, At) => {
        const bt = new et.b;
        bt.addEventListener("readystatechange", (() => {
          if (4 == bt.readyState)
            if (200 == bt.status) {
              const pt = qt(JSON.parse(bt.responseText), ht || mt.d.LastCreatedScene, Lt);
              tt && (pt.name = tt), Rt(pt)
            } else At("Unable to load the ShaderMaterial")
        })), bt.open("GET", pt), bt.send()
      }))
    }
    async function It(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const Lt = this?.SnippetUrl ?? it.SnippetUrl;
      return await new Promise(((Rt, At) => {
        const bt = new et.b;
        bt.addEventListener("readystatechange", (() => {
          if (4 == bt.readyState)
            if (200 == bt.status) {
              const Lt = JSON.parse(JSON.parse(bt.responseText).jsonPayload),
                At = qt(JSON.parse(Lt.shaderMaterial), pt || mt.d.LastCreatedScene, ht);
              At.snippetId = tt, Rt(At)
            } else At("Unable to load the snippet " + tt)
        })), bt.open("GET", Lt + "/" + tt.replace(/#/g, "/")), bt.send()
      }))
    }
    it.SnippetUrl = "https://snippet.babylonjs.com";
    const Qt = It;
    let Yt = !1;

    function Bt() {
      Yt || (Yt = !0, it.Parse = qt, it.ParseFromFileAsync = ot, it.ParseFromSnippetAsync = It, it.CreateFromSnippetAsync = Qt, (0, ft.e)("BABYLON.ShaderMaterial", it))
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);