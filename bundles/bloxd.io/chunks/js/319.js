export const id = 319;
export const ids = [319];
export const modules = {
  43383: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Lr,
      h: () => pr
    });
    var mr = or(41414),
      xr = or(41421),
      Vr = or(41203),
      Zr = or(41374),
      dr = or(41405),
      Rr = or(41402),
      gr = or(41263),
      Xr = or(41274),
      nr = or(41523),
      Sr = or(41603),
      Er = or(41474);

    function Br(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const mr = Wr.width,
        xr = Wr.height;
      if (rr instanceof Float32Array) {
        let Wr = rr.byteLength / rr.BYTES_PER_ELEMENT;
        const or = new Uint8Array(Wr);
        for (; --Wr >= 0;) {
          let mr = rr[Wr];
          mr < 0 ? mr = 0 : mr > 1 && (mr = 1), or[Wr] = 255 * mr
        }
        rr = or
      }
      const Vr = document.createElement("canvas");
      Vr.width = mr, Vr.height = xr;
      const Zr = Vr.getContext("2d");
      if (!Zr) return null;
      const dr = Zr.createImageData(mr, xr);
      if (dr.data.set(rr), Zr.putImageData(dr, 0, 0), or) {
        const rr = document.createElement("canvas");
        rr.width = mr, rr.height = xr;
        const Wr = rr.getContext("2d");
        return Wr ? (Wr.translate(0, xr), Wr.scale(1, -1), Wr.drawImage(Vr, 0, 0), rr.toDataURL("image/png")) : null
      }
      return Vr.toDataURL("image/png")
    }

    function Nr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const mr = rr.getInternalTexture();
      if (!mr) return null;
      const xr = rr._readPixelsSync(Wr, or);
      return xr ? Br(xr, rr.getSize(), mr.invertY) : null
    }
    async function Ur(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const mr = rr.getInternalTexture();
      if (!mr) return null;
      const xr = await rr.readPixels(Wr, or);
      return xr ? Br(xr, rr.getSize(), mr.invertY) : null
    }
    var zr = or(41816),
      Dr = or(41440);
    let pr = (() => {
        var rr;
        let Wr, or, Br, pr, Kr, Lr, lr, Qr, Fr, ar, Cr, Ar, fr, wr = dr.b,
          Or = [],
          kr = [],
          hr = [],
          cr = [],
          br = [],
          Gr = [],
          tr = [],
          er = [],
          Ir = [],
          vr = [],
          Mr = [],
          Jr = [],
          qr = [],
          Hr = [],
          ur = [],
          Tr = [],
          Yr = [],
          sr = [],
          yr = [],
          ir = [],
          Pr = [],
          jr = [],
          rW = [],
          WW = [],
          oW = [];
        return rr = class extends wr {
          static _CreateVideoTexture(Wr, or, mr) {
            arguments.length > 5 && void 0 !== arguments[5] || rr.TRILINEAR_SAMPLINGMODE;
            throw (0, gr.j)("VideoTexture")
          }
          get noMipmap() {
            return this._noMipmap
          }
          get mimeType() {
            return this._mimeType
          }
          set isBlocking(rr) {
            this._isBlocking = rr
          }
          get isBlocking() {
            return this._isBlocking
          }
          get invertY() {
            return this._invertY
          }
          constructor(Wr, or, xr, Zr) {
            let dr, Rr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : rr.TRILINEAR_SAMPLINGMODE,
              gr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              nr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              Sr = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              Er = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              Br = arguments.length > 9 ? arguments[9] : void 0,
              Nr = arguments.length > 10 ? arguments[10] : void 0,
              Ur = arguments.length > 11 ? arguments[11] : void 0,
              Dr = arguments.length > 12 ? arguments[12] : void 0,
              pr = arguments.length > 13 ? arguments[13] : void 0;
            super(or), this.url = ((0, mr.k)(this, Or), (0, mr.k)(this, kr, null)), this.uOffset = ((0, mr.k)(this, hr), (0, mr.k)(this, cr, 0)), this.vOffset = ((0, mr.k)(this, br), (0, mr.k)(this, Gr, 0)), this.uScale = ((0, mr.k)(this, tr), (0, mr.k)(this, er, 1)), this.vScale = ((0, mr.k)(this, Ir), (0, mr.k)(this, vr, 1)), this.uAng = ((0, mr.k)(this, Mr), (0, mr.k)(this, Jr, 0)), this.vAng = ((0, mr.k)(this, qr), (0, mr.k)(this, Hr, 0)), this.wAng = ((0, mr.k)(this, ur), (0, mr.k)(this, Tr, 0)), this.uRotationCenter = ((0, mr.k)(this, Yr), (0, mr.k)(this, sr, .5)), this.vRotationCenter = ((0, mr.k)(this, yr), (0, mr.k)(this, ir, .5)), this.wRotationCenter = ((0, mr.k)(this, Pr), (0, mr.k)(this, jr, .5)), this.homogeneousRotationInUVTransform = ((0, mr.k)(this, rW), (0, mr.k)(this, WW, !1)), this.inspectableCustomProperties = ((0, mr.k)(this, oW), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new Vr.e, this._isBlocking = !0, this.name = Wr || "", this.url = Wr;
            let Kr = !1,
              Lr = null,
              lr = !0;
            "object" === typeof xr && null !== xr ? (dr = xr.noMipmap ?? !1, Zr = xr.invertY ?? !zr.c, Rr = xr.samplingMode ?? rr.TRILINEAR_SAMPLINGMODE, gr = xr.onLoad ?? null, nr = xr.onError ?? null, Sr = xr.buffer ?? null, Er = xr.deleteBuffer ?? !1, Br = xr.format, Nr = xr.mimeType, Ur = xr.loaderOptions, Dr = xr.creationFlags, Kr = xr.useSRGBBuffer ?? !1, Lr = xr.internalTexture ?? null, lr = xr.gammaSpace ?? lr, pr = xr.forcedExtension ?? pr) : dr = !!xr, this._gammaSpace = lr, this._noMipmap = dr, this._invertY = void 0 === Zr ? !zr.c : Zr, this._initialSamplingMode = Rr, this._buffer = Sr, this._deleteBuffer = Er, this._mimeType = Nr, this._loaderOptions = Ur, this._creationFlags = Dr, this._useSRGBBuffer = Kr, this._forcedExtension = pr, void 0 !== Br && (this._format = Br);
            const Qr = this.U_(),
              Fr = this._getEngine();
            if (!Fr) return;
            Fr.onBeforeTextureInitObservable.notifyObservers(this);
            const ar = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), gr && gr(), !this.isBlocking && Qr && Qr.resetCachedMaterial()
              },
              Cr = (Wr, or) => {
                this._loadingError = !0, this._errorObject = {
                  message: Wr,
                  exception: or
                }, nr && nr(Wr, or), rr.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !Lr) return this._delayedOnLoad = ar, void(this._delayedOnError = Cr);
            if (this._texture = Lr ?? this._getFromCache(this.url, dr, Rr, this._invertY, Kr, this.isCube), this._texture)
              if (this._texture.isReady) Xr.c.SetImmediate((() => ar()));
              else {
                const rr = this._texture.onLoadedObservable.add(ar);
                this._texture.onErrorObservable.add((Wr => {
                  Cr(Wr.message, Wr.exception), this._texture?.onLoadedObservable.remove(rr)
                }))
              }
            else if (Qr && Qr.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = ar, this._delayedOnError = Cr;
            else {
              try {
                this._texture = Fr.createTexture(this.url, dr, this._invertY, Qr, Rr, ar, Cr, this._buffer, void 0, this._format, this._forcedExtension, Nr, Ur, Dr, Kr)
              } catch (Ar) {
                throw Cr("error loading", Ar), Ar
              }
              Er && (this._buffer = null)
            }
          }
          updateURL(rr) {
            let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              or = arguments.length > 2 ? arguments[2] : void 0,
              mr = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.U_().markAllMaterialsAsDirty(1, (rr => rr.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = rr), this.url = rr, this._buffer = Wr, this._forcedExtension = mr, this.delayLoadState = 4;
            const xr = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              xr ? xr() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), or && or()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const rr = this.U_();
            if (!rr) return;
            let Wr = this.url;
            !Wr && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (Wr = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(Wr, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? Xr.c.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = rr.pD().createTexture(Wr, this._noMipmap, this._invertY, rr, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(rr, Wr, or, mr) {
            rr *= this._cachedUScale, Wr *= this._cachedVScale, rr -= this.uRotationCenter * this._cachedUScale, Wr -= this.vRotationCenter * this._cachedVScale, or -= this.wRotationCenter, Zr.j.TransformCoordinatesFromFloatsToRef(rr, Wr, or, this._rowGenerationMatrix, mr), mr.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, mr.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, mr.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * rr === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * rr, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = Zr.b.Zero(), this._rowGenerationMatrix = new Zr.b, this._t0 = Zr.j.Zero(), this._t1 = Zr.j.Zero(), this._t2 = Zr.j.Zero()), Zr.b.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (Zr.b.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, Zr.h.Matrix[0]), Zr.b.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, Zr.h.Matrix[1]), Zr.b.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, Zr.h.Matrix[2]), Zr.b.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, Zr.h.Matrix[3]), Zr.h.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Zr.h.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Zr.h.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Zr.h.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.Imr(this._t0), this._t2.Imr(this._t0), Zr.b.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const Wr = this.U_();
            if (!Wr) return this._cachedTextureMatrix;
            const or = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && or !== this._cachedIdentity3x2 && Wr.markAllMaterialsAsDirty(1, (rr => rr.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const Wr = this.U_();
            if (!Wr) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== rr.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === Wr.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = Zr.b.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = Zr.b.Zero());
            const or = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case rr.PLANAR_MODE:
                Zr.b.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case rr.PROJECTION_MODE: {
                Zr.b.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const rr = Wr.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = rr.updateFlag, rr.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                Zr.b.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return or && Wr.markAllMaterialsAsDirty(1, (rr => rr.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const Wr = {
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
            return Dr.c.Clone((() => new rr(this._texture ? this._texture.url : null, this.U_(), Wr)), this)
          }
          serialize() {
            const Wr = this.name;
            rr.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const or = super.serialize(rr._SerializeInternalTextureUniqueId);
            if (!or) return null;
            if (rr.SerializeBuffers || rr.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) or.base64String = this._buffer, or.name = or.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const rr = this.mimeType || "image/png";
              or.base64String = `data:${rr};base64,${(0,Er.g)(this._buffer)}`
            } else(rr.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (or.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? Nr(this) : Ur(this));
            return or.invertY = this._invertY, or.samplingMode = this.samplingMode, or._creationFlags = this._creationFlags, or._useSRGBBuffer = this._useSRGBBuffer, rr._SerializeInternalTextureUniqueId && (or.internalTextureUniqueId = this._texture?.uniqueId), or.internalTextureLabel = this._texture?.label, or.noMipmap = this._noMipmap, this.name = Wr, or
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(Wr, or, mr) {
            if (Wr.customType) {
              const rr = nr.e.Instantiate(Wr.customType).Parse(Wr, or, mr);
              return Wr.samplingMode && rr.updateSamplingMode && rr._samplingMode && rr._samplingMode !== Wr.samplingMode && rr.updateSamplingMode(Wr.samplingMode), rr
            }
            if (Wr.isCube && !Wr.isRenderTarget) return rr._CubeTextureParser(Wr, or, mr);
            const xr = void 0 !== Wr.internalTextureUniqueId;
            if (!Wr.name && !Wr.isRenderTarget && !xr) return null;
            let Vr;
            if (xr) {
              const rr = or.pD().getLoadedTexturesCache();
              for (const or of rr)
                if (or.uniqueId === Wr.internalTextureUniqueId) {
                  Vr = or;
                  break
                }
            }
            const Zr = rr => {
              if (rr && rr._texture && (rr._texture._cachedWrapU = null, rr._texture._cachedWrapV = null, rr._texture._cachedWrapR = null), Wr.samplingMode) {
                const or = Wr.samplingMode;
                rr && rr.samplingMode !== or && rr.updateSamplingMode(or)
              }
              if (rr && Wr.animations)
                for (let or = 0; or < Wr.animations.length; or++) {
                  const mr = Wr.animations[or],
                    xr = (0, Rr.d)("BABYLON.Animation");
                  xr && rr.animations.push(xr.Parse(mr))
                }
              rr && rr._texture && (xr && !Vr && rr._texture._setUniqueId(Wr.internalTextureUniqueId), rr._texture.label = Wr.internalTextureLabel)
            };
            return Dr.c.Parse((() => {
              let xr = !0;
              if (Wr.noMipmap && (xr = !1), Wr.mirrorPlane) {
                const mr = rr._CreateMirror(Wr.name, Wr.renderTargetSize, or, xr);
                return mr._waitingRenderList = Wr.renderList, mr.mirrorPlane = Sr.b.FromArray(Wr.mirrorPlane), Zr(mr), mr
              }
              if (Wr.isRenderTarget && !Wr.base64String) {
                let mr = null;
                if (Wr.isCube) {
                  if (or.reflectionProbes)
                    for (let rr = 0; rr < or.reflectionProbes.length; rr++) {
                      const mr = or.reflectionProbes[rr];
                      if (mr.name === Wr.name) return mr.cubeTexture
                    }
                } else mr = rr._CreateRenderTargetTexture(Wr.name, Wr.renderTargetSize, or, xr, Wr._creationFlags ?? 0), mr._waitingRenderList = Wr.renderList;
                return Zr(mr), mr
              }
              if (Wr.isVideo) {
                const Vr = rr._CreateVideoTexture(mr + (Wr.url || Wr.name), mr + (Wr.src || Wr.url), or, xr, Wr.invertY, Wr.samplingMode, Wr.settings || {});
                return Zr(Vr), Vr
              } {
                let dr;
                if ("string" === typeof Wr.base64String && Wr.base64String && !Vr) {
                  const mr = {
                      buffer: Wr.base64String,
                      noMipmap: !xr,
                      invertY: Wr.invertY,
                      samplingMode: Wr.samplingMode,
                      useSRGBBuffer: Wr._useSRGBBuffer ?? !1,
                      creationFlags: Wr._creationFlags ?? 0,
                      onLoad: () => {
                        Zr(dr)
                      }
                    },
                    Vr = Wr.base64String,
                    Rr = Vr.startsWith("data:") ? Vr.substring(5) : Vr;
                  dr = rr.CreateFromBase64String("", Rr, or, mr), dr.name = Wr.name
                } else {
                  let Rr;
                  Rr = Wr.name && (Wr.name.indexOf("://") > 0 || Wr.name.startsWith("data:")) ? Wr.name : mr + Wr.name, Wr.url && (Wr.url.startsWith("data:") || rr.UseSerializedUrlIfAny) && (Rr = Wr.url);
                  const gr = {
                    noMipmap: !xr,
                    invertY: Wr.invertY,
                    samplingMode: Wr.samplingMode,
                    useSRGBBuffer: Wr._useSRGBBuffer ?? !1,
                    creationFlags: Wr._creationFlags ?? 0,
                    onLoad: () => {
                      Zr(dr)
                    },
                    internalTexture: Vr
                  };
                  dr = new rr(Rr, or, gr)
                }
                return dr
              }
            }), Wr, or)
          }
          static CreateFromBase64String(Wr, or, mr, xr, Vr) {
            let Zr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : rr.TRILINEAR_SAMPLINGMODE;
            return new rr("data:" + or, mr, xr, Vr, Zr, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, Wr, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(Wr, or, mr) {
            let xr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Vr = arguments.length > 4 ? arguments[4] : void 0,
              Zr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              dr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : rr.TRILINEAR_SAMPLINGMODE,
              Rr = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              gr = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              Xr = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              nr = arguments.length > 10 ? arguments[10] : void 0,
              Sr = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== Wr.substring(0, 5) && (Wr = "data:" + Wr), new rr(Wr, mr, Vr, Zr, dr, Rr, gr, or, xr, Xr, void 0, void 0, nr, Sr)
          }
        }, (() => {
          const Vr = "function" === typeof Symbol && Symbol.metadata ? Object.create(wr[Symbol.metadata] ?? null) : void 0;
          Wr = [(0, xr.G)()], or = [(0, xr.G)()], Br = [(0, xr.G)()], pr = [(0, xr.G)()], Kr = [(0, xr.G)()], Lr = [(0, xr.G)()], lr = [(0, xr.G)()], Qr = [(0, xr.G)()], Fr = [(0, xr.G)()], ar = [(0, xr.G)()], Cr = [(0, xr.G)()], Ar = [(0, xr.G)()], fr = [(0, xr.G)()], (0, mr.g)(rr, null, fr, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: rr => "isBlocking" in rr,
              get: rr => rr.isBlocking
            },
            metadata: Vr
          }, null, Or), (0, mr.g)(null, null, Wr, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: rr => "url" in rr,
              get: rr => rr.url,
              set: (rr, Wr) => {
                rr.url = Wr
              }
            },
            metadata: Vr
          }, kr, hr), (0, mr.g)(null, null, or, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: rr => "uOffset" in rr,
              get: rr => rr.uOffset,
              set: (rr, Wr) => {
                rr.uOffset = Wr
              }
            },
            metadata: Vr
          }, cr, br), (0, mr.g)(null, null, Br, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: rr => "vOffset" in rr,
              get: rr => rr.vOffset,
              set: (rr, Wr) => {
                rr.vOffset = Wr
              }
            },
            metadata: Vr
          }, Gr, tr), (0, mr.g)(null, null, pr, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: rr => "uScale" in rr,
              get: rr => rr.uScale,
              set: (rr, Wr) => {
                rr.uScale = Wr
              }
            },
            metadata: Vr
          }, er, Ir), (0, mr.g)(null, null, Kr, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: rr => "vScale" in rr,
              get: rr => rr.vScale,
              set: (rr, Wr) => {
                rr.vScale = Wr
              }
            },
            metadata: Vr
          }, vr, Mr), (0, mr.g)(null, null, Lr, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: rr => "uAng" in rr,
              get: rr => rr.uAng,
              set: (rr, Wr) => {
                rr.uAng = Wr
              }
            },
            metadata: Vr
          }, Jr, qr), (0, mr.g)(null, null, lr, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: rr => "vAng" in rr,
              get: rr => rr.vAng,
              set: (rr, Wr) => {
                rr.vAng = Wr
              }
            },
            metadata: Vr
          }, Hr, ur), (0, mr.g)(null, null, Qr, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: rr => "wAng" in rr,
              get: rr => rr.wAng,
              set: (rr, Wr) => {
                rr.wAng = Wr
              }
            },
            metadata: Vr
          }, Tr, Yr), (0, mr.g)(null, null, Fr, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: rr => "uRotationCenter" in rr,
              get: rr => rr.uRotationCenter,
              set: (rr, Wr) => {
                rr.uRotationCenter = Wr
              }
            },
            metadata: Vr
          }, sr, yr), (0, mr.g)(null, null, ar, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: rr => "vRotationCenter" in rr,
              get: rr => rr.vRotationCenter,
              set: (rr, Wr) => {
                rr.vRotationCenter = Wr
              }
            },
            metadata: Vr
          }, ir, Pr), (0, mr.g)(null, null, Cr, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: rr => "wRotationCenter" in rr,
              get: rr => rr.wRotationCenter,
              set: (rr, Wr) => {
                rr.wRotationCenter = Wr
              }
            },
            metadata: Vr
          }, jr, rW), (0, mr.g)(null, null, Ar, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: rr => "homogeneousRotationInUVTransform" in rr,
              get: rr => rr.homogeneousRotationInUVTransform,
              set: (rr, Wr) => {
                rr.homogeneousRotationInUVTransform = Wr
              }
            },
            metadata: Vr
          }, WW, oW), Vr && Object.defineProperty(rr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Vr
          })
        })(), rr.SerializeBuffers = !0, rr.ForceSerializeBuffers = !1, rr.OnTextureLoadErrorObservable = new Vr.e, rr._SerializeInternalTextureUniqueId = !1, rr._CubeTextureParser = (rr, Wr, or) => {
          throw (0, gr.j)("CubeTexture")
        }, rr._CreateMirror = (rr, Wr, or, mr) => {
          throw (0, gr.j)("MirrorTexture")
        }, rr._CreateRenderTargetTexture = (rr, Wr, or, mr, xr) => {
          throw (0, gr.j)("RenderTargetTexture")
        }, rr.NEAREST_SAMPLINGMODE = 1, rr.NEAREST_NEAREST_MIPLINEAR = 8, rr.BILINEAR_SAMPLINGMODE = 2, rr.LINEAR_LINEAR_MIPNEAREST = 11, rr.TRILINEAR_SAMPLINGMODE = 3, rr.LINEAR_LINEAR_MIPLINEAR = 3, rr.NEAREST_NEAREST_MIPNEAREST = 4, rr.NEAREST_LINEAR_MIPNEAREST = 5, rr.NEAREST_LINEAR_MIPLINEAR = 6, rr.NEAREST_LINEAR = 7, rr.NEAREST_NEAREST = 1, rr.LINEAR_NEAREST_MIPNEAREST = 9, rr.LINEAR_NEAREST_MIPLINEAR = 10, rr.LINEAR_LINEAR = 2, rr.LINEAR_NEAREST = 12, rr.EXPLICIT_MODE = 0, rr.SPHERICAL_MODE = 1, rr.PLANAR_MODE = 2, rr.CUBIC_MODE = 3, rr.PROJECTION_MODE = 4, rr.SKYBOX_MODE = 5, rr.INVCUBIC_MODE = 6, rr.EQUIRECTANGULAR_MODE = 7, rr.FIXED_EQUIRECTANGULAR_MODE = 8, rr.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, rr.CLAMP_ADDRESSMODE = 0, rr.WRAP_ADDRESSMODE = 1, rr.MIRROR_ADDRESSMODE = 2, rr.UseSerializedUrlIfAny = !1, rr
      })(),
      Kr = !1;

    function Lr() {
      Kr || (Kr = !0, (0, Rr.f)("BABYLON.Texture", pr), Dr.c._TextureParser = pr.Parse)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);