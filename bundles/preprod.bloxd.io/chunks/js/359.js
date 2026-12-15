export const id = 359;
export const ids = [359];
export const modules = {
  45703: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => fD,
      g: () => LD
    });
    var kD = FD(43307),
      sD = FD(43310),
      UD = FD(43112),
      xD = FD(43276),
      dD = FD(43305),
      uD = FD(43300),
      pD = FD(43163),
      zD = FD(43177),
      jD = FD(43403),
      tD = FD(43494),
      eD = FD(43360);

    function yD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const kD = JD.width,
        sD = JD.height;
      if (DD instanceof Float32Array) {
        let JD = DD.byteLength / DD.BYTES_PER_ELEMENT;
        const FD = new Uint8Array(JD);
        for (; --JD >= 0;) {
          let kD = DD[JD];
          kD < 0 ? kD = 0 : kD > 1 && (kD = 1), FD[JD] = 255 * kD
        }
        DD = FD
      }
      const UD = document.createElement("canvas");
      UD.width = kD, UD.height = sD;
      const xD = UD.getContext("2d");
      if (!xD) return null;
      const dD = xD.createImageData(kD, sD);
      if (dD.data.set(DD), xD.putImageData(dD, 0, 0), FD) {
        const DD = document.createElement("canvas");
        DD.width = kD, DD.height = sD;
        const JD = DD.getContext("2d");
        return JD ? (JD.translate(0, sD), JD.scale(1, -1), JD.drawImage(UD, 0, 0), DD.toDataURL("image/png")) : null
      }
      return UD.toDataURL("image/png")
    }

    function hD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const kD = DD.getInternalTexture();
      if (!kD) return null;
      const sD = DD._readPixelsSync(JD, FD);
      return sD ? yD(sD, DD.getSize(), kD.invertY) : null
    }
    async function rD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const kD = DD.getInternalTexture();
      if (!kD) return null;
      const sD = await DD.readPixels(JD, FD);
      return sD ? yD(sD, DD.getSize(), kD.invertY) : null
    }
    var GD = FD(43721),
      BD = FD(43329);
    let LD = (() => {
        var DD;
        let JD, FD, yD, LD, SD, fD, nD, qD, ID, cD, CD, ZD, VD, bD = dD.e,
          TD = [],
          iD = [],
          mD = [],
          KD = [],
          ED = [],
          YD = [],
          MD = [],
          ND = [],
          aD = [],
          RD = [],
          HD = [],
          oD = [],
          gD = [],
          vD = [],
          PD = [],
          lD = [],
          OD = [],
          QD = [],
          XD = [],
          wD = [],
          WD = [],
          AD = [],
          DJ = [],
          JJ = [],
          FJ = [];
        return DD = class extends bD {
          static _CreateVideoTexture(JD, FD, kD) {
            arguments.length > 5 && void 0 !== arguments[5] || DD.TRILINEAR_SAMPLINGMODE;
            throw (0, pD.h)("VideoTexture")
          }
          get noMipmap() {
            return this._noMipmap
          }
          get mimeType() {
            return this._mimeType
          }
          set isBlocking(DD) {
            this._isBlocking = DD
          }
          get isBlocking() {
            return this._isBlocking
          }
          get invertY() {
            return this._invertY
          }
          constructor(JD, FD, sD, xD) {
            let dD, uD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : DD.TRILINEAR_SAMPLINGMODE,
              pD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              jD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              tD = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              eD = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              yD = arguments.length > 9 ? arguments[9] : void 0,
              hD = arguments.length > 10 ? arguments[10] : void 0,
              rD = arguments.length > 11 ? arguments[11] : void 0,
              BD = arguments.length > 12 ? arguments[12] : void 0,
              LD = arguments.length > 13 ? arguments[13] : void 0;
            super(FD), this.url = ((0, kD.l)(this, TD), (0, kD.l)(this, iD, null)), this.uOffset = ((0, kD.l)(this, mD), (0, kD.l)(this, KD, 0)), this.vOffset = ((0, kD.l)(this, ED), (0, kD.l)(this, YD, 0)), this.uScale = ((0, kD.l)(this, MD), (0, kD.l)(this, ND, 1)), this.vScale = ((0, kD.l)(this, aD), (0, kD.l)(this, RD, 1)), this.uAng = ((0, kD.l)(this, HD), (0, kD.l)(this, oD, 0)), this.vAng = ((0, kD.l)(this, gD), (0, kD.l)(this, vD, 0)), this.wAng = ((0, kD.l)(this, PD), (0, kD.l)(this, lD, 0)), this.uRotationCenter = ((0, kD.l)(this, OD), (0, kD.l)(this, QD, .5)), this.vRotationCenter = ((0, kD.l)(this, XD), (0, kD.l)(this, wD, .5)), this.wRotationCenter = ((0, kD.l)(this, WD), (0, kD.l)(this, AD, .5)), this.homogeneousRotationInUVTransform = ((0, kD.l)(this, DJ), (0, kD.l)(this, JJ, !1)), this.inspectableCustomProperties = ((0, kD.l)(this, FJ), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new UD.e, this._isBlocking = !0, this.name = JD || "", this.url = JD;
            let SD = !1,
              fD = null,
              nD = !0;
            "object" === typeof sD && null !== sD ? (dD = sD.noMipmap ?? !1, xD = sD.invertY ?? !GD.c, uD = sD.samplingMode ?? DD.TRILINEAR_SAMPLINGMODE, pD = sD.onLoad ?? null, jD = sD.onError ?? null, tD = sD.buffer ?? null, eD = sD.deleteBuffer ?? !1, yD = sD.format, hD = sD.mimeType, rD = sD.loaderOptions, BD = sD.creationFlags, SD = sD.useSRGBBuffer ?? !1, fD = sD.internalTexture ?? null, nD = sD.gammaSpace ?? nD, LD = sD.forcedExtension ?? LD) : dD = !!sD, this._gammaSpace = nD, this._noMipmap = dD, this._invertY = void 0 === xD ? !GD.c : xD, this._initialSamplingMode = uD, this._buffer = tD, this._deleteBuffer = eD, this._mimeType = hD, this._loaderOptions = rD, this._creationFlags = BD, this._useSRGBBuffer = SD, this._forcedExtension = LD, void 0 !== yD && (this._format = yD);
            const qD = this.pW(),
              ID = this._getEngine();
            if (!ID) return;
            ID.onBeforeTextureInitObservable.notifyObservers(this);
            const cD = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), pD && pD(), !this.isBlocking && qD && qD.resetCachedMaterial()
              },
              CD = (JD, FD) => {
                this._loadingError = !0, this._errorObject = {
                  message: JD,
                  exception: FD
                }, jD && jD(JD, FD), DD.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !fD) return this._delayedOnLoad = cD, void(this._delayedOnError = CD);
            if (this._texture = fD ?? this._getFromCache(this.url, dD, uD, this._invertY, SD, this.isCube), this._texture)
              if (this._texture.isReady) zD.b.SetImmediate((() => cD()));
              else {
                const DD = this._texture.onLoadedObservable.add(cD);
                this._texture.onErrorObservable.add((JD => {
                  CD(JD.message, JD.exception), this._texture?.onLoadedObservable.remove(DD)
                }))
              }
            else if (qD && qD.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = cD, this._delayedOnError = CD;
            else {
              try {
                this._texture = ID.createTexture(this.url, dD, this._invertY, qD, uD, cD, CD, this._buffer, void 0, this._format, this._forcedExtension, hD, rD, BD, SD)
              } catch (ZD) {
                throw CD("error loading", ZD), ZD
              }
              eD && (this._buffer = null)
            }
          }
          updateURL(DD) {
            let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              FD = arguments.length > 2 ? arguments[2] : void 0,
              kD = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.pW().markAllMaterialsAsDirty(1, (DD => DD.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = DD), this.url = DD, this._buffer = JD, this._forcedExtension = kD, this.delayLoadState = 4;
            const sD = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              sD ? sD() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), FD && FD()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const DD = this.pW();
            if (!DD) return;
            let JD = this.url;
            !JD && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (JD = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(JD, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? zD.b.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = DD.vG().createTexture(JD, this._noMipmap, this._invertY, DD, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(DD, JD, FD, kD) {
            DD *= this._cachedUScale, JD *= this._cachedVScale, DD -= this.uRotationCenter * this._cachedUScale, JD -= this.vRotationCenter * this._cachedVScale, FD -= this.wRotationCenter, xD.l.TransformCoordinatesFromFloatsToRef(DD, JD, FD, this._rowGenerationMatrix, kD), kD.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, kD.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, kD.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * DD === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * DD, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = xD.c.Zero(), this._rowGenerationMatrix = new xD.c, this._t0 = xD.l.Zero(), this._t1 = xD.l.Zero(), this._t2 = xD.l.Zero()), xD.c.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (xD.c.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, xD.i.Matrix[0]), xD.c.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, xD.i.Matrix[1]), xD.c.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, xD.i.Matrix[2]), xD.c.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, xD.i.Matrix[3]), xD.i.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(xD.i.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(xD.i.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(xD.i.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.ukD(this._t0), this._t2.ukD(this._t0), xD.c.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const JD = this.pW();
            if (!JD) return this._cachedTextureMatrix;
            const FD = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && FD !== this._cachedIdentity3x2 && JD.markAllMaterialsAsDirty(1, (DD => DD.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const JD = this.pW();
            if (!JD) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== DD.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === JD.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = xD.c.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = xD.c.Zero());
            const FD = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case DD.PLANAR_MODE:
                xD.c.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case DD.PROJECTION_MODE: {
                xD.c.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const DD = JD.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = DD.updateFlag, DD.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                xD.c.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return FD && JD.markAllMaterialsAsDirty(1, (DD => DD.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const JD = {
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
            return BD.b.Clone((() => new DD(this._texture ? this._texture.url : null, this.pW(), JD)), this)
          }
          serialize() {
            const JD = this.name;
            DD.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const FD = super.serialize(DD._SerializeInternalTextureUniqueId);
            if (!FD) return null;
            if (DD.SerializeBuffers || DD.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) FD.base64String = this._buffer, FD.name = FD.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const DD = this.mimeType || "image/png";
              FD.base64String = `data:${DD};base64,${(0,eD.h)(this._buffer)}`
            } else(DD.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (FD.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? hD(this) : rD(this));
            return FD.invertY = this._invertY, FD.samplingMode = this.samplingMode, FD._creationFlags = this._creationFlags, FD._useSRGBBuffer = this._useSRGBBuffer, DD._SerializeInternalTextureUniqueId && (FD.internalTextureUniqueId = this._texture?.uniqueId), FD.internalTextureLabel = this._texture?.label, FD.noMipmap = this._noMipmap, this.name = JD, FD
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(JD, FD, kD) {
            if (JD.customType) {
              const DD = jD.b.Instantiate(JD.customType).Parse(JD, FD, kD);
              return JD.samplingMode && DD.updateSamplingMode && DD._samplingMode && DD._samplingMode !== JD.samplingMode && DD.updateSamplingMode(JD.samplingMode), DD
            }
            if (JD.isCube && !JD.isRenderTarget) return DD._CubeTextureParser(JD, FD, kD);
            const sD = void 0 !== JD.internalTextureUniqueId;
            if (!JD.name && !JD.isRenderTarget && !sD) return null;
            let UD;
            if (sD) {
              const DD = FD.vG().getLoadedTexturesCache();
              for (const FD of DD)
                if (FD.uniqueId === JD.internalTextureUniqueId) {
                  UD = FD;
                  break
                }
            }
            const xD = DD => {
              if (DD && DD._texture && (DD._texture._cachedWrapU = null, DD._texture._cachedWrapV = null, DD._texture._cachedWrapR = null), JD.samplingMode) {
                const FD = JD.samplingMode;
                DD && DD.samplingMode !== FD && DD.updateSamplingMode(FD)
              }
              if (DD && JD.animations)
                for (let FD = 0; FD < JD.animations.length; FD++) {
                  const kD = JD.animations[FD],
                    sD = (0, uD.b)("BABYLON.Animation");
                  sD && DD.animations.push(sD.Parse(kD))
                }
              DD && DD._texture && (sD && !UD && DD._texture._setUniqueId(JD.internalTextureUniqueId), DD._texture.label = JD.internalTextureLabel)
            };
            return BD.b.Parse((() => {
              let sD = !0;
              if (JD.noMipmap && (sD = !1), JD.mirrorPlane) {
                const kD = DD._CreateMirror(JD.name, JD.renderTargetSize, FD, sD);
                return kD._waitingRenderList = JD.renderList, kD.mirrorPlane = tD.c.FromArray(JD.mirrorPlane), xD(kD), kD
              }
              if (JD.isRenderTarget && !JD.base64String) {
                let kD = null;
                if (JD.isCube) {
                  if (FD.reflectionProbes)
                    for (let DD = 0; DD < FD.reflectionProbes.length; DD++) {
                      const kD = FD.reflectionProbes[DD];
                      if (kD.name === JD.name) return kD.cubeTexture
                    }
                } else kD = DD._CreateRenderTargetTexture(JD.name, JD.renderTargetSize, FD, sD, JD._creationFlags ?? 0), kD._waitingRenderList = JD.renderList;
                return xD(kD), kD
              }
              if (JD.isVideo) {
                const UD = DD._CreateVideoTexture(kD + (JD.url || JD.name), kD + (JD.src || JD.url), FD, sD, JD.invertY, JD.samplingMode, JD.settings || {});
                return xD(UD), UD
              } {
                let dD;
                if ("string" === typeof JD.base64String && JD.base64String && !UD) {
                  const kD = {
                      buffer: JD.base64String,
                      noMipmap: !sD,
                      invertY: JD.invertY,
                      samplingMode: JD.samplingMode,
                      useSRGBBuffer: JD._useSRGBBuffer ?? !1,
                      creationFlags: JD._creationFlags ?? 0,
                      onLoad: () => {
                        xD(dD)
                      }
                    },
                    UD = JD.base64String,
                    uD = UD.startsWith("data:") ? UD.substring(5) : UD;
                  dD = DD.CreateFromBase64String("", uD, FD, kD), dD.name = JD.name
                } else {
                  let uD;
                  uD = JD.name && (JD.name.indexOf("://") > 0 || JD.name.startsWith("data:")) ? JD.name : kD + JD.name, JD.url && (JD.url.startsWith("data:") || DD.UseSerializedUrlIfAny) && (uD = JD.url);
                  const pD = {
                    noMipmap: !sD,
                    invertY: JD.invertY,
                    samplingMode: JD.samplingMode,
                    useSRGBBuffer: JD._useSRGBBuffer ?? !1,
                    creationFlags: JD._creationFlags ?? 0,
                    onLoad: () => {
                      xD(dD)
                    },
                    internalTexture: UD
                  };
                  dD = new DD(uD, FD, pD)
                }
                return dD
              }
            }), JD, FD)
          }
          static CreateFromBase64String(JD, FD, kD, sD, UD) {
            let xD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : DD.TRILINEAR_SAMPLINGMODE;
            return new DD("data:" + FD, kD, sD, UD, xD, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, JD, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(JD, FD, kD) {
            let sD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              UD = arguments.length > 4 ? arguments[4] : void 0,
              xD = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              dD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : DD.TRILINEAR_SAMPLINGMODE,
              uD = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              pD = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              zD = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              jD = arguments.length > 10 ? arguments[10] : void 0,
              tD = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== JD.substring(0, 5) && (JD = "data:" + JD), new DD(JD, kD, UD, xD, dD, uD, pD, FD, sD, zD, void 0, void 0, jD, tD)
          }
        }, (() => {
          const UD = "function" === typeof Symbol && Symbol.metadata ? Object.create(bD[Symbol.metadata] ?? null) : void 0;
          JD = [(0, sD.I)()], FD = [(0, sD.I)()], yD = [(0, sD.I)()], LD = [(0, sD.I)()], SD = [(0, sD.I)()], fD = [(0, sD.I)()], nD = [(0, sD.I)()], qD = [(0, sD.I)()], ID = [(0, sD.I)()], cD = [(0, sD.I)()], CD = [(0, sD.I)()], ZD = [(0, sD.I)()], VD = [(0, sD.I)()], (0, kD.h)(DD, null, VD, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: DD => "isBlocking" in DD,
              get: DD => DD.isBlocking
            },
            metadata: UD
          }, null, TD), (0, kD.h)(null, null, JD, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: DD => "url" in DD,
              get: DD => DD.url,
              set: (DD, JD) => {
                DD.url = JD
              }
            },
            metadata: UD
          }, iD, mD), (0, kD.h)(null, null, FD, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: DD => "uOffset" in DD,
              get: DD => DD.uOffset,
              set: (DD, JD) => {
                DD.uOffset = JD
              }
            },
            metadata: UD
          }, KD, ED), (0, kD.h)(null, null, yD, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: DD => "vOffset" in DD,
              get: DD => DD.vOffset,
              set: (DD, JD) => {
                DD.vOffset = JD
              }
            },
            metadata: UD
          }, YD, MD), (0, kD.h)(null, null, LD, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: DD => "uScale" in DD,
              get: DD => DD.uScale,
              set: (DD, JD) => {
                DD.uScale = JD
              }
            },
            metadata: UD
          }, ND, aD), (0, kD.h)(null, null, SD, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: DD => "vScale" in DD,
              get: DD => DD.vScale,
              set: (DD, JD) => {
                DD.vScale = JD
              }
            },
            metadata: UD
          }, RD, HD), (0, kD.h)(null, null, fD, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: DD => "uAng" in DD,
              get: DD => DD.uAng,
              set: (DD, JD) => {
                DD.uAng = JD
              }
            },
            metadata: UD
          }, oD, gD), (0, kD.h)(null, null, nD, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: DD => "vAng" in DD,
              get: DD => DD.vAng,
              set: (DD, JD) => {
                DD.vAng = JD
              }
            },
            metadata: UD
          }, vD, PD), (0, kD.h)(null, null, qD, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: DD => "wAng" in DD,
              get: DD => DD.wAng,
              set: (DD, JD) => {
                DD.wAng = JD
              }
            },
            metadata: UD
          }, lD, OD), (0, kD.h)(null, null, ID, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: DD => "uRotationCenter" in DD,
              get: DD => DD.uRotationCenter,
              set: (DD, JD) => {
                DD.uRotationCenter = JD
              }
            },
            metadata: UD
          }, QD, XD), (0, kD.h)(null, null, cD, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: DD => "vRotationCenter" in DD,
              get: DD => DD.vRotationCenter,
              set: (DD, JD) => {
                DD.vRotationCenter = JD
              }
            },
            metadata: UD
          }, wD, WD), (0, kD.h)(null, null, CD, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: DD => "wRotationCenter" in DD,
              get: DD => DD.wRotationCenter,
              set: (DD, JD) => {
                DD.wRotationCenter = JD
              }
            },
            metadata: UD
          }, AD, DJ), (0, kD.h)(null, null, ZD, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: DD => "homogeneousRotationInUVTransform" in DD,
              get: DD => DD.homogeneousRotationInUVTransform,
              set: (DD, JD) => {
                DD.homogeneousRotationInUVTransform = JD
              }
            },
            metadata: UD
          }, JJ, FJ), UD && Object.defineProperty(DD, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: UD
          })
        })(), DD.SerializeBuffers = !0, DD.ForceSerializeBuffers = !1, DD.OnTextureLoadErrorObservable = new UD.e, DD._SerializeInternalTextureUniqueId = !1, DD._CubeTextureParser = (DD, JD, FD) => {
          throw (0, pD.h)("CubeTexture")
        }, DD._CreateMirror = (DD, JD, FD, kD) => {
          throw (0, pD.h)("MirrorTexture")
        }, DD._CreateRenderTargetTexture = (DD, JD, FD, kD, sD) => {
          throw (0, pD.h)("RenderTargetTexture")
        }, DD.NEAREST_SAMPLINGMODE = 1, DD.NEAREST_NEAREST_MIPLINEAR = 8, DD.BILINEAR_SAMPLINGMODE = 2, DD.LINEAR_LINEAR_MIPNEAREST = 11, DD.TRILINEAR_SAMPLINGMODE = 3, DD.LINEAR_LINEAR_MIPLINEAR = 3, DD.NEAREST_NEAREST_MIPNEAREST = 4, DD.NEAREST_LINEAR_MIPNEAREST = 5, DD.NEAREST_LINEAR_MIPLINEAR = 6, DD.NEAREST_LINEAR = 7, DD.NEAREST_NEAREST = 1, DD.LINEAR_NEAREST_MIPNEAREST = 9, DD.LINEAR_NEAREST_MIPLINEAR = 10, DD.LINEAR_LINEAR = 2, DD.LINEAR_NEAREST = 12, DD.EXPLICIT_MODE = 0, DD.SPHERICAL_MODE = 1, DD.PLANAR_MODE = 2, DD.CUBIC_MODE = 3, DD.PROJECTION_MODE = 4, DD.SKYBOX_MODE = 5, DD.INVCUBIC_MODE = 6, DD.EQUIRECTANGULAR_MODE = 7, DD.FIXED_EQUIRECTANGULAR_MODE = 8, DD.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, DD.CLAMP_ADDRESSMODE = 0, DD.WRAP_ADDRESSMODE = 1, DD.MIRROR_ADDRESSMODE = 2, DD.UseSerializedUrlIfAny = !1, DD
      })(),
      SD = !1;

    function fD() {
      SD || (SD = !0, (0, uD.c)("BABYLON.Texture", LD), BD.b._TextureParser = LD.Parse)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);