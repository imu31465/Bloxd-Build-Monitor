export const id = 366;
export const ids = [366];
export const modules = {
  45615: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => lk,
      g: () => Ik
    });
    var rk = jk(43345),
      Yk = jk(43352),
      Qk = jk(43169),
      wk = jk(43312),
      Tk = jk(43339),
      ck = jk(43336),
      yk = jk(43216),
      Uk = jk(43221),
      Ak = jk(43431),
      Ck = jk(43539),
      Ek = jk(43392);

    function Gk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const rk = Rk.width,
        Yk = Rk.height;
      if (kk instanceof Float32Array) {
        let Rk = kk.byteLength / kk.BYTES_PER_ELEMENT;
        const jk = new Uint8Array(Rk);
        for (; --Rk >= 0;) {
          let rk = kk[Rk];
          rk < 0 ? rk = 0 : rk > 1 && (rk = 1), jk[Rk] = 255 * rk
        }
        kk = jk
      }
      const Qk = document.createElement("canvas");
      Qk.width = rk, Qk.height = Yk;
      const wk = Qk.getContext("2d");
      if (!wk) return null;
      const Tk = wk.createImageData(rk, Yk);
      if (Tk.data.set(kk), wk.putImageData(Tk, 0, 0), jk) {
        const kk = document.createElement("canvas");
        kk.width = rk, kk.height = Yk;
        const Rk = kk.getContext("2d");
        return Rk ? (Rk.translate(0, Yk), Rk.scale(1, -1), Rk.drawImage(Qk, 0, 0), kk.toDataURL("image/png")) : null
      }
      return Qk.toDataURL("image/png")
    }

    function Lk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const rk = kk.getInternalTexture();
      if (!rk) return null;
      const Yk = kk._readPixelsSync(Rk, jk);
      return Yk ? Gk(Yk, kk.getSize(), rk.invertY) : null
    }
    async function Dk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const rk = kk.getInternalTexture();
      if (!rk) return null;
      const Yk = await kk.readPixels(Rk, jk);
      return Yk ? Gk(Yk, kk.getSize(), rk.invertY) : null
    }
    var bk = jk(43729),
      Bk = jk(43369);
    let Ik = (() => {
        var kk;
        let Rk, jk, Gk, Ik, dk, lk, Sk, qk, nk, Kk, ak, pk, zk, Fk = Tk.b,
          Hk = [],
          Zk = [],
          tk = [],
          Xk = [],
          xk = [],
          Jk = [],
          Nk = [],
          vk = [],
          fk = [],
          ik = [],
          Vk = [],
          sk = [],
          uk = [],
          Pk = [],
          mk = [],
          hk = [],
          gk = [],
          ek = [],
          Wk = [],
          Ok = [],
          Mk = [],
          kR = [],
          RR = [],
          jR = [],
          rR = [];
        return kk = class extends Fk {
          static _CreateVideoTexture(Rk, jk, rk) {
            arguments.length > 5 && void 0 !== arguments[5] || kk.TRILINEAR_SAMPLINGMODE;
            throw (0, yk.o)("VideoTexture")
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
          constructor(Rk, jk, Yk, wk) {
            let Tk, ck = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kk.TRILINEAR_SAMPLINGMODE,
              yk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Ak = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              Ck = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              Ek = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              Gk = arguments.length > 9 ? arguments[9] : void 0,
              Lk = arguments.length > 10 ? arguments[10] : void 0,
              Dk = arguments.length > 11 ? arguments[11] : void 0,
              Bk = arguments.length > 12 ? arguments[12] : void 0,
              Ik = arguments.length > 13 ? arguments[13] : void 0;
            super(jk), this.url = ((0, rk.j)(this, Hk), (0, rk.j)(this, Zk, null)), this.uOffset = ((0, rk.j)(this, tk), (0, rk.j)(this, Xk, 0)), this.vOffset = ((0, rk.j)(this, xk), (0, rk.j)(this, Jk, 0)), this.uScale = ((0, rk.j)(this, Nk), (0, rk.j)(this, vk, 1)), this.vScale = ((0, rk.j)(this, fk), (0, rk.j)(this, ik, 1)), this.uAng = ((0, rk.j)(this, Vk), (0, rk.j)(this, sk, 0)), this.vAng = ((0, rk.j)(this, uk), (0, rk.j)(this, Pk, 0)), this.wAng = ((0, rk.j)(this, mk), (0, rk.j)(this, hk, 0)), this.uRotationCenter = ((0, rk.j)(this, gk), (0, rk.j)(this, ek, .5)), this.vRotationCenter = ((0, rk.j)(this, Wk), (0, rk.j)(this, Ok, .5)), this.wRotationCenter = ((0, rk.j)(this, Mk), (0, rk.j)(this, kR, .5)), this.homogeneousRotationInUVTransform = ((0, rk.j)(this, RR), (0, rk.j)(this, jR, !1)), this.inspectableCustomProperties = ((0, rk.j)(this, rR), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new Qk.e, this._isBlocking = !0, this.name = Rk || "", this.url = Rk;
            let dk = !1,
              lk = null,
              Sk = !0;
            "object" === typeof Yk && null !== Yk ? (Tk = Yk.noMipmap ?? !1, wk = Yk.invertY ?? !bk.d, ck = Yk.samplingMode ?? kk.TRILINEAR_SAMPLINGMODE, yk = Yk.onLoad ?? null, Ak = Yk.onError ?? null, Ck = Yk.buffer ?? null, Ek = Yk.deleteBuffer ?? !1, Gk = Yk.format, Lk = Yk.mimeType, Dk = Yk.loaderOptions, Bk = Yk.creationFlags, dk = Yk.useSRGBBuffer ?? !1, lk = Yk.internalTexture ?? null, Sk = Yk.gammaSpace ?? Sk, Ik = Yk.forcedExtension ?? Ik) : Tk = !!Yk, this._gammaSpace = Sk, this._noMipmap = Tk, this._invertY = void 0 === wk ? !bk.d : wk, this._initialSamplingMode = ck, this._buffer = Ck, this._deleteBuffer = Ek, this._mimeType = Lk, this._loaderOptions = Dk, this._creationFlags = Bk, this._useSRGBBuffer = dk, this._forcedExtension = Ik, void 0 !== Gk && (this._format = Gk);
            const qk = this.e_(),
              nk = this._getEngine();
            if (!nk) return;
            nk.onBeforeTextureInitObservable.notifyObservers(this);
            const Kk = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), yk && yk(), !this.isBlocking && qk && qk.resetCachedMaterial()
              },
              ak = (Rk, jk) => {
                this._loadingError = !0, this._errorObject = {
                  message: Rk,
                  exception: jk
                }, Ak && Ak(Rk, jk), kk.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !lk) return this._delayedOnLoad = Kk, void(this._delayedOnError = ak);
            if (this._texture = lk ?? this._getFromCache(this.url, Tk, ck, this._invertY, dk, this.isCube), this._texture)
              if (this._texture.isReady) Uk.b.SetImmediate((() => Kk()));
              else {
                const kk = this._texture.onLoadedObservable.add(Kk);
                this._texture.onErrorObservable.add((Rk => {
                  ak(Rk.message, Rk.exception), this._texture?.onLoadedObservable.remove(kk)
                }))
              }
            else if (qk && qk.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = Kk, this._delayedOnError = ak;
            else {
              try {
                this._texture = nk.createTexture(this.url, Tk, this._invertY, qk, ck, Kk, ak, this._buffer, void 0, this._format, this._forcedExtension, Lk, Dk, Bk, dk)
              } catch (pk) {
                throw ak("error loading", pk), pk
              }
              Ek && (this._buffer = null)
            }
          }
          updateURL(kk) {
            let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              jk = arguments.length > 2 ? arguments[2] : void 0,
              rk = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.e_().markAllMaterialsAsDirty(1, (kk => kk.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = kk), this.url = kk, this._buffer = Rk, this._forcedExtension = rk, this.delayLoadState = 4;
            const Yk = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              Yk ? Yk() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), jk && jk()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const kk = this.e_();
            if (!kk) return;
            let Rk = this.url;
            !Rk && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (Rk = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(Rk, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? Uk.b.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = kk.YB().createTexture(Rk, this._noMipmap, this._invertY, kk, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(kk, Rk, jk, rk) {
            kk *= this._cachedUScale, Rk *= this._cachedVScale, kk -= this.uRotationCenter * this._cachedUScale, Rk -= this.vRotationCenter * this._cachedVScale, jk -= this.wRotationCenter, wk.q.TransformCoordinatesFromFloatsToRef(kk, Rk, jk, this._rowGenerationMatrix, rk), rk.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, rk.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, rk.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * kk === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * kk, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = wk.e.Zero(), this._rowGenerationMatrix = new wk.e, this._t0 = wk.q.Zero(), this._t1 = wk.q.Zero(), this._t2 = wk.q.Zero()), wk.e.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (wk.e.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, wk.l.Matrix[0]), wk.e.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, wk.l.Matrix[1]), wk.e.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, wk.l.Matrix[2]), wk.e.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, wk.l.Matrix[3]), wk.l.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(wk.l.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(wk.l.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(wk.l.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.frk(this._t0), this._t2.frk(this._t0), wk.e.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const Rk = this.e_();
            if (!Rk) return this._cachedTextureMatrix;
            const jk = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && jk !== this._cachedIdentity3x2 && Rk.markAllMaterialsAsDirty(1, (kk => kk.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const Rk = this.e_();
            if (!Rk) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== kk.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === Rk.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = wk.e.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = wk.e.Zero());
            const jk = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case kk.PLANAR_MODE:
                wk.e.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case kk.PROJECTION_MODE: {
                wk.e.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const kk = Rk.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = kk.updateFlag, kk.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                wk.e.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return jk && Rk.markAllMaterialsAsDirty(1, (kk => kk.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const Rk = {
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
            return Bk.d.Clone((() => new kk(this._texture ? this._texture.url : null, this.e_(), Rk)), this)
          }
          serialize() {
            const Rk = this.name;
            kk.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const jk = super.serialize(kk._SerializeInternalTextureUniqueId);
            if (!jk) return null;
            if (kk.SerializeBuffers || kk.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) jk.base64String = this._buffer, jk.name = jk.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const kk = this.mimeType || "image/png";
              jk.base64String = `data:${kk};base64,${(0,Ek.i)(this._buffer)}`
            } else(kk.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (jk.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? Lk(this) : Dk(this));
            return jk.invertY = this._invertY, jk.samplingMode = this.samplingMode, jk._creationFlags = this._creationFlags, jk._useSRGBBuffer = this._useSRGBBuffer, kk._SerializeInternalTextureUniqueId && (jk.internalTextureUniqueId = this._texture?.uniqueId), jk.internalTextureLabel = this._texture?.label, jk.noMipmap = this._noMipmap, this.name = Rk, jk
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(Rk, jk, rk) {
            if (Rk.customType) {
              const kk = Ak.d.Instantiate(Rk.customType).Parse(Rk, jk, rk);
              return Rk.samplingMode && kk.updateSamplingMode && kk._samplingMode && kk._samplingMode !== Rk.samplingMode && kk.updateSamplingMode(Rk.samplingMode), kk
            }
            if (Rk.isCube && !Rk.isRenderTarget) return kk._CubeTextureParser(Rk, jk, rk);
            const Yk = void 0 !== Rk.internalTextureUniqueId;
            if (!Rk.name && !Rk.isRenderTarget && !Yk) return null;
            let Qk;
            if (Yk) {
              const kk = jk.YB().getLoadedTexturesCache();
              for (const jk of kk)
                if (jk.uniqueId === Rk.internalTextureUniqueId) {
                  Qk = jk;
                  break
                }
            }
            const wk = kk => {
              if (kk && kk._texture && (kk._texture._cachedWrapU = null, kk._texture._cachedWrapV = null, kk._texture._cachedWrapR = null), Rk.samplingMode) {
                const jk = Rk.samplingMode;
                kk && kk.samplingMode !== jk && kk.updateSamplingMode(jk)
              }
              if (kk && Rk.animations)
                for (let jk = 0; jk < Rk.animations.length; jk++) {
                  const rk = Rk.animations[jk],
                    Yk = (0, ck.c)("BABYLON.Animation");
                  Yk && kk.animations.push(Yk.Parse(rk))
                }
              kk && kk._texture && (Yk && !Qk && kk._texture._setUniqueId(Rk.internalTextureUniqueId), kk._texture.label = Rk.internalTextureLabel)
            };
            return Bk.d.Parse((() => {
              let Yk = !0;
              if (Rk.noMipmap && (Yk = !1), Rk.mirrorPlane) {
                const rk = kk._CreateMirror(Rk.name, Rk.renderTargetSize, jk, Yk);
                return rk._waitingRenderList = Rk.renderList, rk.mirrorPlane = Ck.c.FromArray(Rk.mirrorPlane), wk(rk), rk
              }
              if (Rk.isRenderTarget && !Rk.base64String) {
                let rk = null;
                if (Rk.isCube) {
                  if (jk.reflectionProbes)
                    for (let kk = 0; kk < jk.reflectionProbes.length; kk++) {
                      const rk = jk.reflectionProbes[kk];
                      if (rk.name === Rk.name) return rk.cubeTexture
                    }
                } else rk = kk._CreateRenderTargetTexture(Rk.name, Rk.renderTargetSize, jk, Yk, Rk._creationFlags ?? 0), rk._waitingRenderList = Rk.renderList;
                return wk(rk), rk
              }
              if (Rk.isVideo) {
                const Qk = kk._CreateVideoTexture(rk + (Rk.url || Rk.name), rk + (Rk.src || Rk.url), jk, Yk, Rk.invertY, Rk.samplingMode, Rk.settings || {});
                return wk(Qk), Qk
              } {
                let Tk;
                if ("string" === typeof Rk.base64String && Rk.base64String && !Qk) {
                  const rk = {
                      buffer: Rk.base64String,
                      noMipmap: !Yk,
                      invertY: Rk.invertY,
                      samplingMode: Rk.samplingMode,
                      useSRGBBuffer: Rk._useSRGBBuffer ?? !1,
                      creationFlags: Rk._creationFlags ?? 0,
                      onLoad: () => {
                        wk(Tk)
                      }
                    },
                    Qk = Rk.base64String,
                    ck = Qk.startsWith("data:") ? Qk.substring(5) : Qk;
                  Tk = kk.CreateFromBase64String("", ck, jk, rk), Tk.name = Rk.name
                } else {
                  let ck;
                  ck = Rk.name && (Rk.name.indexOf("://") > 0 || Rk.name.startsWith("data:")) ? Rk.name : rk + Rk.name, Rk.url && (Rk.url.startsWith("data:") || kk.UseSerializedUrlIfAny) && (ck = Rk.url);
                  const yk = {
                    noMipmap: !Yk,
                    invertY: Rk.invertY,
                    samplingMode: Rk.samplingMode,
                    useSRGBBuffer: Rk._useSRGBBuffer ?? !1,
                    creationFlags: Rk._creationFlags ?? 0,
                    onLoad: () => {
                      wk(Tk)
                    },
                    internalTexture: Qk
                  };
                  Tk = new kk(ck, jk, yk)
                }
                return Tk
              }
            }), Rk, jk)
          }
          static CreateFromBase64String(Rk, jk, rk, Yk, Qk) {
            let wk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : kk.TRILINEAR_SAMPLINGMODE;
            return new kk("data:" + jk, rk, Yk, Qk, wk, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, Rk, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(Rk, jk, rk) {
            let Yk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Qk = arguments.length > 4 ? arguments[4] : void 0,
              wk = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              Tk = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : kk.TRILINEAR_SAMPLINGMODE,
              ck = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              yk = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              Uk = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              Ak = arguments.length > 10 ? arguments[10] : void 0,
              Ck = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== Rk.substring(0, 5) && (Rk = "data:" + Rk), new kk(Rk, rk, Qk, wk, Tk, ck, yk, jk, Yk, Uk, void 0, void 0, Ak, Ck)
          }
        }, (() => {
          const Qk = "function" === typeof Symbol && Symbol.metadata ? Object.create(Fk[Symbol.metadata] ?? null) : void 0;
          Rk = [(0, Yk.L)()], jk = [(0, Yk.L)()], Gk = [(0, Yk.L)()], Ik = [(0, Yk.L)()], dk = [(0, Yk.L)()], lk = [(0, Yk.L)()], Sk = [(0, Yk.L)()], qk = [(0, Yk.L)()], nk = [(0, Yk.L)()], Kk = [(0, Yk.L)()], ak = [(0, Yk.L)()], pk = [(0, Yk.L)()], zk = [(0, Yk.L)()], (0, rk.i)(kk, null, zk, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: kk => "isBlocking" in kk,
              get: kk => kk.isBlocking
            },
            metadata: Qk
          }, null, Hk), (0, rk.i)(null, null, Rk, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: kk => "url" in kk,
              get: kk => kk.url,
              set: (kk, Rk) => {
                kk.url = Rk
              }
            },
            metadata: Qk
          }, Zk, tk), (0, rk.i)(null, null, jk, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: kk => "uOffset" in kk,
              get: kk => kk.uOffset,
              set: (kk, Rk) => {
                kk.uOffset = Rk
              }
            },
            metadata: Qk
          }, Xk, xk), (0, rk.i)(null, null, Gk, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: kk => "vOffset" in kk,
              get: kk => kk.vOffset,
              set: (kk, Rk) => {
                kk.vOffset = Rk
              }
            },
            metadata: Qk
          }, Jk, Nk), (0, rk.i)(null, null, Ik, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: kk => "uScale" in kk,
              get: kk => kk.uScale,
              set: (kk, Rk) => {
                kk.uScale = Rk
              }
            },
            metadata: Qk
          }, vk, fk), (0, rk.i)(null, null, dk, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: kk => "vScale" in kk,
              get: kk => kk.vScale,
              set: (kk, Rk) => {
                kk.vScale = Rk
              }
            },
            metadata: Qk
          }, ik, Vk), (0, rk.i)(null, null, lk, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: kk => "uAng" in kk,
              get: kk => kk.uAng,
              set: (kk, Rk) => {
                kk.uAng = Rk
              }
            },
            metadata: Qk
          }, sk, uk), (0, rk.i)(null, null, Sk, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: kk => "vAng" in kk,
              get: kk => kk.vAng,
              set: (kk, Rk) => {
                kk.vAng = Rk
              }
            },
            metadata: Qk
          }, Pk, mk), (0, rk.i)(null, null, qk, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: kk => "wAng" in kk,
              get: kk => kk.wAng,
              set: (kk, Rk) => {
                kk.wAng = Rk
              }
            },
            metadata: Qk
          }, hk, gk), (0, rk.i)(null, null, nk, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: kk => "uRotationCenter" in kk,
              get: kk => kk.uRotationCenter,
              set: (kk, Rk) => {
                kk.uRotationCenter = Rk
              }
            },
            metadata: Qk
          }, ek, Wk), (0, rk.i)(null, null, Kk, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: kk => "vRotationCenter" in kk,
              get: kk => kk.vRotationCenter,
              set: (kk, Rk) => {
                kk.vRotationCenter = Rk
              }
            },
            metadata: Qk
          }, Ok, Mk), (0, rk.i)(null, null, ak, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: kk => "wRotationCenter" in kk,
              get: kk => kk.wRotationCenter,
              set: (kk, Rk) => {
                kk.wRotationCenter = Rk
              }
            },
            metadata: Qk
          }, kR, RR), (0, rk.i)(null, null, pk, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: kk => "homogeneousRotationInUVTransform" in kk,
              get: kk => kk.homogeneousRotationInUVTransform,
              set: (kk, Rk) => {
                kk.homogeneousRotationInUVTransform = Rk
              }
            },
            metadata: Qk
          }, jR, rR), Qk && Object.defineProperty(kk, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Qk
          })
        })(), kk.SerializeBuffers = !0, kk.ForceSerializeBuffers = !1, kk.OnTextureLoadErrorObservable = new Qk.e, kk._SerializeInternalTextureUniqueId = !1, kk._CubeTextureParser = (kk, Rk, jk) => {
          throw (0, yk.o)("CubeTexture")
        }, kk._CreateMirror = (kk, Rk, jk, rk) => {
          throw (0, yk.o)("MirrorTexture")
        }, kk._CreateRenderTargetTexture = (kk, Rk, jk, rk, Yk) => {
          throw (0, yk.o)("RenderTargetTexture")
        }, kk.NEAREST_SAMPLINGMODE = 1, kk.NEAREST_NEAREST_MIPLINEAR = 8, kk.BILINEAR_SAMPLINGMODE = 2, kk.LINEAR_LINEAR_MIPNEAREST = 11, kk.TRILINEAR_SAMPLINGMODE = 3, kk.LINEAR_LINEAR_MIPLINEAR = 3, kk.NEAREST_NEAREST_MIPNEAREST = 4, kk.NEAREST_LINEAR_MIPNEAREST = 5, kk.NEAREST_LINEAR_MIPLINEAR = 6, kk.NEAREST_LINEAR = 7, kk.NEAREST_NEAREST = 1, kk.LINEAR_NEAREST_MIPNEAREST = 9, kk.LINEAR_NEAREST_MIPLINEAR = 10, kk.LINEAR_LINEAR = 2, kk.LINEAR_NEAREST = 12, kk.EXPLICIT_MODE = 0, kk.SPHERICAL_MODE = 1, kk.PLANAR_MODE = 2, kk.CUBIC_MODE = 3, kk.PROJECTION_MODE = 4, kk.SKYBOX_MODE = 5, kk.INVCUBIC_MODE = 6, kk.EQUIRECTANGULAR_MODE = 7, kk.FIXED_EQUIRECTANGULAR_MODE = 8, kk.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, kk.CLAMP_ADDRESSMODE = 0, kk.WRAP_ADDRESSMODE = 1, kk.MIRROR_ADDRESSMODE = 2, kk.UseSerializedUrlIfAny = !1, kk
      })(),
      dk = !1;

    function lk() {
      dk || (dk = !0, (0, ck.d)("BABYLON.Texture", Ik), Bk.d._TextureParser = Ik.Parse)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);