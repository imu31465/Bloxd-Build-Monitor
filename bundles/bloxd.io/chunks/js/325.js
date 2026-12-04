export const id = 325;
export const ids = [325];
export const modules = {
  44009: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ws,
      f: () => Us,
      i: () => Gs,
      l: () => Zs,
      p: () => ts,
      q: () => Ds
    });
    var Ps = qs(43552),
      as = qs(43633),
      Ys = qs(40067),
      bs = qs(43680),
      gs = qs(44014),
      vs = qs(43896),
      Fs = qs(43586),
      zs = qs(43891),
      Xs = qs(40091),
      ds = qs(43876),
      os = qs(43868),
      Bs = qs(43905),
      Os = qs(40115);
    const is = {
      effect: null,
      subMesh: null
    };
    class Ds extends zs.e {
      constructor(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(ss, Ms, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new Ys.c, this._cachedWorldViewProjectionMatrix = new Ys.c, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = qs, this._options = {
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
          ...Ps
        }
      }
      get shaderPath() {
        return this._shaderPath
      }
      set shaderPath(ss) {
        this._shaderPath = ss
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
      _checkUniform(ss) {
        -1 === this._options.uniforms.indexOf(ss) && this._options.uniforms.push(ss)
      }
      setTexture(ss, Ms) {
        return -1 === this._options.samplers.indexOf(ss) && this._options.samplers.push(ss), this._textures[ss] = Ms, this
      }
      setInternalTexture(ss, Ms) {
        return -1 === this._options.samplers.indexOf(ss) && this._options.samplers.push(ss), this._internalTextures[ss] = Ms, this
      }
      removeTexture(ss) {
        delete this._textures[ss]
      }
      setTextureArray(ss, Ms) {
        return -1 === this._options.samplers.indexOf(ss) && this._options.samplers.push(ss), this._checkUniform(ss), this._textureArrays[ss] = Ms, this
      }
      setExternalTexture(ss, Ms) {
        return -1 === this._options.externalTextures.indexOf(ss) && this._options.externalTextures.push(ss), this._externalTextures[ss] = Ms, this
      }
      setFloat(ss, Ms) {
        return this._checkUniform(ss), this._floats[ss] = Ms, this
      }
      setInt(ss, Ms) {
        return this._checkUniform(ss), this._ints[ss] = Ms, this
      }
      setUInt(ss, Ms) {
        return this._checkUniform(ss), this._uints[ss] = Ms, this
      }
      setFloats(ss, Ms) {
        return this._checkUniform(ss), this._floatsArrays[ss] = Ms, this
      }
      setColor3(ss, Ms) {
        return this._checkUniform(ss), this._colors3[ss] = Ms, this
      }
      setColor3Array(ss, Ms) {
        return this._checkUniform(ss), this._colors3Arrays[ss] = Ms.reduce(((ss, Ms) => (ss.push(Ms.r, Ms.g, Ms.b), ss)), []), this
      }
      setColor4(ss, Ms) {
        return this._checkUniform(ss), this._colors4[ss] = Ms, this
      }
      setColor4Array(ss, Ms) {
        return this._checkUniform(ss), this._colors4Arrays[ss] = Ms.reduce(((ss, Ms) => (ss.push(Ms.r, Ms.g, Ms.b, Ms.a), ss)), []), this
      }
      setVector2(ss, Ms) {
        return this._checkUniform(ss), this._vectors2[ss] = Ms, this
      }
      setVector3(ss, Ms) {
        return this._checkUniform(ss), this._vectors3[ss] = Ms, this
      }
      setVector4(ss, Ms) {
        return this._checkUniform(ss), this._vectors4[ss] = Ms, this
      }
      setQuaternion(ss, Ms) {
        return this._checkUniform(ss), this._quaternions[ss] = Ms, this
      }
      setQuaternionArray(ss, Ms) {
        return this._checkUniform(ss), this._quaternionsArrays[ss] = Ms.reduce(((ss, Ms) => (Ms.toArray(ss, ss.length), ss)), []), this
      }
      setMatrix(ss, Ms) {
        return this._checkUniform(ss), this._matrices[ss] = Ms, this
      }
      setMatrices(ss, Ms) {
        this._checkUniform(ss);
        const qs = new Float32Array(16 * Ms.length);
        for (let Ps = 0; Ps < Ms.length; Ps++) {
          Ms[Ps].copyToArray(qs, 16 * Ps)
        }
        return this._matrixArrays[ss] = qs, this
      }
      setMatrix3x3(ss, Ms) {
        return this._checkUniform(ss), this._matrices3x3[ss] = Ms, this
      }
      setMatrix2x2(ss, Ms) {
        return this._checkUniform(ss), this._matrices2x2[ss] = Ms, this
      }
      setArray2(ss, Ms) {
        return this._checkUniform(ss), this._vectors2Arrays[ss] = Ms, this
      }
      setArray3(ss, Ms) {
        return this._checkUniform(ss), this._vectors3Arrays[ss] = Ms, this
      }
      setArray4(ss, Ms) {
        return this._checkUniform(ss), this._vectors4Arrays[ss] = Ms, this
      }
      setUniformBuffer(ss, Ms) {
        return -1 === this._options.uniformBuffers.indexOf(ss) && this._options.uniformBuffers.push(ss), this._uniformBuffers[ss] = Ms, this
      }
      setTextureSampler(ss, Ms) {
        return -1 === this._options.samplerObjects.indexOf(ss) && this._options.samplerObjects.push(ss), this._textureSamplers[ss] = Ms, this
      }
      setStorageBuffer(ss, Ms) {
        return -1 === this._options.storageBuffers.indexOf(ss) && this._options.storageBuffers.push(ss), this._storageBuffers[ss] = Ms, this
      }
      setDefine(ss, Ms) {
        const qs = ss.trimEnd() + " ",
          Ps = this.options.defines.findIndex((Ms => Ms === ss || Ms.startsWith(qs)));
        return Ps >= 0 && this.options.defines.splice(Ps, 1), ("boolean" !== typeof Ms || Ms) && this.options.defines.push(qs + Ms), this
      }
      isReadyForSubMesh(ss, Ms, qs) {
        return this.isReady(ss, qs, Ms)
      }
      isReady(ss, Ms, qs) {
        const Ps = qs && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const ss = Ps ? qs._drawWrapper : this._drawWrapper;
          if (ss.effect && ss._wasPreviouslyReady && ss._wasPreviouslyUsingInstances === Ms) return !0
        }
        const Ys = this.kN(),
          gs = Ys.hB(),
          Fs = [],
          zs = [];
        let Xs = null,
          Os = this._shaderPath,
          Ds = this._options.uniforms,
          ts = this._options.uniformBuffers,
          Gs = this._options.samplers;
        gs.getCaps().multiview && Ys.activeCamera && Ys.activeCamera.outputRenderTarget && Ys.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, Fs.push("#define MULTIVIEW"), -1 !== Ds.indexOf("viewProjection") && -1 === Ds.indexOf("viewProjectionR") && Ds.push("viewProjectionR"));
        for (let as = 0; as < this._options.defines.length; as++) {
          const ss = 0 === this._options.defines[as].indexOf("#define") ? this._options.defines[as] : `#define ${this._options.defines[as]}`;
          Fs.push(ss)
        }
        for (let as = 0; as < this._options.attributes.length; as++) zs.push(this._options.attributes[as]);
        if (ss && ss.isVerticesDataPresent(bs.g.ColorKind) && (-1 === zs.indexOf(bs.g.ColorKind) && zs.push(bs.g.ColorKind), Fs.push("#define VERTEXCOLOR")), Ms && (Fs.push("#define INSTANCES"), (0, os.wb)(zs, this._materialHelperNeedsPreviousMatrices), ss?.hasThinInstances && (Fs.push("#define THIN_INSTANCES"), ss && ss.isVerticesDataPresent(bs.g.ColorInstanceKind) && (zs.push(bs.g.ColorInstanceKind), Fs.push("#define INSTANCESCOLOR")))), ss && ss.useBones && ss.computeBonesUsingShaders && ss.skeleton) {
          zs.push(bs.g.MatricesIndicesKind), zs.push(bs.g.MatricesWeightsKind), ss.numBoneInfluencers > 4 && (zs.push(bs.g.MatricesIndicesExtraKind), zs.push(bs.g.MatricesWeightsExtraKind));
          const Ms = ss.skeleton;
          Fs.push("#define NUM_BONE_INFLUENCERS " + ss.numBoneInfluencers), Xs = new vs.e, Xs.addCPUSkinningFallback(0, ss), Ms.isUsingTextureForMatrices ? (Fs.push("#define BONETEXTURE"), -1 === Ds.indexOf("boneTextureInfo") && Ds.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (Fs.push("#define BonesPerMesh " + (Ms.bones.length + 1)), -1 === Ds.indexOf("mBones") && Ds.push("mBones"))
        } else Fs.push("#define NUM_BONE_INFLUENCERS 0");
        let Zs = 0;
        const Us = ss ? ss.morphTargetManager : null;
        if (Us) {
          const Ms = -1 !== Fs.indexOf("#define UV1"),
            qs = -1 !== Fs.indexOf("#define UV2"),
            Ps = -1 !== Fs.indexOf("#define TANGENT"),
            as = -1 !== Fs.indexOf("#define NORMAL"),
            Ys = -1 !== Fs.indexOf("#define VERTEXCOLOR");
          Zs = (0, os.O)(Us, Fs, zs, ss, !0, as, Ps, Ms, qs, Ys), Us.isUsingTextureForTargets && (-1 === Ds.indexOf("morphTargetTextureIndices") && Ds.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), Zs > 0 && (Ds = Ds.slice(), Ds.push("morphTargetInfluences"), Ds.push("morphTargetCount"), Ds.push("morphTargetTextureInfo"), Ds.push("morphTargetTextureIndices"))
        } else Fs.push("#define NUM_MORPH_INFLUENCERS 0");
        if (ss) {
          const qs = ss.bakedVertexAnimationManager;
          qs && qs.isEnabled && (Fs.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === Ds.indexOf("bakedVertexAnimationSettings") && Ds.push("bakedVertexAnimationSettings"), -1 === Ds.indexOf("bakedVertexAnimationTextureSizeInverted") && Ds.push("bakedVertexAnimationTextureSizeInverted"), -1 === Ds.indexOf("bakedVertexAnimationTime") && Ds.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), Ms && zs.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const as in this._textures)
          if (!this._textures[as].isReady()) return !1;
        for (const as in this._internalTextures)
          if (!this._internalTextures[as].isReady) return !1;
        ss && this.needAlphaTestingForMesh(ss) && Fs.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, ds.c)(Ds), (0, ds.i)(this, Ys, Fs)), Ys.fogEnabled && ss?.applyFog && Ys.fogMode !== as.g.FOGMODE_NONE && (Fs.push("#define FOG"), -1 === Ds.indexOf("view") && Ds.push("view"), -1 === Ds.indexOf("vFogInfos") && Ds.push("vFogInfos"), -1 === Ds.indexOf("vFogColor") && Ds.push("vFogColor")), this._useLogarithmicDepth && (Fs.push("#define LOGARITHMICDEPTH"), -1 === Ds.indexOf("logarithmicDepthConstant") && Ds.push("logarithmicDepthConstant"));
        const Qs = qs ? qs.getRenderingMesh() : ss;
        if (Qs && this.useVertexPulling) {
          const ss = Qs.geometry;
          ss && (this._vertexPullingMetadata = (0, Bs.h)(ss), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ss, Ms) => {
            Ds.push(`vp_${Ms}_info`)
          }))), Fs.push("#define USE_VERTEX_PULLING");
          const Ms = Qs.geometry?.getIndexBuffer();
          Ms && !Qs.isUnIndexed && (Fs.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), Ms.is32Bits && Fs.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (Ds = Ds.slice(), ts = ts.slice(), Gs = Gs.slice(), Os = this.customShaderNameResolve(this.name, Ds, ts, Gs, Fs, zs));
        const Ws = Ps ? qs._getDrawWrapper(void 0, !0) : this._drawWrapper,
          Es = Ws?.effect ?? null,
          cs = Ws?.defines ?? null,
          Ss = Fs.join("\n");
        let ps = Es;
        return cs !== Ss && (ps = gs.createEffect(Os, {
          attributes: zs,
          uniformsNames: Ds,
          uniformBuffersNames: ts,
          samplers: Gs,
          defines: Ss,
          fallbacks: Xs,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: Zs
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, gs), Ps ? qs.setEffect(ps, Ss, this._materialContext) : Ws && Ws.setEffect(ps, Ss), this._onEffectCreatedObservable && (is.effect = ps, is.subMesh = qs ?? ss?.iH[0] ?? null, this._onEffectCreatedObservable.notifyObservers(is))), Ws._wasPreviouslyUsingInstances = !!Ms, !!ps?.isReady() && (Es !== ps && Ys.resetCachedMaterial(), Ws._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(ss, Ms) {
        const qs = Ms ?? this.getEffect();
        if (!qs) return;
        const Ps = this._options.uniforms; - 1 !== Ps.indexOf("world") && qs.setMatrix("world", ss);
        const as = this.kN(); - 1 !== Ps.indexOf("worldView") && (ss.multiplyToRef(as.getViewMatrix(), this._cachedWorldViewMatrix), qs.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== Ps.indexOf("worldViewProjection") && (ss.multiplyToRef(as.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), qs.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== Ps.indexOf("view") && qs.setMatrix("view", as.getViewMatrix())
      }
      bindForSubMesh(ss, Ms, qs) {
        this.bind(ss, Ms, qs._drawWrapperOverride?.effect, qs)
      }
      bind(ss, Ms, qs, Ps) {
        const as = Ps && this._storeEffectOnSubMeshes,
          Ys = qs ?? (as ? Ps.effect : this.getEffect());
        if (!Ys) return;
        const bs = this.kN();
        this._activeEffect = Ys, this.bindOnlyWorldMatrix(ss, qs);
        const gs = this._options.uniformBuffers;
        let vs = !1;
        if (Ys && gs && gs.length > 0 && bs.hB().supportsUniformBuffers)
          for (let zs = 0; zs < gs.length; ++zs) {
            switch (gs[zs]) {
              case "Mesh":
                Ms && (Ms.getMeshUniformBuffer().bindToEffect(Ys, "Mesh"), Ms.transferToEffect(ss));
                break;
              case "Scene":
                (0, os.u)(Ys, bs.getSceneUniformBuffer()), bs.finalizeSceneUbo(), vs = !0
            }
          }
        const Fs = Ms && as ? this._mustRebind(bs, Ys, Ps, Ms.visibility) : bs.getCachedMaterial() !== this;
        if (Ys && Fs) {
          let ss;
          for (ss in vs || -1 === this._options.uniforms.indexOf("view") || Ys.setMatrix("view", bs.getViewMatrix()), vs || -1 === this._options.uniforms.indexOf("projection") || Ys.setMatrix("projection", bs.getProjectionMatrix()), vs || -1 === this._options.uniforms.indexOf("viewProjection") || (Ys.setMatrix("viewProjection", bs.getTransformMatrix()), this._multiview && Ys.setMatrix("viewProjectionR", bs._transformMatrixR)), bs.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && Ys.setVector3("cameraPosition", bs.activeCamera.globalPosition), (0, os.g)(Ms, Ys), (0, ds.f)(Ys, this, bs), this._vertexPullingMetadata && (0, Bs.e)(Ys, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, os.o)(as ? Ps.materialDefines : Ys.defines, Ys, bs), Ms && (0, os.k)(bs, Ms, Ys), this._textures) Ys.setTexture(ss, this._textures[ss]);
          for (ss in this._internalTextures) Ys._bindTexture(ss, this._internalTextures[ss]);
          for (ss in this._textureArrays) Ys.setTextureArray(ss, this._textureArrays[ss]);
          for (ss in this._ints) Ys.setInt(ss, this._ints[ss]);
          for (ss in this._uints) Ys.setUInt(ss, this._uints[ss]);
          for (ss in this._floats) Ys.setFloat(ss, this._floats[ss]);
          for (ss in this._floatsArrays) Ys.setArray(ss, this._floatsArrays[ss]);
          for (ss in this._colors3) Ys.setColor3(ss, this._colors3[ss]);
          for (ss in this._colors3Arrays) Ys.setArray3(ss, this._colors3Arrays[ss]);
          for (ss in this._colors4) {
            const Ms = this._colors4[ss];
            Ys.setFloat4(ss, Ms.r, Ms.g, Ms.b, Ms.a)
          }
          for (ss in this._colors4Arrays) Ys.setArray4(ss, this._colors4Arrays[ss]);
          for (ss in this._vectors2) Ys.setVector2(ss, this._vectors2[ss]);
          for (ss in this._vectors3) Ys.setVector3(ss, this._vectors3[ss]);
          for (ss in this._vectors4) Ys.setVector4(ss, this._vectors4[ss]);
          for (ss in this._quaternions) Ys.setQuaternion(ss, this._quaternions[ss]);
          for (ss in this._matrices) Ys.setMatrix(ss, this._matrices[ss]);
          for (ss in this._matrixArrays) Ys.setMatrices(ss, this._matrixArrays[ss]);
          for (ss in this._matrices3x3) Ys.setMatrix3x3(ss, this._matrices3x3[ss]);
          for (ss in this._matrices2x2) Ys.setMatrix2x2(ss, this._matrices2x2[ss]);
          for (ss in this._vectors2Arrays) Ys.setArray2(ss, this._vectors2Arrays[ss]);
          for (ss in this._vectors3Arrays) Ys.setArray3(ss, this._vectors3Arrays[ss]);
          for (ss in this._vectors4Arrays) Ys.setArray4(ss, this._vectors4Arrays[ss]);
          for (ss in this._quaternionsArrays) Ys.setArray4(ss, this._quaternionsArrays[ss]);
          for (ss in this._uniformBuffers) {
            const Ms = this._uniformBuffers[ss].getBuffer();
            Ms && Ys.bindUniformBuffer(Ms, ss)
          }
          const qs = bs.hB(),
            gs = qs.setExternalTexture;
          if (gs)
            for (ss in this._externalTextures) gs.call(qs, ss, this._externalTextures[ss]);
          const Fs = qs.setTextureSampler;
          if (Fs)
            for (ss in this._textureSamplers) Fs.call(qs, ss, this._textureSamplers[ss]);
          const zs = qs.setStorageBuffer;
          if (zs)
            for (ss in this._storageBuffers) zs.call(qs, ss, this._storageBuffers[ss])
        }
        if (Ys && Ms && (Fs || !this.isFrozen)) {
          (0, os.r)(Ms, Ys), Ms.morphTargetManager && Ms.morphTargetManager.isUsingTextureForTargets && Ms.morphTargetManager._bind(Ys);
          const ss = Ms.bakedVertexAnimationManager;
          if (ss && ss.isEnabled) {
            const ss = as ? Ps._drawWrapper : this._drawWrapper;
            Ms.bakedVertexAnimationManager?.bind(Ys, !!ss._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(Ms, Ys, Ps)
      }
      getActiveTextures() {
        const ss = super.getActiveTextures();
        for (const Ms in this._textures) ss.push(this._textures[Ms]);
        for (const Ms in this._textureArrays) {
          const qs = this._textureArrays[Ms];
          for (let Ms = 0; Ms < qs.length; Ms++) ss.push(qs[Ms])
        }
        return ss
      }
      hasTexture(ss) {
        if (super.hasTexture(ss)) return !0;
        for (const qs in this._textures)
          if (this._textures[qs] === ss) return !0;
        const Ms = ss.getInternalTexture();
        for (const qs in this._internalTextures)
          if (this._internalTextures[qs] === Ms) return !0;
        for (const qs in this._textureArrays) {
          const Ms = this._textureArrays[qs];
          for (let qs = 0; qs < Ms.length; qs++)
            if (Ms[qs] === ss) return !0
        }
        return !1
      }
      clone(ss) {
        const Ms = Ps.e.Clone((() => new Ds(ss, this.kN(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        Ms.name = ss, Ms.id = ss, "object" === typeof Ms._shaderPath && (Ms._shaderPath = {
          ...Ms._shaderPath
        }), this._options = {
          ...this._options
        };
        const qs = Object.keys(this._options);
        for (const Ps of qs) {
          const ss = this._options[Ps];
          Array.isArray(ss) && (this._options[Ps] = ss.slice(0))
        }
        this.stencil.copyTo(Ms.stencil);
        for (const Ps in this._textures) Ms.setTexture(Ps, this._textures[Ps]);
        for (const Ps in this._internalTextures) Ms.setInternalTexture(Ps, this._internalTextures[Ps]);
        for (const Ps in this._textureArrays) Ms.setTextureArray(Ps, this._textureArrays[Ps]);
        for (const Ps in this._externalTextures) Ms.setExternalTexture(Ps, this._externalTextures[Ps]);
        for (const Ps in this._ints) Ms.setInt(Ps, this._ints[Ps]);
        for (const Ps in this._uints) Ms.setUInt(Ps, this._uints[Ps]);
        for (const Ps in this._floats) Ms.setFloat(Ps, this._floats[Ps]);
        for (const Ps in this._floatsArrays) Ms.setFloats(Ps, this._floatsArrays[Ps]);
        for (const Ps in this._colors3) Ms.setColor3(Ps, this._colors3[Ps]);
        for (const Ps in this._colors3Arrays) Ms._colors3Arrays[Ps] = this._colors3Arrays[Ps];
        for (const Ps in this._colors4) Ms.setColor4(Ps, this._colors4[Ps]);
        for (const Ps in this._colors4Arrays) Ms._colors4Arrays[Ps] = this._colors4Arrays[Ps];
        for (const Ps in this._vectors2) Ms.setVector2(Ps, this._vectors2[Ps]);
        for (const Ps in this._vectors3) Ms.setVector3(Ps, this._vectors3[Ps]);
        for (const Ps in this._vectors4) Ms.setVector4(Ps, this._vectors4[Ps]);
        for (const Ps in this._quaternions) Ms.setQuaternion(Ps, this._quaternions[Ps]);
        for (const Ps in this._quaternionsArrays) Ms._quaternionsArrays[Ps] = this._quaternionsArrays[Ps];
        for (const Ps in this._matrices) Ms.setMatrix(Ps, this._matrices[Ps]);
        for (const Ps in this._matrixArrays) Ms._matrixArrays[Ps] = this._matrixArrays[Ps].slice();
        for (const Ps in this._matrices3x3) Ms.setMatrix3x3(Ps, this._matrices3x3[Ps]);
        for (const Ps in this._matrices2x2) Ms.setMatrix2x2(Ps, this._matrices2x2[Ps]);
        for (const Ps in this._vectors2Arrays) Ms.setArray2(Ps, this._vectors2Arrays[Ps]);
        for (const Ps in this._vectors3Arrays) Ms.setArray3(Ps, this._vectors3Arrays[Ps]);
        for (const Ps in this._vectors4Arrays) Ms.setArray4(Ps, this._vectors4Arrays[Ps]);
        for (const Ps in this._uniformBuffers) Ms.setUniformBuffer(Ps, this._uniformBuffers[Ps]);
        for (const Ps in this._textureSamplers) Ms.setTextureSampler(Ps, this._textureSamplers[Ps]);
        for (const Ps in this._storageBuffers) Ms.setStorageBuffer(Ps, this._storageBuffers[Ps]);
        return Ms
      }
      dispose(ss, Ms, qs) {
        if (Ms) {
          let ss;
          for (ss in this._textures) this._textures[ss].dispose();
          for (ss in this._internalTextures) this._internalTextures[ss].dispose();
          for (ss in this._textureArrays) {
            const Ms = this._textureArrays[ss];
            for (let ss = 0; ss < Ms.length; ss++) Ms[ss].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(ss, Ms, qs)
      }
      serialize() {
        const ss = Ps.e.Serialize(this);
        let Ms;
        for (Ms in ss.customType = "BABYLON.ShaderMaterial", ss.uniqueId = this.uniqueId, ss.options = this._options, ss.shaderPath = this._shaderPath, ss.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, ss.stencil = this.stencil.serialize(), ss.textures = {}, this._textures) ss.textures[Ms] = this._textures[Ms].serialize();
        for (Ms in ss.textureArrays = {}, this._textureArrays) {
          ss.textureArrays[Ms] = [];
          const qs = this._textureArrays[Ms];
          for (let Ps = 0; Ps < qs.length; Ps++) ss.textureArrays[Ms].push(qs[Ps].serialize())
        }
        for (Ms in ss.ints = {}, this._ints) ss.ints[Ms] = this._ints[Ms];
        for (Ms in ss.uints = {}, this._uints) ss.uints[Ms] = this._uints[Ms];
        for (Ms in ss.floats = {}, this._floats) ss.floats[Ms] = this._floats[Ms];
        for (Ms in ss.floatsArrays = {}, this._floatsArrays) ss.floatsArrays[Ms] = this._floatsArrays[Ms];
        for (Ms in ss.colors3 = {}, this._colors3) {
          const qs = this._colors3[Ms];
          ss.colors3[Ms] = [qs.r, qs.g, qs.b]
        }
        for (Ms in ss.colors3Arrays = {}, this._colors3Arrays) ss.colors3Arrays[Ms] = this._colors3Arrays[Ms];
        for (Ms in ss.colors4 = {}, this._colors4) {
          const qs = this._colors4[Ms];
          ss.colors4[Ms] = [qs.r, qs.g, qs.b, qs.a]
        }
        for (Ms in ss.colors4Arrays = {}, this._colors4Arrays) ss.colors4Arrays[Ms] = this._colors4Arrays[Ms];
        for (Ms in ss.vectors2 = {}, this._vectors2) {
          const qs = this._vectors2[Ms];
          ss.vectors2[Ms] = [qs.x, qs.y]
        }
        for (Ms in ss.vectors3 = {}, this._vectors3) {
          const qs = this._vectors3[Ms];
          ss.vectors3[Ms] = [qs.x, qs.y, qs.z]
        }
        for (Ms in ss.vectors4 = {}, this._vectors4) {
          const qs = this._vectors4[Ms];
          ss.vectors4[Ms] = [qs.x, qs.y, qs.z, qs.w]
        }
        for (Ms in ss.quaternions = {}, this._quaternions) ss.quaternions[Ms] = this._quaternions[Ms].mbs();
        for (Ms in ss.matrices = {}, this._matrices) ss.matrices[Ms] = this._matrices[Ms].mbs();
        for (Ms in ss.matrixArray = {}, this._matrixArrays) ss.matrixArray[Ms] = this._matrixArrays[Ms];
        for (Ms in ss.matrices3x3 = {}, this._matrices3x3) ss.matrices3x3[Ms] = this._matrices3x3[Ms];
        for (Ms in ss.matrices2x2 = {}, this._matrices2x2) ss.matrices2x2[Ms] = this._matrices2x2[Ms];
        for (Ms in ss.vectors2Arrays = {}, this._vectors2Arrays) ss.vectors2Arrays[Ms] = this._vectors2Arrays[Ms];
        for (Ms in ss.vectors3Arrays = {}, this._vectors3Arrays) ss.vectors3Arrays[Ms] = this._vectors3Arrays[Ms];
        for (Ms in ss.vectors4Arrays = {}, this._vectors4Arrays) ss.vectors4Arrays[Ms] = this._vectors4Arrays[Ms];
        for (Ms in ss.quaternionsArrays = {}, this._quaternionsArrays) ss.quaternionsArrays[Ms] = this._quaternionsArrays[Ms];
        return ss
      }
    }

    function ts(ss, Ms, qs) {
      const as = Ps.e.Parse((() => new Ds(ss.name, Ms, ss.shaderPath, ss.options, ss.storeEffectOnSubMeshes)), ss, Ms, qs);
      let bs;
      for (bs in ss.stencil && as.stencil.parse(ss.stencil, Ms, qs), ss.textures) as.setTexture(bs, gs.e.Parse(ss.textures[bs], Ms, qs));
      for (bs in ss.textureArrays) {
        const Ps = ss.textureArrays[bs],
          Ys = [];
        for (let ss = 0; ss < Ps.length; ss++) Ys.push(gs.e.Parse(Ps[ss], Ms, qs));
        as.setTextureArray(bs, Ys)
      }
      for (bs in ss.ints) as.setInt(bs, ss.ints[bs]);
      for (bs in ss.uints) as.setUInt(bs, ss.uints[bs]);
      for (bs in ss.floats) as.setFloat(bs, ss.floats[bs]);
      for (bs in ss.floatsArrays) as.setFloats(bs, ss.floatsArrays[bs]);
      for (bs in ss.colors3) {
        const Ms = ss.colors3[bs];
        as.setColor3(bs, {
          r: Ms[0],
          g: Ms[1],
          b: Ms[2]
        })
      }
      for (bs in ss.colors3Arrays) {
        const Ms = ss.colors3Arrays[bs].reduce(((ss, Ms, qs) => (qs % 3 === 0 ? ss.push([Ms]) : ss[ss.length - 1].push(Ms), ss)), []).map((ss => ({
          r: ss[0],
          g: ss[1],
          b: ss[2]
        })));
        as.setColor3Array(bs, Ms)
      }
      for (bs in ss.colors4) {
        const Ms = ss.colors4[bs];
        as.setColor4(bs, {
          r: Ms[0],
          g: Ms[1],
          b: Ms[2],
          a: Ms[3]
        })
      }
      for (bs in ss.colors4Arrays) {
        const Ms = ss.colors4Arrays[bs].reduce(((ss, Ms, qs) => (qs % 4 === 0 ? ss.push([Ms]) : ss[ss.length - 1].push(Ms), ss)), []).map((ss => ({
          r: ss[0],
          g: ss[1],
          b: ss[2],
          a: ss[3]
        })));
        as.setColor4Array(bs, Ms)
      }
      for (bs in ss.vectors2) {
        const Ms = ss.vectors2[bs];
        as.setVector2(bs, {
          x: Ms[0],
          y: Ms[1]
        })
      }
      for (bs in ss.vectors3) {
        const Ms = ss.vectors3[bs];
        as.setVector3(bs, {
          x: Ms[0],
          y: Ms[1],
          z: Ms[2]
        })
      }
      for (bs in ss.vectors4) {
        const Ms = ss.vectors4[bs];
        as.setVector4(bs, {
          x: Ms[0],
          y: Ms[1],
          z: Ms[2],
          w: Ms[3]
        })
      }
      for (bs in ss.quaternions) as.setQuaternion(bs, Ys.f.FromArray(ss.quaternions[bs]));
      for (bs in ss.matrices) as.setMatrix(bs, Ys.c.FromArray(ss.matrices[bs]));
      const vs = as;
      for (bs in ss.matrixArray) vs._matrixArrays[bs] = new Float32Array(ss.matrixArray[bs]);
      for (bs in ss.matrices3x3) as.setMatrix3x3(bs, ss.matrices3x3[bs]);
      for (bs in ss.matrices2x2) as.setMatrix2x2(bs, ss.matrices2x2[bs]);
      for (bs in ss.vectors2Arrays) as.setArray2(bs, ss.vectors2Arrays[bs]);
      for (bs in ss.vectors3Arrays) as.setArray3(bs, ss.vectors3Arrays[bs]);
      for (bs in ss.vectors4Arrays) as.setArray4(bs, ss.vectors4Arrays[bs]);
      for (bs in ss.quaternionsArrays) as.setArray4(bs, ss.quaternionsArrays[bs]);
      return as
    }
    async function Gs(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
      return await new Promise(((as, Ys) => {
        const bs = new Fs.e;
        bs.addEventListener("readystatechange", (() => {
          if (4 == bs.readyState)
            if (200 == bs.status) {
              const Ms = ts(JSON.parse(bs.responseText), qs || Xs.d.LastCreatedScene, Ps);
              ss && (Ms.name = ss), as(Ms)
            } else Ys("Unable to load the ShaderMaterial")
        })), bs.open("GET", Ms), bs.send()
      }))
    }
    async function Zs(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const Ps = this?.SnippetUrl ?? Ds.SnippetUrl;
      return await new Promise(((as, Ys) => {
        const bs = new Fs.e;
        bs.addEventListener("readystatechange", (() => {
          if (4 == bs.readyState)
            if (200 == bs.status) {
              const Ps = JSON.parse(JSON.parse(bs.responseText).jsonPayload),
                Ys = ts(JSON.parse(Ps.shaderMaterial), Ms || Xs.d.LastCreatedScene, qs);
              Ys.snippetId = ss, as(Ys)
            } else Ys("Unable to load the snippet " + ss)
        })), bs.open("GET", Ps + "/" + ss.replace(/#/g, "/")), bs.send()
      }))
    }
    Ds.SnippetUrl = "https://snippet.babylonjs.com";
    const Us = Zs;
    let Qs = !1;

    function Ws() {
      Qs || (Qs = !0, Ds.Parse = ts, Ds.ParseFromFileAsync = Gs, Ds.ParseFromSnippetAsync = Zs, Ds.CreateFromSnippetAsync = Us, (0, Os.e)("BABYLON.ShaderMaterial", Ds))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);