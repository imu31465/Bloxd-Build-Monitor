export const id = 325;
export const ids = [325];
export const modules = {
  44028: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ns,
      g: () => Ss,
      k: () => Xs,
      m: () => As,
      p: () => ws,
      q: () => Ms
    });
    var ks = ts(43608),
      os = ts(43680),
      Es = ts(40170),
      Ps = ts(43716),
      Os = ts(44036),
      zs = ts(43900),
      hs = ts(43640),
      ps = ts(43895),
      xs = ts(40194),
      Ds = ts(43883),
      qs = ts(43881),
      fs = ts(43913),
      Hs = ts(40220);
    const Ts = {
      effect: null,
      subMesh: null
    };
    class Ms extends ps.b {
      constructor(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(ss, Cs, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new Es.b, this._cachedWorldViewProjectionMatrix = new Es.b, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = ts, this._options = {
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
          ...ks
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
      setTexture(ss, Cs) {
        return -1 === this._options.samplers.indexOf(ss) && this._options.samplers.push(ss), this._textures[ss] = Cs, this
      }
      setInternalTexture(ss, Cs) {
        return -1 === this._options.samplers.indexOf(ss) && this._options.samplers.push(ss), this._internalTextures[ss] = Cs, this
      }
      removeTexture(ss) {
        delete this._textures[ss]
      }
      setTextureArray(ss, Cs) {
        return -1 === this._options.samplers.indexOf(ss) && this._options.samplers.push(ss), this._checkUniform(ss), this._textureArrays[ss] = Cs, this
      }
      setExternalTexture(ss, Cs) {
        return -1 === this._options.externalTextures.indexOf(ss) && this._options.externalTextures.push(ss), this._externalTextures[ss] = Cs, this
      }
      setFloat(ss, Cs) {
        return this._checkUniform(ss), this._floats[ss] = Cs, this
      }
      setInt(ss, Cs) {
        return this._checkUniform(ss), this._ints[ss] = Cs, this
      }
      setUInt(ss, Cs) {
        return this._checkUniform(ss), this._uints[ss] = Cs, this
      }
      setFloats(ss, Cs) {
        return this._checkUniform(ss), this._floatsArrays[ss] = Cs, this
      }
      setColor3(ss, Cs) {
        return this._checkUniform(ss), this._colors3[ss] = Cs, this
      }
      setColor3Array(ss, Cs) {
        return this._checkUniform(ss), this._colors3Arrays[ss] = Cs.reduce(((ss, Cs) => (ss.push(Cs.r, Cs.g, Cs.b), ss)), []), this
      }
      setColor4(ss, Cs) {
        return this._checkUniform(ss), this._colors4[ss] = Cs, this
      }
      setColor4Array(ss, Cs) {
        return this._checkUniform(ss), this._colors4Arrays[ss] = Cs.reduce(((ss, Cs) => (ss.push(Cs.r, Cs.g, Cs.b, Cs.a), ss)), []), this
      }
      setVector2(ss, Cs) {
        return this._checkUniform(ss), this._vectors2[ss] = Cs, this
      }
      setVector3(ss, Cs) {
        return this._checkUniform(ss), this._vectors3[ss] = Cs, this
      }
      setVector4(ss, Cs) {
        return this._checkUniform(ss), this._vectors4[ss] = Cs, this
      }
      setQuaternion(ss, Cs) {
        return this._checkUniform(ss), this._quaternions[ss] = Cs, this
      }
      setQuaternionArray(ss, Cs) {
        return this._checkUniform(ss), this._quaternionsArrays[ss] = Cs.reduce(((ss, Cs) => (Cs.toArray(ss, ss.length), ss)), []), this
      }
      setMatrix(ss, Cs) {
        return this._checkUniform(ss), this._matrices[ss] = Cs, this
      }
      setMatrices(ss, Cs) {
        this._checkUniform(ss);
        const ts = new Float32Array(16 * Cs.length);
        for (let ks = 0; ks < Cs.length; ks++) {
          Cs[ks].copyToArray(ts, 16 * ks)
        }
        return this._matrixArrays[ss] = ts, this
      }
      setMatrix3x3(ss, Cs) {
        return this._checkUniform(ss), this._matrices3x3[ss] = Cs, this
      }
      setMatrix2x2(ss, Cs) {
        return this._checkUniform(ss), this._matrices2x2[ss] = Cs, this
      }
      setArray2(ss, Cs) {
        return this._checkUniform(ss), this._vectors2Arrays[ss] = Cs, this
      }
      setArray3(ss, Cs) {
        return this._checkUniform(ss), this._vectors3Arrays[ss] = Cs, this
      }
      setArray4(ss, Cs) {
        return this._checkUniform(ss), this._vectors4Arrays[ss] = Cs, this
      }
      setUniformBuffer(ss, Cs) {
        return -1 === this._options.uniformBuffers.indexOf(ss) && this._options.uniformBuffers.push(ss), this._uniformBuffers[ss] = Cs, this
      }
      setTextureSampler(ss, Cs) {
        return -1 === this._options.samplerObjects.indexOf(ss) && this._options.samplerObjects.push(ss), this._textureSamplers[ss] = Cs, this
      }
      setStorageBuffer(ss, Cs) {
        return -1 === this._options.storageBuffers.indexOf(ss) && this._options.storageBuffers.push(ss), this._storageBuffers[ss] = Cs, this
      }
      setDefine(ss, Cs) {
        const ts = ss.trimEnd() + " ",
          ks = this.options.defines.findIndex((Cs => Cs === ss || Cs.startsWith(ts)));
        return ks >= 0 && this.options.defines.splice(ks, 1), ("boolean" !== typeof Cs || Cs) && this.options.defines.push(ts + Cs), this
      }
      isReadyForSubMesh(ss, Cs, ts) {
        return this.isReady(ss, ts, Cs)
      }
      isReady(ss, Cs, ts) {
        const ks = ts && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const ss = ks ? ts._drawWrapper : this._drawWrapper;
          if (ss.effect && ss._wasPreviouslyReady && ss._wasPreviouslyUsingInstances === Cs) return !0
        }
        const Es = this.JY(),
          Os = Es.zH(),
          hs = [],
          ps = [];
        let xs = null,
          Hs = this._shaderPath,
          Ms = this._options.uniforms,
          ws = this._options.uniformBuffers,
          Xs = this._options.samplers;
        Os.getCaps().multiview && Es.activeCamera && Es.activeCamera.outputRenderTarget && Es.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, hs.push("#define MULTIVIEW"), -1 !== Ms.indexOf("viewProjection") && -1 === Ms.indexOf("viewProjectionR") && Ms.push("viewProjectionR"));
        for (let os = 0; os < this._options.defines.length; os++) {
          const ss = 0 === this._options.defines[os].indexOf("#define") ? this._options.defines[os] : `#define ${this._options.defines[os]}`;
          hs.push(ss)
        }
        for (let os = 0; os < this._options.attributes.length; os++) ps.push(this._options.attributes[os]);
        if (ss && ss.isVerticesDataPresent(Ps.m.ColorKind) && (-1 === ps.indexOf(Ps.m.ColorKind) && ps.push(Ps.m.ColorKind), hs.push("#define VERTEXCOLOR")), Cs && (hs.push("#define INSTANCES"), (0, qs.jb)(ps, this._materialHelperNeedsPreviousMatrices), ss?.hasThinInstances && (hs.push("#define THIN_INSTANCES"), ss && ss.isVerticesDataPresent(Ps.m.ColorInstanceKind) && (ps.push(Ps.m.ColorInstanceKind), hs.push("#define INSTANCESCOLOR")))), ss && ss.useBones && ss.computeBonesUsingShaders && ss.skeleton) {
          ps.push(Ps.m.MatricesIndicesKind), ps.push(Ps.m.MatricesWeightsKind), ss.numBoneInfluencers > 4 && (ps.push(Ps.m.MatricesIndicesExtraKind), ps.push(Ps.m.MatricesWeightsExtraKind));
          const Cs = ss.skeleton;
          hs.push("#define NUM_BONE_INFLUENCERS " + ss.numBoneInfluencers), xs = new zs.b, xs.addCPUSkinningFallback(0, ss), Cs.isUsingTextureForMatrices ? (hs.push("#define BONETEXTURE"), -1 === Ms.indexOf("boneTextureInfo") && Ms.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (hs.push("#define BonesPerMesh " + (Cs.bones.length + 1)), -1 === Ms.indexOf("mBones") && Ms.push("mBones"))
        } else hs.push("#define NUM_BONE_INFLUENCERS 0");
        let As = 0;
        const Ss = ss ? ss.morphTargetManager : null;
        if (Ss) {
          const Cs = -1 !== hs.indexOf("#define UV1"),
            ts = -1 !== hs.indexOf("#define UV2"),
            ks = -1 !== hs.indexOf("#define TANGENT"),
            os = -1 !== hs.indexOf("#define NORMAL"),
            Es = -1 !== hs.indexOf("#define VERTEXCOLOR");
          As = (0, qs.G)(Ss, hs, ps, ss, !0, os, ks, Cs, ts, Es), Ss.isUsingTextureForTargets && (-1 === Ms.indexOf("morphTargetTextureIndices") && Ms.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), As > 0 && (Ms = Ms.slice(), Ms.push("morphTargetInfluences"), Ms.push("morphTargetCount"), Ms.push("morphTargetTextureInfo"), Ms.push("morphTargetTextureIndices"))
        } else hs.push("#define NUM_MORPH_INFLUENCERS 0");
        if (ss) {
          const ts = ss.bakedVertexAnimationManager;
          ts && ts.isEnabled && (hs.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === Ms.indexOf("bakedVertexAnimationSettings") && Ms.push("bakedVertexAnimationSettings"), -1 === Ms.indexOf("bakedVertexAnimationTextureSizeInverted") && Ms.push("bakedVertexAnimationTextureSizeInverted"), -1 === Ms.indexOf("bakedVertexAnimationTime") && Ms.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), Cs && ps.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const os in this._textures)
          if (!this._textures[os].isReady()) return !1;
        for (const os in this._internalTextures)
          if (!this._internalTextures[os].isReady) return !1;
        ss && this.needAlphaTestingForMesh(ss) && hs.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, Ds.d)(Ms), (0, Ds.j)(this, Es, hs)), Es.fogEnabled && ss?.applyFog && Es.fogMode !== os.h.FOGMODE_NONE && (hs.push("#define FOG"), -1 === Ms.indexOf("view") && Ms.push("view"), -1 === Ms.indexOf("vFogInfos") && Ms.push("vFogInfos"), -1 === Ms.indexOf("vFogColor") && Ms.push("vFogColor")), this._useLogarithmicDepth && (hs.push("#define LOGARITHMICDEPTH"), -1 === Ms.indexOf("logarithmicDepthConstant") && Ms.push("logarithmicDepthConstant"));
        const us = ts ? ts.getRenderingMesh() : ss;
        if (us && this.useVertexPulling) {
          const ss = us.geometry;
          ss && (this._vertexPullingMetadata = (0, fs.g)(ss), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ss, Cs) => {
            Ms.push(`vp_${Cs}_info`)
          }))), hs.push("#define USE_VERTEX_PULLING");
          const Cs = us.geometry?.getIndexBuffer();
          Cs && !us.isUnIndexed && (hs.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), Cs.is32Bits && hs.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (Ms = Ms.slice(), ws = ws.slice(), Xs = Xs.slice(), Hs = this.customShaderNameResolve(this.name, Ms, ws, Xs, hs, ps));
        const ns = ks ? ts._getDrawWrapper(void 0, !0) : this._drawWrapper,
          vs = ns?.effect ?? null,
          ls = ns?.defines ?? null,
          Vs = hs.join("\n");
        let Gs = vs;
        return ls !== Vs && (Gs = Os.createEffect(Hs, {
          attributes: ps,
          uniformsNames: Ms,
          uniformBuffersNames: ws,
          samplers: Xs,
          defines: Vs,
          fallbacks: xs,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: As
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, Os), ks ? ts.setEffect(Gs, Vs, this._materialContext) : ns && ns.setEffect(Gs, Vs), this._onEffectCreatedObservable && (Ts.effect = Gs, Ts.subMesh = ts ?? ss?.sK[0] ?? null, this._onEffectCreatedObservable.notifyObservers(Ts))), ns._wasPreviouslyUsingInstances = !!Cs, !!Gs?.isReady() && (vs !== Gs && Es.resetCachedMaterial(), ns._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(ss, Cs) {
        const ts = Cs ?? this.getEffect();
        if (!ts) return;
        const ks = this._options.uniforms; - 1 !== ks.indexOf("world") && ts.setMatrix("world", ss);
        const os = this.JY(); - 1 !== ks.indexOf("worldView") && (ss.multiplyToRef(os.getViewMatrix(), this._cachedWorldViewMatrix), ts.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== ks.indexOf("worldViewProjection") && (ss.multiplyToRef(os.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), ts.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== ks.indexOf("view") && ts.setMatrix("view", os.getViewMatrix())
      }
      bindForSubMesh(ss, Cs, ts) {
        this.bind(ss, Cs, ts._drawWrapperOverride?.effect, ts)
      }
      bind(ss, Cs, ts, ks) {
        const os = ks && this._storeEffectOnSubMeshes,
          Es = ts ?? (os ? ks.effect : this.getEffect());
        if (!Es) return;
        const Ps = this.JY();
        this._activeEffect = Es, this.bindOnlyWorldMatrix(ss, ts);
        const Os = this._options.uniformBuffers;
        let zs = !1;
        if (Es && Os && Os.length > 0 && Ps.zH().supportsUniformBuffers)
          for (let ps = 0; ps < Os.length; ++ps) {
            switch (Os[ps]) {
              case "Mesh":
                Cs && (Cs.getMeshUniformBuffer().bindToEffect(Es, "Mesh"), Cs.transferToEffect(ss));
                break;
              case "Scene":
                (0, qs.q)(Es, Ps.getSceneUniformBuffer()), Ps.finalizeSceneUbo(), zs = !0
            }
          }
        const hs = Cs && os ? this._mustRebind(Ps, Es, ks, Cs.visibility) : Ps.getCachedMaterial() !== this;
        if (Es && hs) {
          let ss;
          for (ss in zs || -1 === this._options.uniforms.indexOf("view") || Es.setMatrix("view", Ps.getViewMatrix()), zs || -1 === this._options.uniforms.indexOf("projection") || Es.setMatrix("projection", Ps.getProjectionMatrix()), zs || -1 === this._options.uniforms.indexOf("viewProjection") || (Es.setMatrix("viewProjection", Ps.getTransformMatrix()), this._multiview && Es.setMatrix("viewProjectionR", Ps._transformMatrixR)), Ps.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && Es.setVector3("cameraPosition", Ps.activeCamera.globalPosition), (0, qs.d)(Cs, Es), (0, Ds.e)(Es, this, Ps), this._vertexPullingMetadata && (0, fs.d)(Es, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, qs.n)(os ? ks.materialDefines : Es.defines, Es, Ps), Cs && (0, qs.e)(Ps, Cs, Es), this._textures) Es.setTexture(ss, this._textures[ss]);
          for (ss in this._internalTextures) Es._bindTexture(ss, this._internalTextures[ss]);
          for (ss in this._textureArrays) Es.setTextureArray(ss, this._textureArrays[ss]);
          for (ss in this._ints) Es.setInt(ss, this._ints[ss]);
          for (ss in this._uints) Es.setUInt(ss, this._uints[ss]);
          for (ss in this._floats) Es.setFloat(ss, this._floats[ss]);
          for (ss in this._floatsArrays) Es.setArray(ss, this._floatsArrays[ss]);
          for (ss in this._colors3) Es.setColor3(ss, this._colors3[ss]);
          for (ss in this._colors3Arrays) Es.setArray3(ss, this._colors3Arrays[ss]);
          for (ss in this._colors4) {
            const Cs = this._colors4[ss];
            Es.setFloat4(ss, Cs.r, Cs.g, Cs.b, Cs.a)
          }
          for (ss in this._colors4Arrays) Es.setArray4(ss, this._colors4Arrays[ss]);
          for (ss in this._vectors2) Es.setVector2(ss, this._vectors2[ss]);
          for (ss in this._vectors3) Es.setVector3(ss, this._vectors3[ss]);
          for (ss in this._vectors4) Es.setVector4(ss, this._vectors4[ss]);
          for (ss in this._quaternions) Es.setQuaternion(ss, this._quaternions[ss]);
          for (ss in this._matrices) Es.setMatrix(ss, this._matrices[ss]);
          for (ss in this._matrixArrays) Es.setMatrices(ss, this._matrixArrays[ss]);
          for (ss in this._matrices3x3) Es.setMatrix3x3(ss, this._matrices3x3[ss]);
          for (ss in this._matrices2x2) Es.setMatrix2x2(ss, this._matrices2x2[ss]);
          for (ss in this._vectors2Arrays) Es.setArray2(ss, this._vectors2Arrays[ss]);
          for (ss in this._vectors3Arrays) Es.setArray3(ss, this._vectors3Arrays[ss]);
          for (ss in this._vectors4Arrays) Es.setArray4(ss, this._vectors4Arrays[ss]);
          for (ss in this._quaternionsArrays) Es.setArray4(ss, this._quaternionsArrays[ss]);
          for (ss in this._uniformBuffers) {
            const Cs = this._uniformBuffers[ss].getBuffer();
            Cs && Es.bindUniformBuffer(Cs, ss)
          }
          const ts = Ps.zH(),
            Os = ts.setExternalTexture;
          if (Os)
            for (ss in this._externalTextures) Os.call(ts, ss, this._externalTextures[ss]);
          const hs = ts.setTextureSampler;
          if (hs)
            for (ss in this._textureSamplers) hs.call(ts, ss, this._textureSamplers[ss]);
          const ps = ts.setStorageBuffer;
          if (ps)
            for (ss in this._storageBuffers) ps.call(ts, ss, this._storageBuffers[ss])
        }
        if (Es && Cs && (hs || !this.isFrozen)) {
          (0, qs.p)(Cs, Es), Cs.morphTargetManager && Cs.morphTargetManager.isUsingTextureForTargets && Cs.morphTargetManager._bind(Es);
          const ss = Cs.bakedVertexAnimationManager;
          if (ss && ss.isEnabled) {
            const ss = os ? ks._drawWrapper : this._drawWrapper;
            Cs.bakedVertexAnimationManager?.bind(Es, !!ss._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(Cs, Es, ks)
      }
      getActiveTextures() {
        const ss = super.getActiveTextures();
        for (const Cs in this._textures) ss.push(this._textures[Cs]);
        for (const Cs in this._textureArrays) {
          const ts = this._textureArrays[Cs];
          for (let Cs = 0; Cs < ts.length; Cs++) ss.push(ts[Cs])
        }
        return ss
      }
      hasTexture(ss) {
        if (super.hasTexture(ss)) return !0;
        for (const ts in this._textures)
          if (this._textures[ts] === ss) return !0;
        const Cs = ss.getInternalTexture();
        for (const ts in this._internalTextures)
          if (this._internalTextures[ts] === Cs) return !0;
        for (const ts in this._textureArrays) {
          const Cs = this._textureArrays[ts];
          for (let ts = 0; ts < Cs.length; ts++)
            if (Cs[ts] === ss) return !0
        }
        return !1
      }
      clone(ss) {
        const Cs = ks.c.Clone((() => new Ms(ss, this.JY(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        Cs.name = ss, Cs.id = ss, "object" === typeof Cs._shaderPath && (Cs._shaderPath = {
          ...Cs._shaderPath
        }), this._options = {
          ...this._options
        };
        const ts = Object.keys(this._options);
        for (const ks of ts) {
          const ss = this._options[ks];
          Array.isArray(ss) && (this._options[ks] = ss.slice(0))
        }
        this.stencil.copyTo(Cs.stencil);
        for (const ks in this._textures) Cs.setTexture(ks, this._textures[ks]);
        for (const ks in this._internalTextures) Cs.setInternalTexture(ks, this._internalTextures[ks]);
        for (const ks in this._textureArrays) Cs.setTextureArray(ks, this._textureArrays[ks]);
        for (const ks in this._externalTextures) Cs.setExternalTexture(ks, this._externalTextures[ks]);
        for (const ks in this._ints) Cs.setInt(ks, this._ints[ks]);
        for (const ks in this._uints) Cs.setUInt(ks, this._uints[ks]);
        for (const ks in this._floats) Cs.setFloat(ks, this._floats[ks]);
        for (const ks in this._floatsArrays) Cs.setFloats(ks, this._floatsArrays[ks]);
        for (const ks in this._colors3) Cs.setColor3(ks, this._colors3[ks]);
        for (const ks in this._colors3Arrays) Cs._colors3Arrays[ks] = this._colors3Arrays[ks];
        for (const ks in this._colors4) Cs.setColor4(ks, this._colors4[ks]);
        for (const ks in this._colors4Arrays) Cs._colors4Arrays[ks] = this._colors4Arrays[ks];
        for (const ks in this._vectors2) Cs.setVector2(ks, this._vectors2[ks]);
        for (const ks in this._vectors3) Cs.setVector3(ks, this._vectors3[ks]);
        for (const ks in this._vectors4) Cs.setVector4(ks, this._vectors4[ks]);
        for (const ks in this._quaternions) Cs.setQuaternion(ks, this._quaternions[ks]);
        for (const ks in this._quaternionsArrays) Cs._quaternionsArrays[ks] = this._quaternionsArrays[ks];
        for (const ks in this._matrices) Cs.setMatrix(ks, this._matrices[ks]);
        for (const ks in this._matrixArrays) Cs._matrixArrays[ks] = this._matrixArrays[ks].slice();
        for (const ks in this._matrices3x3) Cs.setMatrix3x3(ks, this._matrices3x3[ks]);
        for (const ks in this._matrices2x2) Cs.setMatrix2x2(ks, this._matrices2x2[ks]);
        for (const ks in this._vectors2Arrays) Cs.setArray2(ks, this._vectors2Arrays[ks]);
        for (const ks in this._vectors3Arrays) Cs.setArray3(ks, this._vectors3Arrays[ks]);
        for (const ks in this._vectors4Arrays) Cs.setArray4(ks, this._vectors4Arrays[ks]);
        for (const ks in this._uniformBuffers) Cs.setUniformBuffer(ks, this._uniformBuffers[ks]);
        for (const ks in this._textureSamplers) Cs.setTextureSampler(ks, this._textureSamplers[ks]);
        for (const ks in this._storageBuffers) Cs.setStorageBuffer(ks, this._storageBuffers[ks]);
        return Cs
      }
      dispose(ss, Cs, ts) {
        if (Cs) {
          let ss;
          for (ss in this._textures) this._textures[ss].dispose();
          for (ss in this._internalTextures) this._internalTextures[ss].dispose();
          for (ss in this._textureArrays) {
            const Cs = this._textureArrays[ss];
            for (let ss = 0; ss < Cs.length; ss++) Cs[ss].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(ss, Cs, ts)
      }
      serialize() {
        const ss = ks.c.Serialize(this);
        let Cs;
        for (Cs in ss.customType = "BABYLON.ShaderMaterial", ss.uniqueId = this.uniqueId, ss.options = this._options, ss.shaderPath = this._shaderPath, ss.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, ss.stencil = this.stencil.serialize(), ss.textures = {}, this._textures) ss.textures[Cs] = this._textures[Cs].serialize();
        for (Cs in ss.textureArrays = {}, this._textureArrays) {
          ss.textureArrays[Cs] = [];
          const ts = this._textureArrays[Cs];
          for (let ks = 0; ks < ts.length; ks++) ss.textureArrays[Cs].push(ts[ks].serialize())
        }
        for (Cs in ss.ints = {}, this._ints) ss.ints[Cs] = this._ints[Cs];
        for (Cs in ss.uints = {}, this._uints) ss.uints[Cs] = this._uints[Cs];
        for (Cs in ss.floats = {}, this._floats) ss.floats[Cs] = this._floats[Cs];
        for (Cs in ss.floatsArrays = {}, this._floatsArrays) ss.floatsArrays[Cs] = this._floatsArrays[Cs];
        for (Cs in ss.colors3 = {}, this._colors3) {
          const ts = this._colors3[Cs];
          ss.colors3[Cs] = [ts.r, ts.g, ts.b]
        }
        for (Cs in ss.colors3Arrays = {}, this._colors3Arrays) ss.colors3Arrays[Cs] = this._colors3Arrays[Cs];
        for (Cs in ss.colors4 = {}, this._colors4) {
          const ts = this._colors4[Cs];
          ss.colors4[Cs] = [ts.r, ts.g, ts.b, ts.a]
        }
        for (Cs in ss.colors4Arrays = {}, this._colors4Arrays) ss.colors4Arrays[Cs] = this._colors4Arrays[Cs];
        for (Cs in ss.vectors2 = {}, this._vectors2) {
          const ts = this._vectors2[Cs];
          ss.vectors2[Cs] = [ts.x, ts.y]
        }
        for (Cs in ss.vectors3 = {}, this._vectors3) {
          const ts = this._vectors3[Cs];
          ss.vectors3[Cs] = [ts.x, ts.y, ts.z]
        }
        for (Cs in ss.vectors4 = {}, this._vectors4) {
          const ts = this._vectors4[Cs];
          ss.vectors4[Cs] = [ts.x, ts.y, ts.z, ts.w]
        }
        for (Cs in ss.quaternions = {}, this._quaternions) ss.quaternions[Cs] = this._quaternions[Cs].xOs();
        for (Cs in ss.matrices = {}, this._matrices) ss.matrices[Cs] = this._matrices[Cs].xOs();
        for (Cs in ss.matrixArray = {}, this._matrixArrays) ss.matrixArray[Cs] = this._matrixArrays[Cs];
        for (Cs in ss.matrices3x3 = {}, this._matrices3x3) ss.matrices3x3[Cs] = this._matrices3x3[Cs];
        for (Cs in ss.matrices2x2 = {}, this._matrices2x2) ss.matrices2x2[Cs] = this._matrices2x2[Cs];
        for (Cs in ss.vectors2Arrays = {}, this._vectors2Arrays) ss.vectors2Arrays[Cs] = this._vectors2Arrays[Cs];
        for (Cs in ss.vectors3Arrays = {}, this._vectors3Arrays) ss.vectors3Arrays[Cs] = this._vectors3Arrays[Cs];
        for (Cs in ss.vectors4Arrays = {}, this._vectors4Arrays) ss.vectors4Arrays[Cs] = this._vectors4Arrays[Cs];
        for (Cs in ss.quaternionsArrays = {}, this._quaternionsArrays) ss.quaternionsArrays[Cs] = this._quaternionsArrays[Cs];
        return ss
      }
    }

    function ws(ss, Cs, ts) {
      const os = ks.c.Parse((() => new Ms(ss.name, Cs, ss.shaderPath, ss.options, ss.storeEffectOnSubMeshes)), ss, Cs, ts);
      let Ps;
      for (Ps in ss.stencil && os.stencil.parse(ss.stencil, Cs, ts), ss.textures) os.setTexture(Ps, Os.f.Parse(ss.textures[Ps], Cs, ts));
      for (Ps in ss.textureArrays) {
        const ks = ss.textureArrays[Ps],
          Es = [];
        for (let ss = 0; ss < ks.length; ss++) Es.push(Os.f.Parse(ks[ss], Cs, ts));
        os.setTextureArray(Ps, Es)
      }
      for (Ps in ss.ints) os.setInt(Ps, ss.ints[Ps]);
      for (Ps in ss.uints) os.setUInt(Ps, ss.uints[Ps]);
      for (Ps in ss.floats) os.setFloat(Ps, ss.floats[Ps]);
      for (Ps in ss.floatsArrays) os.setFloats(Ps, ss.floatsArrays[Ps]);
      for (Ps in ss.colors3) {
        const Cs = ss.colors3[Ps];
        os.setColor3(Ps, {
          r: Cs[0],
          g: Cs[1],
          b: Cs[2]
        })
      }
      for (Ps in ss.colors3Arrays) {
        const Cs = ss.colors3Arrays[Ps].reduce(((ss, Cs, ts) => (ts % 3 === 0 ? ss.push([Cs]) : ss[ss.length - 1].push(Cs), ss)), []).map((ss => ({
          r: ss[0],
          g: ss[1],
          b: ss[2]
        })));
        os.setColor3Array(Ps, Cs)
      }
      for (Ps in ss.colors4) {
        const Cs = ss.colors4[Ps];
        os.setColor4(Ps, {
          r: Cs[0],
          g: Cs[1],
          b: Cs[2],
          a: Cs[3]
        })
      }
      for (Ps in ss.colors4Arrays) {
        const Cs = ss.colors4Arrays[Ps].reduce(((ss, Cs, ts) => (ts % 4 === 0 ? ss.push([Cs]) : ss[ss.length - 1].push(Cs), ss)), []).map((ss => ({
          r: ss[0],
          g: ss[1],
          b: ss[2],
          a: ss[3]
        })));
        os.setColor4Array(Ps, Cs)
      }
      for (Ps in ss.vectors2) {
        const Cs = ss.vectors2[Ps];
        os.setVector2(Ps, {
          x: Cs[0],
          y: Cs[1]
        })
      }
      for (Ps in ss.vectors3) {
        const Cs = ss.vectors3[Ps];
        os.setVector3(Ps, {
          x: Cs[0],
          y: Cs[1],
          z: Cs[2]
        })
      }
      for (Ps in ss.vectors4) {
        const Cs = ss.vectors4[Ps];
        os.setVector4(Ps, {
          x: Cs[0],
          y: Cs[1],
          z: Cs[2],
          w: Cs[3]
        })
      }
      for (Ps in ss.quaternions) os.setQuaternion(Ps, Es.d.FromArray(ss.quaternions[Ps]));
      for (Ps in ss.matrices) os.setMatrix(Ps, Es.b.FromArray(ss.matrices[Ps]));
      const zs = os;
      for (Ps in ss.matrixArray) zs._matrixArrays[Ps] = new Float32Array(ss.matrixArray[Ps]);
      for (Ps in ss.matrices3x3) os.setMatrix3x3(Ps, ss.matrices3x3[Ps]);
      for (Ps in ss.matrices2x2) os.setMatrix2x2(Ps, ss.matrices2x2[Ps]);
      for (Ps in ss.vectors2Arrays) os.setArray2(Ps, ss.vectors2Arrays[Ps]);
      for (Ps in ss.vectors3Arrays) os.setArray3(Ps, ss.vectors3Arrays[Ps]);
      for (Ps in ss.vectors4Arrays) os.setArray4(Ps, ss.vectors4Arrays[Ps]);
      for (Ps in ss.quaternionsArrays) os.setArray4(Ps, ss.quaternionsArrays[Ps]);
      return os
    }
    async function Xs(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
      return await new Promise(((os, Es) => {
        const Ps = new hs.e;
        Ps.addEventListener("readystatechange", (() => {
          if (4 == Ps.readyState)
            if (200 == Ps.status) {
              const Cs = ws(JSON.parse(Ps.responseText), ts || xs.e.LastCreatedScene, ks);
              ss && (Cs.name = ss), os(Cs)
            } else Es("Unable to load the ShaderMaterial")
        })), Ps.open("GET", Cs), Ps.send()
      }))
    }
    async function As(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const ks = this?.SnippetUrl ?? Ms.SnippetUrl;
      return await new Promise(((os, Es) => {
        const Ps = new hs.e;
        Ps.addEventListener("readystatechange", (() => {
          if (4 == Ps.readyState)
            if (200 == Ps.status) {
              const ks = JSON.parse(JSON.parse(Ps.responseText).jsonPayload),
                Es = ws(JSON.parse(ks.shaderMaterial), Cs || xs.e.LastCreatedScene, ts);
              Es.snippetId = ss, os(Es)
            } else Es("Unable to load the snippet " + ss)
        })), Ps.open("GET", ks + "/" + ss.replace(/#/g, "/")), Ps.send()
      }))
    }
    Ms.SnippetUrl = "https://snippet.babylonjs.com";
    const Ss = As;
    let us = !1;

    function ns() {
      us || (us = !0, Ms.Parse = ws, Ms.ParseFromFileAsync = Xs, Ms.ParseFromSnippetAsync = As, Ms.CreateFromSnippetAsync = Ss, (0, Hs.g)("BABYLON.ShaderMaterial", Ms))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);