export const id = 364;
export const ids = [364];
export const modules = {
  45966: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => DU,
      e: () => tU
    });
    var nU = eU(43581),
      FU = eU(43589),
      OU = eU(43381),
      pU = eU(43547),
      KU = eU(43579),
      TU = eU(43576),
      wU = eU(43429),
      qU = eU(43437),
      uU = eU(43686),
      AU = eU(43785),
      lU = eU(43635);

    function JU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const nU = jU.width,
        FU = jU.height;
      if (UU instanceof Float32Array) {
        let jU = UU.byteLength / UU.BYTES_PER_ELEMENT;
        const eU = new Uint8Array(jU);
        for (; --jU >= 0;) {
          let nU = UU[jU];
          nU < 0 ? nU = 0 : nU > 1 && (nU = 1), eU[jU] = 255 * nU
        }
        UU = eU
      }
      const OU = document.createElement("canvas");
      OU.width = nU, OU.height = FU;
      const pU = OU.getContext("2d");
      if (!pU) return null;
      const KU = pU.createImageData(nU, FU);
      if (KU.data.set(UU), pU.putImageData(KU, 0, 0), eU) {
        const UU = document.createElement("canvas");
        UU.width = nU, UU.height = FU;
        const jU = UU.getContext("2d");
        return jU ? (jU.translate(0, FU), jU.scale(1, -1), jU.drawImage(OU, 0, 0), UU.toDataURL("image/png")) : null
      }
      return OU.toDataURL("image/png")
    }

    function WU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const nU = UU.getInternalTexture();
      if (!nU) return null;
      const FU = UU._readPixelsSync(jU, eU);
      return FU ? JU(FU, UU.getSize(), nU.invertY) : null
    }
    async function aU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const nU = UU.getInternalTexture();
      if (!nU) return null;
      const FU = await UU.readPixels(jU, eU);
      return FU ? JU(FU, UU.getSize(), nU.invertY) : null
    }
    var zU = eU(44015),
      fU = eU(43602);
    let tU = (() => {
        var UU;
        let jU, eU, JU, tU, HU, DU, RU, LU, SU, cU, NU, XU, oU, EU = KU.c,
          BU = [],
          ZU = [],
          rU = [],
          YU = [],
          IU = [],
          GU = [],
          hU = [],
          VU = [],
          yU = [],
          iU = [],
          gU = [],
          QU = [],
          CU = [],
          mU = [],
          kU = [],
          sU = [],
          bU = [],
          MU = [],
          xU = [],
          vU = [],
          PU = [],
          dU = [],
          Uj = [],
          jj = [],
          ej = [];
        return UU = class extends EU {
          static _CreateVideoTexture(jU, eU, nU) {
            arguments.length > 5 && void 0 !== arguments[5] || UU.TRILINEAR_SAMPLINGMODE;
            throw (0, wU.k)("VideoTexture")
          }
          get noMipmap() {
            return this._noMipmap
          }
          get mimeType() {
            return this._mimeType
          }
          set isBlocking(UU) {
            this._isBlocking = UU
          }
          get isBlocking() {
            return this._isBlocking
          }
          get invertY() {
            return this._invertY
          }
          constructor(jU, eU, FU, pU) {
            let KU, TU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : UU.TRILINEAR_SAMPLINGMODE,
              wU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              uU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              AU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              lU = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              JU = arguments.length > 9 ? arguments[9] : void 0,
              WU = arguments.length > 10 ? arguments[10] : void 0,
              aU = arguments.length > 11 ? arguments[11] : void 0,
              fU = arguments.length > 12 ? arguments[12] : void 0,
              tU = arguments.length > 13 ? arguments[13] : void 0;
            super(eU), this.url = ((0, nU.l)(this, BU), (0, nU.l)(this, ZU, null)), this.uOffset = ((0, nU.l)(this, rU), (0, nU.l)(this, YU, 0)), this.vOffset = ((0, nU.l)(this, IU), (0, nU.l)(this, GU, 0)), this.uScale = ((0, nU.l)(this, hU), (0, nU.l)(this, VU, 1)), this.vScale = ((0, nU.l)(this, yU), (0, nU.l)(this, iU, 1)), this.uAng = ((0, nU.l)(this, gU), (0, nU.l)(this, QU, 0)), this.vAng = ((0, nU.l)(this, CU), (0, nU.l)(this, mU, 0)), this.wAng = ((0, nU.l)(this, kU), (0, nU.l)(this, sU, 0)), this.uRotationCenter = ((0, nU.l)(this, bU), (0, nU.l)(this, MU, .5)), this.vRotationCenter = ((0, nU.l)(this, xU), (0, nU.l)(this, vU, .5)), this.wRotationCenter = ((0, nU.l)(this, PU), (0, nU.l)(this, dU, .5)), this.homogeneousRotationInUVTransform = ((0, nU.l)(this, Uj), (0, nU.l)(this, jj, !1)), this.inspectableCustomProperties = ((0, nU.l)(this, ej), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new OU.e, this._isBlocking = !0, this.name = jU || "", this.url = jU;
            let HU = !1,
              DU = null,
              RU = !0;
            "object" === typeof FU && null !== FU ? (KU = FU.noMipmap ?? !1, pU = FU.invertY ?? !zU.c, TU = FU.samplingMode ?? UU.TRILINEAR_SAMPLINGMODE, wU = FU.onLoad ?? null, uU = FU.onError ?? null, AU = FU.buffer ?? null, lU = FU.deleteBuffer ?? !1, JU = FU.format, WU = FU.mimeType, aU = FU.loaderOptions, fU = FU.creationFlags, HU = FU.useSRGBBuffer ?? !1, DU = FU.internalTexture ?? null, RU = FU.gammaSpace ?? RU, tU = FU.forcedExtension ?? tU) : KU = !!FU, this._gammaSpace = RU, this._noMipmap = KU, this._invertY = void 0 === pU ? !zU.c : pU, this._initialSamplingMode = TU, this._buffer = AU, this._deleteBuffer = lU, this._mimeType = WU, this._loaderOptions = aU, this._creationFlags = fU, this._useSRGBBuffer = HU, this._forcedExtension = tU, void 0 !== JU && (this._format = JU);
            const LU = this.j_(),
              SU = this._getEngine();
            if (!SU) return;
            SU.onBeforeTextureInitObservable.notifyObservers(this);
            const cU = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), wU && wU(), !this.isBlocking && LU && LU.resetCachedMaterial()
              },
              NU = (jU, eU) => {
                this._loadingError = !0, this._errorObject = {
                  message: jU,
                  exception: eU
                }, uU && uU(jU, eU), UU.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !DU) return this._delayedOnLoad = cU, void(this._delayedOnError = NU);
            if (this._texture = DU ?? this._getFromCache(this.url, KU, TU, this._invertY, HU, this.isCube), this._texture)
              if (this._texture.isReady) qU.e.SetImmediate((() => cU()));
              else {
                const UU = this._texture.onLoadedObservable.add(cU);
                this._texture.onErrorObservable.add((jU => {
                  NU(jU.message, jU.exception), this._texture?.onLoadedObservable.remove(UU)
                }))
              }
            else if (LU && LU.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = cU, this._delayedOnError = NU;
            else {
              try {
                this._texture = SU.createTexture(this.url, KU, this._invertY, LU, TU, cU, NU, this._buffer, void 0, this._format, this._forcedExtension, WU, aU, fU, HU)
              } catch (XU) {
                throw NU("error loading", XU), XU
              }
              lU && (this._buffer = null)
            }
          }
          updateURL(UU) {
            let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              eU = arguments.length > 2 ? arguments[2] : void 0,
              nU = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.j_().markAllMaterialsAsDirty(1, (UU => UU.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = UU), this.url = UU, this._buffer = jU, this._forcedExtension = nU, this.delayLoadState = 4;
            const FU = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              FU ? FU() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), eU && eU()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const UU = this.j_();
            if (!UU) return;
            let jU = this.url;
            !jU && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (jU = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(jU, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? qU.e.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = UU.ZH().createTexture(jU, this._noMipmap, this._invertY, UU, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(UU, jU, eU, nU) {
            UU *= this._cachedUScale, jU *= this._cachedVScale, UU -= this.uRotationCenter * this._cachedUScale, jU -= this.vRotationCenter * this._cachedVScale, eU -= this.wRotationCenter, pU.s.TransformCoordinatesFromFloatsToRef(UU, jU, eU, this._rowGenerationMatrix, nU), nU.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, nU.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, nU.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * UU === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * UU, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = pU.e.Zero(), this._rowGenerationMatrix = new pU.e, this._t0 = pU.s.Zero(), this._t1 = pU.s.Zero(), this._t2 = pU.s.Zero()), pU.e.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (pU.e.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, pU.n.Matrix[0]), pU.e.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, pU.n.Matrix[1]), pU.e.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, pU.n.Matrix[2]), pU.e.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, pU.n.Matrix[3]), pU.n.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(pU.n.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(pU.n.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(pU.n.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.qnU(this._t0), this._t2.qnU(this._t0), pU.e.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const jU = this.j_();
            if (!jU) return this._cachedTextureMatrix;
            const eU = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && eU !== this._cachedIdentity3x2 && jU.markAllMaterialsAsDirty(1, (UU => UU.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const jU = this.j_();
            if (!jU) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== UU.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === jU.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = pU.e.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = pU.e.Zero());
            const eU = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case UU.PLANAR_MODE:
                pU.e.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case UU.PROJECTION_MODE: {
                pU.e.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const UU = jU.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = UU.updateFlag, UU.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                pU.e.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return eU && jU.markAllMaterialsAsDirty(1, (UU => UU.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const jU = {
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
            return fU.b.Clone((() => new UU(this._texture ? this._texture.url : null, this.j_(), jU)), this)
          }
          serialize() {
            const jU = this.name;
            UU.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const eU = super.serialize(UU._SerializeInternalTextureUniqueId);
            if (!eU) return null;
            if (UU.SerializeBuffers || UU.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) eU.base64String = this._buffer, eU.name = eU.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const UU = this.mimeType || "image/png";
              eU.base64String = `data:${UU};base64,${(0,lU.i)(this._buffer)}`
            } else(UU.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (eU.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? WU(this) : aU(this));
            return eU.invertY = this._invertY, eU.samplingMode = this.samplingMode, eU._creationFlags = this._creationFlags, eU._useSRGBBuffer = this._useSRGBBuffer, UU._SerializeInternalTextureUniqueId && (eU.internalTextureUniqueId = this._texture?.uniqueId), eU.internalTextureLabel = this._texture?.label, eU.noMipmap = this._noMipmap, this.name = jU, eU
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(jU, eU, nU) {
            if (jU.customType) {
              const UU = uU.e.Instantiate(jU.customType).Parse(jU, eU, nU);
              return jU.samplingMode && UU.updateSamplingMode && UU._samplingMode && UU._samplingMode !== jU.samplingMode && UU.updateSamplingMode(jU.samplingMode), UU
            }
            if (jU.isCube && !jU.isRenderTarget) return UU._CubeTextureParser(jU, eU, nU);
            const FU = void 0 !== jU.internalTextureUniqueId;
            if (!jU.name && !jU.isRenderTarget && !FU) return null;
            let OU;
            if (FU) {
              const UU = eU.ZH().getLoadedTexturesCache();
              for (const eU of UU)
                if (eU.uniqueId === jU.internalTextureUniqueId) {
                  OU = eU;
                  break
                }
            }
            const pU = UU => {
              if (UU && UU._texture && (UU._texture._cachedWrapU = null, UU._texture._cachedWrapV = null, UU._texture._cachedWrapR = null), jU.samplingMode) {
                const eU = jU.samplingMode;
                UU && UU.samplingMode !== eU && UU.updateSamplingMode(eU)
              }
              if (UU && jU.animations)
                for (let eU = 0; eU < jU.animations.length; eU++) {
                  const nU = jU.animations[eU],
                    FU = (0, TU.c)("BABYLON.Animation");
                  FU && UU.animations.push(FU.Parse(nU))
                }
              UU && UU._texture && (FU && !OU && UU._texture._setUniqueId(jU.internalTextureUniqueId), UU._texture.label = jU.internalTextureLabel)
            };
            return fU.b.Parse((() => {
              let FU = !0;
              if (jU.noMipmap && (FU = !1), jU.mirrorPlane) {
                const nU = UU._CreateMirror(jU.name, jU.renderTargetSize, eU, FU);
                return nU._waitingRenderList = jU.renderList, nU.mirrorPlane = AU.c.FromArray(jU.mirrorPlane), pU(nU), nU
              }
              if (jU.isRenderTarget && !jU.base64String) {
                let nU = null;
                if (jU.isCube) {
                  if (eU.reflectionProbes)
                    for (let UU = 0; UU < eU.reflectionProbes.length; UU++) {
                      const nU = eU.reflectionProbes[UU];
                      if (nU.name === jU.name) return nU.cubeTexture
                    }
                } else nU = UU._CreateRenderTargetTexture(jU.name, jU.renderTargetSize, eU, FU, jU._creationFlags ?? 0), nU._waitingRenderList = jU.renderList;
                return pU(nU), nU
              }
              if (jU.isVideo) {
                const OU = UU._CreateVideoTexture(nU + (jU.url || jU.name), nU + (jU.src || jU.url), eU, FU, jU.invertY, jU.samplingMode, jU.settings || {});
                return pU(OU), OU
              } {
                let KU;
                if ("string" === typeof jU.base64String && jU.base64String && !OU) {
                  const nU = {
                      buffer: jU.base64String,
                      noMipmap: !FU,
                      invertY: jU.invertY,
                      samplingMode: jU.samplingMode,
                      useSRGBBuffer: jU._useSRGBBuffer ?? !1,
                      creationFlags: jU._creationFlags ?? 0,
                      onLoad: () => {
                        pU(KU)
                      }
                    },
                    OU = jU.base64String,
                    TU = OU.startsWith("data:") ? OU.substring(5) : OU;
                  KU = UU.CreateFromBase64String("", TU, eU, nU), KU.name = jU.name
                } else {
                  let TU;
                  TU = jU.name && (jU.name.indexOf("://") > 0 || jU.name.startsWith("data:")) ? jU.name : nU + jU.name, jU.url && (jU.url.startsWith("data:") || UU.UseSerializedUrlIfAny) && (TU = jU.url);
                  const wU = {
                    noMipmap: !FU,
                    invertY: jU.invertY,
                    samplingMode: jU.samplingMode,
                    useSRGBBuffer: jU._useSRGBBuffer ?? !1,
                    creationFlags: jU._creationFlags ?? 0,
                    onLoad: () => {
                      pU(KU)
                    },
                    internalTexture: OU
                  };
                  KU = new UU(TU, eU, wU)
                }
                return KU
              }
            }), jU, eU)
          }
          static CreateFromBase64String(jU, eU, nU, FU, OU) {
            let pU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : UU.TRILINEAR_SAMPLINGMODE;
            return new UU("data:" + eU, nU, FU, OU, pU, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, jU, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(jU, eU, nU) {
            let FU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              OU = arguments.length > 4 ? arguments[4] : void 0,
              pU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              KU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : UU.TRILINEAR_SAMPLINGMODE,
              TU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              wU = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              qU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              uU = arguments.length > 10 ? arguments[10] : void 0,
              AU = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== jU.substring(0, 5) && (jU = "data:" + jU), new UU(jU, nU, OU, pU, KU, TU, wU, eU, FU, qU, void 0, void 0, uU, AU)
          }
        }, (() => {
          const OU = "function" === typeof Symbol && Symbol.metadata ? Object.create(EU[Symbol.metadata] ?? null) : void 0;
          jU = [(0, FU.L)()], eU = [(0, FU.L)()], JU = [(0, FU.L)()], tU = [(0, FU.L)()], HU = [(0, FU.L)()], DU = [(0, FU.L)()], RU = [(0, FU.L)()], LU = [(0, FU.L)()], SU = [(0, FU.L)()], cU = [(0, FU.L)()], NU = [(0, FU.L)()], XU = [(0, FU.L)()], oU = [(0, FU.L)()], (0, nU.i)(UU, null, oU, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: UU => "isBlocking" in UU,
              get: UU => UU.isBlocking
            },
            metadata: OU
          }, null, BU), (0, nU.i)(null, null, jU, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: UU => "url" in UU,
              get: UU => UU.url,
              set: (UU, jU) => {
                UU.url = jU
              }
            },
            metadata: OU
          }, ZU, rU), (0, nU.i)(null, null, eU, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: UU => "uOffset" in UU,
              get: UU => UU.uOffset,
              set: (UU, jU) => {
                UU.uOffset = jU
              }
            },
            metadata: OU
          }, YU, IU), (0, nU.i)(null, null, JU, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: UU => "vOffset" in UU,
              get: UU => UU.vOffset,
              set: (UU, jU) => {
                UU.vOffset = jU
              }
            },
            metadata: OU
          }, GU, hU), (0, nU.i)(null, null, tU, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: UU => "uScale" in UU,
              get: UU => UU.uScale,
              set: (UU, jU) => {
                UU.uScale = jU
              }
            },
            metadata: OU
          }, VU, yU), (0, nU.i)(null, null, HU, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: UU => "vScale" in UU,
              get: UU => UU.vScale,
              set: (UU, jU) => {
                UU.vScale = jU
              }
            },
            metadata: OU
          }, iU, gU), (0, nU.i)(null, null, DU, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: UU => "uAng" in UU,
              get: UU => UU.uAng,
              set: (UU, jU) => {
                UU.uAng = jU
              }
            },
            metadata: OU
          }, QU, CU), (0, nU.i)(null, null, RU, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: UU => "vAng" in UU,
              get: UU => UU.vAng,
              set: (UU, jU) => {
                UU.vAng = jU
              }
            },
            metadata: OU
          }, mU, kU), (0, nU.i)(null, null, LU, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: UU => "wAng" in UU,
              get: UU => UU.wAng,
              set: (UU, jU) => {
                UU.wAng = jU
              }
            },
            metadata: OU
          }, sU, bU), (0, nU.i)(null, null, SU, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: UU => "uRotationCenter" in UU,
              get: UU => UU.uRotationCenter,
              set: (UU, jU) => {
                UU.uRotationCenter = jU
              }
            },
            metadata: OU
          }, MU, xU), (0, nU.i)(null, null, cU, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: UU => "vRotationCenter" in UU,
              get: UU => UU.vRotationCenter,
              set: (UU, jU) => {
                UU.vRotationCenter = jU
              }
            },
            metadata: OU
          }, vU, PU), (0, nU.i)(null, null, NU, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: UU => "wRotationCenter" in UU,
              get: UU => UU.wRotationCenter,
              set: (UU, jU) => {
                UU.wRotationCenter = jU
              }
            },
            metadata: OU
          }, dU, Uj), (0, nU.i)(null, null, XU, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: UU => "homogeneousRotationInUVTransform" in UU,
              get: UU => UU.homogeneousRotationInUVTransform,
              set: (UU, jU) => {
                UU.homogeneousRotationInUVTransform = jU
              }
            },
            metadata: OU
          }, jj, ej), OU && Object.defineProperty(UU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: OU
          })
        })(), UU.SerializeBuffers = !0, UU.ForceSerializeBuffers = !1, UU.OnTextureLoadErrorObservable = new OU.e, UU._SerializeInternalTextureUniqueId = !1, UU._CubeTextureParser = (UU, jU, eU) => {
          throw (0, wU.k)("CubeTexture")
        }, UU._CreateMirror = (UU, jU, eU, nU) => {
          throw (0, wU.k)("MirrorTexture")
        }, UU._CreateRenderTargetTexture = (UU, jU, eU, nU, FU) => {
          throw (0, wU.k)("RenderTargetTexture")
        }, UU.NEAREST_SAMPLINGMODE = 1, UU.NEAREST_NEAREST_MIPLINEAR = 8, UU.BILINEAR_SAMPLINGMODE = 2, UU.LINEAR_LINEAR_MIPNEAREST = 11, UU.TRILINEAR_SAMPLINGMODE = 3, UU.LINEAR_LINEAR_MIPLINEAR = 3, UU.NEAREST_NEAREST_MIPNEAREST = 4, UU.NEAREST_LINEAR_MIPNEAREST = 5, UU.NEAREST_LINEAR_MIPLINEAR = 6, UU.NEAREST_LINEAR = 7, UU.NEAREST_NEAREST = 1, UU.LINEAR_NEAREST_MIPNEAREST = 9, UU.LINEAR_NEAREST_MIPLINEAR = 10, UU.LINEAR_LINEAR = 2, UU.LINEAR_NEAREST = 12, UU.EXPLICIT_MODE = 0, UU.SPHERICAL_MODE = 1, UU.PLANAR_MODE = 2, UU.CUBIC_MODE = 3, UU.PROJECTION_MODE = 4, UU.SKYBOX_MODE = 5, UU.INVCUBIC_MODE = 6, UU.EQUIRECTANGULAR_MODE = 7, UU.FIXED_EQUIRECTANGULAR_MODE = 8, UU.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, UU.CLAMP_ADDRESSMODE = 0, UU.WRAP_ADDRESSMODE = 1, UU.MIRROR_ADDRESSMODE = 2, UU.UseSerializedUrlIfAny = !1, UU
      })(),
      HU = !1;

    function DU() {
      HU || (HU = !0, (0, TU.d)("BABYLON.Texture", tU), fU.b._TextureParser = tU.Parse)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);