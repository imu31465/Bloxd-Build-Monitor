export const id = 313;
export const ids = [313];
export const modules = {
  43248: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => cr,
      f: () => jr,
      j: () => wr,
      k: () => xr,
      o: () => vr,
      s: () => Zr
    });
    var pr = tr(42797),
      sr = tr(42863),
      Kr = tr(39282),
      Cr = tr(42911),
      br = tr(43254),
      kr = tr(43135),
      Sr = tr(42813),
      Rr = tr(43131),
      Nr = tr(39303),
      yr = tr(43117),
      qr = tr(43108),
      Br = tr(43152),
      ar = tr(39332);
    const er = {
      effect: null,
      subMesh: null
    };
    class Zr extends Rr.b {
      constructor(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(rr, Lr, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new Kr.c, this._cachedWorldViewProjectionMatrix = new Kr.c, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = tr, this._options = {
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
          ...pr
        }
      }
      get shaderPath() {
        return this._shaderPath
      }
      set shaderPath(rr) {
        this._shaderPath = rr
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
      _checkUniform(rr) {
        -1 === this._options.uniforms.indexOf(rr) && this._options.uniforms.push(rr)
      }
      setTexture(rr, Lr) {
        return -1 === this._options.samplers.indexOf(rr) && this._options.samplers.push(rr), this._textures[rr] = Lr, this
      }
      setInternalTexture(rr, Lr) {
        return -1 === this._options.samplers.indexOf(rr) && this._options.samplers.push(rr), this._internalTextures[rr] = Lr, this
      }
      removeTexture(rr) {
        delete this._textures[rr]
      }
      setTextureArray(rr, Lr) {
        return -1 === this._options.samplers.indexOf(rr) && this._options.samplers.push(rr), this._checkUniform(rr), this._textureArrays[rr] = Lr, this
      }
      setExternalTexture(rr, Lr) {
        return -1 === this._options.externalTextures.indexOf(rr) && this._options.externalTextures.push(rr), this._externalTextures[rr] = Lr, this
      }
      setFloat(rr, Lr) {
        return this._checkUniform(rr), this._floats[rr] = Lr, this
      }
      setInt(rr, Lr) {
        return this._checkUniform(rr), this._ints[rr] = Lr, this
      }
      setUInt(rr, Lr) {
        return this._checkUniform(rr), this._uints[rr] = Lr, this
      }
      setFloats(rr, Lr) {
        return this._checkUniform(rr), this._floatsArrays[rr] = Lr, this
      }
      setColor3(rr, Lr) {
        return this._checkUniform(rr), this._colors3[rr] = Lr, this
      }
      setColor3Array(rr, Lr) {
        return this._checkUniform(rr), this._colors3Arrays[rr] = Lr.reduce(((rr, Lr) => (rr.push(Lr.r, Lr.g, Lr.b), rr)), []), this
      }
      setColor4(rr, Lr) {
        return this._checkUniform(rr), this._colors4[rr] = Lr, this
      }
      setColor4Array(rr, Lr) {
        return this._checkUniform(rr), this._colors4Arrays[rr] = Lr.reduce(((rr, Lr) => (rr.push(Lr.r, Lr.g, Lr.b, Lr.a), rr)), []), this
      }
      setVector2(rr, Lr) {
        return this._checkUniform(rr), this._vectors2[rr] = Lr, this
      }
      setVector3(rr, Lr) {
        return this._checkUniform(rr), this._vectors3[rr] = Lr, this
      }
      setVector4(rr, Lr) {
        return this._checkUniform(rr), this._vectors4[rr] = Lr, this
      }
      setQuaternion(rr, Lr) {
        return this._checkUniform(rr), this._quaternions[rr] = Lr, this
      }
      setQuaternionArray(rr, Lr) {
        return this._checkUniform(rr), this._quaternionsArrays[rr] = Lr.reduce(((rr, Lr) => (Lr.toArray(rr, rr.length), rr)), []), this
      }
      setMatrix(rr, Lr) {
        return this._checkUniform(rr), this._matrices[rr] = Lr, this
      }
      setMatrices(rr, Lr) {
        this._checkUniform(rr);
        const tr = new Float32Array(16 * Lr.length);
        for (let pr = 0; pr < Lr.length; pr++) {
          Lr[pr].copyToArray(tr, 16 * pr)
        }
        return this._matrixArrays[rr] = tr, this
      }
      setMatrix3x3(rr, Lr) {
        return this._checkUniform(rr), this._matrices3x3[rr] = Lr, this
      }
      setMatrix2x2(rr, Lr) {
        return this._checkUniform(rr), this._matrices2x2[rr] = Lr, this
      }
      setArray2(rr, Lr) {
        return this._checkUniform(rr), this._vectors2Arrays[rr] = Lr, this
      }
      setArray3(rr, Lr) {
        return this._checkUniform(rr), this._vectors3Arrays[rr] = Lr, this
      }
      setArray4(rr, Lr) {
        return this._checkUniform(rr), this._vectors4Arrays[rr] = Lr, this
      }
      setUniformBuffer(rr, Lr) {
        return -1 === this._options.uniformBuffers.indexOf(rr) && this._options.uniformBuffers.push(rr), this._uniformBuffers[rr] = Lr, this
      }
      setTextureSampler(rr, Lr) {
        return -1 === this._options.samplerObjects.indexOf(rr) && this._options.samplerObjects.push(rr), this._textureSamplers[rr] = Lr, this
      }
      setStorageBuffer(rr, Lr) {
        return -1 === this._options.storageBuffers.indexOf(rr) && this._options.storageBuffers.push(rr), this._storageBuffers[rr] = Lr, this
      }
      setDefine(rr, Lr) {
        const tr = rr.trimEnd() + " ",
          pr = this.options.defines.findIndex((Lr => Lr === rr || Lr.startsWith(tr)));
        return pr >= 0 && this.options.defines.splice(pr, 1), ("boolean" !== typeof Lr || Lr) && this.options.defines.push(tr + Lr), this
      }
      isReadyForSubMesh(rr, Lr, tr) {
        return this.isReady(rr, tr, Lr)
      }
      isReady(rr, Lr, tr) {
        const pr = tr && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const rr = pr ? tr._drawWrapper : this._drawWrapper;
          if (rr.effect && rr._wasPreviouslyReady && rr._wasPreviouslyUsingInstances === Lr) return !0
        }
        const Kr = this.rM(),
          br = Kr.zB(),
          Sr = [],
          Rr = [];
        let Nr = null,
          ar = this._shaderPath,
          Zr = this._options.uniforms,
          vr = this._options.uniformBuffers,
          wr = this._options.samplers;
        br.getCaps().multiview && Kr.activeCamera && Kr.activeCamera.outputRenderTarget && Kr.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, Sr.push("#define MULTIVIEW"), -1 !== Zr.indexOf("viewProjection") && -1 === Zr.indexOf("viewProjectionR") && Zr.push("viewProjectionR"));
        for (let sr = 0; sr < this._options.defines.length; sr++) {
          const rr = 0 === this._options.defines[sr].indexOf("#define") ? this._options.defines[sr] : `#define ${this._options.defines[sr]}`;
          Sr.push(rr)
        }
        for (let sr = 0; sr < this._options.attributes.length; sr++) Rr.push(this._options.attributes[sr]);
        if (rr && rr.isVerticesDataPresent(Cr.m.ColorKind) && (-1 === Rr.indexOf(Cr.m.ColorKind) && Rr.push(Cr.m.ColorKind), Sr.push("#define VERTEXCOLOR")), Lr && (Sr.push("#define INSTANCES"), (0, qr.qb)(Rr, this._materialHelperNeedsPreviousMatrices), rr?.hasThinInstances && (Sr.push("#define THIN_INSTANCES"), rr && rr.isVerticesDataPresent(Cr.m.ColorInstanceKind) && (Rr.push(Cr.m.ColorInstanceKind), Sr.push("#define INSTANCESCOLOR")))), rr && rr.useBones && rr.computeBonesUsingShaders && rr.skeleton) {
          Rr.push(Cr.m.MatricesIndicesKind), Rr.push(Cr.m.MatricesWeightsKind), rr.numBoneInfluencers > 4 && (Rr.push(Cr.m.MatricesIndicesExtraKind), Rr.push(Cr.m.MatricesWeightsExtraKind));
          const Lr = rr.skeleton;
          Sr.push("#define NUM_BONE_INFLUENCERS " + rr.numBoneInfluencers), Nr = new kr.d, Nr.addCPUSkinningFallback(0, rr), Lr.isUsingTextureForMatrices ? (Sr.push("#define BONETEXTURE"), -1 === Zr.indexOf("boneTextureInfo") && Zr.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (Sr.push("#define BonesPerMesh " + (Lr.bones.length + 1)), -1 === Zr.indexOf("mBones") && Zr.push("mBones"))
        } else Sr.push("#define NUM_BONE_INFLUENCERS 0");
        let xr = 0;
        const jr = rr ? rr.morphTargetManager : null;
        if (jr) {
          const Lr = -1 !== Sr.indexOf("#define UV1"),
            tr = -1 !== Sr.indexOf("#define UV2"),
            pr = -1 !== Sr.indexOf("#define TANGENT"),
            sr = -1 !== Sr.indexOf("#define NORMAL"),
            Kr = -1 !== Sr.indexOf("#define VERTEXCOLOR");
          xr = (0, qr.P)(jr, Sr, Rr, rr, !0, sr, pr, Lr, tr, Kr), jr.isUsingTextureForTargets && (-1 === Zr.indexOf("morphTargetTextureIndices") && Zr.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), xr > 0 && (Zr = Zr.slice(), Zr.push("morphTargetInfluences"), Zr.push("morphTargetCount"), Zr.push("morphTargetTextureInfo"), Zr.push("morphTargetTextureIndices"))
        } else Sr.push("#define NUM_MORPH_INFLUENCERS 0");
        if (rr) {
          const tr = rr.bakedVertexAnimationManager;
          tr && tr.isEnabled && (Sr.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === Zr.indexOf("bakedVertexAnimationSettings") && Zr.push("bakedVertexAnimationSettings"), -1 === Zr.indexOf("bakedVertexAnimationTextureSizeInverted") && Zr.push("bakedVertexAnimationTextureSizeInverted"), -1 === Zr.indexOf("bakedVertexAnimationTime") && Zr.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), Lr && Rr.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const sr in this._textures)
          if (!this._textures[sr].isReady()) return !1;
        for (const sr in this._internalTextures)
          if (!this._internalTextures[sr].isReady) return !1;
        rr && this.needAlphaTestingForMesh(rr) && Sr.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, yr.d)(Zr), (0, yr.j)(this, Kr, Sr)), Kr.fogEnabled && rr?.applyFog && Kr.fogMode !== sr.f.FOGMODE_NONE && (Sr.push("#define FOG"), -1 === Zr.indexOf("view") && Zr.push("view"), -1 === Zr.indexOf("vFogInfos") && Zr.push("vFogInfos"), -1 === Zr.indexOf("vFogColor") && Zr.push("vFogColor")), this._useLogarithmicDepth && (Sr.push("#define LOGARITHMICDEPTH"), -1 === Zr.indexOf("logarithmicDepthConstant") && Zr.push("logarithmicDepthConstant"));
        const gr = tr ? tr.getRenderingMesh() : rr;
        if (gr && this.useVertexPulling) {
          const rr = gr.geometry;
          rr && (this._vertexPullingMetadata = (0, Br.d)(rr), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((rr, Lr) => {
            Zr.push(`vp_${Lr}_info`)
          }))), Sr.push("#define USE_VERTEX_PULLING");
          const Lr = gr.geometry?.getIndexBuffer();
          Lr && !gr.isUnIndexed && (Sr.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), Lr.is32Bits && Sr.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (Zr = Zr.slice(), vr = vr.slice(), wr = wr.slice(), ar = this.customShaderNameResolve(this.name, Zr, vr, wr, Sr, Rr));
        const cr = pr ? tr._getDrawWrapper(void 0, !0) : this._drawWrapper,
          lr = cr?.effect ?? null,
          fr = cr?.defines ?? null,
          ur = Sr.join("\n");
        let Hr = lr;
        return fr !== ur && (Hr = br.createEffect(ar, {
          attributes: Rr,
          uniformsNames: Zr,
          uniformBuffersNames: vr,
          samplers: wr,
          defines: ur,
          fallbacks: Nr,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: xr
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, br), pr ? tr.setEffect(Hr, ur, this._materialContext) : cr && cr.setEffect(Hr, ur), this._onEffectCreatedObservable && (er.effect = Hr, er.subMesh = tr ?? rr?.hY[0] ?? null, this._onEffectCreatedObservable.notifyObservers(er))), cr._wasPreviouslyUsingInstances = !!Lr, !!Hr?.isReady() && (lr !== Hr && Kr.resetCachedMaterial(), cr._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(rr, Lr) {
        const tr = Lr ?? this.getEffect();
        if (!tr) return;
        const pr = this._options.uniforms; - 1 !== pr.indexOf("world") && tr.setMatrix("world", rr);
        const sr = this.rM(); - 1 !== pr.indexOf("worldView") && (rr.multiplyToRef(sr.getViewMatrix(), this._cachedWorldViewMatrix), tr.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== pr.indexOf("worldViewProjection") && (rr.multiplyToRef(sr.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), tr.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== pr.indexOf("view") && tr.setMatrix("view", sr.getViewMatrix())
      }
      bindForSubMesh(rr, Lr, tr) {
        this.bind(rr, Lr, tr._drawWrapperOverride?.effect, tr)
      }
      bind(rr, Lr, tr, pr) {
        const sr = pr && this._storeEffectOnSubMeshes,
          Kr = tr ?? (sr ? pr.effect : this.getEffect());
        if (!Kr) return;
        const Cr = this.rM();
        this._activeEffect = Kr, this.bindOnlyWorldMatrix(rr, tr);
        const br = this._options.uniformBuffers;
        let kr = !1;
        if (Kr && br && br.length > 0 && Cr.zB().supportsUniformBuffers)
          for (let Rr = 0; Rr < br.length; ++Rr) {
            switch (br[Rr]) {
              case "Mesh":
                Lr && (Lr.getMeshUniformBuffer().bindToEffect(Kr, "Mesh"), Lr.transferToEffect(rr));
                break;
              case "Scene":
                (0, qr.v)(Kr, Cr.getSceneUniformBuffer()), Cr.finalizeSceneUbo(), kr = !0
            }
          }
        const Sr = Lr && sr ? this._mustRebind(Cr, Kr, pr, Lr.visibility) : Cr.getCachedMaterial() !== this;
        if (Kr && Sr) {
          let rr;
          for (rr in kr || -1 === this._options.uniforms.indexOf("view") || Kr.setMatrix("view", Cr.getViewMatrix()), kr || -1 === this._options.uniforms.indexOf("projection") || Kr.setMatrix("projection", Cr.getProjectionMatrix()), kr || -1 === this._options.uniforms.indexOf("viewProjection") || (Kr.setMatrix("viewProjection", Cr.getTransformMatrix()), this._multiview && Kr.setMatrix("viewProjectionR", Cr._transformMatrixR)), Cr.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && Kr.setVector3("cameraPosition", Cr.activeCamera.globalPosition), (0, qr.d)(Lr, Kr), (0, yr.g)(Kr, this, Cr), this._vertexPullingMetadata && (0, Br.c)(Kr, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, qr.p)(sr ? pr.materialDefines : Kr.defines, Kr, Cr), Lr && (0, qr.g)(Cr, Lr, Kr), this._textures) Kr.setTexture(rr, this._textures[rr]);
          for (rr in this._internalTextures) Kr._bindTexture(rr, this._internalTextures[rr]);
          for (rr in this._textureArrays) Kr.setTextureArray(rr, this._textureArrays[rr]);
          for (rr in this._ints) Kr.setInt(rr, this._ints[rr]);
          for (rr in this._uints) Kr.setUInt(rr, this._uints[rr]);
          for (rr in this._floats) Kr.setFloat(rr, this._floats[rr]);
          for (rr in this._floatsArrays) Kr.setArray(rr, this._floatsArrays[rr]);
          for (rr in this._colors3) Kr.setColor3(rr, this._colors3[rr]);
          for (rr in this._colors3Arrays) Kr.setArray3(rr, this._colors3Arrays[rr]);
          for (rr in this._colors4) {
            const Lr = this._colors4[rr];
            Kr.setFloat4(rr, Lr.r, Lr.g, Lr.b, Lr.a)
          }
          for (rr in this._colors4Arrays) Kr.setArray4(rr, this._colors4Arrays[rr]);
          for (rr in this._vectors2) Kr.setVector2(rr, this._vectors2[rr]);
          for (rr in this._vectors3) Kr.setVector3(rr, this._vectors3[rr]);
          for (rr in this._vectors4) Kr.setVector4(rr, this._vectors4[rr]);
          for (rr in this._quaternions) Kr.setQuaternion(rr, this._quaternions[rr]);
          for (rr in this._matrices) Kr.setMatrix(rr, this._matrices[rr]);
          for (rr in this._matrixArrays) Kr.setMatrices(rr, this._matrixArrays[rr]);
          for (rr in this._matrices3x3) Kr.setMatrix3x3(rr, this._matrices3x3[rr]);
          for (rr in this._matrices2x2) Kr.setMatrix2x2(rr, this._matrices2x2[rr]);
          for (rr in this._vectors2Arrays) Kr.setArray2(rr, this._vectors2Arrays[rr]);
          for (rr in this._vectors3Arrays) Kr.setArray3(rr, this._vectors3Arrays[rr]);
          for (rr in this._vectors4Arrays) Kr.setArray4(rr, this._vectors4Arrays[rr]);
          for (rr in this._quaternionsArrays) Kr.setArray4(rr, this._quaternionsArrays[rr]);
          for (rr in this._uniformBuffers) {
            const Lr = this._uniformBuffers[rr].getBuffer();
            Lr && Kr.bindUniformBuffer(Lr, rr)
          }
          const tr = Cr.zB(),
            br = tr.setExternalTexture;
          if (br)
            for (rr in this._externalTextures) br.call(tr, rr, this._externalTextures[rr]);
          const Sr = tr.setTextureSampler;
          if (Sr)
            for (rr in this._textureSamplers) Sr.call(tr, rr, this._textureSamplers[rr]);
          const Rr = tr.setStorageBuffer;
          if (Rr)
            for (rr in this._storageBuffers) Rr.call(tr, rr, this._storageBuffers[rr])
        }
        if (Kr && Lr && (Sr || !this.isFrozen)) {
          (0, qr.s)(Lr, Kr), Lr.morphTargetManager && Lr.morphTargetManager.isUsingTextureForTargets && Lr.morphTargetManager._bind(Kr);
          const rr = Lr.bakedVertexAnimationManager;
          if (rr && rr.isEnabled) {
            const rr = sr ? pr._drawWrapper : this._drawWrapper;
            Lr.bakedVertexAnimationManager?.bind(Kr, !!rr._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(Lr, Kr, pr)
      }
      getActiveTextures() {
        const rr = super.getActiveTextures();
        for (const Lr in this._textures) rr.push(this._textures[Lr]);
        for (const Lr in this._textureArrays) {
          const tr = this._textureArrays[Lr];
          for (let Lr = 0; Lr < tr.length; Lr++) rr.push(tr[Lr])
        }
        return rr
      }
      hasTexture(rr) {
        if (super.hasTexture(rr)) return !0;
        for (const tr in this._textures)
          if (this._textures[tr] === rr) return !0;
        const Lr = rr.getInternalTexture();
        for (const tr in this._internalTextures)
          if (this._internalTextures[tr] === Lr) return !0;
        for (const tr in this._textureArrays) {
          const Lr = this._textureArrays[tr];
          for (let tr = 0; tr < Lr.length; tr++)
            if (Lr[tr] === rr) return !0
        }
        return !1
      }
      clone(rr) {
        const Lr = pr.e.Clone((() => new Zr(rr, this.rM(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        Lr.name = rr, Lr.id = rr, "object" === typeof Lr._shaderPath && (Lr._shaderPath = {
          ...Lr._shaderPath
        }), this._options = {
          ...this._options
        };
        const tr = Object.keys(this._options);
        for (const pr of tr) {
          const rr = this._options[pr];
          Array.isArray(rr) && (this._options[pr] = rr.slice(0))
        }
        this.stencil.copyTo(Lr.stencil);
        for (const pr in this._textures) Lr.setTexture(pr, this._textures[pr]);
        for (const pr in this._internalTextures) Lr.setInternalTexture(pr, this._internalTextures[pr]);
        for (const pr in this._textureArrays) Lr.setTextureArray(pr, this._textureArrays[pr]);
        for (const pr in this._externalTextures) Lr.setExternalTexture(pr, this._externalTextures[pr]);
        for (const pr in this._ints) Lr.setInt(pr, this._ints[pr]);
        for (const pr in this._uints) Lr.setUInt(pr, this._uints[pr]);
        for (const pr in this._floats) Lr.setFloat(pr, this._floats[pr]);
        for (const pr in this._floatsArrays) Lr.setFloats(pr, this._floatsArrays[pr]);
        for (const pr in this._colors3) Lr.setColor3(pr, this._colors3[pr]);
        for (const pr in this._colors3Arrays) Lr._colors3Arrays[pr] = this._colors3Arrays[pr];
        for (const pr in this._colors4) Lr.setColor4(pr, this._colors4[pr]);
        for (const pr in this._colors4Arrays) Lr._colors4Arrays[pr] = this._colors4Arrays[pr];
        for (const pr in this._vectors2) Lr.setVector2(pr, this._vectors2[pr]);
        for (const pr in this._vectors3) Lr.setVector3(pr, this._vectors3[pr]);
        for (const pr in this._vectors4) Lr.setVector4(pr, this._vectors4[pr]);
        for (const pr in this._quaternions) Lr.setQuaternion(pr, this._quaternions[pr]);
        for (const pr in this._quaternionsArrays) Lr._quaternionsArrays[pr] = this._quaternionsArrays[pr];
        for (const pr in this._matrices) Lr.setMatrix(pr, this._matrices[pr]);
        for (const pr in this._matrixArrays) Lr._matrixArrays[pr] = this._matrixArrays[pr].slice();
        for (const pr in this._matrices3x3) Lr.setMatrix3x3(pr, this._matrices3x3[pr]);
        for (const pr in this._matrices2x2) Lr.setMatrix2x2(pr, this._matrices2x2[pr]);
        for (const pr in this._vectors2Arrays) Lr.setArray2(pr, this._vectors2Arrays[pr]);
        for (const pr in this._vectors3Arrays) Lr.setArray3(pr, this._vectors3Arrays[pr]);
        for (const pr in this._vectors4Arrays) Lr.setArray4(pr, this._vectors4Arrays[pr]);
        for (const pr in this._uniformBuffers) Lr.setUniformBuffer(pr, this._uniformBuffers[pr]);
        for (const pr in this._textureSamplers) Lr.setTextureSampler(pr, this._textureSamplers[pr]);
        for (const pr in this._storageBuffers) Lr.setStorageBuffer(pr, this._storageBuffers[pr]);
        return Lr
      }
      dispose(rr, Lr, tr) {
        if (Lr) {
          let rr;
          for (rr in this._textures) this._textures[rr].dispose();
          for (rr in this._internalTextures) this._internalTextures[rr].dispose();
          for (rr in this._textureArrays) {
            const Lr = this._textureArrays[rr];
            for (let rr = 0; rr < Lr.length; rr++) Lr[rr].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(rr, Lr, tr)
      }
      serialize() {
        const rr = pr.e.Serialize(this);
        let Lr;
        for (Lr in rr.customType = "BABYLON.ShaderMaterial", rr.uniqueId = this.uniqueId, rr.options = this._options, rr.shaderPath = this._shaderPath, rr.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, rr.stencil = this.stencil.serialize(), rr.textures = {}, this._textures) rr.textures[Lr] = this._textures[Lr].serialize();
        for (Lr in rr.textureArrays = {}, this._textureArrays) {
          rr.textureArrays[Lr] = [];
          const tr = this._textureArrays[Lr];
          for (let pr = 0; pr < tr.length; pr++) rr.textureArrays[Lr].push(tr[pr].serialize())
        }
        for (Lr in rr.ints = {}, this._ints) rr.ints[Lr] = this._ints[Lr];
        for (Lr in rr.uints = {}, this._uints) rr.uints[Lr] = this._uints[Lr];
        for (Lr in rr.floats = {}, this._floats) rr.floats[Lr] = this._floats[Lr];
        for (Lr in rr.floatsArrays = {}, this._floatsArrays) rr.floatsArrays[Lr] = this._floatsArrays[Lr];
        for (Lr in rr.colors3 = {}, this._colors3) {
          const tr = this._colors3[Lr];
          rr.colors3[Lr] = [tr.r, tr.g, tr.b]
        }
        for (Lr in rr.colors3Arrays = {}, this._colors3Arrays) rr.colors3Arrays[Lr] = this._colors3Arrays[Lr];
        for (Lr in rr.colors4 = {}, this._colors4) {
          const tr = this._colors4[Lr];
          rr.colors4[Lr] = [tr.r, tr.g, tr.b, tr.a]
        }
        for (Lr in rr.colors4Arrays = {}, this._colors4Arrays) rr.colors4Arrays[Lr] = this._colors4Arrays[Lr];
        for (Lr in rr.vectors2 = {}, this._vectors2) {
          const tr = this._vectors2[Lr];
          rr.vectors2[Lr] = [tr.x, tr.y]
        }
        for (Lr in rr.vectors3 = {}, this._vectors3) {
          const tr = this._vectors3[Lr];
          rr.vectors3[Lr] = [tr.x, tr.y, tr.z]
        }
        for (Lr in rr.vectors4 = {}, this._vectors4) {
          const tr = this._vectors4[Lr];
          rr.vectors4[Lr] = [tr.x, tr.y, tr.z, tr.w]
        }
        for (Lr in rr.quaternions = {}, this._quaternions) rr.quaternions[Lr] = this._quaternions[Lr].VKr();
        for (Lr in rr.matrices = {}, this._matrices) rr.matrices[Lr] = this._matrices[Lr].VKr();
        for (Lr in rr.matrixArray = {}, this._matrixArrays) rr.matrixArray[Lr] = this._matrixArrays[Lr];
        for (Lr in rr.matrices3x3 = {}, this._matrices3x3) rr.matrices3x3[Lr] = this._matrices3x3[Lr];
        for (Lr in rr.matrices2x2 = {}, this._matrices2x2) rr.matrices2x2[Lr] = this._matrices2x2[Lr];
        for (Lr in rr.vectors2Arrays = {}, this._vectors2Arrays) rr.vectors2Arrays[Lr] = this._vectors2Arrays[Lr];
        for (Lr in rr.vectors3Arrays = {}, this._vectors3Arrays) rr.vectors3Arrays[Lr] = this._vectors3Arrays[Lr];
        for (Lr in rr.vectors4Arrays = {}, this._vectors4Arrays) rr.vectors4Arrays[Lr] = this._vectors4Arrays[Lr];
        for (Lr in rr.quaternionsArrays = {}, this._quaternionsArrays) rr.quaternionsArrays[Lr] = this._quaternionsArrays[Lr];
        return rr
      }
    }

    function vr(rr, Lr, tr) {
      const sr = pr.e.Parse((() => new Zr(rr.name, Lr, rr.shaderPath, rr.options, rr.storeEffectOnSubMeshes)), rr, Lr, tr);
      let Cr;
      for (Cr in rr.stencil && sr.stencil.parse(rr.stencil, Lr, tr), rr.textures) sr.setTexture(Cr, br.f.Parse(rr.textures[Cr], Lr, tr));
      for (Cr in rr.textureArrays) {
        const pr = rr.textureArrays[Cr],
          Kr = [];
        for (let rr = 0; rr < pr.length; rr++) Kr.push(br.f.Parse(pr[rr], Lr, tr));
        sr.setTextureArray(Cr, Kr)
      }
      for (Cr in rr.ints) sr.setInt(Cr, rr.ints[Cr]);
      for (Cr in rr.uints) sr.setUInt(Cr, rr.uints[Cr]);
      for (Cr in rr.floats) sr.setFloat(Cr, rr.floats[Cr]);
      for (Cr in rr.floatsArrays) sr.setFloats(Cr, rr.floatsArrays[Cr]);
      for (Cr in rr.colors3) {
        const Lr = rr.colors3[Cr];
        sr.setColor3(Cr, {
          r: Lr[0],
          g: Lr[1],
          b: Lr[2]
        })
      }
      for (Cr in rr.colors3Arrays) {
        const Lr = rr.colors3Arrays[Cr].reduce(((rr, Lr, tr) => (tr % 3 === 0 ? rr.push([Lr]) : rr[rr.length - 1].push(Lr), rr)), []).map((rr => ({
          r: rr[0],
          g: rr[1],
          b: rr[2]
        })));
        sr.setColor3Array(Cr, Lr)
      }
      for (Cr in rr.colors4) {
        const Lr = rr.colors4[Cr];
        sr.setColor4(Cr, {
          r: Lr[0],
          g: Lr[1],
          b: Lr[2],
          a: Lr[3]
        })
      }
      for (Cr in rr.colors4Arrays) {
        const Lr = rr.colors4Arrays[Cr].reduce(((rr, Lr, tr) => (tr % 4 === 0 ? rr.push([Lr]) : rr[rr.length - 1].push(Lr), rr)), []).map((rr => ({
          r: rr[0],
          g: rr[1],
          b: rr[2],
          a: rr[3]
        })));
        sr.setColor4Array(Cr, Lr)
      }
      for (Cr in rr.vectors2) {
        const Lr = rr.vectors2[Cr];
        sr.setVector2(Cr, {
          x: Lr[0],
          y: Lr[1]
        })
      }
      for (Cr in rr.vectors3) {
        const Lr = rr.vectors3[Cr];
        sr.setVector3(Cr, {
          x: Lr[0],
          y: Lr[1],
          z: Lr[2]
        })
      }
      for (Cr in rr.vectors4) {
        const Lr = rr.vectors4[Cr];
        sr.setVector4(Cr, {
          x: Lr[0],
          y: Lr[1],
          z: Lr[2],
          w: Lr[3]
        })
      }
      for (Cr in rr.quaternions) sr.setQuaternion(Cr, Kr.e.FromArray(rr.quaternions[Cr]));
      for (Cr in rr.matrices) sr.setMatrix(Cr, Kr.c.FromArray(rr.matrices[Cr]));
      const kr = sr;
      for (Cr in rr.matrixArray) kr._matrixArrays[Cr] = new Float32Array(rr.matrixArray[Cr]);
      for (Cr in rr.matrices3x3) sr.setMatrix3x3(Cr, rr.matrices3x3[Cr]);
      for (Cr in rr.matrices2x2) sr.setMatrix2x2(Cr, rr.matrices2x2[Cr]);
      for (Cr in rr.vectors2Arrays) sr.setArray2(Cr, rr.vectors2Arrays[Cr]);
      for (Cr in rr.vectors3Arrays) sr.setArray3(Cr, rr.vectors3Arrays[Cr]);
      for (Cr in rr.vectors4Arrays) sr.setArray4(Cr, rr.vectors4Arrays[Cr]);
      for (Cr in rr.quaternionsArrays) sr.setArray4(Cr, rr.quaternionsArrays[Cr]);
      return sr
    }
    async function wr(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
      return await new Promise(((sr, Kr) => {
        const Cr = new Sr.e;
        Cr.addEventListener("readystatechange", (() => {
          if (4 == Cr.readyState)
            if (200 == Cr.status) {
              const Lr = vr(JSON.parse(Cr.responseText), tr || Nr.c.LastCreatedScene, pr);
              rr && (Lr.name = rr), sr(Lr)
            } else Kr("Unable to load the ShaderMaterial")
        })), Cr.open("GET", Lr), Cr.send()
      }))
    }
    async function xr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const pr = this?.SnippetUrl ?? Zr.SnippetUrl;
      return await new Promise(((sr, Kr) => {
        const Cr = new Sr.e;
        Cr.addEventListener("readystatechange", (() => {
          if (4 == Cr.readyState)
            if (200 == Cr.status) {
              const pr = JSON.parse(JSON.parse(Cr.responseText).jsonPayload),
                Kr = vr(JSON.parse(pr.shaderMaterial), Lr || Nr.c.LastCreatedScene, tr);
              Kr.snippetId = rr, sr(Kr)
            } else Kr("Unable to load the snippet " + rr)
        })), Cr.open("GET", pr + "/" + rr.replace(/#/g, "/")), Cr.send()
      }))
    }
    Zr.SnippetUrl = "https://snippet.babylonjs.com";
    const jr = xr;
    let gr = !1;

    function cr() {
      gr || (gr = !0, Zr.Parse = vr, Zr.ParseFromFileAsync = wr, Zr.ParseFromSnippetAsync = xr, Zr.CreateFromSnippetAsync = jr, (0, ar.h)("BABYLON.ShaderMaterial", Zr))
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);