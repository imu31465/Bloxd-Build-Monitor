export const id = 364;
export const ids = [364];
export const modules = {
  45678: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => ZO,
      g: () => wO
    });
    var TO = MO(43223),
      SO = MO(43227),
      HO = MO(43027),
      IO = MO(43183),
      uO = MO(43220),
      kO = MO(43214),
      aO = MO(43074),
      QO = MO(43085),
      LO = MO(43331),
      gO = MO(43434),
      zO = MO(43280);

    function EO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const TO = DO.width,
        SO = DO.height;
      if (OO instanceof Float32Array) {
        let DO = OO.byteLength / OO.BYTES_PER_ELEMENT;
        const MO = new Uint8Array(DO);
        for (; --DO >= 0;) {
          let TO = OO[DO];
          TO < 0 ? TO = 0 : TO > 1 && (TO = 1), MO[DO] = 255 * TO
        }
        OO = MO
      }
      const HO = document.createElement("canvas");
      HO.width = TO, HO.height = SO;
      const IO = HO.getContext("2d");
      if (!IO) return null;
      const uO = IO.createImageData(TO, SO);
      if (uO.data.set(OO), IO.putImageData(uO, 0, 0), MO) {
        const OO = document.createElement("canvas");
        OO.width = TO, OO.height = SO;
        const DO = OO.getContext("2d");
        return DO ? (DO.translate(0, SO), DO.scale(1, -1), DO.drawImage(HO, 0, 0), OO.toDataURL("image/png")) : null
      }
      return HO.toDataURL("image/png")
    }

    function PO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const TO = OO.getInternalTexture();
      if (!TO) return null;
      const SO = OO._readPixelsSync(DO, MO);
      return SO ? EO(SO, OO.getSize(), TO.invertY) : null
    }
    async function xO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const TO = OO.getInternalTexture();
      if (!TO) return null;
      const SO = await OO.readPixels(DO, MO);
      return SO ? EO(SO, OO.getSize(), TO.invertY) : null
    }
    var XO = MO(43667),
      pO = MO(43247);
    let wO = (() => {
        var OO;
        let DO, MO, EO, wO, CO, ZO, KO, UO, sO, AO, RO, jO, eO, yO = uO.e,
          iO = [],
          YO = [],
          WO = [],
          fO = [],
          NO = [],
          lO = [],
          dO = [],
          qO = [],
          hO = [],
          rO = [],
          cO = [],
          JO = [],
          BO = [],
          mO = [],
          FO = [],
          tO = [],
          oO = [],
          vO = [],
          VO = [],
          bO = [],
          GO = [],
          nO = [],
          OD = [],
          DD = [],
          MD = [];
        return OO = class extends yO {
          static _CreateVideoTexture(DO, MO, TO) {
            arguments.length > 5 && void 0 !== arguments[5] || OO.TRILINEAR_SAMPLINGMODE;
            throw (0, aO.j)("VideoTexture")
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
          constructor(DO, MO, SO, IO) {
            let uO, kO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : OO.TRILINEAR_SAMPLINGMODE,
              aO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              LO = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              gO = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              zO = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              EO = arguments.length > 9 ? arguments[9] : void 0,
              PO = arguments.length > 10 ? arguments[10] : void 0,
              xO = arguments.length > 11 ? arguments[11] : void 0,
              pO = arguments.length > 12 ? arguments[12] : void 0,
              wO = arguments.length > 13 ? arguments[13] : void 0;
            super(MO), this.url = ((0, TO.m)(this, iO), (0, TO.m)(this, YO, null)), this.uOffset = ((0, TO.m)(this, WO), (0, TO.m)(this, fO, 0)), this.vOffset = ((0, TO.m)(this, NO), (0, TO.m)(this, lO, 0)), this.uScale = ((0, TO.m)(this, dO), (0, TO.m)(this, qO, 1)), this.vScale = ((0, TO.m)(this, hO), (0, TO.m)(this, rO, 1)), this.uAng = ((0, TO.m)(this, cO), (0, TO.m)(this, JO, 0)), this.vAng = ((0, TO.m)(this, BO), (0, TO.m)(this, mO, 0)), this.wAng = ((0, TO.m)(this, FO), (0, TO.m)(this, tO, 0)), this.uRotationCenter = ((0, TO.m)(this, oO), (0, TO.m)(this, vO, .5)), this.vRotationCenter = ((0, TO.m)(this, VO), (0, TO.m)(this, bO, .5)), this.wRotationCenter = ((0, TO.m)(this, GO), (0, TO.m)(this, nO, .5)), this.homogeneousRotationInUVTransform = ((0, TO.m)(this, OD), (0, TO.m)(this, DD, !1)), this.inspectableCustomProperties = ((0, TO.m)(this, MD), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new HO.b, this._isBlocking = !0, this.name = DO || "", this.url = DO;
            let CO = !1,
              ZO = null,
              KO = !0;
            "object" === typeof SO && null !== SO ? (uO = SO.noMipmap ?? !1, IO = SO.invertY ?? !XO.e, kO = SO.samplingMode ?? OO.TRILINEAR_SAMPLINGMODE, aO = SO.onLoad ?? null, LO = SO.onError ?? null, gO = SO.buffer ?? null, zO = SO.deleteBuffer ?? !1, EO = SO.format, PO = SO.mimeType, xO = SO.loaderOptions, pO = SO.creationFlags, CO = SO.useSRGBBuffer ?? !1, ZO = SO.internalTexture ?? null, KO = SO.gammaSpace ?? KO, wO = SO.forcedExtension ?? wO) : uO = !!SO, this._gammaSpace = KO, this._noMipmap = uO, this._invertY = void 0 === IO ? !XO.e : IO, this._initialSamplingMode = kO, this._buffer = gO, this._deleteBuffer = zO, this._mimeType = PO, this._loaderOptions = xO, this._creationFlags = pO, this._useSRGBBuffer = CO, this._forcedExtension = wO, void 0 !== EO && (this._format = EO);
            const UO = this.iG(),
              sO = this._getEngine();
            if (!sO) return;
            sO.onBeforeTextureInitObservable.notifyObservers(this);
            const AO = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), aO && aO(), !this.isBlocking && UO && UO.resetCachedMaterial()
              },
              RO = (DO, MO) => {
                this._loadingError = !0, this._errorObject = {
                  message: DO,
                  exception: MO
                }, LO && LO(DO, MO), OO.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !ZO) return this._delayedOnLoad = AO, void(this._delayedOnError = RO);
            if (this._texture = ZO ?? this._getFromCache(this.url, uO, kO, this._invertY, CO, this.isCube), this._texture)
              if (this._texture.isReady) QO.e.SetImmediate((() => AO()));
              else {
                const OO = this._texture.onLoadedObservable.add(AO);
                this._texture.onErrorObservable.add((DO => {
                  RO(DO.message, DO.exception), this._texture?.onLoadedObservable.remove(OO)
                }))
              }
            else if (UO && UO.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = AO, this._delayedOnError = RO;
            else {
              try {
                this._texture = sO.createTexture(this.url, uO, this._invertY, UO, kO, AO, RO, this._buffer, void 0, this._format, this._forcedExtension, PO, xO, pO, CO)
              } catch (jO) {
                throw RO("error loading", jO), jO
              }
              zO && (this._buffer = null)
            }
          }
          updateURL(OO) {
            let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              MO = arguments.length > 2 ? arguments[2] : void 0,
              TO = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.iG().markAllMaterialsAsDirty(1, (OO => OO.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = OO), this.url = OO, this._buffer = DO, this._forcedExtension = TO, this.delayLoadState = 4;
            const SO = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              SO ? SO() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), MO && MO()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const OO = this.iG();
            if (!OO) return;
            let DO = this.url;
            !DO && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (DO = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(DO, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? QO.e.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = OO.Dp().createTexture(DO, this._noMipmap, this._invertY, OO, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(OO, DO, MO, TO) {
            OO *= this._cachedUScale, DO *= this._cachedVScale, OO -= this.uRotationCenter * this._cachedUScale, DO -= this.vRotationCenter * this._cachedVScale, MO -= this.wRotationCenter, IO.p.TransformCoordinatesFromFloatsToRef(OO, DO, MO, this._rowGenerationMatrix, TO), TO.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, TO.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, TO.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * OO === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * OO, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = IO.d.Zero(), this._rowGenerationMatrix = new IO.d, this._t0 = IO.p.Zero(), this._t1 = IO.p.Zero(), this._t2 = IO.p.Zero()), IO.d.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (IO.d.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, IO.i.Matrix[0]), IO.d.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, IO.i.Matrix[1]), IO.d.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, IO.i.Matrix[2]), IO.d.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, IO.i.Matrix[3]), IO.i.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(IO.i.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(IO.i.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(IO.i.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.GMO(this._t0), this._t2.GMO(this._t0), IO.d.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const DO = this.iG();
            if (!DO) return this._cachedTextureMatrix;
            const MO = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && MO !== this._cachedIdentity3x2 && DO.markAllMaterialsAsDirty(1, (OO => OO.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const DO = this.iG();
            if (!DO) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== OO.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === DO.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = IO.d.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = IO.d.Zero());
            const MO = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case OO.PLANAR_MODE:
                IO.d.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case OO.PROJECTION_MODE: {
                IO.d.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const OO = DO.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = OO.updateFlag, OO.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                IO.d.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return MO && DO.markAllMaterialsAsDirty(1, (OO => OO.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const DO = {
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
            return pO.d.Clone((() => new OO(this._texture ? this._texture.url : null, this.iG(), DO)), this)
          }
          serialize() {
            const DO = this.name;
            OO.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const MO = super.serialize(OO._SerializeInternalTextureUniqueId);
            if (!MO) return null;
            if (OO.SerializeBuffers || OO.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) MO.base64String = this._buffer, MO.name = MO.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const OO = this.mimeType || "image/png";
              MO.base64String = `data:${OO};base64,${(0,zO.g)(this._buffer)}`
            } else(OO.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (MO.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? PO(this) : xO(this));
            return MO.invertY = this._invertY, MO.samplingMode = this.samplingMode, MO._creationFlags = this._creationFlags, MO._useSRGBBuffer = this._useSRGBBuffer, OO._SerializeInternalTextureUniqueId && (MO.internalTextureUniqueId = this._texture?.uniqueId), MO.internalTextureLabel = this._texture?.label, MO.noMipmap = this._noMipmap, this.name = DO, MO
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(DO, MO, TO) {
            if (DO.customType) {
              const OO = LO.e.Instantiate(DO.customType).Parse(DO, MO, TO);
              return DO.samplingMode && OO.updateSamplingMode && OO._samplingMode && OO._samplingMode !== DO.samplingMode && OO.updateSamplingMode(DO.samplingMode), OO
            }
            if (DO.isCube && !DO.isRenderTarget) return OO._CubeTextureParser(DO, MO, TO);
            const SO = void 0 !== DO.internalTextureUniqueId;
            if (!DO.name && !DO.isRenderTarget && !SO) return null;
            let HO;
            if (SO) {
              const OO = MO.Dp().getLoadedTexturesCache();
              for (const MO of OO)
                if (MO.uniqueId === DO.internalTextureUniqueId) {
                  HO = MO;
                  break
                }
            }
            const IO = OO => {
              if (OO && OO._texture && (OO._texture._cachedWrapU = null, OO._texture._cachedWrapV = null, OO._texture._cachedWrapR = null), DO.samplingMode) {
                const MO = DO.samplingMode;
                OO && OO.samplingMode !== MO && OO.updateSamplingMode(MO)
              }
              if (OO && DO.animations)
                for (let MO = 0; MO < DO.animations.length; MO++) {
                  const TO = DO.animations[MO],
                    SO = (0, kO.b)("BABYLON.Animation");
                  SO && OO.animations.push(SO.Parse(TO))
                }
              OO && OO._texture && (SO && !HO && OO._texture._setUniqueId(DO.internalTextureUniqueId), OO._texture.label = DO.internalTextureLabel)
            };
            return pO.d.Parse((() => {
              let SO = !0;
              if (DO.noMipmap && (SO = !1), DO.mirrorPlane) {
                const TO = OO._CreateMirror(DO.name, DO.renderTargetSize, MO, SO);
                return TO._waitingRenderList = DO.renderList, TO.mirrorPlane = gO.b.FromArray(DO.mirrorPlane), IO(TO), TO
              }
              if (DO.isRenderTarget && !DO.base64String) {
                let TO = null;
                if (DO.isCube) {
                  if (MO.reflectionProbes)
                    for (let OO = 0; OO < MO.reflectionProbes.length; OO++) {
                      const TO = MO.reflectionProbes[OO];
                      if (TO.name === DO.name) return TO.cubeTexture
                    }
                } else TO = OO._CreateRenderTargetTexture(DO.name, DO.renderTargetSize, MO, SO, DO._creationFlags ?? 0), TO._waitingRenderList = DO.renderList;
                return IO(TO), TO
              }
              if (DO.isVideo) {
                const HO = OO._CreateVideoTexture(TO + (DO.url || DO.name), TO + (DO.src || DO.url), MO, SO, DO.invertY, DO.samplingMode, DO.settings || {});
                return IO(HO), HO
              } {
                let uO;
                if ("string" === typeof DO.base64String && DO.base64String && !HO) {
                  const TO = {
                      buffer: DO.base64String,
                      noMipmap: !SO,
                      invertY: DO.invertY,
                      samplingMode: DO.samplingMode,
                      useSRGBBuffer: DO._useSRGBBuffer ?? !1,
                      creationFlags: DO._creationFlags ?? 0,
                      onLoad: () => {
                        IO(uO)
                      }
                    },
                    HO = DO.base64String,
                    kO = HO.startsWith("data:") ? HO.substring(5) : HO;
                  uO = OO.CreateFromBase64String("", kO, MO, TO), uO.name = DO.name
                } else {
                  let kO;
                  kO = DO.name && (DO.name.indexOf("://") > 0 || DO.name.startsWith("data:")) ? DO.name : TO + DO.name, DO.url && (DO.url.startsWith("data:") || OO.UseSerializedUrlIfAny) && (kO = DO.url);
                  const aO = {
                    noMipmap: !SO,
                    invertY: DO.invertY,
                    samplingMode: DO.samplingMode,
                    useSRGBBuffer: DO._useSRGBBuffer ?? !1,
                    creationFlags: DO._creationFlags ?? 0,
                    onLoad: () => {
                      IO(uO)
                    },
                    internalTexture: HO
                  };
                  uO = new OO(kO, MO, aO)
                }
                return uO
              }
            }), DO, MO)
          }
          static CreateFromBase64String(DO, MO, TO, SO, HO) {
            let IO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : OO.TRILINEAR_SAMPLINGMODE;
            return new OO("data:" + MO, TO, SO, HO, IO, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, DO, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(DO, MO, TO) {
            let SO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              HO = arguments.length > 4 ? arguments[4] : void 0,
              IO = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              uO = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : OO.TRILINEAR_SAMPLINGMODE,
              kO = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              aO = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              QO = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              LO = arguments.length > 10 ? arguments[10] : void 0,
              gO = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== DO.substring(0, 5) && (DO = "data:" + DO), new OO(DO, TO, HO, IO, uO, kO, aO, MO, SO, QO, void 0, void 0, LO, gO)
          }
        }, (() => {
          const HO = "function" === typeof Symbol && Symbol.metadata ? Object.create(yO[Symbol.metadata] ?? null) : void 0;
          DO = [(0, SO.J)()], MO = [(0, SO.J)()], EO = [(0, SO.J)()], wO = [(0, SO.J)()], CO = [(0, SO.J)()], ZO = [(0, SO.J)()], KO = [(0, SO.J)()], UO = [(0, SO.J)()], sO = [(0, SO.J)()], AO = [(0, SO.J)()], RO = [(0, SO.J)()], jO = [(0, SO.J)()], eO = [(0, SO.J)()], (0, TO.j)(OO, null, eO, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: OO => "isBlocking" in OO,
              get: OO => OO.isBlocking
            },
            metadata: HO
          }, null, iO), (0, TO.j)(null, null, DO, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: OO => "url" in OO,
              get: OO => OO.url,
              set: (OO, DO) => {
                OO.url = DO
              }
            },
            metadata: HO
          }, YO, WO), (0, TO.j)(null, null, MO, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: OO => "uOffset" in OO,
              get: OO => OO.uOffset,
              set: (OO, DO) => {
                OO.uOffset = DO
              }
            },
            metadata: HO
          }, fO, NO), (0, TO.j)(null, null, EO, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: OO => "vOffset" in OO,
              get: OO => OO.vOffset,
              set: (OO, DO) => {
                OO.vOffset = DO
              }
            },
            metadata: HO
          }, lO, dO), (0, TO.j)(null, null, wO, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: OO => "uScale" in OO,
              get: OO => OO.uScale,
              set: (OO, DO) => {
                OO.uScale = DO
              }
            },
            metadata: HO
          }, qO, hO), (0, TO.j)(null, null, CO, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: OO => "vScale" in OO,
              get: OO => OO.vScale,
              set: (OO, DO) => {
                OO.vScale = DO
              }
            },
            metadata: HO
          }, rO, cO), (0, TO.j)(null, null, ZO, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: OO => "uAng" in OO,
              get: OO => OO.uAng,
              set: (OO, DO) => {
                OO.uAng = DO
              }
            },
            metadata: HO
          }, JO, BO), (0, TO.j)(null, null, KO, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: OO => "vAng" in OO,
              get: OO => OO.vAng,
              set: (OO, DO) => {
                OO.vAng = DO
              }
            },
            metadata: HO
          }, mO, FO), (0, TO.j)(null, null, UO, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: OO => "wAng" in OO,
              get: OO => OO.wAng,
              set: (OO, DO) => {
                OO.wAng = DO
              }
            },
            metadata: HO
          }, tO, oO), (0, TO.j)(null, null, sO, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: OO => "uRotationCenter" in OO,
              get: OO => OO.uRotationCenter,
              set: (OO, DO) => {
                OO.uRotationCenter = DO
              }
            },
            metadata: HO
          }, vO, VO), (0, TO.j)(null, null, AO, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: OO => "vRotationCenter" in OO,
              get: OO => OO.vRotationCenter,
              set: (OO, DO) => {
                OO.vRotationCenter = DO
              }
            },
            metadata: HO
          }, bO, GO), (0, TO.j)(null, null, RO, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: OO => "wRotationCenter" in OO,
              get: OO => OO.wRotationCenter,
              set: (OO, DO) => {
                OO.wRotationCenter = DO
              }
            },
            metadata: HO
          }, nO, OD), (0, TO.j)(null, null, jO, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: OO => "homogeneousRotationInUVTransform" in OO,
              get: OO => OO.homogeneousRotationInUVTransform,
              set: (OO, DO) => {
                OO.homogeneousRotationInUVTransform = DO
              }
            },
            metadata: HO
          }, DD, MD), HO && Object.defineProperty(OO, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: HO
          })
        })(), OO.SerializeBuffers = !0, OO.ForceSerializeBuffers = !1, OO.OnTextureLoadErrorObservable = new HO.b, OO._SerializeInternalTextureUniqueId = !1, OO._CubeTextureParser = (OO, DO, MO) => {
          throw (0, aO.j)("CubeTexture")
        }, OO._CreateMirror = (OO, DO, MO, TO) => {
          throw (0, aO.j)("MirrorTexture")
        }, OO._CreateRenderTargetTexture = (OO, DO, MO, TO, SO) => {
          throw (0, aO.j)("RenderTargetTexture")
        }, OO.NEAREST_SAMPLINGMODE = 1, OO.NEAREST_NEAREST_MIPLINEAR = 8, OO.BILINEAR_SAMPLINGMODE = 2, OO.LINEAR_LINEAR_MIPNEAREST = 11, OO.TRILINEAR_SAMPLINGMODE = 3, OO.LINEAR_LINEAR_MIPLINEAR = 3, OO.NEAREST_NEAREST_MIPNEAREST = 4, OO.NEAREST_LINEAR_MIPNEAREST = 5, OO.NEAREST_LINEAR_MIPLINEAR = 6, OO.NEAREST_LINEAR = 7, OO.NEAREST_NEAREST = 1, OO.LINEAR_NEAREST_MIPNEAREST = 9, OO.LINEAR_NEAREST_MIPLINEAR = 10, OO.LINEAR_LINEAR = 2, OO.LINEAR_NEAREST = 12, OO.EXPLICIT_MODE = 0, OO.SPHERICAL_MODE = 1, OO.PLANAR_MODE = 2, OO.CUBIC_MODE = 3, OO.PROJECTION_MODE = 4, OO.SKYBOX_MODE = 5, OO.INVCUBIC_MODE = 6, OO.EQUIRECTANGULAR_MODE = 7, OO.FIXED_EQUIRECTANGULAR_MODE = 8, OO.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, OO.CLAMP_ADDRESSMODE = 0, OO.WRAP_ADDRESSMODE = 1, OO.MIRROR_ADDRESSMODE = 2, OO.UseSerializedUrlIfAny = !1, OO
      })(),
      CO = !1;

    function ZO() {
      CO || (CO = !0, (0, kO.d)("BABYLON.Texture", wO), pO.d._TextureParser = wO.Parse)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);