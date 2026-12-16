export const id = 365;
export const ids = [365];
export const modules = {
  45610: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => aw,
      f: () => nw
    });
    var Fw = Uw(43112),
      Dw = Uw(43117),
      uw = Uw(42913),
      jw = Uw(43082),
      pw = Uw(43104),
      ow = Uw(43099),
      Lw = Uw(42965),
      Kw = Uw(42973),
      tw = Uw(43218),
      ew = Uw(43311),
      Qw = Uw(43169);

    function hw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Fw = Pw.width,
        Dw = Pw.height;
      if (ww instanceof Float32Array) {
        let Pw = ww.byteLength / ww.BYTES_PER_ELEMENT;
        const Uw = new Uint8Array(Pw);
        for (; --Pw >= 0;) {
          let Fw = ww[Pw];
          Fw < 0 ? Fw = 0 : Fw > 1 && (Fw = 1), Uw[Pw] = 255 * Fw
        }
        ww = Uw
      }
      const uw = document.createElement("canvas");
      uw.width = Fw, uw.height = Dw;
      const jw = uw.getContext("2d");
      if (!jw) return null;
      const pw = jw.createImageData(Fw, Dw);
      if (pw.data.set(ww), jw.putImageData(pw, 0, 0), Uw) {
        const ww = document.createElement("canvas");
        ww.width = Fw, ww.height = Dw;
        const Pw = ww.getContext("2d");
        return Pw ? (Pw.translate(0, Dw), Pw.scale(1, -1), Pw.drawImage(uw, 0, 0), ww.toDataURL("image/png")) : null
      }
      return uw.toDataURL("image/png")
    }

    function Ew(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const Fw = ww.getInternalTexture();
      if (!Fw) return null;
      const Dw = ww._readPixelsSync(Pw, Uw);
      return Dw ? hw(Dw, ww.getSize(), Fw.invertY) : null
    }
    async function Zw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const Fw = ww.getInternalTexture();
      if (!Fw) return null;
      const Dw = await ww.readPixels(Pw, Uw);
      return Dw ? hw(Dw, ww.getSize(), Fw.invertY) : null
    }
    var gw = Uw(43547),
      Ww = Uw(43140);
    let nw = (() => {
        var ww;
        let Pw, Uw, hw, nw, sw, aw, Aw, lw, dw, Hw, qw, Mw, mw, fw = pw.d,
          Bw = [],
          zw = [],
          Yw = [],
          Sw = [],
          iw = [],
          kw = [],
          xw = [],
          Gw = [],
          vw = [],
          Cw = [],
          yw = [],
          Rw = [],
          Ow = [],
          Tw = [],
          Jw = [],
          Vw = [],
          rw = [],
          Iw = [],
          Xw = [],
          Nw = [],
          bw = [],
          wP = [],
          PP = [],
          UP = [],
          FP = [];
        return ww = class extends fw {
          static _CreateVideoTexture(Pw, Uw, Fw) {
            arguments.length > 5 && void 0 !== arguments[5] || ww.TRILINEAR_SAMPLINGMODE;
            throw (0, Lw.k)("VideoTexture")
          }
          get noMipmap() {
            return this._noMipmap
          }
          get mimeType() {
            return this._mimeType
          }
          set isBlocking(ww) {
            this._isBlocking = ww
          }
          get isBlocking() {
            return this._isBlocking
          }
          get invertY() {
            return this._invertY
          }
          constructor(Pw, Uw, Dw, jw) {
            let pw, ow = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ww.TRILINEAR_SAMPLINGMODE,
              Lw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              tw = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              ew = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              Qw = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              hw = arguments.length > 9 ? arguments[9] : void 0,
              Ew = arguments.length > 10 ? arguments[10] : void 0,
              Zw = arguments.length > 11 ? arguments[11] : void 0,
              Ww = arguments.length > 12 ? arguments[12] : void 0,
              nw = arguments.length > 13 ? arguments[13] : void 0;
            super(Uw), this.url = ((0, Fw.h)(this, Bw), (0, Fw.h)(this, zw, null)), this.uOffset = ((0, Fw.h)(this, Yw), (0, Fw.h)(this, Sw, 0)), this.vOffset = ((0, Fw.h)(this, iw), (0, Fw.h)(this, kw, 0)), this.uScale = ((0, Fw.h)(this, xw), (0, Fw.h)(this, Gw, 1)), this.vScale = ((0, Fw.h)(this, vw), (0, Fw.h)(this, Cw, 1)), this.uAng = ((0, Fw.h)(this, yw), (0, Fw.h)(this, Rw, 0)), this.vAng = ((0, Fw.h)(this, Ow), (0, Fw.h)(this, Tw, 0)), this.wAng = ((0, Fw.h)(this, Jw), (0, Fw.h)(this, Vw, 0)), this.uRotationCenter = ((0, Fw.h)(this, rw), (0, Fw.h)(this, Iw, .5)), this.vRotationCenter = ((0, Fw.h)(this, Xw), (0, Fw.h)(this, Nw, .5)), this.wRotationCenter = ((0, Fw.h)(this, bw), (0, Fw.h)(this, wP, .5)), this.homogeneousRotationInUVTransform = ((0, Fw.h)(this, PP), (0, Fw.h)(this, UP, !1)), this.inspectableCustomProperties = ((0, Fw.h)(this, FP), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new uw.c, this._isBlocking = !0, this.name = Pw || "", this.url = Pw;
            let sw = !1,
              aw = null,
              Aw = !0;
            "object" === typeof Dw && null !== Dw ? (pw = Dw.noMipmap ?? !1, jw = Dw.invertY ?? !gw.d, ow = Dw.samplingMode ?? ww.TRILINEAR_SAMPLINGMODE, Lw = Dw.onLoad ?? null, tw = Dw.onError ?? null, ew = Dw.buffer ?? null, Qw = Dw.deleteBuffer ?? !1, hw = Dw.format, Ew = Dw.mimeType, Zw = Dw.loaderOptions, Ww = Dw.creationFlags, sw = Dw.useSRGBBuffer ?? !1, aw = Dw.internalTexture ?? null, Aw = Dw.gammaSpace ?? Aw, nw = Dw.forcedExtension ?? nw) : pw = !!Dw, this._gammaSpace = Aw, this._noMipmap = pw, this._invertY = void 0 === jw ? !gw.d : jw, this._initialSamplingMode = ow, this._buffer = ew, this._deleteBuffer = Qw, this._mimeType = Ew, this._loaderOptions = Zw, this._creationFlags = Ww, this._useSRGBBuffer = sw, this._forcedExtension = nw, void 0 !== hw && (this._format = hw);
            const lw = this.K4(),
              dw = this._getEngine();
            if (!dw) return;
            dw.onBeforeTextureInitObservable.notifyObservers(this);
            const Hw = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Lw && Lw(), !this.isBlocking && lw && lw.resetCachedMaterial()
              },
              qw = (Pw, Uw) => {
                this._loadingError = !0, this._errorObject = {
                  message: Pw,
                  exception: Uw
                }, tw && tw(Pw, Uw), ww.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !aw) return this._delayedOnLoad = Hw, void(this._delayedOnError = qw);
            if (this._texture = aw ?? this._getFromCache(this.url, pw, ow, this._invertY, sw, this.isCube), this._texture)
              if (this._texture.isReady) Kw.c.SetImmediate((() => Hw()));
              else {
                const ww = this._texture.onLoadedObservable.add(Hw);
                this._texture.onErrorObservable.add((Pw => {
                  qw(Pw.message, Pw.exception), this._texture?.onLoadedObservable.remove(ww)
                }))
              }
            else if (lw && lw.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = Hw, this._delayedOnError = qw;
            else {
              try {
                this._texture = dw.createTexture(this.url, pw, this._invertY, lw, ow, Hw, qw, this._buffer, void 0, this._format, this._forcedExtension, Ew, Zw, Ww, sw)
              } catch (Mw) {
                throw qw("error loading", Mw), Mw
              }
              Qw && (this._buffer = null)
            }
          }
          updateURL(ww) {
            let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Uw = arguments.length > 2 ? arguments[2] : void 0,
              Fw = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.K4().markAllMaterialsAsDirty(1, (ww => ww.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = ww), this.url = ww, this._buffer = Pw, this._forcedExtension = Fw, this.delayLoadState = 4;
            const Dw = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              Dw ? Dw() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Uw && Uw()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const ww = this.K4();
            if (!ww) return;
            let Pw = this.url;
            !Pw && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (Pw = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(Pw, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? Kw.c.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = ww.jW().createTexture(Pw, this._noMipmap, this._invertY, ww, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(ww, Pw, Uw, Fw) {
            ww *= this._cachedUScale, Pw *= this._cachedVScale, ww -= this.uRotationCenter * this._cachedUScale, Pw -= this.vRotationCenter * this._cachedVScale, Uw -= this.wRotationCenter, jw.o.TransformCoordinatesFromFloatsToRef(ww, Pw, Uw, this._rowGenerationMatrix, Fw), Fw.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, Fw.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, Fw.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * ww === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * ww, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = jw.d.Zero(), this._rowGenerationMatrix = new jw.d, this._t0 = jw.o.Zero(), this._t1 = jw.o.Zero(), this._t2 = jw.o.Zero()), jw.d.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (jw.d.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, jw.m.Matrix[0]), jw.d.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, jw.m.Matrix[1]), jw.d.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, jw.m.Matrix[2]), jw.d.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, jw.m.Matrix[3]), jw.m.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(jw.m.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(jw.m.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(jw.m.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.oFw(this._t0), this._t2.oFw(this._t0), jw.d.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const Pw = this.K4();
            if (!Pw) return this._cachedTextureMatrix;
            const Uw = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && Uw !== this._cachedIdentity3x2 && Pw.markAllMaterialsAsDirty(1, (ww => ww.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const Pw = this.K4();
            if (!Pw) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== ww.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === Pw.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = jw.d.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = jw.d.Zero());
            const Uw = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case ww.PLANAR_MODE:
                jw.d.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case ww.PROJECTION_MODE: {
                jw.d.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const ww = Pw.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = ww.updateFlag, ww.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                jw.d.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return Uw && Pw.markAllMaterialsAsDirty(1, (ww => ww.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const Pw = {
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
            return Ww.c.Clone((() => new ww(this._texture ? this._texture.url : null, this.K4(), Pw)), this)
          }
          serialize() {
            const Pw = this.name;
            ww.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const Uw = super.serialize(ww._SerializeInternalTextureUniqueId);
            if (!Uw) return null;
            if (ww.SerializeBuffers || ww.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) Uw.base64String = this._buffer, Uw.name = Uw.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const ww = this.mimeType || "image/png";
              Uw.base64String = `data:${ww};base64,${(0,Qw.i)(this._buffer)}`
            } else(ww.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (Uw.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? Ew(this) : Zw(this));
            return Uw.invertY = this._invertY, Uw.samplingMode = this.samplingMode, Uw._creationFlags = this._creationFlags, Uw._useSRGBBuffer = this._useSRGBBuffer, ww._SerializeInternalTextureUniqueId && (Uw.internalTextureUniqueId = this._texture?.uniqueId), Uw.internalTextureLabel = this._texture?.label, Uw.noMipmap = this._noMipmap, this.name = Pw, Uw
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(Pw, Uw, Fw) {
            if (Pw.customType) {
              const ww = tw.b.Instantiate(Pw.customType).Parse(Pw, Uw, Fw);
              return Pw.samplingMode && ww.updateSamplingMode && ww._samplingMode && ww._samplingMode !== Pw.samplingMode && ww.updateSamplingMode(Pw.samplingMode), ww
            }
            if (Pw.isCube && !Pw.isRenderTarget) return ww._CubeTextureParser(Pw, Uw, Fw);
            const Dw = void 0 !== Pw.internalTextureUniqueId;
            if (!Pw.name && !Pw.isRenderTarget && !Dw) return null;
            let uw;
            if (Dw) {
              const ww = Uw.jW().getLoadedTexturesCache();
              for (const Uw of ww)
                if (Uw.uniqueId === Pw.internalTextureUniqueId) {
                  uw = Uw;
                  break
                }
            }
            const jw = ww => {
              if (ww && ww._texture && (ww._texture._cachedWrapU = null, ww._texture._cachedWrapV = null, ww._texture._cachedWrapR = null), Pw.samplingMode) {
                const Uw = Pw.samplingMode;
                ww && ww.samplingMode !== Uw && ww.updateSamplingMode(Uw)
              }
              if (ww && Pw.animations)
                for (let Uw = 0; Uw < Pw.animations.length; Uw++) {
                  const Fw = Pw.animations[Uw],
                    Dw = (0, ow.b)("BABYLON.Animation");
                  Dw && ww.animations.push(Dw.Parse(Fw))
                }
              ww && ww._texture && (Dw && !uw && ww._texture._setUniqueId(Pw.internalTextureUniqueId), ww._texture.label = Pw.internalTextureLabel)
            };
            return Ww.c.Parse((() => {
              let Dw = !0;
              if (Pw.noMipmap && (Dw = !1), Pw.mirrorPlane) {
                const Fw = ww._CreateMirror(Pw.name, Pw.renderTargetSize, Uw, Dw);
                return Fw._waitingRenderList = Pw.renderList, Fw.mirrorPlane = ew.b.FromArray(Pw.mirrorPlane), jw(Fw), Fw
              }
              if (Pw.isRenderTarget && !Pw.base64String) {
                let Fw = null;
                if (Pw.isCube) {
                  if (Uw.reflectionProbes)
                    for (let ww = 0; ww < Uw.reflectionProbes.length; ww++) {
                      const Fw = Uw.reflectionProbes[ww];
                      if (Fw.name === Pw.name) return Fw.cubeTexture
                    }
                } else Fw = ww._CreateRenderTargetTexture(Pw.name, Pw.renderTargetSize, Uw, Dw, Pw._creationFlags ?? 0), Fw._waitingRenderList = Pw.renderList;
                return jw(Fw), Fw
              }
              if (Pw.isVideo) {
                const uw = ww._CreateVideoTexture(Fw + (Pw.url || Pw.name), Fw + (Pw.src || Pw.url), Uw, Dw, Pw.invertY, Pw.samplingMode, Pw.settings || {});
                return jw(uw), uw
              } {
                let pw;
                if ("string" === typeof Pw.base64String && Pw.base64String && !uw) {
                  const Fw = {
                      buffer: Pw.base64String,
                      noMipmap: !Dw,
                      invertY: Pw.invertY,
                      samplingMode: Pw.samplingMode,
                      useSRGBBuffer: Pw._useSRGBBuffer ?? !1,
                      creationFlags: Pw._creationFlags ?? 0,
                      onLoad: () => {
                        jw(pw)
                      }
                    },
                    uw = Pw.base64String,
                    ow = uw.startsWith("data:") ? uw.substring(5) : uw;
                  pw = ww.CreateFromBase64String("", ow, Uw, Fw), pw.name = Pw.name
                } else {
                  let ow;
                  ow = Pw.name && (Pw.name.indexOf("://") > 0 || Pw.name.startsWith("data:")) ? Pw.name : Fw + Pw.name, Pw.url && (Pw.url.startsWith("data:") || ww.UseSerializedUrlIfAny) && (ow = Pw.url);
                  const Lw = {
                    noMipmap: !Dw,
                    invertY: Pw.invertY,
                    samplingMode: Pw.samplingMode,
                    useSRGBBuffer: Pw._useSRGBBuffer ?? !1,
                    creationFlags: Pw._creationFlags ?? 0,
                    onLoad: () => {
                      jw(pw)
                    },
                    internalTexture: uw
                  };
                  pw = new ww(ow, Uw, Lw)
                }
                return pw
              }
            }), Pw, Uw)
          }
          static CreateFromBase64String(Pw, Uw, Fw, Dw, uw) {
            let jw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ww.TRILINEAR_SAMPLINGMODE;
            return new ww("data:" + Uw, Fw, Dw, uw, jw, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, Pw, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(Pw, Uw, Fw) {
            let Dw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              uw = arguments.length > 4 ? arguments[4] : void 0,
              jw = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              pw = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : ww.TRILINEAR_SAMPLINGMODE,
              ow = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              Lw = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              Kw = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              tw = arguments.length > 10 ? arguments[10] : void 0,
              ew = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== Pw.substring(0, 5) && (Pw = "data:" + Pw), new ww(Pw, Fw, uw, jw, pw, ow, Lw, Uw, Dw, Kw, void 0, void 0, tw, ew)
          }
        }, (() => {
          const uw = "function" === typeof Symbol && Symbol.metadata ? Object.create(fw[Symbol.metadata] ?? null) : void 0;
          Pw = [(0, Dw.D)()], Uw = [(0, Dw.D)()], hw = [(0, Dw.D)()], nw = [(0, Dw.D)()], sw = [(0, Dw.D)()], aw = [(0, Dw.D)()], Aw = [(0, Dw.D)()], lw = [(0, Dw.D)()], dw = [(0, Dw.D)()], Hw = [(0, Dw.D)()], qw = [(0, Dw.D)()], Mw = [(0, Dw.D)()], mw = [(0, Dw.D)()], (0, Fw.g)(ww, null, mw, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: ww => "isBlocking" in ww,
              get: ww => ww.isBlocking
            },
            metadata: uw
          }, null, Bw), (0, Fw.g)(null, null, Pw, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: ww => "url" in ww,
              get: ww => ww.url,
              set: (ww, Pw) => {
                ww.url = Pw
              }
            },
            metadata: uw
          }, zw, Yw), (0, Fw.g)(null, null, Uw, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: ww => "uOffset" in ww,
              get: ww => ww.uOffset,
              set: (ww, Pw) => {
                ww.uOffset = Pw
              }
            },
            metadata: uw
          }, Sw, iw), (0, Fw.g)(null, null, hw, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: ww => "vOffset" in ww,
              get: ww => ww.vOffset,
              set: (ww, Pw) => {
                ww.vOffset = Pw
              }
            },
            metadata: uw
          }, kw, xw), (0, Fw.g)(null, null, nw, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: ww => "uScale" in ww,
              get: ww => ww.uScale,
              set: (ww, Pw) => {
                ww.uScale = Pw
              }
            },
            metadata: uw
          }, Gw, vw), (0, Fw.g)(null, null, sw, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: ww => "vScale" in ww,
              get: ww => ww.vScale,
              set: (ww, Pw) => {
                ww.vScale = Pw
              }
            },
            metadata: uw
          }, Cw, yw), (0, Fw.g)(null, null, aw, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: ww => "uAng" in ww,
              get: ww => ww.uAng,
              set: (ww, Pw) => {
                ww.uAng = Pw
              }
            },
            metadata: uw
          }, Rw, Ow), (0, Fw.g)(null, null, Aw, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: ww => "vAng" in ww,
              get: ww => ww.vAng,
              set: (ww, Pw) => {
                ww.vAng = Pw
              }
            },
            metadata: uw
          }, Tw, Jw), (0, Fw.g)(null, null, lw, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: ww => "wAng" in ww,
              get: ww => ww.wAng,
              set: (ww, Pw) => {
                ww.wAng = Pw
              }
            },
            metadata: uw
          }, Vw, rw), (0, Fw.g)(null, null, dw, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: ww => "uRotationCenter" in ww,
              get: ww => ww.uRotationCenter,
              set: (ww, Pw) => {
                ww.uRotationCenter = Pw
              }
            },
            metadata: uw
          }, Iw, Xw), (0, Fw.g)(null, null, Hw, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: ww => "vRotationCenter" in ww,
              get: ww => ww.vRotationCenter,
              set: (ww, Pw) => {
                ww.vRotationCenter = Pw
              }
            },
            metadata: uw
          }, Nw, bw), (0, Fw.g)(null, null, qw, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: ww => "wRotationCenter" in ww,
              get: ww => ww.wRotationCenter,
              set: (ww, Pw) => {
                ww.wRotationCenter = Pw
              }
            },
            metadata: uw
          }, wP, PP), (0, Fw.g)(null, null, Mw, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: ww => "homogeneousRotationInUVTransform" in ww,
              get: ww => ww.homogeneousRotationInUVTransform,
              set: (ww, Pw) => {
                ww.homogeneousRotationInUVTransform = Pw
              }
            },
            metadata: uw
          }, UP, FP), uw && Object.defineProperty(ww, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: uw
          })
        })(), ww.SerializeBuffers = !0, ww.ForceSerializeBuffers = !1, ww.OnTextureLoadErrorObservable = new uw.c, ww._SerializeInternalTextureUniqueId = !1, ww._CubeTextureParser = (ww, Pw, Uw) => {
          throw (0, Lw.k)("CubeTexture")
        }, ww._CreateMirror = (ww, Pw, Uw, Fw) => {
          throw (0, Lw.k)("MirrorTexture")
        }, ww._CreateRenderTargetTexture = (ww, Pw, Uw, Fw, Dw) => {
          throw (0, Lw.k)("RenderTargetTexture")
        }, ww.NEAREST_SAMPLINGMODE = 1, ww.NEAREST_NEAREST_MIPLINEAR = 8, ww.BILINEAR_SAMPLINGMODE = 2, ww.LINEAR_LINEAR_MIPNEAREST = 11, ww.TRILINEAR_SAMPLINGMODE = 3, ww.LINEAR_LINEAR_MIPLINEAR = 3, ww.NEAREST_NEAREST_MIPNEAREST = 4, ww.NEAREST_LINEAR_MIPNEAREST = 5, ww.NEAREST_LINEAR_MIPLINEAR = 6, ww.NEAREST_LINEAR = 7, ww.NEAREST_NEAREST = 1, ww.LINEAR_NEAREST_MIPNEAREST = 9, ww.LINEAR_NEAREST_MIPLINEAR = 10, ww.LINEAR_LINEAR = 2, ww.LINEAR_NEAREST = 12, ww.EXPLICIT_MODE = 0, ww.SPHERICAL_MODE = 1, ww.PLANAR_MODE = 2, ww.CUBIC_MODE = 3, ww.PROJECTION_MODE = 4, ww.SKYBOX_MODE = 5, ww.INVCUBIC_MODE = 6, ww.EQUIRECTANGULAR_MODE = 7, ww.FIXED_EQUIRECTANGULAR_MODE = 8, ww.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, ww.CLAMP_ADDRESSMODE = 0, ww.WRAP_ADDRESSMODE = 1, ww.MIRROR_ADDRESSMODE = 2, ww.UseSerializedUrlIfAny = !1, ww
      })(),
      sw = !1;

    function aw() {
      sw || (sw = !0, (0, ow.e)("BABYLON.Texture", nw), Ww.c._TextureParser = nw.Parse)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);