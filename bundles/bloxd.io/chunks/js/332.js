export const id = 332;
export const ids = [332];
export const modules = {
  44663: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => zb,
      f: () => sb,
      h: () => lb,
      j: () => Nb,
      k: () => ab,
      n: () => ib
    });
    var Yb = Qb(44202),
      Vb = Qb(44283),
      Hb = Qb(40628),
      Sb = Qb(44337),
      rb = Qb(44671),
      fb = Qb(44547),
      mb = Qb(44234),
      Ab = Qb(44542),
      Fb = Qb(40647),
      wb = Qb(44534),
      Xb = Qb(44526),
      Gb = Qb(44563),
      Tb = Qb(40674);
    const kb = {
      effect: null,
      subMesh: null
    };
    class ib extends Ab.d {
      constructor(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(bb, Lb, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new Hb.c, this._cachedWorldViewProjectionMatrix = new Hb.c, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = Qb, this._options = {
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
          ...Yb
        }
      }
      get shaderPath() {
        return this._shaderPath
      }
      set shaderPath(bb) {
        this._shaderPath = bb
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
      _checkUniform(bb) {
        -1 === this._options.uniforms.indexOf(bb) && this._options.uniforms.push(bb)
      }
      setTexture(bb, Lb) {
        return -1 === this._options.samplers.indexOf(bb) && this._options.samplers.push(bb), this._textures[bb] = Lb, this
      }
      setInternalTexture(bb, Lb) {
        return -1 === this._options.samplers.indexOf(bb) && this._options.samplers.push(bb), this._internalTextures[bb] = Lb, this
      }
      removeTexture(bb) {
        delete this._textures[bb]
      }
      setTextureArray(bb, Lb) {
        return -1 === this._options.samplers.indexOf(bb) && this._options.samplers.push(bb), this._checkUniform(bb), this._textureArrays[bb] = Lb, this
      }
      setExternalTexture(bb, Lb) {
        return -1 === this._options.externalTextures.indexOf(bb) && this._options.externalTextures.push(bb), this._externalTextures[bb] = Lb, this
      }
      setFloat(bb, Lb) {
        return this._checkUniform(bb), this._floats[bb] = Lb, this
      }
      setInt(bb, Lb) {
        return this._checkUniform(bb), this._ints[bb] = Lb, this
      }
      setUInt(bb, Lb) {
        return this._checkUniform(bb), this._uints[bb] = Lb, this
      }
      setFloats(bb, Lb) {
        return this._checkUniform(bb), this._floatsArrays[bb] = Lb, this
      }
      setColor3(bb, Lb) {
        return this._checkUniform(bb), this._colors3[bb] = Lb, this
      }
      setColor3Array(bb, Lb) {
        return this._checkUniform(bb), this._colors3Arrays[bb] = Lb.reduce(((bb, Lb) => (bb.push(Lb.r, Lb.g, Lb.b), bb)), []), this
      }
      setColor4(bb, Lb) {
        return this._checkUniform(bb), this._colors4[bb] = Lb, this
      }
      setColor4Array(bb, Lb) {
        return this._checkUniform(bb), this._colors4Arrays[bb] = Lb.reduce(((bb, Lb) => (bb.push(Lb.r, Lb.g, Lb.b, Lb.a), bb)), []), this
      }
      setVector2(bb, Lb) {
        return this._checkUniform(bb), this._vectors2[bb] = Lb, this
      }
      setVector3(bb, Lb) {
        return this._checkUniform(bb), this._vectors3[bb] = Lb, this
      }
      setVector4(bb, Lb) {
        return this._checkUniform(bb), this._vectors4[bb] = Lb, this
      }
      setQuaternion(bb, Lb) {
        return this._checkUniform(bb), this._quaternions[bb] = Lb, this
      }
      setQuaternionArray(bb, Lb) {
        return this._checkUniform(bb), this._quaternionsArrays[bb] = Lb.reduce(((bb, Lb) => (Lb.toArray(bb, bb.length), bb)), []), this
      }
      setMatrix(bb, Lb) {
        return this._checkUniform(bb), this._matrices[bb] = Lb, this
      }
      setMatrices(bb, Lb) {
        this._checkUniform(bb);
        const Qb = new Float32Array(16 * Lb.length);
        for (let Yb = 0; Yb < Lb.length; Yb++) {
          Lb[Yb].copyToArray(Qb, 16 * Yb)
        }
        return this._matrixArrays[bb] = Qb, this
      }
      setMatrix3x3(bb, Lb) {
        return this._checkUniform(bb), this._matrices3x3[bb] = Lb, this
      }
      setMatrix2x2(bb, Lb) {
        return this._checkUniform(bb), this._matrices2x2[bb] = Lb, this
      }
      setArray2(bb, Lb) {
        return this._checkUniform(bb), this._vectors2Arrays[bb] = Lb, this
      }
      setArray3(bb, Lb) {
        return this._checkUniform(bb), this._vectors3Arrays[bb] = Lb, this
      }
      setArray4(bb, Lb) {
        return this._checkUniform(bb), this._vectors4Arrays[bb] = Lb, this
      }
      setUniformBuffer(bb, Lb) {
        return -1 === this._options.uniformBuffers.indexOf(bb) && this._options.uniformBuffers.push(bb), this._uniformBuffers[bb] = Lb, this
      }
      setTextureSampler(bb, Lb) {
        return -1 === this._options.samplerObjects.indexOf(bb) && this._options.samplerObjects.push(bb), this._textureSamplers[bb] = Lb, this
      }
      setStorageBuffer(bb, Lb) {
        return -1 === this._options.storageBuffers.indexOf(bb) && this._options.storageBuffers.push(bb), this._storageBuffers[bb] = Lb, this
      }
      setDefine(bb, Lb) {
        const Qb = bb.trimEnd() + " ",
          Yb = this.options.defines.findIndex((Lb => Lb === bb || Lb.startsWith(Qb)));
        return Yb >= 0 && this.options.defines.splice(Yb, 1), ("boolean" !== typeof Lb || Lb) && this.options.defines.push(Qb + Lb), this
      }
      isReadyForSubMesh(bb, Lb, Qb) {
        return this.isReady(bb, Qb, Lb)
      }
      isReady(bb, Lb, Qb) {
        const Yb = Qb && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const bb = Yb ? Qb._drawWrapper : this._drawWrapper;
          if (bb.effect && bb._wasPreviouslyReady && bb._wasPreviouslyUsingInstances === Lb) return !0
        }
        const Hb = this.N_(),
          rb = Hb.MG(),
          mb = [],
          Ab = [];
        let Fb = null,
          Tb = this._shaderPath,
          ib = this._options.uniforms,
          ab = this._options.uniformBuffers,
          lb = this._options.samplers;
        rb.getCaps().multiview && Hb.activeCamera && Hb.activeCamera.outputRenderTarget && Hb.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, mb.push("#define MULTIVIEW"), -1 !== ib.indexOf("viewProjection") && -1 === ib.indexOf("viewProjectionR") && ib.push("viewProjectionR"));
        for (let Vb = 0; Vb < this._options.defines.length; Vb++) {
          const bb = 0 === this._options.defines[Vb].indexOf("#define") ? this._options.defines[Vb] : `#define ${this._options.defines[Vb]}`;
          mb.push(bb)
        }
        for (let Vb = 0; Vb < this._options.attributes.length; Vb++) Ab.push(this._options.attributes[Vb]);
        if (bb && bb.isVerticesDataPresent(Sb.j.ColorKind) && (-1 === Ab.indexOf(Sb.j.ColorKind) && Ab.push(Sb.j.ColorKind), mb.push("#define VERTEXCOLOR")), Lb && (mb.push("#define INSTANCES"), (0, Xb.zb)(Ab, this._materialHelperNeedsPreviousMatrices), bb?.hasThinInstances && (mb.push("#define THIN_INSTANCES"), bb && bb.isVerticesDataPresent(Sb.j.ColorInstanceKind) && (Ab.push(Sb.j.ColorInstanceKind), mb.push("#define INSTANCESCOLOR")))), bb && bb.useBones && bb.computeBonesUsingShaders && bb.skeleton) {
          Ab.push(Sb.j.MatricesIndicesKind), Ab.push(Sb.j.MatricesWeightsKind), bb.numBoneInfluencers > 4 && (Ab.push(Sb.j.MatricesIndicesExtraKind), Ab.push(Sb.j.MatricesWeightsExtraKind));
          const Lb = bb.skeleton;
          mb.push("#define NUM_BONE_INFLUENCERS " + bb.numBoneInfluencers), Fb = new fb.b, Fb.addCPUSkinningFallback(0, bb), Lb.isUsingTextureForMatrices ? (mb.push("#define BONETEXTURE"), -1 === ib.indexOf("boneTextureInfo") && ib.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (mb.push("#define BonesPerMesh " + (Lb.bones.length + 1)), -1 === ib.indexOf("mBones") && ib.push("mBones"))
        } else mb.push("#define NUM_BONE_INFLUENCERS 0");
        let Nb = 0;
        const sb = bb ? bb.morphTargetManager : null;
        if (sb) {
          const Lb = -1 !== mb.indexOf("#define UV1"),
            Qb = -1 !== mb.indexOf("#define UV2"),
            Yb = -1 !== mb.indexOf("#define TANGENT"),
            Vb = -1 !== mb.indexOf("#define NORMAL"),
            Hb = -1 !== mb.indexOf("#define VERTEXCOLOR");
          Nb = (0, Xb.U)(sb, mb, Ab, bb, !0, Vb, Yb, Lb, Qb, Hb), sb.isUsingTextureForTargets && (-1 === ib.indexOf("morphTargetTextureIndices") && ib.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), Nb > 0 && (ib = ib.slice(), ib.push("morphTargetInfluences"), ib.push("morphTargetCount"), ib.push("morphTargetTextureInfo"), ib.push("morphTargetTextureIndices"))
        } else mb.push("#define NUM_MORPH_INFLUENCERS 0");
        if (bb) {
          const Qb = bb.bakedVertexAnimationManager;
          Qb && Qb.isEnabled && (mb.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === ib.indexOf("bakedVertexAnimationSettings") && ib.push("bakedVertexAnimationSettings"), -1 === ib.indexOf("bakedVertexAnimationTextureSizeInverted") && ib.push("bakedVertexAnimationTextureSizeInverted"), -1 === ib.indexOf("bakedVertexAnimationTime") && ib.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), Lb && Ab.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const Vb in this._textures)
          if (!this._textures[Vb].isReady()) return !1;
        for (const Vb in this._internalTextures)
          if (!this._internalTextures[Vb].isReady) return !1;
        bb && this.needAlphaTestingForMesh(bb) && mb.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, wb.b)(ib), (0, wb.h)(this, Hb, mb)), Hb.fogEnabled && bb?.applyFog && Hb.fogMode !== Vb.g.FOGMODE_NONE && (mb.push("#define FOG"), -1 === ib.indexOf("view") && ib.push("view"), -1 === ib.indexOf("vFogInfos") && ib.push("vFogInfos"), -1 === ib.indexOf("vFogColor") && ib.push("vFogColor")), this._useLogarithmicDepth && (mb.push("#define LOGARITHMICDEPTH"), -1 === ib.indexOf("logarithmicDepthConstant") && ib.push("logarithmicDepthConstant"));
        const xb = Qb ? Qb.getRenderingMesh() : bb;
        if (xb && this.useVertexPulling) {
          const bb = xb.geometry;
          bb && (this._vertexPullingMetadata = (0, Gb.i)(bb), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((bb, Lb) => {
            ib.push(`vp_${Lb}_info`)
          }))), mb.push("#define USE_VERTEX_PULLING");
          const Lb = xb.geometry?.getIndexBuffer();
          Lb && !xb.isUnIndexed && (mb.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), Lb.is32Bits && mb.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (ib = ib.slice(), ab = ab.slice(), lb = lb.slice(), Tb = this.customShaderNameResolve(this.name, ib, ab, lb, mb, Ab));
        const zb = Yb ? Qb._getDrawWrapper(void 0, !0) : this._drawWrapper,
          Pb = zb?.effect ?? null,
          gb = zb?.defines ?? null,
          Jb = mb.join("\n");
        let eb = Pb;
        return gb !== Jb && (eb = rb.createEffect(Tb, {
          attributes: Ab,
          uniformsNames: ib,
          uniformBuffersNames: ab,
          samplers: lb,
          defines: Jb,
          fallbacks: Fb,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: Nb
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, rb), Yb ? Qb.setEffect(eb, Jb, this._materialContext) : zb && zb.setEffect(eb, Jb), this._onEffectCreatedObservable && (kb.effect = eb, kb.subMesh = Qb ?? bb?.bC[0] ?? null, this._onEffectCreatedObservable.notifyObservers(kb))), zb._wasPreviouslyUsingInstances = !!Lb, !!eb?.isReady() && (Pb !== eb && Hb.resetCachedMaterial(), zb._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(bb, Lb) {
        const Qb = Lb ?? this.getEffect();
        if (!Qb) return;
        const Yb = this._options.uniforms; - 1 !== Yb.indexOf("world") && Qb.setMatrix("world", bb);
        const Vb = this.N_(); - 1 !== Yb.indexOf("worldView") && (bb.multiplyToRef(Vb.getViewMatrix(), this._cachedWorldViewMatrix), Qb.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== Yb.indexOf("worldViewProjection") && (bb.multiplyToRef(Vb.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), Qb.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== Yb.indexOf("view") && Qb.setMatrix("view", Vb.getViewMatrix())
      }
      bindForSubMesh(bb, Lb, Qb) {
        this.bind(bb, Lb, Qb._drawWrapperOverride?.effect, Qb)
      }
      bind(bb, Lb, Qb, Yb) {
        const Vb = Yb && this._storeEffectOnSubMeshes,
          Hb = Qb ?? (Vb ? Yb.effect : this.getEffect());
        if (!Hb) return;
        const Sb = this.N_();
        this._activeEffect = Hb, this.bindOnlyWorldMatrix(bb, Qb);
        const rb = this._options.uniformBuffers;
        let fb = !1;
        if (Hb && rb && rb.length > 0 && Sb.MG().supportsUniformBuffers)
          for (let Ab = 0; Ab < rb.length; ++Ab) {
            switch (rb[Ab]) {
              case "Mesh":
                Lb && (Lb.getMeshUniformBuffer().bindToEffect(Hb, "Mesh"), Lb.transferToEffect(bb));
                break;
              case "Scene":
                (0, Xb.x)(Hb, Sb.getSceneUniformBuffer()), Sb.finalizeSceneUbo(), fb = !0
            }
          }
        const mb = Lb && Vb ? this._mustRebind(Sb, Hb, Yb, Lb.visibility) : Sb.getCachedMaterial() !== this;
        if (Hb && mb) {
          let bb;
          for (bb in fb || -1 === this._options.uniforms.indexOf("view") || Hb.setMatrix("view", Sb.getViewMatrix()), fb || -1 === this._options.uniforms.indexOf("projection") || Hb.setMatrix("projection", Sb.getProjectionMatrix()), fb || -1 === this._options.uniforms.indexOf("viewProjection") || (Hb.setMatrix("viewProjection", Sb.getTransformMatrix()), this._multiview && Hb.setMatrix("viewProjectionR", Sb._transformMatrixR)), Sb.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && Hb.setVector3("cameraPosition", Sb.activeCamera.globalPosition), (0, Xb.g)(Lb, Hb), (0, wb.e)(Hb, this, Sb), this._vertexPullingMetadata && (0, Gb.e)(Hb, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, Xb.r)(Vb ? Yb.materialDefines : Hb.defines, Hb, Sb), Lb && (0, Xb.k)(Sb, Lb, Hb), this._textures) Hb.setTexture(bb, this._textures[bb]);
          for (bb in this._internalTextures) Hb._bindTexture(bb, this._internalTextures[bb]);
          for (bb in this._textureArrays) Hb.setTextureArray(bb, this._textureArrays[bb]);
          for (bb in this._ints) Hb.setInt(bb, this._ints[bb]);
          for (bb in this._uints) Hb.setUInt(bb, this._uints[bb]);
          for (bb in this._floats) Hb.setFloat(bb, this._floats[bb]);
          for (bb in this._floatsArrays) Hb.setArray(bb, this._floatsArrays[bb]);
          for (bb in this._colors3) Hb.setColor3(bb, this._colors3[bb]);
          for (bb in this._colors3Arrays) Hb.setArray3(bb, this._colors3Arrays[bb]);
          for (bb in this._colors4) {
            const Lb = this._colors4[bb];
            Hb.setFloat4(bb, Lb.r, Lb.g, Lb.b, Lb.a)
          }
          for (bb in this._colors4Arrays) Hb.setArray4(bb, this._colors4Arrays[bb]);
          for (bb in this._vectors2) Hb.setVector2(bb, this._vectors2[bb]);
          for (bb in this._vectors3) Hb.setVector3(bb, this._vectors3[bb]);
          for (bb in this._vectors4) Hb.setVector4(bb, this._vectors4[bb]);
          for (bb in this._quaternions) Hb.setQuaternion(bb, this._quaternions[bb]);
          for (bb in this._matrices) Hb.setMatrix(bb, this._matrices[bb]);
          for (bb in this._matrixArrays) Hb.setMatrices(bb, this._matrixArrays[bb]);
          for (bb in this._matrices3x3) Hb.setMatrix3x3(bb, this._matrices3x3[bb]);
          for (bb in this._matrices2x2) Hb.setMatrix2x2(bb, this._matrices2x2[bb]);
          for (bb in this._vectors2Arrays) Hb.setArray2(bb, this._vectors2Arrays[bb]);
          for (bb in this._vectors3Arrays) Hb.setArray3(bb, this._vectors3Arrays[bb]);
          for (bb in this._vectors4Arrays) Hb.setArray4(bb, this._vectors4Arrays[bb]);
          for (bb in this._quaternionsArrays) Hb.setArray4(bb, this._quaternionsArrays[bb]);
          for (bb in this._uniformBuffers) {
            const Lb = this._uniformBuffers[bb].getBuffer();
            Lb && Hb.bindUniformBuffer(Lb, bb)
          }
          const Qb = Sb.MG(),
            rb = Qb.setExternalTexture;
          if (rb)
            for (bb in this._externalTextures) rb.call(Qb, bb, this._externalTextures[bb]);
          const mb = Qb.setTextureSampler;
          if (mb)
            for (bb in this._textureSamplers) mb.call(Qb, bb, this._textureSamplers[bb]);
          const Ab = Qb.setStorageBuffer;
          if (Ab)
            for (bb in this._storageBuffers) Ab.call(Qb, bb, this._storageBuffers[bb])
        }
        if (Hb && Lb && (mb || !this.isFrozen)) {
          (0, Xb.u)(Lb, Hb), Lb.morphTargetManager && Lb.morphTargetManager.isUsingTextureForTargets && Lb.morphTargetManager._bind(Hb);
          const bb = Lb.bakedVertexAnimationManager;
          if (bb && bb.isEnabled) {
            const bb = Vb ? Yb._drawWrapper : this._drawWrapper;
            Lb.bakedVertexAnimationManager?.bind(Hb, !!bb._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(Lb, Hb, Yb)
      }
      getActiveTextures() {
        const bb = super.getActiveTextures();
        for (const Lb in this._textures) bb.push(this._textures[Lb]);
        for (const Lb in this._textureArrays) {
          const Qb = this._textureArrays[Lb];
          for (let Lb = 0; Lb < Qb.length; Lb++) bb.push(Qb[Lb])
        }
        return bb
      }
      hasTexture(bb) {
        if (super.hasTexture(bb)) return !0;
        for (const Qb in this._textures)
          if (this._textures[Qb] === bb) return !0;
        const Lb = bb.getInternalTexture();
        for (const Qb in this._internalTextures)
          if (this._internalTextures[Qb] === Lb) return !0;
        for (const Qb in this._textureArrays) {
          const Lb = this._textureArrays[Qb];
          for (let Qb = 0; Qb < Lb.length; Qb++)
            if (Lb[Qb] === bb) return !0
        }
        return !1
      }
      clone(bb) {
        const Lb = Yb.b.Clone((() => new ib(bb, this.N_(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        Lb.name = bb, Lb.id = bb, "object" === typeof Lb._shaderPath && (Lb._shaderPath = {
          ...Lb._shaderPath
        }), this._options = {
          ...this._options
        };
        const Qb = Object.keys(this._options);
        for (const Yb of Qb) {
          const bb = this._options[Yb];
          Array.isArray(bb) && (this._options[Yb] = bb.slice(0))
        }
        this.stencil.copyTo(Lb.stencil);
        for (const Yb in this._textures) Lb.setTexture(Yb, this._textures[Yb]);
        for (const Yb in this._internalTextures) Lb.setInternalTexture(Yb, this._internalTextures[Yb]);
        for (const Yb in this._textureArrays) Lb.setTextureArray(Yb, this._textureArrays[Yb]);
        for (const Yb in this._externalTextures) Lb.setExternalTexture(Yb, this._externalTextures[Yb]);
        for (const Yb in this._ints) Lb.setInt(Yb, this._ints[Yb]);
        for (const Yb in this._uints) Lb.setUInt(Yb, this._uints[Yb]);
        for (const Yb in this._floats) Lb.setFloat(Yb, this._floats[Yb]);
        for (const Yb in this._floatsArrays) Lb.setFloats(Yb, this._floatsArrays[Yb]);
        for (const Yb in this._colors3) Lb.setColor3(Yb, this._colors3[Yb]);
        for (const Yb in this._colors3Arrays) Lb._colors3Arrays[Yb] = this._colors3Arrays[Yb];
        for (const Yb in this._colors4) Lb.setColor4(Yb, this._colors4[Yb]);
        for (const Yb in this._colors4Arrays) Lb._colors4Arrays[Yb] = this._colors4Arrays[Yb];
        for (const Yb in this._vectors2) Lb.setVector2(Yb, this._vectors2[Yb]);
        for (const Yb in this._vectors3) Lb.setVector3(Yb, this._vectors3[Yb]);
        for (const Yb in this._vectors4) Lb.setVector4(Yb, this._vectors4[Yb]);
        for (const Yb in this._quaternions) Lb.setQuaternion(Yb, this._quaternions[Yb]);
        for (const Yb in this._quaternionsArrays) Lb._quaternionsArrays[Yb] = this._quaternionsArrays[Yb];
        for (const Yb in this._matrices) Lb.setMatrix(Yb, this._matrices[Yb]);
        for (const Yb in this._matrixArrays) Lb._matrixArrays[Yb] = this._matrixArrays[Yb].slice();
        for (const Yb in this._matrices3x3) Lb.setMatrix3x3(Yb, this._matrices3x3[Yb]);
        for (const Yb in this._matrices2x2) Lb.setMatrix2x2(Yb, this._matrices2x2[Yb]);
        for (const Yb in this._vectors2Arrays) Lb.setArray2(Yb, this._vectors2Arrays[Yb]);
        for (const Yb in this._vectors3Arrays) Lb.setArray3(Yb, this._vectors3Arrays[Yb]);
        for (const Yb in this._vectors4Arrays) Lb.setArray4(Yb, this._vectors4Arrays[Yb]);
        for (const Yb in this._uniformBuffers) Lb.setUniformBuffer(Yb, this._uniformBuffers[Yb]);
        for (const Yb in this._textureSamplers) Lb.setTextureSampler(Yb, this._textureSamplers[Yb]);
        for (const Yb in this._storageBuffers) Lb.setStorageBuffer(Yb, this._storageBuffers[Yb]);
        return Lb
      }
      dispose(bb, Lb, Qb) {
        if (Lb) {
          let bb;
          for (bb in this._textures) this._textures[bb].dispose();
          for (bb in this._internalTextures) this._internalTextures[bb].dispose();
          for (bb in this._textureArrays) {
            const Lb = this._textureArrays[bb];
            for (let bb = 0; bb < Lb.length; bb++) Lb[bb].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(bb, Lb, Qb)
      }
      serialize() {
        const bb = Yb.b.Serialize(this);
        let Lb;
        for (Lb in bb.customType = "BABYLON.ShaderMaterial", bb.uniqueId = this.uniqueId, bb.options = this._options, bb.shaderPath = this._shaderPath, bb.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, bb.stencil = this.stencil.serialize(), bb.textures = {}, this._textures) bb.textures[Lb] = this._textures[Lb].serialize();
        for (Lb in bb.textureArrays = {}, this._textureArrays) {
          bb.textureArrays[Lb] = [];
          const Qb = this._textureArrays[Lb];
          for (let Yb = 0; Yb < Qb.length; Yb++) bb.textureArrays[Lb].push(Qb[Yb].serialize())
        }
        for (Lb in bb.ints = {}, this._ints) bb.ints[Lb] = this._ints[Lb];
        for (Lb in bb.uints = {}, this._uints) bb.uints[Lb] = this._uints[Lb];
        for (Lb in bb.floats = {}, this._floats) bb.floats[Lb] = this._floats[Lb];
        for (Lb in bb.floatsArrays = {}, this._floatsArrays) bb.floatsArrays[Lb] = this._floatsArrays[Lb];
        for (Lb in bb.colors3 = {}, this._colors3) {
          const Qb = this._colors3[Lb];
          bb.colors3[Lb] = [Qb.r, Qb.g, Qb.b]
        }
        for (Lb in bb.colors3Arrays = {}, this._colors3Arrays) bb.colors3Arrays[Lb] = this._colors3Arrays[Lb];
        for (Lb in bb.colors4 = {}, this._colors4) {
          const Qb = this._colors4[Lb];
          bb.colors4[Lb] = [Qb.r, Qb.g, Qb.b, Qb.a]
        }
        for (Lb in bb.colors4Arrays = {}, this._colors4Arrays) bb.colors4Arrays[Lb] = this._colors4Arrays[Lb];
        for (Lb in bb.vectors2 = {}, this._vectors2) {
          const Qb = this._vectors2[Lb];
          bb.vectors2[Lb] = [Qb.x, Qb.y]
        }
        for (Lb in bb.vectors3 = {}, this._vectors3) {
          const Qb = this._vectors3[Lb];
          bb.vectors3[Lb] = [Qb.x, Qb.y, Qb.z]
        }
        for (Lb in bb.vectors4 = {}, this._vectors4) {
          const Qb = this._vectors4[Lb];
          bb.vectors4[Lb] = [Qb.x, Qb.y, Qb.z, Qb.w]
        }
        for (Lb in bb.quaternions = {}, this._quaternions) bb.quaternions[Lb] = this._quaternions[Lb].hrb();
        for (Lb in bb.matrices = {}, this._matrices) bb.matrices[Lb] = this._matrices[Lb].hrb();
        for (Lb in bb.matrixArray = {}, this._matrixArrays) bb.matrixArray[Lb] = this._matrixArrays[Lb];
        for (Lb in bb.matrices3x3 = {}, this._matrices3x3) bb.matrices3x3[Lb] = this._matrices3x3[Lb];
        for (Lb in bb.matrices2x2 = {}, this._matrices2x2) bb.matrices2x2[Lb] = this._matrices2x2[Lb];
        for (Lb in bb.vectors2Arrays = {}, this._vectors2Arrays) bb.vectors2Arrays[Lb] = this._vectors2Arrays[Lb];
        for (Lb in bb.vectors3Arrays = {}, this._vectors3Arrays) bb.vectors3Arrays[Lb] = this._vectors3Arrays[Lb];
        for (Lb in bb.vectors4Arrays = {}, this._vectors4Arrays) bb.vectors4Arrays[Lb] = this._vectors4Arrays[Lb];
        for (Lb in bb.quaternionsArrays = {}, this._quaternionsArrays) bb.quaternionsArrays[Lb] = this._quaternionsArrays[Lb];
        return bb
      }
    }

    function ab(bb, Lb, Qb) {
      const Vb = Yb.b.Parse((() => new ib(bb.name, Lb, bb.shaderPath, bb.options, bb.storeEffectOnSubMeshes)), bb, Lb, Qb);
      let Sb;
      for (Sb in bb.stencil && Vb.stencil.parse(bb.stencil, Lb, Qb), bb.textures) Vb.setTexture(Sb, rb.f.Parse(bb.textures[Sb], Lb, Qb));
      for (Sb in bb.textureArrays) {
        const Yb = bb.textureArrays[Sb],
          Hb = [];
        for (let bb = 0; bb < Yb.length; bb++) Hb.push(rb.f.Parse(Yb[bb], Lb, Qb));
        Vb.setTextureArray(Sb, Hb)
      }
      for (Sb in bb.ints) Vb.setInt(Sb, bb.ints[Sb]);
      for (Sb in bb.uints) Vb.setUInt(Sb, bb.uints[Sb]);
      for (Sb in bb.floats) Vb.setFloat(Sb, bb.floats[Sb]);
      for (Sb in bb.floatsArrays) Vb.setFloats(Sb, bb.floatsArrays[Sb]);
      for (Sb in bb.colors3) {
        const Lb = bb.colors3[Sb];
        Vb.setColor3(Sb, {
          r: Lb[0],
          g: Lb[1],
          b: Lb[2]
        })
      }
      for (Sb in bb.colors3Arrays) {
        const Lb = bb.colors3Arrays[Sb].reduce(((bb, Lb, Qb) => (Qb % 3 === 0 ? bb.push([Lb]) : bb[bb.length - 1].push(Lb), bb)), []).map((bb => ({
          r: bb[0],
          g: bb[1],
          b: bb[2]
        })));
        Vb.setColor3Array(Sb, Lb)
      }
      for (Sb in bb.colors4) {
        const Lb = bb.colors4[Sb];
        Vb.setColor4(Sb, {
          r: Lb[0],
          g: Lb[1],
          b: Lb[2],
          a: Lb[3]
        })
      }
      for (Sb in bb.colors4Arrays) {
        const Lb = bb.colors4Arrays[Sb].reduce(((bb, Lb, Qb) => (Qb % 4 === 0 ? bb.push([Lb]) : bb[bb.length - 1].push(Lb), bb)), []).map((bb => ({
          r: bb[0],
          g: bb[1],
          b: bb[2],
          a: bb[3]
        })));
        Vb.setColor4Array(Sb, Lb)
      }
      for (Sb in bb.vectors2) {
        const Lb = bb.vectors2[Sb];
        Vb.setVector2(Sb, {
          x: Lb[0],
          y: Lb[1]
        })
      }
      for (Sb in bb.vectors3) {
        const Lb = bb.vectors3[Sb];
        Vb.setVector3(Sb, {
          x: Lb[0],
          y: Lb[1],
          z: Lb[2]
        })
      }
      for (Sb in bb.vectors4) {
        const Lb = bb.vectors4[Sb];
        Vb.setVector4(Sb, {
          x: Lb[0],
          y: Lb[1],
          z: Lb[2],
          w: Lb[3]
        })
      }
      for (Sb in bb.quaternions) Vb.setQuaternion(Sb, Hb.d.FromArray(bb.quaternions[Sb]));
      for (Sb in bb.matrices) Vb.setMatrix(Sb, Hb.c.FromArray(bb.matrices[Sb]));
      const fb = Vb;
      for (Sb in bb.matrixArray) fb._matrixArrays[Sb] = new Float32Array(bb.matrixArray[Sb]);
      for (Sb in bb.matrices3x3) Vb.setMatrix3x3(Sb, bb.matrices3x3[Sb]);
      for (Sb in bb.matrices2x2) Vb.setMatrix2x2(Sb, bb.matrices2x2[Sb]);
      for (Sb in bb.vectors2Arrays) Vb.setArray2(Sb, bb.vectors2Arrays[Sb]);
      for (Sb in bb.vectors3Arrays) Vb.setArray3(Sb, bb.vectors3Arrays[Sb]);
      for (Sb in bb.vectors4Arrays) Vb.setArray4(Sb, bb.vectors4Arrays[Sb]);
      for (Sb in bb.quaternionsArrays) Vb.setArray4(Sb, bb.quaternionsArrays[Sb]);
      return Vb
    }
    async function lb(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
      return await new Promise(((Vb, Hb) => {
        const Sb = new mb.e;
        Sb.addEventListener("readystatechange", (() => {
          if (4 == Sb.readyState)
            if (200 == Sb.status) {
              const Lb = ab(JSON.parse(Sb.responseText), Qb || Fb.e.LastCreatedScene, Yb);
              bb && (Lb.name = bb), Vb(Lb)
            } else Hb("Unable to load the ShaderMaterial")
        })), Sb.open("GET", Lb), Sb.send()
      }))
    }
    async function Nb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const Yb = this?.SnippetUrl ?? ib.SnippetUrl;
      return await new Promise(((Vb, Hb) => {
        const Sb = new mb.e;
        Sb.addEventListener("readystatechange", (() => {
          if (4 == Sb.readyState)
            if (200 == Sb.status) {
              const Yb = JSON.parse(JSON.parse(Sb.responseText).jsonPayload),
                Hb = ab(JSON.parse(Yb.shaderMaterial), Lb || Fb.e.LastCreatedScene, Qb);
              Hb.snippetId = bb, Vb(Hb)
            } else Hb("Unable to load the snippet " + bb)
        })), Sb.open("GET", Yb + "/" + bb.replace(/#/g, "/")), Sb.send()
      }))
    }
    ib.SnippetUrl = "https://snippet.babylonjs.com";
    const sb = Nb;
    let xb = !1;

    function zb() {
      xb || (xb = !0, ib.Parse = ab, ib.ParseFromFileAsync = lb, ib.ParseFromSnippetAsync = Nb, ib.CreateFromSnippetAsync = sb, (0, Tb.e)("BABYLON.ShaderMaterial", ib))
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);