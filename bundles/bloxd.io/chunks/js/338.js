export const id = 338;
export const ids = [338];
export const modules = {
  44976: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ds,
      f: () => gs,
      j: () => Cs,
      n: () => ms,
      o: () => ls,
      p: () => Ms
    });
    var us = Gs(44535),
      ns = Gs(44595),
      cs = Gs(41092),
      Es = Gs(44657),
      Ks = Gs(44985),
      bs = Gs(44854),
      os = Gs(44558),
      Zs = Gs(44852),
      Us = Gs(41116),
      Ps = Gs(44839),
      xs = Gs(44832),
      qs = Gs(44874),
      ks = Gs(41135);
    const Qs = {
      effect: null,
      subMesh: null
    };
    class Ms extends Zs.d {
      constructor(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(ss, ws, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new cs.d, this._cachedWorldViewProjectionMatrix = new cs.d, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = Gs, this._options = {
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
          ...us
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
      setTexture(ss, ws) {
        return -1 === this._options.samplers.indexOf(ss) && this._options.samplers.push(ss), this._textures[ss] = ws, this
      }
      setInternalTexture(ss, ws) {
        return -1 === this._options.samplers.indexOf(ss) && this._options.samplers.push(ss), this._internalTextures[ss] = ws, this
      }
      removeTexture(ss) {
        delete this._textures[ss]
      }
      setTextureArray(ss, ws) {
        return -1 === this._options.samplers.indexOf(ss) && this._options.samplers.push(ss), this._checkUniform(ss), this._textureArrays[ss] = ws, this
      }
      setExternalTexture(ss, ws) {
        return -1 === this._options.externalTextures.indexOf(ss) && this._options.externalTextures.push(ss), this._externalTextures[ss] = ws, this
      }
      setFloat(ss, ws) {
        return this._checkUniform(ss), this._floats[ss] = ws, this
      }
      setInt(ss, ws) {
        return this._checkUniform(ss), this._ints[ss] = ws, this
      }
      setUInt(ss, ws) {
        return this._checkUniform(ss), this._uints[ss] = ws, this
      }
      setFloats(ss, ws) {
        return this._checkUniform(ss), this._floatsArrays[ss] = ws, this
      }
      setColor3(ss, ws) {
        return this._checkUniform(ss), this._colors3[ss] = ws, this
      }
      setColor3Array(ss, ws) {
        return this._checkUniform(ss), this._colors3Arrays[ss] = ws.reduce(((ss, ws) => (ss.push(ws.r, ws.g, ws.b), ss)), []), this
      }
      setColor4(ss, ws) {
        return this._checkUniform(ss), this._colors4[ss] = ws, this
      }
      setColor4Array(ss, ws) {
        return this._checkUniform(ss), this._colors4Arrays[ss] = ws.reduce(((ss, ws) => (ss.push(ws.r, ws.g, ws.b, ws.a), ss)), []), this
      }
      setVector2(ss, ws) {
        return this._checkUniform(ss), this._vectors2[ss] = ws, this
      }
      setVector3(ss, ws) {
        return this._checkUniform(ss), this._vectors3[ss] = ws, this
      }
      setVector4(ss, ws) {
        return this._checkUniform(ss), this._vectors4[ss] = ws, this
      }
      setQuaternion(ss, ws) {
        return this._checkUniform(ss), this._quaternions[ss] = ws, this
      }
      setQuaternionArray(ss, ws) {
        return this._checkUniform(ss), this._quaternionsArrays[ss] = ws.reduce(((ss, ws) => (ws.toArray(ss, ss.length), ss)), []), this
      }
      setMatrix(ss, ws) {
        return this._checkUniform(ss), this._matrices[ss] = ws, this
      }
      setMatrices(ss, ws) {
        this._checkUniform(ss);
        const Gs = new Float32Array(16 * ws.length);
        for (let us = 0; us < ws.length; us++) {
          ws[us].copyToArray(Gs, 16 * us)
        }
        return this._matrixArrays[ss] = Gs, this
      }
      setMatrix3x3(ss, ws) {
        return this._checkUniform(ss), this._matrices3x3[ss] = ws, this
      }
      setMatrix2x2(ss, ws) {
        return this._checkUniform(ss), this._matrices2x2[ss] = ws, this
      }
      setArray2(ss, ws) {
        return this._checkUniform(ss), this._vectors2Arrays[ss] = ws, this
      }
      setArray3(ss, ws) {
        return this._checkUniform(ss), this._vectors3Arrays[ss] = ws, this
      }
      setArray4(ss, ws) {
        return this._checkUniform(ss), this._vectors4Arrays[ss] = ws, this
      }
      setUniformBuffer(ss, ws) {
        return -1 === this._options.uniformBuffers.indexOf(ss) && this._options.uniformBuffers.push(ss), this._uniformBuffers[ss] = ws, this
      }
      setTextureSampler(ss, ws) {
        return -1 === this._options.samplerObjects.indexOf(ss) && this._options.samplerObjects.push(ss), this._textureSamplers[ss] = ws, this
      }
      setStorageBuffer(ss, ws) {
        return -1 === this._options.storageBuffers.indexOf(ss) && this._options.storageBuffers.push(ss), this._storageBuffers[ss] = ws, this
      }
      setDefine(ss, ws) {
        const Gs = ss.trimEnd() + " ",
          us = this.options.defines.findIndex((ws => ws === ss || ws.startsWith(Gs)));
        return us >= 0 && this.options.defines.splice(us, 1), ("boolean" !== typeof ws || ws) && this.options.defines.push(Gs + ws), this
      }
      isReadyForSubMesh(ss, ws, Gs) {
        return this.isReady(ss, Gs, ws)
      }
      isReady(ss, ws, Gs) {
        const us = Gs && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const ss = us ? Gs._drawWrapper : this._drawWrapper;
          if (ss.effect && ss._wasPreviouslyReady && ss._wasPreviouslyUsingInstances === ws) return !0
        }
        const cs = this.RY(),
          Ks = cs.NP(),
          os = [],
          Zs = [];
        let Us = null,
          ks = this._shaderPath,
          Ms = this._options.uniforms,
          ls = this._options.uniformBuffers,
          Cs = this._options.samplers;
        Ks.getCaps().multiview && cs.activeCamera && cs.activeCamera.outputRenderTarget && cs.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, os.push("#define MULTIVIEW"), -1 !== Ms.indexOf("viewProjection") && -1 === Ms.indexOf("viewProjectionR") && Ms.push("viewProjectionR"));
        for (let ns = 0; ns < this._options.defines.length; ns++) {
          const ss = 0 === this._options.defines[ns].indexOf("#define") ? this._options.defines[ns] : `#define ${this._options.defines[ns]}`;
          os.push(ss)
        }
        for (let ns = 0; ns < this._options.attributes.length; ns++) Zs.push(this._options.attributes[ns]);
        if (ss && ss.isVerticesDataPresent(Es.h.ColorKind) && (-1 === Zs.indexOf(Es.h.ColorKind) && Zs.push(Es.h.ColorKind), os.push("#define VERTEXCOLOR")), ws && (os.push("#define INSTANCES"), (0, xs.hb)(Zs, this._materialHelperNeedsPreviousMatrices), ss?.hasThinInstances && (os.push("#define THIN_INSTANCES"), ss && ss.isVerticesDataPresent(Es.h.ColorInstanceKind) && (Zs.push(Es.h.ColorInstanceKind), os.push("#define INSTANCESCOLOR")))), ss && ss.useBones && ss.computeBonesUsingShaders && ss.skeleton) {
          Zs.push(Es.h.MatricesIndicesKind), Zs.push(Es.h.MatricesWeightsKind), ss.numBoneInfluencers > 4 && (Zs.push(Es.h.MatricesIndicesExtraKind), Zs.push(Es.h.MatricesWeightsExtraKind));
          const ws = ss.skeleton;
          os.push("#define NUM_BONE_INFLUENCERS " + ss.numBoneInfluencers), Us = new bs.b, Us.addCPUSkinningFallback(0, ss), ws.isUsingTextureForMatrices ? (os.push("#define BONETEXTURE"), -1 === Ms.indexOf("boneTextureInfo") && Ms.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (os.push("#define BonesPerMesh " + (ws.bones.length + 1)), -1 === Ms.indexOf("mBones") && Ms.push("mBones"))
        } else os.push("#define NUM_BONE_INFLUENCERS 0");
        let ms = 0;
        const gs = ss ? ss.morphTargetManager : null;
        if (gs) {
          const ws = -1 !== os.indexOf("#define UV1"),
            Gs = -1 !== os.indexOf("#define UV2"),
            us = -1 !== os.indexOf("#define TANGENT"),
            ns = -1 !== os.indexOf("#define NORMAL"),
            cs = -1 !== os.indexOf("#define VERTEXCOLOR");
          ms = (0, xs.H)(gs, os, Zs, ss, !0, ns, us, ws, Gs, cs), gs.isUsingTextureForTargets && (-1 === Ms.indexOf("morphTargetTextureIndices") && Ms.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), ms > 0 && (Ms = Ms.slice(), Ms.push("morphTargetInfluences"), Ms.push("morphTargetCount"), Ms.push("morphTargetTextureInfo"), Ms.push("morphTargetTextureIndices"))
        } else os.push("#define NUM_MORPH_INFLUENCERS 0");
        if (ss) {
          const Gs = ss.bakedVertexAnimationManager;
          Gs && Gs.isEnabled && (os.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === Ms.indexOf("bakedVertexAnimationSettings") && Ms.push("bakedVertexAnimationSettings"), -1 === Ms.indexOf("bakedVertexAnimationTextureSizeInverted") && Ms.push("bakedVertexAnimationTextureSizeInverted"), -1 === Ms.indexOf("bakedVertexAnimationTime") && Ms.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), ws && Zs.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const ns in this._textures)
          if (!this._textures[ns].isReady()) return !1;
        for (const ns in this._internalTextures)
          if (!this._internalTextures[ns].isReady) return !1;
        ss && this.needAlphaTestingForMesh(ss) && os.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, Ps.d)(Ms), (0, Ps.o)(this, cs, os)), cs.fogEnabled && ss?.applyFog && cs.fogMode !== ns.c.FOGMODE_NONE && (os.push("#define FOG"), -1 === Ms.indexOf("view") && Ms.push("view"), -1 === Ms.indexOf("vFogInfos") && Ms.push("vFogInfos"), -1 === Ms.indexOf("vFogColor") && Ms.push("vFogColor")), this._useLogarithmicDepth && (os.push("#define LOGARITHMICDEPTH"), -1 === Ms.indexOf("logarithmicDepthConstant") && Ms.push("logarithmicDepthConstant"));
        const rs = Gs ? Gs.getRenderingMesh() : ss;
        if (rs && this.useVertexPulling) {
          const ss = rs.geometry;
          ss && (this._vertexPullingMetadata = (0, qs.g)(ss), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ss, ws) => {
            Ms.push(`vp_${ws}_info`)
          }))), os.push("#define USE_VERTEX_PULLING");
          const ws = rs.geometry?.getIndexBuffer();
          ws && !rs.isUnIndexed && (os.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), ws.is32Bits && os.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (Ms = Ms.slice(), ls = ls.slice(), Cs = Cs.slice(), ks = this.customShaderNameResolve(this.name, Ms, ls, Cs, os, Zs));
        const Ds = us ? Gs._getDrawWrapper(void 0, !0) : this._drawWrapper,
          ys = Ds?.effect ?? null,
          Fs = Ds?.defines ?? null,
          zs = os.join("\n");
        let Os = ys;
        return Fs !== zs && (Os = Ks.createEffect(ks, {
          attributes: Zs,
          uniformsNames: Ms,
          uniformBuffersNames: ls,
          samplers: Cs,
          defines: zs,
          fallbacks: Us,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: ms
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, Ks), us ? Gs.setEffect(Os, zs, this._materialContext) : Ds && Ds.setEffect(Os, zs), this._onEffectCreatedObservable && (Qs.effect = Os, Qs.subMesh = Gs ?? ss?.JI[0] ?? null, this._onEffectCreatedObservable.notifyObservers(Qs))), Ds._wasPreviouslyUsingInstances = !!ws, !!Os?.isReady() && (ys !== Os && cs.resetCachedMaterial(), Ds._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(ss, ws) {
        const Gs = ws ?? this.getEffect();
        if (!Gs) return;
        const us = this._options.uniforms; - 1 !== us.indexOf("world") && Gs.setMatrix("world", ss);
        const ns = this.RY(); - 1 !== us.indexOf("worldView") && (ss.multiplyToRef(ns.getViewMatrix(), this._cachedWorldViewMatrix), Gs.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== us.indexOf("worldViewProjection") && (ss.multiplyToRef(ns.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), Gs.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== us.indexOf("view") && Gs.setMatrix("view", ns.getViewMatrix())
      }
      bindForSubMesh(ss, ws, Gs) {
        this.bind(ss, ws, Gs._drawWrapperOverride?.effect, Gs)
      }
      bind(ss, ws, Gs, us) {
        const ns = us && this._storeEffectOnSubMeshes,
          cs = Gs ?? (ns ? us.effect : this.getEffect());
        if (!cs) return;
        const Es = this.RY();
        this._activeEffect = cs, this.bindOnlyWorldMatrix(ss, Gs);
        const Ks = this._options.uniformBuffers;
        let bs = !1;
        if (cs && Ks && Ks.length > 0 && Es.NP().supportsUniformBuffers)
          for (let Zs = 0; Zs < Ks.length; ++Zs) {
            switch (Ks[Zs]) {
              case "Mesh":
                ws && (ws.getMeshUniformBuffer().bindToEffect(cs, "Mesh"), ws.transferToEffect(ss));
                break;
              case "Scene":
                (0, xs.r)(cs, Es.getSceneUniformBuffer()), Es.finalizeSceneUbo(), bs = !0
            }
          }
        const os = ws && ns ? this._mustRebind(Es, cs, us, ws.visibility) : Es.getCachedMaterial() !== this;
        if (cs && os) {
          let ss;
          for (ss in bs || -1 === this._options.uniforms.indexOf("view") || cs.setMatrix("view", Es.getViewMatrix()), bs || -1 === this._options.uniforms.indexOf("projection") || cs.setMatrix("projection", Es.getProjectionMatrix()), bs || -1 === this._options.uniforms.indexOf("viewProjection") || (cs.setMatrix("viewProjection", Es.getTransformMatrix()), this._multiview && cs.setMatrix("viewProjectionR", Es._transformMatrixR)), Es.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && cs.setVector3("cameraPosition", Es.activeCamera.globalPosition), (0, xs.g)(ws, cs), (0, Ps.h)(cs, this, Es), this._vertexPullingMetadata && (0, qs.c)(cs, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, xs.o)(ns ? us.materialDefines : cs.defines, cs, Es), ws && (0, xs.h)(Es, ws, cs), this._textures) cs.setTexture(ss, this._textures[ss]);
          for (ss in this._internalTextures) cs._bindTexture(ss, this._internalTextures[ss]);
          for (ss in this._textureArrays) cs.setTextureArray(ss, this._textureArrays[ss]);
          for (ss in this._ints) cs.setInt(ss, this._ints[ss]);
          for (ss in this._uints) cs.setUInt(ss, this._uints[ss]);
          for (ss in this._floats) cs.setFloat(ss, this._floats[ss]);
          for (ss in this._floatsArrays) cs.setArray(ss, this._floatsArrays[ss]);
          for (ss in this._colors3) cs.setColor3(ss, this._colors3[ss]);
          for (ss in this._colors3Arrays) cs.setArray3(ss, this._colors3Arrays[ss]);
          for (ss in this._colors4) {
            const ws = this._colors4[ss];
            cs.setFloat4(ss, ws.r, ws.g, ws.b, ws.a)
          }
          for (ss in this._colors4Arrays) cs.setArray4(ss, this._colors4Arrays[ss]);
          for (ss in this._vectors2) cs.setVector2(ss, this._vectors2[ss]);
          for (ss in this._vectors3) cs.setVector3(ss, this._vectors3[ss]);
          for (ss in this._vectors4) cs.setVector4(ss, this._vectors4[ss]);
          for (ss in this._quaternions) cs.setQuaternion(ss, this._quaternions[ss]);
          for (ss in this._matrices) cs.setMatrix(ss, this._matrices[ss]);
          for (ss in this._matrixArrays) cs.setMatrices(ss, this._matrixArrays[ss]);
          for (ss in this._matrices3x3) cs.setMatrix3x3(ss, this._matrices3x3[ss]);
          for (ss in this._matrices2x2) cs.setMatrix2x2(ss, this._matrices2x2[ss]);
          for (ss in this._vectors2Arrays) cs.setArray2(ss, this._vectors2Arrays[ss]);
          for (ss in this._vectors3Arrays) cs.setArray3(ss, this._vectors3Arrays[ss]);
          for (ss in this._vectors4Arrays) cs.setArray4(ss, this._vectors4Arrays[ss]);
          for (ss in this._quaternionsArrays) cs.setArray4(ss, this._quaternionsArrays[ss]);
          for (ss in this._uniformBuffers) {
            const ws = this._uniformBuffers[ss].getBuffer();
            ws && cs.bindUniformBuffer(ws, ss)
          }
          const Gs = Es.NP(),
            Ks = Gs.setExternalTexture;
          if (Ks)
            for (ss in this._externalTextures) Ks.call(Gs, ss, this._externalTextures[ss]);
          const os = Gs.setTextureSampler;
          if (os)
            for (ss in this._textureSamplers) os.call(Gs, ss, this._textureSamplers[ss]);
          const Zs = Gs.setStorageBuffer;
          if (Zs)
            for (ss in this._storageBuffers) Zs.call(Gs, ss, this._storageBuffers[ss])
        }
        if (cs && ws && (os || !this.isFrozen)) {
          (0, xs.p)(ws, cs), ws.morphTargetManager && ws.morphTargetManager.isUsingTextureForTargets && ws.morphTargetManager._bind(cs);
          const ss = ws.bakedVertexAnimationManager;
          if (ss && ss.isEnabled) {
            const ss = ns ? us._drawWrapper : this._drawWrapper;
            ws.bakedVertexAnimationManager?.bind(cs, !!ss._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(ws, cs, us)
      }
      getActiveTextures() {
        const ss = super.getActiveTextures();
        for (const ws in this._textures) ss.push(this._textures[ws]);
        for (const ws in this._textureArrays) {
          const Gs = this._textureArrays[ws];
          for (let ws = 0; ws < Gs.length; ws++) ss.push(Gs[ws])
        }
        return ss
      }
      hasTexture(ss) {
        if (super.hasTexture(ss)) return !0;
        for (const Gs in this._textures)
          if (this._textures[Gs] === ss) return !0;
        const ws = ss.getInternalTexture();
        for (const Gs in this._internalTextures)
          if (this._internalTextures[Gs] === ws) return !0;
        for (const Gs in this._textureArrays) {
          const ws = this._textureArrays[Gs];
          for (let Gs = 0; Gs < ws.length; Gs++)
            if (ws[Gs] === ss) return !0
        }
        return !1
      }
      clone(ss) {
        const ws = us.b.Clone((() => new Ms(ss, this.RY(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        ws.name = ss, ws.id = ss, "object" === typeof ws._shaderPath && (ws._shaderPath = {
          ...ws._shaderPath
        }), this._options = {
          ...this._options
        };
        const Gs = Object.keys(this._options);
        for (const us of Gs) {
          const ss = this._options[us];
          Array.isArray(ss) && (this._options[us] = ss.slice(0))
        }
        this.stencil.copyTo(ws.stencil);
        for (const us in this._textures) ws.setTexture(us, this._textures[us]);
        for (const us in this._internalTextures) ws.setInternalTexture(us, this._internalTextures[us]);
        for (const us in this._textureArrays) ws.setTextureArray(us, this._textureArrays[us]);
        for (const us in this._externalTextures) ws.setExternalTexture(us, this._externalTextures[us]);
        for (const us in this._ints) ws.setInt(us, this._ints[us]);
        for (const us in this._uints) ws.setUInt(us, this._uints[us]);
        for (const us in this._floats) ws.setFloat(us, this._floats[us]);
        for (const us in this._floatsArrays) ws.setFloats(us, this._floatsArrays[us]);
        for (const us in this._colors3) ws.setColor3(us, this._colors3[us]);
        for (const us in this._colors3Arrays) ws._colors3Arrays[us] = this._colors3Arrays[us];
        for (const us in this._colors4) ws.setColor4(us, this._colors4[us]);
        for (const us in this._colors4Arrays) ws._colors4Arrays[us] = this._colors4Arrays[us];
        for (const us in this._vectors2) ws.setVector2(us, this._vectors2[us]);
        for (const us in this._vectors3) ws.setVector3(us, this._vectors3[us]);
        for (const us in this._vectors4) ws.setVector4(us, this._vectors4[us]);
        for (const us in this._quaternions) ws.setQuaternion(us, this._quaternions[us]);
        for (const us in this._quaternionsArrays) ws._quaternionsArrays[us] = this._quaternionsArrays[us];
        for (const us in this._matrices) ws.setMatrix(us, this._matrices[us]);
        for (const us in this._matrixArrays) ws._matrixArrays[us] = this._matrixArrays[us].slice();
        for (const us in this._matrices3x3) ws.setMatrix3x3(us, this._matrices3x3[us]);
        for (const us in this._matrices2x2) ws.setMatrix2x2(us, this._matrices2x2[us]);
        for (const us in this._vectors2Arrays) ws.setArray2(us, this._vectors2Arrays[us]);
        for (const us in this._vectors3Arrays) ws.setArray3(us, this._vectors3Arrays[us]);
        for (const us in this._vectors4Arrays) ws.setArray4(us, this._vectors4Arrays[us]);
        for (const us in this._uniformBuffers) ws.setUniformBuffer(us, this._uniformBuffers[us]);
        for (const us in this._textureSamplers) ws.setTextureSampler(us, this._textureSamplers[us]);
        for (const us in this._storageBuffers) ws.setStorageBuffer(us, this._storageBuffers[us]);
        return ws
      }
      dispose(ss, ws, Gs) {
        if (ws) {
          let ss;
          for (ss in this._textures) this._textures[ss].dispose();
          for (ss in this._internalTextures) this._internalTextures[ss].dispose();
          for (ss in this._textureArrays) {
            const ws = this._textureArrays[ss];
            for (let ss = 0; ss < ws.length; ss++) ws[ss].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(ss, ws, Gs)
      }
      serialize() {
        const ss = us.b.Serialize(this);
        let ws;
        for (ws in ss.customType = "BABYLON.ShaderMaterial", ss.uniqueId = this.uniqueId, ss.options = this._options, ss.shaderPath = this._shaderPath, ss.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, ss.stencil = this.stencil.serialize(), ss.textures = {}, this._textures) ss.textures[ws] = this._textures[ws].serialize();
        for (ws in ss.textureArrays = {}, this._textureArrays) {
          ss.textureArrays[ws] = [];
          const Gs = this._textureArrays[ws];
          for (let us = 0; us < Gs.length; us++) ss.textureArrays[ws].push(Gs[us].serialize())
        }
        for (ws in ss.ints = {}, this._ints) ss.ints[ws] = this._ints[ws];
        for (ws in ss.uints = {}, this._uints) ss.uints[ws] = this._uints[ws];
        for (ws in ss.floats = {}, this._floats) ss.floats[ws] = this._floats[ws];
        for (ws in ss.floatsArrays = {}, this._floatsArrays) ss.floatsArrays[ws] = this._floatsArrays[ws];
        for (ws in ss.colors3 = {}, this._colors3) {
          const Gs = this._colors3[ws];
          ss.colors3[ws] = [Gs.r, Gs.g, Gs.b]
        }
        for (ws in ss.colors3Arrays = {}, this._colors3Arrays) ss.colors3Arrays[ws] = this._colors3Arrays[ws];
        for (ws in ss.colors4 = {}, this._colors4) {
          const Gs = this._colors4[ws];
          ss.colors4[ws] = [Gs.r, Gs.g, Gs.b, Gs.a]
        }
        for (ws in ss.colors4Arrays = {}, this._colors4Arrays) ss.colors4Arrays[ws] = this._colors4Arrays[ws];
        for (ws in ss.vectors2 = {}, this._vectors2) {
          const Gs = this._vectors2[ws];
          ss.vectors2[ws] = [Gs.x, Gs.y]
        }
        for (ws in ss.vectors3 = {}, this._vectors3) {
          const Gs = this._vectors3[ws];
          ss.vectors3[ws] = [Gs.x, Gs.y, Gs.z]
        }
        for (ws in ss.vectors4 = {}, this._vectors4) {
          const Gs = this._vectors4[ws];
          ss.vectors4[ws] = [Gs.x, Gs.y, Gs.z, Gs.w]
        }
        for (ws in ss.quaternions = {}, this._quaternions) ss.quaternions[ws] = this._quaternions[ws].MJs();
        for (ws in ss.matrices = {}, this._matrices) ss.matrices[ws] = this._matrices[ws].MJs();
        for (ws in ss.matrixArray = {}, this._matrixArrays) ss.matrixArray[ws] = this._matrixArrays[ws];
        for (ws in ss.matrices3x3 = {}, this._matrices3x3) ss.matrices3x3[ws] = this._matrices3x3[ws];
        for (ws in ss.matrices2x2 = {}, this._matrices2x2) ss.matrices2x2[ws] = this._matrices2x2[ws];
        for (ws in ss.vectors2Arrays = {}, this._vectors2Arrays) ss.vectors2Arrays[ws] = this._vectors2Arrays[ws];
        for (ws in ss.vectors3Arrays = {}, this._vectors3Arrays) ss.vectors3Arrays[ws] = this._vectors3Arrays[ws];
        for (ws in ss.vectors4Arrays = {}, this._vectors4Arrays) ss.vectors4Arrays[ws] = this._vectors4Arrays[ws];
        for (ws in ss.quaternionsArrays = {}, this._quaternionsArrays) ss.quaternionsArrays[ws] = this._quaternionsArrays[ws];
        return ss
      }
    }

    function ls(ss, ws, Gs) {
      const ns = us.b.Parse((() => new Ms(ss.name, ws, ss.shaderPath, ss.options, ss.storeEffectOnSubMeshes)), ss, ws, Gs);
      let Es;
      for (Es in ss.stencil && ns.stencil.parse(ss.stencil, ws, Gs), ss.textures) ns.setTexture(Es, Ks.d.Parse(ss.textures[Es], ws, Gs));
      for (Es in ss.textureArrays) {
        const us = ss.textureArrays[Es],
          cs = [];
        for (let ss = 0; ss < us.length; ss++) cs.push(Ks.d.Parse(us[ss], ws, Gs));
        ns.setTextureArray(Es, cs)
      }
      for (Es in ss.ints) ns.setInt(Es, ss.ints[Es]);
      for (Es in ss.uints) ns.setUInt(Es, ss.uints[Es]);
      for (Es in ss.floats) ns.setFloat(Es, ss.floats[Es]);
      for (Es in ss.floatsArrays) ns.setFloats(Es, ss.floatsArrays[Es]);
      for (Es in ss.colors3) {
        const ws = ss.colors3[Es];
        ns.setColor3(Es, {
          r: ws[0],
          g: ws[1],
          b: ws[2]
        })
      }
      for (Es in ss.colors3Arrays) {
        const ws = ss.colors3Arrays[Es].reduce(((ss, ws, Gs) => (Gs % 3 === 0 ? ss.push([ws]) : ss[ss.length - 1].push(ws), ss)), []).map((ss => ({
          r: ss[0],
          g: ss[1],
          b: ss[2]
        })));
        ns.setColor3Array(Es, ws)
      }
      for (Es in ss.colors4) {
        const ws = ss.colors4[Es];
        ns.setColor4(Es, {
          r: ws[0],
          g: ws[1],
          b: ws[2],
          a: ws[3]
        })
      }
      for (Es in ss.colors4Arrays) {
        const ws = ss.colors4Arrays[Es].reduce(((ss, ws, Gs) => (Gs % 4 === 0 ? ss.push([ws]) : ss[ss.length - 1].push(ws), ss)), []).map((ss => ({
          r: ss[0],
          g: ss[1],
          b: ss[2],
          a: ss[3]
        })));
        ns.setColor4Array(Es, ws)
      }
      for (Es in ss.vectors2) {
        const ws = ss.vectors2[Es];
        ns.setVector2(Es, {
          x: ws[0],
          y: ws[1]
        })
      }
      for (Es in ss.vectors3) {
        const ws = ss.vectors3[Es];
        ns.setVector3(Es, {
          x: ws[0],
          y: ws[1],
          z: ws[2]
        })
      }
      for (Es in ss.vectors4) {
        const ws = ss.vectors4[Es];
        ns.setVector4(Es, {
          x: ws[0],
          y: ws[1],
          z: ws[2],
          w: ws[3]
        })
      }
      for (Es in ss.quaternions) ns.setQuaternion(Es, cs.g.FromArray(ss.quaternions[Es]));
      for (Es in ss.matrices) ns.setMatrix(Es, cs.d.FromArray(ss.matrices[Es]));
      const bs = ns;
      for (Es in ss.matrixArray) bs._matrixArrays[Es] = new Float32Array(ss.matrixArray[Es]);
      for (Es in ss.matrices3x3) ns.setMatrix3x3(Es, ss.matrices3x3[Es]);
      for (Es in ss.matrices2x2) ns.setMatrix2x2(Es, ss.matrices2x2[Es]);
      for (Es in ss.vectors2Arrays) ns.setArray2(Es, ss.vectors2Arrays[Es]);
      for (Es in ss.vectors3Arrays) ns.setArray3(Es, ss.vectors3Arrays[Es]);
      for (Es in ss.vectors4Arrays) ns.setArray4(Es, ss.vectors4Arrays[Es]);
      for (Es in ss.quaternionsArrays) ns.setArray4(Es, ss.quaternionsArrays[Es]);
      return ns
    }
    async function Cs(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
      return await new Promise(((ns, cs) => {
        const Es = new os.e;
        Es.addEventListener("readystatechange", (() => {
          if (4 == Es.readyState)
            if (200 == Es.status) {
              const ws = ls(JSON.parse(Es.responseText), Gs || Us.c.LastCreatedScene, us);
              ss && (ws.name = ss), ns(ws)
            } else cs("Unable to load the ShaderMaterial")
        })), Es.open("GET", ws), Es.send()
      }))
    }
    async function ms(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const us = this?.SnippetUrl ?? Ms.SnippetUrl;
      return await new Promise(((ns, cs) => {
        const Es = new os.e;
        Es.addEventListener("readystatechange", (() => {
          if (4 == Es.readyState)
            if (200 == Es.status) {
              const us = JSON.parse(JSON.parse(Es.responseText).jsonPayload),
                cs = ls(JSON.parse(us.shaderMaterial), ws || Us.c.LastCreatedScene, Gs);
              cs.snippetId = ss, ns(cs)
            } else cs("Unable to load the snippet " + ss)
        })), Es.open("GET", us + "/" + ss.replace(/#/g, "/")), Es.send()
      }))
    }
    Ms.SnippetUrl = "https://snippet.babylonjs.com";
    const gs = ms;
    let rs = !1;

    function Ds() {
      rs || (rs = !0, Ms.Parse = ls, Ms.ParseFromFileAsync = Cs, Ms.ParseFromSnippetAsync = ms, Ms.CreateFromSnippetAsync = gs, (0, ks.c)("BABYLON.ShaderMaterial", Ms))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);