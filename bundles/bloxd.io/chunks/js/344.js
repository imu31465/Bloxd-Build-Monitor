export const id = 344;
export const ids = [344];
export const modules = {
  44404: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => cO,
      g: () => RO
    });
    var kO = EO(42254),
      LO = EO(42259),
      zO = EO(42057),
      nO = EO(42213),
      dO = EO(42249),
      BO = EO(42246),
      HO = EO(42109),
      QO = EO(42117),
      hO = EO(42372),
      VO = EO(42462),
      tO = EO(42318);

    function gO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const kO = yO.width,
        LO = yO.height;
      if (OO instanceof Float32Array) {
        let yO = OO.byteLength / OO.BYTES_PER_ELEMENT;
        const EO = new Uint8Array(yO);
        for (; --yO >= 0;) {
          let kO = OO[yO];
          kO < 0 ? kO = 0 : kO > 1 && (kO = 1), EO[yO] = 255 * kO
        }
        OO = EO
      }
      const zO = document.createElement("canvas");
      zO.width = kO, zO.height = LO;
      const nO = zO.getContext("2d");
      if (!nO) return null;
      const dO = nO.createImageData(kO, LO);
      if (dO.data.set(OO), nO.putImageData(dO, 0, 0), EO) {
        const OO = document.createElement("canvas");
        OO.width = kO, OO.height = LO;
        const yO = OO.getContext("2d");
        return yO ? (yO.translate(0, LO), yO.scale(1, -1), yO.drawImage(zO, 0, 0), OO.toDataURL("image/png")) : null
      }
      return zO.toDataURL("image/png")
    }

    function wO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const kO = OO.getInternalTexture();
      if (!kO) return null;
      const LO = OO._readPixelsSync(yO, EO);
      return LO ? gO(LO, OO.getSize(), kO.invertY) : null
    }
    async function bO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const kO = OO.getInternalTexture();
      if (!kO) return null;
      const LO = await OO.readPixels(yO, EO);
      return LO ? gO(LO, OO.getSize(), kO.invertY) : null
    }
    var DO = EO(42690),
      UO = EO(42284);
    let RO = (() => {
        var OO;
        let yO, EO, gO, RO, KO, cO, FO, fO, GO, ZO, vO, JO, pO, mO = dO.e,
          jO = [],
          sO = [],
          oO = [],
          iO = [],
          lO = [],
          TO = [],
          uO = [],
          qO = [],
          xO = [],
          NO = [],
          IO = [],
          YO = [],
          XO = [],
          aO = [],
          CO = [],
          PO = [],
          rO = [],
          WO = [],
          AO = [],
          eO = [],
          SO = [],
          MO = [],
          Oy = [],
          yy = [],
          Ey = [];
        return OO = class extends mO {
          static _CreateVideoTexture(yO, EO, kO) {
            arguments.length > 5 && void 0 !== arguments[5] || OO.TRILINEAR_SAMPLINGMODE;
            throw (0, HO.n)("VideoTexture")
          }
          get noMipmap() {
            return this._noMipmap
          }
          get mimeType() {
            return this._mimeType
          }
          set isBlocking(OO) {
            this._isBlocking = OO
          }
          get isBlocking() {
            return this._isBlocking
          }
          get invertY() {
            return this._invertY
          }
          constructor(yO, EO, LO, nO) {
            let dO, BO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : OO.TRILINEAR_SAMPLINGMODE,
              HO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              hO = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              VO = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              tO = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              gO = arguments.length > 9 ? arguments[9] : void 0,
              wO = arguments.length > 10 ? arguments[10] : void 0,
              bO = arguments.length > 11 ? arguments[11] : void 0,
              UO = arguments.length > 12 ? arguments[12] : void 0,
              RO = arguments.length > 13 ? arguments[13] : void 0;
            super(EO), this.url = ((0, kO.p)(this, jO), (0, kO.p)(this, sO, null)), this.uOffset = ((0, kO.p)(this, oO), (0, kO.p)(this, iO, 0)), this.vOffset = ((0, kO.p)(this, lO), (0, kO.p)(this, TO, 0)), this.uScale = ((0, kO.p)(this, uO), (0, kO.p)(this, qO, 1)), this.vScale = ((0, kO.p)(this, xO), (0, kO.p)(this, NO, 1)), this.uAng = ((0, kO.p)(this, IO), (0, kO.p)(this, YO, 0)), this.vAng = ((0, kO.p)(this, XO), (0, kO.p)(this, aO, 0)), this.wAng = ((0, kO.p)(this, CO), (0, kO.p)(this, PO, 0)), this.uRotationCenter = ((0, kO.p)(this, rO), (0, kO.p)(this, WO, .5)), this.vRotationCenter = ((0, kO.p)(this, AO), (0, kO.p)(this, eO, .5)), this.wRotationCenter = ((0, kO.p)(this, SO), (0, kO.p)(this, MO, .5)), this.homogeneousRotationInUVTransform = ((0, kO.p)(this, Oy), (0, kO.p)(this, yy, !1)), this.inspectableCustomProperties = ((0, kO.p)(this, Ey), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new zO.c, this._isBlocking = !0, this.name = yO || "", this.url = yO;
            let KO = !1,
              cO = null,
              FO = !0;
            "object" === typeof LO && null !== LO ? (dO = LO.noMipmap ?? !1, nO = LO.invertY ?? !DO.e, BO = LO.samplingMode ?? OO.TRILINEAR_SAMPLINGMODE, HO = LO.onLoad ?? null, hO = LO.onError ?? null, VO = LO.buffer ?? null, tO = LO.deleteBuffer ?? !1, gO = LO.format, wO = LO.mimeType, bO = LO.loaderOptions, UO = LO.creationFlags, KO = LO.useSRGBBuffer ?? !1, cO = LO.internalTexture ?? null, FO = LO.gammaSpace ?? FO, RO = LO.forcedExtension ?? RO) : dO = !!LO, this._gammaSpace = FO, this._noMipmap = dO, this._invertY = void 0 === nO ? !DO.e : nO, this._initialSamplingMode = BO, this._buffer = VO, this._deleteBuffer = tO, this._mimeType = wO, this._loaderOptions = bO, this._creationFlags = UO, this._useSRGBBuffer = KO, this._forcedExtension = RO, void 0 !== gO && (this._format = gO);
            const fO = this.p_(),
              GO = this._getEngine();
            if (!GO) return;
            GO.onBeforeTextureInitObservable.notifyObservers(this);
            const ZO = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), HO && HO(), !this.isBlocking && fO && fO.resetCachedMaterial()
              },
              vO = (yO, EO) => {
                this._loadingError = !0, this._errorObject = {
                  message: yO,
                  exception: EO
                }, hO && hO(yO, EO), OO.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !cO) return this._delayedOnLoad = ZO, void(this._delayedOnError = vO);
            if (this._texture = cO ?? this._getFromCache(this.url, dO, BO, this._invertY, KO, this.isCube), this._texture)
              if (this._texture.isReady) QO.e.SetImmediate((() => ZO()));
              else {
                const OO = this._texture.onLoadedObservable.add(ZO);
                this._texture.onErrorObservable.add((yO => {
                  vO(yO.message, yO.exception), this._texture?.onLoadedObservable.remove(OO)
                }))
              }
            else if (fO && fO.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = ZO, this._delayedOnError = vO;
            else {
              try {
                this._texture = GO.createTexture(this.url, dO, this._invertY, fO, BO, ZO, vO, this._buffer, void 0, this._format, this._forcedExtension, wO, bO, UO, KO)
              } catch (JO) {
                throw vO("error loading", JO), JO
              }
              tO && (this._buffer = null)
            }
          }
          updateURL(OO) {
            let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              EO = arguments.length > 2 ? arguments[2] : void 0,
              kO = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.p_().markAllMaterialsAsDirty(1, (OO => OO.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = OO), this.url = OO, this._buffer = yO, this._forcedExtension = kO, this.delayLoadState = 4;
            const LO = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              LO ? LO() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), EO && EO()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const OO = this.p_();
            if (!OO) return;
            let yO = this.url;
            !yO && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (yO = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(yO, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? QO.e.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = OO.IU().createTexture(yO, this._noMipmap, this._invertY, OO, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(OO, yO, EO, kO) {
            OO *= this._cachedUScale, yO *= this._cachedVScale, OO -= this.uRotationCenter * this._cachedUScale, yO -= this.vRotationCenter * this._cachedVScale, EO -= this.wRotationCenter, nO.p.TransformCoordinatesFromFloatsToRef(OO, yO, EO, this._rowGenerationMatrix, kO), kO.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, kO.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, kO.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * OO === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * OO, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = nO.d.Zero(), this._rowGenerationMatrix = new nO.d, this._t0 = nO.p.Zero(), this._t1 = nO.p.Zero(), this._t2 = nO.p.Zero()), nO.d.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (nO.d.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, nO.k.Matrix[0]), nO.d.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, nO.k.Matrix[1]), nO.d.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, nO.k.Matrix[2]), nO.d.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, nO.k.Matrix[3]), nO.k.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(nO.k.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(nO.k.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(nO.k.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.pkO(this._t0), this._t2.pkO(this._t0), nO.d.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const yO = this.p_();
            if (!yO) return this._cachedTextureMatrix;
            const EO = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && EO !== this._cachedIdentity3x2 && yO.markAllMaterialsAsDirty(1, (OO => OO.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const yO = this.p_();
            if (!yO) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== OO.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === yO.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = nO.d.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = nO.d.Zero());
            const EO = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case OO.PLANAR_MODE:
                nO.d.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case OO.PROJECTION_MODE: {
                nO.d.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const OO = yO.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = OO.updateFlag, OO.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                nO.d.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return EO && yO.markAllMaterialsAsDirty(1, (OO => OO.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const yO = {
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
            return UO.c.Clone((() => new OO(this._texture ? this._texture.url : null, this.p_(), yO)), this)
          }
          serialize() {
            const yO = this.name;
            OO.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const EO = super.serialize(OO._SerializeInternalTextureUniqueId);
            if (!EO) return null;
            if (OO.SerializeBuffers || OO.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) EO.base64String = this._buffer, EO.name = EO.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const OO = this.mimeType || "image/png";
              EO.base64String = `data:${OO};base64,${(0,tO.e)(this._buffer)}`
            } else(OO.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (EO.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? wO(this) : bO(this));
            return EO.invertY = this._invertY, EO.samplingMode = this.samplingMode, EO._creationFlags = this._creationFlags, EO._useSRGBBuffer = this._useSRGBBuffer, OO._SerializeInternalTextureUniqueId && (EO.internalTextureUniqueId = this._texture?.uniqueId), EO.internalTextureLabel = this._texture?.label, EO.noMipmap = this._noMipmap, this.name = yO, EO
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(yO, EO, kO) {
            if (yO.customType) {
              const OO = hO.e.Instantiate(yO.customType).Parse(yO, EO, kO);
              return yO.samplingMode && OO.updateSamplingMode && OO._samplingMode && OO._samplingMode !== yO.samplingMode && OO.updateSamplingMode(yO.samplingMode), OO
            }
            if (yO.isCube && !yO.isRenderTarget) return OO._CubeTextureParser(yO, EO, kO);
            const LO = void 0 !== yO.internalTextureUniqueId;
            if (!yO.name && !yO.isRenderTarget && !LO) return null;
            let zO;
            if (LO) {
              const OO = EO.IU().getLoadedTexturesCache();
              for (const EO of OO)
                if (EO.uniqueId === yO.internalTextureUniqueId) {
                  zO = EO;
                  break
                }
            }
            const nO = OO => {
              if (OO && OO._texture && (OO._texture._cachedWrapU = null, OO._texture._cachedWrapV = null, OO._texture._cachedWrapR = null), yO.samplingMode) {
                const EO = yO.samplingMode;
                OO && OO.samplingMode !== EO && OO.updateSamplingMode(EO)
              }
              if (OO && yO.animations)
                for (let EO = 0; EO < yO.animations.length; EO++) {
                  const kO = yO.animations[EO],
                    LO = (0, BO.c)("BABYLON.Animation");
                  LO && OO.animations.push(LO.Parse(kO))
                }
              OO && OO._texture && (LO && !zO && OO._texture._setUniqueId(yO.internalTextureUniqueId), OO._texture.label = yO.internalTextureLabel)
            };
            return UO.c.Parse((() => {
              let LO = !0;
              if (yO.noMipmap && (LO = !1), yO.mirrorPlane) {
                const kO = OO._CreateMirror(yO.name, yO.renderTargetSize, EO, LO);
                return kO._waitingRenderList = yO.renderList, kO.mirrorPlane = VO.d.FromArray(yO.mirrorPlane), nO(kO), kO
              }
              if (yO.isRenderTarget && !yO.base64String) {
                let kO = null;
                if (yO.isCube) {
                  if (EO.reflectionProbes)
                    for (let OO = 0; OO < EO.reflectionProbes.length; OO++) {
                      const kO = EO.reflectionProbes[OO];
                      if (kO.name === yO.name) return kO.cubeTexture
                    }
                } else kO = OO._CreateRenderTargetTexture(yO.name, yO.renderTargetSize, EO, LO, yO._creationFlags ?? 0), kO._waitingRenderList = yO.renderList;
                return nO(kO), kO
              }
              if (yO.isVideo) {
                const zO = OO._CreateVideoTexture(kO + (yO.url || yO.name), kO + (yO.src || yO.url), EO, LO, yO.invertY, yO.samplingMode, yO.settings || {});
                return nO(zO), zO
              } {
                let dO;
                if ("string" === typeof yO.base64String && yO.base64String && !zO) {
                  const kO = {
                      buffer: yO.base64String,
                      noMipmap: !LO,
                      invertY: yO.invertY,
                      samplingMode: yO.samplingMode,
                      useSRGBBuffer: yO._useSRGBBuffer ?? !1,
                      creationFlags: yO._creationFlags ?? 0,
                      onLoad: () => {
                        nO(dO)
                      }
                    },
                    zO = yO.base64String,
                    BO = zO.startsWith("data:") ? zO.substring(5) : zO;
                  dO = OO.CreateFromBase64String("", BO, EO, kO), dO.name = yO.name
                } else {
                  let BO;
                  BO = yO.name && (yO.name.indexOf("://") > 0 || yO.name.startsWith("data:")) ? yO.name : kO + yO.name, yO.url && (yO.url.startsWith("data:") || OO.UseSerializedUrlIfAny) && (BO = yO.url);
                  const HO = {
                    noMipmap: !LO,
                    invertY: yO.invertY,
                    samplingMode: yO.samplingMode,
                    useSRGBBuffer: yO._useSRGBBuffer ?? !1,
                    creationFlags: yO._creationFlags ?? 0,
                    onLoad: () => {
                      nO(dO)
                    },
                    internalTexture: zO
                  };
                  dO = new OO(BO, EO, HO)
                }
                return dO
              }
            }), yO, EO)
          }
          static CreateFromBase64String(yO, EO, kO, LO, zO) {
            let nO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : OO.TRILINEAR_SAMPLINGMODE;
            return new OO("data:" + EO, kO, LO, zO, nO, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, yO, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(yO, EO, kO) {
            let LO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              zO = arguments.length > 4 ? arguments[4] : void 0,
              nO = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              dO = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : OO.TRILINEAR_SAMPLINGMODE,
              BO = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              HO = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              QO = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              hO = arguments.length > 10 ? arguments[10] : void 0,
              VO = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== yO.substring(0, 5) && (yO = "data:" + yO), new OO(yO, kO, zO, nO, dO, BO, HO, EO, LO, QO, void 0, void 0, hO, VO)
          }
        }, (() => {
          const zO = "function" === typeof Symbol && Symbol.metadata ? Object.create(mO[Symbol.metadata] ?? null) : void 0;
          yO = [(0, LO.O)()], EO = [(0, LO.O)()], gO = [(0, LO.O)()], RO = [(0, LO.O)()], KO = [(0, LO.O)()], cO = [(0, LO.O)()], FO = [(0, LO.O)()], fO = [(0, LO.O)()], GO = [(0, LO.O)()], ZO = [(0, LO.O)()], vO = [(0, LO.O)()], JO = [(0, LO.O)()], pO = [(0, LO.O)()], (0, kO.l)(OO, null, pO, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: OO => "isBlocking" in OO,
              get: OO => OO.isBlocking
            },
            metadata: zO
          }, null, jO), (0, kO.l)(null, null, yO, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: OO => "url" in OO,
              get: OO => OO.url,
              set: (OO, yO) => {
                OO.url = yO
              }
            },
            metadata: zO
          }, sO, oO), (0, kO.l)(null, null, EO, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: OO => "uOffset" in OO,
              get: OO => OO.uOffset,
              set: (OO, yO) => {
                OO.uOffset = yO
              }
            },
            metadata: zO
          }, iO, lO), (0, kO.l)(null, null, gO, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: OO => "vOffset" in OO,
              get: OO => OO.vOffset,
              set: (OO, yO) => {
                OO.vOffset = yO
              }
            },
            metadata: zO
          }, TO, uO), (0, kO.l)(null, null, RO, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: OO => "uScale" in OO,
              get: OO => OO.uScale,
              set: (OO, yO) => {
                OO.uScale = yO
              }
            },
            metadata: zO
          }, qO, xO), (0, kO.l)(null, null, KO, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: OO => "vScale" in OO,
              get: OO => OO.vScale,
              set: (OO, yO) => {
                OO.vScale = yO
              }
            },
            metadata: zO
          }, NO, IO), (0, kO.l)(null, null, cO, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: OO => "uAng" in OO,
              get: OO => OO.uAng,
              set: (OO, yO) => {
                OO.uAng = yO
              }
            },
            metadata: zO
          }, YO, XO), (0, kO.l)(null, null, FO, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: OO => "vAng" in OO,
              get: OO => OO.vAng,
              set: (OO, yO) => {
                OO.vAng = yO
              }
            },
            metadata: zO
          }, aO, CO), (0, kO.l)(null, null, fO, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: OO => "wAng" in OO,
              get: OO => OO.wAng,
              set: (OO, yO) => {
                OO.wAng = yO
              }
            },
            metadata: zO
          }, PO, rO), (0, kO.l)(null, null, GO, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: OO => "uRotationCenter" in OO,
              get: OO => OO.uRotationCenter,
              set: (OO, yO) => {
                OO.uRotationCenter = yO
              }
            },
            metadata: zO
          }, WO, AO), (0, kO.l)(null, null, ZO, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: OO => "vRotationCenter" in OO,
              get: OO => OO.vRotationCenter,
              set: (OO, yO) => {
                OO.vRotationCenter = yO
              }
            },
            metadata: zO
          }, eO, SO), (0, kO.l)(null, null, vO, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: OO => "wRotationCenter" in OO,
              get: OO => OO.wRotationCenter,
              set: (OO, yO) => {
                OO.wRotationCenter = yO
              }
            },
            metadata: zO
          }, MO, Oy), (0, kO.l)(null, null, JO, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: OO => "homogeneousRotationInUVTransform" in OO,
              get: OO => OO.homogeneousRotationInUVTransform,
              set: (OO, yO) => {
                OO.homogeneousRotationInUVTransform = yO
              }
            },
            metadata: zO
          }, yy, Ey), zO && Object.defineProperty(OO, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: zO
          })
        })(), OO.SerializeBuffers = !0, OO.ForceSerializeBuffers = !1, OO.OnTextureLoadErrorObservable = new zO.c, OO._SerializeInternalTextureUniqueId = !1, OO._CubeTextureParser = (OO, yO, EO) => {
          throw (0, HO.n)("CubeTexture")
        }, OO._CreateMirror = (OO, yO, EO, kO) => {
          throw (0, HO.n)("MirrorTexture")
        }, OO._CreateRenderTargetTexture = (OO, yO, EO, kO, LO) => {
          throw (0, HO.n)("RenderTargetTexture")
        }, OO.NEAREST_SAMPLINGMODE = 1, OO.NEAREST_NEAREST_MIPLINEAR = 8, OO.BILINEAR_SAMPLINGMODE = 2, OO.LINEAR_LINEAR_MIPNEAREST = 11, OO.TRILINEAR_SAMPLINGMODE = 3, OO.LINEAR_LINEAR_MIPLINEAR = 3, OO.NEAREST_NEAREST_MIPNEAREST = 4, OO.NEAREST_LINEAR_MIPNEAREST = 5, OO.NEAREST_LINEAR_MIPLINEAR = 6, OO.NEAREST_LINEAR = 7, OO.NEAREST_NEAREST = 1, OO.LINEAR_NEAREST_MIPNEAREST = 9, OO.LINEAR_NEAREST_MIPLINEAR = 10, OO.LINEAR_LINEAR = 2, OO.LINEAR_NEAREST = 12, OO.EXPLICIT_MODE = 0, OO.SPHERICAL_MODE = 1, OO.PLANAR_MODE = 2, OO.CUBIC_MODE = 3, OO.PROJECTION_MODE = 4, OO.SKYBOX_MODE = 5, OO.INVCUBIC_MODE = 6, OO.EQUIRECTANGULAR_MODE = 7, OO.FIXED_EQUIRECTANGULAR_MODE = 8, OO.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, OO.CLAMP_ADDRESSMODE = 0, OO.WRAP_ADDRESSMODE = 1, OO.MIRROR_ADDRESSMODE = 2, OO.UseSerializedUrlIfAny = !1, OO
      })(),
      KO = !1;

    function cO() {
      KO || (KO = !0, (0, BO.d)("BABYLON.Texture", RO), UO.c._TextureParser = RO.Parse)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);