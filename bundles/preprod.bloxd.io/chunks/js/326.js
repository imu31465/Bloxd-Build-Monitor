export const id = 326;
export const ids = [326];
export const modules = {
  44219: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Rs,
      h: () => gs,
      k: () => ps,
      l: () => us,
      m: () => Os,
      q: () => is
    });
    var fs = xs(43740),
      Bs = xs(43818),
      Gs = xs(40273),
      Ys = xs(43867),
      Xs = xs(44225),
      rs = xs(44086),
      Es = xs(43769),
      qs = xs(44082),
      Ns = xs(40293),
      Ks = xs(44066),
      ws = xs(44060),
      Ls = xs(44106),
      Vs = xs(40317);
    const Fs = {
      effect: null,
      subMesh: null
    };
    class is extends qs.d {
      constructor(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(ss, ds, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new Gs.d, this._cachedWorldViewProjectionMatrix = new Gs.d, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = xs, this._options = {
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
          ...fs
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
      setTexture(ss, ds) {
        return -1 === this._options.samplers.indexOf(ss) && this._options.samplers.push(ss), this._textures[ss] = ds, this
      }
      setInternalTexture(ss, ds) {
        return -1 === this._options.samplers.indexOf(ss) && this._options.samplers.push(ss), this._internalTextures[ss] = ds, this
      }
      removeTexture(ss) {
        delete this._textures[ss]
      }
      setTextureArray(ss, ds) {
        return -1 === this._options.samplers.indexOf(ss) && this._options.samplers.push(ss), this._checkUniform(ss), this._textureArrays[ss] = ds, this
      }
      setExternalTexture(ss, ds) {
        return -1 === this._options.externalTextures.indexOf(ss) && this._options.externalTextures.push(ss), this._externalTextures[ss] = ds, this
      }
      setFloat(ss, ds) {
        return this._checkUniform(ss), this._floats[ss] = ds, this
      }
      setInt(ss, ds) {
        return this._checkUniform(ss), this._ints[ss] = ds, this
      }
      setUInt(ss, ds) {
        return this._checkUniform(ss), this._uints[ss] = ds, this
      }
      setFloats(ss, ds) {
        return this._checkUniform(ss), this._floatsArrays[ss] = ds, this
      }
      setColor3(ss, ds) {
        return this._checkUniform(ss), this._colors3[ss] = ds, this
      }
      setColor3Array(ss, ds) {
        return this._checkUniform(ss), this._colors3Arrays[ss] = ds.reduce(((ss, ds) => (ss.push(ds.r, ds.g, ds.b), ss)), []), this
      }
      setColor4(ss, ds) {
        return this._checkUniform(ss), this._colors4[ss] = ds, this
      }
      setColor4Array(ss, ds) {
        return this._checkUniform(ss), this._colors4Arrays[ss] = ds.reduce(((ss, ds) => (ss.push(ds.r, ds.g, ds.b, ds.a), ss)), []), this
      }
      setVector2(ss, ds) {
        return this._checkUniform(ss), this._vectors2[ss] = ds, this
      }
      setVector3(ss, ds) {
        return this._checkUniform(ss), this._vectors3[ss] = ds, this
      }
      setVector4(ss, ds) {
        return this._checkUniform(ss), this._vectors4[ss] = ds, this
      }
      setQuaternion(ss, ds) {
        return this._checkUniform(ss), this._quaternions[ss] = ds, this
      }
      setQuaternionArray(ss, ds) {
        return this._checkUniform(ss), this._quaternionsArrays[ss] = ds.reduce(((ss, ds) => (ds.toArray(ss, ss.length), ss)), []), this
      }
      setMatrix(ss, ds) {
        return this._checkUniform(ss), this._matrices[ss] = ds, this
      }
      setMatrices(ss, ds) {
        this._checkUniform(ss);
        const xs = new Float32Array(16 * ds.length);
        for (let fs = 0; fs < ds.length; fs++) {
          ds[fs].copyToArray(xs, 16 * fs)
        }
        return this._matrixArrays[ss] = xs, this
      }
      setMatrix3x3(ss, ds) {
        return this._checkUniform(ss), this._matrices3x3[ss] = ds, this
      }
      setMatrix2x2(ss, ds) {
        return this._checkUniform(ss), this._matrices2x2[ss] = ds, this
      }
      setArray2(ss, ds) {
        return this._checkUniform(ss), this._vectors2Arrays[ss] = ds, this
      }
      setArray3(ss, ds) {
        return this._checkUniform(ss), this._vectors3Arrays[ss] = ds, this
      }
      setArray4(ss, ds) {
        return this._checkUniform(ss), this._vectors4Arrays[ss] = ds, this
      }
      setUniformBuffer(ss, ds) {
        return -1 === this._options.uniformBuffers.indexOf(ss) && this._options.uniformBuffers.push(ss), this._uniformBuffers[ss] = ds, this
      }
      setTextureSampler(ss, ds) {
        return -1 === this._options.samplerObjects.indexOf(ss) && this._options.samplerObjects.push(ss), this._textureSamplers[ss] = ds, this
      }
      setStorageBuffer(ss, ds) {
        return -1 === this._options.storageBuffers.indexOf(ss) && this._options.storageBuffers.push(ss), this._storageBuffers[ss] = ds, this
      }
      setDefine(ss, ds) {
        const xs = ss.trimEnd() + " ",
          fs = this.options.defines.findIndex((ds => ds === ss || ds.startsWith(xs)));
        return fs >= 0 && this.options.defines.splice(fs, 1), ("boolean" !== typeof ds || ds) && this.options.defines.push(xs + ds), this
      }
      isReadyForSubMesh(ss, ds, xs) {
        return this.isReady(ss, xs, ds)
      }
      isReady(ss, ds, xs) {
        const fs = xs && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const ss = fs ? xs._drawWrapper : this._drawWrapper;
          if (ss.effect && ss._wasPreviouslyReady && ss._wasPreviouslyUsingInstances === ds) return !0
        }
        const Gs = this.x_(),
          Xs = Gs.IK(),
          Es = [],
          qs = [];
        let Ns = null,
          Vs = this._shaderPath,
          is = this._options.uniforms,
          Os = this._options.uniformBuffers,
          ps = this._options.samplers;
        Xs.getCaps().multiview && Gs.activeCamera && Gs.activeCamera.outputRenderTarget && Gs.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, Es.push("#define MULTIVIEW"), -1 !== is.indexOf("viewProjection") && -1 === is.indexOf("viewProjectionR") && is.push("viewProjectionR"));
        for (let Bs = 0; Bs < this._options.defines.length; Bs++) {
          const ss = 0 === this._options.defines[Bs].indexOf("#define") ? this._options.defines[Bs] : `#define ${this._options.defines[Bs]}`;
          Es.push(ss)
        }
        for (let Bs = 0; Bs < this._options.attributes.length; Bs++) qs.push(this._options.attributes[Bs]);
        if (ss && ss.isVerticesDataPresent(Ys.l.ColorKind) && (-1 === qs.indexOf(Ys.l.ColorKind) && qs.push(Ys.l.ColorKind), Es.push("#define VERTEXCOLOR")), ds && (Es.push("#define INSTANCES"), (0, ws.Eb)(qs, this._materialHelperNeedsPreviousMatrices), ss?.hasThinInstances && (Es.push("#define THIN_INSTANCES"), ss && ss.isVerticesDataPresent(Ys.l.ColorInstanceKind) && (qs.push(Ys.l.ColorInstanceKind), Es.push("#define INSTANCESCOLOR")))), ss && ss.useBones && ss.computeBonesUsingShaders && ss.skeleton) {
          qs.push(Ys.l.MatricesIndicesKind), qs.push(Ys.l.MatricesWeightsKind), ss.numBoneInfluencers > 4 && (qs.push(Ys.l.MatricesIndicesExtraKind), qs.push(Ys.l.MatricesWeightsExtraKind));
          const ds = ss.skeleton;
          Es.push("#define NUM_BONE_INFLUENCERS " + ss.numBoneInfluencers), Ns = new rs.c, Ns.addCPUSkinningFallback(0, ss), ds.isUsingTextureForMatrices ? (Es.push("#define BONETEXTURE"), -1 === is.indexOf("boneTextureInfo") && is.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (Es.push("#define BonesPerMesh " + (ds.bones.length + 1)), -1 === is.indexOf("mBones") && is.push("mBones"))
        } else Es.push("#define NUM_BONE_INFLUENCERS 0");
        let us = 0;
        const gs = ss ? ss.morphTargetManager : null;
        if (gs) {
          const ds = -1 !== Es.indexOf("#define UV1"),
            xs = -1 !== Es.indexOf("#define UV2"),
            fs = -1 !== Es.indexOf("#define TANGENT"),
            Bs = -1 !== Es.indexOf("#define NORMAL"),
            Gs = -1 !== Es.indexOf("#define VERTEXCOLOR");
          us = (0, ws.Y)(gs, Es, qs, ss, !0, Bs, fs, ds, xs, Gs), gs.isUsingTextureForTargets && (-1 === is.indexOf("morphTargetTextureIndices") && is.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), us > 0 && (is = is.slice(), is.push("morphTargetInfluences"), is.push("morphTargetCount"), is.push("morphTargetTextureInfo"), is.push("morphTargetTextureIndices"))
        } else Es.push("#define NUM_MORPH_INFLUENCERS 0");
        if (ss) {
          const xs = ss.bakedVertexAnimationManager;
          xs && xs.isEnabled && (Es.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === is.indexOf("bakedVertexAnimationSettings") && is.push("bakedVertexAnimationSettings"), -1 === is.indexOf("bakedVertexAnimationTextureSizeInverted") && is.push("bakedVertexAnimationTextureSizeInverted"), -1 === is.indexOf("bakedVertexAnimationTime") && is.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), ds && qs.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const Bs in this._textures)
          if (!this._textures[Bs].isReady()) return !1;
        for (const Bs in this._internalTextures)
          if (!this._internalTextures[Bs].isReady) return !1;
        ss && this.needAlphaTestingForMesh(ss) && Es.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, Ks.e)(is), (0, Ks.n)(this, Gs, Es)), Gs.fogEnabled && ss?.applyFog && Gs.fogMode !== Bs.h.FOGMODE_NONE && (Es.push("#define FOG"), -1 === is.indexOf("view") && is.push("view"), -1 === is.indexOf("vFogInfos") && is.push("vFogInfos"), -1 === is.indexOf("vFogColor") && is.push("vFogColor")), this._useLogarithmicDepth && (Es.push("#define LOGARITHMICDEPTH"), -1 === is.indexOf("logarithmicDepthConstant") && is.push("logarithmicDepthConstant"));
        const es = xs ? xs.getRenderingMesh() : ss;
        if (es && this.useVertexPulling) {
          const ss = es.geometry;
          ss && (this._vertexPullingMetadata = (0, Ls.f)(ss), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ss, ds) => {
            is.push(`vp_${ds}_info`)
          }))), Es.push("#define USE_VERTEX_PULLING");
          const ds = es.geometry?.getIndexBuffer();
          ds && !es.isUnIndexed && (Es.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), ds.is32Bits && Es.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (is = is.slice(), Os = Os.slice(), ps = ps.slice(), Vs = this.customShaderNameResolve(this.name, is, Os, ps, Es, qs));
        const Rs = fs ? xs._getDrawWrapper(void 0, !0) : this._drawWrapper,
          Ss = Rs?.effect ?? null,
          bs = Rs?.defines ?? null,
          Ws = Es.join("\n");
        let cs = Ss;
        return bs !== Ws && (cs = Xs.createEffect(Vs, {
          attributes: qs,
          uniformsNames: is,
          uniformBuffersNames: Os,
          samplers: ps,
          defines: Ws,
          fallbacks: Ns,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: us
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, Xs), fs ? xs.setEffect(cs, Ws, this._materialContext) : Rs && Rs.setEffect(cs, Ws), this._onEffectCreatedObservable && (Fs.effect = cs, Fs.subMesh = xs ?? ss?.KU[0] ?? null, this._onEffectCreatedObservable.notifyObservers(Fs))), Rs._wasPreviouslyUsingInstances = !!ds, !!cs?.isReady() && (Ss !== cs && Gs.resetCachedMaterial(), Rs._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(ss, ds) {
        const xs = ds ?? this.getEffect();
        if (!xs) return;
        const fs = this._options.uniforms; - 1 !== fs.indexOf("world") && xs.setMatrix("world", ss);
        const Bs = this.x_(); - 1 !== fs.indexOf("worldView") && (ss.multiplyToRef(Bs.getViewMatrix(), this._cachedWorldViewMatrix), xs.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== fs.indexOf("worldViewProjection") && (ss.multiplyToRef(Bs.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), xs.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== fs.indexOf("view") && xs.setMatrix("view", Bs.getViewMatrix())
      }
      bindForSubMesh(ss, ds, xs) {
        this.bind(ss, ds, xs._drawWrapperOverride?.effect, xs)
      }
      bind(ss, ds, xs, fs) {
        const Bs = fs && this._storeEffectOnSubMeshes,
          Gs = xs ?? (Bs ? fs.effect : this.getEffect());
        if (!Gs) return;
        const Ys = this.x_();
        this._activeEffect = Gs, this.bindOnlyWorldMatrix(ss, xs);
        const Xs = this._options.uniformBuffers;
        let rs = !1;
        if (Gs && Xs && Xs.length > 0 && Ys.IK().supportsUniformBuffers)
          for (let qs = 0; qs < Xs.length; ++qs) {
            switch (Xs[qs]) {
              case "Mesh":
                ds && (ds.getMeshUniformBuffer().bindToEffect(Gs, "Mesh"), ds.transferToEffect(ss));
                break;
              case "Scene":
                (0, ws.D)(Gs, Ys.getSceneUniformBuffer()), Ys.finalizeSceneUbo(), rs = !0
            }
          }
        const Es = ds && Bs ? this._mustRebind(Ys, Gs, fs, ds.visibility) : Ys.getCachedMaterial() !== this;
        if (Gs && Es) {
          let ss;
          for (ss in rs || -1 === this._options.uniforms.indexOf("view") || Gs.setMatrix("view", Ys.getViewMatrix()), rs || -1 === this._options.uniforms.indexOf("projection") || Gs.setMatrix("projection", Ys.getProjectionMatrix()), rs || -1 === this._options.uniforms.indexOf("viewProjection") || (Gs.setMatrix("viewProjection", Ys.getTransformMatrix()), this._multiview && Gs.setMatrix("viewProjectionR", Ys._transformMatrixR)), Ys.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && Gs.setVector3("cameraPosition", Ys.activeCamera.globalPosition), (0, ws.i)(ds, Gs), (0, Ks.f)(Gs, this, Ys), this._vertexPullingMetadata && (0, Ls.b)(Gs, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, ws.z)(Bs ? fs.materialDefines : Gs.defines, Gs, Ys), ds && (0, ws.l)(Ys, ds, Gs), this._textures) Gs.setTexture(ss, this._textures[ss]);
          for (ss in this._internalTextures) Gs._bindTexture(ss, this._internalTextures[ss]);
          for (ss in this._textureArrays) Gs.setTextureArray(ss, this._textureArrays[ss]);
          for (ss in this._ints) Gs.setInt(ss, this._ints[ss]);
          for (ss in this._uints) Gs.setUInt(ss, this._uints[ss]);
          for (ss in this._floats) Gs.setFloat(ss, this._floats[ss]);
          for (ss in this._floatsArrays) Gs.setArray(ss, this._floatsArrays[ss]);
          for (ss in this._colors3) Gs.setColor3(ss, this._colors3[ss]);
          for (ss in this._colors3Arrays) Gs.setArray3(ss, this._colors3Arrays[ss]);
          for (ss in this._colors4) {
            const ds = this._colors4[ss];
            Gs.setFloat4(ss, ds.r, ds.g, ds.b, ds.a)
          }
          for (ss in this._colors4Arrays) Gs.setArray4(ss, this._colors4Arrays[ss]);
          for (ss in this._vectors2) Gs.setVector2(ss, this._vectors2[ss]);
          for (ss in this._vectors3) Gs.setVector3(ss, this._vectors3[ss]);
          for (ss in this._vectors4) Gs.setVector4(ss, this._vectors4[ss]);
          for (ss in this._quaternions) Gs.setQuaternion(ss, this._quaternions[ss]);
          for (ss in this._matrices) Gs.setMatrix(ss, this._matrices[ss]);
          for (ss in this._matrixArrays) Gs.setMatrices(ss, this._matrixArrays[ss]);
          for (ss in this._matrices3x3) Gs.setMatrix3x3(ss, this._matrices3x3[ss]);
          for (ss in this._matrices2x2) Gs.setMatrix2x2(ss, this._matrices2x2[ss]);
          for (ss in this._vectors2Arrays) Gs.setArray2(ss, this._vectors2Arrays[ss]);
          for (ss in this._vectors3Arrays) Gs.setArray3(ss, this._vectors3Arrays[ss]);
          for (ss in this._vectors4Arrays) Gs.setArray4(ss, this._vectors4Arrays[ss]);
          for (ss in this._quaternionsArrays) Gs.setArray4(ss, this._quaternionsArrays[ss]);
          for (ss in this._uniformBuffers) {
            const ds = this._uniformBuffers[ss].getBuffer();
            ds && Gs.bindUniformBuffer(ds, ss)
          }
          const xs = Ys.IK(),
            Xs = xs.setExternalTexture;
          if (Xs)
            for (ss in this._externalTextures) Xs.call(xs, ss, this._externalTextures[ss]);
          const Es = xs.setTextureSampler;
          if (Es)
            for (ss in this._textureSamplers) Es.call(xs, ss, this._textureSamplers[ss]);
          const qs = xs.setStorageBuffer;
          if (qs)
            for (ss in this._storageBuffers) qs.call(xs, ss, this._storageBuffers[ss])
        }
        if (Gs && ds && (Es || !this.isFrozen)) {
          (0, ws.A)(ds, Gs), ds.morphTargetManager && ds.morphTargetManager.isUsingTextureForTargets && ds.morphTargetManager._bind(Gs);
          const ss = ds.bakedVertexAnimationManager;
          if (ss && ss.isEnabled) {
            const ss = Bs ? fs._drawWrapper : this._drawWrapper;
            ds.bakedVertexAnimationManager?.bind(Gs, !!ss._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(ds, Gs, fs)
      }
      getActiveTextures() {
        const ss = super.getActiveTextures();
        for (const ds in this._textures) ss.push(this._textures[ds]);
        for (const ds in this._textureArrays) {
          const xs = this._textureArrays[ds];
          for (let ds = 0; ds < xs.length; ds++) ss.push(xs[ds])
        }
        return ss
      }
      hasTexture(ss) {
        if (super.hasTexture(ss)) return !0;
        for (const xs in this._textures)
          if (this._textures[xs] === ss) return !0;
        const ds = ss.getInternalTexture();
        for (const xs in this._internalTextures)
          if (this._internalTextures[xs] === ds) return !0;
        for (const xs in this._textureArrays) {
          const ds = this._textureArrays[xs];
          for (let xs = 0; xs < ds.length; xs++)
            if (ds[xs] === ss) return !0
        }
        return !1
      }
      clone(ss) {
        const ds = fs.b.Clone((() => new is(ss, this.x_(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        ds.name = ss, ds.id = ss, "object" === typeof ds._shaderPath && (ds._shaderPath = {
          ...ds._shaderPath
        }), this._options = {
          ...this._options
        };
        const xs = Object.keys(this._options);
        for (const fs of xs) {
          const ss = this._options[fs];
          Array.isArray(ss) && (this._options[fs] = ss.slice(0))
        }
        this.stencil.copyTo(ds.stencil);
        for (const fs in this._textures) ds.setTexture(fs, this._textures[fs]);
        for (const fs in this._internalTextures) ds.setInternalTexture(fs, this._internalTextures[fs]);
        for (const fs in this._textureArrays) ds.setTextureArray(fs, this._textureArrays[fs]);
        for (const fs in this._externalTextures) ds.setExternalTexture(fs, this._externalTextures[fs]);
        for (const fs in this._ints) ds.setInt(fs, this._ints[fs]);
        for (const fs in this._uints) ds.setUInt(fs, this._uints[fs]);
        for (const fs in this._floats) ds.setFloat(fs, this._floats[fs]);
        for (const fs in this._floatsArrays) ds.setFloats(fs, this._floatsArrays[fs]);
        for (const fs in this._colors3) ds.setColor3(fs, this._colors3[fs]);
        for (const fs in this._colors3Arrays) ds._colors3Arrays[fs] = this._colors3Arrays[fs];
        for (const fs in this._colors4) ds.setColor4(fs, this._colors4[fs]);
        for (const fs in this._colors4Arrays) ds._colors4Arrays[fs] = this._colors4Arrays[fs];
        for (const fs in this._vectors2) ds.setVector2(fs, this._vectors2[fs]);
        for (const fs in this._vectors3) ds.setVector3(fs, this._vectors3[fs]);
        for (const fs in this._vectors4) ds.setVector4(fs, this._vectors4[fs]);
        for (const fs in this._quaternions) ds.setQuaternion(fs, this._quaternions[fs]);
        for (const fs in this._quaternionsArrays) ds._quaternionsArrays[fs] = this._quaternionsArrays[fs];
        for (const fs in this._matrices) ds.setMatrix(fs, this._matrices[fs]);
        for (const fs in this._matrixArrays) ds._matrixArrays[fs] = this._matrixArrays[fs].slice();
        for (const fs in this._matrices3x3) ds.setMatrix3x3(fs, this._matrices3x3[fs]);
        for (const fs in this._matrices2x2) ds.setMatrix2x2(fs, this._matrices2x2[fs]);
        for (const fs in this._vectors2Arrays) ds.setArray2(fs, this._vectors2Arrays[fs]);
        for (const fs in this._vectors3Arrays) ds.setArray3(fs, this._vectors3Arrays[fs]);
        for (const fs in this._vectors4Arrays) ds.setArray4(fs, this._vectors4Arrays[fs]);
        for (const fs in this._uniformBuffers) ds.setUniformBuffer(fs, this._uniformBuffers[fs]);
        for (const fs in this._textureSamplers) ds.setTextureSampler(fs, this._textureSamplers[fs]);
        for (const fs in this._storageBuffers) ds.setStorageBuffer(fs, this._storageBuffers[fs]);
        return ds
      }
      dispose(ss, ds, xs) {
        if (ds) {
          let ss;
          for (ss in this._textures) this._textures[ss].dispose();
          for (ss in this._internalTextures) this._internalTextures[ss].dispose();
          for (ss in this._textureArrays) {
            const ds = this._textureArrays[ss];
            for (let ss = 0; ss < ds.length; ss++) ds[ss].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(ss, ds, xs)
      }
      serialize() {
        const ss = fs.b.Serialize(this);
        let ds;
        for (ds in ss.customType = "BABYLON.ShaderMaterial", ss.uniqueId = this.uniqueId, ss.options = this._options, ss.shaderPath = this._shaderPath, ss.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, ss.stencil = this.stencil.serialize(), ss.textures = {}, this._textures) ss.textures[ds] = this._textures[ds].serialize();
        for (ds in ss.textureArrays = {}, this._textureArrays) {
          ss.textureArrays[ds] = [];
          const xs = this._textureArrays[ds];
          for (let fs = 0; fs < xs.length; fs++) ss.textureArrays[ds].push(xs[fs].serialize())
        }
        for (ds in ss.ints = {}, this._ints) ss.ints[ds] = this._ints[ds];
        for (ds in ss.uints = {}, this._uints) ss.uints[ds] = this._uints[ds];
        for (ds in ss.floats = {}, this._floats) ss.floats[ds] = this._floats[ds];
        for (ds in ss.floatsArrays = {}, this._floatsArrays) ss.floatsArrays[ds] = this._floatsArrays[ds];
        for (ds in ss.colors3 = {}, this._colors3) {
          const xs = this._colors3[ds];
          ss.colors3[ds] = [xs.r, xs.g, xs.b]
        }
        for (ds in ss.colors3Arrays = {}, this._colors3Arrays) ss.colors3Arrays[ds] = this._colors3Arrays[ds];
        for (ds in ss.colors4 = {}, this._colors4) {
          const xs = this._colors4[ds];
          ss.colors4[ds] = [xs.r, xs.g, xs.b, xs.a]
        }
        for (ds in ss.colors4Arrays = {}, this._colors4Arrays) ss.colors4Arrays[ds] = this._colors4Arrays[ds];
        for (ds in ss.vectors2 = {}, this._vectors2) {
          const xs = this._vectors2[ds];
          ss.vectors2[ds] = [xs.x, xs.y]
        }
        for (ds in ss.vectors3 = {}, this._vectors3) {
          const xs = this._vectors3[ds];
          ss.vectors3[ds] = [xs.x, xs.y, xs.z]
        }
        for (ds in ss.vectors4 = {}, this._vectors4) {
          const xs = this._vectors4[ds];
          ss.vectors4[ds] = [xs.x, xs.y, xs.z, xs.w]
        }
        for (ds in ss.quaternions = {}, this._quaternions) ss.quaternions[ds] = this._quaternions[ds].cGs();
        for (ds in ss.matrices = {}, this._matrices) ss.matrices[ds] = this._matrices[ds].cGs();
        for (ds in ss.matrixArray = {}, this._matrixArrays) ss.matrixArray[ds] = this._matrixArrays[ds];
        for (ds in ss.matrices3x3 = {}, this._matrices3x3) ss.matrices3x3[ds] = this._matrices3x3[ds];
        for (ds in ss.matrices2x2 = {}, this._matrices2x2) ss.matrices2x2[ds] = this._matrices2x2[ds];
        for (ds in ss.vectors2Arrays = {}, this._vectors2Arrays) ss.vectors2Arrays[ds] = this._vectors2Arrays[ds];
        for (ds in ss.vectors3Arrays = {}, this._vectors3Arrays) ss.vectors3Arrays[ds] = this._vectors3Arrays[ds];
        for (ds in ss.vectors4Arrays = {}, this._vectors4Arrays) ss.vectors4Arrays[ds] = this._vectors4Arrays[ds];
        for (ds in ss.quaternionsArrays = {}, this._quaternionsArrays) ss.quaternionsArrays[ds] = this._quaternionsArrays[ds];
        return ss
      }
    }

    function Os(ss, ds, xs) {
      const Bs = fs.b.Parse((() => new is(ss.name, ds, ss.shaderPath, ss.options, ss.storeEffectOnSubMeshes)), ss, ds, xs);
      let Ys;
      for (Ys in ss.stencil && Bs.stencil.parse(ss.stencil, ds, xs), ss.textures) Bs.setTexture(Ys, Xs.i.Parse(ss.textures[Ys], ds, xs));
      for (Ys in ss.textureArrays) {
        const fs = ss.textureArrays[Ys],
          Gs = [];
        for (let ss = 0; ss < fs.length; ss++) Gs.push(Xs.i.Parse(fs[ss], ds, xs));
        Bs.setTextureArray(Ys, Gs)
      }
      for (Ys in ss.ints) Bs.setInt(Ys, ss.ints[Ys]);
      for (Ys in ss.uints) Bs.setUInt(Ys, ss.uints[Ys]);
      for (Ys in ss.floats) Bs.setFloat(Ys, ss.floats[Ys]);
      for (Ys in ss.floatsArrays) Bs.setFloats(Ys, ss.floatsArrays[Ys]);
      for (Ys in ss.colors3) {
        const ds = ss.colors3[Ys];
        Bs.setColor3(Ys, {
          r: ds[0],
          g: ds[1],
          b: ds[2]
        })
      }
      for (Ys in ss.colors3Arrays) {
        const ds = ss.colors3Arrays[Ys].reduce(((ss, ds, xs) => (xs % 3 === 0 ? ss.push([ds]) : ss[ss.length - 1].push(ds), ss)), []).map((ss => ({
          r: ss[0],
          g: ss[1],
          b: ss[2]
        })));
        Bs.setColor3Array(Ys, ds)
      }
      for (Ys in ss.colors4) {
        const ds = ss.colors4[Ys];
        Bs.setColor4(Ys, {
          r: ds[0],
          g: ds[1],
          b: ds[2],
          a: ds[3]
        })
      }
      for (Ys in ss.colors4Arrays) {
        const ds = ss.colors4Arrays[Ys].reduce(((ss, ds, xs) => (xs % 4 === 0 ? ss.push([ds]) : ss[ss.length - 1].push(ds), ss)), []).map((ss => ({
          r: ss[0],
          g: ss[1],
          b: ss[2],
          a: ss[3]
        })));
        Bs.setColor4Array(Ys, ds)
      }
      for (Ys in ss.vectors2) {
        const ds = ss.vectors2[Ys];
        Bs.setVector2(Ys, {
          x: ds[0],
          y: ds[1]
        })
      }
      for (Ys in ss.vectors3) {
        const ds = ss.vectors3[Ys];
        Bs.setVector3(Ys, {
          x: ds[0],
          y: ds[1],
          z: ds[2]
        })
      }
      for (Ys in ss.vectors4) {
        const ds = ss.vectors4[Ys];
        Bs.setVector4(Ys, {
          x: ds[0],
          y: ds[1],
          z: ds[2],
          w: ds[3]
        })
      }
      for (Ys in ss.quaternions) Bs.setQuaternion(Ys, Gs.f.FromArray(ss.quaternions[Ys]));
      for (Ys in ss.matrices) Bs.setMatrix(Ys, Gs.d.FromArray(ss.matrices[Ys]));
      const rs = Bs;
      for (Ys in ss.matrixArray) rs._matrixArrays[Ys] = new Float32Array(ss.matrixArray[Ys]);
      for (Ys in ss.matrices3x3) Bs.setMatrix3x3(Ys, ss.matrices3x3[Ys]);
      for (Ys in ss.matrices2x2) Bs.setMatrix2x2(Ys, ss.matrices2x2[Ys]);
      for (Ys in ss.vectors2Arrays) Bs.setArray2(Ys, ss.vectors2Arrays[Ys]);
      for (Ys in ss.vectors3Arrays) Bs.setArray3(Ys, ss.vectors3Arrays[Ys]);
      for (Ys in ss.vectors4Arrays) Bs.setArray4(Ys, ss.vectors4Arrays[Ys]);
      for (Ys in ss.quaternionsArrays) Bs.setArray4(Ys, ss.quaternionsArrays[Ys]);
      return Bs
    }
    async function ps(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
      return await new Promise(((Bs, Gs) => {
        const Ys = new Es.e;
        Ys.addEventListener("readystatechange", (() => {
          if (4 == Ys.readyState)
            if (200 == Ys.status) {
              const ds = Os(JSON.parse(Ys.responseText), xs || Ns.c.LastCreatedScene, fs);
              ss && (ds.name = ss), Bs(ds)
            } else Gs("Unable to load the ShaderMaterial")
        })), Ys.open("GET", ds), Ys.send()
      }))
    }
    async function us(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const fs = this?.SnippetUrl ?? is.SnippetUrl;
      return await new Promise(((Bs, Gs) => {
        const Ys = new Es.e;
        Ys.addEventListener("readystatechange", (() => {
          if (4 == Ys.readyState)
            if (200 == Ys.status) {
              const fs = JSON.parse(JSON.parse(Ys.responseText).jsonPayload),
                Gs = Os(JSON.parse(fs.shaderMaterial), ds || Ns.c.LastCreatedScene, xs);
              Gs.snippetId = ss, Bs(Gs)
            } else Gs("Unable to load the snippet " + ss)
        })), Ys.open("GET", fs + "/" + ss.replace(/#/g, "/")), Ys.send()
      }))
    }
    is.SnippetUrl = "https://snippet.babylonjs.com";
    const gs = us;
    let es = !1;

    function Rs() {
      es || (es = !0, is.Parse = Os, is.ParseFromFileAsync = ps, is.ParseFromSnippetAsync = us, is.CreateFromSnippetAsync = gs, (0, Vs.e)("BABYLON.ShaderMaterial", is))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);