export const id = 333;
export const ids = [333];
export const modules = {
  43285: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => uT,
      f: () => DT
    });
    var dT = NT(41319),
      yT = NT(41323),
      rT = NT(41143),
      xT = NT(41278),
      YT = NT(41316),
      GT = NT(41311),
      oT = NT(41188),
      VT = NT(41197),
      hT = NT(41422),
      mT = NT(41523),
      WT = NT(41369);

    function BT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const dT = wT.width,
        yT = wT.height;
      if (TT instanceof Float32Array) {
        let wT = TT.byteLength / TT.BYTES_PER_ELEMENT;
        const NT = new Uint8Array(wT);
        for (; --wT >= 0;) {
          let dT = TT[wT];
          dT < 0 ? dT = 0 : dT > 1 && (dT = 1), NT[wT] = 255 * dT
        }
        TT = NT
      }
      const rT = document.createElement("canvas");
      rT.width = dT, rT.height = yT;
      const xT = rT.getContext("2d");
      if (!xT) return null;
      const YT = xT.createImageData(dT, yT);
      if (YT.data.set(TT), xT.putImageData(YT, 0, 0), NT) {
        const TT = document.createElement("canvas");
        TT.width = dT, TT.height = yT;
        const wT = TT.getContext("2d");
        return wT ? (wT.translate(0, yT), wT.scale(1, -1), wT.drawImage(rT, 0, 0), TT.toDataURL("image/png")) : null
      }
      return rT.toDataURL("image/png")
    }

    function FT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const dT = TT.getInternalTexture();
      if (!dT) return null;
      const yT = TT._readPixelsSync(wT, NT);
      return yT ? BT(yT, TT.getSize(), dT.invertY) : null
    }
    async function RT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const dT = TT.getInternalTexture();
      if (!dT) return null;
      const yT = await TT.readPixels(wT, NT);
      return yT ? BT(yT, TT.getSize(), dT.invertY) : null
    }
    var ST = NT(41736),
      AT = NT(41341);
    let DT = (() => {
        var TT;
        let wT, NT, BT, DT, MT, uT, fT, kT, XT, UT, lT, bT, gT, eT = YT.d,
          LT = [],
          ET = [],
          iT = [],
          cT = [],
          KT = [],
          jT = [],
          PT = [],
          qT = [],
          zT = [],
          sT = [],
          aT = [],
          pT = [],
          nT = [],
          vT = [],
          JT = [],
          OT = [],
          CT = [],
          ZT = [],
          IT = [],
          tT = [],
          QT = [],
          HT = [],
          Tw = [],
          ww = [],
          Nw = [];
        return TT = class extends eT {
          static _CreateVideoTexture(wT, NT, dT) {
            arguments.length > 5 && void 0 !== arguments[5] || TT.TRILINEAR_SAMPLINGMODE;
            throw (0, oT.l)("VideoTexture")
          }
          get noMipmap() {
            return this._noMipmap
          }
          get mimeType() {
            return this._mimeType
          }
          set isBlocking(TT) {
            this._isBlocking = TT
          }
          get isBlocking() {
            return this._isBlocking
          }
          get invertY() {
            return this._invertY
          }
          constructor(wT, NT, yT, xT) {
            let YT, GT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : TT.TRILINEAR_SAMPLINGMODE,
              oT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              hT = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              mT = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              WT = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              BT = arguments.length > 9 ? arguments[9] : void 0,
              FT = arguments.length > 10 ? arguments[10] : void 0,
              RT = arguments.length > 11 ? arguments[11] : void 0,
              AT = arguments.length > 12 ? arguments[12] : void 0,
              DT = arguments.length > 13 ? arguments[13] : void 0;
            super(NT), this.url = ((0, dT.k)(this, LT), (0, dT.k)(this, ET, null)), this.uOffset = ((0, dT.k)(this, iT), (0, dT.k)(this, cT, 0)), this.vOffset = ((0, dT.k)(this, KT), (0, dT.k)(this, jT, 0)), this.uScale = ((0, dT.k)(this, PT), (0, dT.k)(this, qT, 1)), this.vScale = ((0, dT.k)(this, zT), (0, dT.k)(this, sT, 1)), this.uAng = ((0, dT.k)(this, aT), (0, dT.k)(this, pT, 0)), this.vAng = ((0, dT.k)(this, nT), (0, dT.k)(this, vT, 0)), this.wAng = ((0, dT.k)(this, JT), (0, dT.k)(this, OT, 0)), this.uRotationCenter = ((0, dT.k)(this, CT), (0, dT.k)(this, ZT, .5)), this.vRotationCenter = ((0, dT.k)(this, IT), (0, dT.k)(this, tT, .5)), this.wRotationCenter = ((0, dT.k)(this, QT), (0, dT.k)(this, HT, .5)), this.homogeneousRotationInUVTransform = ((0, dT.k)(this, Tw), (0, dT.k)(this, ww, !1)), this.inspectableCustomProperties = ((0, dT.k)(this, Nw), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new rT.e, this._isBlocking = !0, this.name = wT || "", this.url = wT;
            let MT = !1,
              uT = null,
              fT = !0;
            "object" === typeof yT && null !== yT ? (YT = yT.noMipmap ?? !1, xT = yT.invertY ?? !ST.c, GT = yT.samplingMode ?? TT.TRILINEAR_SAMPLINGMODE, oT = yT.onLoad ?? null, hT = yT.onError ?? null, mT = yT.buffer ?? null, WT = yT.deleteBuffer ?? !1, BT = yT.format, FT = yT.mimeType, RT = yT.loaderOptions, AT = yT.creationFlags, MT = yT.useSRGBBuffer ?? !1, uT = yT.internalTexture ?? null, fT = yT.gammaSpace ?? fT, DT = yT.forcedExtension ?? DT) : YT = !!yT, this._gammaSpace = fT, this._noMipmap = YT, this._invertY = void 0 === xT ? !ST.c : xT, this._initialSamplingMode = GT, this._buffer = mT, this._deleteBuffer = WT, this._mimeType = FT, this._loaderOptions = RT, this._creationFlags = AT, this._useSRGBBuffer = MT, this._forcedExtension = DT, void 0 !== BT && (this._format = BT);
            const kT = this.dTT(),
              XT = this._getEngine();
            if (!XT) return;
            XT.onBeforeTextureInitObservable.notifyObservers(this);
            const UT = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), oT && oT(), !this.isBlocking && kT && kT.resetCachedMaterial()
              },
              lT = (wT, NT) => {
                this._loadingError = !0, this._errorObject = {
                  message: wT,
                  exception: NT
                }, hT && hT(wT, NT), TT.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !uT) return this._delayedOnLoad = UT, void(this._delayedOnError = lT);
            if (this._texture = uT ?? this._getFromCache(this.url, YT, GT, this._invertY, MT, this.isCube), this._texture)
              if (this._texture.isReady) VT.d.SetImmediate((() => UT()));
              else {
                const TT = this._texture.onLoadedObservable.add(UT);
                this._texture.onErrorObservable.add((wT => {
                  lT(wT.message, wT.exception), this._texture?.onLoadedObservable.remove(TT)
                }))
              }
            else if (kT && kT.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = UT, this._delayedOnError = lT;
            else {
              try {
                this._texture = XT.createTexture(this.url, YT, this._invertY, kT, GT, UT, lT, this._buffer, void 0, this._format, this._forcedExtension, FT, RT, AT, MT)
              } catch (bT) {
                throw lT("error loading", bT), bT
              }
              WT && (this._buffer = null)
            }
          }
          updateURL(TT) {
            let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              NT = arguments.length > 2 ? arguments[2] : void 0,
              dT = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.dTT().markAllMaterialsAsDirty(1, (TT => TT.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = TT), this.url = TT, this._buffer = wT, this._forcedExtension = dT, this.delayLoadState = 4;
            const yT = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              yT ? yT() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), NT && NT()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const TT = this.dTT();
            if (!TT) return;
            let wT = this.url;
            !wT && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (wT = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(wT, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? VT.d.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = TT.bS().createTexture(wT, this._noMipmap, this._invertY, TT, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(TT, wT, NT, dT) {
            TT *= this._cachedUScale, wT *= this._cachedVScale, TT -= this.uRotationCenter * this._cachedUScale, wT -= this.vRotationCenter * this._cachedVScale, NT -= this.wRotationCenter, xT.p.TransformCoordinatesFromFloatsToRef(TT, wT, NT, this._rowGenerationMatrix, dT), dT.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, dT.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, dT.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * TT === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * TT, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = xT.c.Zero(), this._rowGenerationMatrix = new xT.c, this._t0 = xT.p.Zero(), this._t1 = xT.p.Zero(), this._t2 = xT.p.Zero()), xT.c.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (xT.c.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, xT.j.Matrix[0]), xT.c.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, xT.j.Matrix[1]), xT.c.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, xT.j.Matrix[2]), xT.c.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, xT.j.Matrix[3]), xT.j.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(xT.j.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(xT.j.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(xT.j.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.CdT(this._t0), this._t2.CdT(this._t0), xT.c.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const wT = this.dTT();
            if (!wT) return this._cachedTextureMatrix;
            const NT = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && NT !== this._cachedIdentity3x2 && wT.markAllMaterialsAsDirty(1, (TT => TT.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const wT = this.dTT();
            if (!wT) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== TT.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === wT.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = xT.c.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = xT.c.Zero());
            const NT = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case TT.PLANAR_MODE:
                xT.c.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case TT.PROJECTION_MODE: {
                xT.c.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const TT = wT.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = TT.updateFlag, TT.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                xT.c.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return NT && wT.markAllMaterialsAsDirty(1, (TT => TT.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const wT = {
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
            return AT.b.Clone((() => new TT(this._texture ? this._texture.url : null, this.dTT(), wT)), this)
          }
          serialize() {
            const wT = this.name;
            TT.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const NT = super.serialize(TT._SerializeInternalTextureUniqueId);
            if (!NT) return null;
            if (TT.SerializeBuffers || TT.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) NT.base64String = this._buffer, NT.name = NT.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const TT = this.mimeType || "image/png";
              NT.base64String = `data:${TT};base64,${(0,WT.d)(this._buffer)}`
            } else(TT.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (NT.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? FT(this) : RT(this));
            return NT.invertY = this._invertY, NT.samplingMode = this.samplingMode, NT._creationFlags = this._creationFlags, NT._useSRGBBuffer = this._useSRGBBuffer, TT._SerializeInternalTextureUniqueId && (NT.internalTextureUniqueId = this._texture?.uniqueId), NT.internalTextureLabel = this._texture?.label, NT.noMipmap = this._noMipmap, this.name = wT, NT
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(wT, NT, dT) {
            if (wT.customType) {
              const TT = hT.c.Instantiate(wT.customType).Parse(wT, NT, dT);
              return wT.samplingMode && TT.updateSamplingMode && TT._samplingMode && TT._samplingMode !== wT.samplingMode && TT.updateSamplingMode(wT.samplingMode), TT
            }
            if (wT.isCube && !wT.isRenderTarget) return TT._CubeTextureParser(wT, NT, dT);
            const yT = void 0 !== wT.internalTextureUniqueId;
            if (!wT.name && !wT.isRenderTarget && !yT) return null;
            let rT;
            if (yT) {
              const TT = NT.bS().getLoadedTexturesCache();
              for (const NT of TT)
                if (NT.uniqueId === wT.internalTextureUniqueId) {
                  rT = NT;
                  break
                }
            }
            const xT = TT => {
              if (TT && TT._texture && (TT._texture._cachedWrapU = null, TT._texture._cachedWrapV = null, TT._texture._cachedWrapR = null), wT.samplingMode) {
                const NT = wT.samplingMode;
                TT && TT.samplingMode !== NT && TT.updateSamplingMode(NT)
              }
              if (TT && wT.animations)
                for (let NT = 0; NT < wT.animations.length; NT++) {
                  const dT = wT.animations[NT],
                    yT = (0, GT.e)("BABYLON.Animation");
                  yT && TT.animations.push(yT.Parse(dT))
                }
              TT && TT._texture && (yT && !rT && TT._texture._setUniqueId(wT.internalTextureUniqueId), TT._texture.label = wT.internalTextureLabel)
            };
            return AT.b.Parse((() => {
              let yT = !0;
              if (wT.noMipmap && (yT = !1), wT.mirrorPlane) {
                const dT = TT._CreateMirror(wT.name, wT.renderTargetSize, NT, yT);
                return dT._waitingRenderList = wT.renderList, dT.mirrorPlane = mT.b.FromArray(wT.mirrorPlane), xT(dT), dT
              }
              if (wT.isRenderTarget && !wT.base64String) {
                let dT = null;
                if (wT.isCube) {
                  if (NT.reflectionProbes)
                    for (let TT = 0; TT < NT.reflectionProbes.length; TT++) {
                      const dT = NT.reflectionProbes[TT];
                      if (dT.name === wT.name) return dT.cubeTexture
                    }
                } else dT = TT._CreateRenderTargetTexture(wT.name, wT.renderTargetSize, NT, yT, wT._creationFlags ?? 0), dT._waitingRenderList = wT.renderList;
                return xT(dT), dT
              }
              if (wT.isVideo) {
                const rT = TT._CreateVideoTexture(dT + (wT.url || wT.name), dT + (wT.src || wT.url), NT, yT, wT.invertY, wT.samplingMode, wT.settings || {});
                return xT(rT), rT
              } {
                let YT;
                if ("string" === typeof wT.base64String && wT.base64String && !rT) {
                  const dT = {
                      buffer: wT.base64String,
                      noMipmap: !yT,
                      invertY: wT.invertY,
                      samplingMode: wT.samplingMode,
                      useSRGBBuffer: wT._useSRGBBuffer ?? !1,
                      creationFlags: wT._creationFlags ?? 0,
                      onLoad: () => {
                        xT(YT)
                      }
                    },
                    rT = wT.base64String,
                    GT = rT.startsWith("data:") ? rT.substring(5) : rT;
                  YT = TT.CreateFromBase64String("", GT, NT, dT), YT.name = wT.name
                } else {
                  let GT;
                  GT = wT.name && (wT.name.indexOf("://") > 0 || wT.name.startsWith("data:")) ? wT.name : dT + wT.name, wT.url && (wT.url.startsWith("data:") || TT.UseSerializedUrlIfAny) && (GT = wT.url);
                  const oT = {
                    noMipmap: !yT,
                    invertY: wT.invertY,
                    samplingMode: wT.samplingMode,
                    useSRGBBuffer: wT._useSRGBBuffer ?? !1,
                    creationFlags: wT._creationFlags ?? 0,
                    onLoad: () => {
                      xT(YT)
                    },
                    internalTexture: rT
                  };
                  YT = new TT(GT, NT, oT)
                }
                return YT
              }
            }), wT, NT)
          }
          static CreateFromBase64String(wT, NT, dT, yT, rT) {
            let xT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : TT.TRILINEAR_SAMPLINGMODE;
            return new TT("data:" + NT, dT, yT, rT, xT, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, wT, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(wT, NT, dT) {
            let yT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              rT = arguments.length > 4 ? arguments[4] : void 0,
              xT = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              YT = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : TT.TRILINEAR_SAMPLINGMODE,
              GT = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              oT = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              VT = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              hT = arguments.length > 10 ? arguments[10] : void 0,
              mT = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== wT.substring(0, 5) && (wT = "data:" + wT), new TT(wT, dT, rT, xT, YT, GT, oT, NT, yT, VT, void 0, void 0, hT, mT)
          }
        }, (() => {
          const rT = "function" === typeof Symbol && Symbol.metadata ? Object.create(eT[Symbol.metadata] ?? null) : void 0;
          wT = [(0, yT.J)()], NT = [(0, yT.J)()], BT = [(0, yT.J)()], DT = [(0, yT.J)()], MT = [(0, yT.J)()], uT = [(0, yT.J)()], fT = [(0, yT.J)()], kT = [(0, yT.J)()], XT = [(0, yT.J)()], UT = [(0, yT.J)()], lT = [(0, yT.J)()], bT = [(0, yT.J)()], gT = [(0, yT.J)()], (0, dT.h)(TT, null, gT, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: TT => "isBlocking" in TT,
              get: TT => TT.isBlocking
            },
            metadata: rT
          }, null, LT), (0, dT.h)(null, null, wT, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: TT => "url" in TT,
              get: TT => TT.url,
              set: (TT, wT) => {
                TT.url = wT
              }
            },
            metadata: rT
          }, ET, iT), (0, dT.h)(null, null, NT, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: TT => "uOffset" in TT,
              get: TT => TT.uOffset,
              set: (TT, wT) => {
                TT.uOffset = wT
              }
            },
            metadata: rT
          }, cT, KT), (0, dT.h)(null, null, BT, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: TT => "vOffset" in TT,
              get: TT => TT.vOffset,
              set: (TT, wT) => {
                TT.vOffset = wT
              }
            },
            metadata: rT
          }, jT, PT), (0, dT.h)(null, null, DT, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: TT => "uScale" in TT,
              get: TT => TT.uScale,
              set: (TT, wT) => {
                TT.uScale = wT
              }
            },
            metadata: rT
          }, qT, zT), (0, dT.h)(null, null, MT, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: TT => "vScale" in TT,
              get: TT => TT.vScale,
              set: (TT, wT) => {
                TT.vScale = wT
              }
            },
            metadata: rT
          }, sT, aT), (0, dT.h)(null, null, uT, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: TT => "uAng" in TT,
              get: TT => TT.uAng,
              set: (TT, wT) => {
                TT.uAng = wT
              }
            },
            metadata: rT
          }, pT, nT), (0, dT.h)(null, null, fT, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: TT => "vAng" in TT,
              get: TT => TT.vAng,
              set: (TT, wT) => {
                TT.vAng = wT
              }
            },
            metadata: rT
          }, vT, JT), (0, dT.h)(null, null, kT, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: TT => "wAng" in TT,
              get: TT => TT.wAng,
              set: (TT, wT) => {
                TT.wAng = wT
              }
            },
            metadata: rT
          }, OT, CT), (0, dT.h)(null, null, XT, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: TT => "uRotationCenter" in TT,
              get: TT => TT.uRotationCenter,
              set: (TT, wT) => {
                TT.uRotationCenter = wT
              }
            },
            metadata: rT
          }, ZT, IT), (0, dT.h)(null, null, UT, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: TT => "vRotationCenter" in TT,
              get: TT => TT.vRotationCenter,
              set: (TT, wT) => {
                TT.vRotationCenter = wT
              }
            },
            metadata: rT
          }, tT, QT), (0, dT.h)(null, null, lT, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: TT => "wRotationCenter" in TT,
              get: TT => TT.wRotationCenter,
              set: (TT, wT) => {
                TT.wRotationCenter = wT
              }
            },
            metadata: rT
          }, HT, Tw), (0, dT.h)(null, null, bT, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: TT => "homogeneousRotationInUVTransform" in TT,
              get: TT => TT.homogeneousRotationInUVTransform,
              set: (TT, wT) => {
                TT.homogeneousRotationInUVTransform = wT
              }
            },
            metadata: rT
          }, ww, Nw), rT && Object.defineProperty(TT, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: rT
          })
        })(), TT.SerializeBuffers = !0, TT.ForceSerializeBuffers = !1, TT.OnTextureLoadErrorObservable = new rT.e, TT._SerializeInternalTextureUniqueId = !1, TT._CubeTextureParser = (TT, wT, NT) => {
          throw (0, oT.l)("CubeTexture")
        }, TT._CreateMirror = (TT, wT, NT, dT) => {
          throw (0, oT.l)("MirrorTexture")
        }, TT._CreateRenderTargetTexture = (TT, wT, NT, dT, yT) => {
          throw (0, oT.l)("RenderTargetTexture")
        }, TT.NEAREST_SAMPLINGMODE = 1, TT.NEAREST_NEAREST_MIPLINEAR = 8, TT.BILINEAR_SAMPLINGMODE = 2, TT.LINEAR_LINEAR_MIPNEAREST = 11, TT.TRILINEAR_SAMPLINGMODE = 3, TT.LINEAR_LINEAR_MIPLINEAR = 3, TT.NEAREST_NEAREST_MIPNEAREST = 4, TT.NEAREST_LINEAR_MIPNEAREST = 5, TT.NEAREST_LINEAR_MIPLINEAR = 6, TT.NEAREST_LINEAR = 7, TT.NEAREST_NEAREST = 1, TT.LINEAR_NEAREST_MIPNEAREST = 9, TT.LINEAR_NEAREST_MIPLINEAR = 10, TT.LINEAR_LINEAR = 2, TT.LINEAR_NEAREST = 12, TT.EXPLICIT_MODE = 0, TT.SPHERICAL_MODE = 1, TT.PLANAR_MODE = 2, TT.CUBIC_MODE = 3, TT.PROJECTION_MODE = 4, TT.SKYBOX_MODE = 5, TT.INVCUBIC_MODE = 6, TT.EQUIRECTANGULAR_MODE = 7, TT.FIXED_EQUIRECTANGULAR_MODE = 8, TT.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, TT.CLAMP_ADDRESSMODE = 0, TT.WRAP_ADDRESSMODE = 1, TT.MIRROR_ADDRESSMODE = 2, TT.UseSerializedUrlIfAny = !1, TT
      })(),
      MT = !1;

    function uT() {
      MT || (MT = !0, (0, GT.g)("BABYLON.Texture", DT), AT.b._TextureParser = DT.Parse)
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);