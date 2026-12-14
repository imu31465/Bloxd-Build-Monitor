export const id = 344;
export const ids = [344];
export const modules = {
  44493: (pp, op, gp) => {
    gp.d(op, {
      b: () => vp,
      d: () => dp
    });
    var Zp = gp(42356),
      Tp = gp(42358),
      zp = gp(42143),
      Op = gp(42311),
      Dp = gp(42350),
      ap = gp(42347),
      Bp = gp(42190),
      Ip = gp(42197),
      lp = gp(42442),
      bp = gp(42544),
      jp = gp(42413);

    function qp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Zp = op.width,
        Tp = op.height;
      if (pp instanceof Float32Array) {
        let op = pp.byteLength / pp.BYTES_PER_ELEMENT;
        const gp = new Uint8Array(op);
        for (; --op >= 0;) {
          let Zp = pp[op];
          Zp < 0 ? Zp = 0 : Zp > 1 && (Zp = 1), gp[op] = 255 * Zp
        }
        pp = gp
      }
      const zp = document.createElement("canvas");
      zp.width = Zp, zp.height = Tp;
      const Op = zp.getContext("2d");
      if (!Op) return null;
      const Dp = Op.createImageData(Zp, Tp);
      if (Dp.data.set(pp), Op.putImageData(Dp, 0, 0), gp) {
        const pp = document.createElement("canvas");
        pp.width = Zp, pp.height = Tp;
        const op = pp.getContext("2d");
        return op ? (op.translate(0, Tp), op.scale(1, -1), op.drawImage(zp, 0, 0), pp.toDataURL("image/png")) : null
      }
      return zp.toDataURL("image/png")
    }

    function Cp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const Zp = pp.getInternalTexture();
      if (!Zp) return null;
      const Tp = pp._readPixelsSync(op, gp);
      return Tp ? qp(Tp, pp.getSize(), Zp.invertY) : null
    }
    async function ip(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const Zp = pp.getInternalTexture();
      if (!Zp) return null;
      const Tp = await pp.readPixels(op, gp);
      return Tp ? qp(Tp, pp.getSize(), Zp.invertY) : null
    }
    var Up = gp(42784),
      rp = gp(42378);
    let dp = (() => {
        var pp;
        let op, gp, qp, dp, Vp, vp, Sp, Rp, Fp, Ap, yp, sp, Jp, Lp = Dp.c,
          kp = [],
          Mp = [],
          np = [],
          Xp = [],
          mp = [],
          Wp = [],
          cp = [],
          Gp = [],
          wp = [],
          Pp = [],
          Hp = [],
          Yp = [],
          xp = [],
          Qp = [],
          Ep = [],
          hp = [],
          tp = [],
          ep = [],
          fp = [],
          Kp = [],
          Np = [],
          po = [],
          oo = [],
          go = [],
          Zo = [];
        return pp = class extends Lp {
          static _CreateVideoTexture(op, gp, Zp) {
            arguments.length > 5 && void 0 !== arguments[5] || pp.TRILINEAR_SAMPLINGMODE;
            throw (0, Bp.h)("VideoTexture")
          }
          get noMipmap() {
            return this._noMipmap
          }
          get mimeType() {
            return this._mimeType
          }
          set isBlocking(pp) {
            this._isBlocking = pp
          }
          get isBlocking() {
            return this._isBlocking
          }
          get invertY() {
            return this._invertY
          }
          constructor(op, gp, Tp, Op) {
            let Dp, ap = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : pp.TRILINEAR_SAMPLINGMODE,
              Bp = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              lp = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              bp = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              jp = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              qp = arguments.length > 9 ? arguments[9] : void 0,
              Cp = arguments.length > 10 ? arguments[10] : void 0,
              ip = arguments.length > 11 ? arguments[11] : void 0,
              rp = arguments.length > 12 ? arguments[12] : void 0,
              dp = arguments.length > 13 ? arguments[13] : void 0;
            super(gp), this.url = ((0, Zp.n)(this, kp), (0, Zp.n)(this, Mp, null)), this.uOffset = ((0, Zp.n)(this, np), (0, Zp.n)(this, Xp, 0)), this.vOffset = ((0, Zp.n)(this, mp), (0, Zp.n)(this, Wp, 0)), this.uScale = ((0, Zp.n)(this, cp), (0, Zp.n)(this, Gp, 1)), this.vScale = ((0, Zp.n)(this, wp), (0, Zp.n)(this, Pp, 1)), this.uAng = ((0, Zp.n)(this, Hp), (0, Zp.n)(this, Yp, 0)), this.vAng = ((0, Zp.n)(this, xp), (0, Zp.n)(this, Qp, 0)), this.wAng = ((0, Zp.n)(this, Ep), (0, Zp.n)(this, hp, 0)), this.uRotationCenter = ((0, Zp.n)(this, tp), (0, Zp.n)(this, ep, .5)), this.vRotationCenter = ((0, Zp.n)(this, fp), (0, Zp.n)(this, Kp, .5)), this.wRotationCenter = ((0, Zp.n)(this, Np), (0, Zp.n)(this, po, .5)), this.homogeneousRotationInUVTransform = ((0, Zp.n)(this, oo), (0, Zp.n)(this, go, !1)), this.inspectableCustomProperties = ((0, Zp.n)(this, Zo), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new zp.d, this._isBlocking = !0, this.name = op || "", this.url = op;
            let Vp = !1,
              vp = null,
              Sp = !0;
            "object" === typeof Tp && null !== Tp ? (Dp = Tp.noMipmap ?? !1, Op = Tp.invertY ?? !Up.b, ap = Tp.samplingMode ?? pp.TRILINEAR_SAMPLINGMODE, Bp = Tp.onLoad ?? null, lp = Tp.onError ?? null, bp = Tp.buffer ?? null, jp = Tp.deleteBuffer ?? !1, qp = Tp.format, Cp = Tp.mimeType, ip = Tp.loaderOptions, rp = Tp.creationFlags, Vp = Tp.useSRGBBuffer ?? !1, vp = Tp.internalTexture ?? null, Sp = Tp.gammaSpace ?? Sp, dp = Tp.forcedExtension ?? dp) : Dp = !!Tp, this._gammaSpace = Sp, this._noMipmap = Dp, this._invertY = void 0 === Op ? !Up.b : Op, this._initialSamplingMode = ap, this._buffer = bp, this._deleteBuffer = jp, this._mimeType = Cp, this._loaderOptions = ip, this._creationFlags = rp, this._useSRGBBuffer = Vp, this._forcedExtension = dp, void 0 !== qp && (this._format = qp);
            const Rp = this.rK(),
              Fp = this._getEngine();
            if (!Fp) return;
            Fp.onBeforeTextureInitObservable.notifyObservers(this);
            const Ap = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Bp && Bp(), !this.isBlocking && Rp && Rp.resetCachedMaterial()
              },
              yp = (op, gp) => {
                this._loadingError = !0, this._errorObject = {
                  message: op,
                  exception: gp
                }, lp && lp(op, gp), pp.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !vp) return this._delayedOnLoad = Ap, void(this._delayedOnError = yp);
            if (this._texture = vp ?? this._getFromCache(this.url, Dp, ap, this._invertY, Vp, this.isCube), this._texture)
              if (this._texture.isReady) Ip.d.SetImmediate((() => Ap()));
              else {
                const pp = this._texture.onLoadedObservable.add(Ap);
                this._texture.onErrorObservable.add((op => {
                  yp(op.message, op.exception), this._texture?.onLoadedObservable.remove(pp)
                }))
              }
            else if (Rp && Rp.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = Ap, this._delayedOnError = yp;
            else {
              try {
                this._texture = Fp.createTexture(this.url, Dp, this._invertY, Rp, ap, Ap, yp, this._buffer, void 0, this._format, this._forcedExtension, Cp, ip, rp, Vp)
              } catch (sp) {
                throw yp("error loading", sp), sp
              }
              jp && (this._buffer = null)
            }
          }
          updateURL(pp) {
            let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              gp = arguments.length > 2 ? arguments[2] : void 0,
              Zp = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.rK().markAllMaterialsAsDirty(1, (pp => pp.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = pp), this.url = pp, this._buffer = op, this._forcedExtension = Zp, this.delayLoadState = 4;
            const Tp = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              Tp ? Tp() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), gp && gp()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const pp = this.rK();
            if (!pp) return;
            let op = this.url;
            !op && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (op = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(op, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? Ip.d.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = pp.kU().createTexture(op, this._noMipmap, this._invertY, pp, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(pp, op, gp, Zp) {
            pp *= this._cachedUScale, op *= this._cachedVScale, pp -= this.uRotationCenter * this._cachedUScale, op -= this.vRotationCenter * this._cachedVScale, gp -= this.wRotationCenter, Op.r.TransformCoordinatesFromFloatsToRef(pp, op, gp, this._rowGenerationMatrix, Zp), Zp.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, Zp.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, Zp.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * pp === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * pp, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = Op.c.Zero(), this._rowGenerationMatrix = new Op.c, this._t0 = Op.r.Zero(), this._t1 = Op.r.Zero(), this._t2 = Op.r.Zero()), Op.c.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (Op.c.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, Op.l.Matrix[0]), Op.c.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, Op.l.Matrix[1]), Op.c.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, Op.l.Matrix[2]), Op.c.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, Op.l.Matrix[3]), Op.l.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Op.l.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Op.l.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Op.l.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.Ngp(this._t0), this._t2.Ngp(this._t0), Op.c.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const op = this.rK();
            if (!op) return this._cachedTextureMatrix;
            const gp = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && gp !== this._cachedIdentity3x2 && op.markAllMaterialsAsDirty(1, (pp => pp.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const op = this.rK();
            if (!op) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== pp.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === op.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = Op.c.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = Op.c.Zero());
            const gp = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case pp.PLANAR_MODE:
                Op.c.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case pp.PROJECTION_MODE: {
                Op.c.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const pp = op.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = pp.updateFlag, pp.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                Op.c.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return gp && op.markAllMaterialsAsDirty(1, (pp => pp.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const op = {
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
            return rp.d.Clone((() => new pp(this._texture ? this._texture.url : null, this.rK(), op)), this)
          }
          serialize() {
            const op = this.name;
            pp.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const gp = super.serialize(pp._SerializeInternalTextureUniqueId);
            if (!gp) return null;
            if (pp.SerializeBuffers || pp.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) gp.base64String = this._buffer, gp.name = gp.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const pp = this.mimeType || "image/png";
              gp.base64String = `data:${pp};base64,${(0,jp.h)(this._buffer)}`
            } else(pp.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (gp.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? Cp(this) : ip(this));
            return gp.invertY = this._invertY, gp.samplingMode = this.samplingMode, gp._creationFlags = this._creationFlags, gp._useSRGBBuffer = this._useSRGBBuffer, pp._SerializeInternalTextureUniqueId && (gp.internalTextureUniqueId = this._texture?.uniqueId), gp.internalTextureLabel = this._texture?.label, gp.noMipmap = this._noMipmap, this.name = op, gp
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(op, gp, Zp) {
            if (op.customType) {
              const pp = lp.b.Instantiate(op.customType).Parse(op, gp, Zp);
              return op.samplingMode && pp.updateSamplingMode && pp._samplingMode && pp._samplingMode !== op.samplingMode && pp.updateSamplingMode(op.samplingMode), pp
            }
            if (op.isCube && !op.isRenderTarget) return pp._CubeTextureParser(op, gp, Zp);
            const Tp = void 0 !== op.internalTextureUniqueId;
            if (!op.name && !op.isRenderTarget && !Tp) return null;
            let zp;
            if (Tp) {
              const pp = gp.kU().getLoadedTexturesCache();
              for (const gp of pp)
                if (gp.uniqueId === op.internalTextureUniqueId) {
                  zp = gp;
                  break
                }
            }
            const Op = pp => {
              if (pp && pp._texture && (pp._texture._cachedWrapU = null, pp._texture._cachedWrapV = null, pp._texture._cachedWrapR = null), op.samplingMode) {
                const gp = op.samplingMode;
                pp && pp.samplingMode !== gp && pp.updateSamplingMode(gp)
              }
              if (pp && op.animations)
                for (let gp = 0; gp < op.animations.length; gp++) {
                  const Zp = op.animations[gp],
                    Tp = (0, ap.e)("BABYLON.Animation");
                  Tp && pp.animations.push(Tp.Parse(Zp))
                }
              pp && pp._texture && (Tp && !zp && pp._texture._setUniqueId(op.internalTextureUniqueId), pp._texture.label = op.internalTextureLabel)
            };
            return rp.d.Parse((() => {
              let Tp = !0;
              if (op.noMipmap && (Tp = !1), op.mirrorPlane) {
                const Zp = pp._CreateMirror(op.name, op.renderTargetSize, gp, Tp);
                return Zp._waitingRenderList = op.renderList, Zp.mirrorPlane = bp.b.FromArray(op.mirrorPlane), Op(Zp), Zp
              }
              if (op.isRenderTarget && !op.base64String) {
                let Zp = null;
                if (op.isCube) {
                  if (gp.reflectionProbes)
                    for (let pp = 0; pp < gp.reflectionProbes.length; pp++) {
                      const Zp = gp.reflectionProbes[pp];
                      if (Zp.name === op.name) return Zp.cubeTexture
                    }
                } else Zp = pp._CreateRenderTargetTexture(op.name, op.renderTargetSize, gp, Tp, op._creationFlags ?? 0), Zp._waitingRenderList = op.renderList;
                return Op(Zp), Zp
              }
              if (op.isVideo) {
                const zp = pp._CreateVideoTexture(Zp + (op.url || op.name), Zp + (op.src || op.url), gp, Tp, op.invertY, op.samplingMode, op.settings || {});
                return Op(zp), zp
              } {
                let Dp;
                if ("string" === typeof op.base64String && op.base64String && !zp) {
                  const Zp = {
                      buffer: op.base64String,
                      noMipmap: !Tp,
                      invertY: op.invertY,
                      samplingMode: op.samplingMode,
                      useSRGBBuffer: op._useSRGBBuffer ?? !1,
                      creationFlags: op._creationFlags ?? 0,
                      onLoad: () => {
                        Op(Dp)
                      }
                    },
                    zp = op.base64String,
                    ap = zp.startsWith("data:") ? zp.substring(5) : zp;
                  Dp = pp.CreateFromBase64String("", ap, gp, Zp), Dp.name = op.name
                } else {
                  let ap;
                  ap = op.name && (op.name.indexOf("://") > 0 || op.name.startsWith("data:")) ? op.name : Zp + op.name, op.url && (op.url.startsWith("data:") || pp.UseSerializedUrlIfAny) && (ap = op.url);
                  const Bp = {
                    noMipmap: !Tp,
                    invertY: op.invertY,
                    samplingMode: op.samplingMode,
                    useSRGBBuffer: op._useSRGBBuffer ?? !1,
                    creationFlags: op._creationFlags ?? 0,
                    onLoad: () => {
                      Op(Dp)
                    },
                    internalTexture: zp
                  };
                  Dp = new pp(ap, gp, Bp)
                }
                return Dp
              }
            }), op, gp)
          }
          static CreateFromBase64String(op, gp, Zp, Tp, zp) {
            let Op = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : pp.TRILINEAR_SAMPLINGMODE;
            return new pp("data:" + gp, Zp, Tp, zp, Op, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, op, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(op, gp, Zp) {
            let Tp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              zp = arguments.length > 4 ? arguments[4] : void 0,
              Op = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              Dp = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : pp.TRILINEAR_SAMPLINGMODE,
              ap = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              Bp = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              Ip = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              lp = arguments.length > 10 ? arguments[10] : void 0,
              bp = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== op.substring(0, 5) && (op = "data:" + op), new pp(op, Zp, zp, Op, Dp, ap, Bp, gp, Tp, Ip, void 0, void 0, lp, bp)
          }
        }, (() => {
          const zp = "function" === typeof Symbol && Symbol.metadata ? Object.create(Lp[Symbol.metadata] ?? null) : void 0;
          op = [(0, Tp.J)()], gp = [(0, Tp.J)()], qp = [(0, Tp.J)()], dp = [(0, Tp.J)()], Vp = [(0, Tp.J)()], vp = [(0, Tp.J)()], Sp = [(0, Tp.J)()], Rp = [(0, Tp.J)()], Fp = [(0, Tp.J)()], Ap = [(0, Tp.J)()], yp = [(0, Tp.J)()], sp = [(0, Tp.J)()], Jp = [(0, Tp.J)()], (0, Zp.j)(pp, null, Jp, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: pp => "isBlocking" in pp,
              get: pp => pp.isBlocking
            },
            metadata: zp
          }, null, kp), (0, Zp.j)(null, null, op, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: pp => "url" in pp,
              get: pp => pp.url,
              set: (pp, op) => {
                pp.url = op
              }
            },
            metadata: zp
          }, Mp, np), (0, Zp.j)(null, null, gp, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: pp => "uOffset" in pp,
              get: pp => pp.uOffset,
              set: (pp, op) => {
                pp.uOffset = op
              }
            },
            metadata: zp
          }, Xp, mp), (0, Zp.j)(null, null, qp, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: pp => "vOffset" in pp,
              get: pp => pp.vOffset,
              set: (pp, op) => {
                pp.vOffset = op
              }
            },
            metadata: zp
          }, Wp, cp), (0, Zp.j)(null, null, dp, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: pp => "uScale" in pp,
              get: pp => pp.uScale,
              set: (pp, op) => {
                pp.uScale = op
              }
            },
            metadata: zp
          }, Gp, wp), (0, Zp.j)(null, null, Vp, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: pp => "vScale" in pp,
              get: pp => pp.vScale,
              set: (pp, op) => {
                pp.vScale = op
              }
            },
            metadata: zp
          }, Pp, Hp), (0, Zp.j)(null, null, vp, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: pp => "uAng" in pp,
              get: pp => pp.uAng,
              set: (pp, op) => {
                pp.uAng = op
              }
            },
            metadata: zp
          }, Yp, xp), (0, Zp.j)(null, null, Sp, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: pp => "vAng" in pp,
              get: pp => pp.vAng,
              set: (pp, op) => {
                pp.vAng = op
              }
            },
            metadata: zp
          }, Qp, Ep), (0, Zp.j)(null, null, Rp, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: pp => "wAng" in pp,
              get: pp => pp.wAng,
              set: (pp, op) => {
                pp.wAng = op
              }
            },
            metadata: zp
          }, hp, tp), (0, Zp.j)(null, null, Fp, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: pp => "uRotationCenter" in pp,
              get: pp => pp.uRotationCenter,
              set: (pp, op) => {
                pp.uRotationCenter = op
              }
            },
            metadata: zp
          }, ep, fp), (0, Zp.j)(null, null, Ap, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: pp => "vRotationCenter" in pp,
              get: pp => pp.vRotationCenter,
              set: (pp, op) => {
                pp.vRotationCenter = op
              }
            },
            metadata: zp
          }, Kp, Np), (0, Zp.j)(null, null, yp, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: pp => "wRotationCenter" in pp,
              get: pp => pp.wRotationCenter,
              set: (pp, op) => {
                pp.wRotationCenter = op
              }
            },
            metadata: zp
          }, po, oo), (0, Zp.j)(null, null, sp, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: pp => "homogeneousRotationInUVTransform" in pp,
              get: pp => pp.homogeneousRotationInUVTransform,
              set: (pp, op) => {
                pp.homogeneousRotationInUVTransform = op
              }
            },
            metadata: zp
          }, go, Zo), zp && Object.defineProperty(pp, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: zp
          })
        })(), pp.SerializeBuffers = !0, pp.ForceSerializeBuffers = !1, pp.OnTextureLoadErrorObservable = new zp.d, pp._SerializeInternalTextureUniqueId = !1, pp._CubeTextureParser = (pp, op, gp) => {
          throw (0, Bp.h)("CubeTexture")
        }, pp._CreateMirror = (pp, op, gp, Zp) => {
          throw (0, Bp.h)("MirrorTexture")
        }, pp._CreateRenderTargetTexture = (pp, op, gp, Zp, Tp) => {
          throw (0, Bp.h)("RenderTargetTexture")
        }, pp.NEAREST_SAMPLINGMODE = 1, pp.NEAREST_NEAREST_MIPLINEAR = 8, pp.BILINEAR_SAMPLINGMODE = 2, pp.LINEAR_LINEAR_MIPNEAREST = 11, pp.TRILINEAR_SAMPLINGMODE = 3, pp.LINEAR_LINEAR_MIPLINEAR = 3, pp.NEAREST_NEAREST_MIPNEAREST = 4, pp.NEAREST_LINEAR_MIPNEAREST = 5, pp.NEAREST_LINEAR_MIPLINEAR = 6, pp.NEAREST_LINEAR = 7, pp.NEAREST_NEAREST = 1, pp.LINEAR_NEAREST_MIPNEAREST = 9, pp.LINEAR_NEAREST_MIPLINEAR = 10, pp.LINEAR_LINEAR = 2, pp.LINEAR_NEAREST = 12, pp.EXPLICIT_MODE = 0, pp.SPHERICAL_MODE = 1, pp.PLANAR_MODE = 2, pp.CUBIC_MODE = 3, pp.PROJECTION_MODE = 4, pp.SKYBOX_MODE = 5, pp.INVCUBIC_MODE = 6, pp.EQUIRECTANGULAR_MODE = 7, pp.FIXED_EQUIRECTANGULAR_MODE = 8, pp.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, pp.CLAMP_ADDRESSMODE = 0, pp.WRAP_ADDRESSMODE = 1, pp.MIRROR_ADDRESSMODE = 2, pp.UseSerializedUrlIfAny = !1, pp
      })(),
      Vp = !1;

    function vp() {
      Vp || (Vp = !0, (0, ap.g)("BABYLON.Texture", dp), rp.d._TextureParser = dp.Parse)
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);