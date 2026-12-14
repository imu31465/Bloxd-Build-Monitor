export const id = 344;
export const ids = [344];
export const modules = {
  44742: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => AY,
      f: () => DY
    });
    var lY = bY(42610),
      HY = bY(42618),
      vY = bY(42421),
      qY = bY(42582),
      BY = bY(42603),
      VY = bY(42601),
      yY = bY(42479),
      pY = bY(42490),
      ZY = bY(42711),
      fY = bY(42820),
      CY = bY(42676);

    function oY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const lY = QY.width,
        HY = QY.height;
      if (YY instanceof Float32Array) {
        let QY = YY.byteLength / YY.BYTES_PER_ELEMENT;
        const bY = new Uint8Array(QY);
        for (; --QY >= 0;) {
          let lY = YY[QY];
          lY < 0 ? lY = 0 : lY > 1 && (lY = 1), bY[QY] = 255 * lY
        }
        YY = bY
      }
      const vY = document.createElement("canvas");
      vY.width = lY, vY.height = HY;
      const qY = vY.getContext("2d");
      if (!qY) return null;
      const BY = qY.createImageData(lY, HY);
      if (BY.data.set(YY), qY.putImageData(BY, 0, 0), bY) {
        const YY = document.createElement("canvas");
        YY.width = lY, YY.height = HY;
        const QY = YY.getContext("2d");
        return QY ? (QY.translate(0, HY), QY.scale(1, -1), QY.drawImage(vY, 0, 0), YY.toDataURL("image/png")) : null
      }
      return vY.toDataURL("image/png")
    }

    function FY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const lY = YY.getInternalTexture();
      if (!lY) return null;
      const HY = YY._readPixelsSync(QY, bY);
      return HY ? oY(HY, YY.getSize(), lY.invertY) : null
    }
    async function xY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const lY = YY.getInternalTexture();
      if (!lY) return null;
      const HY = await YY.readPixels(QY, bY);
      return HY ? oY(HY, YY.getSize(), lY.invertY) : null
    }
    var KY = bY(43031),
      eY = bY(42642);
    let DY = (() => {
        var YY;
        let QY, bY, oY, DY, GY, AY, LY, mY, PY, rY, jY, cY, hY, wY = BY.d,
          dY = [],
          gY = [],
          zY = [],
          iY = [],
          uY = [],
          OY = [],
          WY = [],
          tY = [],
          EY = [],
          UY = [],
          NY = [],
          IY = [],
          sY = [],
          nY = [],
          MY = [],
          aY = [],
          XY = [],
          TY = [],
          RY = [],
          SY = [],
          JY = [],
          kY = [],
          YQ = [],
          QQ = [],
          bQ = [];
        return YY = class extends wY {
          static _CreateVideoTexture(QY, bY, lY) {
            arguments.length > 5 && void 0 !== arguments[5] || YY.TRILINEAR_SAMPLINGMODE;
            throw (0, yY.g)("VideoTexture")
          }
          get noMipmap() {
            return this._noMipmap
          }
          get mimeType() {
            return this._mimeType
          }
          set isBlocking(YY) {
            this._isBlocking = YY
          }
          get isBlocking() {
            return this._isBlocking
          }
          get invertY() {
            return this._invertY
          }
          constructor(QY, bY, HY, qY) {
            let BY, VY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : YY.TRILINEAR_SAMPLINGMODE,
              yY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              ZY = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              fY = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              CY = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              oY = arguments.length > 9 ? arguments[9] : void 0,
              FY = arguments.length > 10 ? arguments[10] : void 0,
              xY = arguments.length > 11 ? arguments[11] : void 0,
              eY = arguments.length > 12 ? arguments[12] : void 0,
              DY = arguments.length > 13 ? arguments[13] : void 0;
            super(bY), this.url = ((0, lY.l)(this, dY), (0, lY.l)(this, gY, null)), this.uOffset = ((0, lY.l)(this, zY), (0, lY.l)(this, iY, 0)), this.vOffset = ((0, lY.l)(this, uY), (0, lY.l)(this, OY, 0)), this.uScale = ((0, lY.l)(this, WY), (0, lY.l)(this, tY, 1)), this.vScale = ((0, lY.l)(this, EY), (0, lY.l)(this, UY, 1)), this.uAng = ((0, lY.l)(this, NY), (0, lY.l)(this, IY, 0)), this.vAng = ((0, lY.l)(this, sY), (0, lY.l)(this, nY, 0)), this.wAng = ((0, lY.l)(this, MY), (0, lY.l)(this, aY, 0)), this.uRotationCenter = ((0, lY.l)(this, XY), (0, lY.l)(this, TY, .5)), this.vRotationCenter = ((0, lY.l)(this, RY), (0, lY.l)(this, SY, .5)), this.wRotationCenter = ((0, lY.l)(this, JY), (0, lY.l)(this, kY, .5)), this.homogeneousRotationInUVTransform = ((0, lY.l)(this, YQ), (0, lY.l)(this, QQ, !1)), this.inspectableCustomProperties = ((0, lY.l)(this, bQ), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new vY.d, this._isBlocking = !0, this.name = QY || "", this.url = QY;
            let GY = !1,
              AY = null,
              LY = !0;
            "object" === typeof HY && null !== HY ? (BY = HY.noMipmap ?? !1, qY = HY.invertY ?? !KY.c, VY = HY.samplingMode ?? YY.TRILINEAR_SAMPLINGMODE, yY = HY.onLoad ?? null, ZY = HY.onError ?? null, fY = HY.buffer ?? null, CY = HY.deleteBuffer ?? !1, oY = HY.format, FY = HY.mimeType, xY = HY.loaderOptions, eY = HY.creationFlags, GY = HY.useSRGBBuffer ?? !1, AY = HY.internalTexture ?? null, LY = HY.gammaSpace ?? LY, DY = HY.forcedExtension ?? DY) : BY = !!HY, this._gammaSpace = LY, this._noMipmap = BY, this._invertY = void 0 === qY ? !KY.c : qY, this._initialSamplingMode = VY, this._buffer = fY, this._deleteBuffer = CY, this._mimeType = FY, this._loaderOptions = xY, this._creationFlags = eY, this._useSRGBBuffer = GY, this._forcedExtension = DY, void 0 !== oY && (this._format = oY);
            const mY = this.F_(),
              PY = this._getEngine();
            if (!PY) return;
            PY.onBeforeTextureInitObservable.notifyObservers(this);
            const rY = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), yY && yY(), !this.isBlocking && mY && mY.resetCachedMaterial()
              },
              jY = (QY, bY) => {
                this._loadingError = !0, this._errorObject = {
                  message: QY,
                  exception: bY
                }, ZY && ZY(QY, bY), YY.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !AY) return this._delayedOnLoad = rY, void(this._delayedOnError = jY);
            if (this._texture = AY ?? this._getFromCache(this.url, BY, VY, this._invertY, GY, this.isCube), this._texture)
              if (this._texture.isReady) pY.c.SetImmediate((() => rY()));
              else {
                const YY = this._texture.onLoadedObservable.add(rY);
                this._texture.onErrorObservable.add((QY => {
                  jY(QY.message, QY.exception), this._texture?.onLoadedObservable.remove(YY)
                }))
              }
            else if (mY && mY.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = rY, this._delayedOnError = jY;
            else {
              try {
                this._texture = PY.createTexture(this.url, BY, this._invertY, mY, VY, rY, jY, this._buffer, void 0, this._format, this._forcedExtension, FY, xY, eY, GY)
              } catch (cY) {
                throw jY("error loading", cY), cY
              }
              CY && (this._buffer = null)
            }
          }
          updateURL(YY) {
            let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              bY = arguments.length > 2 ? arguments[2] : void 0,
              lY = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.F_().markAllMaterialsAsDirty(1, (YY => YY.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = YY), this.url = YY, this._buffer = QY, this._forcedExtension = lY, this.delayLoadState = 4;
            const HY = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              HY ? HY() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), bY && bY()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const YY = this.F_();
            if (!YY) return;
            let QY = this.url;
            !QY && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (QY = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(QY, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? pY.c.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = YY.GK().createTexture(QY, this._noMipmap, this._invertY, YY, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(YY, QY, bY, lY) {
            YY *= this._cachedUScale, QY *= this._cachedVScale, YY -= this.uRotationCenter * this._cachedUScale, QY -= this.vRotationCenter * this._cachedVScale, bY -= this.wRotationCenter, qY.l.TransformCoordinatesFromFloatsToRef(YY, QY, bY, this._rowGenerationMatrix, lY), lY.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, lY.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, lY.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * YY === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * YY, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = qY.d.Zero(), this._rowGenerationMatrix = new qY.d, this._t0 = qY.l.Zero(), this._t1 = qY.l.Zero(), this._t2 = qY.l.Zero()), qY.d.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (qY.d.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, qY.h.Matrix[0]), qY.d.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, qY.h.Matrix[1]), qY.d.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, qY.h.Matrix[2]), qY.d.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, qY.h.Matrix[3]), qY.h.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(qY.h.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(qY.h.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(qY.h.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.ilY(this._t0), this._t2.ilY(this._t0), qY.d.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const QY = this.F_();
            if (!QY) return this._cachedTextureMatrix;
            const bY = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && bY !== this._cachedIdentity3x2 && QY.markAllMaterialsAsDirty(1, (YY => YY.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const QY = this.F_();
            if (!QY) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== YY.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === QY.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = qY.d.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = qY.d.Zero());
            const bY = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case YY.PLANAR_MODE:
                qY.d.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case YY.PROJECTION_MODE: {
                qY.d.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const YY = QY.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = YY.updateFlag, YY.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                qY.d.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return bY && QY.markAllMaterialsAsDirty(1, (YY => YY.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const QY = {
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
            return eY.e.Clone((() => new YY(this._texture ? this._texture.url : null, this.F_(), QY)), this)
          }
          serialize() {
            const QY = this.name;
            YY.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const bY = super.serialize(YY._SerializeInternalTextureUniqueId);
            if (!bY) return null;
            if (YY.SerializeBuffers || YY.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) bY.base64String = this._buffer, bY.name = bY.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const YY = this.mimeType || "image/png";
              bY.base64String = `data:${YY};base64,${(0,CY.e)(this._buffer)}`
            } else(YY.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (bY.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? FY(this) : xY(this));
            return bY.invertY = this._invertY, bY.samplingMode = this.samplingMode, bY._creationFlags = this._creationFlags, bY._useSRGBBuffer = this._useSRGBBuffer, YY._SerializeInternalTextureUniqueId && (bY.internalTextureUniqueId = this._texture?.uniqueId), bY.internalTextureLabel = this._texture?.label, bY.noMipmap = this._noMipmap, this.name = QY, bY
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(QY, bY, lY) {
            if (QY.customType) {
              const YY = ZY.c.Instantiate(QY.customType).Parse(QY, bY, lY);
              return QY.samplingMode && YY.updateSamplingMode && YY._samplingMode && YY._samplingMode !== QY.samplingMode && YY.updateSamplingMode(QY.samplingMode), YY
            }
            if (QY.isCube && !QY.isRenderTarget) return YY._CubeTextureParser(QY, bY, lY);
            const HY = void 0 !== QY.internalTextureUniqueId;
            if (!QY.name && !QY.isRenderTarget && !HY) return null;
            let vY;
            if (HY) {
              const YY = bY.GK().getLoadedTexturesCache();
              for (const bY of YY)
                if (bY.uniqueId === QY.internalTextureUniqueId) {
                  vY = bY;
                  break
                }
            }
            const qY = YY => {
              if (YY && YY._texture && (YY._texture._cachedWrapU = null, YY._texture._cachedWrapV = null, YY._texture._cachedWrapR = null), QY.samplingMode) {
                const bY = QY.samplingMode;
                YY && YY.samplingMode !== bY && YY.updateSamplingMode(bY)
              }
              if (YY && QY.animations)
                for (let bY = 0; bY < QY.animations.length; bY++) {
                  const lY = QY.animations[bY],
                    HY = (0, VY.d)("BABYLON.Animation");
                  HY && YY.animations.push(HY.Parse(lY))
                }
              YY && YY._texture && (HY && !vY && YY._texture._setUniqueId(QY.internalTextureUniqueId), YY._texture.label = QY.internalTextureLabel)
            };
            return eY.e.Parse((() => {
              let HY = !0;
              if (QY.noMipmap && (HY = !1), QY.mirrorPlane) {
                const lY = YY._CreateMirror(QY.name, QY.renderTargetSize, bY, HY);
                return lY._waitingRenderList = QY.renderList, lY.mirrorPlane = fY.b.FromArray(QY.mirrorPlane), qY(lY), lY
              }
              if (QY.isRenderTarget && !QY.base64String) {
                let lY = null;
                if (QY.isCube) {
                  if (bY.reflectionProbes)
                    for (let YY = 0; YY < bY.reflectionProbes.length; YY++) {
                      const lY = bY.reflectionProbes[YY];
                      if (lY.name === QY.name) return lY.cubeTexture
                    }
                } else lY = YY._CreateRenderTargetTexture(QY.name, QY.renderTargetSize, bY, HY, QY._creationFlags ?? 0), lY._waitingRenderList = QY.renderList;
                return qY(lY), lY
              }
              if (QY.isVideo) {
                const vY = YY._CreateVideoTexture(lY + (QY.url || QY.name), lY + (QY.src || QY.url), bY, HY, QY.invertY, QY.samplingMode, QY.settings || {});
                return qY(vY), vY
              } {
                let BY;
                if ("string" === typeof QY.base64String && QY.base64String && !vY) {
                  const lY = {
                      buffer: QY.base64String,
                      noMipmap: !HY,
                      invertY: QY.invertY,
                      samplingMode: QY.samplingMode,
                      useSRGBBuffer: QY._useSRGBBuffer ?? !1,
                      creationFlags: QY._creationFlags ?? 0,
                      onLoad: () => {
                        qY(BY)
                      }
                    },
                    vY = QY.base64String,
                    VY = vY.startsWith("data:") ? vY.substring(5) : vY;
                  BY = YY.CreateFromBase64String("", VY, bY, lY), BY.name = QY.name
                } else {
                  let VY;
                  VY = QY.name && (QY.name.indexOf("://") > 0 || QY.name.startsWith("data:")) ? QY.name : lY + QY.name, QY.url && (QY.url.startsWith("data:") || YY.UseSerializedUrlIfAny) && (VY = QY.url);
                  const yY = {
                    noMipmap: !HY,
                    invertY: QY.invertY,
                    samplingMode: QY.samplingMode,
                    useSRGBBuffer: QY._useSRGBBuffer ?? !1,
                    creationFlags: QY._creationFlags ?? 0,
                    onLoad: () => {
                      qY(BY)
                    },
                    internalTexture: vY
                  };
                  BY = new YY(VY, bY, yY)
                }
                return BY
              }
            }), QY, bY)
          }
          static CreateFromBase64String(QY, bY, lY, HY, vY) {
            let qY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : YY.TRILINEAR_SAMPLINGMODE;
            return new YY("data:" + bY, lY, HY, vY, qY, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, QY, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(QY, bY, lY) {
            let HY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              vY = arguments.length > 4 ? arguments[4] : void 0,
              qY = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              BY = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : YY.TRILINEAR_SAMPLINGMODE,
              VY = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              yY = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              pY = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              ZY = arguments.length > 10 ? arguments[10] : void 0,
              fY = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== QY.substring(0, 5) && (QY = "data:" + QY), new YY(QY, lY, vY, qY, BY, VY, yY, bY, HY, pY, void 0, void 0, ZY, fY)
          }
        }, (() => {
          const vY = "function" === typeof Symbol && Symbol.metadata ? Object.create(wY[Symbol.metadata] ?? null) : void 0;
          QY = [(0, HY.F)()], bY = [(0, HY.F)()], oY = [(0, HY.F)()], DY = [(0, HY.F)()], GY = [(0, HY.F)()], AY = [(0, HY.F)()], LY = [(0, HY.F)()], mY = [(0, HY.F)()], PY = [(0, HY.F)()], rY = [(0, HY.F)()], jY = [(0, HY.F)()], cY = [(0, HY.F)()], hY = [(0, HY.F)()], (0, lY.k)(YY, null, hY, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: YY => "isBlocking" in YY,
              get: YY => YY.isBlocking
            },
            metadata: vY
          }, null, dY), (0, lY.k)(null, null, QY, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: YY => "url" in YY,
              get: YY => YY.url,
              set: (YY, QY) => {
                YY.url = QY
              }
            },
            metadata: vY
          }, gY, zY), (0, lY.k)(null, null, bY, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: YY => "uOffset" in YY,
              get: YY => YY.uOffset,
              set: (YY, QY) => {
                YY.uOffset = QY
              }
            },
            metadata: vY
          }, iY, uY), (0, lY.k)(null, null, oY, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: YY => "vOffset" in YY,
              get: YY => YY.vOffset,
              set: (YY, QY) => {
                YY.vOffset = QY
              }
            },
            metadata: vY
          }, OY, WY), (0, lY.k)(null, null, DY, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: YY => "uScale" in YY,
              get: YY => YY.uScale,
              set: (YY, QY) => {
                YY.uScale = QY
              }
            },
            metadata: vY
          }, tY, EY), (0, lY.k)(null, null, GY, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: YY => "vScale" in YY,
              get: YY => YY.vScale,
              set: (YY, QY) => {
                YY.vScale = QY
              }
            },
            metadata: vY
          }, UY, NY), (0, lY.k)(null, null, AY, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: YY => "uAng" in YY,
              get: YY => YY.uAng,
              set: (YY, QY) => {
                YY.uAng = QY
              }
            },
            metadata: vY
          }, IY, sY), (0, lY.k)(null, null, LY, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: YY => "vAng" in YY,
              get: YY => YY.vAng,
              set: (YY, QY) => {
                YY.vAng = QY
              }
            },
            metadata: vY
          }, nY, MY), (0, lY.k)(null, null, mY, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: YY => "wAng" in YY,
              get: YY => YY.wAng,
              set: (YY, QY) => {
                YY.wAng = QY
              }
            },
            metadata: vY
          }, aY, XY), (0, lY.k)(null, null, PY, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: YY => "uRotationCenter" in YY,
              get: YY => YY.uRotationCenter,
              set: (YY, QY) => {
                YY.uRotationCenter = QY
              }
            },
            metadata: vY
          }, TY, RY), (0, lY.k)(null, null, rY, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: YY => "vRotationCenter" in YY,
              get: YY => YY.vRotationCenter,
              set: (YY, QY) => {
                YY.vRotationCenter = QY
              }
            },
            metadata: vY
          }, SY, JY), (0, lY.k)(null, null, jY, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: YY => "wRotationCenter" in YY,
              get: YY => YY.wRotationCenter,
              set: (YY, QY) => {
                YY.wRotationCenter = QY
              }
            },
            metadata: vY
          }, kY, YQ), (0, lY.k)(null, null, cY, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: YY => "homogeneousRotationInUVTransform" in YY,
              get: YY => YY.homogeneousRotationInUVTransform,
              set: (YY, QY) => {
                YY.homogeneousRotationInUVTransform = QY
              }
            },
            metadata: vY
          }, QQ, bQ), vY && Object.defineProperty(YY, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: vY
          })
        })(), YY.SerializeBuffers = !0, YY.ForceSerializeBuffers = !1, YY.OnTextureLoadErrorObservable = new vY.d, YY._SerializeInternalTextureUniqueId = !1, YY._CubeTextureParser = (YY, QY, bY) => {
          throw (0, yY.g)("CubeTexture")
        }, YY._CreateMirror = (YY, QY, bY, lY) => {
          throw (0, yY.g)("MirrorTexture")
        }, YY._CreateRenderTargetTexture = (YY, QY, bY, lY, HY) => {
          throw (0, yY.g)("RenderTargetTexture")
        }, YY.NEAREST_SAMPLINGMODE = 1, YY.NEAREST_NEAREST_MIPLINEAR = 8, YY.BILINEAR_SAMPLINGMODE = 2, YY.LINEAR_LINEAR_MIPNEAREST = 11, YY.TRILINEAR_SAMPLINGMODE = 3, YY.LINEAR_LINEAR_MIPLINEAR = 3, YY.NEAREST_NEAREST_MIPNEAREST = 4, YY.NEAREST_LINEAR_MIPNEAREST = 5, YY.NEAREST_LINEAR_MIPLINEAR = 6, YY.NEAREST_LINEAR = 7, YY.NEAREST_NEAREST = 1, YY.LINEAR_NEAREST_MIPNEAREST = 9, YY.LINEAR_NEAREST_MIPLINEAR = 10, YY.LINEAR_LINEAR = 2, YY.LINEAR_NEAREST = 12, YY.EXPLICIT_MODE = 0, YY.SPHERICAL_MODE = 1, YY.PLANAR_MODE = 2, YY.CUBIC_MODE = 3, YY.PROJECTION_MODE = 4, YY.SKYBOX_MODE = 5, YY.INVCUBIC_MODE = 6, YY.EQUIRECTANGULAR_MODE = 7, YY.FIXED_EQUIRECTANGULAR_MODE = 8, YY.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, YY.CLAMP_ADDRESSMODE = 0, YY.WRAP_ADDRESSMODE = 1, YY.MIRROR_ADDRESSMODE = 2, YY.UseSerializedUrlIfAny = !1, YY
      })(),
      GY = !1;

    function AY() {
      GY || (GY = !0, (0, VY.h)("BABYLON.Texture", DY), eY.e._TextureParser = DY.Parse)
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);