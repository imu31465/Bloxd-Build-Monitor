export const id = 306;
export const ids = [306];
export const modules = {
  42853: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Cs,
      g: () => cs,
      k: () => ns,
      n: () => Ns,
      q: () => es,
      t: () => ys
    });
    var Ts = fs(42422),
      ws = fs(42486),
      Ds = fs(39049),
      Ks = fs(42534),
      ls = fs(42862),
      Fs = fs(42745),
      vs = fs(42448),
      Us = fs(42740),
      Hs = fs(39074),
      as = fs(42728),
      Bs = fs(42719),
      Os = fs(42761),
      As = fs(39095);
    const Ms = {
      effect: null,
      subMesh: null
    };
    class ys extends Us.c {
      constructor(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(ss, Qs, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new Ds.c, this._cachedWorldViewProjectionMatrix = new Ds.c, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = fs, this._options = {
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
          ...Ts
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
      setTexture(ss, Qs) {
        return -1 === this._options.samplers.indexOf(ss) && this._options.samplers.push(ss), this._textures[ss] = Qs, this
      }
      setInternalTexture(ss, Qs) {
        return -1 === this._options.samplers.indexOf(ss) && this._options.samplers.push(ss), this._internalTextures[ss] = Qs, this
      }
      removeTexture(ss) {
        delete this._textures[ss]
      }
      setTextureArray(ss, Qs) {
        return -1 === this._options.samplers.indexOf(ss) && this._options.samplers.push(ss), this._checkUniform(ss), this._textureArrays[ss] = Qs, this
      }
      setExternalTexture(ss, Qs) {
        return -1 === this._options.externalTextures.indexOf(ss) && this._options.externalTextures.push(ss), this._externalTextures[ss] = Qs, this
      }
      setFloat(ss, Qs) {
        return this._checkUniform(ss), this._floats[ss] = Qs, this
      }
      setInt(ss, Qs) {
        return this._checkUniform(ss), this._ints[ss] = Qs, this
      }
      setUInt(ss, Qs) {
        return this._checkUniform(ss), this._uints[ss] = Qs, this
      }
      setFloats(ss, Qs) {
        return this._checkUniform(ss), this._floatsArrays[ss] = Qs, this
      }
      setColor3(ss, Qs) {
        return this._checkUniform(ss), this._colors3[ss] = Qs, this
      }
      setColor3Array(ss, Qs) {
        return this._checkUniform(ss), this._colors3Arrays[ss] = Qs.reduce(((ss, Qs) => (ss.push(Qs.r, Qs.g, Qs.b), ss)), []), this
      }
      setColor4(ss, Qs) {
        return this._checkUniform(ss), this._colors4[ss] = Qs, this
      }
      setColor4Array(ss, Qs) {
        return this._checkUniform(ss), this._colors4Arrays[ss] = Qs.reduce(((ss, Qs) => (ss.push(Qs.r, Qs.g, Qs.b, Qs.a), ss)), []), this
      }
      setVector2(ss, Qs) {
        return this._checkUniform(ss), this._vectors2[ss] = Qs, this
      }
      setVector3(ss, Qs) {
        return this._checkUniform(ss), this._vectors3[ss] = Qs, this
      }
      setVector4(ss, Qs) {
        return this._checkUniform(ss), this._vectors4[ss] = Qs, this
      }
      setQuaternion(ss, Qs) {
        return this._checkUniform(ss), this._quaternions[ss] = Qs, this
      }
      setQuaternionArray(ss, Qs) {
        return this._checkUniform(ss), this._quaternionsArrays[ss] = Qs.reduce(((ss, Qs) => (Qs.toArray(ss, ss.length), ss)), []), this
      }
      setMatrix(ss, Qs) {
        return this._checkUniform(ss), this._matrices[ss] = Qs, this
      }
      setMatrices(ss, Qs) {
        this._checkUniform(ss);
        const fs = new Float32Array(16 * Qs.length);
        for (let Ts = 0; Ts < Qs.length; Ts++) {
          Qs[Ts].copyToArray(fs, 16 * Ts)
        }
        return this._matrixArrays[ss] = fs, this
      }
      setMatrix3x3(ss, Qs) {
        return this._checkUniform(ss), this._matrices3x3[ss] = Qs, this
      }
      setMatrix2x2(ss, Qs) {
        return this._checkUniform(ss), this._matrices2x2[ss] = Qs, this
      }
      setArray2(ss, Qs) {
        return this._checkUniform(ss), this._vectors2Arrays[ss] = Qs, this
      }
      setArray3(ss, Qs) {
        return this._checkUniform(ss), this._vectors3Arrays[ss] = Qs, this
      }
      setArray4(ss, Qs) {
        return this._checkUniform(ss), this._vectors4Arrays[ss] = Qs, this
      }
      setUniformBuffer(ss, Qs) {
        return -1 === this._options.uniformBuffers.indexOf(ss) && this._options.uniformBuffers.push(ss), this._uniformBuffers[ss] = Qs, this
      }
      setTextureSampler(ss, Qs) {
        return -1 === this._options.samplerObjects.indexOf(ss) && this._options.samplerObjects.push(ss), this._textureSamplers[ss] = Qs, this
      }
      setStorageBuffer(ss, Qs) {
        return -1 === this._options.storageBuffers.indexOf(ss) && this._options.storageBuffers.push(ss), this._storageBuffers[ss] = Qs, this
      }
      setDefine(ss, Qs) {
        const fs = ss.trimEnd() + " ",
          Ts = this.options.defines.findIndex((Qs => Qs === ss || Qs.startsWith(fs)));
        return Ts >= 0 && this.options.defines.splice(Ts, 1), ("boolean" !== typeof Qs || Qs) && this.options.defines.push(fs + Qs), this
      }
      isReadyForSubMesh(ss, Qs, fs) {
        return this.isReady(ss, fs, Qs)
      }
      isReady(ss, Qs, fs) {
        const Ts = fs && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const ss = Ts ? fs._drawWrapper : this._drawWrapper;
          if (ss.effect && ss._wasPreviouslyReady && ss._wasPreviouslyUsingInstances === Qs) return !0
        }
        const Ds = this.Rm(),
          ls = Ds.tO(),
          vs = [],
          Us = [];
        let Hs = null,
          As = this._shaderPath,
          ys = this._options.uniforms,
          es = this._options.uniformBuffers,
          ns = this._options.samplers;
        ls.getCaps().multiview && Ds.activeCamera && Ds.activeCamera.outputRenderTarget && Ds.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, vs.push("#define MULTIVIEW"), -1 !== ys.indexOf("viewProjection") && -1 === ys.indexOf("viewProjectionR") && ys.push("viewProjectionR"));
        for (let ws = 0; ws < this._options.defines.length; ws++) {
          const ss = 0 === this._options.defines[ws].indexOf("#define") ? this._options.defines[ws] : `#define ${this._options.defines[ws]}`;
          vs.push(ss)
        }
        for (let ws = 0; ws < this._options.attributes.length; ws++) Us.push(this._options.attributes[ws]);
        if (ss && ss.isVerticesDataPresent(Ks.n.ColorKind) && (-1 === Us.indexOf(Ks.n.ColorKind) && Us.push(Ks.n.ColorKind), vs.push("#define VERTEXCOLOR")), Qs && (vs.push("#define INSTANCES"), (0, Bs.xb)(Us, this._materialHelperNeedsPreviousMatrices), ss?.hasThinInstances && (vs.push("#define THIN_INSTANCES"), ss && ss.isVerticesDataPresent(Ks.n.ColorInstanceKind) && (Us.push(Ks.n.ColorInstanceKind), vs.push("#define INSTANCESCOLOR")))), ss && ss.useBones && ss.computeBonesUsingShaders && ss.skeleton) {
          Us.push(Ks.n.MatricesIndicesKind), Us.push(Ks.n.MatricesWeightsKind), ss.numBoneInfluencers > 4 && (Us.push(Ks.n.MatricesIndicesExtraKind), Us.push(Ks.n.MatricesWeightsExtraKind));
          const Qs = ss.skeleton;
          vs.push("#define NUM_BONE_INFLUENCERS " + ss.numBoneInfluencers), Hs = new Fs.e, Hs.addCPUSkinningFallback(0, ss), Qs.isUsingTextureForMatrices ? (vs.push("#define BONETEXTURE"), -1 === ys.indexOf("boneTextureInfo") && ys.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (vs.push("#define BonesPerMesh " + (Qs.bones.length + 1)), -1 === ys.indexOf("mBones") && ys.push("mBones"))
        } else vs.push("#define NUM_BONE_INFLUENCERS 0");
        let Ns = 0;
        const cs = ss ? ss.morphTargetManager : null;
        if (cs) {
          const Qs = -1 !== vs.indexOf("#define UV1"),
            fs = -1 !== vs.indexOf("#define UV2"),
            Ts = -1 !== vs.indexOf("#define TANGENT"),
            ws = -1 !== vs.indexOf("#define NORMAL"),
            Ds = -1 !== vs.indexOf("#define VERTEXCOLOR");
          Ns = (0, Bs.O)(cs, vs, Us, ss, !0, ws, Ts, Qs, fs, Ds), cs.isUsingTextureForTargets && (-1 === ys.indexOf("morphTargetTextureIndices") && ys.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), Ns > 0 && (ys = ys.slice(), ys.push("morphTargetInfluences"), ys.push("morphTargetCount"), ys.push("morphTargetTextureInfo"), ys.push("morphTargetTextureIndices"))
        } else vs.push("#define NUM_MORPH_INFLUENCERS 0");
        if (ss) {
          const fs = ss.bakedVertexAnimationManager;
          fs && fs.isEnabled && (vs.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === ys.indexOf("bakedVertexAnimationSettings") && ys.push("bakedVertexAnimationSettings"), -1 === ys.indexOf("bakedVertexAnimationTextureSizeInverted") && ys.push("bakedVertexAnimationTextureSizeInverted"), -1 === ys.indexOf("bakedVertexAnimationTime") && ys.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), Qs && Us.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const ws in this._textures)
          if (!this._textures[ws].isReady()) return !1;
        for (const ws in this._internalTextures)
          if (!this._internalTextures[ws].isReady) return !1;
        ss && this.needAlphaTestingForMesh(ss) && vs.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, as.b)(ys), (0, as.i)(this, Ds, vs)), Ds.fogEnabled && ss?.applyFog && Ds.fogMode !== ws.d.FOGMODE_NONE && (vs.push("#define FOG"), -1 === ys.indexOf("view") && ys.push("view"), -1 === ys.indexOf("vFogInfos") && ys.push("vFogInfos"), -1 === ys.indexOf("vFogColor") && ys.push("vFogColor")), this._useLogarithmicDepth && (vs.push("#define LOGARITHMICDEPTH"), -1 === ys.indexOf("logarithmicDepthConstant") && ys.push("logarithmicDepthConstant"));
        const Gs = fs ? fs.getRenderingMesh() : ss;
        if (Gs && this.useVertexPulling) {
          const ss = Gs.geometry;
          ss && (this._vertexPullingMetadata = (0, Os.c)(ss), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ss, Qs) => {
            ys.push(`vp_${Qs}_info`)
          }))), vs.push("#define USE_VERTEX_PULLING");
          const Qs = Gs.geometry?.getIndexBuffer();
          Qs && !Gs.isUnIndexed && (vs.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), Qs.is32Bits && vs.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (ys = ys.slice(), es = es.slice(), ns = ns.slice(), As = this.customShaderNameResolve(this.name, ys, es, ns, vs, Us));
        const Cs = Ts ? fs._getDrawWrapper(void 0, !0) : this._drawWrapper,
          ks = Cs?.effect ?? null,
          hs = Cs?.defines ?? null,
          Zs = vs.join("\n");
        let Ls = ks;
        return hs !== Zs && (Ls = ls.createEffect(As, {
          attributes: Us,
          uniformsNames: ys,
          uniformBuffersNames: es,
          samplers: ns,
          defines: Zs,
          fallbacks: Hs,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: Ns
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, ls), Ts ? fs.setEffect(Ls, Zs, this._materialContext) : Cs && Cs.setEffect(Ls, Zs), this._onEffectCreatedObservable && (Ms.effect = Ls, Ms.subMesh = fs ?? ss?.Zk[0] ?? null, this._onEffectCreatedObservable.notifyObservers(Ms))), Cs._wasPreviouslyUsingInstances = !!Qs, !!Ls?.isReady() && (ks !== Ls && Ds.resetCachedMaterial(), Cs._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(ss, Qs) {
        const fs = Qs ?? this.getEffect();
        if (!fs) return;
        const Ts = this._options.uniforms; - 1 !== Ts.indexOf("world") && fs.setMatrix("world", ss);
        const ws = this.Rm(); - 1 !== Ts.indexOf("worldView") && (ss.multiplyToRef(ws.getViewMatrix(), this._cachedWorldViewMatrix), fs.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== Ts.indexOf("worldViewProjection") && (ss.multiplyToRef(ws.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), fs.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== Ts.indexOf("view") && fs.setMatrix("view", ws.getViewMatrix())
      }
      bindForSubMesh(ss, Qs, fs) {
        this.bind(ss, Qs, fs._drawWrapperOverride?.effect, fs)
      }
      bind(ss, Qs, fs, Ts) {
        const ws = Ts && this._storeEffectOnSubMeshes,
          Ds = fs ?? (ws ? Ts.effect : this.getEffect());
        if (!Ds) return;
        const Ks = this.Rm();
        this._activeEffect = Ds, this.bindOnlyWorldMatrix(ss, fs);
        const ls = this._options.uniformBuffers;
        let Fs = !1;
        if (Ds && ls && ls.length > 0 && Ks.tO().supportsUniformBuffers)
          for (let Us = 0; Us < ls.length; ++Us) {
            switch (ls[Us]) {
              case "Mesh":
                Qs && (Qs.getMeshUniformBuffer().bindToEffect(Ds, "Mesh"), Qs.transferToEffect(ss));
                break;
              case "Scene":
                (0, Bs.x)(Ds, Ks.getSceneUniformBuffer()), Ks.finalizeSceneUbo(), Fs = !0
            }
          }
        const vs = Qs && ws ? this._mustRebind(Ks, Ds, Ts, Qs.visibility) : Ks.getCachedMaterial() !== this;
        if (Ds && vs) {
          let ss;
          for (ss in Fs || -1 === this._options.uniforms.indexOf("view") || Ds.setMatrix("view", Ks.getViewMatrix()), Fs || -1 === this._options.uniforms.indexOf("projection") || Ds.setMatrix("projection", Ks.getProjectionMatrix()), Fs || -1 === this._options.uniforms.indexOf("viewProjection") || (Ds.setMatrix("viewProjection", Ks.getTransformMatrix()), this._multiview && Ds.setMatrix("viewProjectionR", Ks._transformMatrixR)), Ks.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && Ds.setVector3("cameraPosition", Ks.activeCamera.globalPosition), (0, Bs.e)(Qs, Ds), (0, as.e)(Ds, this, Ks), this._vertexPullingMetadata && (0, Os.b)(Ds, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, Bs.t)(ws ? Ts.materialDefines : Ds.defines, Ds, Ks), Qs && (0, Bs.h)(Ks, Qs, Ds), this._textures) Ds.setTexture(ss, this._textures[ss]);
          for (ss in this._internalTextures) Ds._bindTexture(ss, this._internalTextures[ss]);
          for (ss in this._textureArrays) Ds.setTextureArray(ss, this._textureArrays[ss]);
          for (ss in this._ints) Ds.setInt(ss, this._ints[ss]);
          for (ss in this._uints) Ds.setUInt(ss, this._uints[ss]);
          for (ss in this._floats) Ds.setFloat(ss, this._floats[ss]);
          for (ss in this._floatsArrays) Ds.setArray(ss, this._floatsArrays[ss]);
          for (ss in this._colors3) Ds.setColor3(ss, this._colors3[ss]);
          for (ss in this._colors3Arrays) Ds.setArray3(ss, this._colors3Arrays[ss]);
          for (ss in this._colors4) {
            const Qs = this._colors4[ss];
            Ds.setFloat4(ss, Qs.r, Qs.g, Qs.b, Qs.a)
          }
          for (ss in this._colors4Arrays) Ds.setArray4(ss, this._colors4Arrays[ss]);
          for (ss in this._vectors2) Ds.setVector2(ss, this._vectors2[ss]);
          for (ss in this._vectors3) Ds.setVector3(ss, this._vectors3[ss]);
          for (ss in this._vectors4) Ds.setVector4(ss, this._vectors4[ss]);
          for (ss in this._quaternions) Ds.setQuaternion(ss, this._quaternions[ss]);
          for (ss in this._matrices) Ds.setMatrix(ss, this._matrices[ss]);
          for (ss in this._matrixArrays) Ds.setMatrices(ss, this._matrixArrays[ss]);
          for (ss in this._matrices3x3) Ds.setMatrix3x3(ss, this._matrices3x3[ss]);
          for (ss in this._matrices2x2) Ds.setMatrix2x2(ss, this._matrices2x2[ss]);
          for (ss in this._vectors2Arrays) Ds.setArray2(ss, this._vectors2Arrays[ss]);
          for (ss in this._vectors3Arrays) Ds.setArray3(ss, this._vectors3Arrays[ss]);
          for (ss in this._vectors4Arrays) Ds.setArray4(ss, this._vectors4Arrays[ss]);
          for (ss in this._quaternionsArrays) Ds.setArray4(ss, this._quaternionsArrays[ss]);
          for (ss in this._uniformBuffers) {
            const Qs = this._uniformBuffers[ss].getBuffer();
            Qs && Ds.bindUniformBuffer(Qs, ss)
          }
          const fs = Ks.tO(),
            ls = fs.setExternalTexture;
          if (ls)
            for (ss in this._externalTextures) ls.call(fs, ss, this._externalTextures[ss]);
          const vs = fs.setTextureSampler;
          if (vs)
            for (ss in this._textureSamplers) vs.call(fs, ss, this._textureSamplers[ss]);
          const Us = fs.setStorageBuffer;
          if (Us)
            for (ss in this._storageBuffers) Us.call(fs, ss, this._storageBuffers[ss])
        }
        if (Ds && Qs && (vs || !this.isFrozen)) {
          (0, Bs.v)(Qs, Ds), Qs.morphTargetManager && Qs.morphTargetManager.isUsingTextureForTargets && Qs.morphTargetManager._bind(Ds);
          const ss = Qs.bakedVertexAnimationManager;
          if (ss && ss.isEnabled) {
            const ss = ws ? Ts._drawWrapper : this._drawWrapper;
            Qs.bakedVertexAnimationManager?.bind(Ds, !!ss._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(Qs, Ds, Ts)
      }
      getActiveTextures() {
        const ss = super.getActiveTextures();
        for (const Qs in this._textures) ss.push(this._textures[Qs]);
        for (const Qs in this._textureArrays) {
          const fs = this._textureArrays[Qs];
          for (let Qs = 0; Qs < fs.length; Qs++) ss.push(fs[Qs])
        }
        return ss
      }
      hasTexture(ss) {
        if (super.hasTexture(ss)) return !0;
        for (const fs in this._textures)
          if (this._textures[fs] === ss) return !0;
        const Qs = ss.getInternalTexture();
        for (const fs in this._internalTextures)
          if (this._internalTextures[fs] === Qs) return !0;
        for (const fs in this._textureArrays) {
          const Qs = this._textureArrays[fs];
          for (let fs = 0; fs < Qs.length; fs++)
            if (Qs[fs] === ss) return !0
        }
        return !1
      }
      clone(ss) {
        const Qs = Ts.e.Clone((() => new ys(ss, this.Rm(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        Qs.name = ss, Qs.id = ss, "object" === typeof Qs._shaderPath && (Qs._shaderPath = {
          ...Qs._shaderPath
        }), this._options = {
          ...this._options
        };
        const fs = Object.keys(this._options);
        for (const Ts of fs) {
          const ss = this._options[Ts];
          Array.isArray(ss) && (this._options[Ts] = ss.slice(0))
        }
        this.stencil.copyTo(Qs.stencil);
        for (const Ts in this._textures) Qs.setTexture(Ts, this._textures[Ts]);
        for (const Ts in this._internalTextures) Qs.setInternalTexture(Ts, this._internalTextures[Ts]);
        for (const Ts in this._textureArrays) Qs.setTextureArray(Ts, this._textureArrays[Ts]);
        for (const Ts in this._externalTextures) Qs.setExternalTexture(Ts, this._externalTextures[Ts]);
        for (const Ts in this._ints) Qs.setInt(Ts, this._ints[Ts]);
        for (const Ts in this._uints) Qs.setUInt(Ts, this._uints[Ts]);
        for (const Ts in this._floats) Qs.setFloat(Ts, this._floats[Ts]);
        for (const Ts in this._floatsArrays) Qs.setFloats(Ts, this._floatsArrays[Ts]);
        for (const Ts in this._colors3) Qs.setColor3(Ts, this._colors3[Ts]);
        for (const Ts in this._colors3Arrays) Qs._colors3Arrays[Ts] = this._colors3Arrays[Ts];
        for (const Ts in this._colors4) Qs.setColor4(Ts, this._colors4[Ts]);
        for (const Ts in this._colors4Arrays) Qs._colors4Arrays[Ts] = this._colors4Arrays[Ts];
        for (const Ts in this._vectors2) Qs.setVector2(Ts, this._vectors2[Ts]);
        for (const Ts in this._vectors3) Qs.setVector3(Ts, this._vectors3[Ts]);
        for (const Ts in this._vectors4) Qs.setVector4(Ts, this._vectors4[Ts]);
        for (const Ts in this._quaternions) Qs.setQuaternion(Ts, this._quaternions[Ts]);
        for (const Ts in this._quaternionsArrays) Qs._quaternionsArrays[Ts] = this._quaternionsArrays[Ts];
        for (const Ts in this._matrices) Qs.setMatrix(Ts, this._matrices[Ts]);
        for (const Ts in this._matrixArrays) Qs._matrixArrays[Ts] = this._matrixArrays[Ts].slice();
        for (const Ts in this._matrices3x3) Qs.setMatrix3x3(Ts, this._matrices3x3[Ts]);
        for (const Ts in this._matrices2x2) Qs.setMatrix2x2(Ts, this._matrices2x2[Ts]);
        for (const Ts in this._vectors2Arrays) Qs.setArray2(Ts, this._vectors2Arrays[Ts]);
        for (const Ts in this._vectors3Arrays) Qs.setArray3(Ts, this._vectors3Arrays[Ts]);
        for (const Ts in this._vectors4Arrays) Qs.setArray4(Ts, this._vectors4Arrays[Ts]);
        for (const Ts in this._uniformBuffers) Qs.setUniformBuffer(Ts, this._uniformBuffers[Ts]);
        for (const Ts in this._textureSamplers) Qs.setTextureSampler(Ts, this._textureSamplers[Ts]);
        for (const Ts in this._storageBuffers) Qs.setStorageBuffer(Ts, this._storageBuffers[Ts]);
        return Qs
      }
      dispose(ss, Qs, fs) {
        if (Qs) {
          let ss;
          for (ss in this._textures) this._textures[ss].dispose();
          for (ss in this._internalTextures) this._internalTextures[ss].dispose();
          for (ss in this._textureArrays) {
            const Qs = this._textureArrays[ss];
            for (let ss = 0; ss < Qs.length; ss++) Qs[ss].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(ss, Qs, fs)
      }
      serialize() {
        const ss = Ts.e.Serialize(this);
        let Qs;
        for (Qs in ss.customType = "BABYLON.ShaderMaterial", ss.uniqueId = this.uniqueId, ss.options = this._options, ss.shaderPath = this._shaderPath, ss.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, ss.stencil = this.stencil.serialize(), ss.textures = {}, this._textures) ss.textures[Qs] = this._textures[Qs].serialize();
        for (Qs in ss.textureArrays = {}, this._textureArrays) {
          ss.textureArrays[Qs] = [];
          const fs = this._textureArrays[Qs];
          for (let Ts = 0; Ts < fs.length; Ts++) ss.textureArrays[Qs].push(fs[Ts].serialize())
        }
        for (Qs in ss.ints = {}, this._ints) ss.ints[Qs] = this._ints[Qs];
        for (Qs in ss.uints = {}, this._uints) ss.uints[Qs] = this._uints[Qs];
        for (Qs in ss.floats = {}, this._floats) ss.floats[Qs] = this._floats[Qs];
        for (Qs in ss.floatsArrays = {}, this._floatsArrays) ss.floatsArrays[Qs] = this._floatsArrays[Qs];
        for (Qs in ss.colors3 = {}, this._colors3) {
          const fs = this._colors3[Qs];
          ss.colors3[Qs] = [fs.r, fs.g, fs.b]
        }
        for (Qs in ss.colors3Arrays = {}, this._colors3Arrays) ss.colors3Arrays[Qs] = this._colors3Arrays[Qs];
        for (Qs in ss.colors4 = {}, this._colors4) {
          const fs = this._colors4[Qs];
          ss.colors4[Qs] = [fs.r, fs.g, fs.b, fs.a]
        }
        for (Qs in ss.colors4Arrays = {}, this._colors4Arrays) ss.colors4Arrays[Qs] = this._colors4Arrays[Qs];
        for (Qs in ss.vectors2 = {}, this._vectors2) {
          const fs = this._vectors2[Qs];
          ss.vectors2[Qs] = [fs.x, fs.y]
        }
        for (Qs in ss.vectors3 = {}, this._vectors3) {
          const fs = this._vectors3[Qs];
          ss.vectors3[Qs] = [fs.x, fs.y, fs.z]
        }
        for (Qs in ss.vectors4 = {}, this._vectors4) {
          const fs = this._vectors4[Qs];
          ss.vectors4[Qs] = [fs.x, fs.y, fs.z, fs.w]
        }
        for (Qs in ss.quaternions = {}, this._quaternions) ss.quaternions[Qs] = this._quaternions[Qs].aDs();
        for (Qs in ss.matrices = {}, this._matrices) ss.matrices[Qs] = this._matrices[Qs].aDs();
        for (Qs in ss.matrixArray = {}, this._matrixArrays) ss.matrixArray[Qs] = this._matrixArrays[Qs];
        for (Qs in ss.matrices3x3 = {}, this._matrices3x3) ss.matrices3x3[Qs] = this._matrices3x3[Qs];
        for (Qs in ss.matrices2x2 = {}, this._matrices2x2) ss.matrices2x2[Qs] = this._matrices2x2[Qs];
        for (Qs in ss.vectors2Arrays = {}, this._vectors2Arrays) ss.vectors2Arrays[Qs] = this._vectors2Arrays[Qs];
        for (Qs in ss.vectors3Arrays = {}, this._vectors3Arrays) ss.vectors3Arrays[Qs] = this._vectors3Arrays[Qs];
        for (Qs in ss.vectors4Arrays = {}, this._vectors4Arrays) ss.vectors4Arrays[Qs] = this._vectors4Arrays[Qs];
        for (Qs in ss.quaternionsArrays = {}, this._quaternionsArrays) ss.quaternionsArrays[Qs] = this._quaternionsArrays[Qs];
        return ss
      }
    }

    function es(ss, Qs, fs) {
      const ws = Ts.e.Parse((() => new ys(ss.name, Qs, ss.shaderPath, ss.options, ss.storeEffectOnSubMeshes)), ss, Qs, fs);
      let Ks;
      for (Ks in ss.stencil && ws.stencil.parse(ss.stencil, Qs, fs), ss.textures) ws.setTexture(Ks, ls.f.Parse(ss.textures[Ks], Qs, fs));
      for (Ks in ss.textureArrays) {
        const Ts = ss.textureArrays[Ks],
          Ds = [];
        for (let ss = 0; ss < Ts.length; ss++) Ds.push(ls.f.Parse(Ts[ss], Qs, fs));
        ws.setTextureArray(Ks, Ds)
      }
      for (Ks in ss.ints) ws.setInt(Ks, ss.ints[Ks]);
      for (Ks in ss.uints) ws.setUInt(Ks, ss.uints[Ks]);
      for (Ks in ss.floats) ws.setFloat(Ks, ss.floats[Ks]);
      for (Ks in ss.floatsArrays) ws.setFloats(Ks, ss.floatsArrays[Ks]);
      for (Ks in ss.colors3) {
        const Qs = ss.colors3[Ks];
        ws.setColor3(Ks, {
          r: Qs[0],
          g: Qs[1],
          b: Qs[2]
        })
      }
      for (Ks in ss.colors3Arrays) {
        const Qs = ss.colors3Arrays[Ks].reduce(((ss, Qs, fs) => (fs % 3 === 0 ? ss.push([Qs]) : ss[ss.length - 1].push(Qs), ss)), []).map((ss => ({
          r: ss[0],
          g: ss[1],
          b: ss[2]
        })));
        ws.setColor3Array(Ks, Qs)
      }
      for (Ks in ss.colors4) {
        const Qs = ss.colors4[Ks];
        ws.setColor4(Ks, {
          r: Qs[0],
          g: Qs[1],
          b: Qs[2],
          a: Qs[3]
        })
      }
      for (Ks in ss.colors4Arrays) {
        const Qs = ss.colors4Arrays[Ks].reduce(((ss, Qs, fs) => (fs % 4 === 0 ? ss.push([Qs]) : ss[ss.length - 1].push(Qs), ss)), []).map((ss => ({
          r: ss[0],
          g: ss[1],
          b: ss[2],
          a: ss[3]
        })));
        ws.setColor4Array(Ks, Qs)
      }
      for (Ks in ss.vectors2) {
        const Qs = ss.vectors2[Ks];
        ws.setVector2(Ks, {
          x: Qs[0],
          y: Qs[1]
        })
      }
      for (Ks in ss.vectors3) {
        const Qs = ss.vectors3[Ks];
        ws.setVector3(Ks, {
          x: Qs[0],
          y: Qs[1],
          z: Qs[2]
        })
      }
      for (Ks in ss.vectors4) {
        const Qs = ss.vectors4[Ks];
        ws.setVector4(Ks, {
          x: Qs[0],
          y: Qs[1],
          z: Qs[2],
          w: Qs[3]
        })
      }
      for (Ks in ss.quaternions) ws.setQuaternion(Ks, Ds.d.FromArray(ss.quaternions[Ks]));
      for (Ks in ss.matrices) ws.setMatrix(Ks, Ds.c.FromArray(ss.matrices[Ks]));
      const Fs = ws;
      for (Ks in ss.matrixArray) Fs._matrixArrays[Ks] = new Float32Array(ss.matrixArray[Ks]);
      for (Ks in ss.matrices3x3) ws.setMatrix3x3(Ks, ss.matrices3x3[Ks]);
      for (Ks in ss.matrices2x2) ws.setMatrix2x2(Ks, ss.matrices2x2[Ks]);
      for (Ks in ss.vectors2Arrays) ws.setArray2(Ks, ss.vectors2Arrays[Ks]);
      for (Ks in ss.vectors3Arrays) ws.setArray3(Ks, ss.vectors3Arrays[Ks]);
      for (Ks in ss.vectors4Arrays) ws.setArray4(Ks, ss.vectors4Arrays[Ks]);
      for (Ks in ss.quaternionsArrays) ws.setArray4(Ks, ss.quaternionsArrays[Ks]);
      return ws
    }
    async function ns(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
      return await new Promise(((ws, Ds) => {
        const Ks = new vs.d;
        Ks.addEventListener("readystatechange", (() => {
          if (4 == Ks.readyState)
            if (200 == Ks.status) {
              const Qs = es(JSON.parse(Ks.responseText), fs || Hs.c.LastCreatedScene, Ts);
              ss && (Qs.name = ss), ws(Qs)
            } else Ds("Unable to load the ShaderMaterial")
        })), Ks.open("GET", Qs), Ks.send()
      }))
    }
    async function Ns(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const Ts = this?.SnippetUrl ?? ys.SnippetUrl;
      return await new Promise(((ws, Ds) => {
        const Ks = new vs.d;
        Ks.addEventListener("readystatechange", (() => {
          if (4 == Ks.readyState)
            if (200 == Ks.status) {
              const Ts = JSON.parse(JSON.parse(Ks.responseText).jsonPayload),
                Ds = es(JSON.parse(Ts.shaderMaterial), Qs || Hs.c.LastCreatedScene, fs);
              Ds.snippetId = ss, ws(Ds)
            } else Ds("Unable to load the snippet " + ss)
        })), Ks.open("GET", Ts + "/" + ss.replace(/#/g, "/")), Ks.send()
      }))
    }
    ys.SnippetUrl = "https://snippet.babylonjs.com";
    const cs = Ns;
    let Gs = !1;

    function Cs() {
      Gs || (Gs = !0, ys.Parse = es, ys.ParseFromFileAsync = ns, ys.ParseFromSnippetAsync = Ns, ys.CreateFromSnippetAsync = cs, (0, As.h)("BABYLON.ShaderMaterial", ys))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);