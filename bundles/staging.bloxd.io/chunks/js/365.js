export const id = 365;
export const ids = [365];
export const modules = {
  46174: (II, JI, iI) => {
    iI.d(JI, {
      d: () => ZI,
      h: () => qI
    });
    var pI = iI(43640),
      rI = iI(43642),
      mI = iI(43440),
      EI = iI(43596),
      gI = iI(43635),
      wI = iI(43627),
      MI = iI(43498),
      uI = iI(43515),
      xI = iI(43744),
      kI = iI(43845),
      eI = iI(43693);

    function PI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const pI = JI.width,
        rI = JI.height;
      if (II instanceof Float32Array) {
        let JI = II.byteLength / II.BYTES_PER_ELEMENT;
        const iI = new Uint8Array(JI);
        for (; --JI >= 0;) {
          let pI = II[JI];
          pI < 0 ? pI = 0 : pI > 1 && (pI = 1), iI[JI] = 255 * pI
        }
        II = iI
      }
      const mI = document.createElement("canvas");
      mI.width = pI, mI.height = rI;
      const EI = mI.getContext("2d");
      if (!EI) return null;
      const gI = EI.createImageData(pI, rI);
      if (gI.data.set(II), EI.putImageData(gI, 0, 0), iI) {
        const II = document.createElement("canvas");
        II.width = pI, II.height = rI;
        const JI = II.getContext("2d");
        return JI ? (JI.translate(0, rI), JI.scale(1, -1), JI.drawImage(mI, 0, 0), II.toDataURL("image/png")) : null
      }
      return mI.toDataURL("image/png")
    }

    function DI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const pI = II.getInternalTexture();
      if (!pI) return null;
      const rI = II._readPixelsSync(JI, iI);
      return rI ? PI(rI, II.getSize(), pI.invertY) : null
    }
    async function LI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const pI = II.getInternalTexture();
      if (!pI) return null;
      const rI = await II.readPixels(JI, iI);
      return rI ? PI(rI, II.getSize(), pI.invertY) : null
    }
    var XI = iI(44053),
      HI = iI(43662);
    let qI = (() => {
        var II;
        let JI, iI, PI, qI, hI, ZI, KI, yI, cI, nI, CI, FI, NI, AI = gI.c,
          VI = [],
          bI = [],
          WI = [],
          GI = [],
          jI = [],
          oI = [],
          fI = [],
          sI = [],
          tI = [],
          SI = [],
          TI = [],
          dI = [],
          aI = [],
          OI = [],
          YI = [],
          RI = [],
          QI = [],
          UI = [],
          lI = [],
          vI = [],
          zI = [],
          BI = [],
          IJ = [],
          JJ = [],
          iJ = [];
        return II = class extends AI {
          static _CreateVideoTexture(JI, iI, pI) {
            arguments.length > 5 && void 0 !== arguments[5] || II.TRILINEAR_SAMPLINGMODE;
            throw (0, MI.j)("VideoTexture")
          }
          get noMipmap() {
            return this._noMipmap
          }
          get mimeType() {
            return this._mimeType
          }
          set isBlocking(II) {
            this._isBlocking = II
          }
          get isBlocking() {
            return this._isBlocking
          }
          get invertY() {
            return this._invertY
          }
          constructor(JI, iI, rI, EI) {
            let gI, wI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : II.TRILINEAR_SAMPLINGMODE,
              MI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              xI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              kI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              eI = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              PI = arguments.length > 9 ? arguments[9] : void 0,
              DI = arguments.length > 10 ? arguments[10] : void 0,
              LI = arguments.length > 11 ? arguments[11] : void 0,
              HI = arguments.length > 12 ? arguments[12] : void 0,
              qI = arguments.length > 13 ? arguments[13] : void 0;
            super(iI), this.url = ((0, pI.i)(this, VI), (0, pI.i)(this, bI, null)), this.uOffset = ((0, pI.i)(this, WI), (0, pI.i)(this, GI, 0)), this.vOffset = ((0, pI.i)(this, jI), (0, pI.i)(this, oI, 0)), this.uScale = ((0, pI.i)(this, fI), (0, pI.i)(this, sI, 1)), this.vScale = ((0, pI.i)(this, tI), (0, pI.i)(this, SI, 1)), this.uAng = ((0, pI.i)(this, TI), (0, pI.i)(this, dI, 0)), this.vAng = ((0, pI.i)(this, aI), (0, pI.i)(this, OI, 0)), this.wAng = ((0, pI.i)(this, YI), (0, pI.i)(this, RI, 0)), this.uRotationCenter = ((0, pI.i)(this, QI), (0, pI.i)(this, UI, .5)), this.vRotationCenter = ((0, pI.i)(this, lI), (0, pI.i)(this, vI, .5)), this.wRotationCenter = ((0, pI.i)(this, zI), (0, pI.i)(this, BI, .5)), this.homogeneousRotationInUVTransform = ((0, pI.i)(this, IJ), (0, pI.i)(this, JJ, !1)), this.inspectableCustomProperties = ((0, pI.i)(this, iJ), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new mI.c, this._isBlocking = !0, this.name = JI || "", this.url = JI;
            let hI = !1,
              ZI = null,
              KI = !0;
            "object" === typeof rI && null !== rI ? (gI = rI.noMipmap ?? !1, EI = rI.invertY ?? !XI.d, wI = rI.samplingMode ?? II.TRILINEAR_SAMPLINGMODE, MI = rI.onLoad ?? null, xI = rI.onError ?? null, kI = rI.buffer ?? null, eI = rI.deleteBuffer ?? !1, PI = rI.format, DI = rI.mimeType, LI = rI.loaderOptions, HI = rI.creationFlags, hI = rI.useSRGBBuffer ?? !1, ZI = rI.internalTexture ?? null, KI = rI.gammaSpace ?? KI, qI = rI.forcedExtension ?? qI) : gI = !!rI, this._gammaSpace = KI, this._noMipmap = gI, this._invertY = void 0 === EI ? !XI.d : EI, this._initialSamplingMode = wI, this._buffer = kI, this._deleteBuffer = eI, this._mimeType = DI, this._loaderOptions = LI, this._creationFlags = HI, this._useSRGBBuffer = hI, this._forcedExtension = qI, void 0 !== PI && (this._format = PI);
            const yI = this.k_(),
              cI = this._getEngine();
            if (!cI) return;
            cI.onBeforeTextureInitObservable.notifyObservers(this);
            const nI = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), MI && MI(), !this.isBlocking && yI && yI.resetCachedMaterial()
              },
              CI = (JI, iI) => {
                this._loadingError = !0, this._errorObject = {
                  message: JI,
                  exception: iI
                }, xI && xI(JI, iI), II.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !ZI) return this._delayedOnLoad = nI, void(this._delayedOnError = CI);
            if (this._texture = ZI ?? this._getFromCache(this.url, gI, wI, this._invertY, hI, this.isCube), this._texture)
              if (this._texture.isReady) uI.b.SetImmediate((() => nI()));
              else {
                const II = this._texture.onLoadedObservable.add(nI);
                this._texture.onErrorObservable.add((JI => {
                  CI(JI.message, JI.exception), this._texture?.onLoadedObservable.remove(II)
                }))
              }
            else if (yI && yI.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = nI, this._delayedOnError = CI;
            else {
              try {
                this._texture = cI.createTexture(this.url, gI, this._invertY, yI, wI, nI, CI, this._buffer, void 0, this._format, this._forcedExtension, DI, LI, HI, hI)
              } catch (FI) {
                throw CI("error loading", FI), FI
              }
              eI && (this._buffer = null)
            }
          }
          updateURL(II) {
            let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              iI = arguments.length > 2 ? arguments[2] : void 0,
              pI = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.k_().markAllMaterialsAsDirty(1, (II => II.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = II), this.url = II, this._buffer = JI, this._forcedExtension = pI, this.delayLoadState = 4;
            const rI = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              rI ? rI() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), iI && iI()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const II = this.k_();
            if (!II) return;
            let JI = this.url;
            !JI && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (JI = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(JI, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? uI.b.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = II.DH().createTexture(JI, this._noMipmap, this._invertY, II, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(II, JI, iI, pI) {
            II *= this._cachedUScale, JI *= this._cachedVScale, II -= this.uRotationCenter * this._cachedUScale, JI -= this.vRotationCenter * this._cachedVScale, iI -= this.wRotationCenter, EI.v.TransformCoordinatesFromFloatsToRef(II, JI, iI, this._rowGenerationMatrix, pI), pI.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, pI.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, pI.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * II === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * II, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = EI.e.Zero(), this._rowGenerationMatrix = new EI.e, this._t0 = EI.v.Zero(), this._t1 = EI.v.Zero(), this._t2 = EI.v.Zero()), EI.e.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (EI.e.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, EI.p.Matrix[0]), EI.e.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, EI.p.Matrix[1]), EI.e.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, EI.p.Matrix[2]), EI.e.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, EI.p.Matrix[3]), EI.p.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(EI.p.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(EI.p.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(EI.p.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.LpI(this._t0), this._t2.LpI(this._t0), EI.e.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const JI = this.k_();
            if (!JI) return this._cachedTextureMatrix;
            const iI = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && iI !== this._cachedIdentity3x2 && JI.markAllMaterialsAsDirty(1, (II => II.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const JI = this.k_();
            if (!JI) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== II.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === JI.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = EI.e.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = EI.e.Zero());
            const iI = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case II.PLANAR_MODE:
                EI.e.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case II.PROJECTION_MODE: {
                EI.e.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const II = JI.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = II.updateFlag, II.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                EI.e.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return iI && JI.markAllMaterialsAsDirty(1, (II => II.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const JI = {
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
            return HI.c.Clone((() => new II(this._texture ? this._texture.url : null, this.k_(), JI)), this)
          }
          serialize() {
            const JI = this.name;
            II.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const iI = super.serialize(II._SerializeInternalTextureUniqueId);
            if (!iI) return null;
            if (II.SerializeBuffers || II.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) iI.base64String = this._buffer, iI.name = iI.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const II = this.mimeType || "image/png";
              iI.base64String = `data:${II};base64,${(0,eI.h)(this._buffer)}`
            } else(II.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (iI.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? DI(this) : LI(this));
            return iI.invertY = this._invertY, iI.samplingMode = this.samplingMode, iI._creationFlags = this._creationFlags, iI._useSRGBBuffer = this._useSRGBBuffer, II._SerializeInternalTextureUniqueId && (iI.internalTextureUniqueId = this._texture?.uniqueId), iI.internalTextureLabel = this._texture?.label, iI.noMipmap = this._noMipmap, this.name = JI, iI
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(JI, iI, pI) {
            if (JI.customType) {
              const II = xI.b.Instantiate(JI.customType).Parse(JI, iI, pI);
              return JI.samplingMode && II.updateSamplingMode && II._samplingMode && II._samplingMode !== JI.samplingMode && II.updateSamplingMode(JI.samplingMode), II
            }
            if (JI.isCube && !JI.isRenderTarget) return II._CubeTextureParser(JI, iI, pI);
            const rI = void 0 !== JI.internalTextureUniqueId;
            if (!JI.name && !JI.isRenderTarget && !rI) return null;
            let mI;
            if (rI) {
              const II = iI.DH().getLoadedTexturesCache();
              for (const iI of II)
                if (iI.uniqueId === JI.internalTextureUniqueId) {
                  mI = iI;
                  break
                }
            }
            const EI = II => {
              if (II && II._texture && (II._texture._cachedWrapU = null, II._texture._cachedWrapV = null, II._texture._cachedWrapR = null), JI.samplingMode) {
                const iI = JI.samplingMode;
                II && II.samplingMode !== iI && II.updateSamplingMode(iI)
              }
              if (II && JI.animations)
                for (let iI = 0; iI < JI.animations.length; iI++) {
                  const pI = JI.animations[iI],
                    rI = (0, wI.e)("BABYLON.Animation");
                  rI && II.animations.push(rI.Parse(pI))
                }
              II && II._texture && (rI && !mI && II._texture._setUniqueId(JI.internalTextureUniqueId), II._texture.label = JI.internalTextureLabel)
            };
            return HI.c.Parse((() => {
              let rI = !0;
              if (JI.noMipmap && (rI = !1), JI.mirrorPlane) {
                const pI = II._CreateMirror(JI.name, JI.renderTargetSize, iI, rI);
                return pI._waitingRenderList = JI.renderList, pI.mirrorPlane = kI.e.FromArray(JI.mirrorPlane), EI(pI), pI
              }
              if (JI.isRenderTarget && !JI.base64String) {
                let pI = null;
                if (JI.isCube) {
                  if (iI.reflectionProbes)
                    for (let II = 0; II < iI.reflectionProbes.length; II++) {
                      const pI = iI.reflectionProbes[II];
                      if (pI.name === JI.name) return pI.cubeTexture
                    }
                } else pI = II._CreateRenderTargetTexture(JI.name, JI.renderTargetSize, iI, rI, JI._creationFlags ?? 0), pI._waitingRenderList = JI.renderList;
                return EI(pI), pI
              }
              if (JI.isVideo) {
                const mI = II._CreateVideoTexture(pI + (JI.url || JI.name), pI + (JI.src || JI.url), iI, rI, JI.invertY, JI.samplingMode, JI.settings || {});
                return EI(mI), mI
              } {
                let gI;
                if ("string" === typeof JI.base64String && JI.base64String && !mI) {
                  const pI = {
                      buffer: JI.base64String,
                      noMipmap: !rI,
                      invertY: JI.invertY,
                      samplingMode: JI.samplingMode,
                      useSRGBBuffer: JI._useSRGBBuffer ?? !1,
                      creationFlags: JI._creationFlags ?? 0,
                      onLoad: () => {
                        EI(gI)
                      }
                    },
                    mI = JI.base64String,
                    wI = mI.startsWith("data:") ? mI.substring(5) : mI;
                  gI = II.CreateFromBase64String("", wI, iI, pI), gI.name = JI.name
                } else {
                  let wI;
                  wI = JI.name && (JI.name.indexOf("://") > 0 || JI.name.startsWith("data:")) ? JI.name : pI + JI.name, JI.url && (JI.url.startsWith("data:") || II.UseSerializedUrlIfAny) && (wI = JI.url);
                  const MI = {
                    noMipmap: !rI,
                    invertY: JI.invertY,
                    samplingMode: JI.samplingMode,
                    useSRGBBuffer: JI._useSRGBBuffer ?? !1,
                    creationFlags: JI._creationFlags ?? 0,
                    onLoad: () => {
                      EI(gI)
                    },
                    internalTexture: mI
                  };
                  gI = new II(wI, iI, MI)
                }
                return gI
              }
            }), JI, iI)
          }
          static CreateFromBase64String(JI, iI, pI, rI, mI) {
            let EI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : II.TRILINEAR_SAMPLINGMODE;
            return new II("data:" + iI, pI, rI, mI, EI, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, JI, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(JI, iI, pI) {
            let rI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              mI = arguments.length > 4 ? arguments[4] : void 0,
              EI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              gI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : II.TRILINEAR_SAMPLINGMODE,
              wI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              MI = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              uI = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              xI = arguments.length > 10 ? arguments[10] : void 0,
              kI = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== JI.substring(0, 5) && (JI = "data:" + JI), new II(JI, pI, mI, EI, gI, wI, MI, iI, rI, uI, void 0, void 0, xI, kI)
          }
        }, (() => {
          const mI = "function" === typeof Symbol && Symbol.metadata ? Object.create(AI[Symbol.metadata] ?? null) : void 0;
          JI = [(0, rI.L)()], iI = [(0, rI.L)()], PI = [(0, rI.L)()], qI = [(0, rI.L)()], hI = [(0, rI.L)()], ZI = [(0, rI.L)()], KI = [(0, rI.L)()], yI = [(0, rI.L)()], cI = [(0, rI.L)()], nI = [(0, rI.L)()], CI = [(0, rI.L)()], FI = [(0, rI.L)()], NI = [(0, rI.L)()], (0, pI.g)(II, null, NI, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: II => "isBlocking" in II,
              get: II => II.isBlocking
            },
            metadata: mI
          }, null, VI), (0, pI.g)(null, null, JI, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: II => "url" in II,
              get: II => II.url,
              set: (II, JI) => {
                II.url = JI
              }
            },
            metadata: mI
          }, bI, WI), (0, pI.g)(null, null, iI, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: II => "uOffset" in II,
              get: II => II.uOffset,
              set: (II, JI) => {
                II.uOffset = JI
              }
            },
            metadata: mI
          }, GI, jI), (0, pI.g)(null, null, PI, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: II => "vOffset" in II,
              get: II => II.vOffset,
              set: (II, JI) => {
                II.vOffset = JI
              }
            },
            metadata: mI
          }, oI, fI), (0, pI.g)(null, null, qI, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: II => "uScale" in II,
              get: II => II.uScale,
              set: (II, JI) => {
                II.uScale = JI
              }
            },
            metadata: mI
          }, sI, tI), (0, pI.g)(null, null, hI, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: II => "vScale" in II,
              get: II => II.vScale,
              set: (II, JI) => {
                II.vScale = JI
              }
            },
            metadata: mI
          }, SI, TI), (0, pI.g)(null, null, ZI, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: II => "uAng" in II,
              get: II => II.uAng,
              set: (II, JI) => {
                II.uAng = JI
              }
            },
            metadata: mI
          }, dI, aI), (0, pI.g)(null, null, KI, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: II => "vAng" in II,
              get: II => II.vAng,
              set: (II, JI) => {
                II.vAng = JI
              }
            },
            metadata: mI
          }, OI, YI), (0, pI.g)(null, null, yI, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: II => "wAng" in II,
              get: II => II.wAng,
              set: (II, JI) => {
                II.wAng = JI
              }
            },
            metadata: mI
          }, RI, QI), (0, pI.g)(null, null, cI, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: II => "uRotationCenter" in II,
              get: II => II.uRotationCenter,
              set: (II, JI) => {
                II.uRotationCenter = JI
              }
            },
            metadata: mI
          }, UI, lI), (0, pI.g)(null, null, nI, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: II => "vRotationCenter" in II,
              get: II => II.vRotationCenter,
              set: (II, JI) => {
                II.vRotationCenter = JI
              }
            },
            metadata: mI
          }, vI, zI), (0, pI.g)(null, null, CI, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: II => "wRotationCenter" in II,
              get: II => II.wRotationCenter,
              set: (II, JI) => {
                II.wRotationCenter = JI
              }
            },
            metadata: mI
          }, BI, IJ), (0, pI.g)(null, null, FI, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: II => "homogeneousRotationInUVTransform" in II,
              get: II => II.homogeneousRotationInUVTransform,
              set: (II, JI) => {
                II.homogeneousRotationInUVTransform = JI
              }
            },
            metadata: mI
          }, JJ, iJ), mI && Object.defineProperty(II, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: mI
          })
        })(), II.SerializeBuffers = !0, II.ForceSerializeBuffers = !1, II.OnTextureLoadErrorObservable = new mI.c, II._SerializeInternalTextureUniqueId = !1, II._CubeTextureParser = (II, JI, iI) => {
          throw (0, MI.j)("CubeTexture")
        }, II._CreateMirror = (II, JI, iI, pI) => {
          throw (0, MI.j)("MirrorTexture")
        }, II._CreateRenderTargetTexture = (II, JI, iI, pI, rI) => {
          throw (0, MI.j)("RenderTargetTexture")
        }, II.NEAREST_SAMPLINGMODE = 1, II.NEAREST_NEAREST_MIPLINEAR = 8, II.BILINEAR_SAMPLINGMODE = 2, II.LINEAR_LINEAR_MIPNEAREST = 11, II.TRILINEAR_SAMPLINGMODE = 3, II.LINEAR_LINEAR_MIPLINEAR = 3, II.NEAREST_NEAREST_MIPNEAREST = 4, II.NEAREST_LINEAR_MIPNEAREST = 5, II.NEAREST_LINEAR_MIPLINEAR = 6, II.NEAREST_LINEAR = 7, II.NEAREST_NEAREST = 1, II.LINEAR_NEAREST_MIPNEAREST = 9, II.LINEAR_NEAREST_MIPLINEAR = 10, II.LINEAR_LINEAR = 2, II.LINEAR_NEAREST = 12, II.EXPLICIT_MODE = 0, II.SPHERICAL_MODE = 1, II.PLANAR_MODE = 2, II.CUBIC_MODE = 3, II.PROJECTION_MODE = 4, II.SKYBOX_MODE = 5, II.INVCUBIC_MODE = 6, II.EQUIRECTANGULAR_MODE = 7, II.FIXED_EQUIRECTANGULAR_MODE = 8, II.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, II.CLAMP_ADDRESSMODE = 0, II.WRAP_ADDRESSMODE = 1, II.MIRROR_ADDRESSMODE = 2, II.UseSerializedUrlIfAny = !1, II
      })(),
      hI = !1;

    function ZI() {
      hI || (hI = !0, (0, wI.g)("BABYLON.Texture", qI), HI.c._TextureParser = qI.Parse)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);