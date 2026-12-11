export const id = 324;
export const ids = [324];
export const modules = {
  43572: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => ax,
      f: () => Gx
    });
    var Kx = Hx(41556),
      rx = Hx(41563),
      vx = Hx(41363),
      Bx = Hx(41527),
      ox = Hx(41554),
      fx = Hx(41552),
      cx = Hx(41432),
      Tx = Hx(41442),
      px = Hx(41651),
      hx = Hx(41760),
      Px = Hx(41612);

    function Zx(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Kx = Ex.width,
        rx = Ex.height;
      if (xx instanceof Float32Array) {
        let Ex = xx.byteLength / xx.BYTES_PER_ELEMENT;
        const Hx = new Uint8Array(Ex);
        for (; --Ex >= 0;) {
          let Kx = xx[Ex];
          Kx < 0 ? Kx = 0 : Kx > 1 && (Kx = 1), Hx[Ex] = 255 * Kx
        }
        xx = Hx
      }
      const vx = document.createElement("canvas");
      vx.width = Kx, vx.height = rx;
      const Bx = vx.getContext("2d");
      if (!Bx) return null;
      const ox = Bx.createImageData(Kx, rx);
      if (ox.data.set(xx), Bx.putImageData(ox, 0, 0), Hx) {
        const xx = document.createElement("canvas");
        xx.width = Kx, xx.height = rx;
        const Ex = xx.getContext("2d");
        return Ex ? (Ex.translate(0, rx), Ex.scale(1, -1), Ex.drawImage(vx, 0, 0), xx.toDataURL("image/png")) : null
      }
      return vx.toDataURL("image/png")
    }

    function jx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const Kx = xx.getInternalTexture();
      if (!Kx) return null;
      const rx = xx._readPixelsSync(Ex, Hx);
      return rx ? Zx(rx, xx.getSize(), Kx.invertY) : null
    }
    async function Yx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const Kx = xx.getInternalTexture();
      if (!Kx) return null;
      const rx = await xx.readPixels(Ex, Hx);
      return rx ? Zx(rx, xx.getSize(), Kx.invertY) : null
    }
    var Sx = Hx(41962),
      dx = Hx(41586);
    let Gx = (() => {
        var xx;
        let Ex, Hx, Zx, Gx, ux, ax, Rx, tx, Ax, bx, Qx, nx, wx, Dx = ox.b,
          Fx = [],
          Xx = [],
          qx = [],
          gx = [],
          Vx = [],
          Ix = [],
          lx = [],
          yx = [],
          Ux = [],
          kx = [],
          Mx = [],
          Jx = [],
          ex = [],
          mx = [],
          Lx = [],
          Ox = [],
          Wx = [],
          ix = [],
          zx = [],
          Nx = [],
          Cx = [],
          sx = [],
          xE = [],
          EE = [],
          HE = [];
        return xx = class extends Dx {
          static _CreateVideoTexture(Ex, Hx, Kx) {
            arguments.length > 5 && void 0 !== arguments[5] || xx.TRILINEAR_SAMPLINGMODE;
            throw (0, cx.j)("VideoTexture")
          }
          get noMipmap() {
            return this._noMipmap
          }
          get mimeType() {
            return this._mimeType
          }
          set isBlocking(xx) {
            this._isBlocking = xx
          }
          get isBlocking() {
            return this._isBlocking
          }
          get invertY() {
            return this._invertY
          }
          constructor(Ex, Hx, rx, Bx) {
            let ox, fx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xx.TRILINEAR_SAMPLINGMODE,
              cx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              px = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              hx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              Px = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              Zx = arguments.length > 9 ? arguments[9] : void 0,
              jx = arguments.length > 10 ? arguments[10] : void 0,
              Yx = arguments.length > 11 ? arguments[11] : void 0,
              dx = arguments.length > 12 ? arguments[12] : void 0,
              Gx = arguments.length > 13 ? arguments[13] : void 0;
            super(Hx), this.url = ((0, Kx.j)(this, Fx), (0, Kx.j)(this, Xx, null)), this.uOffset = ((0, Kx.j)(this, qx), (0, Kx.j)(this, gx, 0)), this.vOffset = ((0, Kx.j)(this, Vx), (0, Kx.j)(this, Ix, 0)), this.uScale = ((0, Kx.j)(this, lx), (0, Kx.j)(this, yx, 1)), this.vScale = ((0, Kx.j)(this, Ux), (0, Kx.j)(this, kx, 1)), this.uAng = ((0, Kx.j)(this, Mx), (0, Kx.j)(this, Jx, 0)), this.vAng = ((0, Kx.j)(this, ex), (0, Kx.j)(this, mx, 0)), this.wAng = ((0, Kx.j)(this, Lx), (0, Kx.j)(this, Ox, 0)), this.uRotationCenter = ((0, Kx.j)(this, Wx), (0, Kx.j)(this, ix, .5)), this.vRotationCenter = ((0, Kx.j)(this, zx), (0, Kx.j)(this, Nx, .5)), this.wRotationCenter = ((0, Kx.j)(this, Cx), (0, Kx.j)(this, sx, .5)), this.homogeneousRotationInUVTransform = ((0, Kx.j)(this, xE), (0, Kx.j)(this, EE, !1)), this.inspectableCustomProperties = ((0, Kx.j)(this, HE), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new vx.b, this._isBlocking = !0, this.name = Ex || "", this.url = Ex;
            let ux = !1,
              ax = null,
              Rx = !0;
            "object" === typeof rx && null !== rx ? (ox = rx.noMipmap ?? !1, Bx = rx.invertY ?? !Sx.d, fx = rx.samplingMode ?? xx.TRILINEAR_SAMPLINGMODE, cx = rx.onLoad ?? null, px = rx.onError ?? null, hx = rx.buffer ?? null, Px = rx.deleteBuffer ?? !1, Zx = rx.format, jx = rx.mimeType, Yx = rx.loaderOptions, dx = rx.creationFlags, ux = rx.useSRGBBuffer ?? !1, ax = rx.internalTexture ?? null, Rx = rx.gammaSpace ?? Rx, Gx = rx.forcedExtension ?? Gx) : ox = !!rx, this._gammaSpace = Rx, this._noMipmap = ox, this._invertY = void 0 === Bx ? !Sx.d : Bx, this._initialSamplingMode = fx, this._buffer = hx, this._deleteBuffer = Px, this._mimeType = jx, this._loaderOptions = Yx, this._creationFlags = dx, this._useSRGBBuffer = ux, this._forcedExtension = Gx, void 0 !== Zx && (this._format = Zx);
            const tx = this.r_(),
              Ax = this._getEngine();
            if (!Ax) return;
            Ax.onBeforeTextureInitObservable.notifyObservers(this);
            const bx = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), cx && cx(), !this.isBlocking && tx && tx.resetCachedMaterial()
              },
              Qx = (Ex, Hx) => {
                this._loadingError = !0, this._errorObject = {
                  message: Ex,
                  exception: Hx
                }, px && px(Ex, Hx), xx.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !ax) return this._delayedOnLoad = bx, void(this._delayedOnError = Qx);
            if (this._texture = ax ?? this._getFromCache(this.url, ox, fx, this._invertY, ux, this.isCube), this._texture)
              if (this._texture.isReady) Tx.c.SetImmediate((() => bx()));
              else {
                const xx = this._texture.onLoadedObservable.add(bx);
                this._texture.onErrorObservable.add((Ex => {
                  Qx(Ex.message, Ex.exception), this._texture?.onLoadedObservable.remove(xx)
                }))
              }
            else if (tx && tx.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = bx, this._delayedOnError = Qx;
            else {
              try {
                this._texture = Ax.createTexture(this.url, ox, this._invertY, tx, fx, bx, Qx, this._buffer, void 0, this._format, this._forcedExtension, jx, Yx, dx, ux)
              } catch (nx) {
                throw Qx("error loading", nx), nx
              }
              Px && (this._buffer = null)
            }
          }
          updateURL(xx) {
            let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Hx = arguments.length > 2 ? arguments[2] : void 0,
              Kx = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.r_().markAllMaterialsAsDirty(1, (xx => xx.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = xx), this.url = xx, this._buffer = Ex, this._forcedExtension = Kx, this.delayLoadState = 4;
            const rx = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              rx ? rx() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Hx && Hx()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const xx = this.r_();
            if (!xx) return;
            let Ex = this.url;
            !Ex && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (Ex = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(Ex, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? Tx.c.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = xx.bS().createTexture(Ex, this._noMipmap, this._invertY, xx, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(xx, Ex, Hx, Kx) {
            xx *= this._cachedUScale, Ex *= this._cachedVScale, xx -= this.uRotationCenter * this._cachedUScale, Ex -= this.vRotationCenter * this._cachedVScale, Hx -= this.wRotationCenter, Bx.m.TransformCoordinatesFromFloatsToRef(xx, Ex, Hx, this._rowGenerationMatrix, Kx), Kx.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, Kx.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, Kx.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * xx === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * xx, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = Bx.c.Zero(), this._rowGenerationMatrix = new Bx.c, this._t0 = Bx.m.Zero(), this._t1 = Bx.m.Zero(), this._t2 = Bx.m.Zero()), Bx.c.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (Bx.c.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, Bx.h.Matrix[0]), Bx.c.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, Bx.h.Matrix[1]), Bx.c.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, Bx.h.Matrix[2]), Bx.c.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, Bx.h.Matrix[3]), Bx.h.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Bx.h.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Bx.h.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Bx.h.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.xKx(this._t0), this._t2.xKx(this._t0), Bx.c.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const Ex = this.r_();
            if (!Ex) return this._cachedTextureMatrix;
            const Hx = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && Hx !== this._cachedIdentity3x2 && Ex.markAllMaterialsAsDirty(1, (xx => xx.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const Ex = this.r_();
            if (!Ex) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== xx.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === Ex.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = Bx.c.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = Bx.c.Zero());
            const Hx = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case xx.PLANAR_MODE:
                Bx.c.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case xx.PROJECTION_MODE: {
                Bx.c.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const xx = Ex.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = xx.updateFlag, xx.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                Bx.c.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return Hx && Ex.markAllMaterialsAsDirty(1, (xx => xx.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const Ex = {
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
            return dx.b.Clone((() => new xx(this._texture ? this._texture.url : null, this.r_(), Ex)), this)
          }
          serialize() {
            const Ex = this.name;
            xx.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const Hx = super.serialize(xx._SerializeInternalTextureUniqueId);
            if (!Hx) return null;
            if (xx.SerializeBuffers || xx.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) Hx.base64String = this._buffer, Hx.name = Hx.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const xx = this.mimeType || "image/png";
              Hx.base64String = `data:${xx};base64,${(0,Px.h)(this._buffer)}`
            } else(xx.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (Hx.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? jx(this) : Yx(this));
            return Hx.invertY = this._invertY, Hx.samplingMode = this.samplingMode, Hx._creationFlags = this._creationFlags, Hx._useSRGBBuffer = this._useSRGBBuffer, xx._SerializeInternalTextureUniqueId && (Hx.internalTextureUniqueId = this._texture?.uniqueId), Hx.internalTextureLabel = this._texture?.label, Hx.noMipmap = this._noMipmap, this.name = Ex, Hx
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(Ex, Hx, Kx) {
            if (Ex.customType) {
              const xx = px.c.Instantiate(Ex.customType).Parse(Ex, Hx, Kx);
              return Ex.samplingMode && xx.updateSamplingMode && xx._samplingMode && xx._samplingMode !== Ex.samplingMode && xx.updateSamplingMode(Ex.samplingMode), xx
            }
            if (Ex.isCube && !Ex.isRenderTarget) return xx._CubeTextureParser(Ex, Hx, Kx);
            const rx = void 0 !== Ex.internalTextureUniqueId;
            if (!Ex.name && !Ex.isRenderTarget && !rx) return null;
            let vx;
            if (rx) {
              const xx = Hx.bS().getLoadedTexturesCache();
              for (const Hx of xx)
                if (Hx.uniqueId === Ex.internalTextureUniqueId) {
                  vx = Hx;
                  break
                }
            }
            const Bx = xx => {
              if (xx && xx._texture && (xx._texture._cachedWrapU = null, xx._texture._cachedWrapV = null, xx._texture._cachedWrapR = null), Ex.samplingMode) {
                const Hx = Ex.samplingMode;
                xx && xx.samplingMode !== Hx && xx.updateSamplingMode(Hx)
              }
              if (xx && Ex.animations)
                for (let Hx = 0; Hx < Ex.animations.length; Hx++) {
                  const Kx = Ex.animations[Hx],
                    rx = (0, fx.d)("BABYLON.Animation");
                  rx && xx.animations.push(rx.Parse(Kx))
                }
              xx && xx._texture && (rx && !vx && xx._texture._setUniqueId(Ex.internalTextureUniqueId), xx._texture.label = Ex.internalTextureLabel)
            };
            return dx.b.Parse((() => {
              let rx = !0;
              if (Ex.noMipmap && (rx = !1), Ex.mirrorPlane) {
                const Kx = xx._CreateMirror(Ex.name, Ex.renderTargetSize, Hx, rx);
                return Kx._waitingRenderList = Ex.renderList, Kx.mirrorPlane = hx.b.FromArray(Ex.mirrorPlane), Bx(Kx), Kx
              }
              if (Ex.isRenderTarget && !Ex.base64String) {
                let Kx = null;
                if (Ex.isCube) {
                  if (Hx.reflectionProbes)
                    for (let xx = 0; xx < Hx.reflectionProbes.length; xx++) {
                      const Kx = Hx.reflectionProbes[xx];
                      if (Kx.name === Ex.name) return Kx.cubeTexture
                    }
                } else Kx = xx._CreateRenderTargetTexture(Ex.name, Ex.renderTargetSize, Hx, rx, Ex._creationFlags ?? 0), Kx._waitingRenderList = Ex.renderList;
                return Bx(Kx), Kx
              }
              if (Ex.isVideo) {
                const vx = xx._CreateVideoTexture(Kx + (Ex.url || Ex.name), Kx + (Ex.src || Ex.url), Hx, rx, Ex.invertY, Ex.samplingMode, Ex.settings || {});
                return Bx(vx), vx
              } {
                let ox;
                if ("string" === typeof Ex.base64String && Ex.base64String && !vx) {
                  const Kx = {
                      buffer: Ex.base64String,
                      noMipmap: !rx,
                      invertY: Ex.invertY,
                      samplingMode: Ex.samplingMode,
                      useSRGBBuffer: Ex._useSRGBBuffer ?? !1,
                      creationFlags: Ex._creationFlags ?? 0,
                      onLoad: () => {
                        Bx(ox)
                      }
                    },
                    vx = Ex.base64String,
                    fx = vx.startsWith("data:") ? vx.substring(5) : vx;
                  ox = xx.CreateFromBase64String("", fx, Hx, Kx), ox.name = Ex.name
                } else {
                  let fx;
                  fx = Ex.name && (Ex.name.indexOf("://") > 0 || Ex.name.startsWith("data:")) ? Ex.name : Kx + Ex.name, Ex.url && (Ex.url.startsWith("data:") || xx.UseSerializedUrlIfAny) && (fx = Ex.url);
                  const cx = {
                    noMipmap: !rx,
                    invertY: Ex.invertY,
                    samplingMode: Ex.samplingMode,
                    useSRGBBuffer: Ex._useSRGBBuffer ?? !1,
                    creationFlags: Ex._creationFlags ?? 0,
                    onLoad: () => {
                      Bx(ox)
                    },
                    internalTexture: vx
                  };
                  ox = new xx(fx, Hx, cx)
                }
                return ox
              }
            }), Ex, Hx)
          }
          static CreateFromBase64String(Ex, Hx, Kx, rx, vx) {
            let Bx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : xx.TRILINEAR_SAMPLINGMODE;
            return new xx("data:" + Hx, Kx, rx, vx, Bx, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, Ex, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(Ex, Hx, Kx) {
            let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              vx = arguments.length > 4 ? arguments[4] : void 0,
              Bx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              ox = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : xx.TRILINEAR_SAMPLINGMODE,
              fx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              cx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              Tx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              px = arguments.length > 10 ? arguments[10] : void 0,
              hx = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== Ex.substring(0, 5) && (Ex = "data:" + Ex), new xx(Ex, Kx, vx, Bx, ox, fx, cx, Hx, rx, Tx, void 0, void 0, px, hx)
          }
        }, (() => {
          const vx = "function" === typeof Symbol && Symbol.metadata ? Object.create(Dx[Symbol.metadata] ?? null) : void 0;
          Ex = [(0, rx.H)()], Hx = [(0, rx.H)()], Zx = [(0, rx.H)()], Gx = [(0, rx.H)()], ux = [(0, rx.H)()], ax = [(0, rx.H)()], Rx = [(0, rx.H)()], tx = [(0, rx.H)()], Ax = [(0, rx.H)()], bx = [(0, rx.H)()], Qx = [(0, rx.H)()], nx = [(0, rx.H)()], wx = [(0, rx.H)()], (0, Kx.g)(xx, null, wx, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: xx => "isBlocking" in xx,
              get: xx => xx.isBlocking
            },
            metadata: vx
          }, null, Fx), (0, Kx.g)(null, null, Ex, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: xx => "url" in xx,
              get: xx => xx.url,
              set: (xx, Ex) => {
                xx.url = Ex
              }
            },
            metadata: vx
          }, Xx, qx), (0, Kx.g)(null, null, Hx, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: xx => "uOffset" in xx,
              get: xx => xx.uOffset,
              set: (xx, Ex) => {
                xx.uOffset = Ex
              }
            },
            metadata: vx
          }, gx, Vx), (0, Kx.g)(null, null, Zx, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: xx => "vOffset" in xx,
              get: xx => xx.vOffset,
              set: (xx, Ex) => {
                xx.vOffset = Ex
              }
            },
            metadata: vx
          }, Ix, lx), (0, Kx.g)(null, null, Gx, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: xx => "uScale" in xx,
              get: xx => xx.uScale,
              set: (xx, Ex) => {
                xx.uScale = Ex
              }
            },
            metadata: vx
          }, yx, Ux), (0, Kx.g)(null, null, ux, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: xx => "vScale" in xx,
              get: xx => xx.vScale,
              set: (xx, Ex) => {
                xx.vScale = Ex
              }
            },
            metadata: vx
          }, kx, Mx), (0, Kx.g)(null, null, ax, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: xx => "uAng" in xx,
              get: xx => xx.uAng,
              set: (xx, Ex) => {
                xx.uAng = Ex
              }
            },
            metadata: vx
          }, Jx, ex), (0, Kx.g)(null, null, Rx, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: xx => "vAng" in xx,
              get: xx => xx.vAng,
              set: (xx, Ex) => {
                xx.vAng = Ex
              }
            },
            metadata: vx
          }, mx, Lx), (0, Kx.g)(null, null, tx, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: xx => "wAng" in xx,
              get: xx => xx.wAng,
              set: (xx, Ex) => {
                xx.wAng = Ex
              }
            },
            metadata: vx
          }, Ox, Wx), (0, Kx.g)(null, null, Ax, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: xx => "uRotationCenter" in xx,
              get: xx => xx.uRotationCenter,
              set: (xx, Ex) => {
                xx.uRotationCenter = Ex
              }
            },
            metadata: vx
          }, ix, zx), (0, Kx.g)(null, null, bx, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: xx => "vRotationCenter" in xx,
              get: xx => xx.vRotationCenter,
              set: (xx, Ex) => {
                xx.vRotationCenter = Ex
              }
            },
            metadata: vx
          }, Nx, Cx), (0, Kx.g)(null, null, Qx, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: xx => "wRotationCenter" in xx,
              get: xx => xx.wRotationCenter,
              set: (xx, Ex) => {
                xx.wRotationCenter = Ex
              }
            },
            metadata: vx
          }, sx, xE), (0, Kx.g)(null, null, nx, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: xx => "homogeneousRotationInUVTransform" in xx,
              get: xx => xx.homogeneousRotationInUVTransform,
              set: (xx, Ex) => {
                xx.homogeneousRotationInUVTransform = Ex
              }
            },
            metadata: vx
          }, EE, HE), vx && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: vx
          })
        })(), xx.SerializeBuffers = !0, xx.ForceSerializeBuffers = !1, xx.OnTextureLoadErrorObservable = new vx.b, xx._SerializeInternalTextureUniqueId = !1, xx._CubeTextureParser = (xx, Ex, Hx) => {
          throw (0, cx.j)("CubeTexture")
        }, xx._CreateMirror = (xx, Ex, Hx, Kx) => {
          throw (0, cx.j)("MirrorTexture")
        }, xx._CreateRenderTargetTexture = (xx, Ex, Hx, Kx, rx) => {
          throw (0, cx.j)("RenderTargetTexture")
        }, xx.NEAREST_SAMPLINGMODE = 1, xx.NEAREST_NEAREST_MIPLINEAR = 8, xx.BILINEAR_SAMPLINGMODE = 2, xx.LINEAR_LINEAR_MIPNEAREST = 11, xx.TRILINEAR_SAMPLINGMODE = 3, xx.LINEAR_LINEAR_MIPLINEAR = 3, xx.NEAREST_NEAREST_MIPNEAREST = 4, xx.NEAREST_LINEAR_MIPNEAREST = 5, xx.NEAREST_LINEAR_MIPLINEAR = 6, xx.NEAREST_LINEAR = 7, xx.NEAREST_NEAREST = 1, xx.LINEAR_NEAREST_MIPNEAREST = 9, xx.LINEAR_NEAREST_MIPLINEAR = 10, xx.LINEAR_LINEAR = 2, xx.LINEAR_NEAREST = 12, xx.EXPLICIT_MODE = 0, xx.SPHERICAL_MODE = 1, xx.PLANAR_MODE = 2, xx.CUBIC_MODE = 3, xx.PROJECTION_MODE = 4, xx.SKYBOX_MODE = 5, xx.INVCUBIC_MODE = 6, xx.EQUIRECTANGULAR_MODE = 7, xx.FIXED_EQUIRECTANGULAR_MODE = 8, xx.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, xx.CLAMP_ADDRESSMODE = 0, xx.WRAP_ADDRESSMODE = 1, xx.MIRROR_ADDRESSMODE = 2, xx.UseSerializedUrlIfAny = !1, xx
      })(),
      ux = !1;

    function ax() {
      ux || (ux = !0, (0, fx.f)("BABYLON.Texture", Gx), dx.b._TextureParser = Gx.Parse)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);