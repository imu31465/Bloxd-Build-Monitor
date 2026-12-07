export const id = 332;
export const ids = [332];
export const modules = {
  44567: (xx, px, gx) => {
    gx.d(px, {
      b: () => nx,
      e: () => qx,
      g: () => dx,
      k: () => Yx,
      o: () => vx,
      p: () => cx
    });
    var Zx = gx(44143),
      Px = gx(44208),
      Ux = gx(40666),
      bx = gx(44259),
      Fx = gx(44572),
      fx = gx(44455),
      zx = gx(44167),
      kx = gx(44447),
      sx = gx(40687),
      ax = gx(44437),
      wx = gx(44430),
      Nx = gx(44474),
      lx = gx(40711);
    const Ix = {
      effect: null,
      subMesh: null
    };
    class cx extends kx.d {
      constructor(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(xx, px, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new Ux.b, this._cachedWorldViewProjectionMatrix = new Ux.b, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = gx, this._options = {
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
          ...Zx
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
      setTexture(xx, px) {
        return -1 === this._options.samplers.indexOf(xx) && this._options.samplers.push(xx), this._textures[xx] = px, this
      }
      setInternalTexture(xx, px) {
        return -1 === this._options.samplers.indexOf(xx) && this._options.samplers.push(xx), this._internalTextures[xx] = px, this
      }
      removeTexture(xx) {
        delete this._textures[xx]
      }
      setTextureArray(xx, px) {
        return -1 === this._options.samplers.indexOf(xx) && this._options.samplers.push(xx), this._checkUniform(xx), this._textureArrays[xx] = px, this
      }
      setExternalTexture(xx, px) {
        return -1 === this._options.externalTextures.indexOf(xx) && this._options.externalTextures.push(xx), this._externalTextures[xx] = px, this
      }
      setFloat(xx, px) {
        return this._checkUniform(xx), this._floats[xx] = px, this
      }
      setInt(xx, px) {
        return this._checkUniform(xx), this._ints[xx] = px, this
      }
      setUInt(xx, px) {
        return this._checkUniform(xx), this._uints[xx] = px, this
      }
      setFloats(xx, px) {
        return this._checkUniform(xx), this._floatsArrays[xx] = px, this
      }
      setColor3(xx, px) {
        return this._checkUniform(xx), this._colors3[xx] = px, this
      }
      setColor3Array(xx, px) {
        return this._checkUniform(xx), this._colors3Arrays[xx] = px.reduce(((xx, px) => (xx.push(px.r, px.g, px.b), xx)), []), this
      }
      setColor4(xx, px) {
        return this._checkUniform(xx), this._colors4[xx] = px, this
      }
      setColor4Array(xx, px) {
        return this._checkUniform(xx), this._colors4Arrays[xx] = px.reduce(((xx, px) => (xx.push(px.r, px.g, px.b, px.a), xx)), []), this
      }
      setVector2(xx, px) {
        return this._checkUniform(xx), this._vectors2[xx] = px, this
      }
      setVector3(xx, px) {
        return this._checkUniform(xx), this._vectors3[xx] = px, this
      }
      setVector4(xx, px) {
        return this._checkUniform(xx), this._vectors4[xx] = px, this
      }
      setQuaternion(xx, px) {
        return this._checkUniform(xx), this._quaternions[xx] = px, this
      }
      setQuaternionArray(xx, px) {
        return this._checkUniform(xx), this._quaternionsArrays[xx] = px.reduce(((xx, px) => (px.toArray(xx, xx.length), xx)), []), this
      }
      setMatrix(xx, px) {
        return this._checkUniform(xx), this._matrices[xx] = px, this
      }
      setMatrices(xx, px) {
        this._checkUniform(xx);
        const gx = new Float32Array(16 * px.length);
        for (let Zx = 0; Zx < px.length; Zx++) {
          px[Zx].copyToArray(gx, 16 * Zx)
        }
        return this._matrixArrays[xx] = gx, this
      }
      setMatrix3x3(xx, px) {
        return this._checkUniform(xx), this._matrices3x3[xx] = px, this
      }
      setMatrix2x2(xx, px) {
        return this._checkUniform(xx), this._matrices2x2[xx] = px, this
      }
      setArray2(xx, px) {
        return this._checkUniform(xx), this._vectors2Arrays[xx] = px, this
      }
      setArray3(xx, px) {
        return this._checkUniform(xx), this._vectors3Arrays[xx] = px, this
      }
      setArray4(xx, px) {
        return this._checkUniform(xx), this._vectors4Arrays[xx] = px, this
      }
      setUniformBuffer(xx, px) {
        return -1 === this._options.uniformBuffers.indexOf(xx) && this._options.uniformBuffers.push(xx), this._uniformBuffers[xx] = px, this
      }
      setTextureSampler(xx, px) {
        return -1 === this._options.samplerObjects.indexOf(xx) && this._options.samplerObjects.push(xx), this._textureSamplers[xx] = px, this
      }
      setStorageBuffer(xx, px) {
        return -1 === this._options.storageBuffers.indexOf(xx) && this._options.storageBuffers.push(xx), this._storageBuffers[xx] = px, this
      }
      setDefine(xx, px) {
        const gx = xx.trimEnd() + " ",
          Zx = this.options.defines.findIndex((px => px === xx || px.startsWith(gx)));
        return Zx >= 0 && this.options.defines.splice(Zx, 1), ("boolean" !== typeof px || px) && this.options.defines.push(gx + px), this
      }
      isReadyForSubMesh(xx, px, gx) {
        return this.isReady(xx, gx, px)
      }
      isReady(xx, px, gx) {
        const Zx = gx && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const xx = Zx ? gx._drawWrapper : this._drawWrapper;
          if (xx.effect && xx._wasPreviouslyReady && xx._wasPreviouslyUsingInstances === px) return !0
        }
        const Ux = this.pG(),
          Fx = Ux.uN(),
          zx = [],
          kx = [];
        let sx = null,
          lx = this._shaderPath,
          cx = this._options.uniforms,
          vx = this._options.uniformBuffers,
          dx = this._options.samplers;
        Fx.getCaps().multiview && Ux.activeCamera && Ux.activeCamera.outputRenderTarget && Ux.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, zx.push("#define MULTIVIEW"), -1 !== cx.indexOf("viewProjection") && -1 === cx.indexOf("viewProjectionR") && cx.push("viewProjectionR"));
        for (let Px = 0; Px < this._options.defines.length; Px++) {
          const xx = 0 === this._options.defines[Px].indexOf("#define") ? this._options.defines[Px] : `#define ${this._options.defines[Px]}`;
          zx.push(xx)
        }
        for (let Px = 0; Px < this._options.attributes.length; Px++) kx.push(this._options.attributes[Px]);
        if (xx && xx.isVerticesDataPresent(bx.h.ColorKind) && (-1 === kx.indexOf(bx.h.ColorKind) && kx.push(bx.h.ColorKind), zx.push("#define VERTEXCOLOR")), px && (zx.push("#define INSTANCES"), (0, wx.pb)(kx, this._materialHelperNeedsPreviousMatrices), xx?.hasThinInstances && (zx.push("#define THIN_INSTANCES"), xx && xx.isVerticesDataPresent(bx.h.ColorInstanceKind) && (kx.push(bx.h.ColorInstanceKind), zx.push("#define INSTANCESCOLOR")))), xx && xx.useBones && xx.computeBonesUsingShaders && xx.skeleton) {
          kx.push(bx.h.MatricesIndicesKind), kx.push(bx.h.MatricesWeightsKind), xx.numBoneInfluencers > 4 && (kx.push(bx.h.MatricesIndicesExtraKind), kx.push(bx.h.MatricesWeightsExtraKind));
          const px = xx.skeleton;
          zx.push("#define NUM_BONE_INFLUENCERS " + xx.numBoneInfluencers), sx = new fx.c, sx.addCPUSkinningFallback(0, xx), px.isUsingTextureForMatrices ? (zx.push("#define BONETEXTURE"), -1 === cx.indexOf("boneTextureInfo") && cx.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (zx.push("#define BonesPerMesh " + (px.bones.length + 1)), -1 === cx.indexOf("mBones") && cx.push("mBones"))
        } else zx.push("#define NUM_BONE_INFLUENCERS 0");
        let Yx = 0;
        const qx = xx ? xx.morphTargetManager : null;
        if (qx) {
          const px = -1 !== zx.indexOf("#define UV1"),
            gx = -1 !== zx.indexOf("#define UV2"),
            Zx = -1 !== zx.indexOf("#define TANGENT"),
            Px = -1 !== zx.indexOf("#define NORMAL"),
            Ux = -1 !== zx.indexOf("#define VERTEXCOLOR");
          Yx = (0, wx.R)(qx, zx, kx, xx, !0, Px, Zx, px, gx, Ux), qx.isUsingTextureForTargets && (-1 === cx.indexOf("morphTargetTextureIndices") && cx.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), Yx > 0 && (cx = cx.slice(), cx.push("morphTargetInfluences"), cx.push("morphTargetCount"), cx.push("morphTargetTextureInfo"), cx.push("morphTargetTextureIndices"))
        } else zx.push("#define NUM_MORPH_INFLUENCERS 0");
        if (xx) {
          const gx = xx.bakedVertexAnimationManager;
          gx && gx.isEnabled && (zx.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === cx.indexOf("bakedVertexAnimationSettings") && cx.push("bakedVertexAnimationSettings"), -1 === cx.indexOf("bakedVertexAnimationTextureSizeInverted") && cx.push("bakedVertexAnimationTextureSizeInverted"), -1 === cx.indexOf("bakedVertexAnimationTime") && cx.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), px && kx.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const Px in this._textures)
          if (!this._textures[Px].isReady()) return !1;
        for (const Px in this._internalTextures)
          if (!this._internalTextures[Px].isReady) return !1;
        xx && this.needAlphaTestingForMesh(xx) && zx.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, ax.d)(cx), (0, ax.m)(this, Ux, zx)), Ux.fogEnabled && xx?.applyFog && Ux.fogMode !== Px.d.FOGMODE_NONE && (zx.push("#define FOG"), -1 === cx.indexOf("view") && cx.push("view"), -1 === cx.indexOf("vFogInfos") && cx.push("vFogInfos"), -1 === cx.indexOf("vFogColor") && cx.push("vFogColor")), this._useLogarithmicDepth && (zx.push("#define LOGARITHMICDEPTH"), -1 === cx.indexOf("logarithmicDepthConstant") && cx.push("logarithmicDepthConstant"));
        const hx = gx ? gx.getRenderingMesh() : xx;
        if (hx && this.useVertexPulling) {
          const xx = hx.geometry;
          xx && (this._vertexPullingMetadata = (0, Nx.c)(xx), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((xx, px) => {
            cx.push(`vp_${px}_info`)
          }))), zx.push("#define USE_VERTEX_PULLING");
          const px = hx.geometry?.getIndexBuffer();
          px && !hx.isUnIndexed && (zx.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), px.is32Bits && zx.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (cx = cx.slice(), vx = vx.slice(), dx = dx.slice(), lx = this.customShaderNameResolve(this.name, cx, vx, dx, zx, kx));
        const nx = Zx ? gx._getDrawWrapper(void 0, !0) : this._drawWrapper,
          ox = nx?.effect ?? null,
          Lx = nx?.defines ?? null,
          Tx = zx.join("\n");
        let Cx = ox;
        return Lx !== Tx && (Cx = Fx.createEffect(lx, {
          attributes: kx,
          uniformsNames: cx,
          uniformBuffersNames: vx,
          samplers: dx,
          defines: Tx,
          fallbacks: sx,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: Yx
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, Fx), Zx ? gx.setEffect(Cx, Tx, this._materialContext) : nx && nx.setEffect(Cx, Tx), this._onEffectCreatedObservable && (Ix.effect = Cx, Ix.subMesh = gx ?? xx?.iH[0] ?? null, this._onEffectCreatedObservable.notifyObservers(Ix))), nx._wasPreviouslyUsingInstances = !!px, !!Cx?.isReady() && (ox !== Cx && Ux.resetCachedMaterial(), nx._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(xx, px) {
        const gx = px ?? this.getEffect();
        if (!gx) return;
        const Zx = this._options.uniforms; - 1 !== Zx.indexOf("world") && gx.setMatrix("world", xx);
        const Px = this.pG(); - 1 !== Zx.indexOf("worldView") && (xx.multiplyToRef(Px.getViewMatrix(), this._cachedWorldViewMatrix), gx.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== Zx.indexOf("worldViewProjection") && (xx.multiplyToRef(Px.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), gx.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== Zx.indexOf("view") && gx.setMatrix("view", Px.getViewMatrix())
      }
      bindForSubMesh(xx, px, gx) {
        this.bind(xx, px, gx._drawWrapperOverride?.effect, gx)
      }
      bind(xx, px, gx, Zx) {
        const Px = Zx && this._storeEffectOnSubMeshes,
          Ux = gx ?? (Px ? Zx.effect : this.getEffect());
        if (!Ux) return;
        const bx = this.pG();
        this._activeEffect = Ux, this.bindOnlyWorldMatrix(xx, gx);
        const Fx = this._options.uniformBuffers;
        let fx = !1;
        if (Ux && Fx && Fx.length > 0 && bx.uN().supportsUniformBuffers)
          for (let kx = 0; kx < Fx.length; ++kx) {
            switch (Fx[kx]) {
              case "Mesh":
                px && (px.getMeshUniformBuffer().bindToEffect(Ux, "Mesh"), px.transferToEffect(xx));
                break;
              case "Scene":
                (0, wx.x)(Ux, bx.getSceneUniformBuffer()), bx.finalizeSceneUbo(), fx = !0
            }
          }
        const zx = px && Px ? this._mustRebind(bx, Ux, Zx, px.visibility) : bx.getCachedMaterial() !== this;
        if (Ux && zx) {
          let xx;
          for (xx in fx || -1 === this._options.uniforms.indexOf("view") || Ux.setMatrix("view", bx.getViewMatrix()), fx || -1 === this._options.uniforms.indexOf("projection") || Ux.setMatrix("projection", bx.getProjectionMatrix()), fx || -1 === this._options.uniforms.indexOf("viewProjection") || (Ux.setMatrix("viewProjection", bx.getTransformMatrix()), this._multiview && Ux.setMatrix("viewProjectionR", bx._transformMatrixR)), bx.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && Ux.setVector3("cameraPosition", bx.activeCamera.globalPosition), (0, wx.h)(px, Ux), (0, ax.f)(Ux, this, bx), this._vertexPullingMetadata && (0, Nx.b)(Ux, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, wx.u)(Px ? Zx.materialDefines : Ux.defines, Ux, bx), px && (0, wx.j)(bx, px, Ux), this._textures) Ux.setTexture(xx, this._textures[xx]);
          for (xx in this._internalTextures) Ux._bindTexture(xx, this._internalTextures[xx]);
          for (xx in this._textureArrays) Ux.setTextureArray(xx, this._textureArrays[xx]);
          for (xx in this._ints) Ux.setInt(xx, this._ints[xx]);
          for (xx in this._uints) Ux.setUInt(xx, this._uints[xx]);
          for (xx in this._floats) Ux.setFloat(xx, this._floats[xx]);
          for (xx in this._floatsArrays) Ux.setArray(xx, this._floatsArrays[xx]);
          for (xx in this._colors3) Ux.setColor3(xx, this._colors3[xx]);
          for (xx in this._colors3Arrays) Ux.setArray3(xx, this._colors3Arrays[xx]);
          for (xx in this._colors4) {
            const px = this._colors4[xx];
            Ux.setFloat4(xx, px.r, px.g, px.b, px.a)
          }
          for (xx in this._colors4Arrays) Ux.setArray4(xx, this._colors4Arrays[xx]);
          for (xx in this._vectors2) Ux.setVector2(xx, this._vectors2[xx]);
          for (xx in this._vectors3) Ux.setVector3(xx, this._vectors3[xx]);
          for (xx in this._vectors4) Ux.setVector4(xx, this._vectors4[xx]);
          for (xx in this._quaternions) Ux.setQuaternion(xx, this._quaternions[xx]);
          for (xx in this._matrices) Ux.setMatrix(xx, this._matrices[xx]);
          for (xx in this._matrixArrays) Ux.setMatrices(xx, this._matrixArrays[xx]);
          for (xx in this._matrices3x3) Ux.setMatrix3x3(xx, this._matrices3x3[xx]);
          for (xx in this._matrices2x2) Ux.setMatrix2x2(xx, this._matrices2x2[xx]);
          for (xx in this._vectors2Arrays) Ux.setArray2(xx, this._vectors2Arrays[xx]);
          for (xx in this._vectors3Arrays) Ux.setArray3(xx, this._vectors3Arrays[xx]);
          for (xx in this._vectors4Arrays) Ux.setArray4(xx, this._vectors4Arrays[xx]);
          for (xx in this._quaternionsArrays) Ux.setArray4(xx, this._quaternionsArrays[xx]);
          for (xx in this._uniformBuffers) {
            const px = this._uniformBuffers[xx].getBuffer();
            px && Ux.bindUniformBuffer(px, xx)
          }
          const gx = bx.uN(),
            Fx = gx.setExternalTexture;
          if (Fx)
            for (xx in this._externalTextures) Fx.call(gx, xx, this._externalTextures[xx]);
          const zx = gx.setTextureSampler;
          if (zx)
            for (xx in this._textureSamplers) zx.call(gx, xx, this._textureSamplers[xx]);
          const kx = gx.setStorageBuffer;
          if (kx)
            for (xx in this._storageBuffers) kx.call(gx, xx, this._storageBuffers[xx])
        }
        if (Ux && px && (zx || !this.isFrozen)) {
          (0, wx.w)(px, Ux), px.morphTargetManager && px.morphTargetManager.isUsingTextureForTargets && px.morphTargetManager._bind(Ux);
          const xx = px.bakedVertexAnimationManager;
          if (xx && xx.isEnabled) {
            const xx = Px ? Zx._drawWrapper : this._drawWrapper;
            px.bakedVertexAnimationManager?.bind(Ux, !!xx._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(px, Ux, Zx)
      }
      getActiveTextures() {
        const xx = super.getActiveTextures();
        for (const px in this._textures) xx.push(this._textures[px]);
        for (const px in this._textureArrays) {
          const gx = this._textureArrays[px];
          for (let px = 0; px < gx.length; px++) xx.push(gx[px])
        }
        return xx
      }
      hasTexture(xx) {
        if (super.hasTexture(xx)) return !0;
        for (const gx in this._textures)
          if (this._textures[gx] === xx) return !0;
        const px = xx.getInternalTexture();
        for (const gx in this._internalTextures)
          if (this._internalTextures[gx] === px) return !0;
        for (const gx in this._textureArrays) {
          const px = this._textureArrays[gx];
          for (let gx = 0; gx < px.length; gx++)
            if (px[gx] === xx) return !0
        }
        return !1
      }
      clone(xx) {
        const px = Zx.e.Clone((() => new cx(xx, this.pG(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        px.name = xx, px.id = xx, "object" === typeof px._shaderPath && (px._shaderPath = {
          ...px._shaderPath
        }), this._options = {
          ...this._options
        };
        const gx = Object.keys(this._options);
        for (const Zx of gx) {
          const xx = this._options[Zx];
          Array.isArray(xx) && (this._options[Zx] = xx.slice(0))
        }
        this.stencil.copyTo(px.stencil);
        for (const Zx in this._textures) px.setTexture(Zx, this._textures[Zx]);
        for (const Zx in this._internalTextures) px.setInternalTexture(Zx, this._internalTextures[Zx]);
        for (const Zx in this._textureArrays) px.setTextureArray(Zx, this._textureArrays[Zx]);
        for (const Zx in this._externalTextures) px.setExternalTexture(Zx, this._externalTextures[Zx]);
        for (const Zx in this._ints) px.setInt(Zx, this._ints[Zx]);
        for (const Zx in this._uints) px.setUInt(Zx, this._uints[Zx]);
        for (const Zx in this._floats) px.setFloat(Zx, this._floats[Zx]);
        for (const Zx in this._floatsArrays) px.setFloats(Zx, this._floatsArrays[Zx]);
        for (const Zx in this._colors3) px.setColor3(Zx, this._colors3[Zx]);
        for (const Zx in this._colors3Arrays) px._colors3Arrays[Zx] = this._colors3Arrays[Zx];
        for (const Zx in this._colors4) px.setColor4(Zx, this._colors4[Zx]);
        for (const Zx in this._colors4Arrays) px._colors4Arrays[Zx] = this._colors4Arrays[Zx];
        for (const Zx in this._vectors2) px.setVector2(Zx, this._vectors2[Zx]);
        for (const Zx in this._vectors3) px.setVector3(Zx, this._vectors3[Zx]);
        for (const Zx in this._vectors4) px.setVector4(Zx, this._vectors4[Zx]);
        for (const Zx in this._quaternions) px.setQuaternion(Zx, this._quaternions[Zx]);
        for (const Zx in this._quaternionsArrays) px._quaternionsArrays[Zx] = this._quaternionsArrays[Zx];
        for (const Zx in this._matrices) px.setMatrix(Zx, this._matrices[Zx]);
        for (const Zx in this._matrixArrays) px._matrixArrays[Zx] = this._matrixArrays[Zx].slice();
        for (const Zx in this._matrices3x3) px.setMatrix3x3(Zx, this._matrices3x3[Zx]);
        for (const Zx in this._matrices2x2) px.setMatrix2x2(Zx, this._matrices2x2[Zx]);
        for (const Zx in this._vectors2Arrays) px.setArray2(Zx, this._vectors2Arrays[Zx]);
        for (const Zx in this._vectors3Arrays) px.setArray3(Zx, this._vectors3Arrays[Zx]);
        for (const Zx in this._vectors4Arrays) px.setArray4(Zx, this._vectors4Arrays[Zx]);
        for (const Zx in this._uniformBuffers) px.setUniformBuffer(Zx, this._uniformBuffers[Zx]);
        for (const Zx in this._textureSamplers) px.setTextureSampler(Zx, this._textureSamplers[Zx]);
        for (const Zx in this._storageBuffers) px.setStorageBuffer(Zx, this._storageBuffers[Zx]);
        return px
      }
      dispose(xx, px, gx) {
        if (px) {
          let xx;
          for (xx in this._textures) this._textures[xx].dispose();
          for (xx in this._internalTextures) this._internalTextures[xx].dispose();
          for (xx in this._textureArrays) {
            const px = this._textureArrays[xx];
            for (let xx = 0; xx < px.length; xx++) px[xx].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(xx, px, gx)
      }
      serialize() {
        const xx = Zx.e.Serialize(this);
        let px;
        for (px in xx.customType = "BABYLON.ShaderMaterial", xx.uniqueId = this.uniqueId, xx.options = this._options, xx.shaderPath = this._shaderPath, xx.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, xx.stencil = this.stencil.serialize(), xx.textures = {}, this._textures) xx.textures[px] = this._textures[px].serialize();
        for (px in xx.textureArrays = {}, this._textureArrays) {
          xx.textureArrays[px] = [];
          const gx = this._textureArrays[px];
          for (let Zx = 0; Zx < gx.length; Zx++) xx.textureArrays[px].push(gx[Zx].serialize())
        }
        for (px in xx.ints = {}, this._ints) xx.ints[px] = this._ints[px];
        for (px in xx.uints = {}, this._uints) xx.uints[px] = this._uints[px];
        for (px in xx.floats = {}, this._floats) xx.floats[px] = this._floats[px];
        for (px in xx.floatsArrays = {}, this._floatsArrays) xx.floatsArrays[px] = this._floatsArrays[px];
        for (px in xx.colors3 = {}, this._colors3) {
          const gx = this._colors3[px];
          xx.colors3[px] = [gx.r, gx.g, gx.b]
        }
        for (px in xx.colors3Arrays = {}, this._colors3Arrays) xx.colors3Arrays[px] = this._colors3Arrays[px];
        for (px in xx.colors4 = {}, this._colors4) {
          const gx = this._colors4[px];
          xx.colors4[px] = [gx.r, gx.g, gx.b, gx.a]
        }
        for (px in xx.colors4Arrays = {}, this._colors4Arrays) xx.colors4Arrays[px] = this._colors4Arrays[px];
        for (px in xx.vectors2 = {}, this._vectors2) {
          const gx = this._vectors2[px];
          xx.vectors2[px] = [gx.x, gx.y]
        }
        for (px in xx.vectors3 = {}, this._vectors3) {
          const gx = this._vectors3[px];
          xx.vectors3[px] = [gx.x, gx.y, gx.z]
        }
        for (px in xx.vectors4 = {}, this._vectors4) {
          const gx = this._vectors4[px];
          xx.vectors4[px] = [gx.x, gx.y, gx.z, gx.w]
        }
        for (px in xx.quaternions = {}, this._quaternions) xx.quaternions[px] = this._quaternions[px].dbx();
        for (px in xx.matrices = {}, this._matrices) xx.matrices[px] = this._matrices[px].dbx();
        for (px in xx.matrixArray = {}, this._matrixArrays) xx.matrixArray[px] = this._matrixArrays[px];
        for (px in xx.matrices3x3 = {}, this._matrices3x3) xx.matrices3x3[px] = this._matrices3x3[px];
        for (px in xx.matrices2x2 = {}, this._matrices2x2) xx.matrices2x2[px] = this._matrices2x2[px];
        for (px in xx.vectors2Arrays = {}, this._vectors2Arrays) xx.vectors2Arrays[px] = this._vectors2Arrays[px];
        for (px in xx.vectors3Arrays = {}, this._vectors3Arrays) xx.vectors3Arrays[px] = this._vectors3Arrays[px];
        for (px in xx.vectors4Arrays = {}, this._vectors4Arrays) xx.vectors4Arrays[px] = this._vectors4Arrays[px];
        for (px in xx.quaternionsArrays = {}, this._quaternionsArrays) xx.quaternionsArrays[px] = this._quaternionsArrays[px];
        return xx
      }
    }

    function vx(xx, px, gx) {
      const Px = Zx.e.Parse((() => new cx(xx.name, px, xx.shaderPath, xx.options, xx.storeEffectOnSubMeshes)), xx, px, gx);
      let bx;
      for (bx in xx.stencil && Px.stencil.parse(xx.stencil, px, gx), xx.textures) Px.setTexture(bx, Fx.e.Parse(xx.textures[bx], px, gx));
      for (bx in xx.textureArrays) {
        const Zx = xx.textureArrays[bx],
          Ux = [];
        for (let xx = 0; xx < Zx.length; xx++) Ux.push(Fx.e.Parse(Zx[xx], px, gx));
        Px.setTextureArray(bx, Ux)
      }
      for (bx in xx.ints) Px.setInt(bx, xx.ints[bx]);
      for (bx in xx.uints) Px.setUInt(bx, xx.uints[bx]);
      for (bx in xx.floats) Px.setFloat(bx, xx.floats[bx]);
      for (bx in xx.floatsArrays) Px.setFloats(bx, xx.floatsArrays[bx]);
      for (bx in xx.colors3) {
        const px = xx.colors3[bx];
        Px.setColor3(bx, {
          r: px[0],
          g: px[1],
          b: px[2]
        })
      }
      for (bx in xx.colors3Arrays) {
        const px = xx.colors3Arrays[bx].reduce(((xx, px, gx) => (gx % 3 === 0 ? xx.push([px]) : xx[xx.length - 1].push(px), xx)), []).map((xx => ({
          r: xx[0],
          g: xx[1],
          b: xx[2]
        })));
        Px.setColor3Array(bx, px)
      }
      for (bx in xx.colors4) {
        const px = xx.colors4[bx];
        Px.setColor4(bx, {
          r: px[0],
          g: px[1],
          b: px[2],
          a: px[3]
        })
      }
      for (bx in xx.colors4Arrays) {
        const px = xx.colors4Arrays[bx].reduce(((xx, px, gx) => (gx % 4 === 0 ? xx.push([px]) : xx[xx.length - 1].push(px), xx)), []).map((xx => ({
          r: xx[0],
          g: xx[1],
          b: xx[2],
          a: xx[3]
        })));
        Px.setColor4Array(bx, px)
      }
      for (bx in xx.vectors2) {
        const px = xx.vectors2[bx];
        Px.setVector2(bx, {
          x: px[0],
          y: px[1]
        })
      }
      for (bx in xx.vectors3) {
        const px = xx.vectors3[bx];
        Px.setVector3(bx, {
          x: px[0],
          y: px[1],
          z: px[2]
        })
      }
      for (bx in xx.vectors4) {
        const px = xx.vectors4[bx];
        Px.setVector4(bx, {
          x: px[0],
          y: px[1],
          z: px[2],
          w: px[3]
        })
      }
      for (bx in xx.quaternions) Px.setQuaternion(bx, Ux.d.FromArray(xx.quaternions[bx]));
      for (bx in xx.matrices) Px.setMatrix(bx, Ux.b.FromArray(xx.matrices[bx]));
      const fx = Px;
      for (bx in xx.matrixArray) fx._matrixArrays[bx] = new Float32Array(xx.matrixArray[bx]);
      for (bx in xx.matrices3x3) Px.setMatrix3x3(bx, xx.matrices3x3[bx]);
      for (bx in xx.matrices2x2) Px.setMatrix2x2(bx, xx.matrices2x2[bx]);
      for (bx in xx.vectors2Arrays) Px.setArray2(bx, xx.vectors2Arrays[bx]);
      for (bx in xx.vectors3Arrays) Px.setArray3(bx, xx.vectors3Arrays[bx]);
      for (bx in xx.vectors4Arrays) Px.setArray4(bx, xx.vectors4Arrays[bx]);
      for (bx in xx.quaternionsArrays) Px.setArray4(bx, xx.quaternionsArrays[bx]);
      return Px
    }
    async function dx(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
      return await new Promise(((Px, Ux) => {
        const bx = new zx.d;
        bx.addEventListener("readystatechange", (() => {
          if (4 == bx.readyState)
            if (200 == bx.status) {
              const px = vx(JSON.parse(bx.responseText), gx || sx.b.LastCreatedScene, Zx);
              xx && (px.name = xx), Px(px)
            } else Ux("Unable to load the ShaderMaterial")
        })), bx.open("GET", px), bx.send()
      }))
    }
    async function Yx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const Zx = this?.SnippetUrl ?? cx.SnippetUrl;
      return await new Promise(((Px, Ux) => {
        const bx = new zx.d;
        bx.addEventListener("readystatechange", (() => {
          if (4 == bx.readyState)
            if (200 == bx.status) {
              const Zx = JSON.parse(JSON.parse(bx.responseText).jsonPayload),
                Ux = vx(JSON.parse(Zx.shaderMaterial), px || sx.b.LastCreatedScene, gx);
              Ux.snippetId = xx, Px(Ux)
            } else Ux("Unable to load the snippet " + xx)
        })), bx.open("GET", Zx + "/" + xx.replace(/#/g, "/")), bx.send()
      }))
    }
    cx.SnippetUrl = "https://snippet.babylonjs.com";
    const qx = Yx;
    let hx = !1;

    function nx() {
      hx || (hx = !0, cx.Parse = vx, cx.ParseFromFileAsync = dx, cx.ParseFromSnippetAsync = Yx, cx.CreateFromSnippetAsync = qx, (0, lx.f)("BABYLON.ShaderMaterial", cx))
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);