export const id = 378;
export const ids = [378];
export const modules = {
  55803: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Ak
    });
    var Xk = Ck(44186),
      Sk = Ck(44193),
      Tk = Ck(44014),
      wk = Ck(44148),
      ik = Ck(44181),
      Gk = Ck(44174),
      Vk = Ck(44070),
      Yk = Ck(44078),
      dk = Ck(44279),
      uk = Ck(44350),
      Kk = Ck(44241);

    function Qk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Xk = ek.width,
        Sk = ek.height;
      if (kk instanceof Float32Array) {
        let ek = kk.byteLength / kk.BYTES_PER_ELEMENT;
        const Ck = new Uint8Array(ek);
        for (; --ek >= 0;) {
          let Xk = kk[ek];
          Xk < 0 ? Xk = 0 : Xk > 1 && (Xk = 1), Ck[ek] = 255 * Xk
        }
        kk = Ck
      }
      const Tk = document.createElement("canvas");
      Tk.width = Xk, Tk.height = Sk;
      const wk = Tk.getContext("2d");
      if (!wk) return null;
      const ik = wk.createImageData(Xk, Sk);
      if (ik.data.set(kk), wk.putImageData(ik, 0, 0), Ck) {
        const kk = document.createElement("canvas");
        kk.width = Xk, kk.height = Sk;
        const ek = kk.getContext("2d");
        return ek ? (ek.translate(0, Sk), ek.scale(1, -1), ek.drawImage(Tk, 0, 0), kk.toDataURL("image/png")) : null
      }
      return Tk.toDataURL("image/png")
    }

    function Jk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const Xk = kk.getInternalTexture();
      if (!Xk) return null;
      const Sk = kk._readPixelsSync(ek, Ck);
      return Sk ? Qk(Sk, kk.getSize(), Xk.invertY) : null
    }
    async function Pk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const Xk = kk.getInternalTexture();
      if (!Xk) return null;
      const Sk = await kk.readPixels(ek, Ck);
      return Sk ? Qk(Sk, kk.getSize(), Xk.invertY) : null
    }
    var xk = Ck(44505),
      ck = Ck(44207);
    let Ak = (() => {
      var kk;
      let ek, Ck, Qk, Ak, yk, Uk, Rk, lk, pk, nk, fk, Zk, ak, qk = ik.e,
        bk = [],
        rk = [],
        Mk = [],
        jk = [],
        Lk = [],
        zk = [],
        hk = [],
        Dk = [],
        Ek = [],
        sk = [],
        Ik = [],
        tk = [],
        Wk = [],
        Hk = [],
        vk = [],
        mk = [],
        Ok = [],
        gk = [],
        Nk = [],
        Bk = [],
        Fk = [],
        ke = [],
        ee = [],
        Ce = [],
        Xe = [];
      return kk = class extends qk {
        static _CreateVideoTexture(ek, Ck, Xk) {
          arguments.length > 5 && void 0 !== arguments[5] || kk.TRILINEAR_SAMPLINGMODE;
          throw (0, Vk.h)("VideoTexture")
        }
        get noMipmap() {
          return this._noMipmap
        }
        get mimeType() {
          return this._mimeType
        }
        set isBlocking(kk) {
          this._isBlocking = kk
        }
        get isBlocking() {
          return this._isBlocking
        }
        get invertY() {
          return this._invertY
        }
        constructor(ek, Ck, Sk, wk) {
          let ik, Gk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kk.TRILINEAR_SAMPLINGMODE,
            Vk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            dk = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
            uk = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            Kk = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
            Qk = arguments.length > 9 ? arguments[9] : void 0,
            Jk = arguments.length > 10 ? arguments[10] : void 0,
            Pk = arguments.length > 11 ? arguments[11] : void 0,
            ck = arguments.length > 12 ? arguments[12] : void 0,
            Ak = arguments.length > 13 ? arguments[13] : void 0;
          super(Ck), this.url = ((0, Xk.l)(this, bk), (0, Xk.l)(this, rk, null)), this.uOffset = ((0, Xk.l)(this, Mk), (0, Xk.l)(this, jk, 0)), this.vOffset = ((0, Xk.l)(this, Lk), (0, Xk.l)(this, zk, 0)), this.uScale = ((0, Xk.l)(this, hk), (0, Xk.l)(this, Dk, 1)), this.vScale = ((0, Xk.l)(this, Ek), (0, Xk.l)(this, sk, 1)), this.uAng = ((0, Xk.l)(this, Ik), (0, Xk.l)(this, tk, 0)), this.vAng = ((0, Xk.l)(this, Wk), (0, Xk.l)(this, Hk, 0)), this.wAng = ((0, Xk.l)(this, vk), (0, Xk.l)(this, mk, 0)), this.uRotationCenter = ((0, Xk.l)(this, Ok), (0, Xk.l)(this, gk, .5)), this.vRotationCenter = ((0, Xk.l)(this, Nk), (0, Xk.l)(this, Bk, .5)), this.wRotationCenter = ((0, Xk.l)(this, Fk), (0, Xk.l)(this, ke, .5)), this.homogeneousRotationInUVTransform = ((0, Xk.l)(this, ee), (0, Xk.l)(this, Ce, !1)), this.inspectableCustomProperties = ((0, Xk.l)(this, Xe), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new Tk.d, this._isBlocking = !0, this.name = ek || "", this.url = ek;
          let yk = !1,
            Uk = null,
            Rk = !0;
          "object" === typeof Sk && null !== Sk ? (ik = Sk.noMipmap ?? !1, wk = Sk.invertY ?? !xk.c, Gk = Sk.samplingMode ?? kk.TRILINEAR_SAMPLINGMODE, Vk = Sk.onLoad ?? null, dk = Sk.onError ?? null, uk = Sk.buffer ?? null, Kk = Sk.deleteBuffer ?? !1, Qk = Sk.format, Jk = Sk.mimeType, Pk = Sk.loaderOptions, ck = Sk.creationFlags, yk = Sk.useSRGBBuffer ?? !1, Uk = Sk.internalTexture ?? null, Rk = Sk.gammaSpace ?? Rk, Ak = Sk.forcedExtension ?? Ak) : ik = !!Sk, this._gammaSpace = Rk, this._noMipmap = ik, this._invertY = void 0 === wk ? !xk.c : wk, this._initialSamplingMode = Gk, this._buffer = uk, this._deleteBuffer = Kk, this._mimeType = Jk, this._loaderOptions = Pk, this._creationFlags = ck, this._useSRGBBuffer = yk, this._forcedExtension = Ak, void 0 !== Qk && (this._format = Qk);
          const lk = this.aCk(),
            pk = this._getEngine();
          if (!pk) return;
          pk.onBeforeTextureInitObservable.notifyObservers(this);
          const nk = () => {
              this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Vk && Vk(), !this.isBlocking && lk && lk.resetCachedMaterial()
            },
            fk = (ek, Ck) => {
              this._loadingError = !0, this._errorObject = {
                message: ek,
                exception: Ck
              }, dk && dk(ek, Ck), kk.OnTextureLoadErrorObservable.notifyObservers(this)
            };
          if (!this.url && !Uk) return this._delayedOnLoad = nk, void(this._delayedOnError = fk);
          if (this._texture = Uk ?? this._getFromCache(this.url, ik, Gk, this._invertY, yk, this.isCube), this._texture)
            if (this._texture.isReady) Yk.c.SetImmediate((() => nk()));
            else {
              const kk = this._texture.onLoadedObservable.add(nk);
              this._texture.onErrorObservable.add((ek => {
                fk(ek.message, ek.exception), this._texture?.onLoadedObservable.remove(kk)
              }))
            }
          else if (lk && lk.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = nk, this._delayedOnError = fk;
          else {
            try {
              this._texture = pk.createTexture(this.url, ik, this._invertY, lk, Gk, nk, fk, this._buffer, void 0, this._format, this._forcedExtension, Jk, Pk, ck, yk)
            } catch (Zk) {
              throw fk("error loading", Zk), Zk
            }
            Kk && (this._buffer = null)
          }
        }
        updateURL(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            Ck = arguments.length > 2 ? arguments[2] : void 0,
            Xk = arguments.length > 3 ? arguments[3] : void 0;
          this.url && (this.releaseInternalTexture(), this.aCk().markAllMaterialsAsDirty(1, (kk => kk.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = kk), this.url = kk, this._buffer = ek, this._forcedExtension = Xk, this.delayLoadState = 4;
          const Sk = this._delayedOnLoad;
          this._delayedOnLoad = () => {
            Sk ? Sk() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Ck && Ck()
          }, this.delayLoad()
        }
        delayLoad() {
          if (4 !== this.delayLoadState) return;
          const kk = this.aCk();
          if (!kk) return;
          let ek = this.url;
          !ek && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (ek = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(ek, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? Yk.c.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = kk.xJ().createTexture(ek, this._noMipmap, this._invertY, kk, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
        }
        _prepareRowForTextureGeneration(kk, ek, Ck, Xk) {
          kk *= this._cachedUScale, ek *= this._cachedVScale, kk -= this.uRotationCenter * this._cachedUScale, ek -= this.vRotationCenter * this._cachedVScale, Ck -= this.wRotationCenter, wk.r.TransformCoordinatesFromFloatsToRef(kk, ek, Ck, this._rowGenerationMatrix, Xk), Xk.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, Xk.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, Xk.z += this.wRotationCenter
        }
        getTextureMatrix() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
          if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * kk === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
          this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * kk, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = wk.d.Zero(), this._rowGenerationMatrix = new wk.d, this._t0 = wk.r.Zero(), this._t1 = wk.r.Zero(), this._t2 = wk.r.Zero()), wk.d.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (wk.d.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, wk.l.Matrix[0]), wk.d.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, wk.l.Matrix[1]), wk.d.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, wk.l.Matrix[2]), wk.d.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, wk.l.Matrix[3]), wk.l.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(wk.l.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(wk.l.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(wk.l.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.subtractInPlace(this._t0), this._t2.subtractInPlace(this._t0), wk.d.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
          const ek = this.aCk();
          if (!ek) return this._cachedTextureMatrix;
          const Ck = this._cachedIdentity3x2;
          return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && Ck !== this._cachedIdentity3x2 && ek.markAllMaterialsAsDirty(1, (kk => kk.hasTexture(this))), this._cachedTextureMatrix
        }
        getReflectionTextureMatrix() {
          const ek = this.aCk();
          if (!ek) return this._cachedReflectionTextureMatrix;
          if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
            if (this.coordinatesMode !== kk.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
            if (this._cachedReflectionProjectionMatrixId === ek.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
          }
          this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = wk.d.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = wk.d.Zero());
          const Ck = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
          switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
            case kk.PLANAR_MODE:
              wk.d.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
              break;
            case kk.PROJECTION_MODE: {
              wk.d.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
              const kk = ek.getProjectionMatrix();
              this._cachedReflectionProjectionMatrixId = kk.updateFlag, kk.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
              break
            }
            default:
              wk.d.IdentityToRef(this._cachedReflectionTextureMatrix)
          }
          return Ck && ek.markAllMaterialsAsDirty(1, (kk => kk.hasTexture(this))), this._cachedReflectionTextureMatrix
        }
        clone() {
          const ek = {
            noMipmap: this._noMipmap,
            invertY: this._invertY,
            samplingMode: this.samplingMode,
            onLoad: void 0,
            onError: void 0,
            buffer: this._texture ? this._texture._buffer : void 0,
            deleteBuffer: this._deleteBuffer,
            format: this.textureFormat,
            mimeType: this.mimeType,
            loaderOptions: this._loaderOptions,
            creationFlags: this._creationFlags,
            useSRGBBuffer: this._useSRGBBuffer
          };
          return ck.c.Clone((() => new kk(this._texture ? this._texture.url : null, this.aCk(), ek)), this)
        }
        serialize() {
          const ek = this.name;
          kk.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
          const Ck = super.serialize(kk._SerializeInternalTextureUniqueId);
          if (!Ck) return null;
          if (kk.SerializeBuffers || kk.ForceSerializeBuffers)
            if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) Ck.base64String = this._buffer, Ck.name = Ck.name.replace("data:", "");
            else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
            const kk = this.mimeType || "image/png";
            Ck.base64String = `data:${kk};base64,${(0,Kk.h)(this._buffer)}`
          } else(kk.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (Ck.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? Jk(this) : Pk(this));
          return Ck.invertY = this._invertY, Ck.samplingMode = this.samplingMode, Ck._creationFlags = this._creationFlags, Ck._useSRGBBuffer = this._useSRGBBuffer, kk._SerializeInternalTextureUniqueId && (Ck.internalTextureUniqueId = this._texture?.uniqueId), Ck.internalTextureLabel = this._texture?.label, Ck.noMipmap = this._noMipmap, this.name = ek, Ck
        }
        getClassName() {
          return "Texture"
        }
        dispose() {
          super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
        }
        static Parse(ek, Ck, Xk) {
          if (ek.customType) {
            const kk = dk.b.Instantiate(ek.customType).Parse(ek, Ck, Xk);
            return ek.samplingMode && kk.updateSamplingMode && kk._samplingMode && kk._samplingMode !== ek.samplingMode && kk.updateSamplingMode(ek.samplingMode), kk
          }
          if (ek.isCube && !ek.isRenderTarget) return kk._CubeTextureParser(ek, Ck, Xk);
          const Sk = void 0 !== ek.internalTextureUniqueId;
          if (!ek.name && !ek.isRenderTarget && !Sk) return null;
          let Tk;
          if (Sk) {
            const kk = Ck.xJ().getLoadedTexturesCache();
            for (const Ck of kk)
              if (Ck.uniqueId === ek.internalTextureUniqueId) {
                Tk = Ck;
                break
              }
          }
          const wk = kk => {
            if (kk && kk._texture && (kk._texture._cachedWrapU = null, kk._texture._cachedWrapV = null, kk._texture._cachedWrapR = null), ek.samplingMode) {
              const Ck = ek.samplingMode;
              kk && kk.samplingMode !== Ck && kk.updateSamplingMode(Ck)
            }
            if (kk && ek.animations)
              for (let Ck = 0; Ck < ek.animations.length; Ck++) {
                const Xk = ek.animations[Ck],
                  Sk = (0, Gk.e)("BABYLON.Animation");
                Sk && kk.animations.push(Sk.Parse(Xk))
              }
            kk && kk._texture && (Sk && !Tk && kk._texture._setUniqueId(ek.internalTextureUniqueId), kk._texture.label = ek.internalTextureLabel)
          };
          return ck.c.Parse((() => {
            let Sk = !0;
            if (ek.noMipmap && (Sk = !1), ek.mirrorPlane) {
              const Xk = kk._CreateMirror(ek.name, ek.renderTargetSize, Ck, Sk);
              return Xk._waitingRenderList = ek.renderList, Xk.mirrorPlane = uk.e.FromArray(ek.mirrorPlane), wk(Xk), Xk
            }
            if (ek.isRenderTarget && !ek.base64String) {
              let Xk = null;
              if (ek.isCube) {
                if (Ck.reflectionProbes)
                  for (let kk = 0; kk < Ck.reflectionProbes.length; kk++) {
                    const Xk = Ck.reflectionProbes[kk];
                    if (Xk.name === ek.name) return Xk.cubeTexture
                  }
              } else Xk = kk._CreateRenderTargetTexture(ek.name, ek.renderTargetSize, Ck, Sk, ek._creationFlags ?? 0), Xk._waitingRenderList = ek.renderList;
              return wk(Xk), Xk
            }
            if (ek.isVideo) {
              const Tk = kk._CreateVideoTexture(Xk + (ek.url || ek.name), Xk + (ek.src || ek.url), Ck, Sk, ek.invertY, ek.samplingMode, ek.settings || {});
              return wk(Tk), Tk
            } {
              let ik;
              if ("string" === typeof ek.base64String && ek.base64String && !Tk) {
                const Xk = {
                    buffer: ek.base64String,
                    noMipmap: !Sk,
                    invertY: ek.invertY,
                    samplingMode: ek.samplingMode,
                    useSRGBBuffer: ek._useSRGBBuffer ?? !1,
                    creationFlags: ek._creationFlags ?? 0,
                    onLoad: () => {
                      wk(ik)
                    }
                  },
                  Tk = ek.base64String,
                  Gk = Tk.startsWith("data:") ? Tk.substring(5) : Tk;
                ik = kk.CreateFromBase64String("", Gk, Ck, Xk), ik.name = ek.name
              } else {
                let Gk;
                Gk = ek.name && (ek.name.indexOf("://") > 0 || ek.name.startsWith("data:")) ? ek.name : Xk + ek.name, ek.url && (ek.url.startsWith("data:") || kk.UseSerializedUrlIfAny) && (Gk = ek.url);
                const Vk = {
                  noMipmap: !Sk,
                  invertY: ek.invertY,
                  samplingMode: ek.samplingMode,
                  useSRGBBuffer: ek._useSRGBBuffer ?? !1,
                  creationFlags: ek._creationFlags ?? 0,
                  onLoad: () => {
                    wk(ik)
                  },
                  internalTexture: Tk
                };
                ik = new kk(Gk, Ck, Vk)
              }
              return ik
            }
          }), ek, Ck)
        }
        static CreateFromBase64String(ek, Ck, Xk, Sk, Tk) {
          let wk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : kk.TRILINEAR_SAMPLINGMODE;
          return new kk("data:" + Ck, Xk, Sk, Tk, wk, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, ek, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
        }
        static LoadFromDataString(ek, Ck, Xk) {
          let Sk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            Tk = arguments.length > 4 ? arguments[4] : void 0,
            wk = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            ik = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : kk.TRILINEAR_SAMPLINGMODE,
            Gk = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            Vk = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            Yk = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
            dk = arguments.length > 10 ? arguments[10] : void 0,
            uk = arguments.length > 11 ? arguments[11] : void 0;
          return "data:" !== ek.substring(0, 5) && (ek = "data:" + ek), new kk(ek, Xk, Tk, wk, ik, Gk, Vk, Ck, Sk, Yk, void 0, void 0, dk, uk)
        }
      }, (() => {
        const Tk = "function" === typeof Symbol && Symbol.metadata ? Object.create(qk[Symbol.metadata] ?? null) : void 0;
        ek = [(0, Sk.y)()], Ck = [(0, Sk.y)()], Qk = [(0, Sk.y)()], Ak = [(0, Sk.y)()], yk = [(0, Sk.y)()], Uk = [(0, Sk.y)()], Rk = [(0, Sk.y)()], lk = [(0, Sk.y)()], pk = [(0, Sk.y)()], nk = [(0, Sk.y)()], fk = [(0, Sk.y)()], Zk = [(0, Sk.y)()], ak = [(0, Sk.y)()], (0, Xk.h)(kk, null, ak, {
          kind: "getter",
          name: "isBlocking",
          static: !1,
          private: !1,
          access: {
            has: kk => "isBlocking" in kk,
            get: kk => kk.isBlocking
          },
          metadata: Tk
        }, null, bk), (0, Xk.h)(null, null, ek, {
          kind: "field",
          name: "url",
          static: !1,
          private: !1,
          access: {
            has: kk => "url" in kk,
            get: kk => kk.url,
            set: (kk, ek) => {
              kk.url = ek
            }
          },
          metadata: Tk
        }, rk, Mk), (0, Xk.h)(null, null, Ck, {
          kind: "field",
          name: "uOffset",
          static: !1,
          private: !1,
          access: {
            has: kk => "uOffset" in kk,
            get: kk => kk.uOffset,
            set: (kk, ek) => {
              kk.uOffset = ek
            }
          },
          metadata: Tk
        }, jk, Lk), (0, Xk.h)(null, null, Qk, {
          kind: "field",
          name: "vOffset",
          static: !1,
          private: !1,
          access: {
            has: kk => "vOffset" in kk,
            get: kk => kk.vOffset,
            set: (kk, ek) => {
              kk.vOffset = ek
            }
          },
          metadata: Tk
        }, zk, hk), (0, Xk.h)(null, null, Ak, {
          kind: "field",
          name: "uScale",
          static: !1,
          private: !1,
          access: {
            has: kk => "uScale" in kk,
            get: kk => kk.uScale,
            set: (kk, ek) => {
              kk.uScale = ek
            }
          },
          metadata: Tk
        }, Dk, Ek), (0, Xk.h)(null, null, yk, {
          kind: "field",
          name: "vScale",
          static: !1,
          private: !1,
          access: {
            has: kk => "vScale" in kk,
            get: kk => kk.vScale,
            set: (kk, ek) => {
              kk.vScale = ek
            }
          },
          metadata: Tk
        }, sk, Ik), (0, Xk.h)(null, null, Uk, {
          kind: "field",
          name: "uAng",
          static: !1,
          private: !1,
          access: {
            has: kk => "uAng" in kk,
            get: kk => kk.uAng,
            set: (kk, ek) => {
              kk.uAng = ek
            }
          },
          metadata: Tk
        }, tk, Wk), (0, Xk.h)(null, null, Rk, {
          kind: "field",
          name: "vAng",
          static: !1,
          private: !1,
          access: {
            has: kk => "vAng" in kk,
            get: kk => kk.vAng,
            set: (kk, ek) => {
              kk.vAng = ek
            }
          },
          metadata: Tk
        }, Hk, vk), (0, Xk.h)(null, null, lk, {
          kind: "field",
          name: "wAng",
          static: !1,
          private: !1,
          access: {
            has: kk => "wAng" in kk,
            get: kk => kk.wAng,
            set: (kk, ek) => {
              kk.wAng = ek
            }
          },
          metadata: Tk
        }, mk, Ok), (0, Xk.h)(null, null, pk, {
          kind: "field",
          name: "uRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: kk => "uRotationCenter" in kk,
            get: kk => kk.uRotationCenter,
            set: (kk, ek) => {
              kk.uRotationCenter = ek
            }
          },
          metadata: Tk
        }, gk, Nk), (0, Xk.h)(null, null, nk, {
          kind: "field",
          name: "vRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: kk => "vRotationCenter" in kk,
            get: kk => kk.vRotationCenter,
            set: (kk, ek) => {
              kk.vRotationCenter = ek
            }
          },
          metadata: Tk
        }, Bk, Fk), (0, Xk.h)(null, null, fk, {
          kind: "field",
          name: "wRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: kk => "wRotationCenter" in kk,
            get: kk => kk.wRotationCenter,
            set: (kk, ek) => {
              kk.wRotationCenter = ek
            }
          },
          metadata: Tk
        }, ke, ee), (0, Xk.h)(null, null, Zk, {
          kind: "field",
          name: "homogeneousRotationInUVTransform",
          static: !1,
          private: !1,
          access: {
            has: kk => "homogeneousRotationInUVTransform" in kk,
            get: kk => kk.homogeneousRotationInUVTransform,
            set: (kk, ek) => {
              kk.homogeneousRotationInUVTransform = ek
            }
          },
          metadata: Tk
        }, Ce, Xe), Tk && Object.defineProperty(kk, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Tk
        })
      })(), kk.SerializeBuffers = !0, kk.ForceSerializeBuffers = !1, kk.OnTextureLoadErrorObservable = new Tk.d, kk._SerializeInternalTextureUniqueId = !1, kk._CubeTextureParser = (kk, ek, Ck) => {
        throw (0, Vk.h)("CubeTexture")
      }, kk._CreateMirror = (kk, ek, Ck, Xk) => {
        throw (0, Vk.h)("MirrorTexture")
      }, kk._CreateRenderTargetTexture = (kk, ek, Ck, Xk, Sk) => {
        throw (0, Vk.h)("RenderTargetTexture")
      }, kk.NEAREST_SAMPLINGMODE = 1, kk.NEAREST_NEAREST_MIPLINEAR = 8, kk.BILINEAR_SAMPLINGMODE = 2, kk.LINEAR_LINEAR_MIPNEAREST = 11, kk.TRILINEAR_SAMPLINGMODE = 3, kk.LINEAR_LINEAR_MIPLINEAR = 3, kk.NEAREST_NEAREST_MIPNEAREST = 4, kk.NEAREST_LINEAR_MIPNEAREST = 5, kk.NEAREST_LINEAR_MIPLINEAR = 6, kk.NEAREST_LINEAR = 7, kk.NEAREST_NEAREST = 1, kk.LINEAR_NEAREST_MIPNEAREST = 9, kk.LINEAR_NEAREST_MIPLINEAR = 10, kk.LINEAR_LINEAR = 2, kk.LINEAR_NEAREST = 12, kk.EXPLICIT_MODE = 0, kk.SPHERICAL_MODE = 1, kk.PLANAR_MODE = 2, kk.CUBIC_MODE = 3, kk.PROJECTION_MODE = 4, kk.SKYBOX_MODE = 5, kk.INVCUBIC_MODE = 6, kk.EQUIRECTANGULAR_MODE = 7, kk.FIXED_EQUIRECTANGULAR_MODE = 8, kk.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, kk.CLAMP_ADDRESSMODE = 0, kk.WRAP_ADDRESSMODE = 1, kk.MIRROR_ADDRESSMODE = 2, kk.UseSerializedUrlIfAny = !1, kk
    })()
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);