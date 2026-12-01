export const id = 306;
export const ids = [306];
export const modules = {
  43221: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Wx,
      h: () => Px,
      k: () => Tx,
      o: () => ax,
      s: () => fx,
      u: () => Ax
    });
    var rx = Ox(42758),
      Kx = Ox(42849),
      hx = Ox(39428),
      cx = Ox(42912),
      Jx = Ox(43225),
      tx = Ox(43098),
      Sx = Ox(42788),
      Dx = Ox(43093),
      ox = Ox(39456),
      ix = Ox(43085),
      Xx = Ox(43083),
      Ix = Ox(43113),
      jx = Ox(39478);
    const Nx = {
      effect: null,
      subMesh: null
    };
    class Ax extends Dx.d {
      constructor(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(xx, Hx, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new hx.b, this._cachedWorldViewProjectionMatrix = new hx.b, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = Ox, this._options = {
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
          ...rx
        }
      }
      get shaderPath() {
        return this._shaderPath
      }
      set shaderPath(xx) {
        this._shaderPath = xx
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
      _checkUniform(xx) {
        -1 === this._options.uniforms.indexOf(xx) && this._options.uniforms.push(xx)
      }
      setTexture(xx, Hx) {
        return -1 === this._options.samplers.indexOf(xx) && this._options.samplers.push(xx), this._textures[xx] = Hx, this
      }
      setInternalTexture(xx, Hx) {
        return -1 === this._options.samplers.indexOf(xx) && this._options.samplers.push(xx), this._internalTextures[xx] = Hx, this
      }
      removeTexture(xx) {
        delete this._textures[xx]
      }
      setTextureArray(xx, Hx) {
        return -1 === this._options.samplers.indexOf(xx) && this._options.samplers.push(xx), this._checkUniform(xx), this._textureArrays[xx] = Hx, this
      }
      setExternalTexture(xx, Hx) {
        return -1 === this._options.externalTextures.indexOf(xx) && this._options.externalTextures.push(xx), this._externalTextures[xx] = Hx, this
      }
      setFloat(xx, Hx) {
        return this._checkUniform(xx), this._floats[xx] = Hx, this
      }
      setInt(xx, Hx) {
        return this._checkUniform(xx), this._ints[xx] = Hx, this
      }
      setUInt(xx, Hx) {
        return this._checkUniform(xx), this._uints[xx] = Hx, this
      }
      setFloats(xx, Hx) {
        return this._checkUniform(xx), this._floatsArrays[xx] = Hx, this
      }
      setColor3(xx, Hx) {
        return this._checkUniform(xx), this._colors3[xx] = Hx, this
      }
      setColor3Array(xx, Hx) {
        return this._checkUniform(xx), this._colors3Arrays[xx] = Hx.reduce(((xx, Hx) => (xx.push(Hx.r, Hx.g, Hx.b), xx)), []), this
      }
      setColor4(xx, Hx) {
        return this._checkUniform(xx), this._colors4[xx] = Hx, this
      }
      setColor4Array(xx, Hx) {
        return this._checkUniform(xx), this._colors4Arrays[xx] = Hx.reduce(((xx, Hx) => (xx.push(Hx.r, Hx.g, Hx.b, Hx.a), xx)), []), this
      }
      setVector2(xx, Hx) {
        return this._checkUniform(xx), this._vectors2[xx] = Hx, this
      }
      setVector3(xx, Hx) {
        return this._checkUniform(xx), this._vectors3[xx] = Hx, this
      }
      setVector4(xx, Hx) {
        return this._checkUniform(xx), this._vectors4[xx] = Hx, this
      }
      setQuaternion(xx, Hx) {
        return this._checkUniform(xx), this._quaternions[xx] = Hx, this
      }
      setQuaternionArray(xx, Hx) {
        return this._checkUniform(xx), this._quaternionsArrays[xx] = Hx.reduce(((xx, Hx) => (Hx.toArray(xx, xx.length), xx)), []), this
      }
      setMatrix(xx, Hx) {
        return this._checkUniform(xx), this._matrices[xx] = Hx, this
      }
      setMatrices(xx, Hx) {
        this._checkUniform(xx);
        const Ox = new Float32Array(16 * Hx.length);
        for (let rx = 0; rx < Hx.length; rx++) {
          Hx[rx].copyToArray(Ox, 16 * rx)
        }
        return this._matrixArrays[xx] = Ox, this
      }
      setMatrix3x3(xx, Hx) {
        return this._checkUniform(xx), this._matrices3x3[xx] = Hx, this
      }
      setMatrix2x2(xx, Hx) {
        return this._checkUniform(xx), this._matrices2x2[xx] = Hx, this
      }
      setArray2(xx, Hx) {
        return this._checkUniform(xx), this._vectors2Arrays[xx] = Hx, this
      }
      setArray3(xx, Hx) {
        return this._checkUniform(xx), this._vectors3Arrays[xx] = Hx, this
      }
      setArray4(xx, Hx) {
        return this._checkUniform(xx), this._vectors4Arrays[xx] = Hx, this
      }
      setUniformBuffer(xx, Hx) {
        return -1 === this._options.uniformBuffers.indexOf(xx) && this._options.uniformBuffers.push(xx), this._uniformBuffers[xx] = Hx, this
      }
      setTextureSampler(xx, Hx) {
        return -1 === this._options.samplerObjects.indexOf(xx) && this._options.samplerObjects.push(xx), this._textureSamplers[xx] = Hx, this
      }
      setStorageBuffer(xx, Hx) {
        return -1 === this._options.storageBuffers.indexOf(xx) && this._options.storageBuffers.push(xx), this._storageBuffers[xx] = Hx, this
      }
      setDefine(xx, Hx) {
        const Ox = xx.trimEnd() + " ",
          rx = this.options.defines.findIndex((Hx => Hx === xx || Hx.startsWith(Ox)));
        return rx >= 0 && this.options.defines.splice(rx, 1), ("boolean" !== typeof Hx || Hx) && this.options.defines.push(Ox + Hx), this
      }
      isReadyForSubMesh(xx, Hx, Ox) {
        return this.isReady(xx, Ox, Hx)
      }
      isReady(xx, Hx, Ox) {
        const rx = Ox && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const xx = rx ? Ox._drawWrapper : this._drawWrapper;
          if (xx.effect && xx._wasPreviouslyReady && xx._wasPreviouslyUsingInstances === Hx) return !0
        }
        const hx = this.qL(),
          Jx = hx.rj(),
          Sx = [],
          Dx = [];
        let ox = null,
          jx = this._shaderPath,
          Ax = this._options.uniforms,
          fx = this._options.uniformBuffers,
          Tx = this._options.samplers;
        Jx.getCaps().multiview && hx.activeCamera && hx.activeCamera.outputRenderTarget && hx.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, Sx.push("#define MULTIVIEW"), -1 !== Ax.indexOf("viewProjection") && -1 === Ax.indexOf("viewProjectionR") && Ax.push("viewProjectionR"));
        for (let Kx = 0; Kx < this._options.defines.length; Kx++) {
          const xx = 0 === this._options.defines[Kx].indexOf("#define") ? this._options.defines[Kx] : `#define ${this._options.defines[Kx]}`;
          Sx.push(xx)
        }
        for (let Kx = 0; Kx < this._options.attributes.length; Kx++) Dx.push(this._options.attributes[Kx]);
        if (xx && xx.isVerticesDataPresent(cx.k.ColorKind) && (-1 === Dx.indexOf(cx.k.ColorKind) && Dx.push(cx.k.ColorKind), Sx.push("#define VERTEXCOLOR")), Hx && (Sx.push("#define INSTANCES"), (0, Xx.Ab)(Dx, this._materialHelperNeedsPreviousMatrices), xx?.hasThinInstances && (Sx.push("#define THIN_INSTANCES"), xx && xx.isVerticesDataPresent(cx.k.ColorInstanceKind) && (Dx.push(cx.k.ColorInstanceKind), Sx.push("#define INSTANCESCOLOR")))), xx && xx.useBones && xx.computeBonesUsingShaders && xx.skeleton) {
          Dx.push(cx.k.MatricesIndicesKind), Dx.push(cx.k.MatricesWeightsKind), xx.numBoneInfluencers > 4 && (Dx.push(cx.k.MatricesIndicesExtraKind), Dx.push(cx.k.MatricesWeightsExtraKind));
          const Hx = xx.skeleton;
          Sx.push("#define NUM_BONE_INFLUENCERS " + xx.numBoneInfluencers), ox = new tx.b, ox.addCPUSkinningFallback(0, xx), Hx.isUsingTextureForMatrices ? (Sx.push("#define BONETEXTURE"), -1 === Ax.indexOf("boneTextureInfo") && Ax.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (Sx.push("#define BonesPerMesh " + (Hx.bones.length + 1)), -1 === Ax.indexOf("mBones") && Ax.push("mBones"))
        } else Sx.push("#define NUM_BONE_INFLUENCERS 0");
        let ax = 0;
        const Px = xx ? xx.morphTargetManager : null;
        if (Px) {
          const Hx = -1 !== Sx.indexOf("#define UV1"),
            Ox = -1 !== Sx.indexOf("#define UV2"),
            rx = -1 !== Sx.indexOf("#define TANGENT"),
            Kx = -1 !== Sx.indexOf("#define NORMAL"),
            hx = -1 !== Sx.indexOf("#define VERTEXCOLOR");
          ax = (0, Xx.R)(Px, Sx, Dx, xx, !0, Kx, rx, Hx, Ox, hx), Px.isUsingTextureForTargets && (-1 === Ax.indexOf("morphTargetTextureIndices") && Ax.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), ax > 0 && (Ax = Ax.slice(), Ax.push("morphTargetInfluences"), Ax.push("morphTargetCount"), Ax.push("morphTargetTextureInfo"), Ax.push("morphTargetTextureIndices"))
        } else Sx.push("#define NUM_MORPH_INFLUENCERS 0");
        if (xx) {
          const Ox = xx.bakedVertexAnimationManager;
          Ox && Ox.isEnabled && (Sx.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === Ax.indexOf("bakedVertexAnimationSettings") && Ax.push("bakedVertexAnimationSettings"), -1 === Ax.indexOf("bakedVertexAnimationTextureSizeInverted") && Ax.push("bakedVertexAnimationTextureSizeInverted"), -1 === Ax.indexOf("bakedVertexAnimationTime") && Ax.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), Hx && Dx.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const Kx in this._textures)
          if (!this._textures[Kx].isReady()) return !1;
        for (const Kx in this._internalTextures)
          if (!this._internalTextures[Kx].isReady) return !1;
        xx && this.needAlphaTestingForMesh(xx) && Sx.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, ix.e)(Ax), (0, ix.k)(this, hx, Sx)), hx.fogEnabled && xx?.applyFog && hx.fogMode !== Kx.i.FOGMODE_NONE && (Sx.push("#define FOG"), -1 === Ax.indexOf("view") && Ax.push("view"), -1 === Ax.indexOf("vFogInfos") && Ax.push("vFogInfos"), -1 === Ax.indexOf("vFogColor") && Ax.push("vFogColor")), this._useLogarithmicDepth && (Sx.push("#define LOGARITHMICDEPTH"), -1 === Ax.indexOf("logarithmicDepthConstant") && Ax.push("logarithmicDepthConstant"));
        const zx = Ox ? Ox.getRenderingMesh() : xx;
        if (zx && this.useVertexPulling) {
          const xx = zx.geometry;
          xx && (this._vertexPullingMetadata = (0, Ix.f)(xx), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((xx, Hx) => {
            Ax.push(`vp_${Hx}_info`)
          }))), Sx.push("#define USE_VERTEX_PULLING");
          const Hx = zx.geometry?.getIndexBuffer();
          Hx && !zx.isUnIndexed && (Sx.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), Hx.is32Bits && Sx.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (Ax = Ax.slice(), fx = fx.slice(), Tx = Tx.slice(), jx = this.customShaderNameResolve(this.name, Ax, fx, Tx, Sx, Dx));
        const Wx = rx ? Ox._getDrawWrapper(void 0, !0) : this._drawWrapper,
          Yx = Wx?.effect ?? null,
          Fx = Wx?.defines ?? null,
          ux = Sx.join("\n");
        let dx = Yx;
        return Fx !== ux && (dx = Jx.createEffect(jx, {
          attributes: Dx,
          uniformsNames: Ax,
          uniformBuffersNames: fx,
          samplers: Tx,
          defines: ux,
          fallbacks: ox,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: ax
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, Jx), rx ? Ox.setEffect(dx, ux, this._materialContext) : Wx && Wx.setEffect(dx, ux), this._onEffectCreatedObservable && (Nx.effect = dx, Nx.subMesh = Ox ?? xx?.YG[0] ?? null, this._onEffectCreatedObservable.notifyObservers(Nx))), Wx._wasPreviouslyUsingInstances = !!Hx, !!dx?.isReady() && (Yx !== dx && hx.resetCachedMaterial(), Wx._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(xx, Hx) {
        const Ox = Hx ?? this.getEffect();
        if (!Ox) return;
        const rx = this._options.uniforms; - 1 !== rx.indexOf("world") && Ox.setMatrix("world", xx);
        const Kx = this.qL(); - 1 !== rx.indexOf("worldView") && (xx.multiplyToRef(Kx.getViewMatrix(), this._cachedWorldViewMatrix), Ox.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== rx.indexOf("worldViewProjection") && (xx.multiplyToRef(Kx.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), Ox.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== rx.indexOf("view") && Ox.setMatrix("view", Kx.getViewMatrix())
      }
      bindForSubMesh(xx, Hx, Ox) {
        this.bind(xx, Hx, Ox._drawWrapperOverride?.effect, Ox)
      }
      bind(xx, Hx, Ox, rx) {
        const Kx = rx && this._storeEffectOnSubMeshes,
          hx = Ox ?? (Kx ? rx.effect : this.getEffect());
        if (!hx) return;
        const cx = this.qL();
        this._activeEffect = hx, this.bindOnlyWorldMatrix(xx, Ox);
        const Jx = this._options.uniformBuffers;
        let tx = !1;
        if (hx && Jx && Jx.length > 0 && cx.rj().supportsUniformBuffers)
          for (let Dx = 0; Dx < Jx.length; ++Dx) {
            switch (Jx[Dx]) {
              case "Mesh":
                Hx && (Hx.getMeshUniformBuffer().bindToEffect(hx, "Mesh"), Hx.transferToEffect(xx));
                break;
              case "Scene":
                (0, Xx.u)(hx, cx.getSceneUniformBuffer()), cx.finalizeSceneUbo(), tx = !0
            }
          }
        const Sx = Hx && Kx ? this._mustRebind(cx, hx, rx, Hx.visibility) : cx.getCachedMaterial() !== this;
        if (hx && Sx) {
          let xx;
          for (xx in tx || -1 === this._options.uniforms.indexOf("view") || hx.setMatrix("view", cx.getViewMatrix()), tx || -1 === this._options.uniforms.indexOf("projection") || hx.setMatrix("projection", cx.getProjectionMatrix()), tx || -1 === this._options.uniforms.indexOf("viewProjection") || (hx.setMatrix("viewProjection", cx.getTransformMatrix()), this._multiview && hx.setMatrix("viewProjectionR", cx._transformMatrixR)), cx.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && hx.setVector3("cameraPosition", cx.activeCamera.globalPosition), (0, Xx.f)(Hx, hx), (0, ix.h)(hx, this, cx), this._vertexPullingMetadata && (0, Ix.c)(hx, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, Xx.m)(Kx ? rx.materialDefines : hx.defines, hx, cx), Hx && (0, Xx.g)(cx, Hx, hx), this._textures) hx.setTexture(xx, this._textures[xx]);
          for (xx in this._internalTextures) hx._bindTexture(xx, this._internalTextures[xx]);
          for (xx in this._textureArrays) hx.setTextureArray(xx, this._textureArrays[xx]);
          for (xx in this._ints) hx.setInt(xx, this._ints[xx]);
          for (xx in this._uints) hx.setUInt(xx, this._uints[xx]);
          for (xx in this._floats) hx.setFloat(xx, this._floats[xx]);
          for (xx in this._floatsArrays) hx.setArray(xx, this._floatsArrays[xx]);
          for (xx in this._colors3) hx.setColor3(xx, this._colors3[xx]);
          for (xx in this._colors3Arrays) hx.setArray3(xx, this._colors3Arrays[xx]);
          for (xx in this._colors4) {
            const Hx = this._colors4[xx];
            hx.setFloat4(xx, Hx.r, Hx.g, Hx.b, Hx.a)
          }
          for (xx in this._colors4Arrays) hx.setArray4(xx, this._colors4Arrays[xx]);
          for (xx in this._vectors2) hx.setVector2(xx, this._vectors2[xx]);
          for (xx in this._vectors3) hx.setVector3(xx, this._vectors3[xx]);
          for (xx in this._vectors4) hx.setVector4(xx, this._vectors4[xx]);
          for (xx in this._quaternions) hx.setQuaternion(xx, this._quaternions[xx]);
          for (xx in this._matrices) hx.setMatrix(xx, this._matrices[xx]);
          for (xx in this._matrixArrays) hx.setMatrices(xx, this._matrixArrays[xx]);
          for (xx in this._matrices3x3) hx.setMatrix3x3(xx, this._matrices3x3[xx]);
          for (xx in this._matrices2x2) hx.setMatrix2x2(xx, this._matrices2x2[xx]);
          for (xx in this._vectors2Arrays) hx.setArray2(xx, this._vectors2Arrays[xx]);
          for (xx in this._vectors3Arrays) hx.setArray3(xx, this._vectors3Arrays[xx]);
          for (xx in this._vectors4Arrays) hx.setArray4(xx, this._vectors4Arrays[xx]);
          for (xx in this._quaternionsArrays) hx.setArray4(xx, this._quaternionsArrays[xx]);
          for (xx in this._uniformBuffers) {
            const Hx = this._uniformBuffers[xx].getBuffer();
            Hx && hx.bindUniformBuffer(Hx, xx)
          }
          const Ox = cx.rj(),
            Jx = Ox.setExternalTexture;
          if (Jx)
            for (xx in this._externalTextures) Jx.call(Ox, xx, this._externalTextures[xx]);
          const Sx = Ox.setTextureSampler;
          if (Sx)
            for (xx in this._textureSamplers) Sx.call(Ox, xx, this._textureSamplers[xx]);
          const Dx = Ox.setStorageBuffer;
          if (Dx)
            for (xx in this._storageBuffers) Dx.call(Ox, xx, this._storageBuffers[xx])
        }
        if (hx && Hx && (Sx || !this.isFrozen)) {
          (0, Xx.q)(Hx, hx), Hx.morphTargetManager && Hx.morphTargetManager.isUsingTextureForTargets && Hx.morphTargetManager._bind(hx);
          const xx = Hx.bakedVertexAnimationManager;
          if (xx && xx.isEnabled) {
            const xx = Kx ? rx._drawWrapper : this._drawWrapper;
            Hx.bakedVertexAnimationManager?.bind(hx, !!xx._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(Hx, hx, rx)
      }
      getActiveTextures() {
        const xx = super.getActiveTextures();
        for (const Hx in this._textures) xx.push(this._textures[Hx]);
        for (const Hx in this._textureArrays) {
          const Ox = this._textureArrays[Hx];
          for (let Hx = 0; Hx < Ox.length; Hx++) xx.push(Ox[Hx])
        }
        return xx
      }
      hasTexture(xx) {
        if (super.hasTexture(xx)) return !0;
        for (const Ox in this._textures)
          if (this._textures[Ox] === xx) return !0;
        const Hx = xx.getInternalTexture();
        for (const Ox in this._internalTextures)
          if (this._internalTextures[Ox] === Hx) return !0;
        for (const Ox in this._textureArrays) {
          const Hx = this._textureArrays[Ox];
          for (let Ox = 0; Ox < Hx.length; Ox++)
            if (Hx[Ox] === xx) return !0
        }
        return !1
      }
      clone(xx) {
        const Hx = rx.c.Clone((() => new Ax(xx, this.qL(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        Hx.name = xx, Hx.id = xx, "object" === typeof Hx._shaderPath && (Hx._shaderPath = {
          ...Hx._shaderPath
        }), this._options = {
          ...this._options
        };
        const Ox = Object.keys(this._options);
        for (const rx of Ox) {
          const xx = this._options[rx];
          Array.isArray(xx) && (this._options[rx] = xx.slice(0))
        }
        this.stencil.copyTo(Hx.stencil);
        for (const rx in this._textures) Hx.setTexture(rx, this._textures[rx]);
        for (const rx in this._internalTextures) Hx.setInternalTexture(rx, this._internalTextures[rx]);
        for (const rx in this._textureArrays) Hx.setTextureArray(rx, this._textureArrays[rx]);
        for (const rx in this._externalTextures) Hx.setExternalTexture(rx, this._externalTextures[rx]);
        for (const rx in this._ints) Hx.setInt(rx, this._ints[rx]);
        for (const rx in this._uints) Hx.setUInt(rx, this._uints[rx]);
        for (const rx in this._floats) Hx.setFloat(rx, this._floats[rx]);
        for (const rx in this._floatsArrays) Hx.setFloats(rx, this._floatsArrays[rx]);
        for (const rx in this._colors3) Hx.setColor3(rx, this._colors3[rx]);
        for (const rx in this._colors3Arrays) Hx._colors3Arrays[rx] = this._colors3Arrays[rx];
        for (const rx in this._colors4) Hx.setColor4(rx, this._colors4[rx]);
        for (const rx in this._colors4Arrays) Hx._colors4Arrays[rx] = this._colors4Arrays[rx];
        for (const rx in this._vectors2) Hx.setVector2(rx, this._vectors2[rx]);
        for (const rx in this._vectors3) Hx.setVector3(rx, this._vectors3[rx]);
        for (const rx in this._vectors4) Hx.setVector4(rx, this._vectors4[rx]);
        for (const rx in this._quaternions) Hx.setQuaternion(rx, this._quaternions[rx]);
        for (const rx in this._quaternionsArrays) Hx._quaternionsArrays[rx] = this._quaternionsArrays[rx];
        for (const rx in this._matrices) Hx.setMatrix(rx, this._matrices[rx]);
        for (const rx in this._matrixArrays) Hx._matrixArrays[rx] = this._matrixArrays[rx].slice();
        for (const rx in this._matrices3x3) Hx.setMatrix3x3(rx, this._matrices3x3[rx]);
        for (const rx in this._matrices2x2) Hx.setMatrix2x2(rx, this._matrices2x2[rx]);
        for (const rx in this._vectors2Arrays) Hx.setArray2(rx, this._vectors2Arrays[rx]);
        for (const rx in this._vectors3Arrays) Hx.setArray3(rx, this._vectors3Arrays[rx]);
        for (const rx in this._vectors4Arrays) Hx.setArray4(rx, this._vectors4Arrays[rx]);
        for (const rx in this._uniformBuffers) Hx.setUniformBuffer(rx, this._uniformBuffers[rx]);
        for (const rx in this._textureSamplers) Hx.setTextureSampler(rx, this._textureSamplers[rx]);
        for (const rx in this._storageBuffers) Hx.setStorageBuffer(rx, this._storageBuffers[rx]);
        return Hx
      }
      dispose(xx, Hx, Ox) {
        if (Hx) {
          let xx;
          for (xx in this._textures) this._textures[xx].dispose();
          for (xx in this._internalTextures) this._internalTextures[xx].dispose();
          for (xx in this._textureArrays) {
            const Hx = this._textureArrays[xx];
            for (let xx = 0; xx < Hx.length; xx++) Hx[xx].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(xx, Hx, Ox)
      }
      serialize() {
        const xx = rx.c.Serialize(this);
        let Hx;
        for (Hx in xx.customType = "BABYLON.ShaderMaterial", xx.uniqueId = this.uniqueId, xx.options = this._options, xx.shaderPath = this._shaderPath, xx.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, xx.stencil = this.stencil.serialize(), xx.textures = {}, this._textures) xx.textures[Hx] = this._textures[Hx].serialize();
        for (Hx in xx.textureArrays = {}, this._textureArrays) {
          xx.textureArrays[Hx] = [];
          const Ox = this._textureArrays[Hx];
          for (let rx = 0; rx < Ox.length; rx++) xx.textureArrays[Hx].push(Ox[rx].serialize())
        }
        for (Hx in xx.ints = {}, this._ints) xx.ints[Hx] = this._ints[Hx];
        for (Hx in xx.uints = {}, this._uints) xx.uints[Hx] = this._uints[Hx];
        for (Hx in xx.floats = {}, this._floats) xx.floats[Hx] = this._floats[Hx];
        for (Hx in xx.floatsArrays = {}, this._floatsArrays) xx.floatsArrays[Hx] = this._floatsArrays[Hx];
        for (Hx in xx.colors3 = {}, this._colors3) {
          const Ox = this._colors3[Hx];
          xx.colors3[Hx] = [Ox.r, Ox.g, Ox.b]
        }
        for (Hx in xx.colors3Arrays = {}, this._colors3Arrays) xx.colors3Arrays[Hx] = this._colors3Arrays[Hx];
        for (Hx in xx.colors4 = {}, this._colors4) {
          const Ox = this._colors4[Hx];
          xx.colors4[Hx] = [Ox.r, Ox.g, Ox.b, Ox.a]
        }
        for (Hx in xx.colors4Arrays = {}, this._colors4Arrays) xx.colors4Arrays[Hx] = this._colors4Arrays[Hx];
        for (Hx in xx.vectors2 = {}, this._vectors2) {
          const Ox = this._vectors2[Hx];
          xx.vectors2[Hx] = [Ox.x, Ox.y]
        }
        for (Hx in xx.vectors3 = {}, this._vectors3) {
          const Ox = this._vectors3[Hx];
          xx.vectors3[Hx] = [Ox.x, Ox.y, Ox.z]
        }
        for (Hx in xx.vectors4 = {}, this._vectors4) {
          const Ox = this._vectors4[Hx];
          xx.vectors4[Hx] = [Ox.x, Ox.y, Ox.z, Ox.w]
        }
        for (Hx in xx.quaternions = {}, this._quaternions) xx.quaternions[Hx] = this._quaternions[Hx].Jhx();
        for (Hx in xx.matrices = {}, this._matrices) xx.matrices[Hx] = this._matrices[Hx].Jhx();
        for (Hx in xx.matrixArray = {}, this._matrixArrays) xx.matrixArray[Hx] = this._matrixArrays[Hx];
        for (Hx in xx.matrices3x3 = {}, this._matrices3x3) xx.matrices3x3[Hx] = this._matrices3x3[Hx];
        for (Hx in xx.matrices2x2 = {}, this._matrices2x2) xx.matrices2x2[Hx] = this._matrices2x2[Hx];
        for (Hx in xx.vectors2Arrays = {}, this._vectors2Arrays) xx.vectors2Arrays[Hx] = this._vectors2Arrays[Hx];
        for (Hx in xx.vectors3Arrays = {}, this._vectors3Arrays) xx.vectors3Arrays[Hx] = this._vectors3Arrays[Hx];
        for (Hx in xx.vectors4Arrays = {}, this._vectors4Arrays) xx.vectors4Arrays[Hx] = this._vectors4Arrays[Hx];
        for (Hx in xx.quaternionsArrays = {}, this._quaternionsArrays) xx.quaternionsArrays[Hx] = this._quaternionsArrays[Hx];
        return xx
      }
    }

    function fx(xx, Hx, Ox) {
      const Kx = rx.c.Parse((() => new Ax(xx.name, Hx, xx.shaderPath, xx.options, xx.storeEffectOnSubMeshes)), xx, Hx, Ox);
      let cx;
      for (cx in xx.stencil && Kx.stencil.parse(xx.stencil, Hx, Ox), xx.textures) Kx.setTexture(cx, Jx.c.Parse(xx.textures[cx], Hx, Ox));
      for (cx in xx.textureArrays) {
        const rx = xx.textureArrays[cx],
          hx = [];
        for (let xx = 0; xx < rx.length; xx++) hx.push(Jx.c.Parse(rx[xx], Hx, Ox));
        Kx.setTextureArray(cx, hx)
      }
      for (cx in xx.ints) Kx.setInt(cx, xx.ints[cx]);
      for (cx in xx.uints) Kx.setUInt(cx, xx.uints[cx]);
      for (cx in xx.floats) Kx.setFloat(cx, xx.floats[cx]);
      for (cx in xx.floatsArrays) Kx.setFloats(cx, xx.floatsArrays[cx]);
      for (cx in xx.colors3) {
        const Hx = xx.colors3[cx];
        Kx.setColor3(cx, {
          r: Hx[0],
          g: Hx[1],
          b: Hx[2]
        })
      }
      for (cx in xx.colors3Arrays) {
        const Hx = xx.colors3Arrays[cx].reduce(((xx, Hx, Ox) => (Ox % 3 === 0 ? xx.push([Hx]) : xx[xx.length - 1].push(Hx), xx)), []).map((xx => ({
          r: xx[0],
          g: xx[1],
          b: xx[2]
        })));
        Kx.setColor3Array(cx, Hx)
      }
      for (cx in xx.colors4) {
        const Hx = xx.colors4[cx];
        Kx.setColor4(cx, {
          r: Hx[0],
          g: Hx[1],
          b: Hx[2],
          a: Hx[3]
        })
      }
      for (cx in xx.colors4Arrays) {
        const Hx = xx.colors4Arrays[cx].reduce(((xx, Hx, Ox) => (Ox % 4 === 0 ? xx.push([Hx]) : xx[xx.length - 1].push(Hx), xx)), []).map((xx => ({
          r: xx[0],
          g: xx[1],
          b: xx[2],
          a: xx[3]
        })));
        Kx.setColor4Array(cx, Hx)
      }
      for (cx in xx.vectors2) {
        const Hx = xx.vectors2[cx];
        Kx.setVector2(cx, {
          x: Hx[0],
          y: Hx[1]
        })
      }
      for (cx in xx.vectors3) {
        const Hx = xx.vectors3[cx];
        Kx.setVector3(cx, {
          x: Hx[0],
          y: Hx[1],
          z: Hx[2]
        })
      }
      for (cx in xx.vectors4) {
        const Hx = xx.vectors4[cx];
        Kx.setVector4(cx, {
          x: Hx[0],
          y: Hx[1],
          z: Hx[2],
          w: Hx[3]
        })
      }
      for (cx in xx.quaternions) Kx.setQuaternion(cx, hx.f.FromArray(xx.quaternions[cx]));
      for (cx in xx.matrices) Kx.setMatrix(cx, hx.b.FromArray(xx.matrices[cx]));
      const tx = Kx;
      for (cx in xx.matrixArray) tx._matrixArrays[cx] = new Float32Array(xx.matrixArray[cx]);
      for (cx in xx.matrices3x3) Kx.setMatrix3x3(cx, xx.matrices3x3[cx]);
      for (cx in xx.matrices2x2) Kx.setMatrix2x2(cx, xx.matrices2x2[cx]);
      for (cx in xx.vectors2Arrays) Kx.setArray2(cx, xx.vectors2Arrays[cx]);
      for (cx in xx.vectors3Arrays) Kx.setArray3(cx, xx.vectors3Arrays[cx]);
      for (cx in xx.vectors4Arrays) Kx.setArray4(cx, xx.vectors4Arrays[cx]);
      for (cx in xx.quaternionsArrays) Kx.setArray4(cx, xx.quaternionsArrays[cx]);
      return Kx
    }
    async function Tx(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
      return await new Promise(((Kx, hx) => {
        const cx = new Sx.c;
        cx.addEventListener("readystatechange", (() => {
          if (4 == cx.readyState)
            if (200 == cx.status) {
              const Hx = fx(JSON.parse(cx.responseText), Ox || ox.c.LastCreatedScene, rx);
              xx && (Hx.name = xx), Kx(Hx)
            } else hx("Unable to load the ShaderMaterial")
        })), cx.open("GET", Hx), cx.send()
      }))
    }
    async function ax(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const rx = this?.SnippetUrl ?? Ax.SnippetUrl;
      return await new Promise(((Kx, hx) => {
        const cx = new Sx.c;
        cx.addEventListener("readystatechange", (() => {
          if (4 == cx.readyState)
            if (200 == cx.status) {
              const rx = JSON.parse(JSON.parse(cx.responseText).jsonPayload),
                hx = fx(JSON.parse(rx.shaderMaterial), Hx || ox.c.LastCreatedScene, Ox);
              hx.snippetId = xx, Kx(hx)
            } else hx("Unable to load the snippet " + xx)
        })), cx.open("GET", rx + "/" + xx.replace(/#/g, "/")), cx.send()
      }))
    }
    Ax.SnippetUrl = "https://snippet.babylonjs.com";
    const Px = ax;
    let zx = !1;

    function Wx() {
      zx || (zx = !0, Ax.Parse = fx, Ax.ParseFromFileAsync = Tx, Ax.ParseFromSnippetAsync = ax, Ax.CreateFromSnippetAsync = Px, (0, jx.f)("BABYLON.ShaderMaterial", Ax))
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);